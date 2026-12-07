import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import data from "./src/data.js";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Preload only the two fonts that paint the first screen's biggest text:
// Schibsted Grotesk 800 (the name) and Instrument Sans 400 (the bio).
function preloadFonts() {
  return {
    name: "preload-fonts",
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const base = ctx.server ? "/" : (ctx.bundle && globalThis.__BASE__) || "/";
      const want = [/schibsted-grotesk-latin-800-normal.*\.woff2$/, /instrument-sans-latin-400-normal.*\.woff2$/];
      const files = Object.keys(ctx.bundle).filter((f) => want.some((r) => r.test(f)));
      const tags = files.map((f) => `<link rel="preload" href="${base}${f}" as="font" type="font/woff2" crossorigin>`).join("\n    ");
      return html.replace("<!--preload-fonts-->", tags);
    },
  };
}

// Write dist/work/<id>/index.html for every project, each with its own
// title, description, Open Graph tags and canonical URL, so link previews
// (LinkedIn, Slack, application portals) show that project.
function prerenderProjects(enabled) {
  return {
    name: "prerender-projects",
    apply: "build",
    writeBundle(opts) {
      if (!enabled) return;
      const out = opts.dir;
      const html = fs.readFileSync(path.join(out, "index.html"), "utf8");
      for (const p of data.projects) {
        const title = `${p.name} | ${data.name}`;
        const desc = `${p.tagline} ${p.period}. ${p.stack.slice(0, 5).join(", ")}.`;
        const url = `${data.siteUrl}/work/${p.id}`;
        let page = html
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(desc)}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(desc)}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${esc(url)}`)
          .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(title)}`)
          .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(desc)}`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${esc(url)}`);
        const dir = path.join(out, "work", p.id);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), page);
      }
      const urls = ["", ...data.projects.map((p) => `work/${p.id}`)];
      fs.writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${data.siteUrl}/${u}</loc></url>`).join("\n")}\n</urlset>\n`);
      fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${data.siteUrl}/sitemap.xml\n`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const preview = mode === "preview"; // private artifact preview: relative paths, hash routes, no PDF
  const base = preview ? "./" : "/";
  globalThis.__BASE__ = base;
  return {
    base,
    plugins: [react(), preloadFonts(), prerenderProjects(!preview)],
    define: { __HASH_ROUTES__: JSON.stringify(preview) },
    build: { outDir: preview ? "dist-preview" : "dist", assetsInlineLimit: 0, copyPublicDir: true },
  };
});
