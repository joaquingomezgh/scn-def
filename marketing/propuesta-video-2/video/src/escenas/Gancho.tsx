// Escena 1: diciembre es tu mes más fuerte, ¿lo estás aprovechando?
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, display, texto, Recorte, useTiempo, Viñeta } from "../marca";

// Fotos que pasan detrás de las comidas de las fiestas
const FOTOS = [
  { src: "fotos/ref-horno.jpg", ancho: 738, alto: 1600, zona: { x: 0, y: 740, w: 738, h: 500 }, desde: 6.4 },
  { src: "fotos/corte-crudo.jpg", ancho: 630, alto: 630, desde: 7.25 },
  { src: "fotos/banderita.jpg", ancho: 1000, alto: 667, desde: 7.9 },
  { src: "fotos/asado-parrilla.jpg", ancho: 1201, alto: 675, desde: 8.6 },
];

const COMIDAS = [
  { txt: "Vitel toné", s: 6.4 },
  { txt: "Matambre", s: 7.05 },
  { txt: "Lechón", s: 7.9 },
  { txt: "El asado de", s: 8.35 },
  { txt: "Año Nuevo", s: 8.6, fluo: true },
];

export const Gancho: React.FC = () => {
  const { frame, f, p, pop, out } = useTiempo();

  // Bloque 1: "Néstor. Diciembre..."
  const bloque1 = out(6.3, 0.25);
  // Bloque 2: comidas sobre fotos
  const bloque2 = p(6.3, 0.2) * out(9.45, 0.25);
  // Bloque 3: la pregunta
  const bloque3 = p(9.45, 0.3);

  return (
    <AbsoluteFill style={{ background: C.noche }}>
      {/* 1. Diciembre */}
      <AbsoluteFill style={{ opacity: bloque1, justifyContent: "center", padding: "0 80px" }}>
        <p style={{ ...texto, color: C.salmon, fontSize: 56, opacity: p(0, 0.3), translate: `0 ${(1 - p(0)) * 30}px` }}>
          Néstor,
        </p>
        <h1
          style={{
            ...display,
            color: C.blanco,
            fontSize: 128,
            marginTop: 30,
            opacity: p(0.8, 0.2),
            scale: String(interpolate(pop(0.8, 0.5), [0, 1], [1.6, 1])),
            transformOrigin: "left center",
          }}
        >
          Diciembre
        </h1>
        <p style={{ ...display, color: C.blanco, fontSize: 60, marginTop: 40, lineHeight: 1.05, opacity: p(1.6) }}>
          es el mes que
          <br />
          más carne se vende
        </p>
        <div style={{ marginTop: 26, opacity: p(4.0, 0.3) }}>
          <span
            style={{
              ...display,
              fontSize: 60,
              color: C.tinta,
              background: C.fluo,
              padding: "6px 18px",
              display: "inline-block",
              clipPath: `inset(0 ${(1 - p(4.0, 0.5)) * 100}% 0 0)`,
            }}
          >
            en todo el año
          </span>
        </div>
      </AbsoluteFill>

      {/* 2. Las comidas de las fiestas sobre fotos que se suceden */}
      <AbsoluteFill style={{ opacity: bloque2 }}>
        {FOTOS.map((foto, i) => {
          const visible = frame >= f(foto.desde) && (i === FOTOS.length - 1 || frame < f(FOTOS[i + 1].desde));
          if (!visible) return null;
          const avance = (frame - f(foto.desde)) / 60;
          return (
            <Recorte
              key={foto.src}
              src={foto.src}
              ancho={foto.ancho}
              alto={foto.alto}
              zona={foto.zona}
              w={1080}
              h={1920}
              zoom={1.05 + avance * 0.08}
              style={{ position: "absolute", inset: 0 }}
              filtro="brightness(0.55) saturate(1.15)"
            />
          );
        })}
        <Viñeta fuerza={0.7} />
        <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 80px 300px" }}>
          {COMIDAS.map((c) => (
            <h2
              key={c.txt}
              style={{
                ...display,
                fontSize: 112,
                color: c.fluo ? C.fluo : C.blanco,
                opacity: p(c.s, 0.15),
                translate: `${(1 - p(c.s, 0.35)) * -60}px 0`,
                textShadow: "0 6px 30px rgba(0,0,0,0.5)",
              }}
            >
              {c.txt}
            </h2>
          ))}
        </AbsoluteFill>
      </AbsoluteFill>

      {/* 3. La pregunta */}
      <AbsoluteFill
        style={{
          opacity: bloque3,
          background: C.carmesi,
          justifyContent: "center",
          padding: "0 80px",
          clipPath: `circle(${p(9.45, 0.6) * 150}% at 50% 50%)`,
        }}
      >
        <p style={{ ...texto, color: C.rosada, fontSize: 54, marginBottom: 36, opacity: p(9.55) }}>
          La pregunta es una sola:
        </p>
        <h1 style={{ ...display, color: C.blanco, fontSize: 104, lineHeight: 1 }}>
          <span style={{ opacity: p(10.15, 0.2) }}>¿Tu Instagram </span>
          <span style={{ opacity: p(10.55, 0.2) }}>te está trayendo </span>
          <span
            style={{
              color: C.fluo,
              opacity: p(11.0, 0.2),
              display: "inline-block",
              scale: String(interpolate(pop(11.0), [0, 1], [1.3, 1])),
              transformOrigin: "left center",
            }}
          >
            esos pedidos?
          </span>
        </h1>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
