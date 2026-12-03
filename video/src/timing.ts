import script from "./script.json";
import durations from "./durations.json";

const durationMap = durations as Record<string, { file: string; seconds: number } | undefined>;

type SceneLike = { id: string; text: string; tailSeconds?: number };

export const voiceSeconds = (id: string): number => durationMap[id]?.seconds ?? 8;

export const sceneFramesOf = (scene: SceneLike): number => {
  const tail = scene.tailSeconds ?? script.tailSeconds;
  return Math.ceil((voiceSeconds(scene.id) + script.leadSeconds + tail) * script.fps);
};

export const sceneFrames = (id: string): number => {
  const scene = script.scenes.find((s) => s.id === id);
  return scene ? sceneFramesOf(scene) : 0;
};

/** Time (s, from scene start) at which the spoken text containing `cue` begins, estimated by character position. */
export const cueSeconds = (scene: SceneLike, cue: string): number => {
  const idx = scene.text.toLowerCase().indexOf(cue.toLowerCase());
  const ratio = idx < 0 ? 0 : idx / scene.text.length;
  return script.leadSeconds + ratio * voiceSeconds(scene.id);
};
