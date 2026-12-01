// Escena 4: qué es una campaña de marketing. Los posts sueltos se ordenan en un plan
// y abajo se arma el embudo: que te conozcan → que te elijan → que te compren
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FUENTE, display } from "../marca";
import { MiniPost, type TipoPost } from "../MiniPosts";
import { Azulejos, Fluo, Titulo, Toldo, Volanta, momento, useEntrada } from "../piezas";
import type { PropsEscena } from "../Video";

// Dónde está cada post cuando anda suelto, y adónde va cuando se ordena en el plan
const POSTS: { tipo: TipoPost; dia: string; suelto: { x: number; y: number; giro: number } }[] = [
  { tipo: "corte", dia: "LUN", suelto: { x: 80, y: 560, giro: -12 } },
  { tipo: "casa", dia: "MIÉ", suelto: { x: 660, y: 520, giro: 9 } },
  { tipo: "asado", dia: "VIE", suelto: { x: 130, y: 1080, giro: 7 } },
  { tipo: "ofertas", dia: "+", suelto: { x: 620, y: 1120, giro: -8 } },
];
const FILA = { y: 470, ancho: 220, separacion: 20, izq: 70 };

const EMBUDO = [
  { titulo: "Que te conozcan", bajada: "Contenido que la gente mira y comparte", fondo: C.rosada, texto: C.tinta, ancho: 960 },
  { titulo: "Que te elijan", bajada: "Confianza en la casa y en su gente", fondo: C.salmon, texto: C.tinta, ancho: 860 },
  { titulo: "Que te compren", bajada: "Ofertas claras y cómo encargarlas", fondo: C.carmesi, texto: "#fff", ancho: 760 },
];

function Escalon({ n, en }: { n: number; en: number }) {
  const e = useEntrada(en, 140);
  const p = EMBUDO[n];
  return (
    <div
      style={{
        width: p.ancho,
        height: 180,
        margin: "0 auto",
        background: p.fondo,
        color: p.texto,
        clipPath: "polygon(0 0, 100% 0, 94% 100%, 6% 100%)",
        display: "flex",
        alignItems: "center",
        gap: 26,
        padding: "0 80px",
        opacity: e,
        transform: `translateY(${interpolate(e, [0, 1], [40, 0])}px)`,
      }}
    >
      <span style={{ ...display, fontSize: 84, opacity: 0.5 }}>{n + 1}</span>
      <div>
        <div style={{ ...display, fontSize: 50, lineHeight: 1 }}>{p.titulo}</div>
        <div style={{ fontFamily: FUENTE, fontSize: 28, marginTop: 8, opacity: 0.85 }}>{p.bajada}</div>
      </div>
    </div>
  );
}

export function Campana({ dur }: PropsEscena) {
  const frame = useCurrentFrame();
  const cambioTitulo = momento(dur, 0.22);
  const ordenar = useEntrada(momento(dur, 0.4), 70);
  const tituloViejo = interpolate(frame, [cambioTitulo - 8, cambioTitulo], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // Mientras andan sueltos, los posts flotan un poco
  const vaiven = (i: number) => Math.sin((frame + i * 17) / 14) * 10 * (1 - ordenar);

  return (
    <AbsoluteFill>
      <Azulejos />
      <Toldo />

      <div style={{ position: "absolute", top: 170, left: 80, right: 80 }}>
        <Volanta style={{ opacity: useEntrada(0) }}>La propuesta</Volanta>
        <div style={{ position: "relative", marginTop: 22 }}>
          <div style={{ opacity: tituloViejo, position: "absolute" }}>
            <Titulo desde={4} tam={92} style={{ color: C.gris }}>
              No son posts sueltos
            </Titulo>
          </div>
          {frame >= cambioTitulo - 8 && (
            <Titulo desde={cambioTitulo - 4} tam={92}>
              Una campaña <span style={{ color: C.carmesi }}>de marketing</span>
            </Titulo>
          )}
        </div>
      </div>

      {POSTS.map((p, i) => {
        const x = interpolate(ordenar, [0, 1], [p.suelto.x, FILA.izq + i * (FILA.ancho + FILA.separacion)]);
        const y = interpolate(ordenar, [0, 1], [p.suelto.y, FILA.y]) + vaiven(i);
        const escala = interpolate(ordenar, [0, 1], [1, FILA.ancho / 340]);
        const giro = interpolate(ordenar, [0, 1], [p.suelto.giro, 0]);
        const entrada = useEntrada(6 + i * 6, 110);
        return (
          <div
            key={p.tipo}
            style={{
              position: "absolute",
              left: x,
              top: y,
              transformOrigin: "top left",
              transform: `rotate(${giro}deg) scale(${escala * entrada})`,
              opacity: entrada,
            }}
          >
            <MiniPost tipo={p.tipo} ancho={340} />
            <div style={{ marginTop: 14, textAlign: "center", opacity: ordenar, transform: `scale(${340 / FILA.ancho})`, transformOrigin: "top center" }}>
              <Fluo tam={30}>{p.dia}</Fluo>
            </div>
          </div>
        );
      })}

      <div style={{ position: "absolute", top: 880, left: 0, right: 0, display: "flex", flexDirection: "column", gap: 16 }}>
        <Escalon n={0} en={momento(dur, 0.7)} />
        <Escalon n={1} en={momento(dur, 0.82)} />
        <Escalon n={2} en={momento(dur, 0.92)} />
      </div>

      <div
        style={{
          position: "absolute",
          top: 1520,
          left: 0,
          right: 0,
          display: "grid",
          justifyItems: "center",
          opacity: useEntrada(momento(dur, 0.92) + 12),
        }}
      >
        <div style={{ ...display, fontSize: 60, color: C.tinta }}>↓</div>
        <Fluo tam={44}>Pedidos</Fluo>
      </div>
    </AbsoluteFill>
  );
}
