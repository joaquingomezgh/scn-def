// Video completo: cada escena dura lo que su audio, más un respiro
import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Gancho } from "./escenas/Gancho";
import { Antes } from "./escenas/Antes";
import { Despues } from "./escenas/Despues";
import { Recorrido } from "./escenas/Recorrido";
import { Campana } from "./escenas/Campana";
import { Cierre } from "./escenas/Cierre";
import { VOZ_DESFASE } from "./marca";

// Duración de cada escena en segundos (audio medido + respiro)
export const ESCENAS = [
  { nombre: "1 Gancho", audio: "audio/1-gancho.mp3", dur: 12.15, C: Gancho },
  { nombre: "2 Antes", audio: "audio/2-antes.mp3", dur: 13.0, C: Antes },
  { nombre: "3 Después", audio: "audio/3-despues.mp3", dur: 10.8, C: Despues },
  { nombre: "4 Recorrido", audio: "audio/4-recorrido.mp3", dur: 14.7, C: Recorrido },
  { nombre: "5 Campaña", audio: "audio/5-campana.mp3", dur: 18.4, C: Campana },
  { nombre: "6 Cierre", audio: "audio/6-cierre.mp3", dur: 17.0, C: Cierre },
];

export const DURACION_TOTAL = ESCENAS.reduce((a, e) => a + e.dur, 0);

const Musica: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const finalVoz = durationInFrames - 2.4 * fps;
  return (
    <Audio
      name="Música de fondo"
      src={staticFile("audio/fondo.mp3")}
      volume={interpolate(
        frame,
        [0, 0.6 * fps, finalVoz, finalVoz + 0.6 * fps, durationInFrames - 1.2 * fps, durationInFrames],
        [0, 0.12, 0.12, 0.32, 0.32, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      )}
    />
  );
};

export const Propuesta: React.FC = () => {
  const { fps } = useVideoConfig();
  let desde = 0;
  return (
    <>
      {ESCENAS.map((e) => {
        const inicio = Math.round(desde * fps);
        const duracion = Math.round((desde + e.dur) * fps) - inicio;
        desde += e.dur;
        return (
          <Sequence key={e.nombre} name={e.nombre} from={inicio} durationInFrames={duracion}>
            <e.C />
            <Sequence name={`Voz ${e.nombre}`} from={Math.round(VOZ_DESFASE * fps)} layout="none">
              <Audio src={staticFile(e.audio)} />
            </Sequence>
          </Sequence>
        );
      })}
      <Musica />
    </>
  );
};
