// Escena 2: el Instagram de hoy, con las capturas reales
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, Celular, Chip, display, PANTALLA, Recorte, texto, useTiempo } from "../marca";

// Sello rojo tipo marcador encima de cada flyer
const Sello: React.FC<{ txt: string; prog: number; rot: number }> = ({ txt, prog, rot }) => (
  <div
    style={{
      ...display,
      position: "absolute",
      fontSize: 120,
      color: C.carmesi,
      border: `12px solid ${C.carmesi}`,
      padding: "10px 30px",
      background: "rgba(255,255,255,0.88)",
      rotate: `${rot}deg`,
      opacity: prog,
      scale: String(interpolate(prog, [0, 1], [2.2, 1])),
    }}
  >
    {txt}
  </div>
);

export const Antes: React.FC = () => {
  const { p, pop, out } = useTiempo();
  const pant = PANTALLA(660);

  const celular = out(2.7, 0.3);
  const flyers = p(2.7, 0.3) * out(6.5, 0.3);
  const numeros = p(6.5, 0.3) * out(10.3, 0.2);
  const final = p(10.3, 0.2);

  return (
    <AbsoluteFill style={{ background: "#d9d5cf" }}>
      {/* Hoy: el perfil real */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 110, opacity: celular }}>
        <Chip fondo={C.tinta} color={C.blanco} size={44} style={{ opacity: p(0, 0.3) }}>
          Así se ve hoy
        </Chip>
        <Celular
          w={660}
          style={{
            marginTop: 50,
            translate: `0 ${(1 - p(0, 0.6)) * 600}px`,
            rotate: "-2deg",
          }}
        >
          <Recorte
            src="antes/perfil.webp"
            ancho={738}
            alto={1600}
            w={pant.w}
            h={pant.h}
            zona={{ x: 0, y: interpolate(p(1.2, 1.4), [0, 1], [0, 330]), w: 738, h: 1520 }}
          />
        </Celular>
      </AbsoluteFill>

      {/* Ofertas arriba de flores y de lluvia */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: flyers }}>
        <div style={{ position: "absolute", rotate: "-4deg", translate: `${(1 - p(2.7, 0.5)) * -900 - 70}px -230px` }}>
          <Recorte
            src="antes/oferta-claveles.jpg"
            ancho={738}
            alto={1600}
            zona={{ x: 0, y: 315, w: 738, h: 920 }}
            w={740}
            h={922}
            style={{ boxShadow: "0 30px 70px rgba(0,0,0,0.35)", border: "14px solid white" }}
          />
        </div>
        <div style={{ position: "absolute", rotate: "5deg", translate: `${(1 - p(5.45, 0.4)) * 900 + 90}px 330px` }}>
          <Recorte
            src="antes/oferta-lluvia.webp"
            ancho={676}
            alto={956}
            w={600}
            h={849}
            style={{ boxShadow: "0 30px 70px rgba(0,0,0,0.4)", border: "14px solid white" }}
          />
        </div>
        <AbsoluteFill style={{ alignItems: "center" }}>
          <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <Sello txt="¿Flores?" prog={pop(4.3, 0.35)} rot={-8} />
          </div>
          <div style={{ position: "absolute", top: 1180, left: 60 }}>
            <Sello txt="¿Lluvia?" prog={pop(5.75, 0.35)} rot={-6} />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Los números reales del perfil */}
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px", opacity: numeros }}>
        <div style={{ opacity: p(6.6), translate: `0 ${(1 - p(6.6)) * 40}px` }}>
          <p style={{ ...display, fontSize: 210, color: C.tinta }}>4.346</p>
          <p style={{ ...display, fontSize: 64, color: C.gris, marginTop: 10 }}>seguidores</p>
        </div>
        <div style={{ marginTop: 90, opacity: p(8.3, 0.2) }}>
          <p
            style={{
              ...display,
              fontSize: 260,
              color: C.carmesi,
              scale: String(interpolate(pop(8.3), [0, 1], [1.5, 1])),
              transformOrigin: "left center",
            }}
          >
            ≈20
          </p>
          <p style={{ ...display, fontSize: 64, color: C.carmesi, marginTop: 10, lineHeight: 1.05 }}>
            me gusta por
            <br />
            publicación
          </p>
          <p style={{ ...texto, fontSize: 34, color: C.gris, marginTop: 30, fontWeight: 500 }}>
            Ofertas de agosto y septiembre: 12 y 23 me gusta.
          </p>
        </div>
      </AbsoluteFill>

      {/* Nadie pide */}
      <AbsoluteFill style={{ background: C.noche, opacity: final, justifyContent: "center", padding: "0 80px" }}>
        <p style={{ ...display, fontSize: 92, color: C.blanco, opacity: p(10.35, 0.25) }}>
          Así nadie
          <br />
          se tienta.
        </p>
        <p
          style={{
            ...display,
            fontSize: 172,
            color: C.carmesi,
            marginTop: 60,
            opacity: p(11.65, 0.15),
            scale: String(interpolate(pop(11.65, 0.4), [0, 1], [1.4, 1])),
            transformOrigin: "left center",
          }}
        >
          Y nadie
          <br />
          pide.
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
