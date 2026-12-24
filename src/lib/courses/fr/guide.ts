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
        title: "Je m'appelle, j'habite: dropping a letter",
        text: "Short words like je, me, te and de lose their e before a vowel sound or a silent h. You write an apostrophe instead: je me appelle becomes je m'appelle, and je habite becomes j'habite. The two words are then said as one: zha-BEET.",
        examples: [p("Je m'appelle Paul", "My name is Paul"), p("J'habite à Paris", "I live in Paris"), p("Tu viens d'où?", "Where are you from?")],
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
        title: "Au, à la, aux: to the…",
        text: "To say where you are going, use à (to). À + le joins into au, and à + les into aux. À la and à l' stay as they are: au musée, à la gare, à l'hôtel, aux toilettes. “Je vais” means “I'm going”.",
        examples: [p("Je vais à la gare", "I am going to the station"), p("Je vais au musée", "I am going to the museum"), p("Je vais aux toilettes", "I am going to the restroom")],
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
    intro: "Buying fruit, bread and cheese, asking what they have, understanding bigger prices and finishing your order.",
    notes: [
      {
        title: "Du, des: “some”", show: [0, 2],
        text: "French usually puts a little word before food where English says “some” or nothing at all. Use du before a masculine word: du pain (some bread), du fromage (some cheese). Use des before a plural word: des pommes (some apples), des fraises (some strawberries). Before a feminine word it is de la: de la confiture (some jam). Before a vowel, du and de la become de l': de l'eau (some water). You can't leave this word out in French.",
        examples: [p("Du pain", "Some bread"), p("Du fromage", "Some cheese"), p("Des fraises", "Some strawberries")],
      },
      {
        title: "Un kilo de, un morceau de", show: [0, 2],
        text: "After an amount, use just de, never du or des. So it is “des pommes” (some apples) but “un kilo de pommes” (a kilo of apples). The same goes for “une barquette de fraises” (a small box of strawberries) and “un morceau de comté” (a piece of Comté).",
        examples: [p("Un kilo de pommes", "A kilo of apples"), p("Une barquette de fraises", "A small box of strawberries"), p("Un morceau de comté", "A piece of Comté cheese")],
      },
      {
        title: "Asking a question",
        text: "The easiest way to ask a yes-or-no question is to say a normal sentence and let your voice rise at the end. “Vous avez du fromage.” means “You have cheese.” Say it with a rising voice and it becomes “Do you have any cheese?” To ask “what?”, start with “Qu'est-ce que”: “Qu'est-ce que vous avez?” (What do you have?)",
        examples: [p("Vous avez du fromage?", "Do you have any cheese?"), p("Qu'est-ce que vous avez?", "What do you have?"), p("C'est combien, le kilo?", "How much is it per kilo?")],
      },
      {
        title: "Numbers 70 to 99",
        text: "From 70 on, French counts in sums. Seventy is soixante-dix (sixty-ten), seventy-one is soixante et onze and seventy-five is soixante-quinze (sixty-fifteen). Eighty is quatre-vingts (four twenties), eighty-five is quatre-vingt-cinq, and ninety is quatre-vingt-dix (four twenties and ten). Quatre-vingts drops its s when another number follows. In Belgium and Switzerland you'll also hear septante (70) and nonante (90).",
        examples: [p("Soixante-dix", "Seventy"), p("Quatre-vingts", "Eighty"), p("Quatre-vingt-dix", "Ninety")],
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
    intro: "Saying the day and the time, saying what you're going to do, and making a plan to meet a friend.",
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
      {
        title: "Je vais + an action: plans",
        text: "To say what you are going to do, use aller (to go) and then the action in its basic form, the one you find in a dictionary: je vais travailler (I'm going to work), tu vas travailler (you're going to work). You already know je vais from “Je vais à la gare”. To ask about plans, say “Qu'est-ce que tu vas faire?”.",
        examples: [p("Je vais travailler", "I'm going to work"), p("Qu'est-ce que tu vas faire?", "What are you going to do?"), p("Tu vas travailler demain?", "Are you going to work tomorrow?")],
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
        title: "Je peux …? Vous pouvez …?", show: [0, 2],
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
  7: {
    intro: "Talking about your family, saying how old people are, and introducing your friends.",
    notes: [
      {
        title: "Mon, ma, mes: my",
        text: "Every noun in French is masculine or feminine, and the word for “my” matches it. Use mon for masculine words: mon père, mon frère, mon mari. Use ma for feminine words: ma mère, ma sœur, ma femme. Before a vowel sound, always use mon, even for a woman, because it is easier to say: mon amie (my friend, a woman). Mon ami and mon amie sound the same; only the spelling changes. For more than one, use mes, whether the words are masculine or feminine: mes parents, mes frères.",
        examples: [p("Mon frère", "My brother"), p("Ma sœur", "My sister"), p("Mon amie", "My friend (a woman)"), p("Mes parents", "My parents")],
      },
      {
        title: "You “have” your age",
        text: "In French you don't “be” an age, you “have” it. J'ai vingt-cinq ans means “I have twenty-five years”. Always say ans (years) at the end; “J'ai vingt-cinq” alone sounds unfinished. For someone else, use il a (he has) or elle a (she has). It is the same verb as in “J'ai un frère” and “J'ai deux enfants”. To say you don't have something, un or des becomes de, or d' before a vowel: Je n'ai pas d'enfants.",
        examples: [p("J'ai vingt-cinq ans", "I am twenty-five"), p("Elle a quel âge?", "How old is she?"), p("Je n'ai pas d'enfants", "I don't have children")],
      },
      {
        title: "Je te présente or je vous présente?",
        text: "To introduce someone to a friend, say “Je te présente …”. To a stranger, someone older, or a group of people, say “Je vous présente …”. If you are not sure, “Voici …” (This is …) works with everyone. The other person usually answers “Enchanté” or “Enchantée”.",
        examples: [p("Je te présente Léa", "This is Léa (to a friend)"), p("Je vous présente ma femme", "This is my wife (polite)"), p("Voici mon ami Paul", "This is my friend Paul")],
      },
    ],
    sounds: [
      { word: "Sœur", tip: "The “œu” has no English match. Say “uh” with your lips rounded, as if for a kiss, then add a soft French r: SUHR." },
      { word: "Fils", tip: "In “fils” (son) the l is silent but the s is spoken: FEESS. Don't mix it up with “fille” (daughter): FEEY." },
      { word: "Deux enfants", tip: "Join the two words: the x of “deux” becomes a z sound before the vowel, and the final t of “enfants” is silent: duh-zahn-FAHN." },
    ],
    regional: [
      {
        en: "My boyfriend / My girlfriend",
        spain: "Mon copain / Ma copine",
        latam: "Mon chum / Ma blonde",
        note: "In France, “mon copain / ma copine” often means “my boyfriend / my girlfriend”; “un copain” can also be just a friend. In Québec, “ma blonde” means “my girlfriend”, whatever her hair color.",
      },
      {
        en: "My partner (husband or wife)",
        spain: "Mon mari / Ma femme",
        latam: "Mon conjoint / Ma conjointe",
        note: "Mari and femme are understood everywhere; in Québec, conjoint and conjointe are very common, married or not.",
      },
      {
        en: "Seventy / Ninety",
        spain: "Soixante-dix / Quatre-vingt-dix",
        latam: "Septante / Nonante",
        note: "Belgium and Switzerland use septante and nonante, which makes ages like 75 or 92 much easier to say.",
      },
      {
        en: "How old are you?",
        spain: "Tu as quel âge?",
        latam: "T'as quel âge?",
        note: "In everyday Québec speech “tu as” often shortens to “t'as”; people in France do this too when they talk fast.",
      },
    ],
  },
  8: {
    intro: "Saying what you do, where you work or study, giving your phone number or email, and talking about your working day.",
    notes: [
      {
        title: "Je suis professeur: no “a” before a job",
        text: "In English you say “I'm a teacher”. In French you drop the “a”: “Je suis professeur”, not “Je suis un professeur”. Many jobs change for a woman. Add -e: étudiant becomes étudiante, and the t is now said out loud. Some change more: infirmier becomes infirmière. For professeur and ingénieur you can say the same word or add -e: professeure, ingénieure. To ask someone's job, French says “What do you do in life?”: “Qu'est-ce que tu fais dans la vie?”",
        examples: [p("Je suis professeur", "I'm a teacher"), p("Je suis étudiante", "I'm a student (woman)"), p("Je suis infirmier", "I'm a nurse (man)")],
      },
      {
        title: "Je travaille, tu travailles, vous travaillez", show: [0, 2],
        text: "Most action words end in -er: travailler (to work), commencer (to start), déjeuner (to have lunch). With je and tu, the endings are different on paper but sound the same: je travaille, tu travailles. The end is silent. With vous, the ending is -ez and sounds like “ay”: vous travaillez. A few words follow another pattern: finir (to finish) gives “je finis”, with a silent s.",
        examples: [p("Je travaille dans un bureau", "I work in an office"), p("Tu commences à quelle heure?", "What time do you start?"), p("Vous travaillez où?", "Where do you work? (polite)")],
      },
      {
        title: "Dans, chez or à?",
        text: "Use dans (in) for a kind of place: dans un bureau, dans un hôpital. Use chez (at) before the name of a company: chez Renault. Use à for school and study: à l'université. For days, “du … au …” means “from … to …”: du lundi au vendredi.",
        examples: [p("Je travaille dans un hôpital", "I work in a hospital"), p("Je travaille chez Renault", "I work at Renault"), p("J'étudie à l'université", "I study at the university")],
      },
    ],
    sounds: [
      { word: "Travaille", tip: "The “-ille” sounds like the y in “yes”, and the end is silent: tra-VYE." },
      { word: "Ingénieur", tip: "Start with a nasal “an”, said through the nose, with no full n. The g is soft, like the s in “measure”: an-zhay-NYUR." },
      { word: "Neuf heures", tip: "The h is silent, so neuf joins the next word, and the f becomes a v: nuh-VUHR." },
    ],
    regional: [
      {
        en: "An email",
        spain: "Un e-mail / un mail",
        latam: "Un courriel (Québec)",
        note: "In Québec, “courriel” is the everyday word. “E-mail” is understood everywhere.",
      },
      {
        en: "A cell phone",
        spain: "Un portable",
        latam: "Un cellulaire, or un cell (Québec)",
        note: "In Belgium people say “un GSM”, and in Switzerland “un natel”.",
      },
      {
        en: "To have lunch",
        spain: "Déjeuner",
        latam: "Dîner (Québec)",
        note: "In Québec, Belgium and Switzerland, “dîner” is the midday meal. In France, “dîner” is the evening meal.",
      },
      { en: "My job (casual)", spain: "Mon boulot", latam: "Ma job (Québec)", note: "“Mon travail” works everywhere. In Québec, “job” is feminine: ma job." },
    ],
  },
  9: {
    intro: "Describing people: how they look, what they are like and how they feel today.",
    notes: [
      {
        title: "Grand, grande: endings you can hear",
        text: "A describing word matches the person. For a man or a boy, use the plain form: il est grand. For a woman or a girl, you usually add -e: elle est grande. That is why you say “Je suis fatigué” if you are a man and “Je suis fatiguée” if you are a woman. Some words never change: sympa, and words that already end in -e, like timide, drôle, malade and triste. Gentil is special: it becomes gentille. Often you can hear the change: grand sounds like GRAHN but grande like GRAHND. With fatigué and fatiguée you can't hear it.",
        examples: [p("Il est petit", "He is short"), p("Elle est petite", "She is short"), p("Il est gentil", "He is kind"), p("Elle est gentille", "She is kind"), p("Elle est timide", "She is shy")],
      },
      {
        title: "Il est or il a?",
        text: "Use être (je suis, il est, elle est) for size, character and feelings: il est grand, elle est drôle, je suis content. For hair and eyes, French uses avoir (j'ai, il a, elle a) with les: “Il a les cheveux bruns” is word for word “He has the brown hair”. It works like age: “J'ai vingt-cinq ans”. Cheveux and yeux are plural, so the describing word gets an -s too: les yeux bleus, les cheveux longs. You don't hear the -s.",
        examples: [p("Il est grand", "He is tall"), p("Elle a les cheveux longs", "She has long hair"), p("Il a les yeux bleus", "He has blue eyes")],
      },
      {
        title: "Il est comment? or Comment va...?",
        text: "“Il est comment?” asks what someone is like: their looks or their character. The answer is “Il est grand” or “Il est sympa”. “Comment va ta sœur?” asks how someone is today, like “Ça va?”. The answer is “Elle va bien, merci” or “Elle est malade”. To ask who someone is, say “Qui est-ce?” or, more casually, “C'est qui?”.",
        examples: [p("Il est comment?", "What is he like?"), p("Comment va ta sœur?", "How is your sister?"), p("C'est qui?", "Who's that?")],
      },
    ],
    sounds: [
      { word: "Grand / grande", tip: "The d of grand is silent: GRAHN. Add the -e and the d comes back: GRAHND. Same with petit (puh-TEE) and petite (puh-TEET)." },
      { word: "Les yeux", tip: "The s of les joins the next word as a z sound: lay-ZYUH. Never say “lay yuh”." },
      { word: "Gentille", tip: "The g is soft, like the s in “measure”, and “ille” sounds like “eey”: zhahn-TEEY. Gentil, for a man, is zhahn-TEE." },
    ],
    regional: [
      { en: "He is nice", spain: "Il est sympa", latam: "Il est fin (elle est fine)", note: "In Québec, fin means nice and kind. Sympa is understood everywhere." },
      { en: "She is chatty", spain: "Elle est bavarde", latam: "Elle est jaseuse", note: "Bavard / bavarde works in Québec too." },
      {
        en: "I'm exhausted",
        spain: "Je suis crevé / crevée",
        latam: "Je suis brûlé / brûlée",
        note: "Both are casual, for friends. “Je suis fatigué / fatiguée” works everywhere.",
      },
      { en: "My girlfriend", spain: "Ma copine", latam: "Ma blonde", note: "In Québec, ma blonde means my girlfriend, whatever color her hair is." },
    ],
  },
  10: {
    intro: "Naming the rooms, describing your home, saying where things are and asking about an apartment to rent.",
    notes: [
      {
        title: "Il y a or c'est?",
        text: "Use il y a (there is, there are) to say what exists. It never changes, for one thing or for many. Use c'est (it is) to say what something is like: “Il y a un balcon. C'est très grand.” To say “at your place” or “at home”, French uses chez: chez toi, chez moi.",
        examples: [p("Il y a une cuisine et un salon", "There is a kitchen and a living room"), p("Il y a deux chambres", "There are two bedrooms"), p("Chez toi, il y a un balcon?", "At your place, is there a balcony?")],
      },
      {
        title: "C'est grand or Il est grand?",
        text: "“C'est” (it's) is the easy way to describe your home, and the word after it does not change: “C'est grand”, “C'est petit”. You can also say il or elle. Appartement is masculine, so it's il: “Il est grand”. Maison is feminine, so it's elle, and the describing word often adds an e: “Elle est petite”.",
        examples: [p("C'est très calme", "It's very quiet"), p("L'appartement? Il est grand", "The apartment? It's big"), p("La maison? Elle est petite", "The house? It's small")],
      },
      {
        title: "Sur, sous, à côté de",
        text: "Sur means on and sous means under: sur la table, sous la table. “À côté de” means “next to”. De + le joins into du: “à côté du salon”. With la it stays apart: “à côté de la cuisine”. Before a vowel it's de l': “à côté de l'ascenseur”. “En face” means “opposite” or “across from here”.",
        examples: [p("Les clés sont sur la table", "The keys are on the table"), p("Les clés sont sous la table", "The keys are under the table"), p("À côté du salon", "Next to the living room"), p("La chambre est en face", "The bedroom is opposite")],
      },
    ],
    sounds: [
      { word: "Cuisine", tip: "“cui” is one fast sound, like a quick kwee, and the s sounds like z: kwee-ZEEN." },
      { word: "Lumineux", tip: "For “lu”, round your lips for “oo” and say “ee”. The x is silent and “eux” is like the u in “fur” with no r: lu-mee-NUH." },
      { word: "Loyer", tip: "“oy” sounds like “wa”, and the r at the end is silent: lwa-YAY." },
    ],
    regional: [
      {
        en: "A one-bedroom apartment",
        spain: "Un T2 (or un F2)",
        latam: "Un 3 et demi (3 ½)",
        note: "In France you count the main rooms (living room + bedroom = T2). In Québec you count every room, and the bathroom is the “half”.",
      },
      {
        en: "The street-level floor",
        spain: "Le rez-de-chaussée",
        latam: "Le premier étage",
        note: "In France, “le premier étage” is one floor up (the American second floor). In Québec it is the street-level floor, like in the US.",
      },
      { en: "Furnished", spain: "Meublé", latam: "Meublé or semi-meublé", note: "In Québec, “semi-meublé” means it comes with only a fridge and a stove." },
      {
        en: "An apartment building",
        spain: "Un immeuble",
        latam: "Un bloc (or un immeuble)",
        note: "In Québec, people often say “un bloc” for an apartment building. In France it's always “un immeuble”.",
      },
    ],
  },
  11: {
    intro: "Talking about your day: your morning, your evening, how often you do things, what comes first, and what you did yesterday.",
    notes: [
      {
        title: "Je me lève: verbs with “me”",
        text: "Some French verbs come with a little extra word that means “myself”. You say “Je me lève” (I get up, literally “I get myself up”) and “Je me couche” (I go to bed). With tu, “me” becomes “te”: “Tu te lèves à quelle heure?” You already know this pattern from “Je m'appelle”: before a vowel, me becomes m'.",
        examples: [p("Je me lève à sept heures", "I get up at seven"), p("Tu te lèves à quelle heure?", "What time do you get up?"), p("Je me couche à onze heures", "I go to bed at eleven")],
      },
      {
        title: "How often: le samedi, jamais",
        text: "Put “le” before a day to mean “every”: “le samedi” is “on Saturdays”. Without “le”, “samedi” means just this Saturday, as in “Tu es libre samedi?”. To say “never”, put “ne” before the verb and “jamais” after it. Then du, de la and des become de, just like in “Il n'y a pas de serviettes”.",
        examples: [p("Je fais du sport le samedi", "I exercise on Saturdays"), p("Je ne bois jamais de café", "I never drink coffee"), p("Je ne fais jamais de sport", "I never exercise")],
      },
      {
        title: "D'abord, ensuite, enfin",
        text: "These little words put your day in order. Start with “d'abord” (first), go on with “ensuite” or “puis” (then), and end with “enfin” (finally). Put them at the start of the sentence. “Après” means “after”: “Après le travail” is “after work”.",
        examples: [p("D'abord, je prends une douche", "First, I take a shower"), p("Ensuite, je prends le petit-déjeuner", "Then, I have breakfast"), p("Enfin, je pars à huit heures", "Finally, I leave at eight")],
      },
      {
        title: "Your first past: j'ai + a past word",
        text: "To say what you did, use j'ai (I have) and a past form of the action. With many actions that end in -er, the past form ends in -é: travailler becomes travaillé, regarder becomes regardé. Faire is special: j'ai fait. Unit 17 has much more on the past.",
        examples: [p("Hier, j'ai travaillé", "Yesterday, I worked"), p("J'ai regardé un film", "I watched a movie"), p("J'ai fait la cuisine", "I cooked")],
      },
    ],
    sounds: [
      { word: "Je me lève", tip: "Keep “je” and “me” very short, like “zhuh” and “muh”, and stress the end: zhuh muh LEV." },
      { word: "Petit-déjeuner", tip: "The t of “petit” is silent and the r at the end is silent too: puh-tee day-zhuh-NAY." },
      { word: "Parfois", tip: "“Fois” sounds like “fwah”, and the s is silent: par-FWAH." },
    ],
    regional: [
      {
        en: "Breakfast",
        spain: "Le petit-déjeuner",
        latam: "Le déjeuner (Québec, Belgium, Switzerland)",
        note: "The meal names shift by one: be careful when someone invites you.",
      },
      { en: "Lunch", spain: "Le déjeuner", latam: "Le dîner (Québec, Belgium, Switzerland)", note: "In France, “le dîner” is the evening meal." },
      { en: "Dinner (evening meal)", spain: "Le dîner", latam: "Le souper (Québec, Belgium, Switzerland)" },
      {
        en: "Sometimes",
        spain: "Parfois",
        latam: "Des fois (very common in Québec)",
        note: "People in France say “des fois” too in casual talk; “parfois” works everywhere.",
      },
    ],
  },
  12: {
    intro: "Saying what you like, agreeing and disagreeing, talking about hobbies, and inviting a friend out.",
    notes: [
      {
        title: "J'aime le cinéma: likes need le, la or les",
        text: "In English you say “I like music”. In French you need le, la or les (the) before the thing you like: “J'aime la musique”, “J'aime le cinéma”. To say you don't like something, put ne … pas around the verb. Ne becomes n' before a vowel: “Je n'aime pas le football”. After aime, adore and veux, the next verb stays in its basic form: “J'adore lire”, “Tu veux venir?”",
        examples: [p("J'aime la musique", "I like music"), p("Je n'aime pas le football", "I don't like soccer (football)"), p("J'adore lire", "I love reading"), p("Tu veux aller au cinéma?", "Do you want to go to the movies?")],
      },
      {
        title: "Moi aussi, moi non plus, moi si",
        text: "To agree with a “yes” sentence, say “Moi aussi” (me too). To agree with a “not” sentence, say “Moi non plus” (me neither). To disagree, flip it. After a “yes” sentence, say “Moi, non” (not me). After a “not” sentence, say “Moi, si” (I do). Si is a special yes that answers a “not”.",
        examples: [p("J'aime le cinéma. Moi aussi!", "I like movies. Me too!"), p("Je n'aime pas le football. Moi non plus.", "I don't like soccer. Me neither."), p("Je n'aime pas le football. Moi, si!", "I don't like soccer. I do!")],
      },
      {
        title: "Jouer au, jouer de, faire du",
        text: "For sports and games, use jouer à: à + le becomes au, so “Je joue au football”. For instruments, use jouer de: “Je joue de la guitare” (de + le becomes du). For many other activities, use faire du or faire de la: “Je fais du vélo”, “Je fais de la natation”. Places work the same way: “Je vais au cinéma”.",
        examples: [p("Je joue au football", "I play soccer (football)"), p("Je joue de la guitare", "I play the guitar"), p("Je fais de la natation", "I go swimming")],
      },
    ],
    sounds: [
      { word: "J'aime", tip: "One short sound: zhem. The j is like the s in “measure”, and the final e is silent." },
      { word: "Moi non plus", tip: "mwah noh PLU. Don't say the s of “plus”. For the u, round your lips as if to whistle and say “ee”." },
      { word: "Avec plaisir", tip: "The s between two vowels sounds like z: a-vek pleh-ZEER. Keep the r soft, at the back of your throat." },
    ],
    regional: [
      {
        en: "The weekend",
        spain: "Le week-end",
        latam: "La fin de semaine",
        note: "In Québec people avoid the English word. “Le week-end” is also used in Belgium and Switzerland.",
      },
      { en: "Soccer (football)", spain: "Le football / le foot", latam: "Le soccer", note: "In Québec “le football” means American football." },
      { en: "I love it!", spain: "J'adore!", latam: "J'aime ça!", note: "“J'aime ça” is very common in Québec. “J'adore” is understood everywhere." },
      { en: "That's fun!", spain: "C'est super!", latam: "C'est le fun!", note: "“C'est le fun” is everyday Québec French. In France, say “C'est super!”" },
    ],
  },
  13: {
    intro: "Talking about the weather and the seasons, saying dates and birthdays, and saying what the weather was like.",
    notes: [
      {
        title: "Il fait, il pleut, il y a",
        text: "French talks about the weather with “il”. Here “il” means “it”, not “he”. Most weather words follow “il fait”: il fait beau (the weather is nice), il fait chaud (it's hot), il fait froid (it's cold). Rain and snow have their own short verbs: il pleut (it's raining), il neige (it's snowing). For sun and wind, use “il y a du”: il y a du soleil, il y a du vent. To make it stronger or softer, add “très” (very) or “un peu” (a bit): il fait très chaud, il fait un peu froid.",
        examples: [p("Il fait beau", "The weather is nice"), p("Il pleut", "It's raining"), p("Il y a du vent", "It's windy")],
      },
      {
        title: "Seasons and months",
        text: "Say “en” for “in” with most seasons and all months: en été (in summer), en hiver (in winter), en automne (in fall), en juillet (in July). Spring is different: “au printemps” (in spring). Été, hiver and automne start with a vowel sound, so “le” becomes “l'”: l'été, l'hiver, l'automne. Months and seasons start with a small letter in French: mars, juillet, l'été. The twelve months are: janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.",
        examples: [p("En été, il fait chaud", "In summer, it's hot"), p("En juillet", "In July"), p("Au printemps", "In spring")],
      },
      {
        title: "Saying the date",
        text: "In French the date is “le” + number + month: le trois mai (May third), le douze mars (March twelfth). Use plain numbers like trois and douze, not “third” or “twelfth”. The only exception is the first day of the month: le premier (the first), as in le premier janvier. To ask the date, say “On est le combien?” The answer starts with “On est”: on est le trois mai.",
        examples: [p("On est le trois mai", "It's May third"), p("Le premier janvier", "January first"), p("Mon anniversaire, c'est le douze mars", "My birthday is March twelfth")],
      },
      {
        title: "Il a fait beau, c'était: weather that is over",
        text: "For weather that is over, il fait becomes il a fait: il a fait beau (the weather was nice). Il pleut becomes il a plu, and il neige becomes il a neigé. To say how something was, use c'était: c'était super (it was great). To ask, say “C'était comment?”",
        examples: [p("Il a fait beau", "The weather was nice"), p("Il a plu", "It rained"), p("C'était super!", "It was great!")],
      },
    ],
    sounds: [
      { word: "Il pleut", tip: "The “eu” is like the “u” in “hurt”, but with your lips round, and the t is silent: eel PLUH." },
      { word: "Printemps", tip: "The p and s at the end are silent, and both “in” and “em” go into your nose: pran-TAHN." },
      { word: "Joyeux anniversaire", tip: "“Joyeux” starts with zh, like the s in “pleasure”. The x joins the next word with a z sound: zhwa-yuh-zah-nee-vair-SAIR." },
    ],
    regional: [
      {
        en: "It's cold",
        spain: "Il fait froid",
        latam: "Il fait frette (Québec)",
        note: "“Frette” is casual and very common in Québec. “Il fait froid” works everywhere.",
      },
      {
        en: "It's raining",
        spain: "Il pleut",
        latam: "Il pleut / Il mouille (Québec)",
        note: "“Il mouille” is casual in Québec. In Belgium, “il drache” means it's pouring rain.",
      },
      {
        en: "Happy birthday!",
        spain: "Joyeux anniversaire!",
        latam: "Bonne fête! (Québec)",
        note: "In Québec, “Bonne fête!” is the usual birthday wish. In France, “fête” is more for a name day or a party.",
      },
      {
        en: "The seasons",
        spain: "Le printemps, l'été, l'automne, l'hiver",
        latam: "La saison sèche, la saison des pluies (West Africa)",
        note: "In much of West Africa, people talk about the dry season and the rainy season more than the four seasons.",
      },
    ],
  },
  14: {
    intro: "Asking for clothes in your color and size, trying them on and choosing.",
    notes: [
      {
        title: "Le, la, les: “it” and “them”",
        text: "In French, “it” goes before the verb, not after. Use le for a masculine word (un pull, un pantalon) and la for a feminine word (une robe, une chemise). Before a vowel sound, both become l': “Vous l'avez en bleu?” (Do you have it in blue?), “Je peux l'essayer?” (Can I try it on?). For more than one thing, use les: “Je les prends” (I'll take them).",
        examples: [p("Je le prends", "I'll take it (un pull)"), p("Je la prends", "I'll take it (une robe)"), p("Je peux l'essayer?", "Can I try it on?"), p("Je les prends", "I'll take them")],
      },
      {
        title: "Celui-ci or celle-ci?",
        text: "“This one” matches the clothes too. Say celui-ci for a masculine word (un pull, un pantalon) and celle-ci for a feminine word (une robe, une chemise). Change -ci to -là for “that one”: celui-là, celle-là. To name the color, say “Je préfère le noir” (I prefer the black one) or “Je préfère le bleu” for un pull or un pantalon.",
        examples: [p("Je préfère celui-ci", "I prefer this one (un pull)"), p("Je préfère celle-ci", "I prefer this one (une robe)"), p("Je préfère le bleu", "I prefer the blue one")],
      },
      {
        title: "Colors and sizes", show: [0, 2],
        text: "A color comes after the clothes: un pull noir (a black sweater). “En” means “in”, and the color never changes after it: en noir, en bleu, en blanc. For sizes, say “Je fais du” and the number: France uses European sizes like 38, 40 or 42. Letters work too: “Je fais du M”.",
        examples: [p("Un pull noir", "A black sweater"), p("Vous l'avez en blanc?", "Do you have it in white?"), p("Je fais du quarante", "I'm a size 40")],
      },
      {
        title: "Trop and plus",
        text: "Trop means too: c'est trop petit (it's too small). Plus means more: “en plus grand” is “in a bigger size”. Both come before the describing word.",
        examples: [p("C'est trop grand", "It's too big"), p("Vous l'avez en plus grand?", "Do you have it in a bigger size?")],
      },
    ],
    sounds: [
      { word: "Chemise", tip: "ch sounds like English sh, and the first e is short and soft: shuh-MEEZ." },
      { word: "Bleu", tip: "Say “uh” with your lips pushed out round, as if to whistle: BLUH." },
      { word: "Pull", tip: "Say “ee”, then round your lips without moving your tongue: pewl. The two l's sound like one." },
    ],
    regional: [
      { en: "A sweater", spain: "Un pull", latam: "Un chandail (Québec)", note: "Pull is short for pull-over. People in Québec understand it too." },
      { en: "Shoes", spain: "Des chaussures", latam: "Des souliers (Québec)", note: "Chaussures is understood everywhere." },
      { en: "To go clothes shopping", spain: "Faire du shopping, faire les magasins", latam: "Magasiner (Québec)" },
      {
        en: "Clothing sizes",
        spain: "European sizes: du 38, du 40",
        latam: "North American sizes in Québec: du 8, du 10, du M",
        note: "Belgium and Switzerland use the same sizes as France.",
      },
    ],
  },
  15: {
    intro: "Booking a table, reading the menu, ordering, saying what you don't eat, and asking for things during the meal.",
    notes: [
      {
        title: "Je voudrais + an action",
        text: "You already know “Je voudrais un croissant” (I'd like a croissant). You can also put an action after je voudrais: “Je voudrais réserver une table” (I'd like to book a table). It works the same after je vais and je peux: “Je vais prendre le poulet” (I'll have the chicken), “Je peux payer par carte?” (Can I pay by card?). The second word stays in its basic form, the one you'd find in a dictionary: réserver, prendre, payer.",
        examples: [p("Je voudrais réserver une table", "I'd like to book a table"), p("Je vais prendre la soupe", "I'll have the soup"), p("Je peux payer par carte?", "Can I pay by card?")],
      },
      {
        title: "Ne… pas de",
        text: "After ne… pas (not), the little words un, une, du, de la and des all become de. “Je mange de la viande” (I eat meat) becomes “Je ne mange pas de viande” (I don't eat meat). “J'ai une fourchette” becomes “Je n'ai pas de fourchette”. You saw this before with “Il n'y a pas de serviettes”. Before a vowel, de becomes d': “Je n'ai pas d'enfants”.",
        examples: [p("Je ne mange pas de viande", "I don't eat meat"), p("Je n'ai pas de fourchette", "I don't have a fork"), p("Il n'y a pas de serviettes", "There are no towels")],
      },
      {
        title: "La carte, le menu, l'entrée",
        text: "Careful, these look like English words but mean something else. La carte is the list of all the dishes: ask for this one. Le menu is a set meal at a fixed price, for example a starter and a main course for 20 euros. L'entrée is the starter (appetizer), not the main course as in American English. The main course is le plat. Le plat du jour is today's special.",
        examples: [p("La carte, s'il vous plaît", "The menu, please"), p("Comme entrée, la soupe", "As a starter, the soup"), p("Quel est le plat du jour?", "What is today's special?")],
      },
      {
        title: "Vous pourriez…? Could you…?",
        text: "To ask a waiter for something politely, say “Vous pourriez…?” (Could you…?) and then an action in its basic form: “Vous pourriez apporter du pain?” It is even softer than “Vous pouvez…?” (Can you…?).",
        examples: [p("Vous pourriez apporter du pain?", "Could you bring some bread?"), p("Vous pouvez répéter?", "Can you say that again?")],
      },
    ],
    sounds: [
      { word: "Réserver", tip: "The s between two vowels sounds like z, and the end rhymes with “day”: ray-zair-VAY. The r at the end is silent." },
      { word: "Viande", tip: "The “an” goes through your nose, and the tongue never touches up for an n: vee-AHND. Say “mange” the same way: MAHNZH." },
      {
        word: "Végétarien / végétarienne",
        tip: "The g sounds like the s in “measure”: vay-zhay-ta-RYAN, with the end through your nose. The feminine ends with a clear n: vay-zhay-ta-RYEN.",
      },
    ],
    regional: [
      {
        en: "Breakfast, lunch, dinner",
        spain: "Le petit-déjeuner, le déjeuner, le dîner",
        latam: "Le déjeuner, le dîner, le souper",
        note: "Careful: in Québec, Belgium and Switzerland, le dîner is lunch and le souper is the evening meal.",
      },
      { en: "The bill (check)", spain: "L'addition", latam: "La facture", note: "“L'addition, s'il vous plaît” is understood everywhere." },
      {
        en: "The tip",
        spain: "Le pourboire",
        latam: "Le pourboire",
        note: "In France the service is included in the price, so a tip is small and optional. In Canada, people usually add about 15 percent.",
      },
      { en: "To take away (to go)", spain: "À emporter", latam: "Pour emporter", note: "In Québec you also hear “pour apporter”." },
    ],
  },
  16: {
    intro: "Saying what hurts and how you feel, and getting help at the doctor's and the pharmacy.",
    notes: [
      {
        title: "J'ai mal à la, au, aux",
        text: "To say what hurts, use “J'ai mal à” and then the body part. À changes with the little word before the body part. With la, it stays: à la tête (the head). With le, à + le becomes au: au ventre (the stomach), au dos (the back). With les, à + les becomes aux: aux dents (the teeth). Before a vowel, use à l': à l'oreille (the ear). If you don't know the word, point and say “J'ai mal ici” (It hurts here).",
        examples: [p("J'ai mal à la gorge", "I have a sore throat"), p("J'ai mal au dos", "My back hurts"), p("J'ai mal aux dents", "I have a toothache")],
      },
      {
        title: "Depuis: since and for",
        text: "Depuis means both “since” and “for” when you talk about time. English says “I've had a sore throat for two days”, but French keeps it simple and uses the present: “J'ai mal à la gorge depuis deux jours”. Doctors often ask “Depuis quand?” (Since when?). Answer with a time: depuis hier (since yesterday), depuis ce matin (since this morning), depuis deux jours (for two days).",
        examples: [p("Je tousse depuis hier", "I've been coughing since yesterday"), p("J'ai de la fièvre depuis deux jours", "I've had a fever for two days"), p("Depuis quand?", "Since when?")],
      },
      {
        title: "Je me sens: how you feel",
        text: "“Je me sens” means “I feel”. Add bien (well) or mieux (better). To say “not”, put ne before the verb and pas after it: “Je ne me sens pas bien”. In everyday speech, French people often drop the ne: “Je me sens pas bien”. Both are fine. Some describing words change for a woman: a man says “Je suis enrhumé”, a woman says “Je suis enrhumée”. They sound exactly the same.",
        examples: [p("Je ne me sens pas bien", "I don't feel well"), p("Je me sens mieux", "I feel better"), p("Je suis enrhumé / enrhumée", "I have a cold")],
      },
    ],
    sounds: [
      { word: "Tête", tip: "The ê sounds like the e in “bet”, and the last e is silent: TET." },
      { word: "Rendez-vous", tip: "The z and the s are silent, and “ren” is said through the nose: rahn-day-VOO." },
      { word: "Fièvre", tip: "Say “fee” and “yeah” together quickly, and finish with a soft “ruh” from the back of the throat: FYEV-ruh." },
    ],
    regional: [
      {
        en: "I don't feel well",
        spain: "Je ne me sens pas bien",
        latam: "Je file pas (Québec)",
        note: "In Québec, “Je file pas” is very common in everyday talk. “Je ne me sens pas bien” is understood everywhere.",
      },
      {
        en: "Paracetamol (acetaminophen)",
        spain: "Du paracétamol (Doliprane)",
        latam: "De l'acétaminophène (Tylenol) in Québec",
        note: "Same medicine, different names. In France, people often ask for it by the brand name Doliprane.",
      },
      {
        en: "A doctor",
        spain: "Un médecin",
        latam: "Un docteur (Québec)",
        note: "Both words work everywhere. In France you talk to the doctor as “Docteur”, and médecin is the usual word for the job.",
      },
      {
        en: "Emergency number",
        spain: "Le 15 (or the 112)",
        latam: "Le 911 (Québec)",
        note: "In France, call 15 for medical emergencies, or 112 from any phone. For small problems, look for a pharmacy with a green cross; at night, the sign on the door tells you the nearest open one (la pharmacie de garde).",
      },
    ],
  },
  17: {
    intro: "Saying what you did today, what you have or haven't done yet, and what you have done in your life.",
    notes: [
      {
        title: "J'ai + a past word",
        text: "To talk about the past, say J'ai (I have) and then a past form of the action. Many actions end in -er, and their past form ends in -é: travailler (to work) becomes travaillé, manger (to eat) becomes mangé. Some past forms are different, so learn them one by one: pris (took), bu (drank), fait (did), fini (finished), eu (had). One sentence covers both “I worked” and “I have worked”. For someone else, change J'ai to tu as, il a or elle a: “Tu as fini?”, “Ma sœur a eu un bébé”.",
        examples: [p("J'ai travaillé", "I worked"), p("J'ai pris le métro", "I took the metro"), p("Qu'est-ce que tu as fait aujourd'hui?", "What did you do today?")],
      },
      {
        title: "Déjà, pas encore, jamais",
        text: "These little words go between j'ai and the past word. Déjà means already, or ever in a question. For “not”, put n' before ai and pas after it, just like “Je n'ai pas d'enfants”. Pas encore means not yet. For never, use jamais in place of pas: “Je n'ai jamais mangé ça”. As short answers, “Pas encore” and “Jamais” work on their own.",
        examples: [p("J'ai déjà mangé", "I've already eaten"), p("Je n'ai pas encore fini", "I haven't finished yet"), p("Je n'ai jamais mangé ça", "I've never eaten that")],
      },
    ],
    sounds: [
      {
        word: "J'ai",
        tip: "Say zhay, like the zh sound in “measure” plus ay. It is different from je (zhuh): “j'ai mangé” (zhay mahn-ZHAY) is the past, “je mange” (zhuh MAHNZH) is now.",
      },
      { word: "Travaillé", tip: "The ill sounds like an English y, and the é is a clear ay: tra-va-YAY." },
      { word: "Déjà", tip: "Two short sounds, with the j like the s in “measure”: day-ZHAH." },
    ],
    regional: [
      {
        en: "I had lunch",
        spain: "J'ai déjeuné",
        latam: "J'ai dîné",
        note: "In Québec, Belgium and Switzerland, le déjeuner is breakfast, le dîner is lunch and le souper is the evening meal. In France: le petit-déjeuner, le déjeuner, le dîner.",
      },
      {
        en: "A job",
        spain: "Un travail (un boulot, casual)",
        latam: "Un travail (une job, casual)",
        note: "In Québec, the casual word job is feminine: “J'ai une nouvelle job!”.",
      },
      {
        en: "An apartment",
        spain: "Un appartement",
        latam: "Un appartement (un logement)",
        note: "In Québec, people often name an apartment by its rooms: “un quatre et demi” is an apartment with four rooms and a bathroom.",
      },
    ],
  },
  18: {
    intro: "Saying what you are going to do, when you will do it, and what you would like to do one day.",
    notes: [
      {
        title: "Aller + an action, in every person",
        text: "To talk about the future, use aller (to go) and then the action: je vais partir (I'm going to leave). Only aller changes: je vais, tu vas, il / elle / on va, nous allons, vous allez, ils / elles vont. The action word stays the same. For a trip that is already fixed, French often uses the present: “Je pars lundi” (I'm leaving on Monday).",
        examples: [p("Je vais rester à la maison", "I'm going to stay at home"), p("On va visiter le musée", "We're going to visit the museum"), p("Ils vont venir", "They're going to come")],
      },
      {
        title: "J'aimerais, je voudrais: wishes",
        text: "You know “Je voudrais un croissant” (I would like a croissant). Put an action after it and it becomes a wish: “Je voudrais voyager” (I would like to travel). “J'aimerais” means the same and sounds a little more dreamy. Both are soft and polite. Use them for things you hope to do, not for fixed plans.",
        examples: [p("J'aimerais aller au Canada", "I'd like to go to Canada"), p("Je voudrais apprendre à nager", "I'd like to learn to swim"), p("Un jour, peut-être", "One day, maybe")],
      },
      {
        title: "Saying when",
        text: "Put the time at the start or the end: “Ce week-end, je vais faire du vélo”. Prochain means next. With a feminine word it becomes prochaine: la semaine prochaine (next week), l'année prochaine (next year). Dans + a time means “in” from now: “dans deux jours” (in two days).",
        examples: [p("La semaine prochaine", "Next week"), p("L'année prochaine", "Next year"), p("Dans deux jours", "In two days")],
      },
    ],
    sounds: [
      { word: "Je vais", tip: "Vais sounds like “vay”, and the s is silent: zhuh VAY. In fast speech, French people often say zhvay." },
      { word: "Vacances", tip: "The “an” is nasal: don't say the n, let the air go through your nose. The final s is silent: va-KAHNSS." },
      { word: "Prochaine", tip: "ch sounds like the sh in “shop”, and the final e is silent: pro-SHEN." },
    ],
    regional: [
      {
        en: "The weekend",
        spain: "Le week-end",
        latam: "La fin de semaine (Québec)",
        note: "In France, “Bon week-end!” means “Have a good weekend!”. In Québec people say “Bonne fin de semaine!”.",
      },
      {
        en: "I'm going to see my family",
        spain: "Je vais voir ma famille",
        latam: "Je vais voir ma famille (or visiter ma famille in Québec)",
        note: "In France, visiter is for places, like a museum or a city. For people, say voir.",
      },
      {
        en: "Vacation (holiday)",
        spain: "Les vacances",
        latam: "Les vacances (Québec); le congé for a short school break (Belgium)",
        note: "Les vacances is always plural: “Je vais partir en vacances”.",
      },
    ],
  },
  19: {
    intro: "Talking about your weekend: where you went, when you came and went, your morning, and when it all happened.",
    notes: [
      {
        title: "Je suis allé: verbs that use être",
        text: "Most verbs use j'ai in the past, but verbs about going, coming and staying use je suis instead: je suis allé (I went), je suis arrivé (I arrived), je suis parti (I left), je suis resté (I stayed), je suis rentré (I got home). The past word then matches the person: a woman writes allée, arrivée, restée, and with elle it is “elle est partie”. You can't hear the extra e.",
        examples: [p("Je suis allé / allée au cinéma", "I went to the movies"), p("Je suis arrivé / arrivée hier", "I arrived yesterday"), p("Elle est partie", "She left")],
      },
      {
        title: "Verbs with “me” in the past",
        text: "Verbs with me also use être: je me lève becomes je me suis levé, and tu te lèves becomes tu t'es levé. The little word stays before suis or es. A woman writes levée, promenée, amusée.",
        examples: [p("Je me suis levé / levée tard", "I got up late"), p("Je me suis promené / promenée", "I went for a walk"), p("Je me suis bien amusé / amusée", "I had a good time")],
      },
      {
        title: "C'était: it was",
        text: "To say how something was, use c'était plus a describing word: c'était super (it was great), c'était bien (it was good). To ask, say “C'était comment?” For the weather, use il a fait: il fait beau (the weather is nice) becomes il a fait beau (the weather was nice).",
        examples: [p("C'était comment?", "How was it?"), p("C'était un peu ennuyeux", "It was a bit boring"), p("Il a fait beau", "The weather was nice")],
      },
      {
        title: "Dernier, dernière and il y a", show: [0, 2],
        text: "Dernier means “last”. It comes after the word, and it changes with it: samedi dernier and le week-end dernier, but la semaine dernière, because semaine is feminine. For “ago”, put il y a in front of the time: il y a deux jours (two days ago). These are the same words as “there is”.",
        examples: [p("Samedi dernier", "Last Saturday"), p("La semaine dernière", "Last week"), p("Il y a deux jours", "Two days ago")],
      },
    ],
    sounds: [
      { word: "Hier", tip: "One quick syllable, and the h is silent: yair." },
      { word: "C'était", tip: "The t at the end is silent: say-TAY." },
      { word: "Dernière", tip: "The r is soft, in the back of the throat: dair-NYAIR. Dernier sounds like dair-NYAY." },
    ],
    regional: [
      { en: "The weekend", spain: "Le week-end", latam: "La fin de semaine (Québec)", note: "In Québec people avoid the English word and say “la fin de semaine”." },
      { en: "It was fun!", spain: "C'était super!", latam: "C'était le fun! (Québec)", note: "“C'était super!” is understood everywhere." },
      {
        en: "I cooked",
        spain: "J'ai fait la cuisine",
        latam: "J'ai fait à manger (Québec)",
        note: "“J'ai fait à manger” is also common in France, Belgium and West Africa.",
      },
    ],
  },
  20: {
    intro: "Telling the story of a trip: where you went, what you did, what went wrong and how it was.",
    notes: [
      {
        title: "J'ai or je suis?",
        text: "To talk about the past, most verbs use j'ai: j'ai pris, j'ai visité, j'ai perdu. A few verbs about going, leaving, staying or arriving use je suis instead: je suis allé, je suis parti, je suis resté, elle est arrivée. Also verbs with “me”: je me suis baigné. With je suis, a woman adds -e: je suis allée. It sounds exactly the same. Ma valise is feminine, so it is “ma valise n'est pas arrivée”.",
        examples: [p("J'ai pris l'avion", "I took the plane"), p("Je suis allé / allée en Espagne", "I went to Spain"), p("Ma valise n'est pas arrivée", "My suitcase didn't arrive")],
      },
      {
        title: "En, au, aux: going to a country",
        text: "For a city, say à: à Paris. For a country, the little word changes. Most countries ending in -e are feminine and take en: en Espagne, en France, en Indonésie. Masculine countries take au: au Brésil, au Mexique, au Viêt Nam. Plural countries take aux: aux États-Unis. Watch out: le Mexique ends in -e but is masculine: au Mexique. Learn each country with its little word.",
        examples: [p("Je suis allé / allée en France", "I went to France"), p("Je suis allé / allée au Mexique", "I went to Mexico"), p("Je suis allé / allée aux États-Unis", "I went to the United States")],
      },
      {
        title: "On: the everyday “we”",
        text: "In everyday French, people say on for “we”. It uses the same verb form as il and elle: on a visité, on a mangé. It is simpler and very common. To say how something was, use c'était: “C'était magnifique!”, “C'était trop court!”.",
        examples: [p("On a visité la ville", "We visited the city"), p("Ensuite, on a mangé au restaurant", "Then we ate at a restaurant"), p("C'était magnifique!", "It was beautiful!")],
      },
      {
        title: "C'était, il faisait, il y avait: setting the scene",
        text: "When you tell a story, use these three to paint the background: c'était (it was) for how things were, il faisait for the weather and il y avait (there was, there were) for what was there. The actions stay with j'ai or je suis: “J'ai visité la ville. Il faisait chaud.”",
        examples: [p("C'était magnifique!", "It was beautiful!"), p("Il faisait chaud", "It was hot"), p("Il y avait un musée", "There was a museum")],
      },
    ],
    sounds: [
      { word: "Allé / allée", tip: "Both sound the same: a-LAY. The extra e for a woman is only in writing." },
      { word: "Retard", tip: "The French r comes from the back of the throat, a little like gargling. The d at the end is silent: ruh-TAR." },
      { word: "Randonnée", tip: "The first part is nasal: say “rahn” through your nose, with no hard n. Then doh-NAY: rahn-doh-NAY." },
    ],
    regional: [
      { en: "The weekend", spain: "Le week-end", latam: "La fin de semaine (Québec)", note: "In Québec, people avoid the English word and say “la fin de semaine”." },
      {
        en: "What a shame!",
        spain: "Quel dommage!",
        latam: "C'est plate! (Québec)",
        note: "“C'est plate” is casual and also means “It's boring”. “Quel dommage!” is understood everywhere.",
      },
      {
        en: "I had a great time",
        spain: "Je me suis bien amusé / amusée",
        latam: "J'ai eu du fun (Québec)",
        note: "“J'ai eu du fun” is very informal. The France form works everywhere.",
      },
      {
        en: "Breakfast",
        spain: "Le petit-déjeuner",
        latam: "Le déjeuner (Québec, Belgium, Switzerland)",
        note: "Useful in hotels: in Québec, Belgium and Switzerland, “le déjeuner” is breakfast, not lunch.",
      },
    ],
  },
  21: {
    intro: "Talking about your childhood: where you lived, what it was like, and what you used to do.",
    notes: [
      {
        title: "Was and used to: the -ais ending",
        text: "To say how things used to be, French uses a special past form. After je, it ends in -ais: j'habitais (I lived), je jouais (I used to play), j'avais (I had), j'étais (I was). After on, il, elle or c', it ends in -ait: on allait (we used to go), c'était (it was). The ending sounds the same every time, just “ay”, and the s or t is silent. In English it can mean “used to”, “was” or “had”.",
        examples: [p("Je jouais au football", "I used to play soccer"), p("J'avais un chien", "I had a dog"), p("On allait à la plage", "We used to go to the beach")],
      },
      {
        title: "C'était, il y avait, j'avais",
        text: "You already know c'est (it is), il y a (there is) and j'ai (I have). To describe the past, change them to c'était (it was), il y avait (there was) and j'avais (I had). For “there wasn't any”, say il n'y avait pas de: “Il n'y avait pas d'internet”. Use petit for a boy and petite for a girl: “Quand j'étais petit / petite”.",
        examples: [p("C'était très calme", "It was very quiet"), p("Il y avait un parc", "There was a park"), p("Il n'y avait pas d'internet", "There was no internet")],
      },
      {
        title: "J'ai fait or je faisais?",
        text: "Use j'ai or je suis for one time, a thing that happened once: “Hier, j'ai travaillé”, “Samedi dernier, je suis allé à la plage”. Use the -ais form for a habit, something you did again and again: “Je jouais au football”, “Le week-end, on allait à la plage”. To compare then and now, put avant (before) and maintenant (now) at the start of the sentence.",
        examples: [p("Samedi dernier, je suis allé / allée à la plage", "Last Saturday, I went to the beach"), p("Le week-end, on allait à la plage", "On weekends, we used to go to the beach"), p("Avant, j'habitais à Lyon. Maintenant, j'habite à Paris.", "Before, I lived in Lyon. Now I live in Paris.")],
      },
    ],
    sounds: [
      {
        word: "J'étais",
        tip: "The j sounds like the s in “measure”, and the end is just “ay”, with a silent s: zhay-TAY. J'habitais, je jouais and j'avais end the same way.",
      },
      { word: "Il y avait", tip: "Say it as one quick word, and don't say the final t: eel-ya-VAY." },
      { word: "Avant", tip: "It ends in a nasal sound, through the nose, with no t: a-VAHN. Quand works the same way, with a silent d: KAHN." },
    ],
    regional: [
      { en: "Football (soccer)", spain: "Le football / le foot", latam: "Le soccer", note: "In Québec, “le football” usually means American football." },
      {
        en: "The weekend",
        spain: "Le week-end",
        latam: "La fin de semaine",
        note: "Québec French often avoids English words, so “le week-end” sounds very French from France.",
      },
      {
        en: "My friends",
        spain: "Mes amis / mes copains",
        latam: "Mes amis / mes chums",
        note: "“Mes amis” works everywhere. In West Africa you'll often hear “mes amis” too.",
      },
      {
        en: "Summer vacation",
        spain: "Les grandes vacances",
        latam: "Les vacances d'été",
        note: "In France, “les grandes vacances” are the long school vacation in July and August.",
      },
    ],
  },
  22: {
    intro: "Making phone calls, leaving messages, booking appointments, and running errands at the post office and the bank.",
    notes: [
      {
        title: "Phone phrases",
        text: "The phone has its own French. Answer with “Allô?”. Say who you are with “C'est … à l'appareil”, and ask who is calling with “Qui est à l'appareil?” or, more formally, “C'est de la part de qui?”. “Ne quittez pas” means “please hold”.",
        examples: [p("C'est Paul à l'appareil", "It's Paul speaking"), p("Ne quittez pas", "Please hold"), p("C'est de la part de qui?", "Who's calling?")],
      },
      {
        title: "Je voudrais + an action word",
        text: "To say what you'd like to do, put the action word straight after je voudrais. The action word keeps its basic form, the one you find in a dictionary: parler (to speak), envoyer (to send), ouvrir (to open), retirer (to take out). It works the same after je peux (I can) and je dois (I need to): je peux laisser, je dois annuler.",
        examples: [p("Je voudrais envoyer un colis", "I'd like to send a package"), p("Je peux laisser un message?", "Can I leave a message?"), p("Je dois annuler mon rendez-vous", "I need to cancel my appointment")],
      },
      {
        title: "Me and vous go before the action word",
        text: "In French, small words like me (me) and vous (you) go just before the action word, not after it. “Elle peut me rappeler?” is word for word “She can me call back?”. “Ça me va” means “That works for me”, and “Ça vous va?” asks “Does that work for you?”. Staff say vous to you, and you say vous to them.",
        examples: [p("Elle peut me rappeler?", "Can she call me back?"), p("Je peux vous aider?", "Can I help you?"), p("Jeudi, ça vous va?", "Does Thursday work for you?")],
      },
      {
        title: "Pour le Brésil, pour la France",
        text: "To say where a stamp or a package is going, use pour (for) and the country's little word. Most countries ending in -e take la: la France. Most others take le: le Brésil, le Vietnam. Le Mexique is an exception. A country starting with a vowel takes l': l'Indonésie. Plural countries take les: les États-Unis.",
        examples: [p("Un timbre pour le Brésil, s'il vous plaît", "A stamp for Brazil, please"), p("Un timbre pour l'Indonésie, s'il vous plaît", "A stamp for Indonesia, please"), p("Un timbre pour les États-Unis, s'il vous plaît", "A stamp for the United States, please")],
      },
    ],
    sounds: [
      { word: "Appareil", tip: "The “eil” at the end sounds like “ay” with a soft y after it: a-pa-RAY. The l is not a real l sound." },
      { word: "Rendez-vous", tip: "The z and the s are silent, and “ren” is said through the nose: rahn-day-VOO." },
      { word: "Distributeur", tip: "For the French u, round your lips as for “oo” and say “ee”: dees-tree-bew-TUR." },
    ],
    regional: [
      { en: "Hello? (on the phone)", spain: "Allô?", latam: "Allô?", note: "In Québec, people also say “Allô!” to greet you in person, not just on the phone." },
      { en: "Please hold", spain: "Ne quittez pas", latam: "Un instant, s'il vous plaît", note: "“Un instant, s'il vous plaît” is understood everywhere." },
      { en: "An ATM", spain: "Un distributeur", latam: "Un guichet automatique", note: "In Belgium, people often call it “un Bancontact”." },
      { en: "A cell phone", spain: "Un portable", latam: "Un cellulaire (un cell)", note: "In Belgium you'll also hear “un GSM”." },
      {
        en: "Seventy (in phone numbers)",
        spain: "Soixante-dix",
        latam: "Soixante-dix (Québec); septante (Belgium, Switzerland)",
        note: "In France, phone numbers are read in pairs: 06 12 34 is “zéro six, douze, trente-quatre”.",
      },
    ],
  },
  23: {
    intro: "Giving directions, polite instructions, advice and simple recipe steps.",
    notes: [
      {
        title: "Telling someone what to do",
        text: "To tell a friend what to do, take the tu form and drop tu. “Tu prends le métro” (you take the metro) becomes “Prends le métro!” (Take the metro!). With verbs ending in -er, like tourner and ajouter, you also drop the final s: “tu tournes” becomes “Tourne”. “Tu vas” becomes “Va”. To a stranger, a waiter or several people, drop vous instead: “Tournez”, “Allez”, “Prenez”. Some vous instructions come with a little extra word after a dash: “Asseyez-vous” (Have a seat), “Suivez-moi” (Follow me).",
        examples: [p("Tourne à gauche", "Turn left (to a friend)"), p("Tournez à gauche", "Turn left (polite)"), p("Prends le métro", "Take the metro (to a friend)"), p("Prenez le métro", "Take the metro (polite)")],
      },
      {
        title: "Giving advice: tu devrais, il faut",
        text: "“Tu devrais” means “you should”. Put a verb after it in its basic form, the one you find in the dictionary: “Tu devrais aller chez le médecin”. With se reposer (to rest), se becomes te when you talk to a friend: “Tu devrais te reposer” (You should rest). To a stranger, say “Vous devriez”. “Il faut” means “you need to” or “you have to”. It works with a verb, “Il faut boire beaucoup d'eau”, or with things, “Il faut des œufs et du lait” (You need eggs and milk). Il faut is the same for everyone, tu or vous.",
        examples: [p("Tu devrais aller chez le médecin", "You should go to the doctor"), p("Il faut boire beaucoup d'eau", "You need to drink lots of water"), p("Il faut des œufs et du lait", "You need eggs and milk")],
      },
      {
        title: "Don't: ne … pas",
        text: "To say “don't”, put ne before the instruction and pas after it: “Ne travaille pas trop” (Don't work too hard). Before a vowel, ne becomes n': “N'oublie pas ton passeport” (Don't forget your passport). In everyday speech, people sometimes drop the ne, but it is always correct to say it.",
        examples: [p("Ne travaille pas trop", "Don't work too hard"), p("N'oublie pas ton passeport", "Don't forget your passport"), p("Ne traverse pas la rue", "Don't cross the street")],
      },
    ],
    sounds: [
      { word: "Deuxième", tip: "The x sounds like a z, and the end rhymes with “gem” without the g: duh-ZYEM." },
      { word: "Asseyez-vous", tip: "Three quick parts, then “voo”: a-say-YAY-voo. The z at the end of asseyez is silent." },
      {
        word: "Des œufs",
        tip: "One egg is “un œuf”, with the f, and the n links in: uh-NUHF. Several eggs lose the f sound, and the s of des links in like a z: day-ZUH.",
      },
    ],
    regional: [
      {
        en: "At the traffic lights, turn right",
        spain: "Au feu, tourne à droite",
        latam: "Aux lumières, tourne à droite",
        note: "In Québec, traffic lights are “les lumières”. In France they are “le feu” or “les feux”.",
      },
      {
        en: "Get off at the bus stop",
        spain: "Descends à l'arrêt de bus",
        latam: "Descends à l'arrêt d'autobus",
        note: "In Québec, people usually say “l'autobus” for a city bus. “Le bus” is understood everywhere.",
      },
      {
        en: "You should go to the doctor",
        spain: "Tu devrais aller chez le médecin",
        latam: "Tu devrais aller voir le docteur",
        note: "In Québec, “le docteur” is very common in everyday speech. In France, “le médecin” is more usual.",
      },
    ],
  },
  24: {
    intro: "Giving your opinion, agreeing and disagreeing, comparing places and describing your town.",
    notes: [
      {
        title: "Saying what you think",
        text: "There are three easy ways to start an opinion: “Je pense que…” (I think that…), “Je trouve ça…” (I find that…) and “À mon avis…” (In my opinion…). The little word “en” in “Qu'est-ce que tu en penses?” means “of it”. You don't need to change it. To a stranger or someone you say vous to, ask “Qu'est-ce que vous en pensez?” “Tu as raison” means “You're right”, but word for word it is “you have reason”: French uses avoir (to have) here.",
        examples: [p("Je pense que c'est bien", "I think it's good"), p("Qu'est-ce que vous en pensez?", "What do you think of it? (polite)"), p("Je ne suis pas d'accord avec toi", "I don't agree with you")],
      },
      {
        title: "Plus, moins, aussi… que",
        text: "To compare, put plus (more), moins (less) or aussi (as) before the describing word, and que (than, as) after it. The describing word still matches: ville is feminine, so “Ma ville est plus petite”. After “c'est”, “better” is one word: mieux (“C'est mieux”). Don't say “plus bien”.",
        examples: [p("Lyon est moins cher que Paris", "Lyon is less expensive than Paris"), p("Ma ville est plus petite que Paris", "My town is smaller than Paris"), p("C'est mieux", "It's better")],
      },
      {
        title: "Beaucoup de, pas de",
        text: "After beaucoup (a lot) and after “il n'y a pas” (there isn't), use just de. Never du, de la or des. Say “beaucoup de restaurants” and “pas de métro”. Before a vowel, de becomes d': “beaucoup d'amis”, “pas d'internet”.",
        examples: [p("Il y a beaucoup de restaurants", "There are lots of restaurants"), p("Il n'y a pas de métro", "There's no subway (metro)")],
      },
    ],
    sounds: [
      { word: "À mon avis", tip: "Link the n of “mon” to “avis”, and don't say the final s: a mo-na-VEE." },
      { word: "Moins", tip: "Start with a w sound and end with a nasal “an”. Don't say the n or the s: MWAN." },
      { word: "Ville", tip: "The double l is a plain l, not a y sound: VEEL." },
    ],
    regional: [
      { en: "It's great!", spain: "C'est génial!", latam: "C'est le fun! (Québec)", note: "“C'est génial!” and “C'est super!” work everywhere." },
      {
        en: "It's not great",
        spain: "Ce n'est pas terrible",
        latam: "C'est pas fort (Québec)",
        note: "In everyday speech, people in France and Québec often drop the ne: “C'est pas terrible”.",
      },
      {
        en: "Lots of restaurants",
        spain: "Beaucoup de restaurants",
        latam: "Pas mal de restaurants (Québec)",
        note: "In Québec, “pas mal de” means “quite a lot of”. People in France say it too, but less often.",
      },
    ],
  },
  25: {
    intro: "Keeping a conversation going when you don't know a word: asking again, saying it another way, buying time and saying what you see.",
    notes: [
      {
        title: "C'est un truc pour…: describe the word",
        text: "When you don't know a word, don't stop: describe the thing. “Truc” is a friendly word for “thing”: “C'est un truc pour ouvrir les bouteilles”. “C'est comme…” (it's like) compares it to something you know, and “C'est une personne qui…” (it's a person who) describes a job or a person.",
        examples: [p("C'est un truc pour ouvrir les bouteilles", "It's a thing for opening bottles"), p("C'est comme une chaise", "It's like a chair"), p("C'est une personne qui travaille dans un hôpital", "It's a person who works in a hospital")],
      },
      {
        title: "En train de: happening right now",
        text: "French has one present tense, so “je travaille” can mean “I work” or “I'm working”. To show that something is happening right now, use “être en train de” plus the action: “Je suis en train de travailler” (I'm working right now). Use your form of être: je suis, il est, elle est, ils sont. Before a vowel, de becomes d': “en train d'apprendre”.",
        examples: [p("Je suis en train de travailler", "I'm working (right now)"), p("Les enfants sont en train de jouer", "The children are playing"), p("Je suis en train d'apprendre le français", "I'm learning French (right now)")],
      },
      {
        title: "Buying time",
        text: "French speakers fill pauses with small words, and you can too. “Alors…” (so…) and “Voyons…” (let's see…) give you a second to think. If you need longer, say “Un instant, s'il vous plaît”. To hear something again, say “Vous pouvez répéter?”, or to a friend “Tu peux répéter?”.",
        examples: [p("Alors... voyons...", "So... let's see..."), p("Un instant, s'il vous plaît", "One moment, please"), p("Vous pouvez répéter?", "Can you say that again?")],
      },
      {
        title: "Describing a photo",
        text: "Start with “Sur la photo, il y a…” (In the photo, there is…). Then say where things are: à gauche (on the left), à droite (on the right), au milieu (in the middle), au fond (in the background). “On voit” means “you can see”. To say how people look, use “avoir l'air” plus a describing word, and make the word match the people: “Ils ont l'air contents”, but for women or girls “Elles ont l'air contentes”.",
        examples: [p("À gauche, il y a un homme", "On the left, there's a man"), p("Au fond, on voit la mer", "In the background, you can see the sea"), p("Elles ont l'air contentes", "They look happy (women)")],
      },
    ],
    sounds: [
      { word: "En train de", tip: "Say it as one quick chunk: ahn-TRAN-duh. Don't close your mouth on the n; let the air go through your nose." },
      { word: "Il y a", tip: "It runs together like one word: eel-YA. You will hear it all the time when people describe things." },
      { word: "Comprends", tip: "The d and s are silent: kohm-PRAHN. In fast speech “je ne comprends pas” becomes zhuhn-kohm-PRAHN-pah." },
    ],
    regional: [
      {
        en: "I'm working (right now)",
        spain: "Je suis en train de travailler",
        latam: "Je suis en train de travailler (in casual Québec speech: Je suis après travailler)",
        note: "“En train de” works everywhere. “Être après” is very informal; you don't need to say it, only to understand it.",
      },
      {
        en: "One moment, please",
        spain: "Un instant, s'il vous plaît / Un moment, s'il vous plaît",
        latam: "Une minute, s'il vous plaît / Un instant, s'il vous plaît",
      },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
