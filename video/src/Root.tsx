import { Composition, type CalculateMetadataFunction } from "remotion";
import script from "./script.json";
import { sceneFrames } from "./timing";
import { Teaser, type TeaserProps } from "./Teaser";

const FPS = script.fps;
const calculate: CalculateMetadataFunction<TeaserProps> = ({ props }) => ({
  durationInFrames: script.scenes.reduce((sum, s) => sum + sceneFrames(s.id), 0),
  props,
});

export const RemotionRoot = () => (
  <>
    <Composition
      id="Teaser"
      component={Teaser}
      width={1920}
      height={1080}
      fps={FPS}
      durationInFrames={FPS * 170}
      defaultProps={{ audio: true, subtitles: true }}
      calculateMetadata={calculate}
    />
    <Composition
      id="TeaserSilent"
      component={Teaser}
      width={1920}
      height={1080}
      fps={FPS}
      durationInFrames={FPS * 170}
      defaultProps={{ audio: false, subtitles: true }}
      calculateMetadata={calculate}
    />
  </>
);
