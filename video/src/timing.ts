import script from "./script.json";
import durations from "./durations.json";

const durationMap = durations as Record<string, { file: string; seconds: number } | undefined>;

export const sceneFrames = (id: string): number => {
  const seconds = durationMap[id]?.seconds ?? 15;
  return Math.ceil((seconds + script.leadSeconds + script.tailSeconds) * script.fps);
};
