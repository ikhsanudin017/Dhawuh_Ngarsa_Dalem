import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { brotliCompressSync, constants } from "node:zlib";
import { resolve } from "node:path";

// Keep originals in the repository. Only ship assets used by the integrated app.
function runtimeAssets(): Plugin {
  const filenames = (dir: string) =>
    readdirSync(dir, { recursive: true, encoding: "utf8", withFileTypes: true })
      .filter((f) => f.isFile())
      .map((f) =>
        resolve(f.parentPath, f.name)
          .slice(resolve(dir).length + 1)
          .replaceAll("\\", "/"),
      );
  return {
    name: "dhawuh-runtime-assets",
    generateBundle() {
      for (const fileName of filenames("public")) {
        if (
          !/^(audio\/gamelan-web\.ogg$|models\/(characters|environments)\/|images\/(?:lobby-kraton\.webp|lobby-entrance\.png)$|illustrations\/(male|female)\.webp$|(?:favicon|kawung)\.svg$|kredit\.txt$|THIRD_PARTY\.txt$)/.test(
            fileName,
          )
        )
          continue;
        this.emitFile({
          type: "asset",
          fileName,
          source: readFileSync(resolve("public", fileName)),
        });
      }
    },
    // Local preview emulates a host which negotiates Brotli; dist also works uncompressed.
    configurePreviewServer(server) {
      const dir = server.config.build.outDir;
      const types: Record<string, string> = {
        glb: "model/gltf-binary",
        js: "text/javascript",
        css: "text/css",
        html: "text/html",
        svg: "image/svg+xml",
        txt: "text/plain",
      };
      const allowed = new Set(filenames(dir).map((f) => "/" + f));
      const cache = new Map<
        string,
        { size: number; time: number; body: Buffer }
      >();
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split("?")[0] || "/";
        const path = url === "/" ? "/index.html" : url;
        const type = types[path.split(".").pop()!];
        if (
          req.method !== "GET" ||
          !allowed.has(path) ||
          !type ||
          !/\bbr\b(?!\s*;\s*q=0(?:\.0*)?\s*(?:,|$))/.test(
            req.headers["accept-encoding"] ?? "",
          )
        )
          return next();
        const filename = resolve(dir, path.slice(1));
        const stat = statSync(filename, { throwIfNoEntry: false });
        if (!stat) return next();
        let item = cache.get(path);
        if (!item || item.time !== stat.mtimeMs || item.size !== stat.size) {
          const body = brotliCompressSync(readFileSync(filename), {
            params: { [constants.BROTLI_PARAM_QUALITY]: 9 },
          });
          item = { time: stat.mtimeMs, size: stat.size, body };
          cache.set(path, item);
        }
        res.writeHead(200, {
          Vary: "Accept-Encoding",
          "Content-Type":
            type + (path.endsWith(".glb") ? "" : "; charset=utf-8"),
          "Content-Encoding": "br",
          "Content-Length": item.body.length,
        });
        res.end(item.body);
      });
    },
  };
}
export default defineConfig({
  plugins: [react(), runtimeAssets()],
  build: { copyPublicDir: false, chunkSizeWarningLimit: 1200 },
});
