// Latest Traverse release, read from GitHub at build time so the site never
// shows a stale version. Falls back to the last known release if the API is
// unreachable or rate limited.
const FALLBACK = { version: "0.17.1", date: "2026-11-16" };

module.exports = async function () {
  try {
    const res = await fetch(
      "https://api.github.com/repos/traverse-framework/traverse/releases/latest",
      {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "site-build" },
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const version = String(data.tag_name || "").replace(/^v/, "");
    if (!version) throw new Error("no tag_name");
    const date = (data.published_at || "").split("T")[0] || FALLBACK.date;
    return withLabel({ version, date });
  } catch (err) {
    console.warn(`[traverse] using fallback version ${FALLBACK.version}: ${err.message}`);
    return withLabel(FALLBACK);
  }
};

function withLabel({ version, date }) {
  const d = new Date(`${date}T00:00:00Z`);
  const dateLabel = d.toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  });
  return { version, date, dateLabel };
}
