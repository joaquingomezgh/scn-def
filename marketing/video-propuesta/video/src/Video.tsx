// El video completo: las 8 escenas una atrás de otra, cada una con su audio de voz si ya está en public/voz/
import type { FC } from "react";
import { AbsoluteFill, Audio, Sequence, Series, getStaticFiles, staticFile } from "remotion";
import { ANTES_DE_LA_VOZ } from "./marca";
import { Campana } from "./escenas/Campana";
import { Cierre } from "./escenas/Cierre";
import { Despues } from "./escenas/Despues";
import { Hoy } from "./escenas/Hoy";
import { Recorrido } from "./escenas/Recorrido";
import { Semana } from "./escenas/Semana";
import { Ventajas } from "./escenas/Ventajas";
import { Vidriera } from "./escenas/Vidriera";

export type PropsVideo = { escenas: { duracion: number; conVoz: boolean }[] };

// Cada escena recibe cuánto dura, para ubicar sus animaciones en el momento en que la voz dice cada cosa
export type PropsEscena = { dur: number };

const COMPONENTES: FC<PropsEscena>[] = [Vidriera, Hoy, Despues, Campana, Semana, Recorrido, Ventajas, Cierre];
const MUSICA = "musica.mp3";

export function Video({ escenas }: PropsVideo) {
  const hayMusica = getStaticFiles().some((f) => f.name === MUSICA);
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Series>
        {escenas.map((e, i) => {
          const Escena = COMPONENTES[i];
          return (
            <Series.Sequence key={i} durationInFrames={e.duracion}>
              <Escena dur={e.duracion} />
              {e.conVoz && (
                <Sequence from={ANTES_DE_LA_VOZ}>
                  <Audio src={staticFile(`voz/escena-${i + 1}.mp3`)} />
                </Sequence>
              )}
            </Series.Sequence>
          );
        })}
      </Series>
      {hayMusica && <Audio src={staticFile(MUSICA)} volume={0.1} loop />}
    </AbsoluteFill>
  );
}
