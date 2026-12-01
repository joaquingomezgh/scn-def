// Los cuatro tipos de publicación de la campaña, en miniatura. Se dibujan a 300 × 375 (4:5) y se achican con `ancho`
import type { ReactNode } from "react";
import { Img, staticFile } from "remotion";
import { C, FUENTE, display } from "./marca";
import { PostNuevo } from "./PostNuevo";
import { Azulejos, Fluo, Logo, Toldo } from "./piezas";

export type TipoPost = "corte" | "casa" | "asado" | "ofertas";

const BASE = { ancho: 300, alto: 375 };

function Marco({ ancho, children }: { ancho: number; children: ReactNode }) {
  const escala = ancho / BASE.ancho;
  return (
    <div style={{ width: ancho, height: BASE.alto * escala, position: "relative", overflow: "hidden", boxShadow: "0 16px 32px rgb(43 34 32 / 0.25)" }}>
      <div style={{ width: BASE.ancho, height: BASE.alto, position: "absolute", transform: `scale(${escala})`, transformOrigin: "top left" }}>{children}</div>
    </div>
  );
}

const volanta = { fontFamily: FUENTE, fontSize: 13, fontWeight: 800, letterSpacing: "0.16em" } as const;

export function MiniPost({ tipo, ancho = BASE.ancho }: { tipo: TipoPost; ancho?: number }) {
  if (tipo === "ofertas") {
    return (
      <div style={{ boxShadow: "0 16px 32px rgb(43 34 32 / 0.25)" }}>
        <PostNuevo ancho={ancho} />
      </div>
    );
  }
  return (
    <Marco ancho={ancho}>
      {tipo === "corte" && (
        <div style={{ position: "absolute", inset: 0, background: C.marmol }}>
          <Toldo ancho={20} alto={30} />
          <div style={{ position: "absolute", top: 50, left: 22, right: 22 }}>
            <div style={{ ...volanta, color: C.carmesi }}>EL CORTE DE LA SEMANA</div>
            <div style={{ ...display, fontSize: 52, color: C.tinta, marginTop: 6 }}>Vacío</div>
          </div>
          <Img src={staticFile("ofertas/vacio.webp")} style={{ position: "absolute", left: 45, bottom: 62, width: 210, maxHeight: 175, objectFit: "contain", filter: "drop-shadow(0 8px 8px rgb(0 0 0 / 0.25))" }} />
          <div style={{ position: "absolute", left: 22, bottom: 24 }}>
            <Fluo tam={14}>A la parrilla, fuego lento</Fluo>
          </div>
        </div>
      )}
      {tipo === "casa" && (
        <div style={{ position: "absolute", inset: 0 }}>
          <Azulejos style={{ backgroundSize: "30px 30px" }} />
          <div style={{ position: "absolute", top: 26, left: 0, right: 0, display: "grid", justifyItems: "center" }}>
            <Logo ancho={130} />
          </div>
          <div style={{ position: "absolute", left: 18, right: 18, bottom: 22, background: "#fff", border: `1px solid ${C.linea}`, padding: "14px 16px" }}>
            <div style={{ ...volanta, color: C.carmesi }}>LA CASA</div>
            <div style={{ ...display, fontSize: 24, lineHeight: 1.08, color: C.tinta, marginTop: 6 }}>Calidad, atención e higiene</div>
          </div>
        </div>
      )}
      {tipo === "asado" && (
        <div style={{ position: "absolute", inset: 0, background: C.carmesi, color: "#fff" }}>
          <div style={{ position: "absolute", top: 28, left: 22, right: 22 }}>
            <div style={{ ...volanta, color: C.fluo }}>EL ASADO DEL FINDE</div>
            <div style={{ ...display, fontSize: 30, lineHeight: 1.02, marginTop: 8 }}>¿Cuánto llevo para 6?</div>
          </div>
          <Img src={staticFile("ofertas/costilla.webp")} style={{ position: "absolute", left: 60, bottom: 60, width: 180, maxHeight: 165, objectFit: "contain", filter: "drop-shadow(0 8px 8px rgb(0 0 0 / 0.35))" }} />
          <div style={{ position: "absolute", left: 22, bottom: 22 }}>
            <Fluo tam={14}>Armalo en la web</Fluo>
          </div>
        </div>
      )}
    </Marco>
  );
}
