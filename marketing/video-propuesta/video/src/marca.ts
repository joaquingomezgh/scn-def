// Identidad de la web (src/app/globals.css), para que el video se vea como supercarnesnestor.com
export const C = {
  azulejo: "#ffffff",
  marmol: "#f4f3f0",
  tinta: "#2b2220",
  gris: "#6e625d",
  linea: "#e3dfd9",
  carmesi: "#a3162e",
  carmesiOscuro: "#7e0f22",
  fluo: "#ffec4a",
  rosada: "#f6cfc8",
  salmon: "#e98a7e",
  perejil: "#2e6b4a",
  whatsapp: "#25d366",
};

export const FPS = 30;
export const ANCHO = 1080;
export const ALTO = 1920;

// Las 8 escenas, en orden. Cada una dura lo que su audio (public/voz/escena-N.mp3) más una pausa.
// Sin audio usa la duración estimada; `minimo` evita que una frase corta deje sin tiempo a la animación
export const ESCENAS = [
  { nombre: "vidriera", estimado: 11, minimo: 8 },
  { nombre: "hoy", estimado: 10, minimo: 8 },
  { nombre: "despues", estimado: 5, minimo: 8 },
  { nombre: "campana", estimado: 13, minimo: 10 },
  { nombre: "semana", estimado: 15, minimo: 11 },
  { nombre: "recorrido", estimado: 7, minimo: 8 },
  { nombre: "ventajas", estimado: 10, minimo: 8 },
  { nombre: "cierre", estimado: 8, minimo: 7 },
];

// La voz arranca un poquito después del corte y deja aire al final de cada escena
export const ANTES_DE_LA_VOZ = 6;
export const DESPUES_DE_LA_VOZ = 14;

export const FUENTE = "Archivo, system-ui, sans-serif";

// Títulos expandidos, como las letras de una fachada (igual que .font-display en la web)
export const display = {
  fontFamily: FUENTE,
  fontVariationSettings: '"wdth" 125',
  fontWeight: 800,
  letterSpacing: "-0.01em",
} as const;

// Texto angosto para los precios (igual que NARROW en la web)
export const angosto = {
  fontFamily: FUENTE,
  fontVariationSettings: '"wdth" 62',
  fontWeight: 900,
} as const;

// Nombre que firma la propuesta en el cierre. Solo va en pantalla, la voz no lo dice
export const FIRMA = "Joaquín Gómez";
