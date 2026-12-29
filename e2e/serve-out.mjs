// Serves the static export (out/) the way Vercel does for this site: files, trailingSlash folders, out/404.html,
// and the headers of vercel.json on every response. `next start` cannot serve output: "export".
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, dirname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const base = join(dirname(fileURLToPath(import.meta.url)), "..");
const root = join(base, "out");
const port = Number(process.argv[2] ?? 4173);
const config = JSON.parse(await readFile(join(base, "vercel.json"), "utf8"));
const headers = (config.headers ?? [])
  .filter((rule) => rule.source === "/(.*)")
  .flatMap((rule) => rule.headers);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

async function send(res, status, file) {
  const body = await readFile(file);
  const type = types[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream";
  for (const { key, value } of headers) res.setHeader(key, value);
  res.writeHead(status, { "Content-Type": type, "Content-Length": body.length });
  res.end(body);
}

const server = createServer(async (req, res) => {
  let path;
  try {
    path = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
  } catch {
    // A malformed %-sequence or address: answer it, do not crash.
    res.writeHead(400, { "Content-Type": "text/plain" });
    return res.end("Bad request");
  }
  const safe = normalize(path).replace(/^(\.\.[/\\])+/, "");
  for (const file of [
    join(root, safe),
    join(root, safe, "index.html"),
    join(root, safe + ".html"),
  ]) {
    if (file.startsWith(root) && (await isFile(file))) return send(res, 200, file);
  }
  return send(res, 404, join(root, "404.html"));
});
server.listen(port, "localhost", () => console.log(`serving ${root} on ${port}`));
