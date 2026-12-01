// Arma la voz final: corta cada bloque de la toma única, lo acelera un poco y deja pausas parejas.
// Escribe out/voz.wav y tiempos.json (inicio y fin de cada bloque en el video).
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import ffmpeg from "ffmpeg-static";

const ENTRADA = "../voz-v2/voz-completa.mp3";
const TEMPO = 1.08; // aceleración sin cambiar el tono
const PAUSA = 0.55; // silencio entre bloques
const INICIO = 0.4; // respiro antes de la primera palabra

// Bloques de la toma (segundos), medidos con silencedetect
const BLOQUES = [
  [0, 14.32],
  [15.33, 29.78],
  [30.78, 43.74],
  [44.82, 58.95],
  [60.0, 82.11],
  [83.18, 95.38],
  [96.38, 112.14],
];

mkdirSync("out", { recursive: true });

const partes = [];
const tiempos = [];
let t = INICIO;
let filtro = `anullsrc=r=44100:cl=mono,atrim=0:${INICIO}[s0];`;
partes.push("[s0]");
BLOQUES.forEach(([a, b], i) => {
  filtro += `[0:a]atrim=${a}:${b},asetpts=PTS-STARTPTS,atempo=${TEMPO},aformat=sample_rates=44100:channel_layouts=mono[b${i}];`;
  partes.push(`[b${i}]`);
  const dur = (b - a) / TEMPO;
  tiempos.push({ bloque: i + 1, inicio: +t.toFixed(3), fin: +(t + dur).toFixed(3), origen: a });
  t += dur;
  if (i < BLOQUES.length - 1) {
    filtro += `anullsrc=r=44100:cl=mono,atrim=0:${PAUSA}[p${i}];`;
    partes.push(`[p${i}]`);
    t += PAUSA;
  }
});
filtro += `${partes.join("")}concat=n=${partes.length}:v=0:a=1[voz]`;

execFileSync(ffmpeg, ["-y", "-v", "error", "-i", ENTRADA, "-filter_complex", filtro, "-map", "[voz]", "out/voz.wav"]);
writeFileSync("tiempos.json", JSON.stringify({ tempo: TEMPO, total: +t.toFixed(3), bloques: tiempos }, null, 2));
console.log(JSON.stringify(tiempos), "total", t.toFixed(2));
