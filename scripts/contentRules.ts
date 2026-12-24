/*
 * What the content tools (draft-unit.mts, draft-stories.mts) share: how each language's writer is briefed,
 * and the words a draft must not use.
 */

import type { CourseId } from "@/lib/course";

/** What the writer needs to know about each language, beyond the course itself. */
export const PROFILE: Record<CourseId, { language: string; /** The two heroes of the stories: a woman (the learner's mirror, Maya's voice) and a man (Pip's). */ hero: { f: string; m: string }; variety: string; regional: string; extra: string; avoid: Record<string, string> }> = {
  es: {
    language: "Spanish",
    hero: { f: "Ana", m: "Pablo" },
    variety: "the Spanish of Spain",
    regional: "where Spain and Latin America differ",
    extra: "- Use only words of Spain outside the guide's `latam` column: patata (not papa), coche (not carro), móvil (not celular), zumo (not jugo), billete (not boleto), ordenador (not computadora), piso (not departamento), conducir (not manejar).\n- Translate what the Spanish says: “Quiero…” is “I want…”, not “I would like…”.\n",
    // Latin American words a draft for Spain shouldn't use (the guide's `latam` column may).
    avoid: { papa: "patata (papa is the Pope in Spain)", papas: "patatas", carro: "coche", celular: "móvil", jugo: "zumo", boleto: "billete", computadora: "ordenador", departamento: "piso", manejar: "conducir", ahorita: "ahora", platicar: "hablar", lentes: "gafas", cuadra: "manzana", mesero: "camarero" },
  },
  it: {
    language: "Italian",
    hero: { f: "Anna", m: "Paolo" },
    variety: "the Italian of Italy",
    regional: "where Italy and Switzerland (Ticino) differ, with a regional word when it helps; put Italy in `spain` and the other in `latam`",
    extra: "- Write the straight apostrophe (l'acqua, un'amica) and accents always (è, perché, città, più). A final stressed vowel always has its accent (caffè, papà).\n- Give a feminine form in the English when it matters (Sono stanco / stanca), and accept both forms in `accept` and `alsoRight`.\n- In `accept` patterns and checkpoint `keys`, an apostrophe becomes a space, never nothing: \"c e\", \"l acqua\", \"sono di _\" (not \"ce\", \"lacqua\").\n- Double consonants matter: a draft must spell them (sette, nonno, penne).\n- Waiters, shop and hotel staff and strangers say Lei, and the learner says Lei to them; friends say tu. Subject pronouns are usually dropped (Sono di Londra, not Io sono di Londra), so never write them unless they mean something.\n- Translate what the Italian says: “Vorrei…” is “I would like…”, “Voglio…” is “I want…”.\n",
    // Words of other regions, or of the other Romance languages, a draft for Italy shouldn't use.
    avoid: {},
  },
  de: {
    language: "German",
    hero: { f: "Anna", m: "Paul" },
    variety: "the German of Germany",
    regional: "where Germany, Austria and Switzerland differ; put Germany in `spain` and the other in `latam`",
    extra: "- Nouns always start with a capital letter. Write ß and the umlauts (ä, ö, ü) always: never ae, oe, ue, and ss only where German writes it (dass, muss, essen). Sie and its forms (Ihnen, Ihr) are capitalized.\n- Give the article with every noun the learner meets (der Tisch, die Tür, das Haus), so gender is learned with the word.\n- Strangers, staff, shops, hotels and older people get Sie, and the learner says Sie to them; friends, family, children and peers get du. Teach each where the outline says so.\n- Verb second: the verb is the second element of a main clause (Heute gehe ich nach Hause). At the end of a subordinate clause (weil, dass) the verb goes last, but keep A1 sentences simple and avoid subordinate clauses before the unit teaches them.\n- In `accept` patterns and checkpoint `keys`, ä, ö, ü and ß are matched without their marks (ä is a, ö is o, ü is u, ß is ss): write \"ich mochte\", \"fur mich\", \"heisse\", never the marked letter, and keep the words whole.\n- A speech recognizer writes numbers as digits, so accept both for numbers when it matters.\n- Translate what the German says: “Ich möchte…” is “I would like…”, “Ich will…” is “I want…”.\n",
    // Words of Austrian or Swiss German a draft for Germany shouldn't use.
    avoid: { servus: "Hallo or Tschüss", grüezi: "Guten Tag", jänner: "Januar", paradeiser: "Tomate", erdäpfel: "Kartoffeln", sackerl: "Tüte" },
  },
  "pt-br": {
    language: "Portuguese (Brazil)",
    hero: { f: "Ana", m: "Pedro" },
    variety: "the Portuguese of Brazil",
    regional: "where Brazil and Portugal differ; put Brazil in `spain` and Portugal in `latam`",
    extra: "- Write Brazilian spellings and words: ônibus (not autocarro), café da manhã (not pequeno-almoço), banheiro, celular, trem, geladeira, suco, açougue, sorvete. Accents always (você, está, não, é, ônibus, avó).\n- Say você to everyone in everyday speech, and o senhor / a senhora to elders and staff when the outline says so. Do not teach tu or vós. Use a gente for we in casual talk and nós only where the outline teaches it.\n- Keep the pronoun before the verb, as Brazilians say it (me chamo, me levanto), and avoid object pronouns after the verb (vi-o, disse-lhe): say Eu vi ele only if the unit needs it, otherwise avoid them.\n- The gerund is used for the continuous (estou comendo), not a + infinitive (estou a comer is Portugal).\n- Contractions are always written: em + o = no, em + a = na, em + um = num, de + o = do, de + a = da, de + um = dum, a + a = à. Teach them inside whole phrases (moro no Rio, sou da Inglaterra).\n- Teach each noun with its article (o livro, a casa, um café, uma água) so gender is learned with the word.\n- In `accept` patterns and checkpoint `keys`, accents and the cedilla are matched without their marks (ã is a, ç is c, é is e, ô is o): write \"voce\", \"nao\", \"cafe\", \"acucar\", never the marked letter, and keep the words whole.\n- A speech recognizer writes numbers as digits, so accept both for numbers when it matters.\n- Translate what the Portuguese says: “Queria…” is “I would like…”, “Quero…” is “I want…”.\n",
    // Words of Portugal a draft for Brazil shouldn't use.
    avoid: { autocarro: "ônibus", telemóvel: "celular", telemovel: "celular", comboio: "trem", frigorífico: "geladeira", frigorifico: "geladeira", miúdo: "criança", miudo: "criança", rapariga: "moça", sumo: "suco", talho: "açougue", gelado: "sorvete", ecrã: "tela", ecra: "tela", tu: "você" },
  },
  "pt-pt": {
    language: "Portuguese (Portugal)",
    hero: { f: "Marta", m: "Tiago" },
    variety: "the European Portuguese of Portugal",
    regional: "where Portugal and Brazil differ; put Portugal in `spain` and Brazil in `latam`",
    extra: "- Write European Portuguese spellings and words: autocarro (not ônibus), pequeno-almoço (not café da manhã), casa de banho (not banheiro), telemóvel (not celular), comboio (not trem), frigorífico, sumo, talho, gelado, ecrã, ementa, rapariga, miúdo, fixe. Accents always (é, está, não, avó, ótimo). Use the spellings of Portugal, and give the nós form of -ar verbs in the past its acute accent (visitámos, viajámos, tirámos).\n- Say tu to friends, family, children and peers: the verb ends in -s (falas, queres, tens). Use o senhor / a senhora (verb in the he/she form) to elders, staff and strangers when the outline says so. Do not use você in everyday speech (in Portugal it is avoided or rude-sounding) and do not teach vós. Use nós for we (a gente only if the outline teaches it).\n- Put the object and reflexive pronouns after the verb with a hyphen in a plain affirmative sentence (chamo-me, levanto-me, vejo-o, dá-me, disse-lhe), and before the verb after não, nunca, sempre, já, também, que and question words (não me chamo, nunca me levanto, quem te disse?). Write the hyphen.\n- Use estar a + infinitive for the continuous (estou a comer, está a chover), never the gerund (estou comendo is Brazil).\n- Contractions are always written: em + o = no, em + a = na, em + um = num, de + o = do, de + a = da, de + um = dum, a + a = à. Teach them inside whole phrases (vivo no Porto, sou da Inglaterra).\n- Keep the article before possessives (o meu livro, a minha casa, os meus pais) as Portugal does.\n- Teach each noun with its article (o livro, a casa, um café, uma água) so gender is learned with the word.\n- In `accept` patterns and checkpoint `keys`, accents and the cedilla are matched without their marks (ã is a, ç is c, é is e, ô is o) and the hyphen is read as a space: write \"nao\", \"cafe\", \"acucar\", never the marked letter, and keep the words whole. Write \"chamo me\" for \"chamo-me\".\n- A speech recognizer writes numbers as digits, so accept both for numbers when it matters.\n- Prices are in euros and cêntimos. Translate what the Portuguese says: “Queria…” is “I would like…”, “Quero…” is “I want…”.\n",
    // Words of Brazil a draft for Portugal shouldn't use.
    avoid: { "ônibus": "autocarro", onibus: "autocarro", celular: "telemóvel", trem: "comboio", geladeira: "frigorífico", banheiro: "casa de banho", suco: "sumo", sorvete: "gelado", açougue: "talho", acougue: "talho", tela: "ecrã", cardápio: "ementa", cardapio: "ementa", moça: "rapariga", moca: "rapariga", "você": "tu or o senhor / a senhora", voce: "tu or o senhor / a senhora", legal: "fixe" },
  },
  en: {
    language: "English",
    hero: { f: "Emma", m: "Jack" },
    variety: "the English of the United States",
    regional: "where American and British English differ (put the American word in `spain` and the British one in `latam`), and how an American says it in everyday speech",
    extra: "- The learners speak Spanish, French, Italian, German or Portuguese, and are at CEFR A1 to A2. Write American spelling and words: color, center, apartment, elevator, check (the bill), vacation, cell phone, soccer, line (not queue), gas, truck, cookie, fall (and autumn).\n- Everyday spoken English: contractions (I'm, it's, I'd like, can't), not formal written English. Fully natural, short sentences. Say \"Can I have…?\" and \"I'd like…\" in shops and cafés, \"Could you…?\" for polite requests.\n- The phrase is English (`es` field) and `en` is a short plain-English gloss of what it means or does, until the base-language layer replaces it (see content/outlines/base-language.md). Never leave `en` empty or identical to the phrase.\n- English has no formal or informal \"you\": do not write a tu/usted note. Instead the guide notes the polite forms (could, would, please, sir, ma'am).\n- Pronunciation: every unit's guide and sounds cover a specific problem for Spanish, French, Italian, German and Portuguese speakers (th, short and long vowels, final consonants, -ed endings, word stress, the schwa, h, r). Do not write respellings with letters from other languages; use plain English hints (\"like the i in ship\").\n- In `accept` and `keys`, an apostrophe becomes a space, so write the contraction split: \"i m _\", \"i d like\", \"that s all\", \"what s\", \"don t\" (never \"im\", \"thats\", \"dont\"). Also list the long form (\"i am _\"). Short answers (a country, a name, \"fine\", \"okay\", \"great\", \"well\") must be accepted where they are natural.\n- A learner's own language never appears in the phrases. In `accept` and `keys` allow contractions and the uncontracted form (I'm, I am).\n",
    // British words a draft for American English shouldn't use.
    avoid: { flat: "apartment", lift: "elevator", queue: "line", petrol: "gas", mobile: "cell phone", biscuit: "cookie", holiday: "vacation", autumn: "fall", football: "soccer", chips: "fries", crisps: "chips", bill: "check", rubbish: "trash", lorry: "truck", pavement: "sidewalk", trousers: "pants", jumper: "sweater", cinema: "movie theater", cheers: "thank you", whilst: "while" },
  },
  ja: {
    language: "Japanese",
    hero: { f: "Yui", m: "Haru" },
    variety: "the standard Japanese of Japan (Tokyo)",
    regional: "where standard Japanese and the Kansai way of talking differ (Osaka), with a short note on when each is used; put standard Japanese in `spain` and Kansai in `latam`",
    extra: "- Write every Japanese phrase in HOUSE ROMAJI, never in kana or kanji: modified Hepburn with a space between words (Watashi wa Yui desu), particles as pronounced (wa, e, o: Gakkou e ikimasu, Mizu o kudasai), a long o written おう is ō (Ohayō, arigatō, sensei is sensei), every other long vowel is doubled (koohii, okaasan, juu, keeki, ookii), never ā, ī, ū or ē. ん before a vowel or y is n' (kin'en, hon'ya); っ doubles the next consonant (kitte, zasshi) and ち gives tch (sandoitchi, never cch). Use hyphens only for -san and loanword compounds (Tanaka-san, wai-fai). Capital letter only at the start of a sentence and for names. Sentences end with a full stop or ?, never with ka alone.\n- The voice and the learner's kana are made from the romaji, so spell every word the way it is said; no English words in the Japanese.\n- Pronunciation tips: Japanese has no stress accent, so never use capital letters to mark stress in respellings (write oh-hah-yoh-oh, not oh-hah-YOH); tell the learner to keep syllables even, to hold long vowels for two beats and to make a small っ a short silent beat. Don't call the ending of masu silent without saying it is almost silent.\n- Politeness: all lessons use polite desu/masu forms with strangers, staff and teachers. Plain forms only where the outline says (the friends units). Do not use keigo (irasshaimasu, ossharu) except fixed phrases the outline lists.\n- Do not overuse pronouns: Japanese drops watashi, anata and kare when it is clear. Teach watashi wa only in introductions and when it contrasts. Never write anata wa for 'you' to a person you could name: use the name + san or drop it.\n- Particles are taught inside whole phrases (wa, ga, o, ni, de, e, no, to, mo, ka, kara, made). Mark the topic with wa, the object with o, the place of an action with de and of existence with ni.\n- In `accept` patterns and checkpoint `keys`, write romaji as norm() writes it: lowercase, no punctuation, ō as ou (ohayou, arigatou), and no hyphens or apostrophes (they become spaces): \"watashi wa _ desu\", \"kōhii\" is \"koohii\". A pattern matches whole words, and the learner may say them in kana, which is compared as one run of letters, so keep patterns short and distinctive.\n- Give the English with the politeness level when it matters (Tabemasu: I eat / I will eat). Japanese has no articles or plurals: translate naturally (a, the, some).\n- Counters (hitotsu, ichimai, nihon, futari) and numbers are taught in phrases, not as tables, and only the readings the outline lists.\n- Kanji and kana are never written in the lessons; the kana track and furigana are separate. Do not explain kanji in the guide unless the outline does.\n",
    // Kansai words and slang a draft for standard Japanese shouldn't use (the guide's `latam` column may).
    avoid: { ookini: "arigatō", akan: "dame desu", nande: "dōshite", honma: "hontō", meccha: "totemo", sōya: "sō desu", ee: "ii", chau: "chigau" },
  },
  fr: {
    language: "French",
    hero: { f: "Ana", m: "Hugo" },
    variety: "the French of France",
    regional: "where France and Canada (Québec) differ, with Belgium, Switzerland or West Africa when it helps; put France in `spain` and the other in `latam`",
    extra: "- Write questions and exclamations with no space before ? or ! (Ça va?), and the straight apostrophe (J'ai, l'eau). Accents always.\n- Give a feminine form in the English when it matters (Je suis fatigué / fatiguée), and accept both forms in `accept` and `alsoRight`.\n- In `accept` patterns and checkpoint `keys`, an apostrophe becomes a space, never nothing: \"c est combien\", \"j habite a _\", \"qu est ce que\" (not \"cest\", \"jhabite\").\n- With countries, de changes: du Brésil, d'Indonésie, des États-Unis. Answers about countries must accept de, du, des and d' (\"je viens d _\").\n- Waiters, shop and hotel staff and strangers say vous, and the learner says vous to them.\n",
    // Québec words a draft for France shouldn't use (the guide's `latam` column may).
    avoid: { char: "voiture", magasiner: "faire les courses", breuvage: "boisson", cellulaire: "portable", piastre: "euro", dépanneur: "épicerie" },
  },
};

/** British words and spellings the English text must not use (the course is American English). */
export const BRITISH: [RegExp, string][] = [
  [/\bpunnets?\b/i, "“small box”"],
  [/\bthe lift\b(?! \(elevator\))/i, "“lift (elevator)” or “elevator”"],
  [/\breturn ticket\b(?! \(round-trip\))/i, "“return (round-trip) ticket”"],
  [/\bqueue\b/i, "“line”"],
  [/\btrolley\b/i, "“cart”"],
  [/\bfortnight\b/i, "“two weeks”"],
  [/\bpetrol\b/i, "“gas (petrol)”"],
  [/\bchemist'?s?\b/i, "“pharmacy”"],
  [/\b(a|the|my|your) flat\b/i, "“apartment (flat)”"],
  [/\btakeaway\b/i, "“to take away (to go)”"],
  [/\bflatmates?\b/i, "“roommate”"],
  [/(?<!real )\bestate agent/i, "“real estate agent”"],
  [/\bcentres?\b/i, "“center”"],
  [/\bcolours?\b/i, "“color”"],
  [/\bfavourites?\b/i, "“favorite”"],
  [/\btheatres?\b/i, "“theater”"],
  [/\btravell(ed|ing|er)\b/i, "“traveled”, “traveling”"],
  [/\bneighbours?\b/i, "“neighbor”"],
];
