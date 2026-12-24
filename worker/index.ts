interface Env { DB: D1Database }
const cors = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "Content-Type",
  "cache-control": "no-store",
};
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...cors, "content-type": "application/json; charset=utf-8" },
  });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (url.pathname === "/api/health") return json({ ok: true, service: "shop-api", version: "0.1.0" });
    if (url.pathname === "/api/products" && request.method === "GET") {
      const category = url.searchParams.get("category")?.trim() || null;
      const q = url.searchParams.get("q")?.trim() || null;
      const requestedLimit = Number(url.searchParams.get("limit") ?? 24);
      const limit = Number.isFinite(requestedLimit)
        ? Math.min(Math.max(Math.floor(requestedLimit), 1), 60)
        : 24;
      try {
        let sql = "SELECT id, title, description, category, price, stock, image_key, created_at FROM products WHERE status = 'active'";
        const binds: (string | number)[] = [];
        if (category) { sql += " AND category = ?"; binds.push(category); }
        if (q) { sql += " AND (title LIKE ? OR description LIKE ?)"; binds.push(`%${q}%`, `%${q}%`); }
        sql += " ORDER BY created_at DESC LIMIT ?";
        binds.push(limit);
        const result = await env.DB.prepare(sql).bind(...binds).all();
        return json({ items: result.results, count: result.results.length });
      } catch {
        return json({ error: "資料庫尚未設定，請先套用 migrations/0001_initial.sql。" }, 503);
      }
    }
    return json({ error: "Not found" }, 404);
  },
};
