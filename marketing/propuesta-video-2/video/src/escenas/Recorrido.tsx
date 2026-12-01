// Escena 4: cómo un reel se convierte en un pedido (Instagram → web → WhatsApp → local)
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Azulejos, C, Celular, Chip, display, Logo, PANTALLA, texto, Toldo, useTiempo } from "../marca";
import { PantallaReel } from "../piezas";

const ANCHO_CEL = 580;

const PASOS = [
  { txt: "Instagram", s: 3.0 },
  { txt: "Web", s: 4.9 },
  { txt: "WhatsApp", s: 9.1 },
  { txt: "Pedido", s: 11.1 },
];

// Sucursales de San Francisco, tal cual están en la web
const SUCURSALES = ["1° de Mayo", "Sáenz Peña", "Garibaldi", "Libertador Norte", "Liniers", "Caseros", "Rivadavia"];

export const Recorrido: React.FC = () => {
  const { frame, fps, f, p, pop, out } = useTiempo();
  const pant = PANTALLA(ANCHO_CEL);

  const titulo = out(2.75, 0.25);
  const camino = p(2.75, 0.3);

  const pantalla = frame < f(4.9) ? "reel" : frame < f(7.0) ? "web" : frame < f(9.0) ? "lista" : "chat";

  return (
    <AbsoluteFill>
      <Azulejos />

      {/* Pregunta inicial */}
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px", opacity: titulo }}>
        <p style={{ ...display, fontSize: 108, color: C.tinta, opacity: p(0, 0.3) }}>
          ¿Y cómo
          <br />
          se convierte
          <br />
          en <span style={{ color: C.carmesi }}>plata?</span>
        </p>
        <div style={{ marginTop: 50, opacity: p(1.95, 0.15), scale: String(interpolate(pop(1.95), [0, 1], [0.5, 1])), alignSelf: "flex-start" }}>
          <Chip size={64}>Fácil.</Chip>
        </div>
      </AbsoluteFill>

      {/* El recorrido */}
      <AbsoluteFill style={{ opacity: camino, alignItems: "center", paddingTop: 110 }}>
        {/* Riel con los 4 pasos */}
        <div style={{ display: "flex", alignItems: "center", width: 920, justifyContent: "space-between", position: "relative" }}>
          <div style={{ position: "absolute", left: 40, right: 40, top: 38, height: 6, background: C.linea }} />
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 38,
              height: 6,
              background: C.carmesi,
              width: interpolate(frame, [f(3.0), f(4.9), f(9.1), f(11.1)], [0, 280, 560, 840], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          />
          {PASOS.map((paso, i) => {
            const activo = p(paso.s, 0.3);
            return (
              <div key={paso.txt} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, zIndex: 1, width: 180 }}>
                <div
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: "50%",
                    background: activo > 0.5 ? C.carmesi : C.blanco,
                    border: `6px solid ${activo > 0.5 ? C.carmesi : C.linea}`,
                    color: activo > 0.5 ? C.blanco : C.gris,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    ...display,
                    fontSize: 38,
                    scale: String(1 + Math.sin(activo * Math.PI) * 0.25),
                  }}
                >
                  {i + 1}
                </div>
                <p style={{ ...texto, fontSize: 30, fontWeight: 800, color: activo > 0.5 ? C.tinta : C.gris }}>{paso.txt}</p>
              </div>
            );
          })}
        </div>

        <div style={{ position: "relative", marginTop: 40 }}>
          <Celular w={ANCHO_CEL} style={{ translate: `0 ${(1 - p(2.8, 0.6)) * 900}px` }}>
            {pantalla === "reel" && (
              <div style={{ position: "relative" }}>
                <PantallaReel
                  w={pant.w}
                  h={pant.h}
                  zoom={1.05 + (frame - f(3.0)) / fps * 0.05}
                  src="fotos/corte-crudo.jpg"
                  ancho={630}
                  alto={630}
                  titulo={
                    <p style={{ ...display, fontSize: 64, color: C.blanco }}>
                      Matambre
                      <br />
                      <span style={{ color: C.fluo }}>para las fiestas</span>
                    </p>
                  }
                />
                <div style={{ position: "absolute", left: "50%", top: pant.h * 0.62, translate: "-50% 0", background: C.blanco, borderRadius: 18, padding: "20px 30px", ...display, fontSize: 32, color: C.carmesi, whiteSpace: "nowrap" }}>
                  🔗 Encargalo acá
                </div>
                <Toque x={pant.w / 2} y={pant.h * 0.62 + 40} prog={p(4.45, 0.45)} />
              </div>
            )}
            {pantalla === "web" && <Web w={pant.w} h={pant.h} />}
            {pantalla === "lista" && <Lista w={pant.w} h={pant.h} />}
            {pantalla === "chat" && <Chat w={pant.w} h={pant.h} />}
          </Celular>

          {/* Aclaración: es un ejemplo */}
          <div style={{ position: "absolute", left: 0, right: 0, top: pant.h + 70, textAlign: "center", rotate: "-3deg", opacity: p(3.0, 0.3) * out(11.0) }}>
            <Chip fondo={C.tinta} color={C.blanco} size={34}>Ejemplo: Laura</Chip>
          </div>

          {/* Le llega el pedido al local */}
          <div
            style={{
              position: "absolute",
              left: -110,
              right: -110,
              bottom: 120,
              background: C.blanco,
              borderRadius: 28,
              padding: "34px 40px",
              boxShadow: "0 30px 80px rgba(0,0,0,0.3)",
              borderLeft: `14px solid ${C.whatsapp}`,
              opacity: p(11.1, 0.2),
              translate: `0 ${(1 - p(11.1, 0.5)) * 300}px`,
            }}
          >
            <p style={{ ...texto, fontSize: 30, color: C.perejil, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em" }}>✓ Pedido nuevo · Garibaldi</p>
            <p style={{ ...display, fontSize: 48, color: C.tinta, marginTop: 14, lineHeight: 1.05 }}>
              2 kg de matambre
              <br />3 kg de vacío
            </p>
            <p style={{ ...texto, fontSize: 30, color: C.gris, marginTop: 8, fontWeight: 500 }}>Retira el 24 a la mañana</p>
          </div>
        </div>

        {/* Sin llamar, sin esperar */}
        <div style={{ position: "absolute", bottom: 70, display: "flex", gap: 24, opacity: p(12.3, 0.2) }}>
          <Chip fondo={C.carmesi} color={C.blanco} size={46}>Sin llamar</Chip>
          <Chip fondo={C.carmesi} color={C.blanco} size={46} style={{ opacity: p(12.9, 0.2) }}>
            Sin esperar
          </Chip>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Círculo que marca un toque en la pantalla
const Toque: React.FC<{ x: number; y: number; prog: number }> = ({ x, y, prog }) => (
  <div
    style={{
      position: "absolute",
      left: x - 60,
      top: y - 60,
      width: 120,
      height: 120,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.55)",
      border: "5px solid white",
      opacity: prog > 0 ? 1 - prog * 0.6 : 0,
      scale: String(0.5 + prog * 0.8),
    }}
  />
);

const Web: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const { p } = useTiempo();
  return (
    <div style={{ width: w, height: h, background: C.blanco, position: "relative" }}>
      <div style={{ background: C.marmol, padding: "70px 0 0" }}>
        <p style={{ ...texto, fontSize: 22, color: C.gris, textAlign: "center", paddingBottom: 14 }}>supercarnesnestor.com</p>
        <Toldo alto={56} ancho={44} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "50px 40px" }}>
        <Logo w={230} />
        <p style={{ ...display, fontSize: 54, color: C.tinta, textAlign: "center", marginTop: 40, opacity: p(5.0, 0.3) }}>
          Encargá tu carne
          <br />
          de las <span style={{ color: C.carmesi }}>fiestas</span>
        </p>
        <div style={{ marginTop: 50, background: C.carmesi, color: C.blanco, borderRadius: 16, padding: "26px 40px", ...display, fontSize: 30, whiteSpace: "nowrap", opacity: p(5.5, 0.3) }}>
          Elegí tu sucursal
        </div>
      </div>
      <Toque x={w / 2} y={h * 0.74} prog={p(6.4, 0.45)} />
    </div>
  );
};

const Lista: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const { p } = useTiempo();
  const elegida = p(8.0, 0.25);
  return (
    <div style={{ width: w, height: h, background: C.marmol, padding: "80px 30px 0" }}>
      <p style={{ ...display, fontSize: 38, color: C.tinta, paddingLeft: 10, lineHeight: 1.05 }}>
        ¿Cuál te
        <br />
        queda cerca?
      </p>
      <p style={{ ...texto, fontSize: 24, color: C.gris, padding: "10px 10px 20px", fontWeight: 500 }}>San Francisco</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {SUCURSALES.map((s, i) => {
          const es = s === "Garibaldi";
          return (
            <div
              key={s}
              style={{
                background: es && elegida > 0.5 ? C.carmesi : C.blanco,
                color: es && elegida > 0.5 ? C.blanco : C.tinta,
                borderRadius: 16,
                padding: "24px 26px",
                display: "flex",
                justifyContent: "space-between",
                opacity: p(7.05 + i * 0.07, 0.2),
                scale: es ? String(1 + Math.sin(elegida * Math.PI) * 0.06) : "1",
              }}
            >
              <span style={{ ...texto, fontSize: 30, fontWeight: 700 }}>{s}</span>
              <span style={{ ...texto, fontSize: 30, color: es && elegida > 0.5 ? C.blanco : C.whatsapp, fontWeight: 800 }}>WhatsApp</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Chat: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const { p } = useTiempo();
  const mensaje = "¡Hola! Quiero encargar 2 kg de matambre y 3 kg de vacío para el 24. Lo retiro a la mañana.";
  const letras = Math.round(p(9.2, 1.3, (x) => x) * mensaje.length);
  return (
    <div style={{ width: w, height: h, background: "#ece5dd", position: "relative" }}>
      <div style={{ background: "#075e54", padding: "70px 28px 26px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 70, height: 70, borderRadius: "50%", background: C.blanco, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Logo w={56} />
        </div>
        <div>
          <p style={{ ...texto, fontSize: 30, color: C.blanco, fontWeight: 700 }}>Supercarnes Néstor</p>
          <p style={{ ...texto, fontSize: 22, color: "#cfe9e5", fontWeight: 500 }}>Sucursal Garibaldi</p>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 24,
          top: 260,
          maxWidth: w * 0.8,
          background: "#dcf8c6",
          borderRadius: "22px 4px 22px 22px",
          padding: "22px 26px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          opacity: p(9.15, 0.15),
        }}
      >
        <p style={{ ...texto, fontSize: 31, color: "#111", fontWeight: 500, lineHeight: 1.35 }}>{mensaje.slice(0, letras)}</p>
        <p style={{ ...texto, fontSize: 20, color: "#34b7f1", textAlign: "right", marginTop: 6, opacity: p(10.6, 0.2) }}>✓✓</p>
      </div>
    </div>
  );
};
