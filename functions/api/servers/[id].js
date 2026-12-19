export async function onRequest({ params, request }) {
  const allowed = new Set(["zjvroo5", "7rqqgr", "rmaqqbx"]);
  const id = String(params.id || "").toLowerCase();
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "public, max-age=30",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "GET") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
  if (!allowed.has(id)) return new Response(JSON.stringify({ error: "Unknown server ID" }), { status: 404, headers });
  try {
    const upstream = await fetch("https://fivem.tools/api/v1/servers/" + id, {
      headers: { "Accept": "application/json", "User-Agent": "FiveM-Live-Dashboard/1.0" },
      cf: { cacheTtl: 30, cacheEverything: true }
    });
    const body = await upstream.text();
    return new Response(body, { status: upstream.status, headers });
  } catch {
    return new Response(JSON.stringify({ error: "FiveM-Datenquelle nicht erreichbar" }), { status: 502, headers });
  }
}