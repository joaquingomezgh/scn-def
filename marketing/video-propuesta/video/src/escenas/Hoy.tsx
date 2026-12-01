// Escena 2: las ofertas de hoy son siempre una lista de precios sobre un fondo distinto
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, FUENTE } from "../marca";
import { Azulejos, Recorte, Titulo, Volanta, momento, useEntrada } from "../piezas";
import type { PropsEscena } from "../Video";

// Las tres ofertas reales, recortadas de las capturas (coordenadas en la captura original)
const POSTS = [
  { x: 40, y: 440, giro: -7, desde: 8 },
  { x: 320, y: 500, giro: 2, desde: 22 },
  { x: 600, y: 440, giro: 8, desde: 36 },
];

// Lo que falta, en el momento en que lo dice la voz
const FALTAS = [
  { texto: "Solo una lista de precios", cuando: 0.22 },
  { texto: "Sin fotos de la carne", cuando: 0.42 },
  { texto: "No dice cómo encargar", cuando: 0.6 },
];

function Post({ i, apagarEn }: { i: number; apagarEn: number }) {
  const p = POSTS[i];
  const e = useEntrada(p.desde, 100);
  const frame = useCurrentFrame();
  // Después de nombrar lo que falta, los posts se apagan un poco
  const apagado = interpolate(frame, [apagarEn, apagarEn + 25], [0, 0.55], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const contenido =
    i === 0 ? (
      <Img src={staticFile("instagram/oferta-lluvia.webp")} style={{ width: 440, display: "block" }} />
    ) : (
      <Recorte
        src={i === 1 ? "instagram/oferta-lapacho.webp" : "instagram/oferta-claveles.jpg"}
        ancho={440}
        origen={{ x: 0, y: 315, w: 738, h: 920, total: 738 }}
      />
    );
  return (
    <div
      style={{
        position: "absolute",
        left: p.x,
        top: p.y,
        transform: `translateX(${interpolate(e, [0, 1], [900, 0])}px) rotate(${p.giro * e}deg)`,
        boxShadow: "0 24px 48px rgb(43 34 32 / 0.3)",
        border: "10px solid #fff",
        filter: `grayscale(${apagado})`,
        opacity: interpolate(apagado, [0, 0.55], [1, 0.75]),
      }}
    >
      {contenido}
    </div>
  );
}

function Falta({ texto, desde }: { texto: string; desde: number }) {
  const e = useEntrada(desde, 160);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        background: "#fff",
        padding: "18px 30px 18px 18px",
        boxShadow: "0 8px 20px rgb(43 34 32 / 0.14)",
        border: `2px solid ${C.linea}`,
        opacity: e,
        transform: `translateX(${interpolate(e, [0, 1], [-60, 0])}px)`,
        alignSelf: "flex-start",
      }}
    >
      <span
        style={{
          width: 58,
          height: 58,
          borderRadius: 29,
          background: C.carmesi,
          color: "#fff",
          display: "grid",
          placeItems: "center",
          fontFamily: FUENTE,
          fontSize: 40,
          fontWeight: 900,
        }}
      >
        ✕
      </span>
      <span style={{ fontFamily: FUENTE, fontSize: 46, fontWeight: 700, color: C.tinta }}>{texto}</span>
    </div>
  );
}

export function Hoy({ dur }: PropsEscena) {
  // "La gente la ve y sigue de largo"
  const deLargo = momento(dur, 0.78);
  const pie = useEntrada(deLargo);
  return (
    <AbsoluteFill>
      <Azulejos color={C.marmol} />

      <div style={{ position: "absolute", top: 150, left: 80, right: 80 }}>
        <Volanta color={C.gris} style={{ opacity: useEntrada(0) }}>Las ofertas, hoy</Volanta>
        <Titulo desde={4} tam={96} style={{ marginTop: 22 }}>
          Siempre lo mismo
        </Titulo>
      </div>

      {POSTS.map((_, i) => (
        <Post key={i} i={i} apagarEn={deLargo} />
      ))}

      <div style={{ position: "absolute", top: 1230, left: 80, right: 80, display: "flex", flexDirection: "column", gap: 22 }}>
        {FALTAS.map((f) => (
          <Falta key={f.texto} texto={f.texto} desde={momento(dur, f.cuando)} />
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 1700,
          fontFamily: FUENTE,
          fontSize: 36,
          color: C.gris,
          opacity: pie,
        }}
      >
        Entre 12 y 23 me gusta por oferta, con 4.346 seguidores.
      </div>
    </AbsoluteFill>
  );
}
