// Escena 3: la misma oferta, con los mismos precios, pasa del diseño actual al nuevo con una cortina
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { C, FUENTE } from "../marca";
import { PostNuevo } from "../PostNuevo";
import { Azulejos, Titulo, Toldo, Volanta, useEntrada } from "../piezas";
import type { PropsEscena } from "../Video";

const ANCHO = 820;
const ALTO = ANCHO * 1.25;
const ARRIBA = 470;

const MEJORAS = ["Una foto de cada corte", "Una imagen que se reconoce", "Siempre dice cómo encargar"];

function Etiqueta({ texto, fondo, color, lado, opacidad }: { texto: string; fondo: string; color: string; lado: "left" | "right"; opacidad: number }) {
  return (
    <div
      style={{
        position: "absolute",
        top: -34,
        [lado]: 24,
        background: fondo,
        color,
        padding: "10px 24px",
        fontFamily: FUENTE,
        fontSize: 34,
        fontWeight: 800,
        letterSpacing: "0.14em",
        transform: `rotate(${lado === "left" ? -3 : 3}deg)`,
        boxShadow: "0 6px 14px rgb(43 34 32 / 0.25)",
        opacity: opacidad,
        zIndex: 3,
      }}
    >
      {texto}
    </div>
  );
}

export function Despues(_: PropsEscena) {
  const frame = useCurrentFrame();
  const marco = useEntrada(4, 110);
  // La cortina corre de izquierda a derecha y deja ver el diseño nuevo
  const p = interpolate(frame, [36, 96], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });

  return (
    <AbsoluteFill>
      <Azulejos />
      <Toldo />

      <div style={{ position: "absolute", top: 170, left: 80, right: 80 }}>
        <Volanta style={{ opacity: useEntrada(0) }}>Misma carne, mismos precios</Volanta>
        <Titulo desde={4} tam={100} style={{ marginTop: 22 }}>
          Otra imagen
        </Titulo>
      </div>

      <div
        style={{
          position: "absolute",
          left: (1080 - ANCHO) / 2,
          top: ARRIBA,
          width: ANCHO,
          height: ALTO,
          transform: `scale(${interpolate(marco, [0, 1], [0.85, 1])})`,
          opacity: marco,
        }}
      >
        <Etiqueta texto="ANTES" fondo={C.tinta} color="#fff" lado="right" opacidad={interpolate(p, [0.7, 0.9], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        <Etiqueta texto="DESPUÉS" fondo={C.fluo} color={C.tinta} lado="left" opacidad={interpolate(p, [0.1, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />

        <div style={{ position: "absolute", inset: 0, overflow: "hidden", boxShadow: "0 30px 60px rgb(43 34 32 / 0.3)" }}>
          {/* Antes: el post de la lluvia, recortado al mismo formato */}
          <Img src={staticFile("instagram/oferta-lluvia.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />

          {/* Después: entra con la cortina */}
          <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>
            <PostNuevo ancho={ANCHO} aparicion={(i) => interpolate(frame, [50 + i * 5, 70 + i * 5], [0.5, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
          </div>
        </div>

        {/* El borde de la cortina */}
        {p > 0 && p < 1 && (
          <div style={{ position: "absolute", top: -10, bottom: -10, left: p * ANCHO - 4, width: 8, background: C.carmesi, zIndex: 4 }}>
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: 4,
                width: 84,
                height: 84,
                borderRadius: 42,
                background: C.carmesi,
                transform: "translate(-50%, -50%)",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                fontFamily: FUENTE,
                fontSize: 40,
                fontWeight: 900,
                boxShadow: "0 8px 18px rgb(43 34 32 / 0.3)",
              }}
            >
              ‹ ›
            </div>
          </div>
        )}
      </div>

      <div style={{ position: "absolute", top: ARRIBA + ALTO + 50, left: 80, right: 80, display: "flex", flexDirection: "column", gap: 16 }}>
        {MEJORAS.map((m, i) => {
          const e = interpolate(frame, [110 + i * 16, 124 + i * 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={m} style={{ display: "flex", alignItems: "center", gap: 20, opacity: e, transform: `translateX(${(1 - e) * -40}px)` }}>
              <span
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 26,
                  background: C.perejil,
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontFamily: FUENTE,
                  fontSize: 34,
                  fontWeight: 900,
                }}
              >
                ✓
              </span>
              <span style={{ fontFamily: FUENTE, fontSize: 44, fontWeight: 700, color: C.tinta }}>{m}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
