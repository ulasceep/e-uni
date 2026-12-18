import { Composition } from "remotion";
import { Deneme } from "./Deneme";
import { FinalSabahi, FINAL_SABAHI_SURE } from "./finalSabahi/FinalSabahi";
import { SakinAcma, SAKIN_ACMA_SURE } from "./sakinAcma/SakinAcma";

// Instagram Reels: 1080x1920, 30 fps. Yeni videolar buraya <Composition> olarak eklenir.
export const Kok = () => (
  <>
    <Composition id="Deneme" component={Deneme} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="SakinAcma" component={SakinAcma} durationInFrames={SAKIN_ACMA_SURE} fps={30} width={1080} height={1920} />
    <Composition id="FinalSabahi" component={FinalSabahi} durationInFrames={FINAL_SABAHI_SURE} fps={30} width={1080} height={1920} />
  </>
);
