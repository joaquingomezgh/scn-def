// Piezas de muestra hechas con la identidad de la marca: posteos, reel e historia
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, display, Logo, Recorte, texto } from "./marca";

type Tam = { s: number };

const Foto: React.FC<{ src: string; ancho: number; alto: number; s: number; zona?: { x: number; y: number; w: number; h: number } }> = (props) => (
  <Recorte {...props} w={props.s} h={props.s} style={{ position: "absolute", inset: 0 }} filtro="saturate(1.1) contrast(1.05)" />
);

const Degrade: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, transparent 45%, transparent 60%, rgba(0,0,0,0.6) 100%)" }} />
);

const Marquita: React.FC<Tam> = ({ s }) => (
  <Logo w={s * 0.16} style={{ position: "absolute", right: s * 0.05, bottom: s * 0.05 }} />
);

// Cartulina amarilla de oferta, como los carteles de la web
export const PostOferta: React.FC<Tam> = ({ s }) => (
  <div style={{ width: s, height: s, background: C.fluo, position: "relative", overflow: "hidden" }}>
    <p style={{ ...display, fontSize: s * 0.075, color: C.carmesi, position: "absolute", left: s * 0.07, top: s * 0.07 }}>Oferta</p>
    <p style={{ ...display, fontSize: s * 0.12, color: C.tinta, position: "absolute", left: s * 0.07, top: s * 0.16, lineHeight: 0.95 }}>
      Pata
      <br />
      muslo
    </p>
    <Img src={staticFile("cortes/pata-muslo.webp")} style={{ position: "absolute", width: s * 0.92, left: s * 0.04, top: s * 0.4 }} />
    <div style={{ position: "absolute", right: s * 0.06, bottom: s * 0.07, background: C.carmesi, color: C.blanco, padding: `${s * 0.025}px ${s * 0.05}px`, rotate: "-4deg" }}>
      <p style={{ ...display, fontSize: s * 0.05 }}>3 kg</p>
      <p style={{ ...display, fontSize: s * 0.11 }}>$9.800</p>
    </div>
  </div>
);

export const PostFoto: React.FC<Tam & { src: string; ancho: number; alto: number; zona?: { x: number; y: number; w: number; h: number }; arriba: string; abajo: string }> = ({ s, src, ancho, alto, zona, arriba, abajo }) => (
  <div style={{ width: s, height: s, position: "relative", overflow: "hidden", background: C.noche }}>
    <Foto src={src} ancho={ancho} alto={alto} s={s} zona={zona} />
    <Degrade />
    <p style={{ ...texto, fontSize: s * 0.055, color: C.fluo, position: "absolute", left: s * 0.07, top: s * 0.08, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 800 }}>{arriba}</p>
    <p style={{ ...display, fontSize: s * 0.12, color: C.blanco, position: "absolute", left: s * 0.07, top: s * 0.16, right: s * 0.07 }}>{abajo}</p>
    <Marquita s={s} />
  </div>
);

export const PostFiestas: React.FC<Tam> = ({ s }) => (
  <div style={{ width: s, height: s, background: C.carmesi, position: "relative", overflow: "hidden", padding: s * 0.08 }}>
    <p style={{ ...texto, fontSize: s * 0.055, color: C.rosada, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 800 }}>Fiestas 2026</p>
    <p style={{ ...display, fontSize: s * 0.135, color: C.blanco, marginTop: s * 0.04 }}>
      Encargá
      <br />
      tu carne
      <br />
      <span style={{ color: C.fluo }}>con tiempo</span>
    </p>
    <div style={{ position: "absolute", left: s * 0.08, bottom: s * 0.08, background: C.blanco, color: C.carmesi, borderRadius: 999, padding: `${s * 0.025}px ${s * 0.05}px`, ...display, fontSize: s * 0.05 }}>
      Pedí por WhatsApp
    </div>
  </div>
);

export const PostCorte: React.FC<Tam & { corte: string; nombre: string; fondo: string; color: string }> = ({ s, corte, nombre, fondo, color }) => (
  <div style={{ width: s, height: s, background: fondo, position: "relative", overflow: "hidden" }}>
    <p style={{ ...display, fontSize: s * 0.15, color, position: "absolute", left: s * 0.07, top: s * 0.08 }}>{nombre}</p>
    <Img src={staticFile(corte)} style={{ position: "absolute", width: s * 0.95, left: s * 0.03, bottom: s * 0.02 }} />
  </div>
);

export const PostSucursales: React.FC<Tam> = ({ s }) => (
  <div style={{ width: s, height: s, background: C.noche, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <Logo w={s * 0.42} />
    <p style={{ ...display, fontSize: s * 0.2, color: C.blanco, marginTop: s * 0.06 }}>11</p>
    <p style={{ ...display, fontSize: s * 0.065, color: C.salmon, marginTop: s * 0.02 }}>sucursales</p>
  </div>
);

// Las 9 piezas de la cuadrícula nueva
export const CUADRICULA: React.FC<Tam>[] = [
  ({ s }) => <PostFiestas s={s} />,
  ({ s }) => <PostFoto s={s} src="fotos/banderita.jpg" ancho={1000} alto={667} arriba="Domingo" abajo="Asado de banderita" />,
  ({ s }) => <PostOferta s={s} />,
  ({ s }) => <PostFoto s={s} src="fotos/ref-horno.jpg" ancho={738} alto={1600} zona={{ x: 60, y: 760, w: 600, h: 480 }} arriba="Receta" abajo="Tapa al horno" />,
  ({ s }) => <PostCorte s={s} corte="cortes/vacio.webp" nombre="Vacío" fondo={C.marmol} color={C.carmesi} />,
  ({ s }) => <PostFoto s={s} src="fotos/asado-parrilla.jpg" ancho={1201} alto={675} arriba="Año Nuevo" abajo="El asado se encarga" />,
  ({ s }) => <PostSucursales s={s} />,
  ({ s }) => <PostFoto s={s} src="fotos/corte-crudo.jpg" ancho={630} alto={630} arriba="Navidad" abajo="Cortes para la mesa" />,
  ({ s }) => <PostCorte s={s} corte="cortes/milanesas-de-carne.webp" nombre="Milanesas" fondo={C.rosada} color={C.carmesiOscuro} />,
];

// Encabezado de perfil rediseñado
export const PerfilNuevo: React.FC<{ w: number }> = ({ w }) => {
  const destacadas = ["Fiestas", "Ofertas", "Sucursales", "Recetas"];
  return (
    <div style={{ width: w, padding: `${w * 0.08}px ${w * 0.05}px ${w * 0.04}px`, background: C.blanco }}>
      <p style={{ ...texto, fontSize: w * 0.05, fontWeight: 800, color: C.tinta }}>supercarnes.nestor</p>
      <div style={{ display: "flex", alignItems: "center", gap: w * 0.06, marginTop: w * 0.05 }}>
        <div style={{ width: w * 0.24, height: w * 0.24, borderRadius: "50%", background: C.blanco, border: `${w * 0.008}px solid ${C.carmesi}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Logo w={w * 0.19} />
        </div>
        <div>
          <p style={{ ...display, fontSize: w * 0.05, color: C.tinta, lineHeight: 1.1 }}>Supercarnes Néstor</p>
          <p style={{ ...texto, fontSize: w * 0.034, color: C.gris, marginTop: w * 0.012, fontWeight: 500, lineHeight: 1.3 }}>
            Carnes de primera calidad · 11 sucursales
            <br />
            Encargá por WhatsApp 👇
          </p>
          <p style={{ ...texto, fontSize: w * 0.034, color: "#1d4ed8", marginTop: w * 0.008 }}>supercarnesnestor.com</p>
        </div>
      </div>
      <div style={{ display: "flex", gap: w * 0.045, marginTop: w * 0.05 }}>
        {destacadas.map((d, i) => (
          <div key={d} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: w * 0.012 }}>
            <div style={{ width: w * 0.16, height: w * 0.16, borderRadius: "50%", border: `${w * 0.006}px solid ${C.linea}`, padding: w * 0.008 }}>
              <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: [C.carmesi, C.fluo, C.noche, C.rosada][i] }} />
            </div>
            <p style={{ ...texto, fontSize: w * 0.028, color: C.tinta, fontWeight: 500 }}>{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Reel: foto a pantalla completa con el título de la campaña
export const PantallaReel: React.FC<{ w: number; h: number; zoom: number; titulo: React.ReactNode; src?: string; ancho?: number; alto?: number }> = ({
  w,
  h,
  zoom,
  titulo,
  src = "fotos/asado-parrilla.jpg",
  ancho = 1201,
  alto = 675,
}) => (
  <div style={{ width: w, height: h, position: "relative", background: C.noche }}>
    <Recorte src={src} ancho={ancho} alto={alto} w={w} h={h} zoom={zoom} style={{ position: "absolute", inset: 0 }} filtro="saturate(1.15) contrast(1.05)" />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 40%, transparent 65%, rgba(0,0,0,0.75) 100%)" }} />
    <div style={{ position: "absolute", left: w * 0.07, right: w * 0.07, top: h * 0.1 }}>{titulo}</div>
    <div style={{ position: "absolute", left: w * 0.07, bottom: h * 0.06, display: "flex", alignItems: "center", gap: w * 0.03 }}>
      <div style={{ width: w * 0.1, height: w * 0.1, borderRadius: "50%", background: C.blanco, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Logo w={w * 0.08} />
      </div>
      <p style={{ ...texto, fontSize: w * 0.04, color: C.blanco, fontWeight: 700 }}>supercarnes.nestor</p>
    </div>
    <div style={{ position: "absolute", right: w * 0.05, bottom: h * 0.16, display: "flex", flexDirection: "column", gap: w * 0.06, alignItems: "center" }}>
      {["♥", "💬", "➤"].map((ic) => (
        <p key={ic} style={{ fontSize: w * 0.075, color: C.blanco, margin: 0 }}>{ic}</p>
      ))}
    </div>
  </div>
);
