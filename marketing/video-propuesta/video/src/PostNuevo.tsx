// El "después": las mismas 9 ofertas del post de la lluvia, con la identidad de la web.
// Se dibuja a 900 × 1125 (formato 4:5 de Instagram) y se achica con `ancho`
import { C, FUENTE, display } from "./marca";
import { Azulejos, Cartulina, Logo, OFERTAS, Toldo } from "./piezas";

const BASE_ANCHO = 900;
const BASE_ALTO = 1125;

export function PostNuevo({ ancho = BASE_ANCHO, aparicion }: { ancho?: number; aparicion?: (i: number) => number }) {
  const escala = ancho / BASE_ANCHO;
  return (
    <div style={{ width: ancho, height: BASE_ALTO * escala, position: "relative", overflow: "hidden" }}>
      <div style={{ width: BASE_ANCHO, height: BASE_ALTO, transform: `scale(${escala})`, transformOrigin: "top left", position: "absolute" }}>
        <Azulejos color={C.marmol} style={{ backgroundSize: "60px 60px" }} />
        <Toldo ancho={40} alto={64} />

        {/* Encabezado: título a la izquierda y logo a la derecha */}
        <div style={{ position: "absolute", top: 96, left: 44, right: 44, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ ...display, fontSize: 66, lineHeight: 0.98, color: C.tinta }}>
            Ofertas
            <br />
            <span style={{ color: C.carmesi }}>de la semana</span>
          </div>
          <Logo ancho={150} />
        </div>

        {/* La pared de cartulinas */}
        <div
          style={{
            position: "absolute",
            top: 280,
            left: 40,
            right: 40,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            columnGap: 22,
            rowGap: 26,
          }}
        >
          {OFERTAS.map((o, i) => (
            <Cartulina key={o.producto} oferta={o} indice={i} u={21} aparece={aparicion ? aparicion(i) : 1} />
          ))}
        </div>

        {/* Cómo encargar: lo que hoy no dice ningún post */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 84,
            background: C.carmesi,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            fontFamily: FUENTE,
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          Encargá por WhatsApp
          <span style={{ width: 8, height: 8, borderRadius: 4, background: C.fluo }} />
          supercarnesnestor.com
        </div>
      </div>
    </div>
  );
}
