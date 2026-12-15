/**
 * An honest level label for a learner who has done part of A1. It follows
 * lessons finished, and only says "A1 complete" once every checkpoint is passed.
 */
export type LevelInfo = {
  label: string;      // "Early A1"
  note: string;       // one plain sentence about what it means
  fraction: number;   // 0..1 of the A1 course done
  complete: boolean;
};

export function levelOf(lessonsFinished: number, lessonsTotal: number, checkpointsPassed: number, checkpointsTotal: number): LevelInfo {
  const fraction = lessonsTotal > 0 ? Math.min(1, lessonsFinished / lessonsTotal) : 0;
  if (checkpointsTotal > 0 && checkpointsPassed >= checkpointsTotal) {
    return { label: "A1 complete", note: "You have passed every A1 checkpoint.", fraction: 1, complete: true };
  }
  if (lessonsFinished === 0) return { label: "Just starting", note: "Your first lesson takes about ten minutes.", fraction, complete: false };
  if (fraction < 1 / 3) return { label: "Early A1", note: "You know your first phrases. Greetings and the basics come first.", fraction, complete: false };
  if (fraction < 2 / 3) return { label: "Mid A1", note: "You can handle a few everyday situations with short phrases.", fraction, complete: false };
  return { label: "High A1", note: "Nearly there: most A1 situations are in reach.", fraction, complete: false };
}
