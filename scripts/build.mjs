// Production build: node scripts/build.mjs -> dist/
// Splits inline CSS/JS from index.html and hashes assets (minifies with esbuild if installed).
import crypto from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "dist");

let esbuild = null;
try {
  esbuild = await import("esbuild");
} catch {
  // Optional: works cleanly without node_modules installed.
}

const hash = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 10);
async function minify(code, loader) {
  if (!esbuild) return code;
  return (await esbuild.transform(code, { loader, minify: true, legalComments: "none", target: "es2020" })).code;
}

function take(html, tag) {
  const re = new RegExp(`<${tag}(?![^>]*\\bsrc=)[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const m = html.match(re);
  if (!m) throw new Error(`build: no inline <${tag}> found in index.html`);
  return { whole: m[0], body: m[1] };
}

await rm(out, { recursive: true, force: true });
await mkdir(path.join(out, "assets"), { recursive: true });

let html = await readFile(path.join(root, "index.html"), "utf8");
const style = take(html, "style");
const script = take(html, "script");
const css = await minify(style.body, "css");
const js = await minify(script.body, "js");
const dataJs = await minify(await readFile(path.join(root, "portfolio-data.js"), "utf8"), "js");

const files = {
  css: `assets/app.${hash(css)}.css`,
  js: `assets/app.${hash(js)}.js`,
  data: `assets/data.${hash(dataJs)}.js`,
};
await writeFile(path.join(out, files.css), css);
await writeFile(path.join(out, files.js), js);
await writeFile(path.join(out, files.data), dataJs);

html = html
  .replace(style.whole, () => `<link rel="stylesheet" href="/${files.css}">`)
  .replace(script.whole, () => `<script src="/${files.js}"></script>`)
  .replace(/<script src="portfolio-data\.js"><\/script>/, () => `<script src="/${files.data}"></script>`);
html = html.replace("</title>", () => `</title>\n<link rel="preload" href="/${files.js}" as="script">`);
await writeFile(path.join(out, "index.html"), html);

const kb = (n) => (n / 1024).toFixed(1) + " KB";
console.log(`built dist/: html ${kb(html.length)}, css ${kb(css.length)}, app js ${kb(js.length)}, data ${kb(dataJs.length)}`);
