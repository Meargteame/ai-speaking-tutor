import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The European Portuguese course: Portuguese for English speakers, level A1,
 * the Portuguese of Portugal (guides note what changes in Brazil). It follows
 * the outline in content/outlines/pt-pt.json (25 units). Units are added with
 * the content drafter (npm run content:draft -- --course pt-pt <n>), reviewed
 * by a speaker from Portugal, then applied. The course is offered to learners
 * once it has a unit, and until then it shows as "coming soon".
 */

export const meta: CourseMeta = {
  id: "pt-pt",
  language: "Portuguese (Portugal)",
  ownName: "Português de Portugal",
  forSpeakers: "English",
  level: "A1",
  locale: "pt-PT",
  htmlLang: "pt-PT",
  variety: "Portugal",
  partner: "Beatriz",
  partnerAbout: "28, from Porto, now living in Lisbon. She is an architect and has a cat called Sardinha. She loves going to the beach in the Algarve, baking pastéis de nata, fado and football with friends. Her parents live in the north of Portugal",
  teach: {
    otherVariety: "Brazil",
    informal: "tu",
    formal: "o senhor / a senhora",
    persons: ["eu", "tu", "ele / ela", "nós", "vocês", "eles / elas"],
    articles: `"o livro", "a casa", "um café", "uma água"`,
    articleWords: ["o", "a", "os", "as", "um", "uma", "uns", "umas"],
    cutOff: `"Sou de" or "Chamo-me" with nothing after, "Queria" without what`,
    sameAsk: `for "is it far?", "É longe?" counts`,
    structureSlip: `"Sou Etiópia" for "De onde és?" misses "sou de"`,
  },
};

export const units: Unit[] = [
];
