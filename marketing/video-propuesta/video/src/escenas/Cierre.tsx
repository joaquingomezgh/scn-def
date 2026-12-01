// Escena 6: Instagram y web en las mismas manos, y el cierre con la marca y la firma de la propuesta
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { C, FIRMA, FUENTE, display } from "../marca";
import { PostNuevo } from "../PostNuevo";
import { Azulejos, Logo, Titulo, Toldo, Volanta, momento, useEntrada } from "../piezas";
import type { PropsEscena } from "../Video";


// La web en miniatura: el inicio de supercarnesnestor.com
function WebMini() {
  return (
    <div style={{ width: 380, height: 475, position: "relative", overflow: "hidden", boxShadow: "0 20px 40px rgb(43 34 32 / 0.25)" }}>
      <Azulejos style={{ backgroundSize: "40px 40px" }} />
      <Toldo ancho={24} alto={44} />
      <div style={{ position: "absolute", top: 80, left: 0, right: 0, display: "grid", justifyItems: "center" }}>
        <Logo ancho={180} />
      </div>
      <div style={{ position: "absolute", left: 24, right: 24, top: 270, background: "#fff", border: `1px solid ${C.linea}`, padding: 20 }}>
        <div style={{ ...display, fontSize: 34, lineHeight: 1.05, color: C.tinta }}>Carnes de primera calidad.</div>
        <div style={{ marginTop: 14, height: 40, borderRadius: 20, background: C.carmesi }} />
      </div>
    </div>
  );
}

function Rotulo({ children }: { children: string }) {
  return <div style={{ fontFamily: FUENTE, fontSize: 32, fontWeight: 700, color: C.tinta, textAlign: "center", marginTop: 24 }}>{children}</div>;
}

function MismasManos() {
  const frame = useCurrentFrame();
  const izq = useEntrada(6, 100);
  const der = useEntrada(14, 100);
  const union = useEntrada(28, 90);
  // Los puntitos que viajan de Instagram a la web
  const corrida = (frame * 6) % 60;
  return (
    <AbsoluteFill>
      <Azulejos color={C.marmol} />
      <div style={{ position: "absolute", top: 170, left: 80, right: 80 }}>
        <Volanta style={{ opacity: useEntrada(0) }}>Una sola persona</Volanta>
        <Titulo desde={4} tam={92} style={{ marginTop: 22 }}>
          Instagram y web, <span style={{ color: C.carmesi }}>en las mismas manos</span>
        </Titulo>
      </div>

      <div style={{ position: "absolute", top: 640, left: 70, right: 70, display: "flex", justifyContent: "space-between" }}>
        <div style={{ opacity: izq, transform: `translateY(${(1 - izq) * 80}px) rotate(-3deg)` }}>
          <div style={{ boxShadow: "0 20px 40px rgb(43 34 32 / 0.25)" }}>
            <PostNuevo ancho={380} />
          </div>
          <Rotulo>Instagram</Rotulo>
        </div>
        <div style={{ opacity: der, transform: `translateY(${(1 - der) * 80}px) rotate(3deg)` }}>
          <WebMini />
          <Rotulo>supercarnesnestor.com</Rotulo>
        </div>
      </div>

      {/* La unión entre las dos: una línea punteada que corre hacia la web */}
      <div
        style={{
          position: "absolute",
          top: 870,
          left: 460,
          width: 160 * union,
          height: 12,
          backgroundImage: `repeating-linear-gradient(90deg, ${C.carmesi} 0 30px, transparent 30px 60px)`,
          backgroundPosition: `${corrida}px 0`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 1300,
          ...display,
          fontSize: 66,
          lineHeight: 1.1,
          color: C.tinta,
          opacity: useEntrada(40),
        }}
      >
        Cada seguidor, <span style={{ background: C.fluo, padding: "0 12px" }}>un pedido</span>.
      </div>
    </AbsoluteFill>
  );
}

function Marca() {
  const toldo = useEntrada(0, 90);
  const logo = useEntrada(8, 100);
  const frase = useEntrada(26);
  const firma = useEntrada(44);
  return (
    <AbsoluteFill>
      <Azulejos />
      <Toldo abierto={toldo} />
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "grid", justifyItems: "center" }}>
        <Logo ancho={560} style={{ transform: `scale(${interpolate(logo, [0, 1], [0.7, 1])})`, opacity: logo }} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 1000,
          left: 90,
          right: 90,
          background: "#fff",
          border: `2px solid ${C.linea}`,
          padding: "44px 48px",
          opacity: frase,
          transform: `translateY(${(1 - frase) * 40}px)`,
        }}
      >
        <div style={{ ...display, fontSize: 64, lineHeight: 1.08, color: C.tinta }}>
          La calidad de siempre, <span style={{ color: C.carmesi }}>con la vidriera que se merece.</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, top: 1560, opacity: firma }}>
        <Volanta>Propuesta de {FIRMA}</Volanta>
        <div style={{ fontFamily: FUENTE, fontSize: 36, color: C.gris, marginTop: 14 }}>Instagram + supercarnesnestor.com</div>
      </div>
    </AbsoluteFill>
  );
}

export function Cierre({ dur }: PropsEscena) {
  const frame = useCurrentFrame();
  // Pasa del "mismas manos" al cierre con el logo cuando la voz dice "Supercarnes Néstor"
  const CAMBIO = momento(dur, 0.4);
  const fundido = interpolate(frame, [CAMBIO - 8, CAMBIO + 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <MismasManos />
      {/* El cierre arranca sus animaciones recién cuando aparece */}
      <Sequence from={CAMBIO - 8}>
        <AbsoluteFill style={{ opacity: fundido }}>
          <Marca />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
}
