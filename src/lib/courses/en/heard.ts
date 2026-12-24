/**
 * Sound clinic words a speech engine may write another way although the
 * learner said them right: numbers as digits and spelling variants. Written as
 * norm() writes them. Never list a word's pair partner here (ship/sheep,
 * live/leave), or saying one would count as the other.
 */
export const heardAs: Record<string, string[]> = {
  two: ["2"],
  three: ["3"],
  five: ["5"],
  thirteen: ["13"],
  thirty: ["30"],
};
