import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The Brazilian Portuguese course: Portuguese for English speakers, level A1,
 * the Portuguese of Brazil (guides note what changes in Portugal). It follows
 * the outline in content/outlines/pt-br.json (25 units). Units are added with
 * the content drafter (npm run content:draft -- --course pt-br <n>), reviewed
 * by a Brazilian speaker, then applied. The course is offered to learners once
 * it has a unit, and until then it shows as "coming soon".
 */

export const meta: CourseMeta = {
  id: "pt-br",
  language: "Portuguese (Brazil)",
  ownName: "Português do Brasil",
  forSpeakers: "English",
  level: "A1",
  locale: "pt-BR",
  htmlLang: "pt-BR",
  variety: "Brazil",
  partner: "Camila",
  partnerAbout: "27, from Belo Horizonte, now living in São Paulo. She is a graphic designer and has a cat called Pipoca. She loves going to the beach, cooking pão de queijo, samba and football with friends. Her parents live in Minas Gerais",
  teach: {
    otherVariety: "Portugal",
    informal: "você",
    formal: "o senhor / a senhora",
    persons: ["eu", "você", "ele / ela", "a gente / nós", "vocês", "eles / elas"],
    articles: `"o livro", "a casa", "um café", "uma água"`,
    articleWords: ["o", "a", "os", "as", "um", "uma", "uns", "umas"],
    cutOff: `"Eu sou de" or "Eu me chamo" with nothing after, "Queria" without what`,
    sameAsk: `for "is it far?", "É longe?" counts`,
    structureSlip: `"Eu sou Etiópia" for "De onde você é?" misses "sou de"`,
  },
};

export const units: Unit[] = [
];
