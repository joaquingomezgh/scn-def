// Escena 3: el mismo Instagram, bien hecho
import React from "react";
import { AbsoluteFill, interpolate, Img, staticFile } from "remotion";
import { C, Celular, Chip, display, PANTALLA, texto, useTiempo } from "../marca";
import { CUADRICULA, PantallaReel, PerfilNuevo } from "../piezas";

const ANCHO_CEL = 700;

export const Despues: React.FC = () => {
  const { frame, fps, f, p, pop, out } = useTiempo();
  const pant = PANTALLA(ANCHO_CEL);
  const lado = (pant.w - 6) / 3;

  const celular = out(7.4, 0.3);
  const semana = p(7.4, 0.3);

  // Pantallas dentro del celular
  const enPerfil = frame < f(3.85);
  const enReel = frame >= f(3.85) && frame < f(5.3);
  const enHistoria = frame >= f(5.3);

  const etiqueta = enPerfil ? "Así podría verse" : enReel ? "Reels que dan hambre" : "Historias que piden";

  return (
    <AbsoluteFill style={{ background: C.noche }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, ${C.carmesiOscuro} 0%, transparent 65%)`, opacity: 0.8 }} />

      {/* El celular con las piezas nuevas */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 100, opacity: celular }}>
        <Chip size={44} style={{ opacity: p(0, 0.3), translate: `0 ${(1 - p(0)) * -30}px` }}>
          {etiqueta}
        </Chip>
        <Celular
          w={ANCHO_CEL}
          style={{
            marginTop: 46,
            translate: `0 ${(1 - p(0, 0.6)) * 700}px`,
          }}
        >
          {enPerfil && (
            <div
              style={{
                width: pant.w,
                height: pant.h,
                // "La carne de protagonista": acerca a la cuadrícula
                scale: String(interpolate(p(2.0, 1.2), [0, 1], [1, 1.55])),
                transformOrigin: "50% 78%",
              }}
            >
              <PerfilNuevo w={pant.w} />
              <div style={{ display: "grid", gridTemplateColumns: `repeat(3, ${lado}px)`, gap: 3 }}>
                {CUADRICULA.map((Pieza, i) => (
                  <div key={i} style={{ opacity: p(0.3 + i * 0.12, 0.25), scale: String(interpolate(p(0.3 + i * 0.12, 0.4), [0, 1], [0.8, 1])) }}>
                    <Pieza s={lado} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {enReel && (
            <PantallaReel
              w={pant.w}
              h={pant.h}
              zoom={1 + (frame - f(3.85)) / fps * 0.06}
              titulo={
                <div style={{ opacity: p(3.95, 0.3) }}>
                  <p style={{ ...texto, fontSize: 32, color: C.fluo, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>Año Nuevo</p>
                  <p style={{ ...display, fontSize: 70, color: C.blanco, marginTop: 12 }}>
                    El asado
                    <br />
                    se encarga
                    <br />
                    <span style={{ color: C.fluo }}>hoy</span>
                  </p>
                </div>
              }
            />
          )}
          {enHistoria && <Historia w={pant.w} h={pant.h} />}
        </Celular>
      </AbsoluteFill>

      {/* Tres publicaciones por semana, además de las ofertas */}
      <AbsoluteFill style={{ opacity: semana, justifyContent: "center", padding: "0 80px" }}>
        <p style={{ ...display, fontSize: 250, color: C.fluo, scale: String(interpolate(pop(7.45), [0, 1], [1.4, 1])), transformOrigin: "left center" }}>3</p>
        <p style={{ ...display, fontSize: 84, color: C.blanco, marginTop: 10 }}>por semana</p>
        <div style={{ marginTop: 70, display: "flex", flexDirection: "column", gap: 22 }}>
          {[
            { dia: "Lunes", que: "Reel", s: 7.9 },
            { dia: "Miércoles", que: "Carrusel", s: 8.2 },
            { dia: "Viernes", que: "Historias", s: 8.5 },
          ].map((d) => (
            <div
              key={d.dia}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "rgba(255,255,255,0.08)",
                border: "2px solid rgba(255,255,255,0.15)",
                borderRadius: 20,
                padding: "26px 36px",
                opacity: p(d.s, 0.25),
                translate: `${(1 - p(d.s, 0.4)) * 80}px 0`,
              }}
            >
              <span style={{ ...display, fontSize: 52, color: C.blanco }}>{d.dia}</span>
              <span style={{ ...texto, fontSize: 46, color: C.salmon, fontWeight: 700 }}>{d.que}</span>
            </div>
          ))}
          <div style={{ opacity: p(9.0, 0.2), scale: String(interpolate(pop(9.0), [0, 1], [0.6, 1])), alignSelf: "flex-start", marginTop: 14, rotate: "-2deg" }}>
            <Chip size={56}>+ las ofertas</Chip>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Historia de muestra: invita a encargar por WhatsApp
const Historia: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const { p, pop } = useTiempo();
  return (
    <div style={{ width: w, height: h, background: C.carmesi, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 24, left: 20, right: 20, display: "flex", gap: 6 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: i === 0 ? C.blanco : "rgba(255,255,255,0.35)" }} />
        ))}
      </div>
      <p style={{ ...display, fontSize: 60, color: C.blanco, position: "absolute", left: 48, right: 48, top: 110, opacity: p(5.35, 0.3) }}>
        ¿Ya encargaste
        <br />
        la carne para
        <br />
        <span style={{ color: C.fluo }}>Navidad?</span>
      </p>
      <Img
        src={staticFile("cortes/vacio.webp")}
        style={{ position: "absolute", width: w * 0.86, left: w * 0.07, top: h * 0.33, rotate: "-6deg", translate: `${(1 - p(5.4, 0.5)) * w}px 0` }}
      />
      <div style={{ position: "absolute", left: 48, right: 48, top: h * 0.67, display: "flex", gap: 14, opacity: p(5.9, 0.3) }}>
        {["Sí, ya está", "Todavía no"].map((o, i) => (
          <div key={o} style={{ flex: 1, background: C.blanco, borderRadius: 18, padding: "22px 0", textAlign: "center", ...texto, fontSize: 30, fontWeight: 800, color: i === 1 ? C.carmesi : C.tinta }}>
            {o}
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 90,
          translate: "-50% 0",
          background: C.whatsapp,
          color: C.blanco,
          borderRadius: 999,
          padding: "24px 40px",
          whiteSpace: "nowrap",
          ...display,
          fontSize: 30,
          scale: String(interpolate(pop(6.4), [0, 1], [0.4, 1])),
          opacity: p(6.4, 0.15),
        }}
      >
        Pedí por WhatsApp →
      </div>
    </div>
  );
};
