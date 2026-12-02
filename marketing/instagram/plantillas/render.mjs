// Exporta las piezas de Instagram a PNG: abre la página en Chromium y saca una captura de cada `.pieza[data-nombre]`.
//   node marketing/instagram/plantillas/render.mjs <página.html> [carpeta de salida]
// Si no se da la carpeta, las imágenes quedan en `png/` al lado de la página.
// Usa el Playwright que ya está instalado en marketing/propuesta-video-2/video-html.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const requerir = createRequire(path.resolve(aqui, "../../propuesta-video-2/video-html/package.json"));
const { chromium } = requerir("playwright");

const [pagina, salida] = process.argv.slice(2);
if (!pagina) {
  console.error("Falta la página: node render.mjs <página.html> [carpeta]");
  process.exit(1);
}
const html = path.resolve(pagina);
const carpeta = path.resolve(salida ?? path.join(path.dirname(html), "png"));
mkdirSync(carpeta, { recursive: true });

// Permite leer los archivos locales desde la página, para recortar la decoración en un canvas
const navegador = await chromium.launch({ args: ["--allow-file-access-from-files"] });
const tab = await navegador.newPage({ viewport: { width: 1200, height: 2000 }, deviceScaleFactor: 1 });
tab.on("console", (m) => m.type() === "error" && console.error("página:", m.text()));
await tab.goto(pathToFileURL(html).href, { waitUntil: "networkidle" });
await tab.evaluate(async () => {
  await document.fonts.ready;
  await (window.listo ?? Promise.resolve());
});

const piezas = await tab.$$(".pieza[data-nombre]");
for (const pieza of piezas) {
  const nombre = await pieza.getAttribute("data-nombre");
  await pieza.screenshot({ path: path.join(carpeta, `${nombre}.png`) });
  console.log("listo", nombre);
}
await navegador.close();
