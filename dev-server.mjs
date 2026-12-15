// Zero-dependency local runner for the portfolio site.
//   npm run dev      → serves source files at http://localhost:3000
//   npm run preview  → serves built dist/ at http://localhost:3000
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const baseDir = process.env.DIST === "1" ? path.join(root, "dist") : root;
const PORT = Number(process.env.PORT || 3000);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
};

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const rel = url.pathname === "/" ? "/index.html" : url.pathname;
  const target = path.resolve(baseDir, "." + rel);
  if (!target.startsWith(baseDir)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  try {
    const data = await readFile(target);
    const ext = path.extname(target).toLowerCase();
    res.writeHead(200, { "content-type": MIME[ext] || "application/octet-stream" });
    res.end(data);
  } catch {
    try {
      const html = await readFile(path.join(baseDir, "index.html"));
      res.writeHead(200, { "content-type": MIME[".html"] });
      res.end(html);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  }
}).listen(PORT, () => {
  console.log(`DJ Portfolio running at http://localhost:${PORT} (${process.env.DIST === "1" ? "dist/" : "source"})`);
});
