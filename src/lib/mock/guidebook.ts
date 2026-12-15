import type { Phrase } from "./course";

/*
 * The unit guidebooks: the grammar and sounds behind each unit's phrases, in
 * a few short notes, and what changes between Spain and Latin America. The
 * course teaches the Spanish of Spain. Written by hand, no AI.
 *
 * `phraseNotes` are one-line "Good to know" notes for single phrases that
 * hide a trap. Lessons show them next to the phrase, and a wrong answer
 * involving the phrase shows them again.
 */

export type GuideNote = { title: string; text: string; examples: Phrase[] };
export type GuideSound = { word: string; tip: string };
export type GuideRegional = { en: string; spain: string; latam: string; note?: string };
export type Guide = { intro: string; notes: GuideNote[]; sounds: GuideSound[]; regional: GuideRegional[] };

const p = (es: string, en: string): Phrase => ({ es, en });

const guides: Record<number, Guide> = {
  1: {
    intro: "Greetings, your name, where you’re from and how you are.",
    notes: [
      {
        title: "Encantado or encantada?",
        text: "Some words change their ending to match the person they describe. A man says “encantado”, a woman says “encantada”. The same goes for how you feel: a man is “cansado”, a woman “cansada”. The lessons show the -a forms; use the one that fits you.",
        examples: [p("Encantado", "Pleased to meet you (said by a man)"), p("Encantada", "Pleased to meet you (said by a woman)"), p("Estoy cansado", "I am tired (a man)"), p("Estoy cansada", "I am tired (a woman)")],
      },
      {
        title: "Soy or estoy?",
        text: "Spanish has two verbs for “to be”. Use “soy” (from ser) for who you are and where you’re from. Use “estoy” (from estar) for how you are right now.",
        examples: [p("Soy Carlos", "I am Carlos"), p("Soy de Kenia", "I am from Kenya"), p("Estoy bien", "I am well"), p("Estoy cansada", "I am tired")],
      },
      {
        title: "Tú: “you” for friends",
        text: "“¿Cómo te llamas?” and “¿Y tú?” use tú, the friendly “you”, for friends, children and people your age. With older strangers, or anywhere formal, Spanish uses usted: “¿Cómo se llama?”, “¿Y usted?”. You’ll meet usted properly at the café.",
        examples: [p("¿Y tú?", "And you? (to a friend)"), p("¿Y usted?", "And you? (polite)"), p("¿Cómo se llama?", "What is your name? (polite)")],
      },
      {
        title: "Questions start upside down",
        text: "Written Spanish opens a question with ¿ and an exclamation with ¡. When you speak, just let your voice rise at the end of a question, as in English.",
        examples: [p("¿Qué tal?", "How are you?"), p("¿De dónde eres?", "Where are you from?"), p("¡Hola!", "Hello!")],
      },
    ],
    sounds: [
      { word: "Hola", tip: "The h is always silent: O-la." },
      { word: "Me llamo", tip: "ll sounds like the y in “yes”: me YA-mo." },
      { word: "Mucho gusto", tip: "ch as in “church”, and a hard g as in “go”: MU-cho GUS-to." },
      { word: "¿Y tú?", tip: "Let your voice rise at the end, like an English question." },
    ],
    regional: [
      { en: "Where are you (all) from?", spain: "¿De dónde sois?", latam: "¿De dónde son?", note: "To a group of friends, Spain says vosotros; Latin America says ustedes." },
      { en: "Thank you", spain: "Gracias (GRA-thias)", latam: "Gracias (GRA-sias)", note: "In most of Spain, z, and c before e or i, sound like the th in “think”. In Latin America they sound like s. Both are right." },
      { en: "Bye", spain: "Hasta luego", latam: "Chao", note: "In Spain, “hasta luego” is an everyday goodbye, even if you won’t see the person later." },
    ],
  },
  2: {
    intro: "Ordering, asking the price and paying.",
    notes: [
      {
        title: "Un, una, el, la",
        text: "Every noun is masculine or feminine, and the little words before it match. Masculine: un café (a coffee), el café (the coffee). Feminine: una ensalada (a salad), la cuenta (the bill). Most words ending in -o are masculine and most ending in -a are feminine, but learn each word together with its un or una.",
        examples: [p("Un bocadillo", "A sandwich"), p("Una tortilla", "An omelette"), p("La cuenta", "The bill")],
      },
      {
        title: "Why “un agua”?",
        text: "Agua is feminine, but it takes un and el because it starts with a stressed “a” sound: un agua, el agua. It is still feminine, so a describing word ends in -a: “el agua fría” (the cold water).",
        examples: [p("Un agua", "A water"), p("El agua fría", "The cold water")],
      },
      {
        title: "Usted: the polite “you”",
        text: "Staff in cafés and shops speak to you with usted, the polite “you”, and it’s polite to use it back. “¿Qué desea?” (What would you like?), “Aquí tiene” (Here you are) and “Quédese con el cambio” (Keep the change) are all usted forms. To a friend you’d say “Aquí tienes” and “Quédate con el cambio”.",
        examples: [p("Aquí tiene", "Here you are (polite)"), p("Aquí tienes", "Here you are (to a friend)"), p("Quédese con el cambio", "Keep the change (polite)")],
      },
      {
        title: "Es or son for prices?",
        text: "“¿Cuánto es?” asks for the total. The answer uses son for more than one euro, because euros are plural: “Son seis euros”. For one euro: “Es un euro”. “Cuesta” means “it costs”: “Cuesta dos euros”.",
        examples: [p("¿Cuánto es?", "How much is the total?"), p("Son seis euros", "That is six euros"), p("Cuesta dos euros", "It costs two euros")],
      },
    ],
    sounds: [
      { word: "Café", tip: "A written accent marks the stressed syllable: ca-FÉ." },
      { word: "Quiero", tip: "qu is a hard k sound, and the u is silent: KIE-ro." },
      { word: "Tarjeta", tip: "j is a breathy sound from the back of the throat, stronger than an English h: tar-HE-ta." },
      { word: "Tortilla", tip: "ll sounds like y again: tor-TI-ya." },
    ],
    regional: [
      { en: "A sandwich", spain: "Un bocadillo", latam: "Un sándwich (una torta in Mexico)", note: "A Spanish bocadillo is a filled baguette-style roll." },
      { en: "A tortilla", spain: "Una tortilla", latam: "Una tortilla", note: "Same word, different food: in Spain a thick potato omelette, in Mexico and Central America a flat corn or flour bread." },
      { en: "Can I have a coffee?", spain: "¿Me pone un café?", latam: "¿Me da un café?", note: "Both are everyday ways to order; “un café, por favor” works everywhere." },
    ],
  },
  3: {
    intro: "Places in town, directions and transport.",
    notes: [
      {
        title: "Al and del",
        text: "a + el joins into al, and de + el into del. So it’s “Voy al banco” (I’m going to the bank), never “a el banco”. With la nothing changes: “Voy a la estación”.",
        examples: [p("Voy al banco", "I am going to the bank"), p("Voy a la estación", "I am going to the station"), p("Voy al museo", "I am going to the museum")],
      },
      {
        title: "Está for where things are",
        text: "To say where something is, Spanish always uses estar: “¿Dónde está la estación?”, “Está cerca”. Even a building that never moves “está” somewhere.",
        examples: [p("¿Dónde está el banco?", "Where is the bank?"), p("Está cerca", "It is near"), p("Está lejos", "It is far")],
      },
      {
        title: "Gire, perdone: polite commands",
        text: "Directions from a stranger usually come in the polite usted form: “Gire a la derecha” (Turn right), “Perdone” (Excuse me). A friend would say “Gira a la derecha” and “Perdona”. Same meaning; the ending changes with tú or usted.",
        examples: [p("Gire a la derecha", "Turn right (polite)"), p("Gira a la derecha", "Turn right (to a friend)"), p("Perdone", "Excuse me (polite)")],
      },
      {
        title: "El or la for places and transport",
        text: "El banco, el museo, el hotel, el tren, el autobús and el taxi are masculine. La estación, la farmacia and la plaza are feminine. Words ending in -ión, like estación, are almost always feminine.",
        examples: [p("El tren", "The train"), p("La estación", "The station"), p("La farmacia", "The pharmacy")],
      },
    ],
    sounds: [
      { word: "Derecha", tip: "One r between vowels is a tap: one quick flick of the tongue, like the tt in American “butter”: de-RE-cha." },
      { word: "Todo recto", tip: "An r at the start of a word is rolled (trilled): rrrecto." },
      { word: "Izquierda", tip: "In most of Spain, z sounds like the th in “think”: ith-KIER-da. In Latin America it’s an s: is-KIER-da." },
      { word: "Estación", tip: "Stress the last syllable, where the accent is: es-ta-CIÓN." },
    ],
    regional: [
      { en: "A ticket", spain: "Un billete", latam: "Un boleto" },
      { en: "The bus", spain: "El autobús", latam: "El bus (el camión in Mexico, el colectivo in Argentina)" },
      { en: "To take the train", spain: "Coger el tren", latam: "Tomar el tren", note: "Say “tomar” in Latin America: “coger” is rude slang in some countries." },
    ],
  },
};

export function guideFor(unitId: number): Guide | null {
  return guides[unitId] ?? null;
}

/** "Good to know" notes for single course phrases, keyed by the phrase as the lessons write it. */
export const phraseNotes: Record<string, string> = {
  "Encantada": "A woman says “encantada”; a man says “encantado”.",
  "Estoy cansada": "A woman says “cansada”; a man says “cansado”.",
  "Estoy bien": "“Estoy” (estar) is for how you are right now. For who you are or where you’re from, use “soy”.",
  "¿Cómo te llamas?": "Friendly “you” (tú). To an older stranger: “¿Cómo se llama?”",
  "¿Y tú?": "Friendly “you” (tú). Politely: “¿Y usted?”",
  "Un agua": "“Agua” is feminine, but it takes “un” because it starts with a stressed “a”.",
  "Una tortilla": "In Spain, a potato omelette. In Mexico, a flat corn bread.",
  "Son seis euros": "“Son” because euros are plural. For one euro: “Es un euro”.",
  "Aquí tiene": "Polite form (usted). To a friend: “Aquí tienes”.",
  "Quédese con el cambio": "Polite form (usted), for staff. To a friend: “Quédate con el cambio”.",
  "Gire a la derecha": "Polite command (usted). To a friend: “Gira a la derecha”.",
  "Perdone, ¿dónde está el hotel?": "“Perdone” is the polite “excuse me”. To a friend: “Perdona”.",
  "Voy a la estación": "With el, a + el becomes al: “Voy al banco”.",
  "Un billete, por favor": "In Latin America a ticket is “un boleto”.",
};
