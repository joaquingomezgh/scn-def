// Escena 1: Instagram es la vidriera, y ya tiene público (4.346 seguidores)
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, angosto } from "../marca";
import { Azulejos, Celular, Titulo, Toldo, Volanta, momento, useEntrada } from "../piezas";
import type { PropsEscena } from "../Video";

// Posición del número de seguidores dentro de la captura del perfil (738 px de ancho)
const SEGUIDORES = { x: 470, y: 300 };

export function Vidriera({ dur }: PropsEscena) {
  const frame = useCurrentFrame();
  const toldo = useEntrada(0, 90);
  const celu = useEntrada(8, 80);
  // "Por eso Instagram es la vidriera..." y después "la miran más de cuatro mil personas"
  const vidriera = momento(dur, 0.4);
  const seguidores = momento(dur, 0.72);
  const cartel = useEntrada(seguidores, 140);
  const tituloViejo = interpolate(frame, [vidriera - 8, vidriera], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // El celular: 600 de ancho y la pantalla empieza 18 px adentro del marco
  const pantalla = 600 - 36;
  const escala = pantalla / 738;
  const celuArriba = 540;
  const anillo = { x: 240 + 18 + SEGUIDORES.x * escala, y: celuArriba + 18 + SEGUIDORES.y * escala };

  const cuenta = Math.round(interpolate(frame, [seguidores, seguidores + 45], [0, 4346], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const pulso = interpolate((frame - seguidores + 400) % 40, [0, 40], [0.7, 1.4]);

  return (
    <AbsoluteFill>
      <Azulejos />
      <Toldo abierto={toldo} />

      <div style={{ position: "absolute", top: 190, left: 80, right: 80 }}>
        <Volanta style={{ opacity: useEntrada(6) }}>Tu Instagram</Volanta>
        <div style={{ position: "relative", marginTop: 22 }}>
          <div style={{ position: "absolute", opacity: tituloViejo }}>
            <Titulo desde={10} tam={100}>
              Todos miran <span style={{ color: C.carmesi }}>el celular</span>
            </Titulo>
          </div>
          {frame >= vidriera - 8 && (
            <Titulo desde={vidriera - 4} tam={100}>
              La vidriera <span style={{ color: C.carmesi }}>más grande</span>
            </Titulo>
          )}
        </div>
      </div>

      <Celular
        ancho={600}
        alto={1300}
        style={{ position: "absolute", left: 240, top: celuArriba, transform: `translateY(${interpolate(celu, [0, 1], [900, 0])}px)` }}
      >
        <Img src={staticFile("instagram/perfil.webp")} style={{ width: "100%" }} />
      </Celular>

      {/* Anillo que marca los seguidores */}
      {frame > seguidores - 8 && (
        <div
          style={{
            position: "absolute",
            left: anillo.x - 80,
            top: anillo.y - 80,
            width: 160,
            height: 160,
            borderRadius: 80,
            border: `6px solid ${C.carmesi}`,
            transform: `scale(${pulso})`,
            opacity: interpolate(pulso, [0.7, 1.4], [1, 0]),
          }}
        />
      )}

      {/* El cartel con la cuenta de seguidores */}
      <div
        style={{
          position: "absolute",
          left: 420,
          top: 880,
          background: C.carmesi,
          color: "#fff",
          padding: "26px 40px 30px",
          transform: `rotate(-3deg) scale(${cartel})`,
          transformOrigin: "left top",
          boxShadow: "0 20px 40px rgb(43 34 32 / 0.3)",
        }}
      >
        <div style={{ ...angosto, fontSize: 170, lineHeight: 0.9 }}>{new Intl.NumberFormat("es-AR").format(cuenta)}</div>
        <div style={{ fontFamily: "Archivo", fontSize: 40, fontWeight: 700, marginTop: 8 }}>personas ya la miran</div>
      </div>
    </AbsoluteFill>
  );
}
