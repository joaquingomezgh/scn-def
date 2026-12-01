// Identidad de Supercarnes Néstor tomada de la web (src/app/globals.css)
import React from "react";
import {
  AbsoluteFill,
  cancelRender,
  continueRender,
  delayRender,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const C = {
  blanco: "#ffffff",
  marmol: "#f4f3f0",
  tinta: "#2b2220",
  noche: "#1a1311",
  gris: "#6e625d",
  linea: "#e3dfd9",
  carmesi: "#a3162e",
  carmesiOscuro: "#7e0f22",
  perejil: "#2e6b4a",
  fluo: "#ffec4a",
  rosada: "#f6cfc8",
  salmon: "#e98a7e",
  whatsapp: "#25d366",
};

// Archivo variable (peso y ancho), igual que la web. Se carga antes de renderizar.
const espera = delayRender("Cargando la tipografía Archivo");
const archivo = new FontFace(
  "Archivo",
  `url(${staticFile("fuentes/archivo.woff2")}) format("woff2")`,
  { weight: "100 900", stretch: "62% 125%" },
);
archivo
  .load()
  .then(() => {
    document.fonts.add(archivo);
    continueRender(espera);
  })
  .catch((err) => cancelRender(err));

export const FUENTE = "Archivo, system-ui, sans-serif";

// Títulos expandidos, como las letras de una fachada
export const display: React.CSSProperties = {
  fontFamily: FUENTE,
  fontWeight: 900,
  fontStretch: "125%",
  textTransform: "uppercase",
  letterSpacing: "-0.01em",
  lineHeight: 0.92,
  margin: 0,
};

export const texto: React.CSSProperties = {
  fontFamily: FUENTE,
  fontWeight: 600,
  margin: 0,
};

// La voz arranca un cuarto de segundo después de que empieza cada escena
export const VOZ_DESFASE = 0.25;

export const suave = Easing.bezier(0.16, 1, 0.3, 1);
const rebote = Easing.bezier(0.34, 1.56, 0.64, 1);

// Tiempos en segundos relativos al audio de la escena
export const useTiempo = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = (s: number) => Math.round((s + VOZ_DESFASE) * fps);
  // Progreso 0→1 de una entrada que empieza en el segundo `s` del audio
  const p = (s: number, dur = 0.5, easing = suave) =>
    interpolate(frame, [f(s), f(s) + dur * fps], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing,
    });
  const pop = (s: number, dur = 0.45) => p(s, dur, rebote);
  // Salida 1→0
  const out = (s: number, dur = 0.35) => 1 - p(s, dur, Easing.in(Easing.cubic));
  return { frame, fps, f, p, pop, out };
};

// Recorte de una foto: elige una zona de la imagen original (en píxeles) y la ajusta a la caja
export const Recorte: React.FC<{
  src: string;
  ancho: number; // tamaño de la imagen original
  alto: number;
  zona?: { x: number; y: number; w: number; h: number };
  w: number; // tamaño de la caja
  h: number;
  zoom?: number;
  style?: React.CSSProperties;
  filtro?: string;
}> = ({ src, ancho, alto, zona, w, h, zoom = 1, style, filtro }) => {
  const z = zona ?? { x: 0, y: 0, w: ancho, h: alto };
  const escala = Math.max(w / z.w, h / z.h) * zoom;
  const cx = z.x + z.w / 2;
  const cy = z.y + z.h / 2;
  return (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative", ...style }}>
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          width: ancho * escala,
          height: alto * escala,
          left: w / 2 - cx * escala,
          top: h / 2 - cy * escala,
          maxWidth: "none",
          filter: filtro,
        }}
      />
    </div>
  );
};

// Celular simple: marco negro con pantalla redondeada
export const Celular: React.FC<{
  w?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ w = 660, children, style }) => {
  const h = Math.round(w * 2.05);
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: w * 0.12,
        background: "#0d0b0a",
        padding: w * 0.03,
        boxShadow: "0 40px 90px rgba(0,0,0,0.45), 0 0 0 3px #3a3330 inset",
        position: "relative",
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: w * 0.095,
          overflow: "hidden",
          position: "relative",
          background: C.blanco,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const PANTALLA = (w = 660) => ({
  w: Math.round(w * 0.94),
  h: Math.round(w * 2.05 - w * 0.06),
});

// Logo a todo color de la web
export const Logo: React.FC<{ w: number; style?: React.CSSProperties }> = ({ w, style }) => (
  <Img src={staticFile("logo-scn.svg")} style={{ width: w, height: "auto", ...style }} />
);

// Etiqueta tipo cartel
export const Chip: React.FC<{
  children: React.ReactNode;
  fondo?: string;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({ children, fondo = C.fluo, color = C.tinta, size = 40, style }) => (
  <div
    style={{
      ...display,
      fontSize: size,
      lineHeight: 1,
      background: fondo,
      color,
      padding: `${size * 0.35}px ${size * 0.6}px`,
      borderRadius: size * 0.25,
      display: "inline-block",
      ...style,
    }}
  >
    {children}
  </div>
);

// Fondo de azulejos blancos como el hero de la web
export const Azulejos: React.FC<{ color?: string; linea?: string }> = ({
  color = C.blanco,
  linea = C.linea,
}) => (
  <AbsoluteFill
    style={{
      backgroundColor: color,
      backgroundImage: `linear-gradient(${linea} 2px, transparent 2px), linear-gradient(90deg, ${linea} 2px, transparent 2px)`,
      backgroundSize: "96px 96px",
    }}
  />
);

// Toldo a rayas de la web
export const Toldo: React.FC<{ alto?: number; ancho?: number }> = ({ alto = 70, ancho = 60 }) => (
  <div
    style={{
      width: "100%",
      height: alto,
      background: `repeating-linear-gradient(90deg, ${C.carmesi} 0 ${ancho}px, ${C.blanco} ${ancho}px ${ancho * 2}px)`,
      WebkitMask: `linear-gradient(#000 0 0) top / 100% calc(100% - ${ancho / 2}px + 1px) no-repeat, radial-gradient(circle at 50% 0, #000 ${ancho / 2}px, transparent ${ancho / 2 + 0.5}px) bottom / ${ancho}px ${ancho / 2}px repeat-x`,
    }}
  />
);

// Grano sutil para que los fondos planos no se vean digitales
export const Viñeta: React.FC<{ fuerza?: number }> = ({ fuerza = 0.55 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,${fuerza}) 100%)`,
      pointerEvents: "none",
    }}
  />
);
