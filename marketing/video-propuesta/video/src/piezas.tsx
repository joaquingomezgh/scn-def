// Piezas que se repiten en varias escenas: azulejos, toldo, celular, cartulinas y textos animados
import type { CSSProperties, ReactNode } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ANTES_DE_LA_VOZ, C, DESPUES_DE_LA_VOZ, FUENTE, angosto, display } from "./marca";

// Entrada con resorte: vale 0 antes de `desde` y llega a 1 sin pasarse demasiado
export function useEntrada(desde = 0, rigidez = 120) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - desde, fps, config: { damping: 16, stiffness: rigidez, mass: 0.8 } });
}

// Pared de azulejos blancos, como el fondo del inicio de la web
export function Azulejos({ color = C.azulejo, style }: { color?: string; style?: CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: color,
        backgroundImage: `linear-gradient(${C.linea} 2px, transparent 2px), linear-gradient(90deg, ${C.linea} 2px, transparent 2px)`,
        backgroundSize: "96px 96px",
        ...style,
      }}
    />
  );
}

// Toldo a rayas con borde festoneado. `abierto` va de 0 a 1 para desplegarlo
export function Toldo({ abierto = 1, ancho = 60, alto = 110 }: { abierto?: number; ancho?: number; alto?: number }) {
  const mascara = `linear-gradient(#000 0 0) top / 100% calc(100% - ${ancho / 2 - 1}px) no-repeat, radial-gradient(circle at 50% 0, #000 ${ancho / 2}px, transparent ${ancho / 2 + 0.5}px) bottom / ${ancho}px ${ancho / 2}px repeat-x`;
  return (
    <div
      style={{
        position: "absolute",
        inset: "0 0 auto 0",
        transformOrigin: "top",
        transform: `scaleY(${abierto})`,
        filter: "drop-shadow(0 2px 0 #cfc8c0) drop-shadow(0 12px 16px rgb(43 34 32 / 0.14))",
        zIndex: 5,
      }}
    >
      <div
        style={{
          height: alto,
          background: `repeating-linear-gradient(90deg, ${C.carmesi} 0 ${ancho}px, ${C.azulejo} ${ancho}px ${ancho * 2}px)`,
          mask: mascara,
          WebkitMask: mascara,
        }}
      />
    </div>
  );
}

// Celular con marco oscuro. El contenido va adentro, del ancho de la pantalla
export function Celular({ ancho, alto, children, style }: { ancho: number; alto: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        width: ancho,
        height: alto,
        borderRadius: ancho * 0.13,
        background: "#1c1716",
        padding: ancho * 0.03,
        boxShadow: "0 40px 80px rgb(43 34 32 / 0.35), inset 0 0 0 3px #3a3230",
        ...style,
      }}
    >
      <div style={{ width: "100%", height: "100%", borderRadius: ancho * 0.105, overflow: "hidden", position: "relative", background: C.azulejo }}>
        {children}
      </div>
    </div>
  );
}

// Una captura del Instagram actual recortada a la parte que interesa (en píxeles de la captura original)
export function Recorte({ src, ancho, origen }: { src: string; ancho: number; origen: { x: number; y: number; w: number; h: number; total: number } }) {
  const escala = ancho / origen.w;
  return (
    <div style={{ width: ancho, height: origen.h * escala, overflow: "hidden", position: "relative" }}>
      <Img
        src={staticFile(src)}
        style={{ position: "absolute", width: origen.total * escala, left: -origen.x * escala, top: -origen.y * escala }}
      />
    </div>
  );
}

// Eyebrow en mayúsculas con raya, como en el post de lanzamiento
export function Volanta({ children, color = C.carmesi, style }: { children: ReactNode; color?: string; style?: CSSProperties }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        fontFamily: FUENTE,
        fontSize: 32,
        fontWeight: 700,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color,
        ...style,
      }}
    >
      <span style={{ width: 56, height: 4, background: color }} />
      {children}
    </div>
  );
}

// Título grande que entra desde abajo
export function Titulo({ children, desde = 0, tam = 104, style }: { children: ReactNode; desde?: number; tam?: number; style?: CSSProperties }) {
  const e = useEntrada(desde);
  return (
    <h1
      style={{
        ...display,
        margin: 0,
        fontSize: tam,
        lineHeight: 1,
        color: C.tinta,
        opacity: e,
        transform: `translateY(${interpolate(e, [0, 1], [50, 0])}px)`,
        ...style,
      }}
    >
      {children}
    </h1>
  );
}

// Cartelito fluo de la cantidad ("los 2 kilos"), igual que en las ofertas de la web
export function Fluo({ children, tam = 22, style }: { children: ReactNode; tam?: number; style?: CSSProperties }) {
  return (
    <span
      style={{
        display: "inline-block",
        transform: "rotate(-2deg)",
        background: C.fluo,
        padding: `${tam * 0.12}px ${tam * 0.4}px`,
        fontFamily: FUENTE,
        fontSize: tam,
        lineHeight: 1.15,
        fontWeight: 900,
        color: C.tinta,
        textTransform: "uppercase",
        boxShadow: "0 2px 4px rgb(43 34 32 / 0.25)",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
}

const pesos = new Intl.NumberFormat("es-AR");

export type Oferta = { producto: string; precio: number; unidad: string; foto: string };

// Las 9 ofertas del post de la lluvia, con los mismos precios, para el antes y después
export const OFERTAS: Oferta[] = [
  { producto: "Pollo", precio: 3800, unidad: "el kilo", foto: "pollo" },
  { producto: "Pata muslo", precio: 9500, unidad: "los 3 kilos", foto: "pata-muslo" },
  { producto: "Suprema", precio: 16900, unidad: "los 2 kilos", foto: "supremas-de-pollo" },
  { producto: "Cajón de pollo", precio: 73000, unidad: "el cajón", foto: "cajon-de-pollo" },
  { producto: "Bondiola", precio: 9300, unidad: "el kilo", foto: "bondiola-de-cerdo" },
  { producto: "Milanesas", precio: 27000, unidad: "los 2 kilos", foto: "milanesas-de-carne" },
  { producto: "Marucha o paleta", precio: 27000, unidad: "los 2 kilos", foto: "marucha" },
  { producto: "Costeleta", precio: 27900, unidad: "los 2 kilos", foto: "costeleta" },
  { producto: "Pulpas", precio: 39000, unidad: "los 2 kilos", foto: "pulpa-de-ternera" },
];

// Colores e inclinaciones de las cartulinas, en el mismo orden que la web
const PAPELES = [
  { fondo: C.carmesi, texto: "#fff" },
  { fondo: C.rosada, texto: C.tinta },
  { fondo: C.carmesiOscuro, texto: "#fff" },
  { fondo: C.salmon, texto: C.tinta },
];
const GIROS = [-2, 1, -1, 2, 0.5, -1.5, 1.5];

// Una cartulina de oferta: foto del corte, nombre, cantidad y precio. `u` es la unidad de tamaño
export function Cartulina({ oferta, indice, u, aparece = 1 }: { oferta: Oferta; indice: number; u: number; aparece?: number }) {
  const papel = PAPELES[indice % PAPELES.length];
  return (
    <div
      style={{
        position: "relative",
        background: papel.fondo,
        color: papel.texto,
        padding: `${u * 0.9}px ${u * 0.6}px ${u * 0.6}px`,
        transform: `rotate(${GIROS[indice % GIROS.length]}deg) scale(${interpolate(aparece, [0, 1], [0.6, 1])})`,
        opacity: aparece,
        boxShadow: "0 10px 20px rgb(43 34 32 / 0.22)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Cinta de papel que sostiene la cartulina */}
      <span
        style={{
          position: "absolute",
          top: -u * 0.35,
          left: "50%",
          width: u * 2.6,
          height: u * 0.7,
          transform: "translateX(-50%) rotate(-2deg)",
          background: "rgb(239 230 207 / 0.85)",
          boxShadow: "0 1px 2px rgb(43 34 32 / 0.2)",
        }}
      />
      <div style={{ height: u * 3.6, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
        <Img
          src={staticFile(`ofertas/${oferta.foto}.webp`)}
          style={{ maxWidth: "108%", maxHeight: "100%", objectFit: "contain", filter: "drop-shadow(0 6px 6px rgb(0 0 0 / 0.25))" }}
        />
      </div>
      <div style={{ ...display, fontSize: u * 0.95, lineHeight: 1.05, marginTop: u * 0.4, minHeight: u * 2 }}>{oferta.producto}</div>
      <div style={{ marginTop: u * 0.2 }}>
        <Fluo tam={u * 0.62}>{oferta.unidad}</Fluo>
      </div>
      <div style={{ display: "flex", alignItems: "flex-start", marginTop: u * 0.3 }}>
        <span style={{ fontFamily: FUENTE, fontWeight: 900, fontSize: u * 0.9, marginTop: u * 0.25 }}>$</span>
        <span style={{ ...angosto, fontSize: u * 2.4, lineHeight: 0.9 }}>{pesos.format(oferta.precio)}</span>
      </div>
    </div>
  );
}

// Logo de Supercarnes Néstor (el mismo SVG de la web)
export function Logo({ ancho, style }: { ancho: number; style?: CSSProperties }) {
  return (
    <Img
      src={staticFile("logo-scn.svg")}
      style={{ width: ancho, filter: "drop-shadow(0 1px 0 #cfc8c0) drop-shadow(0 14px 18px rgb(43 34 32 / 0.18))", ...style }}
    />
  );
}

// Cuadro de la escena en que la voz va por una fracción de su frase (0 = arranca, 1 = termina).
// Sirve para que cada cosa aparezca cuando la voz la nombra, dure lo que dure el audio
export function momento(dur: number, fraccion: number) {
  return ANTES_DE_LA_VOZ + Math.round(fraccion * (dur - ANTES_DE_LA_VOZ - DESPUES_DE_LA_VOZ));
}
