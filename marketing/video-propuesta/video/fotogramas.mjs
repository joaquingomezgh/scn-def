// Saca fotos sueltas del video para revisarlo sin renderizarlo entero.
// Uso: node fotogramas.mjs 120 360 560   (números de cuadro, 30 por segundo). Quedan en out/cuadros/
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";

const cuadros = process.argv.slice(2).map(Number);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "Propuesta" });
for (const frame of cuadros) {
  const output = path.resolve(`out/cuadros/${String(frame).padStart(4, "0")}.png`);
  await renderStill({ composition, serveUrl, frame, output, scale: 0.5 });
  console.log("listo", output);
}
