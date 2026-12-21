import type { Guide, Phrase } from "@/lib/course/types";

/*
 * The unit guidebooks: the grammar and sounds behind each unit's phrases, in
 * a few short notes. The course teaches the French of France; the regional
 * notes say what changes in Canada (in the `latam` field) and, where it
 * matters, in Africa. Reviewed by a French speaker before they ship.
 *
 * `phraseNotes` are one-line "Good to know" notes for single phrases that
 * hide a trap.
 */

const p = (es: string, en: string): Phrase => ({ es, en });

export const guides: Record<number, Guide> = {
  1: {
    intro: "Greeting people, saying your name and where you are from, and asking how someone is.",
    notes: [
      {
        title: "Tu or vous?",
        text: "French has two words for “you”. Use tu with friends, family, children and people your age in relaxed places. Use vous with strangers, older people, shop staff and anyone you want to be polite with. Many questions come in two forms, one for each. If you are not sure, start with vous. The other person may then suggest tu.",
        examples: [p("Comment tu t'appelles?", "What's your name? (to a friend)"), p("Comment vous appelez-vous?", "What is your name? (polite)"), p("Et toi? / Et vous?", "And you? (friend / polite)")],
      },
      {
        title: "Saying who you are",
        text: "“Je m'appelle Paul” means “I call myself Paul”. It is the usual way to give your name. “Moi, c'est Léa” is shorter and friendlier. For where you are from, say “Je viens de…” (I come from…) or “Je suis de…” (I am from…). Before a vowel, de becomes d': “Tu viens d'où?”. With most countries, de changes too: du Brésil, du Mexique, du Vietnam, d'Indonésie, des États-Unis. “J'habite à Paris” tells people where you live now.",
        examples: [p("Je m'appelle Paul", "My name is Paul"), p("Je viens de Londres", "I'm from London"), p("J'habite à Paris", "I live in Paris")],
      },
      {
        title: "Enchanté or enchantée?",
        text: "Some describing words change for a woman. In writing you usually add an -e. “Enchanté” and “enchantée” sound exactly the same. “Anglais” and “anglaise” do not. In anglaise, you hear the s, like a z: an-GLEZ.",
        examples: [p("Enchanté / Enchantée", "Nice to meet you (man / woman)"), p("Je suis anglais", "I am English (man)"), p("Je suis anglaise", "I am English (woman)")],
      },
    ],
    sounds: [
      { word: "Bonjour", tip: "“on” goes through your nose, with no real n: bon-ZHOOR. The j is soft, like the s in “measure”." },
      { word: "Au revoir", tip: "The r is made at the back of the throat, a little like gargling softly: oh-ruh-VWAR." },
      { word: "Salut", tip: "The final t is silent. For the u, round your lips as for “oo”, then say “ee”: sa-LU." },
    ],
    regional: [
      { en: "Hi", spain: "Salut", latam: "Salut / Allô", note: "In Québec, “allô” is a friendly hello, not just for the phone." },
      { en: "Goodbye", spain: "Au revoir / Salut", latam: "Bonjour / Bye", note: "In Québec, “bonjour” can also mean goodbye when you leave a shop." },
      {
        en: "Tu or vous",
        spain: "Vous with strangers and older people",
        latam: "Tu is used much sooner and more widely",
        note: "In France, vous is safer at first. In Québec, people often say tu right away.",
      },
      {
        en: "Greeting a friend",
        spain: "La bise: a light kiss on each cheek",
        latam: "La bise too: usually two kisses",
        note: "Belgium: often one kiss. Switzerland: often three. The number of kisses changes from region to region, even within France. A handshake is fine with people you don't know.",
      },
    ],
  },
  2: {
    intro: "Ordering, asking the price and paying.",
    notes: [
      {
        title: "Un, une, le, la, l'",
        text: "Every French noun is masculine or feminine, and the little words before it match. Masculine: un café (a coffee), le café (the coffee). Feminine: une salade (a salad), la salade (the salad). Before a vowel sound, le and la both shrink to l': l'addition (the bill). There is no easy rule, so learn each word together with its un or une.",
        examples: [p("Un croissant", "A croissant"), p("Une salade", "A salad"), p("L'addition", "The bill")],
      },
      {
        title: "Vous: the polite “you”",
        text: "In a café, staff say vous to you, and you say vous back. That's why you say “s'il vous plaît” (please) and “Gardez la monnaie” (Keep the change). “Vous désirez?” (What would you like?) is vous too. To a friend you'd say “s'il te plaît” and “Garde la monnaie”. Always start with “Bonjour”: in France, ordering without it sounds rude.",
        examples: [p("S'il vous plaît", "Please (polite)"), p("S'il te plaît", "Please (to a friend)"), p("Gardez la monnaie", "Keep the change (polite)")],
      },
      {
        title: "C'est combien? Ça fait combien?",
        text: "“C'est combien?” asks the price of one thing. “Ça fait combien?” asks for the total, and the answer often starts the same way: “Ça fait six euros”. To say “not”, French puts ne before the verb and pas after it: “C'est cher” (It's expensive), “Ce n'est pas cher” (It's not expensive).",
        examples: [p("C'est combien?", "How much is it?"), p("Ça fait six euros", "That's six euros"), p("Ce n'est pas cher", "It's not expensive")],
      },
    ],
    sounds: [
      {
        word: "Croissant",
        tip: "The r is soft, from the back of the throat, and the ending is a nasal sound with no t: krwa-SAHN. It is not the English “kruh-SONT”.",
      },
      { word: "Combien", tip: "The ending is a nasal sound, said through the nose, without a real n: koh(n)-byeh(n)." },
      { word: "Espèces", tip: "The c sounds like s, and the final -es is silent: ess-PESS." },
    ],
    regional: [
      { en: "The bill, please", spain: "L'addition, s'il vous plaît", latam: "La facture, s'il vous plaît", note: "In Québec “l'addition” is understood too." },
      {
        en: "I'll pay in cash",
        spain: "Je paie en espèces (or en liquide)",
        latam: "Je paie comptant",
        note: "In Belgium you will also hear “en liquide” or “cash”.",
      },
      {
        en: "By card",
        spain: "Par carte",
        latam: "Débit ou crédit?",
        note: "In Québec the waiter often asks which card. In France people often say “la carte bleue” for a bank card.",
      },
      {
        en: "A coffee",
        spain: "Un café",
        latam: "Un café",
        note: "Same words, different cup: in France “un café” is a small, strong espresso. In Québec it is usually a big filter coffee.",
      },
      {
        en: "Money",
        spain: "Des euros",
        latam: "Des dollars (des piasses, in casual talk)",
        note: "Switzerland pays in francs, and much of West Africa in francs CFA.",
      },
    ],
  },
  3: {
    intro: "Asking where places are, understanding left, right and straight ahead, and getting around town.",
    notes: [
      {
        title: "Le, la, les",
        text: "Every French noun is masculine or feminine. The word for “the” matches it: le for masculine (le musée, le métro), la for feminine (la gare, la pharmacie). For more than one, use les: les toilettes. In French, “toilets” is always plural. So you ask “Où est…?” for one thing and “Où sont…?” for more than one. Learn each new word with its le or la.",
        examples: [p("Où est le musée?", "Where is the museum?"), p("Où est la pharmacie?", "Where is the pharmacy?"), p("Où sont les toilettes?", "Where are the toilets?")],
      },
      {
        title: "Tournez, allez, excusez-moi",
        text: "When someone gives you directions, they usually use the polite vous form. It often ends in -ez: tournez (turn), allez (go). You use the same polite form when you stop a stranger: “Excusez-moi”. With a friend, people often say “Tourne à gauche” instead, but with strangers in the street, the -ez form is what you'll hear.",
        examples: [p("Tournez à gauche", "Turn left"), p("Allez tout droit", "Go straight ahead"), p("Excusez-moi, où est la gare?", "Excuse me, where is the station?")],
      },
      {
        title: "Droite or droit?",
        text: "These two look almost the same, but they mean different things. “À droite” means on the right. “Tout droit” means straight ahead. Listen for the end: in droite you hear the t, in droit you don't. Also listen for “à” or “tout” in front: it tells you which one it is.",
        examples: [p("Tournez à droite", "Turn right"), p("Allez tout droit", "Go straight ahead")],
      },
    ],
    sounds: [
      { word: "Où", tip: "Just one sound, like “oo” in “food”. “Ou” without the accent (meaning “or”) sounds exactly the same." },
      { word: "Droite / Droit", tip: "Droite is “drwat”, with the t. Droit is “drwa”, with no t. The r is soft, made at the back of the throat." },
      { word: "Musée", tip: "For the u, say “ee” but round your lips as if to whistle. Then the s sounds like a z: mu-ZAY." },
    ],
    regional: [
      { en: "The bus", spain: "Le bus", latam: "L'autobus", note: "In France, “le car” is a coach between towns. In Québec, people often just say “le bus” too." },
      {
        en: "A ticket (for the metro or bus)",
        spain: "Un ticket",
        latam: "Un billet",
        note: "In France, “un ticket” is for the metro or bus, and “un billet” is for the train.",
      },
      { en: "The car", spain: "La voiture", latam: "Le char (casual) / La voiture", note: "“Le char” is everyday Québec French. In France it means a tank!" },
      {
        en: "The toilets",
        spain: "Les toilettes / Les WC",
        latam: "Les toilettes / La salle de bain",
        note: "In Belgium and Switzerland, “les toilettes” works too. “WC” is said “vay-SAY”.",
      },
    ],
  },
  4: {
    intro: "Buying fruit, bread and cheese, asking what they have, and finishing your order.",
    notes: [
      {
        title: "Du, des: “some”",
        text: "French usually puts a little word before food where English says “some” or nothing at all. Use du before a masculine word: du pain (some bread), du fromage (some cheese). Use des before a plural word: des pommes (some apples), des fraises (some strawberries). Before a feminine word it is de la: de la confiture (some jam). Before a vowel, du and de la become de l': de l'eau (some water). You can't leave this word out in French.",
        examples: [p("Du pain", "Some bread"), p("Du fromage", "Some cheese"), p("Des fraises", "Some strawberries")],
      },
      {
        title: "Un kilo de, un morceau de",
        text: "After an amount, use just de, never du or des. So it is “des pommes” (some apples) but “un kilo de pommes” (a kilo of apples). The same goes for “une barquette de fraises” (a small box of strawberries) and “un morceau de comté” (a piece of Comté).",
        examples: [p("Un kilo de pommes", "A kilo of apples"), p("Une barquette de fraises", "A small box of strawberries"), p("Un morceau de comté", "A piece of Comté cheese")],
      },
      {
        title: "Asking a question",
        text: "The easiest way to ask a yes-or-no question is to say a normal sentence and let your voice rise at the end. “Vous avez du fromage.” means “You have cheese.” Say it with a rising voice and it becomes “Do you have any cheese?” To ask “what?”, start with “Qu'est-ce que”: “Qu'est-ce que vous avez?” (What do you have?)",
        examples: [p("Vous avez du fromage?", "Do you have any cheese?"), p("Qu'est-ce que vous avez?", "What do you have?"), p("C'est combien, le kilo?", "How much is it per kilo?")],
      },
    ],
    sounds: [
      { word: "Pommes", tip: "One short syllable, POM. The -es at the end is silent, so “pomme” and “pommes” sound the same." },
      { word: "Du", tip: "Round your lips as if to say “oo”, then try to say “ee” without moving them. It is not “doo”." },
      { word: "Fromage", tip: "The r is a soft sound at the back of the throat. The g sounds like the s in “measure”: fro-MAZH." },
    ],
    regional: [
      {
        en: "A small box of strawberries",
        spain: "Une barquette de fraises",
        latam: "Un casseau de fraises",
        note: "Casseau is the everyday word in Québec for a small fruit basket.",
      },
      {
        en: "To do the food shopping",
        spain: "Faire les courses",
        latam: "Faire l'épicerie",
        note: "In Québec, l'épicerie is both the grocery shop and the groceries.",
      },
      {
        en: "Anything else?",
        spain: "Et avec ça?",
        latam: "Ça va être tout?",
        note: "Québec sellers often ask “Will that be all?”; “C'est tout, merci” works as an answer everywhere.",
      },
      {
        en: "Seventy euros",
        spain: "Soixante-dix euros",
        latam: "Soixante-dix (Québec counts like France)",
        note: "In Belgium and Switzerland, 70 is septante and 90 is nonante. Handy for prices!",
      },
    ],
  },
  5: {
    intro: "Saying the day and the time, and making a plan to meet a friend.",
    notes: [
      {
        title: "On: the everyday “we”",
        text: "In spoken French, people often use on to mean “we”. The verb looks like the one for “he” or “she”: on est, on se retrouve. You also find on in set phrases about the day: “On est lundi” means “It's Monday”. “C'est lundi” is also fine.",
        examples: [p("On est quel jour?", "What day is it?"), p("Aujourd'hui, on est lundi", "Today is Monday"), p("On se retrouve où?", "Where shall we meet?")],
      },
      {
        title: "Il est … heures",
        text: "To tell the time, start with “Il est” (it is), then the number and heures. Use heure with no s for one o'clock: “Il est une heure”. Add “et demie” for half past. Noon is midi and midnight is minuit, with no heures. To say “at” a time, use à: “À sept heures”. In France, times are often written with an h and the 24-hour clock: 19h means 7 pm.",
        examples: [p("Il est trois heures", "It is three o'clock"), p("Il est huit heures et demie", "It is half past eight"), p("À midi", "At noon")],
      },
      {
        title: "Days: no “on”, no capital",
        text: "Days of the week start with a small letter in French: lundi, samedi. You don't need a word for “on”: just say the day. “Tu es libre samedi?” means “Are you free on Saturday?”. To say goodbye until that day, use à: “À samedi!” (See you Saturday!). A woman writes “Désolée” with an extra e, but it sounds the same.",
        examples: [p("Tu es libre samedi?", "Are you free on Saturday?"), p("Peut-être dimanche?", "Maybe Sunday?"), p("D'accord, à samedi!", "OK, see you Saturday!")],
      },
    ],
    sounds: [
      { word: "Aujourd'hui", tip: "Three beats: oh-zhoor-DWEE. The j is soft, like the s in “measure”, and the stress is on the last part." },
      {
        word: "Trois heures",
        tip: "The h is silent, so the last letter of the number joins on: trois heures sounds like trwa-ZER, sept heures like seh-TER, huit heures like wee-TER.",
      },
      { word: "Lundi", tip: "“Un” is a nasal sound: say it through your nose and don't touch the n. Then a light “dee”: lun-DEE." },
    ],
    regional: [
      {
        en: "Lunch / dinner",
        spain: "Le déjeuner / le dîner",
        latam: "Le dîner / le souper",
        note: "In Québec, Belgium and Switzerland, dîner is lunch and souper is dinner. Check before you meet for “dîner”!",
      },
      { en: "The weekend", spain: "Le week-end", latam: "La fin de semaine", note: "Québec avoids many English words; you'll hear “la fin de semaine” there." },
      {
        en: "See you later (today)",
        spain: "À tout à l'heure",
        latam: "À tantôt / À plus tard",
        note: "In Belgium, “à tantôt” is everyday. In Québec, “à tantôt” is also heard, and “À plus tard” works everywhere.",
      },
      { en: "OK", spain: "D'accord", latam: "C'est beau (Québec)", note: "“D'accord” is understood everywhere." },
    ],
  },
  6: {
    intro: "Checking in, asking about the hotel, and saying when something is wrong.",
    notes: [
      {
        title: "Ne … pas: when something doesn't work",
        text: "To say “not”, put ne before the verb and pas after it. “La douche marche” means “The shower works”. “La douche ne marche pas” means “The shower doesn't work”. You already know this from “Ce n'est pas cher” and “Je ne peux pas”. Before a vowel, ne becomes n'. In everyday speech, people often drop the ne: “Ça marche pas!” You will hear it a lot, but the full form is always right.",
        examples: [p("Le chauffage ne marche pas", "The heating doesn't work"), p("Ce n'est pas cher", "It isn't expensive"), p("Ça marche pas", "It doesn't work (casual)")],
      },
      {
        title: "Il y a: there is, there are",
        text: "Il y a means both “there is” and “there are”. It never changes. To say “there isn't” or “there aren't”, wrap it in ne … pas: il n'y a pas. After pas, un, une and des become de: “Il y a des serviettes”, but “Il n'y a pas de serviettes”.",
        examples: [p("Il y a un problème", "There is a problem"), p("Il n'y a pas de serviettes", "There are no towels"), p("Il n'y a pas de wifi", "There is no wifi")],
      },
      {
        title: "Je peux …? Vous pouvez …?",
        text: "“Je peux” means “I can”. Add a verb and make it a question to ask if you may do something: “Je peux changer de chambre?” “Vous pouvez” means “you can” (polite). Use it to ask someone to do something for you: “Vous pouvez m'aider?” Here m' means “me”. At reception you will often hear “Je peux vous aider?” (Can I help you?).",
        examples: [p("Je peux changer de chambre?", "Can I change rooms?"), p("Je peux payer par carte?", "Can I pay by card?"), p("Vous pouvez m'aider?", "Can you help me?")],
      },
    ],
    sounds: [
      { word: "Chambre", tip: "ch is like English sh, and “am” is a nasal sound: let the air go through your nose and don't close your lips for the m: SHAHN-bruh." },
      { word: "Ascenseur", tip: "c before e sounds like s, “en” is nasal, and “eu” is like the “ur” in “fur” with rounded lips: a-sahn-SEUR." },
      { word: "Il y a", tip: "Run it together into one quick sound: ee-lya. In fast speech people often just say “ya”: “Y a un problème”." },
    ],
    regional: [
      {
        en: "Breakfast",
        spain: "Le petit-déjeuner",
        latam: "Le déjeuner (Québec, Belgium, Switzerland)",
        note: "In Québec, Belgium and Switzerland, “le déjeuner” is breakfast, and lunch is “le dîner”. In France, “le déjeuner” is lunch.",
      },
      {
        en: "Eighty euros",
        spain: "Quatre-vingts euros",
        latam: "Quatre-vingts (Québec counts like France)",
        note: "Belgium and Switzerland also say septante (70) and nonante (90), and parts of Switzerland say huitante (80).",
      },
      {
        en: "Hello? (on the phone)",
        spain: "Allô?",
        latam: "Allô! (Québec, also in person)",
        note: "In France, “Allô” is only for the phone. In Québec, people also use it as a casual hello face to face.",
      },
      { en: "The wifi", spain: "Le wifi (said “wee-fee”)", latam: "Le wifi (often said “why-fye”) or le sans-fil (Québec)" },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
