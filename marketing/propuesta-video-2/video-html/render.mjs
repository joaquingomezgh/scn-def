// Exporta el video: abre index.html en Chromium, captura cada cuadro y lo une con la voz y la música.
//   node render.mjs                      → out/propuesta-instagram-nestor-v2.mp4
//   node render.mjs --cuadros 5,20.5,60  → capturas sueltas en out/cuadros/ para revisar
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import ffmpeg from "ffmpeg-static";

const FPS = 30;
const args = process.argv.slice(2);
const sueltos = args[0] === "--cuadros" ? args[1].split(",").map(Number) : null;

mkdirSync("out/cuadros", { recursive: true });
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await pagina.goto(pathToFileURL(path.resolve("index.html")).href);
await pagina.evaluate(() => window.listo);
const duracion = await pagina.evaluate(() => window.DURACION);


const capturar = async (s, opciones) => {
  await pagina.evaluate((t) => { window.irA(t); }, s);
  return pagina.screenshot({ ...opciones, clip: { x: 0, y: 0, width: 1080, height: 1920 }, timeout: 20000 });
};

if (sueltos) {
  for (const s of sueltos) {
    await capturar(s, { path: `out/cuadros/${s.toFixed(2).padStart(6, "0")}.png` });
    console.log("captura", s);
  }
  await navegador.close();
  process.exit(0);
}

// Mezcla de audio: voz al frente, música ambiente debajo y el tramo de fiestas encima
const ambiente =
  "volume='0.11-0.075*clip((t-53)/2,0,1)+0.075*clip((t-74.5)/2,0,1)+0.1*clip((t-101.8)/0.8,0,1)':eval=frame," +
  `afade=t=in:d=1,afade=t=out:st=${duracion - 1.4}:d=1.4`;
const fiestas = "volume=0.14,afade=t=in:d=1.5,afade=t=out:st=20.5:d=2.5,adelay=53500|53500";
const salida = "out/propuesta-instagram-nestor-v2.mp4";
const ff = spawn(ffmpeg, [
  "-y", "-v", "error",
  "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
  "-i", "out/voz.wav",
  "-i", "../musica/fondo-ambiente.mp3",
  "-i", "../musica/fondo-fiestas.mp3",
  "-filter_complex",
  `[1:a]aformat=channel_layouts=stereo[voz];[2:a]${ambiente}[amb];[3:a]aformat=channel_layouts=stereo,${fiestas}[fie];` +
    `[voz][amb][fie]amix=inputs=3:normalize=0:duration=longest,volume=4dB,alimiter=limit=0.95[a]`,
  "-map", "0:v", "-map", "[a]",
  "-c:v", "libx264", "-preset", "slow", "-crf", "22", "-pix_fmt", "yuv420p", "-r", String(FPS),
  "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
  "-t", String(duracion),
  salida,
], { stdio: ["pipe", "inherit", "inherit"] });

const total = Math.round(duracion * FPS);
for (let i = 0; i < total; i++) {
  const jpg = await capturar(i / FPS, { type: "jpeg", quality: 92 });
  if (!ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once("drain", r));
  if (i % 150 === 0) console.log(`cuadro ${i}/${total}`);
}
ff.stdin.end();
await new Promise((r) => ff.on("close", r));
await navegador.close();
console.log("listo:", salida);
