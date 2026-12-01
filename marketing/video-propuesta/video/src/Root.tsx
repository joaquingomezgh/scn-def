import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Composition, cancelRender, continueRender, delayRender, getStaticFiles, staticFile, type CalculateMetadataFunction } from "remotion";
import { ALTO, ANCHO, ANTES_DE_LA_VOZ, DESPUES_DE_LA_VOZ, ESCENAS, FPS } from "./marca";
import { Video, type PropsVideo } from "./Video";

// La fuente de la web (Archivo, con ancho variable para los títulos expandidos y los precios angostos).
// El render espera a que esté cargada
const espera = delayRender("Cargando la fuente Archivo", { timeoutInMilliseconds: 120000 });
const archivo = new FontFace("Archivo", `url(${staticFile("fuentes/Archivo.ttf")}) format("truetype")`, {
  weight: "100 900",
  stretch: "62% 125%",
});
archivo
  .load()
  .then(() => {
    document.fonts.add(archivo);
    continueRender(espera);
  })
  .catch((e) => cancelRender(e));

export const vozDeEscena = (i: number) => `voz/escena-${i + 1}.mp3`;

// Cada escena dura lo que su audio, así la voz y la imagen quedan sincronizadas solas
const calcular: CalculateMetadataFunction<PropsVideo> = async () => {
  const archivos = getStaticFiles().map((f) => f.name.replace(/\\/g, "/"));
  const escenas = await Promise.all(
    ESCENAS.map(async (e, i) => {
      const conVoz = archivos.includes(vozDeEscena(i));
      const segundos = conVoz ? await getAudioDurationInSeconds(staticFile(vozDeEscena(i))) : e.estimado;
      const cuadros = Math.ceil(segundos * FPS) + ANTES_DE_LA_VOZ + DESPUES_DE_LA_VOZ;
      return { duracion: Math.max(cuadros, e.minimo * FPS), conVoz };
    }),
  );
  return {
    durationInFrames: escenas.reduce((a, e) => a + e.duracion, 0),
    props: { escenas },
  };
};

export function Root() {
  return (
    <Composition
      id="Propuesta"
      component={Video}
      durationInFrames={80 * FPS}
      fps={FPS}
      width={ANCHO}
      height={ALTO}
      defaultProps={{ escenas: [] }}
      calculateMetadata={calcular}
    />
  );
}
