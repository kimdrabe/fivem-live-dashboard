export default async function handler(req, res) {
  const allowed = new Set(["zjvroo5", "7rqqgr", "rmaqqbx"]);
  const rawId = req.query?.id;
  const id = String(Array.isArray(rawId) ? rawId[0] : rawId || "").toLowerCase();

  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=30");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  if (!allowed.has(id)) return res.status(404).json({ error: "Unknown server ID" });

  try {
    const upstream = await fetch("https://fivem.tools/api/v1/servers/" + id, {
      headers: {
        Accept: "application/json",
        "User-Agent": "FiveM-Live-Dashboard/1.0"
      }
    });
    const body = await upstream.text();
    res.status(upstream.status).send(body);
  } catch {
    res.status(502).json({ error: "FiveM-Datenquelle nicht erreichbar" });
  }
}
