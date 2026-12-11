/*
 * planes — ADS-B relay for the homepage hero, as a Vercel Function.
 *
 * The hero (src/assets/hero-topo.js) can't call a public ADS-B API from the
 * browser: adsb.lol and adsb.fi send no CORS headers, OpenSky only allows its
 * own origin, and airplanes.live needs an API key. A Cloudflare Worker can't
 * relay either, because those sources block Cloudflare's edge. Vercel Functions
 * run on ordinary cloud servers, so this relay runs here (free Hobby plan).
 *
 * Endpoint:  GET /api/planes
 *   ?lat=&lon=&radius=   point + radius in nm (defaults: Golden, BC / 80 nm)
 *   ?debug=1             include an upstream trace in the response
 *
 * Response: ADSBExchange v2 shape ({ "ac": [ ... ] }), what the client already
 * parses. On total upstream failure: 200 with { "ac": [] }, so the hero just
 * shows no planes.
 *
 * Vercel's CDN caches each response for 2 minutes (s-maxage), so the upstream
 * services see at most one request per 2 minutes per location, however many
 * people are on the page. The hero dead-reckons planes between fetches.
 *
 * Optional environment variables (Vercel → Project → Settings → Environment
 * Variables):
 *   OPENSKY_CLIENT_ID, OPENSKY_CLIENT_SECRET   OpenSky API client, used only
 *     as the last fallback. Raises its limit from ~400 to 4000 requests/day.
 */

const DEFAULTS = { lat: 51.2977, lon: -116.9631, radius: 80 };
const UA = "enricopiovesan.com-hero/1.0 (+https://enricopiovesan.com)";
const TIMEOUT_MS = 8000;

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-max-age": "86400",
};

const KTS_PER_MS = 1.943844;
const FT_PER_M = 3.28084;
const FPM_PER_MS = 196.850394;
const NM_TO_DEG_LAT = 1 / 60;

let osToken = null; // reused while this function instance stays warm

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function GET(request) {
  const url = new URL(request.url);
  const debug = url.searchParams.get("debug") === "1";
  const lat = clamp(url.searchParams.get("lat"), DEFAULTS.lat, -90, 90);
  const lon = clamp(url.searchParams.get("lon"), DEFAULTS.lon, -180, 180);
  const radius = clamp(url.searchParams.get("radius"), DEFAULTS.radius, 1, 250);

  const trace = [];
  const ac =
    (await fromV2("adsb.lol", `https://api.adsb.lol/v2/point/${lat}/${lon}/${radius}`, "ac", trace)) ??
    (await fromV2("adsb.fi", `https://opendata.adsb.fi/api/v2/lat/${lat}/lon/${lon}/dist/${radius}`, "aircraft", trace)) ??
    (await fromOpenSky(lat, lon, radius, trace));

  const ok = ac != null;
  const payload = ok
    ? { ac, now: Date.now(), total: ac.length }
    : { ac: [], msg: "proxy: all upstreams unavailable", now: Date.now(), total: 0 };
  if (debug) payload._debug = trace;

  // Cache good answers for 2 minutes at Vercel's CDN, failures only briefly.
  const cache = debug
    ? "no-store"
    : ok
      ? "public, max-age=60, s-maxage=120, stale-while-revalidate=60"
      : "public, max-age=10, s-maxage=10";
  return new Response(JSON.stringify(payload), {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache, ...CORS },
  });
}

// adsb.lol and adsb.fi both speak the ADSBExchange v2 format the client wants.
async function fromV2(src, u, field, trace) {
  const t = { src };
  try {
    const r = await fetch(u, { headers: { accept: "application/json", "user-agent": UA }, signal: AbortSignal.timeout(TIMEOUT_MS) });
    t.status = r.status;
    const ct = r.headers.get("content-type") || "";
    if (!r.ok || !ct.includes("json")) { t.body = (await r.text()).slice(0, 160); trace.push(t); return null; }
    const d = await r.json();
    const ac = Array.isArray(d?.[field]) ? d[field] : null;
    t.count = ac ? ac.length : null;
    trace.push(t);
    return ac;
  } catch (e) {
    t.error = String(e?.message ?? e);
    trace.push(t);
    return null;
  }
}

function bbox(lat, lon, radius) {
  const dLat = radius * NM_TO_DEG_LAT;
  const dLon = dLat / Math.max(0.2, Math.cos((lat * Math.PI) / 180));
  return { lamin: lat - dLat, lamax: lat + dLat, lomin: lon - dLon, lomax: lon + dLon };
}

async function openSkyToken(t) {
  const id = process.env.OPENSKY_CLIENT_ID?.trim();
  const secret = process.env.OPENSKY_CLIENT_SECRET?.trim();
  if (!id || !secret) { t.authWhy = "no client credentials"; return null; }
  if (osToken && Date.now() < osToken.exp) return osToken.value;
  const r = await fetch(
    "https://auth.opensky-network.org/auth/realms/opensky-network/protocol/openid-connect/token",
    {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ grant_type: "client_credentials", client_id: id, client_secret: secret }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  );
  if (!r.ok) { t.authWhy = `token ${r.status}`; return null; }
  const d = await r.json();
  if (!d.access_token) { t.authWhy = "token response had no access_token"; return null; }
  osToken = { value: d.access_token, exp: Date.now() + (d.expires_in ?? 1800) * 1000 - 60_000 };
  return osToken.value;
}

async function fromOpenSky(lat, lon, radius, trace) {
  const b = bbox(lat, lon, radius);
  const u = `https://opensky-network.org/api/states/all?lamin=${b.lamin.toFixed(4)}&lomin=${b.lomin.toFixed(4)}&lamax=${b.lamax.toFixed(4)}&lomax=${b.lomax.toFixed(4)}`;
  const t = { src: "opensky" };
  try {
    const token = await openSkyToken(t);
    t.auth = token ? "client" : "anon";
    const headers = { accept: "application/json", "user-agent": UA };
    if (token) headers.authorization = `Bearer ${token}`;
    const r = await fetch(u, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
    t.status = r.status;
    if (!r.ok) { t.body = (await r.text()).slice(0, 160); trace.push(t); return null; }
    const d = await r.json();
    if (!d || !Array.isArray(d.states)) { t.note = "no states"; trace.push(t); return null; }
    const ac = d.states
      .filter((s) => typeof s[6] === "number" && typeof s[5] === "number" && !s[8])
      .map((s) => {
        const baroM = s[7] != null ? s[7] : s[13];
        return {
          hex: s[0], flight: (s[1] || "").trim(), t: "", lat: s[6], lon: s[5],
          gs: s[9] != null ? s[9] * KTS_PER_MS : 0,
          track: s[10] != null ? s[10] : 0,
          alt_baro: baroM != null ? Math.round(baroM * FT_PER_M) : null,
          baro_rate: s[11] != null ? Math.round(s[11] * FPM_PER_MS) : 0,
        };
      });
    t.count = ac.length;
    trace.push(t);
    return ac;
  } catch (e) {
    t.error = String(e?.message ?? e);
    trace.push(t);
    return null;
  }
}

function clamp(raw, dflt, min, max) {
  const n = parseFloat(raw ?? "");
  if (!Number.isFinite(n)) return dflt;
  return Math.min(max, Math.max(min, n));
}
