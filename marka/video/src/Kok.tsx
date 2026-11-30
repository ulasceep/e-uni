import { Composition } from "remotion";
import { Deneme } from "./Deneme";

// Instagram Reels: 1080x1920, 30 fps. Yeni videolar buraya <Composition> olarak eklenir.
export const Kok = () => (
  <>
    <Composition id="Deneme" component={Deneme} durationInFrames={90} fps={30} width={1080} height={1920} />
  </>
);
