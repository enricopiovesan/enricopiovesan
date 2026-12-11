# planes-proxy (Vercel)

ADS-B relay for the homepage hero (`src/assets/hero-topo.js`). It replaces the
old Deno Deploy relay, because Deno Deploy shuts down in April 2027.

## Why a relay at all

- **Direct browser fetch** does not work: `adsb.lol` and `adsb.fi` send no CORS
  headers, OpenSky only allows its own origin, and `airplanes.live` needs a key.
- **Cloudflare Worker** does not work: the free sources block Cloudflare's edge
  (OpenSky 522, `adsb.lol` 429, `adsb.fi` 403).
- **Vercel Functions** run on ordinary cloud servers, and the free Hobby plan
  covers this traffic with room to spare.

## What it does

`GET /api/planes?lat=&lon=&radius=` (defaults: Golden, BC, 80 nm) returns
`{ "ac": [ ... ] }` in the ADSBExchange v2 shape the client parses. Sources, in
order: `adsb.lol`, `adsb.fi`, then OpenSky. `?debug=1` adds an upstream trace.
If every source fails it returns `200 { "ac": [] }`, so the hero shows no planes.

Vercel's CDN caches each answer for 2 minutes, so the sources see at most one
request every 2 minutes however many people visit.

## Deploy (one time)

1. Sign in at <https://vercel.com> with GitHub (free Hobby plan).
2. **Add New → Project**, import `enricopiovesan/enricopiovesan`.
3. **Project Name:** `enricopiovesan-planes`
4. **Root Directory:** `enricopiovesan.com/planes-proxy`
5. **Framework Preset:** Other. Leave build and output settings empty.
6. **Deploy.**

The endpoint is then `https://enricopiovesan-planes.vercel.app/api/planes`.
In **Settings → Git**, turn on skipping deployments when nothing in the root
directory changed, so other site changes do not trigger a Vercel build.

Optional: `OPENSKY_CLIENT_ID` and `OPENSKY_CLIENT_SECRET` under **Settings →
Environment Variables** raise the OpenSky fallback's daily limit.

## Verify

```bash
curl -s "https://enricopiovesan-planes.vercel.app/api/planes?debug=1" | head -c 400
```

Expect `{"ac":[{...}],"now":...,"total":N,"_debug":[{"src":"adsb.lol","status":200,...}]}`.

## Local run

```bash
node --input-type=module -e 'const m = await import("./api/planes.js"); const r = await m.GET(new Request("http://x/api/planes?debug=1")); console.log(await r.text())'
```
