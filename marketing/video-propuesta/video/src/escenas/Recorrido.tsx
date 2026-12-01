// Escena 5: el recorrido de un cliente. Post de Instagram → web → WhatsApp de la central → pedido
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { C, FUENTE, display } from "../marca";
import { PostNuevo } from "../PostNuevo";
import { Azulejos, Cartulina, Celular, Logo, OFERTAS, Titulo, Toldo, momento, useEntrada } from "../piezas";
import type { PropsEscena } from "../Video";

const CELU = { ancho: 580, alto: 1240, izq: 250, arriba: 560 };
const PANTALLA = CELU.ancho - CELU.ancho * 0.06;

const PASOS = ["Instagram", "Web", "WhatsApp", "Pedido"];
type Tiempos = { web: number; whatsapp: number; pedido: number };

// Círculo que marca dónde toca el dedo
function Toque({ x, y, en }: { x: number; y: number; en: number }) {
  const frame = useCurrentFrame();
  const t = frame - en;
  if (t < 0 || t > 18) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 50,
        top: y - 50,
        width: 100,
        height: 100,
        borderRadius: 50,
        background: "rgb(163 22 46 / 0.35)",
        border: `5px solid ${C.carmesi}`,
        transform: `scale(${interpolate(t, [0, 6, 18], [1.4, 0.8, 1.1])})`,
        opacity: interpolate(t, [0, 4, 14, 18], [0, 1, 1, 0]),
        zIndex: 10,
      }}
    />
  );
}

function PantallaInstagram() {
  return (
    <div style={{ background: "#fff", height: "100%", fontFamily: FUENTE }}>
      <div style={{ height: 70 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "0 18px 14px" }}>
        <div style={{ width: 56, height: 56, borderRadius: 28, background: C.marmol, display: "grid", placeItems: "center", border: `2px solid ${C.carmesi}` }}>
          <Logo ancho={40} style={{ filter: "none" }} />
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color: C.tinta }}>supercarnes.nestor</div>
      </div>
      <PostNuevo ancho={PANTALLA} />
      <div style={{ padding: "18px 20px", fontSize: 24, lineHeight: 1.4, color: C.tinta }}>
        <b>supercarnes.nestor</b> Llegaron las ofertas de la semana. Encargalas en{" "}
        <span style={{ color: "#00376b", fontWeight: 700 }}>supercarnesnestor.com</span>
      </div>
    </div>
  );
}

function PantallaWeb() {
  return (
    <div style={{ position: "relative", height: "100%", background: C.marmol }}>
      <Azulejos style={{ backgroundSize: "48px 48px" }} />
      <Toldo ancho={30} alto={60} />
      <div style={{ position: "absolute", top: 110, left: 28, right: 28 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ ...display, fontSize: 46, lineHeight: 1, color: C.tinta }}>
            Ofertas
            <br />
            de la semana
          </div>
          <Logo ancho={110} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "26px 20px", marginTop: 40 }}>
          {[5, 4, 2, 7, 0, 8].map((n, i) => (
            <Cartulina key={n} oferta={OFERTAS[n]} indice={i} u={20} />
          ))}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 28,
          right: 28,
          bottom: 50,
          height: 84,
          borderRadius: 42,
          background: C.carmesi,
          color: "#fff",
          display: "grid",
          placeItems: "center",
          fontFamily: FUENTE,
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        Reservar por WhatsApp
      </div>
    </div>
  );
}

function Burbuja({ texto, propia, en }: { texto: string; propia?: boolean; en: number }) {
  const e = useEntrada(en, 160);
  return (
    <div
      style={{
        alignSelf: propia ? "flex-end" : "flex-start",
        maxWidth: "82%",
        background: propia ? "#d9fdd3" : "#fff",
        padding: "16px 20px",
        borderRadius: 18,
        fontFamily: FUENTE,
        fontSize: 26,
        lineHeight: 1.35,
        color: "#111b21",
        boxShadow: "0 1px 1px rgb(0 0 0 / 0.12)",
        opacity: e,
        transform: `translateY(${interpolate(e, [0, 1], [30, 0])}px) scale(${interpolate(e, [0, 1], [0.9, 1])})`,
        transformOrigin: propia ? "right bottom" : "left bottom",
      }}
    >
      {texto}
    </div>
  );
}

function PantallaWhatsApp({ T }: { T: Tiempos }) {
  return (
    <div style={{ height: "100%", background: "#efeae2", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "#075e54", color: "#fff", padding: "70px 22px 20px", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 56, height: 56, borderRadius: 28, background: "#fff", display: "grid", placeItems: "center" }}>
          <Logo ancho={40} style={{ filter: "none" }} />
        </div>
        <div style={{ fontFamily: FUENTE }}>
          <div style={{ fontSize: 26, fontWeight: 700 }}>Supercarnes Néstor</div>
          <div style={{ fontSize: 20, opacity: 0.8 }}>Central de encargos</div>
        </div>
      </div>
      <div style={{ flex: 1, padding: "30px 20px", display: "flex", flexDirection: "column", gap: 18, justifyContent: "flex-start" }}>
        <Burbuja propia en={T.whatsapp + 10} texto="¡Hola Supercarnes Néstor! Quiero reservar de las ofertas de la semana: 2 kilos de milanesas y una bondiola." />
        <Burbuja en={T.whatsapp + 44} texto="¡Hola! Listo, te lo dejamos preparado. Lo retirás hoy desde las 17 en la sucursal Caseros." />
      </div>
    </div>
  );
}

export function Recorrido({ dur }: PropsEscena) {
  const frame = useCurrentFrame();
  // Cuándo empieza cada pantalla del celular: "lleva a la web", "por WhatsApp" y el final
  const T: Tiempos = { web: momento(dur, 0.22), whatsapp: momento(dur, 0.6), pedido: momento(dur, 0.95) };
  const celu = useEntrada(4, 90);
  // Las pantallas se deslizan hacia la izquierda, como al cambiar de app
  const desliz = (en: number) => interpolate(frame, [en - 8, en + 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const aWeb = desliz(T.web);
  const aWhatsapp = desliz(T.whatsapp);
  const paso = frame < T.web ? 0 : frame < T.whatsapp ? 1 : frame < T.pedido ? 2 : 3;
  const pedido = useEntrada(T.pedido, 150);

  return (
    <AbsoluteFill>
      <Azulejos />
      <Toldo />

      <div style={{ position: "absolute", top: 160, left: 80, right: 80 }}>
        <Titulo tam={84}>
          Cada post lleva <span style={{ color: C.carmesi }}>a un pedido</span>
        </Titulo>
      </div>

      {/* Los pasos del recorrido, se ilumina el actual */}
      <div style={{ position: "absolute", top: 410, left: 60, right: 60, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
        {PASOS.map((p, i) => (
          <div key={p} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                padding: "12px 22px",
                borderRadius: 40,
                fontFamily: FUENTE,
                fontSize: 30,
                fontWeight: 700,
                background: i === paso ? C.carmesi : i < paso ? C.tinta : "#fff",
                color: i <= paso ? "#fff" : C.gris,
                border: `2px solid ${i <= paso ? "transparent" : C.linea}`,
              }}
            >
              {p}
            </span>
            {i < PASOS.length - 1 && <span style={{ fontFamily: FUENTE, fontSize: 34, color: C.gris }}>→</span>}
          </div>
        ))}
      </div>

      <div style={{ position: "absolute", left: CELU.izq, top: CELU.arriba, transform: `translateY(${interpolate(celu, [0, 1], [800, 0])}px)` }}>
        <Celular ancho={CELU.ancho} alto={CELU.alto}>
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${-100 * aWeb}%)` }}>
            <PantallaInstagram />
          </div>
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${100 - 100 * aWeb - 100 * aWhatsapp}%)` }}>
            <PantallaWeb />
          </div>
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${100 - 100 * aWhatsapp}%)` }}>
            <PantallaWhatsApp T={T} />
          </div>
        </Celular>
        <Toque x={175} y={940} en={T.web - 22} />
        <Toque x={CELU.ancho / 2} y={CELU.alto - 110} en={T.whatsapp - 22} />
      </div>

      {/* El pedido confirmado */}
      {frame >= T.pedido && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1260,
            background: C.carmesi,
            color: "#fff",
            padding: "40px 40px 44px",
            display: "flex",
            alignItems: "center",
            gap: 30,
            transform: `rotate(-2deg) scale(${pedido})`,
            boxShadow: "0 30px 60px rgb(43 34 32 / 0.35)",
          }}
        >
          <span style={{ width: 120, height: 120, borderRadius: 60, background: "#fff", color: C.carmesi, display: "grid", placeItems: "center", fontFamily: FUENTE, fontSize: 80, fontWeight: 900, flexShrink: 0 }}>
            ✓
          </span>
          <div>
            <div style={{ ...display, fontSize: 64, lineHeight: 1 }}>Pedido recibido</div>
            <div style={{ fontFamily: FUENTE, fontSize: 32, marginTop: 10, opacity: 0.9 }}>Una venta que empezó en Instagram</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
}
