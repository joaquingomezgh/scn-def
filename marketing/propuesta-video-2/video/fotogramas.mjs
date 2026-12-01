// Saca fotogramas sueltos del video para revisarlos: node fotogramas.mjs 90 240 ...
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";

const cuadros = process.argv.slice(2).map(Number);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "Propuesta" });
for (const frame of cuadros) {
  await renderStill({ composition, serveUrl, frame, output: `out/fotogramas/${String(frame).padStart(4, "0")}.png`, scale: 0.4 });
  console.log("listo", frame);
}
