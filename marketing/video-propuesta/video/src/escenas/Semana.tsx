// Escena 5: la semana de la campaña. Cada día tiene su publicación y su trabajo dentro del embudo
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { C, FUENTE, display } from "../marca";
import { Azulejos, Fluo, Logo, Titulo, Toldo, Volanta, momento, useEntrada } from "../piezas";
import type { PropsEscena } from "../Video";

type Fila = { dia: string; titulo: string; bajada: string; trabajo: string; cuando: number; foto?: string; logo?: boolean; oferta?: boolean };

// `cuando` es el momento en que la voz nombra cada día
const SEMANA: Fila[] = [
  { dia: "LUN", titulo: "El corte", bajada: "y cómo cocinarlo", trabajo: "Que te conozcan", cuando: 0.17, foto: "vacio" },
  { dia: "MIÉ", titulo: "La casa", bajada: "tu gente, la higiene y la atención", trabajo: "Que te elijan", cuando: 0.35, logo: true },
  { dia: "VIE", titulo: "El asado del finde", bajada: "qué llevar y para cuántos", trabajo: "Que te compren", cuando: 0.56, foto: "costilla" },
  { dia: "+", titulo: "Las ofertas", bajada: "con un diseño que se reconoce", trabajo: "Que te compren", cuando: 0.72, foto: "pollo", oferta: true },
];

function Renglon({ fila, desde }: { fila: Fila; desde: number }) {
  const e = useEntrada(desde, 130);
  const sello = useEntrada(desde + 14, 160);
  return (
    <div
      style={{
        position: "relative",
        height: 230,
        display: "flex",
        alignItems: "center",
        gap: 30,
        background: fila.oferta ? C.fluo : "#fff",
        border: `2px solid ${fila.oferta ? C.fluo : C.linea}`,
        boxShadow: "0 12px 26px rgb(43 34 32 / 0.14)",
        padding: "0 26px",
        opacity: e,
        transform: `translateX(${interpolate(e, [0, 1], [-700, 0])}px)`,
      }}
    >
      <div
        style={{
          width: 130,
          height: 130,
          flexShrink: 0,
          background: fila.oferta ? C.tinta : C.carmesi,
          color: "#fff",
          display: "grid",
          placeItems: "center",
          ...display,
          fontSize: fila.oferta ? 76 : 44,
        }}
      >
        {fila.dia}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ ...display, fontSize: 48, lineHeight: 1.02, color: C.tinta }}>{fila.titulo}</div>
        <div style={{ fontFamily: FUENTE, fontSize: 32, color: fila.oferta ? C.tinta : C.gris, marginTop: 8 }}>{fila.bajada}</div>
      </div>
      <div style={{ width: 180, height: 170, flexShrink: 0, display: "grid", placeItems: "center" }}>
        {fila.foto && <Img src={staticFile(`ofertas/${fila.foto}.webp`)} style={{ maxWidth: "100%", maxHeight: "100%", filter: "drop-shadow(0 8px 8px rgb(0 0 0 / 0.25))" }} />}
        {fila.logo && <Logo ancho={150} />}
      </div>

      {/* El trabajo de esta publicación dentro del embudo */}
      <div
        style={{
          position: "absolute",
          right: 20,
          top: -22,
          background: fila.oferta ? C.carmesi : C.tinta,
          color: "#fff",
          padding: "8px 18px",
          fontFamily: FUENTE,
          fontSize: 26,
          fontWeight: 800,
          transform: `rotate(2deg) scale(${sello})`,
          opacity: sello,
        }}
      >
        {fila.trabajo}
      </div>
    </div>
  );
}

export function Semana({ dur }: PropsEscena) {
  return (
    <AbsoluteFill>
      <Azulejos />
      <Toldo />

      <div style={{ position: "absolute", top: 170, left: 80, right: 80 }}>
        <Volanta style={{ opacity: useEntrada(0) }}>Cada semana</Volanta>
        <Titulo desde={4} tam={100} style={{ marginTop: 22 }}>
          3 posts por semana
        </Titulo>
        <div style={{ marginTop: 26, opacity: useEntrada(momento(dur, 0.1)) }}>
          <Fluo tam={44}>+ las ofertas</Fluo>
        </div>
      </div>

      <div style={{ position: "absolute", top: 660, left: 60, right: 60, display: "flex", flexDirection: "column", gap: 44 }}>
        {SEMANA.map((f) => (
          <Renglon key={f.dia} fila={f} desde={momento(dur, f.cuando)} />
        ))}
      </div>
    </AbsoluteFill>
  );
}
