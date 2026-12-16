import app from "../server/server.js";

export default function handler(req, res) {
  const route = Array.isArray(req.query.path) ? req.query.path.join("/") : req.query.path;
  if (typeof route !== "string" || !route) {
    return res.status(400).json({ success: false, error: "API path is required" });
  }

  const search = new URL(req.url, "http://localhost").searchParams;
  search.delete("path");
  req.url = `/api/${route}${search.size ? `?${search}` : ""}`;
  return app(req, res);
}
