// Escena 6: lo que gana Néstor y el cierre
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, Chip, display, Logo, texto, useTiempo } from "../marca";

const GANANCIAS = [
  { txt: "Más pedidos", s: 0.85 },
  { txt: "Clientes nuevos", sub: "que hoy no te conocen", s: 1.85 },
  { txt: "Una marca", sub: "que se ve tan bien como tu carne", s: 4.2 },
];

const MESES = ["Dic", "Ene", "Feb", "Mar", "Abr", "May", "Jun"];

export const Cierre: React.FC = () => {
  const { frame, f, p, pop, out } = useTiempo();

  const ganas = out(7.35, 0.25);
  const meses = p(7.35, 0.25) * out(10.35, 0.2);
  const urgencia = p(10.35, 0.2) * out(13.1, 0.25);
  const charla = p(13.1, 0.3);

  return (
    <AbsoluteFill style={{ background: C.noche }}>
      {/* ¿Qué ganás? */}
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px", opacity: ganas }}>
        <p style={{ ...display, fontSize: 96, color: C.salmon, opacity: p(0, 0.2) }}>¿Qué ganás?</p>
        <div style={{ marginTop: 70, display: "flex", flexDirection: "column", gap: 54 }}>
          {GANANCIAS.map((g, i) => (
            <div key={g.txt} style={{ display: "flex", gap: 34, alignItems: "flex-start", opacity: p(g.s, 0.2), translate: `${(1 - p(g.s, 0.45)) * -90}px 0` }}>
              <div style={{ ...display, fontSize: 40, color: C.noche, background: C.fluo, width: 78, height: 78, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 6 }}>
                {i + 1}
              </div>
              <div>
                <p style={{ ...display, fontSize: 94, color: C.blanco }}>{g.txt}</p>
                {g.sub && <p style={{ ...texto, fontSize: 42, color: C.rosada, marginTop: 14, fontWeight: 500 }}>{g.sub}</p>}
              </div>
            </div>
          ))}
        </div>
      </AbsoluteFill>

      {/* Si en diciembre funciona, seguimos todos los meses */}
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px", opacity: meses }}>
        <p style={{ ...display, fontSize: 88, color: C.blanco }}>
          Si diciembre
          <br />
          <span style={{ color: C.fluo }}>funciona…</span>
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 80 }}>
          {MESES.map((m, i) => {
            const s = 8.6 + i * 0.18;
            return (
              <div
                key={m}
                style={{
                  ...display,
                  fontSize: 34,
                  width: 114,
                  padding: "26px 0",
                  textAlign: "center",
                  borderRadius: 20,
                  background: i === 0 ? C.carmesi : "rgba(255,255,255,0.1)",
                  color: C.blanco,
                  border: i === 0 ? "none" : "2px solid rgba(255,255,255,0.2)",
                  opacity: p(s, 0.2),
                  scale: String(interpolate(pop(s), [0, 1], [0.6, 1])),
                }}
              >
                {m}
              </div>
            );
          })}
        </div>
        <p style={{ ...display, fontSize: 64, color: C.salmon, marginTop: 70, opacity: p(9.0, 0.3) }}>Seguimos todos los meses</p>
      </AbsoluteFill>

      {/* Urgencia */}
      <AbsoluteFill style={{ background: C.carmesi, justifyContent: "center", padding: "0 80px", opacity: urgencia }}>
        <p style={{ ...display, fontSize: 80, color: C.rosada }}>Para salir el</p>
        <p style={{ ...display, fontSize: 330, color: C.blanco, lineHeight: 0.85, marginTop: 20 }}>4</p>
        <p style={{ ...display, fontSize: 80, color: C.rosada, marginTop: 10 }}>de diciembre</p>
        <div style={{ marginTop: 70, alignSelf: "flex-start", opacity: p(11.6, 0.15), scale: String(interpolate(pop(11.6), [0, 1], [1.6, 1])), transformOrigin: "left center", rotate: "-3deg" }}>
          <Chip size={84}>Hay que arrancar ya</Chip>
        </div>
      </AbsoluteFill>

      {/* Cierre */}
      <AbsoluteFill style={{ background: C.blanco, alignItems: "center", justifyContent: "center", opacity: charla, padding: "0 80px" }}>
        <div style={{ scale: String(interpolate(pop(13.15, 0.6), [0, 1], [0.7, 1])) }}>
          <Logo w={520} />
        </div>
        <p style={{ ...display, fontSize: 104, color: C.tinta, textAlign: "center", marginTop: 80, opacity: p(13.4, 0.3) }}>
          ¿Lo
          <br />
          charlamos
          <br />
          <span style={{ color: C.carmesi }}>esta semana?</span>
        </p>
        <p
          style={{
            ...texto,
            fontSize: 38,
            color: C.gris,
            marginTop: 60,
            fontWeight: 500,
            textAlign: "center",
            opacity: p(14.4, 0.4),
          }}
        >
          Instagram · Campaña de fiestas
        </p>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 26, background: C.carmesi, scale: `${interpolate(frame, [f(13.2), f(16.5)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} 1`, transformOrigin: "left" }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
