// Escena 7: las ventajas para Néstor. Más gente, más clientes, más pedidos, y él solo pasa las ofertas
import { Heart, ShoppingBag, Users } from "lucide-react";
import type { ComponentType } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FUENTE, display } from "../marca";
import { Azulejos, Titulo, Toldo, Volanta, momento, useEntrada } from "../piezas";
import type { PropsEscena } from "../Video";

const VENTAJAS: { texto: string; Icono: ComponentType<{ size: number; color: string; strokeWidth: number }>; cuando: number }[] = [
  { texto: "Más gente te conoce", Icono: Users, cuando: 0.06 },
  { texto: "Más clientes te eligen", Icono: Heart, cuando: 0.24 },
  { texto: "Más pedidos", Icono: ShoppingBag, cuando: 0.44 },
];

// Tres barritas que crecen: la idea de "más", sin inventar números
function Barras({ crece }: { crece: number }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 110 }}>
      {[0.35, 0.65, 1].map((h, i) => (
        <div
          key={i}
          style={{
            width: 30,
            height: 110 * h * interpolate(crece, [i * 0.2, i * 0.2 + 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            background: i === 2 ? C.carmesi : C.salmon,
          }}
        />
      ))}
    </div>
  );
}

function Ventaja({ i, dur }: { i: number; dur: number }) {
  const frame = useCurrentFrame();
  const v = VENTAJAS[i];
  const en = momento(dur, v.cuando);
  const e = useEntrada(en, 130);
  const crece = interpolate(frame, [en, en + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        height: 180,
        display: "flex",
        alignItems: "center",
        gap: 34,
        background: "#fff",
        border: `2px solid ${C.linea}`,
        boxShadow: "0 12px 26px rgb(43 34 32 / 0.12)",
        padding: "0 40px 0 30px",
        opacity: e,
        transform: `translateX(${interpolate(e, [0, 1], [-600, 0])}px)`,
      }}
    >
      <div style={{ width: 120, height: 120, borderRadius: 60, background: C.carmesi, display: "grid", placeItems: "center", flexShrink: 0 }}>
        <v.Icono size={62} color="#fff" strokeWidth={2.2} />
      </div>
      <div style={{ ...display, fontSize: 52, lineHeight: 1.02, color: C.tinta, flex: 1 }}>{v.texto}</div>
      <Barras crece={crece} />
    </div>
  );
}

export function Ventajas({ dur }: PropsEscena) {
  const cartel = useEntrada(momento(dur, 0.6), 120);
  return (
    <AbsoluteFill>
      <Azulejos />
      <Toldo />

      <div style={{ position: "absolute", top: 170, left: 80, right: 80 }}>
        <Volanta style={{ opacity: useEntrada(0) }}>Para tu negocio</Volanta>
        <Titulo desde={2} tam={100} style={{ marginTop: 22 }}>
          ¿El resultado?
        </Titulo>
      </div>

      <div style={{ position: "absolute", top: 470, left: 70, right: 70, display: "flex", flexDirection: "column", gap: 30 }}>
        {VENTAJAS.map((_, i) => (
          <Ventaja key={i} i={i} dur={dur} />
        ))}
      </div>

      {/* La cartulina amarilla: lo único que tiene que hacer Néstor */}
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          top: 1170,
          background: C.fluo,
          padding: "60px 56px 54px",
          transform: `rotate(-2deg) scale(${interpolate(cartel, [0, 1], [0.7, 1])})`,
          opacity: cartel,
          boxShadow: "0 24px 48px rgb(43 34 32 / 0.25)",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: -18,
            left: "50%",
            width: 160,
            height: 40,
            transform: "translateX(-50%) rotate(-3deg)",
            background: "rgb(239 230 207 / 0.9)",
            boxShadow: "0 1px 2px rgb(43 34 32 / 0.2)",
          }}
        />
        <div style={{ ...display, fontSize: 76, lineHeight: 1.02, color: C.tinta }}>
          Vos solo pasás <span style={{ color: C.carmesi }}>las ofertas.</span>
        </div>
        <div style={{ fontFamily: FUENTE, fontSize: 38, lineHeight: 1.3, color: C.tinta, marginTop: 22 }}>
          Diseño, publicaciones y web: <b>no te ocupás de nada.</b>
        </div>
      </div>
    </AbsoluteFill>
  );
}
