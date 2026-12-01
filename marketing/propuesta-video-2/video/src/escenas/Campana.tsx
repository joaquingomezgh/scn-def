// Escena 5: la campaña de fiestas, con fechas
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, Chip, display, texto, useTiempo } from "../marca";

const FECHAS = [
  { dia: "Vie", num: "4", txt: "Sale la campaña", s: 5.15 },
  { dia: "Lun", num: "21", txt: "Cierran los pedidos de Navidad", s: 7.3 },
  { dia: "Mar", num: "29", txt: "Cierran los de Año Nuevo", s: 9.7 },
];

const MEDIOS = [
  { txt: "Reels", s: 11.95 },
  { txt: "Historias", s: 12.55 },
  { txt: "Publicidad paga", s: 13.3 },
];

// Planilla de ejemplo: lo que el local sabe con tiempo
const PLANILLA = [
  { suc: "Garibaldi", kg: "38 kg" },
  { suc: "Sáenz Peña", kg: "52 kg" },
  { suc: "Devoto", kg: "21 kg" },
];

export const Campana: React.FC = () => {
  const { p, pop } = useTiempo();
  const sube = p(4.95, 0.6);

  return (
    <AbsoluteFill style={{ background: C.carmesi }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 80% 10%, ${C.salmon} 0%, transparent 45%)`, opacity: 0.35 }} />

      {/* Título de la campaña: grande primero, después sube */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: interpolate(sube, [0, 1], [460, 100]),
          scale: String(interpolate(sube, [0, 1], [1, 0.55])),
          transformOrigin: "left top",
        }}
      >
        <div style={{ opacity: p(0.9, 0.2), scale: String(interpolate(pop(0.9), [0, 1], [0.5, 1])), transformOrigin: "left center", rotate: "-2deg", display: "inline-block" }}>
          <Chip size={50}>Prueba de un mes</Chip>
        </div>
        <p style={{ ...display, fontSize: 122, color: C.blanco, marginTop: 50 }}>
          {["Encargá", "tu carne", "de las fiestas"].map((l, i) => (
            <span key={l} style={{ display: "block", opacity: p(2.5 + i * 0.35, 0.2), translate: `${(1 - p(2.5 + i * 0.35, 0.4)) * -70}px 0` }}>
              {l}
            </span>
          ))}
          <span style={{ display: "block", color: C.fluo, opacity: p(3.9, 0.2), scale: String(interpolate(pop(3.9), [0, 1], [1.3, 1])), transformOrigin: "left center" }}>
            con tiempo
          </span>
        </p>
      </div>

      {/* Calendario */}
      <div style={{ position: "absolute", left: 80, right: 80, top: 600, display: "flex", flexDirection: "column", gap: 20 }}>
        {FECHAS.map((d) => (
          <div
            key={d.num}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 34,
              background: C.blanco,
              borderRadius: 26,
              padding: "22px 30px",
              opacity: p(d.s, 0.2),
              translate: `${(1 - p(d.s, 0.45)) * 200}px 0`,
              boxShadow: "0 18px 40px rgba(0,0,0,0.2)",
            }}
          >
            <div style={{ width: 130, textAlign: "center", borderRight: `3px solid ${C.linea}`, paddingRight: 26 }}>
              <p style={{ ...display, fontSize: 30, color: C.carmesi }}>{d.dia}</p>
              <p style={{ ...display, fontSize: 84, color: C.tinta }}>{d.num}</p>
              <p style={{ ...display, fontSize: 24, color: C.gris }}>Dic</p>
            </div>
            <p style={{ ...display, fontSize: 44, color: C.tinta, lineHeight: 1.05, flex: 1 }}>{d.txt}</p>
          </div>
        ))}
      </div>

      {/* Qué se usa */}
      <div style={{ position: "absolute", left: 80, right: 80, top: 1215, display: "flex", flexWrap: "wrap", gap: 18 }}>
        {MEDIOS.map((m) => (
          <div key={m.txt} style={{ opacity: p(m.s, 0.15), scale: String(interpolate(pop(m.s), [0, 1], [0.5, 1])) }}>
            <Chip fondo={C.carmesiOscuro} color={C.blanco} size={44} style={{ border: "3px solid rgba(255,255,255,0.4)" }}>
              {m.txt}
            </Chip>
          </div>
        ))}
      </div>

      {/* El local sabe con tiempo cuánto preparar */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 1390,
          background: C.noche,
          borderRadius: 30,
          padding: "36px 40px",
          opacity: p(15.1, 0.25),
          translate: `0 ${(1 - p(15.1, 0.5)) * 160}px`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <p style={{ ...display, fontSize: 46, color: C.blanco, lineHeight: 1.05 }}>
            Sabés con tiempo
            <br />
            <span style={{ color: C.fluo }}>cuánto preparar</span>
          </p>
          <Chip fondo={C.gris} color={C.blanco} size={24}>Ejemplo</Chip>
        </div>
        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 12 }}>
          {PLANILLA.map((r, i) => (
            <div key={r.suc} style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid rgba(255,255,255,0.12)", paddingTop: 12, opacity: p(15.6 + i * 0.25, 0.2) }}>
              <span style={{ ...texto, fontSize: 34, color: C.rosada, fontWeight: 600 }}>{r.suc}</span>
              <span style={{ ...display, fontSize: 36, color: C.blanco }}>{r.kg}</span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
