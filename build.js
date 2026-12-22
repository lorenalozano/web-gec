// Genera la web estática del GEC en docs/ a partir de src/.
// Uso: node build.js   (Node 18 o superior; sin dependencias)
const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "src");
const OUT = path.join(__dirname, "docs");

const D = require("./src/data.js");
const { generar } = require("./src/plantillas.js");
const { paginas, url } = generar(D);

// docs/ se genera entera en cada ejecución
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const p of paginas) {
  const destino = p.archivo ? path.join(OUT, p.archivo) : path.join(OUT, p.ruta, "index.html");
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, p.html);
}

// Archivos estáticos
for (const f of ["styles.css", "main.js"]) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
fs.cpSync(path.join(SRC, "img"), path.join(OUT, "img"), { recursive: true });
if (fs.existsSync(path.join(SRC, "CNAME"))) fs.copyFileSync(path.join(SRC, "CNAME"), path.join(OUT, "CNAME"));
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

// sitemap.xml y robots.txt
const hoy = new Date().toISOString().slice(0, 10);
const indexables = paginas.filter((p) => !p.archivo);
fs.writeFileSync(path.join(OUT, "sitemap.xml"),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexables.map((p) => `  <url><loc>${url}${p.ruta}</loc><lastmod>${hoy}</lastmod><priority>${p.prioridad || "0.5"}</priority></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`);

console.log(`Web generada en docs/: ${indexables.length} páginas indexables + 404, sitemap.xml y robots.txt (${url}).`);
