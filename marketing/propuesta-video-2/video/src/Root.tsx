import { Composition } from "remotion";
import { Propuesta } from "./Propuesta";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Propuesta"
      component={Propuesta}
      durationInFrames={2582}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
