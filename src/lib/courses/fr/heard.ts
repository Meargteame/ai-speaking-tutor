/**
 * Sound clinic words a speech engine may write another way although the
 * learner said them right: words that sound the same, plurals, and numbers as
 * digits. Never list a word's pair partner here (tu/tout, le/les), or saying
 * one would count as the other.
 */
export const heardAs: Record<string, string[]> = {
  tu: ["tue", "tues"],
  tout: ["tous", "toux"],
  rue: ["rues"],
  roue: ["roues"],
  vu: ["vue", "vus", "vues"],
  lu: ["lue", "lus", "lues"],
  loup: ["loups"],
  vin: ["vingt", "vins", "vain", "vint", "20"],
  vent: ["vend", "vends", "vents"],
  bon: ["bons"],
  banc: ["bancs", "ban"],
  pain: ["pin", "peint", "pains"],
  pont: ["ponts"],
  long: ["longs"],
  lent: ["lents"],
  bonne: ["bonnes"],
  rouge: ["rouges"],
  quatre: ["4"],
  petit: ["petits"],
  trois: ["3"],
  grand: ["grands"],
  cafe: ["cafes"],
  pere: ["paire", "pair", "perd", "perds"],
  deux: ["2"],
  bleu: ["bleus"],
  peu: ["peut", "peux"],
  heure: ["heures"],
  soeur: ["soeurs"],
  homme: ["hommes"],
  the: ["tes"],
  habiter: ["habite", "habitez"],
};
