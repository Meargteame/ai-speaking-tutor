import type { Guide, Phrase } from "@/lib/course/types";

/** The unit guides (grammar, sounds, Italy and Switzerland) and the "good to know" notes. Added unit by unit with the drafter. */

const p = (es: string, en: string): Phrase => ({ es, en });
export const guides: Record<number, Guide> = {
  1: {
    intro: "Greeting people, saying your name and where you are from, and asking how someone is.",
    notes: [
      {
        title: "Tu or Lei",
        text: "Italian has two ways to say “you”. Use tu with friends, family, children and other young travelers. Use Lei, the polite “you”, with waiters, shop and hotel staff, and strangers older than you. It is often written with a capital L. The question changes a little: “Come ti chiami?” becomes “Come si chiama?”, “Di dove sei?” becomes “Di dov'è?”, and “Come stai?” becomes “Come sta?”. If you are not sure, start with Lei. People will tell you if they prefer tu. “Ciao” is for tu. With Lei, say “Buongiorno” or “Buonasera”.",
        examples: [p("Come stai? E tu?", "How are you? And you? (to a friend)"), p("Come sta? E Lei?", "How are you? And you? (polite)"), p("Buongiorno, come si chiama?", "Good morning, what is your name? (polite)")],
      },
      {
        title: "Mi chiamo, sono di, abito a",
        text: "“Mi chiamo” means “my name is”. Word for word, it is “I call myself”. You can also just say “Sono” and your name. For your city, say “Sono di” (I'm from) or “Abito a” (I live in). You don't need “io” (I): the verb already shows who is speaking. So say “Sono di Londra”, not “Io sono di Londra”.",
        examples: [p("Mi chiamo Paolo", "My name is Paolo"), p("Sono di Londra", "I'm from London"), p("Abito a Roma", "I live in Rome")],
      },
      {
        title: "Double consonants change the word",
        text: "When a consonant is written twice, hold it a little longer, with a tiny pause before it. This can change the meaning. “Sono” (I am) has one n, but “sonno” means sleep. “Nono” means ninth, but “nonno” means grandfather. You can hear doubles in this unit too: arrivederci, buonanotte.",
        examples: [p("Sono / sonno", "I am / sleep"), p("Nono / nonno", "Ninth / grandfather"), p("Buonanotte", "Good night")],
      },
    ],
    sounds: [
      { word: "Ciao", tip: "ci before a vowel sounds like ch in “church”, and the i is silent: CHOW." },
      { word: "Chiamo", tip: "ch in Italian is always a hard k sound, never like “church”: KYAH-mo." },
      { word: "Buongiorno", tip: "gi before a vowel sounds like j in “jump”, and the i is silent: bwon-JOR-no." },
    ],
    regional: [
      { en: "Hello / Goodbye (to a friend)", spain: "Ciao", latam: "Ciao", note: "The same in Italy and Ticino. Ciao works for both hello and goodbye." },
      {
        en: "Good morning (polite)",
        spain: "Buongiorno",
        latam: "Buongiorno",
        note: "The same word in both. In Italy many people switch to “Buonasera” from early afternoon.",
      },
      {
        en: "A cell phone (mobile phone)",
        spain: "Il cellulare",
        latam: "Il natel",
        note: "Useful when you swap numbers with a new friend. In Ticino, “natel” is the everyday word.",
      },
    ],
  },
  2: {
    intro: "Ordering, asking the price and paying at an Italian bar.",
    notes: [
      {
        title: "Un, uno, una",
        text: "Every noun is masculine or feminine, and the word for “a” matches it. Masculine words take un: un caffè, un panino. They take uno when the word starts with s plus another consonant, or with z or y: uno spuntino, uno yogurt. Feminine words take una: una pizza. Before a vowel, una becomes un': un'acqua. Most words ending in -o are masculine and most ending in -a are feminine, but learn each word together with its un or una.",
        examples: [p("Un cornetto", "A croissant"), p("Uno spuntino", "A snack"), p("Una pizza", "A pizza"), p("Un'acqua", "A water")],
      },
      {
        title: "Il, lo, la",
        text: "The word for “the” follows the same pattern. Masculine words take il: il conto. Where you say uno, you say lo: lo scontrino. Feminine words take la: la carta. Before a vowel, both lo and la become l': l'acqua.",
        examples: [p("Il conto", "The check"), p("Lo scontrino", "The receipt"), p("La carta", "The card"), p("L'acqua", "The water")],
      },
      {
        title: "Vorrei and Lei",
        text: "“Vorrei” means “I would like”. It is the polite way to order, and it works everywhere. “Voglio” means “I want” and can sound too direct to a waiter. Staff at the bar speak to you with Lei, the polite “you”, and you use it back: “Ecco a Lei” means “Here you are”. To a friend, you'd say “Ecco a te”.",
        examples: [p("Vorrei un'acqua", "I would like a water"), p("Ecco a Lei", "Here you are (polite)"), p("Ecco a te", "Here you are (to a friend)")],
      },
    ],
    sounds: [
      { word: "Caffè", tip: "Hold the double f a moment longer, and stress the last sound, marked by the accent: kaf-FEH." },
      { word: "Cappuccino", tip: "Hold the double p, and say cc before i like the “ch” in “cheese”: kap-poo-CHEE-no." },
      { word: "Quant'è", tip: "Say it as one word, with qu like the “qu” in “quick”: kwan-TEH." },
    ],
    regional: [
      {
        en: "That's six euros / francs",
        spain: "Sono sei euro",
        latam: "Sono sei franchi",
        note: "Ticino is in Switzerland, so prices are in Swiss francs (franchi), not euros.",
      },
      {
        en: "A croissant",
        spain: "Un cornetto",
        latam: "Una brioche",
        note: "In Ticino, and in Milan and the north of Italy too, many people say brioche (bree-OSH).",
      },
      {
        en: "A small strong coffee",
        spain: "Un caffè",
        latam: "Un espresso",
        note: "In Italy, un caffè is a small espresso. In Ticino, un caffè is often a longer coffee, so ask for un espresso if you want the small strong one.",
      },
    ],
  },
  3: {
    intro: "Asking where places are, following simple directions and saying how you travel.",
    notes: [
      {
        title: "C'è and dov'è",
        text: "“C'è” means “there is” or “is there?”. Use it to ask if a place exists nearby: “C'è una farmacia?” (Is there a pharmacy?). “Dov'è” means “where is”. Use it when you know the place exists and want to find it: “Dov'è la stazione?” Both are short forms: c'è is “ci è”, and dov'è is “dove è”. The apostrophe shows where a letter dropped out.",
        examples: [p("C'è una farmacia?", "Is there a pharmacy?"), p("Dov'è il bagno?", "Where is the restroom?"), p("Dov'è la stazione?", "Where is the station?")],
      },
      {
        title: "Alla, al, allo",
        text: "To say “to the” after “Vado” (I'm going), Italian joins “a” (to) and the word for “the” into one word. For now, learn them as whole phrases. With a feminine place (la stazione) you say alla: “Vado alla stazione”. With most masculine places (il museo) you say al: “Vado al museo”. Before a vowel, al and allo become all': “Vado all'aeroporto” (I'm going to the airport). A few masculine words that start with z, or with s plus another consonant, take allo: “Vado allo zoo” (I'm going to the zoo).",
        examples: [p("Vado alla stazione", "I'm going to the station"), p("Vado al museo", "I'm going to the museum"), p("Vado allo zoo", "I'm going to the zoo")],
      },
      {
        title: "Lei directions: giri, vada",
        text: "A stranger giving you directions speaks to you with Lei, the polite “you”. So you will hear “Giri a destra” (Turn right) and “Vada sempre dritto” (Go straight ahead). These are the polite forms. A friend would say “Gira a destra” and “Vai sempre dritto”. You don't need to say these yet. Just listen for giri (turn) and vada (go), then for destra, sinistra or dritto.",
        examples: [p("Giri a sinistra", "Turn left (polite)"), p("Vada sempre dritto", "Go straight ahead (polite)"), p("Gira a sinistra", "Turn left (to a friend)")],
      },
    ],
    sounds: [
      { word: "Bagno", tip: "gn sounds like the “ny” in “canyon”: BAH-nyoh." },
      { word: "Stazione", tip: "z here sounds like ts, as in “cats”: stah-TSYOH-neh." },
      { word: "Dritto", tip: "Tap the r once, and hold the double t a little longer than a single t: DREET-toh." },
    ],
    regional: [
      {
        en: "The bus",
        spain: "L'autobus",
        latam: "Il bus (l'autopostale for the yellow post bus)",
        note: "In Ticino, yellow post buses go to many towns and villages. In Italy people also say “il bus”.",
      },
      { en: "The restroom", spain: "Il bagno", latam: "Il bagno or la toilette", note: "Both are understood everywhere. Signs often just say WC." },
      {
        en: "The train station",
        spain: "La stazione (trains run by Trenitalia)",
        latam: "La stazione (trains run by FFS)",
        note: "Same word. In Ticino, look for the FFS sign, the Swiss railways.",
      },
    ],
  },
  4: {
    intro: "Buying food by amount, asking what they have, understanding prices and finishing your order.",
    notes: [
      {
        title: "Un chilo di, un etto di",
        text: "To ask for an amount, say the amount, then di (of), then the food: un chilo di mele (a kilo of apples). Un chilo is a kilo. Mezzo chilo is half a kilo. Un etto is 100 grams. It is the usual way to buy cheese and ham in Italy. For more than one, etto becomes etti: due etti (200 grams), tre etti (300 grams). The food after di is often plural: mele, pomodori. Cheese and ham stay singular: formaggio, prosciutto.",
        examples: [p("Un chilo di mele", "A kilo of apples"), p("Mezzo chilo di pomodori", "Half a kilo of tomatoes"), p("Due etti di formaggio", "200 grams of cheese")],
      },
      {
        title: "Numbers and prices",
        text: "Euro never changes: un euro, dodici euro, venti euro. A cent is un centesimo, and more than one is centesimi. For a price like 2.50, say the euros, then e (and), then the cents: “Due euro e cinquanta”. You can drop the word centesimi. Some big numbers are two numbers joined together: settanta (seventy) + cinque (five) = settantacinque (seventy-five).",
        examples: [p("Dodici euro", "Twelve euros"), p("Due euro e cinquanta", "Two euros fifty"), p("Settantacinque centesimi", "Seventy-five cents")],
      },
      {
        title: "Avete and del pane",
        text: "At a market you talk to the stall, not to one person, so you say avete (do you have), the “you” for more than one person. The answer is abbiamo (we have). Del pane means “some bread”: use it when you don't give an amount.",
        examples: [p("Avete le fragole?", "Do you have strawberries?"), p("Sì, abbiamo le fragole", "Yes, we have strawberries"), p("Vorrei del pane", "I would like some bread")],
      },
    ],
    sounds: [
      { word: "Chilo", tip: "ch before i or e is a hard k sound: KEE-loh. The same goes for “pesche”: PES-keh." },
      { word: "Centesimi", tip: "c before e or i sounds like ch in “church”: chen-TEH-zee-mee. The same goes for “cinque”: CHEEN-kweh." },
      { word: "Etti", tip: "Hold a double consonant a little longer: ET-tee, not “eh-tee”. The same goes for “formaggio”: for-MAD-joh." },
    ],
    regional: [
      {
        en: "Twelve euros",
        spain: "Dodici euro",
        latam: "Dodici franchi",
        note: "In Ticino people pay in Swiss francs (franchi). Cents are centesimi in both places.",
      },
      {
        en: "Two fifty (written price)",
        spain: "€ 2,50",
        latam: "Fr. 2.50",
        note: "Italy writes prices with a comma, Switzerland with a dot. You say both the same way: “due e cinquanta”.",
      },
      {
        en: "100 grams",
        spain: "Un etto",
        latam: "Cento grammi (un etto is understood too)",
        note: "Un etto is very common in Italy. Cento grammi works everywhere.",
      },
    ],
  },
  5: {
    intro: "Saying the day and the time, and making plans with a friend.",
    notes: [
      {
        title: "The present tense for plans",
        text: "Italian often uses the present tense to talk about plans. “Domani lavoro” means “I work tomorrow”, but it is how you say “I'm working tomorrow”. The verb ending shows who does it, so you don't need “io” (I): lavoro is “I work”, posso is “I can”, sei is “you are” (to a friend). “Ci vediamo” means “we see each other”, and it is the friendly way to say “Let's meet” or, as a question, “Shall we meet?”.",
        examples: [p("Domani lavoro", "I'm working tomorrow"), p("Ci vediamo alle sette", "Let's meet at seven"), p("Domani non posso", "I can't tomorrow")],
      },
      {
        title: "Che ore sono?",
        text: "To ask the time, Italians say “Che ore sono?”, word for word “What hours are they?”. The answer uses “sono le” and a number, because the hours are plural: “Sono le tre”. One o'clock is only one hour, so it is “È l'una”. Add “e mezza” for half past. To say “at” a time, use “alle”: “alle sette”, and “all'una” for one o'clock. “A che ora?” asks “At what time?”.",
        examples: [p("Sono le tre", "It's three o'clock"), p("È l'una", "It's one o'clock"), p("Sono le otto e mezza", "It's half past eight"), p("Alle sette", "At seven")],
      },
      {
        title: "Days: no capital letter, no “on”",
        text: "Days are written with a small letter: lunedì, sabato, domenica. You don't need a word for “on”: “Sei libero sabato?” is “Are you free on Saturday?”. To say “see you” on a day, just put “a” in front: “A sabato!”, “A domani!”. “Libero” changes for a woman: “Sono libera”.",
        examples: [p("Sei libero sabato?", "Are you free Saturday? (to a woman: libera)"), p("A sabato!", "See you Saturday!"), p("A domani!", "See you tomorrow!")],
      },
    ],
    sounds: [
      { word: "Oggi", tip: "gg before i sounds like the j in “judge”, held a little longer: OJ-jee." },
      { word: "Lunedì", tip: "The accent on the last letter means the stress goes there: loo-neh-DEE. The same for martedì, mercoledì, giovedì and venerdì." },
      { word: "Alle sette", tip: "Double letters are held a bit longer. Pause slightly on the l and the t: AL-leh SET-teh." },
    ],
    regional: [
      {
        en: "A café",
        spain: "Il bar",
        latam: "Il bar",
        note: "In Italy and in Ticino a bar is mostly a café: people go for a coffee and a cornetto in the morning, not only for drinks at night.",
      },
      {
        en: "A cell phone (mobile phone)",
        spain: "Il cellulare",
        latam: "Il natel",
        note: "Handy when you make plans. In Ticino many people say natel, a Swiss word; everyone also understands cellulare.",
      },
      {
        en: "At seven in the evening",
        spain: "Alle sette",
        latam: "Alle sette",
        note: "With friends both say “alle sette”. On train timetables and in shops, both Italy and Ticino use the 24-hour clock: “alle diciannove” (at 19:00).",
      },
    ],
  },
  6: {
    intro: "Checking in, choosing a room and reporting a problem.",
    notes: [
      {
        title: "C'è and ci sono",
        text: "C'è means “there is”, for one thing. Ci sono means “there are”, for more than one. Put non in front to say there isn't or there aren't any: “Non c'è acqua calda”, “Non ci sono asciugamani”. With a question voice, the same words ask: “C'è la colazione?” (Is there breakfast?). C'è is short for ci è, so it always has the apostrophe.",
        examples: [p("C'è un problema", "There is a problem"), p("Non c'è acqua calda", "There is no hot water"), p("Non ci sono asciugamani", "There are no towels")],
      },
      {
        title: "Nel, sul, alla: preposition plus “the”",
        text: "Small words like a (to, at), di (of), in (in) and su (on) join with the word for “the” and become one word. a + il = al, a + la = alla, a + le = alle. di + il = del. in + il = nel. su + il = sul. You already know some: “Vado alla stazione”, “Ci vediamo al bar?”, “Alle sette”. Now: “Al primo piano” (on the first floor) and “la password del wifi” (the password of the wifi).",
        examples: [p("Al primo piano", "On the first floor (one floor up)"), p("La password del wifi", "The wifi password"), p("Vado alla stazione", "I'm going to the station"), p("Nel bagno", "In the bathroom")],
      },
      {
        title: "Lei at the hotel",
        text: "Hotel staff say Lei to you, and you say Lei to them. “Mi può aiutare?” (Can you help me?) is the Lei form. The staff may say “Come posso aiutarLa?” (How can I help you?). In Italy the first floor (primo piano) is one floor above the street. The street level is the piano terra.",
        examples: [p("Mi può aiutare?", "Can you help me?"), p("Scusi, la doccia non funziona", "Excuse me, the shower doesn't work")],
      },
    ],
    sounds: [
      { word: "Prenotazione", tip: "“zi” sounds like “ts”, and the stress is near the end: pray-no-ta-TSYOH-nay." },
      { word: "Doccia", tip: "Double c: hold it a moment before the “ch” sound: DOHT-cha." },
      { word: "Chiave", tip: "“ch” before i or e is a hard k sound: KYAH-vay." },
      { word: "Asciugamani", tip: "“sc” before i or e sounds like “sh”: ah-shoo-ga-MAH-nee." },
    ],
    regional: [
      {
        en: "A booking (reservation)",
        spain: "Una prenotazione",
        latam: "Una riservazione (also una prenotazione)",
        note: "In Ticino you often hear riservazione; prenotazione is understood everywhere.",
      },
      { en: "The money you pay with", spain: "Euro", latam: "Franchi (Swiss francs)", note: "In Ticino prices are in francs: “Sono cento franchi a notte”." },
      { en: "A mobile (cell) phone", spain: "Il cellulare", latam: "Il natel", note: "Useful if the hotel asks for your phone number." },
    ],
  },
  7: {
    intro: "Talking about your family, saying ages and introducing friends.",
    notes: [
      {
        title: "Mia madre, but la mia casa",
        text: "“My” is mio before a masculine word and mia before a feminine word. Most of the time, Italian also puts the word for “the” in front: la mia casa (my house), il mio amico (my friend), la mia amica (my friend, a woman). One family member is different: say mio padre, mia madre, mio fratello or mia sorella, with no “the”. This works for one family member only (padre, madre, fratello, sorella, marito, moglie…). For more than one person, use “the” again: i miei fratelli (my brothers). Famiglia is not a person, so it keeps “the”: la mia famiglia (my family). The same goes for “your” to a friend: tuo padre, tua madre, but il tuo amico.",
        examples: [p("Mia madre", "My mother"), p("Mio marito", "My husband"), p("La mia famiglia", "My family"), p("Questo è il mio amico Luca", "This is my friend Luca")],
      },
      {
        title: "Avere for age",
        text: "In Italian you don’t “be” an age, you “have” it. “Ho venticinque anni” means “I have twenty-five years”. Use ho (I have), hai (you have, to a friend) and ha (he or she has, or polite “you have”). Always say anni (years) at the end. Before anni, the tens usually lose their last vowel: vent'anni (twenty), trent'anni (thirty), not “trenta anni”. Other numbers stay the same: dieci anni, venticinque anni. To ask, say “Quanti anni hai?” to a friend and “Quanti anni ha?” to someone you call Lei.",
        examples: [p("Ho venticinque anni", "I'm twenty-five"), p("Lui ha dieci anni", "He is ten"), p("Mia sorella ha trent'anni", "My sister is thirty"), p("Quanti anni ha?", "How old are you? (polite)")],
      },
      {
        title: "Introducing people",
        text: "To introduce a friend, say “Ti presento…” (literally “I introduce to you…”). It is the tu form, for friends. You can also say “Questo è…” for a man and “Questa è…” for a woman. The other person usually answers “Piacere!”",
        examples: [p("Ti presento Anna", "This is Anna"), p("Questa è la mia amica Sara", "This is my friend Sara"), p("Ti presento mio fratello", "This is my brother")],
      },
    ],
    sounds: [
      { word: "Famiglia", tip: "gli sounds like the “lli” in “million”. The g is silent: fa-MEE-lya. Figli is FEE-lyee." },
      { word: "Venticinque", tip: "ci sounds like “chee” and qu like “kw”: ven-tee-CHEEN-kweh." },
      { word: "Sorelle", tip: "Tap the r once and hold the double l a little longer: so-REL-leh. Same in fratello: fra-TEL-loh. The h in ho is silent: just “oh”." },
    ],
    regional: [
      {
        en: "My mother",
        spain: "Mia madre",
        latam: "Mia madre",
        note: "Same in both. In everyday talk many people say mamma and papà. These pet words often keep “the”: la mia mamma, il mio papà.",
      },
      { en: "My husband / my wife", spain: "Mio marito / mia moglie", latam: "Mio marito / mia moglie", note: "Family words are the same in Italy and in Ticino." },
      {
        en: "Cell phone (to swap numbers with a new friend)",
        spain: "Il cellulare",
        latam: "Il natel",
        note: "Natel is a Swiss word. In Italy people say il cellulare or il telefonino.",
      },
    ],
  },
  8: {
    intro: "Saying what you do, where you work or study, when you start and finish, and swapping phone numbers and emails.",
    notes: [
      {
        title: "Faccio l'insegnante: saying your job",
        text: "To say your job, use “Faccio” (I do) plus il, la, lo or l' and the job: “Faccio il medico” (I'm a doctor). Use l' before a vowel: “Faccio l'insegnante” (I'm a teacher). Many jobs change their ending for a woman: “Faccio il cameriere” (a man) and “Faccio la cameriera” (a woman). With “Sono” there is no little word before the job: “Sono studente” (a man) or “Sono studentessa” (a woman).",
        examples: [p("Faccio l'insegnante", "I'm a teacher"), p("Faccio la cameriera", "I'm a waiter (a woman says this)"), p("Sono studente", "I'm a student (a man says this)")],
      },
      {
        title: "-are verbs: lavoro, lavori, lavora",
        text: "Many verbs end in -are, like lavorare (to work) and studiare (to study). Drop -are and add an ending that shows who does it: -o for “I”, -i for “you” (a friend), -a for “you” (polite, Lei) and for “he” or “she”. So: lavoro, lavori, lavora. Cominciare (to start) works the same way: comincio, cominci, comincia. Studiare already has an i, so “you” is just studi, with one i.",
        examples: [p("Lavoro in un ufficio", "I work in an office"), p("Dove lavori?", "Where do you work? (to a friend)"), p("Mia sorella lavora in un ospedale", "My sister works in a hospital")],
      },
      {
        title: "Lei and tu: fa or fai, Suo or tuo",
        text: "With a new work contact or a stranger, use Lei, the polite “you”: “Che lavoro fa?”, “Dove lavora?”, “Qual è il Suo numero?”. With a friend, use tu: “Che lavoro fai?”, “Dove lavori?”, “Qual è il tuo numero?”. Suo and Sua are often written with a capital S when they mean the polite “your”.",
        examples: [p("Qual è il Suo numero?", "What's your number? (polite)"), p("Qual è il tuo numero?", "What's your number? (to a friend)"), p("Che lavoro fai?", "What do you do? (to a friend)")],
      },
    ],
    sounds: [
      { word: "Insegnante", tip: "gn sounds like the “ny” in “canyon”: een-sen-YAN-teh." },
      { word: "Ufficio", tip: "Hold the double f a moment longer, and “ci” before o sounds like “ch”, with a silent i: oof-FEE-cho." },
      { word: "Chiocciola", tip: "ch before i is a hard k, and cci is a long “ch”: KYOT-cho-lah." },
    ],
    regional: [
      {
        en: "Mobile phone (cell phone)",
        spain: "Il cellulare",
        latam: "Il natel",
        note: "In Ticino people often say “natel” for a mobile phone, a Swiss word. “Il mio numero” works everywhere.",
      },
      { en: "Pay (what you earn at work)", spain: "Lo stipendio", latam: "Il salario", note: "Both are understood in both places." },
      { en: "At (the @ sign)", spain: "Chiocciola", latam: "Chiocciola", note: "The same word in both places. It also means “snail”." },
    ],
  },
  9: {
    intro: "Saying what people look like, what they are like, and how they feel.",
    notes: [
      {
        title: "È, ha and sta",
        text: "Use è (is, from essere) for looks, character and many feelings: “È alto”, “È gentile”, “È contenta”. Use ha (has, from avere) for hair and eyes: “Ha i capelli lunghi”. Italian also says “I have hunger” for “I'm hungry”: “Ho fame”. For your health, use sto and sta: “Non sto bene”, “Come sta?”. And for glasses, say porta (wears): “Porta gli occhiali”.",
        examples: [p("È alto", "He is tall"), p("Ha gli occhi azzurri", "She has blue eyes"), p("Ho fame", "I'm hungry"), p("Non sto bene", "I'm not well")],
      },
      {
        title: "Endings -o, -a, -e",
        text: "Describing words change to match the person. Words ending in -o are for a man: alto, simpatico, stanco. For a woman, change -o to -a: alta, simpatica, stanca. Words ending in -e stay the same for both: gentile, divertente. So a woman says “Sono stanca”, and a man says “Sono stanco”. For more than one thing, -o becomes -i: “i capelli lunghi”, “gli occhi azzurri”.",
        examples: [p("È simpatico", "He is nice"), p("È simpatica", "She is nice"), p("È gentile", "He is kind / She is kind"), p("Ha i capelli corti", "He has short hair")],
      },
      {
        title: "Com'è? or Come sta?",
        text: "These two questions sound alike but ask different things. “Com'è?” (come + è) asks what someone is like: their looks or character. “Come sta?” asks how someone is today: their health or mood. Because “è” can mean he or she, “Com'è?” works for a man or a woman.",
        examples: [p("Com'è tuo fratello?", "What is your brother like?"), p("È alto e simpatico", "He is tall and nice"), p("Come sta tua sorella?", "How is your sister?"), p("Sta bene, grazie", "She is well, thanks")],
      },
    ],
    sounds: [
      { word: "Occhiali", tip: "Hold the double c a little longer, and “chi” is a k sound: ok-KYAH-lee. “Gli” before it sounds like the “lli” in “million”." },
      { word: "Simpatico", tip: "The stress is on the second part, not the third: seem-PAH-tee-ko." },
      { word: "Capelli", tip: "Hold the double l: ka-PEL-lee. With one l, “capeli” sounds wrong to Italian ears." },
    ],
    regional: [
      { en: "He is nice", spain: "È simpatico", latam: "È simpatico", note: "Describing words are the same in Italy and in Ticino." },
      { en: "He is ill (sick)", spain: "È malato (also: ammalato)", latam: "È malato (also: ammalato)", note: "You hear both words in both places." },
      {
        en: "Mobile phone (cell phone)",
        spain: "Il cellulare",
        latam: "Il natel",
        note: "Useful when you need to call a friend you can't find. In Ticino people often say “natel”.",
      },
    ],
  },
  10: {
    intro: "Describing your home, saying where things are, and asking about a place to rent.",
    notes: [
      {
        title: "Sul, nel, al: little words that join",
        text: "Italian joins some small words with “il” (the). Su (on) + il = sul. In (in) + il = nel. A (to, at) + il = al, and a + la = alla. So you say “sul tavolo” (on the table) and “nel soggiorno” (in the living room). “Vicino” means “near”. Alone it is “È vicino” (It's near), but before a place it needs a: “vicino alla cucina” (near the kitchen). “Accanto” (next to) works the same way: “accanto al soggiorno”. With un or una, nothing joins: “Abito in un appartamento”. For cities, use a: “Abito a Roma”.",
        examples: [p("Le chiavi sono sul tavolo", "The keys are on the table"), p("Il telefono è nel soggiorno", "The phone is in the living room"), p("Vicino alla cucina", "Near the kitchen"), p("Accanto al soggiorno", "Next to the living room")],
      },
      {
        title: "C'è or è?",
        text: "“C'è” means “there is”. Use it to say that something exists, or to ask if it is there: “C'è un balcone” (There is a balcony), “C'è l'ascensore?” (Is there an elevator?). “È” means “it is” or “is”. Use it to describe something or to say where it is: “È luminoso” (It's bright), “La cucina è a destra” (The kitchen is on the right). For more than one thing, “c'è” becomes “ci sono” and “è” becomes “sono”: “Le chiavi sono sul tavolo”.",
        examples: [p("C'è un balcone", "There is a balcony"), p("C'è l'ascensore?", "Is there an elevator?"), p("È molto tranquillo", "It's very quiet"), p("La cucina è a destra", "The kitchen is on the right")],
      },
      {
        title: "Tranquillo or tranquilla?",
        text: "A describing word matches the thing it describes. Appartamento is masculine, so you say “È tranquillo”, “È luminoso”, “È piccolo”. Casa is feminine, so you say “È tranquilla”, “È luminosa”, “È piccola”. “Grande” ends in -e, so it stays the same for both.",
        examples: [p("Abito in un appartamento. È piccolo.", "I live in an apartment. It's small."), p("Abito in una casa. È luminosa.", "I live in a house. It's bright."), p("È grande", "It's big")],
      },
    ],
    sounds: [
      { word: "Chiavi", tip: "ch before i is a hard k sound, never like “cheese”: KYAH-vee." },
      { word: "Soggiorno", tip: "gi sounds like the j in “jam”, and the i is silent. Hold the double g a little: sohj-JOR-noh." },
      { word: "Affitto", tip: "Double letters take a little longer. Hold the f and the t: ahf-FEET-toh. Without the long t, it sounds wrong to Italian ears." },
    ],
    regional: [
      { en: "The rent", spain: "L'affitto", latam: "La pigione", note: "In Ticino people also understand “l'affitto”, but ads often say “pigione”." },
      {
        en: "A three-room apartment",
        spain: "Un trilocale",
        latam: "Un appartamento di 3 locali",
        note: "In Ticino the kitchen often counts as half a room, so you will see “3,5 locali” (three and a half rooms).",
      },
      {
        en: "The monthly rent (example)",
        spain: "Seicento euro al mese",
        latam: "Mille franchi al mese",
        note: "Italy pays in euros, Switzerland in Swiss francs. “Quanto costa al mese?” works in both.",
      },
      { en: "A parking space", spain: "Un posto auto", latam: "Un posteggio" },
    ],
  },
  11: {
    intro: "Talking about your day: what you do in the morning and evening, how often, in what order, and what you did yesterday.",
    notes: [
      {
        title: "Mi alzo: verbs with “mi”",
        text: "Some verbs come with a little word that means “myself”. You already know one: “Mi chiamo Paolo” is really “I call myself Paolo”. Daily routine has many of these: “Mi alzo” (I get up), “Mi sveglio” (I wake up), “Mi vesto” (I get dressed). Put “mi” before the verb when you talk about yourself. To a friend, it changes to “ti”: “A che ora ti alzi?” (What time do you get up?).",
        examples: [p("Mi alzo alle sette", "I get up at seven"), p("Mi vesto", "I get dressed"), p("A che ora ti alzi?", "What time do you get up?")],
      },
      {
        title: "First past: ho + a past word",
        text: "To say what you did, use “ho” (I have) plus a past word. For many verbs, the past word ends in -ato: lavoro (I work) becomes “ho lavorato” (I worked), guardo (I watch) becomes “ho guardato” (I watched). Some past words are irregular: “fatto” (done, made). Not every verb uses ho: verbs like andare (to go) and tornare (to come back) use sono, for example “sono andato” (a woman says “sono andata”). You will learn these later. To a friend, “ho” changes to “hai”: “Che cosa hai fatto ieri?” (What did you do yesterday?).",
        examples: [p("Ieri ho lavorato", "Yesterday I worked"), p("Ho guardato un film", "I watched a movie"), p("Che cosa hai fatto ieri?", "What did you do yesterday?")],
      },
      {
        title: "How often, and in what order",
        text: "To say how often, add “tutti i giorni” (every day), “spesso” (often) or “a volte” (sometimes). They can go at the start or the end of the sentence. To put things in order, use “prima” (first), “poi” (then) and “dopo” (after).",
        examples: [p("Tutti i giorni guardo la TV", "Every day I watch TV"), p("A volte vado a letto alle undici", "Sometimes I go to bed at eleven"), p("Prima faccio colazione, poi esco", "First I have breakfast, then I leave")],
      },
    ],
    sounds: [
      { word: "Mi sveglio", tip: "The s before v sounds like z, and gli sounds like the lli in “million”: mee ZVEH-lyoh." },
      { word: "Colazione", tip: "The z sounds like “ts”, and the stress falls on the zio part: koh-lah-TSYOH-neh." },
      { word: "Ho", tip: "The h is always silent in Italian, so “ho” is just “oh”, and “ho lavorato” is oh-lah-voh-RAH-toh." },
    ],
    regional: [
      {
        en: "A cell phone (mobile)",
        spain: "Il cellulare",
        latam: "Il natel",
        note: "In Ticino many people use natel, a Swiss word. Everyone understands cellulare.",
      },
      {
        en: "I have lunch at…",
        spain: "Pranzo all'una",
        latam: "Pranzo a mezzogiorno (at noon)",
        note: "In Ticino, like the rest of Switzerland, lunch is often a little earlier.",
      },
      {
        en: "I have dinner at…",
        spain: "Ceno alle otto",
        latam: "Ceno alle sette",
        note: "Italians often eat dinner late, at eight or later; in Ticino dinner is usually earlier.",
      },
    ],
  },
  12: {
    intro: "Saying what you like, agreeing with a friend, and inviting someone out.",
    notes: [
      {
        title: "Mi piace or mi piacciono",
        text: "Italian doesn't say “I like dogs”. It says “dogs please me”. So the verb matches the thing you like, not you. For one thing, or for an activity, say “mi piace”. For more than one thing, say “mi piacciono”. To say you don't like something, put non at the start: “Non mi piace”.",
        examples: [p("Mi piace il cinema", "I like movies"), p("Mi piacciono i cani", "I like dogs"), p("Non mi piace il calcio", "I don't like soccer")],
      },
      {
        title: "Anche a me, neanche a me",
        text: "With piace, you answer with “a me” (to me), not with “io”. If a friend likes something and you do too, say “Anche a me” (Me too). If a friend doesn't like something and you don't either, say “Neanche a me” (Me neither). If you feel the other way, say “A me no” (I don't) or “A me sì” (I do).",
        examples: [p("Mi piace la musica. Anche a me!", "I like music. Me too!"), p("Non mi piace il calcio. Neanche a me!", "I don't like soccer. Me neither!"), p("Mi piacciono i gatti. A me no.", "I like cats. I don't.")],
      },
      {
        title: "Asking a friend: ti piace? e a te?",
        text: "To ask a friend, change mi to ti: “Ti piace il cinema?” (Do you like movies?). After a sentence with piace, “And you?” is “E a te?”, not “E tu?”. Friends say tu to each other, so you invite a friend with “Vuoi venire?” (Do you want to come?).",
        examples: [p("Ti piace il cinema?", "Do you like movies?"), p("Mi piace il calcio. E a te?", "I like soccer. And you?"), p("Andiamo al cinema? Vuoi venire?", "Shall we go to the movies? Do you want to come?")],
      },
    ],
    sounds: [
      { word: "Piacciono", tip: "Stress the start, and hold the double cc as a long “ch” sound: PYAHT-cho-no. In “piace” the ce is “cheh”: PYAH-cheh." },
      { word: "Neanche", tip: "ch before e is a hard k, never like “church”: neh-AHN-keh. The same goes for “anche”: AHN-keh." },
      { word: "Gioco", tip: "gi before o is a soft j sound, like “joke”, and the i is silent: JOH-koh." },
    ],
    regional: [
      {
        en: "A popular sport",
        spain: "Il calcio",
        latam: "L'hockey, and il calcio too",
        note: "Ice hockey is very popular in Ticino. You may hear “Gioco a hockey” as often as “Gioco a calcio”.",
      },
      {
        en: "A place to meet friends",
        spain: "Il bar",
        latam: "Il bar, or il grotto",
        note: "A grotto is a simple country restaurant in Ticino, often outdoors under the trees. People love going there on the weekend.",
      },
      { en: "Me neither", spain: "Neanche a me", latam: "Neanche a me", note: "The same in both places. “Nemmeno a me” and “Neppure a me” mean the same thing too." },
    ],
  },
  13: {
    intro: "Talking about the weather, the seasons and months, dates and birthdays, and the weather in the past.",
    notes: [
      {
        title: "Fa caldo, piove, c'è il sole",
        text: "Italian has no word for “it” in weather phrases. For most weather, use fa and a describing word: fa caldo (it's hot), fa freddo (it's cold), fa bello (the weather is nice). Rain is one word: piove means “it's raining” or “it rains”. For sun, say c'è il sole, which means “there is the sun”. To ask about the weather, say “Che tempo fa?”",
        examples: [p("Che tempo fa?", "What's the weather like?"), p("Fa freddo", "It's cold"), p("Piove", "It's raining"), p("C'è il sole", "It's sunny")],
      },
      {
        title: "Dates: il dodici marzo",
        text: "For a date, say il, then the number, then the month: il dodici marzo (March twelfth). Use normal numbers, not “twelfth”. The only exception is the first day of the month: il primo (the first). Months and seasons start with a small letter. Use a with months (a marzo); before a vowel, a becomes ad (ad aprile, ad agosto, ad ottobre) and in with seasons (in estate). Quand'è is short for quando è (when is). The months are: gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre.",
        examples: [p("È il dodici marzo", "It's March twelfth"), p("Oggi è il primo maggio", "Today is May first"), p("Quand'è il tuo compleanno?", "When is your birthday?"), p("In inverno", "In winter")],
      },
      {
        title: "Ha fatto bello",
        text: "To talk about past weather, fa becomes ha fatto: fa bello (the weather is nice), ha fatto bello (the weather was nice). Piove becomes ha piovuto (it rained). To say a day or a trip “was” lovely, use è stato: è stato bellissimo. Bellissimo means “very nice” or “lovely”: -issimo makes a word stronger.",
        examples: [p("Ha fatto bello", "The weather was nice"), p("Ieri ha fatto freddo", "Yesterday it was cold"), p("Ha piovuto", "It rained"), p("È stato bellissimo", "It was lovely")],
      },
    ],
    sounds: [
      { word: "Che", tip: "Ch before e or i is a hard k sound, so “che” sounds like “kay”: kay TEM-po FA." },
      { word: "Marzo", tip: "The z sounds like “ts”: MAR-tso. And in “dodici”, ci sounds like “chee”: DOH-dee-chee." },
      { word: "Bellissimo", tip: "Hold double letters a little longer than single ones: bel-LEES-see-mo." },
    ],
    regional: [
      {
        en: "Happy birthday!",
        spain: "Buon compleanno! / Tanti auguri!",
        latam: "Buon compleanno! / Tanti auguri!",
        note: "Same everywhere. “Tanti auguri!” (best wishes) is also very common, and it's the Italian birthday song.",
      },
      {
        en: "National Day",
        spain: "Il due giugno (Festa della Repubblica)",
        latam: "Il primo agosto (Festa nazionale svizzera)",
        note: "Italy's national holiday is June second; Switzerland's, Ticino included, is August first.",
      },
      {
        en: "A written date",
        spain: "12/03/2025",
        latam: "12.03.2025",
        note: "Both put the day first, then the month. In Switzerland people usually write dots instead of slashes.",
      },
    ],
  },
  14: {
    intro: "Asking for clothes, colors and sizes, trying things on and choosing.",
    notes: [
      {
        title: "Lo, la, li, le: “it” and “them”",
        text: "To say “it” or “them” about a thing, Italian uses a small word that matches the thing. Use lo for a masculine thing (il vestito), la for a feminine thing (la gonna), li for masculine things (i pantaloni), and le for feminine things (le scarpe). It goes before the verb: “Lo prendo” (I'll take it). With a verb in its basic form, like provare, it joins the end and the last e drops: “Posso provarlo?”",
        examples: [p("Lo prendo", "I'll take it (il vestito)"), p("La prendo", "I'll take it (la gonna)"), p("Li prendo", "I'll take them (i pantaloni)"), p("Posso provarla?", "Can I try it on? (la camicia)")],
      },
      {
        title: "Ce l'ha? Do you have it?",
        text: "“Ce l'ha?” means “Do you have it?” and uses Lei, so it's right for shop staff. Before ha, lo and la become l': “Ce l'ha in blu?” For more than one thing, say li or le in full: “Ce li ha in nero?” (the pants), “Ce le ha in nero?” (the shoes).",
        examples: [p("Ce l'ha in blu?", "Do you have it in blue?"), p("Ce li ha in nero?", "Do you have them in black?"), p("Ce le ha in nero?", "Do you have them in black? (le scarpe)")],
      },
      {
        title: "Questo and quello",
        text: "Questo means “this one”, for something near you. Quello means “that one”, for something over there. They end in -a for a feminine thing: questa camicia, quella gonna. You don't need the noun if it's clear: “Preferisco questa” (I prefer this one).",
        examples: [p("Preferisco questo", "I prefer this one"), p("Preferisco quella", "I prefer that one (la gonna)"), p("Questa camicia", "This shirt")],
      },
    ],
    sounds: [
      { word: "Camicia", tip: "ci sounds like the ch in “chair”, and the i is almost silent: ka-MEE-cha." },
      { word: "Maglietta", tip: "gli sounds like the lli in “million”, and hold the double t a little longer: mahl-YET-ta." },
      { word: "Quello", tip: "qu is “kw”, and hold the double l a moment: KWEL-lo. “Questo” is KWEH-sto." },
    ],
    regional: [
      {
        en: "That's forty (euros / francs)",
        spain: "Sono quaranta euro",
        latam: "Sono quaranta franchi",
        note: "Ticino is in Switzerland, so prices are in Swiss francs.",
      },
      { en: "On special offer", spain: "In offerta", latam: "In azione", note: "In Ticino you see “azione” on shop signs for a special price." },
      { en: "The fitting room", spain: "Il camerino", latam: "Il camerino", note: "Same word in both, and sizes like “la quarantadue” work the same." },
    ],
  },
  15: {
    intro: "Booking a table, ordering a meal and asking for what you need.",
    notes: [
      {
        title: "Vorrei and mi porta…?",
        text: "Vorrei means “I would like”. It is the polite way to ask for things. You can put a thing after it (Vorrei il pesce) or an action (Vorrei prenotare un tavolo). Voglio means “I want”, and it can sound rude to a waiter. To ask a waiter to bring you something, say “Mi porta…?”. Word for word it means “Do you bring me…?”. It is the Lei form, so it is polite. Let your voice rise at the end, like a question.",
        examples: [p("Vorrei prenotare un tavolo", "I would like to book a table"), p("Vorrei il pesce", "I would like the fish"), p("Mi porta del pane?", "Could you bring me some bread?"), p("Mi porta il conto?", "Could you bring me the bill?")],
      },
      {
        title: "Ne: some of it",
        text: "Ne means “of it” or “some of it”. It stands for a thing you just talked about, so you don't say the word again. It goes before the verb. So if the bread is good and you want more, say “Ne vorrei ancora un po'” (I would like a bit more of it). To say “some”, use del before a masculine word: del pane (some bread).",
        examples: [p("Mi porta del pane?", "Could you bring me some bread?"), p("Ne vorrei ancora un po'", "I would like a bit more of it")],
      },
      {
        title: "Buonissimo: very, very good",
        text: "Take off the last letter of a describing word and add -issimo, and it means “very”. Buono (good) becomes buonissimo (very good, delicious). The ending matches the food: il pesce è buonissimo, but la pasta è buonissima.",
        examples: [p("È buonissimo!", "It's delicious! (for il pesce)"), p("È buonissima!", "It's delicious! (for la pasta)")],
      },
    ],
    sounds: [
      { word: "Vorrei", tip: "The double r is rolled and a little longer: vor-RAY." },
      { word: "Consiglia", tip: "gli sounds like the “lli” in “million”: kon-SEE-lya." },
      { word: "Bottiglia d'acqua", tip: "Hold the double sounds a little longer: bot-TEE-lya DAHK-kwa." },
    ],
    regional: [
      {
        en: "To book a table",
        spain: "Prenotare un tavolo",
        latam: "Prenotare un tavolo (also riservare un tavolo)",
        note: "In Ticino you also hear riservare, close to the French word. Prenotare works everywhere.",
      },
      {
        en: "A small country restaurant",
        spain: "Una trattoria",
        latam: "Un grotto",
        note: "A grotto is a simple Ticino restaurant, often in the woods, with local food and wine.",
      },
      {
        en: "Paying the bill",
        spain: "In euro, often with “il coperto” (a small cover charge)",
        latam: "In franchi (Swiss francs), usually with no cover charge",
        note: "“Il conto, per favore” works in both places.",
      },
    ],
  },
  16: {
    intro: "Saying what hurts, how you feel and since when, and getting help at the doctor's or the pharmacy.",
    notes: [
      {
        title: "Mi fa male or ho mal di?",
        text: "There are two ways to say something hurts. “Mi fa male” means “it hurts me”. Use it with the body part and its little word: “Mi fa male la pancia” (my stomach hurts). Point and say “Mi fa male qui” (it hurts here). “Ho mal di” means “I have an ache in”. Use it with no little word: “Ho mal di testa” (I have a headache). Both are fine, and often they mean the same thing: “Ho mal di testa” and “Mi fa male la testa”. For more than one thing, say “Mi fanno male i denti” (my teeth hurt). Say male with two syllables, MA-leh, and drop the final e in mal di.",
        examples: [p("Mi fa male la schiena", "My back hurts"), p("Ho mal di gola", "I have a sore throat"), p("Mi fa male la testa", "My head hurts")],
      },
      {
        title: "Da: since and for",
        text: "The doctor will ask “Da quando?” (Since when?). Answer with da. Da with a moment in time means “since”: “Da ieri” (since yesterday). Da with an amount of time means “for”: “Da tre giorni” (for three days). Italian keeps the verb in the present, where English says “I have had”. So “Ho la febbre da ieri” is “I've had a fever since yesterday”.",
        examples: [p("Da ieri", "Since yesterday"), p("Da tre giorni", "For three days"), p("Ho la tosse da ieri", "I've had a cough since yesterday")],
      },
      {
        title: "Polite instructions: Prenda questo",
        text: "Doctors and pharmacists speak to you with Lei, the polite “you”. Their instructions have a special form. You already know one: “Giri a destra” (turn right). For now, learn them as whole phrases: “Prenda questo” (take this), “Si sieda, prego” (sit down, please). A friend would say “Prendi questo” instead.",
        examples: [p("Prenda questo", "Take this (polite)"), p("Si sieda, prego", "Sit down, please (polite)"), p("Prendi questo", "Take this (to a friend)")],
      },
    ],
    sounds: [
      { word: "Schiena", tip: "sch is a hard k sound, never “sh”: SKYEH-na." },
      { word: "Pancia", tip: "ci before a vowel is a ch as in “church”, and the i is silent: PAN-cha." },
      { word: "Febbre", tip: "Hold the double b a little longer, and say the final e clearly: FEB-breh." },
    ],
    regional: [
      { en: "Emergency number (ambulance)", spain: "Il 112 (or 118)", latam: "Il 144", note: "In Ticino, 112 also works and connects you to help." },
      {
        en: "Health insurance",
        spain: "Il Servizio Sanitario Nazionale",
        latam: "La cassa malati",
        note: "In Italy, the public health service is for everyone. In Switzerland, everyone has their own health insurance, called “la cassa malati” in Ticino.",
      },
      {
        en: "The pharmacy open at night or on Sunday",
        spain: "La farmacia di turno",
        latam: "La farmacia di turno",
        note: "Same word in both places. Look for the list on the door of any pharmacy.",
      },
    ],
  },
  17: {
    intro: "Saying what you have done, what you haven't done yet, and sharing your news.",
    notes: [
      {
        title: "Ho + a past word",
        text: "To talk about something done, use “ho” (I have) and a past word: “Ho mangiato” (I ate, or I have eaten). To a friend, say “hai”: “Che cosa hai fatto?” (What did you do?). Many past words follow a pattern: -are verbs end in -ato (mangiare → mangiato), -ere verbs often end in -uto (bere → bevuto), and -ire verbs end in -ito (finire → finito). Some common ones are different, so learn them as they come: fatto (done), preso (taken), visto (seen). One Italian form covers both English forms: “Ho visto il mare” can be “I saw the sea” or “I've seen the sea”.",
        examples: [p("Ho mangiato un panino", "I ate a sandwich"), p("Ho bevuto un caffè", "I drank a coffee"), p("Ho finito l'università", "I finished university"), p("Ho preso la metro", "I took the metro")],
      },
      {
        title: "Già, non ancora, mai",
        text: "These three words go between “ho” and the past word. “Già” means already: “Ho già mangiato”. “Non… ancora” means not yet: put “non” before “ho” and “ancora” after it: “Non ho ancora finito”. “Mai” means ever in a question (“Hai mai visto Venezia?”) and never with “non” (“Non ho mai visto Roma”). For a quick answer, just say “Non ancora” (Not yet) or “Sì, una volta” (Yes, once).",
        examples: [p("Ho già pagato", "I've already paid"), p("Non ho ancora finito", "I haven't finished yet"), p("Hai mai visto Venezia?", "Have you ever seen Venice?"), p("Non ho mai visto Roma", "I've never seen Rome")],
      },
      {
        title: "Non l'ho mai fatto",
        text: "In “Non l'ho mai fatto” (I've never done it), the little “l'” means “it”. It goes right before “ho”, and the two words join with an apostrophe: l'ho. If “it” is a feminine thing, the past word ends in -a: “Venezia? Non l'ho mai vista.” To a waiter or a stranger, use the polite “ha” instead of “hai”: “Ha già pagato?” (Have you already paid?).",
        examples: [p("Non l'ho mai fatto", "I've never done it"), p("Hai già mangiato?", "Have you already eaten? (to a friend)"), p("Ha già pagato?", "Have you already paid? (polite)")],
      },
    ],
    sounds: [
      { word: "Ho", tip: "The h is always silent, so “ho” sounds just like “o”: o man-JAH-toe." },
      { word: "Già", tip: "The i is silent and only softens the g: one quick syllable, “jah”, with the stress on the a." },
      { word: "Che c'è", tip: "“Che” is a hard k sound, “kay”, but “c'è” is a ch sound, “cheh”: kay CHEH dee NWO-vo." },
    ],
    regional: [
      {
        en: "I took the bus",
        spain: "Ho preso l'autobus",
        latam: "Ho preso il bus",
        note: "In Ticino people often say “il bus”. Lugano has no metro (subway), so you'll hear about the bus or the train more often.",
      },
      { en: "A cell phone (mobile phone)", spain: "Il cellulare", latam: "Il natel", note: "“Natel” is a Swiss word; Italians in Italy may not know it." },
      { en: "Congratulations!", spain: "Congratulazioni! / Complimenti!", latam: "Congratulazioni! / Auguri!", note: "“Congratulazioni!” works everywhere." },
    ],
  },
  18: {
    intro: "Talking about your plans and saying what you would like to do one day.",
    notes: [
      {
        title: "The future: andrò, farò",
        text: "To talk about plans, Italian changes the end of the verb. For “I”, the ending is -ò, always with an accent and stressed: andrò (I'll go), farò (I'll do), studierò (I'll study), resterò (I'll stay), tornerò (I'll come back). For “you” (a friend), the ending is -ai: farai, andrai. Some everyday verbs have a short form, so learn them as they are: andare → andrò, fare → farò, vedere → vedrò. For -are verbs, the a becomes e: studiare → studierò, restare → resterò, tornare → tornerò. For -ere and -ire verbs, drop the final e: prendere → prenderò, partire → partirò. No extra word like “will” is needed.",
        examples: [p("Andrò al mare", "I'll go to the beach"), p("Farò un viaggio", "I'll take a trip"), p("Che cosa farai?", "What will you do?"), p("Dove andrai?", "Where will you go?")],
      },
      {
        title: "Mi piacerebbe for wishes",
        text: "You know “Mi piace” (I like). “Mi piacerebbe” means “I would like”, for wishes and dreams. Put a verb after it in its basic -re form: andare (to go), vedere (to see), imparare (to learn). “Vorrei” works the same way and means the same: “Vorrei andare in Sicilia”. To ask a friend, change mi to ti: “Ti piacerebbe venire?”",
        examples: [p("Mi piacerebbe andare in Sicilia", "I'd like to go to Sicily"), p("Vorrei imparare a nuotare", "I would like to learn to swim"), p("Ti piacerebbe venire?", "Would you like to come?"), p("Mi piacerebbe molto", "I'd really like that")],
      },
      {
        title: "Fixed plans: Parto lunedì",
        text: "For a plan that is already fixed, Italians often use the normal present, just like English “I'm leaving on Monday”: “Parto lunedì”. “Partirò lunedì” is also right. To say “in two days”, use tra (or fra, same meaning): “Tra due giorni”. Words for “next” usually come after the noun: la settimana prossima, il mese prossimo, l'anno prossimo (la prossima settimana is also right).",
        examples: [p("Parto lunedì", "I'm leaving on Monday"), p("Tra due giorni", "In two days"), p("L'anno prossimo andrò in Italia", "Next year I'll go to Italy")],
      },
    ],
    sounds: [
      { word: "Andrò", tip: "The accent puts the stress on the last sound, and your voice stops there: ahn-DRAW. The same goes for farò, studierò and prenderò." },
      { word: "Piacerebbe", tip: "“ce” sounds like the “ch” in “chair”, and the double b is held a moment: pyah-cheh-REB-beh." },
      { word: "Prossimo", tip: "Hold the double s a little longer, like a short hiss: PROS-see-mo." },
    ],
    regional: [
      {
        en: "The trains",
        spain: "Trenitalia (and other companies)",
        latam: "Le FFS (Ferrovie federali svizzere)",
        note: "“Prenderò il treno” is the same everywhere. Only the name of the train company changes.",
      },
      { en: "A bus to the mountain villages", spain: "Il pullman", latam: "L'autopostale", note: "In Ticino, yellow postal buses go up into the valleys." },
      { en: "A driver's license", spain: "La patente", latam: "La licenza di condurre", note: "Useful if you plan to rent a car for your trip." },
    ],
  },
  19: {
    intro: "Saying where you went, when, and how it was.",
    notes: [
      {
        title: "Sono andato or andata",
        text: "Some verbs make the past with sono, not ho. These are mostly verbs of going, coming and staying: andare (to go), arrivare (to arrive), partire (to leave), tornare (to come back), rimanere (to stay). With sono, the past word changes its ending like a describing word. A man says -o: “Sono andato”. A woman says -a: “Sono andata”. For a group, use -i: “Siamo andati”. For a group of women only, use -e: “Siamo andate”. For someone else, match that person: “È partita” (she left), “È partito” (he left). Verbs with ho never change: “Ho mangiato” is the same for everyone.",
        examples: [p("Sono andato al cinema", "I went to the movies (said by a man)"), p("Sono andata al mare", "I went to the beach (said by a woman)"), p("Siamo andati a Milano", "We went to Milan"), p("È partita", "She left")],
      },
      {
        title: "Verbs with “mi” in the past",
        text: "You know “Mi alzo alle sette” (I get up at seven). In the past, mi stays at the front, then comes sono, then the past word: “Mi sono alzato”. These verbs always use sono, so the ending matches you: -o for a man, -a for a woman. To a friend, use ti and sei: “Ti sei divertito?” to a man, “Ti sei divertita?” to a woman.",
        examples: [p("Mi sono alzato tardi", "I got up late (said by a man)"), p("Mi sono riposata", "I rested (said by a woman)"), p("Ti sei divertito?", "Did you have a good time?")],
      },
      {
        title: "Scorso and fa",
        text: "“Scorso” means last, and it matches its word: “sabato scorso” (last Saturday), but “la settimana scorsa” (last week). “Fa” means ago, and it comes after the time: “due giorni fa” (two days ago). For how it was, say “È stato bellissimo” (It was wonderful).",
        examples: [p("Sabato scorso", "Last Saturday"), p("La settimana scorsa", "Last week"), p("Due giorni fa", "Two days ago")],
      },
    ],
    sounds: [
      { word: "Andato", tip: "The stress is in the middle: ahn-DAH-toh. Say the t softly, with no puff of air." },
      { word: "È stato", tip: "“È” is a short, open “eh”, and the s runs straight into the t: eh STAH-toh." },
      { word: "Ieri", tip: "Two quick beats, starting with a y sound, and tap the r once: YEH-ree." },
    ],
    regional: [
      {
        en: "I went to the beach",
        spain: "Sono andato al mare",
        latam: "Sono andato al lago",
        note: "Ticino has no sea, so a weekend trip there is often to the lake: Lake Lugano or Lake Maggiore. The grammar is the same.",
      },
      { en: "Yesterday evening", spain: "Ieri sera", latam: "Ieri sera", note: "The same words. Talking about the past works the same way in Italy and in Ticino." },
      { en: "The day before yesterday", spain: "L'altro ieri", latam: "L'altro ieri", note: "You may also hear “ieri l'altro”. It means the same thing." },
    ],
  },
  20: {
    intro: "Telling the story of a trip: where you went, what you did, what went wrong, and what it was like.",
    notes: [
      {
        title: "Ho or sono",
        text: "To say what you did, most verbs use ho (I have): ho preso, ho visitato, ho perso. Verbs about going, coming and staying use sono (I am): sono andato, sono rimasto, sono arrivato, sono partito. With sono, the ending matches who did it: a man says andato, a woman says andata, a group says andati (andate for only women). Things count too: valigia is feminine, so “La mia valigia non è arrivata”.",
        examples: [p("Ho preso l'aereo", "I flew (I took the plane)"), p("Sono rimasto una settimana", "I stayed a week (a woman says: Sono rimasta)"), p("La mia valigia non è arrivata", "My suitcase didn't arrive")],
      },
      {
        title: "Era, faceva, c'era",
        text: "A story has events and a background. Events use ho or sono: “Ho perso il treno”. The background, what things were like, uses a different form: era (it was), faceva (it was, for weather) and c'era (there was, there were). You can also sum up a whole trip with “È stato bellissimo” or “Ha fatto caldo”. Both are right.",
        examples: [p("Faceva caldo e c'era tanta gente", "It was hot and there were lots of people"), p("Il primo giorno ho perso il treno", "On the first day I missed the train"), p("Alla fine è stato bellissimo", "In the end it was beautiful")],
      },
      {
        title: "Perso: missed or lost",
        text: "Italian uses one verb for “miss” and “lose”. With a train or a plane, ho perso means “I missed”. With a thing, it means “I lost”.",
        examples: [p("Ho perso il treno", "I missed the train"), p("Ho perso il passaporto", "I lost my passport")],
      },
    ],
    sounds: [
      { word: "Faceva", tip: "c before e sounds like ch in “chair”: fa-CHEH-va." },
      { word: "C'era", tip: "Also a ch sound, said as one word: CHEH-ra." },
      { word: "Bellissimo", tip: "Hold both double letters a little longer: bel-LEES-see-mo." },
    ],
    regional: [
      {
        en: "A bus (on a mountain trip)",
        spain: "Il pullman",
        latam: "L'autopostale",
        note: "In Ticino, yellow post buses go up to the mountain villages. “L'autobus” is understood everywhere.",
      },
      {
        en: "I went (in a story)",
        spain: "Sono andato (in the south, also: Andai)",
        latam: "Sono andato",
        note: "In southern Italy some people tell stories with a different past form. “Sono andato” works everywhere.",
      },
      {
        en: "That is six euros / francs",
        spain: "Sono sei euro",
        latam: "Sono sei franchi",
        note: "Ticino is in Switzerland and uses Swiss francs. Many shops take euros too.",
      },
    ],
  },
  21: {
    intro: "Talking about your childhood: what life was like, what you used to do, and how things are different now.",
    notes: [
      {
        title: "The -avo ending: was and used to",
        text: "To say how things were, or what you used to do, Italian uses one past form, the imperfetto. Take the verb, drop -re, and add -vo for “I”: abitare → abitavo (I lived), avere → avevo (I had), leggere → leggevo (I used to read). For “you” (a friend), end in -vi: abitavi? For “we”, end in -vamo: andavamo. A few verbs are different: fare becomes facevo, facevi (I did, you did); bere becomes bevevo (I drank); essere (to be) becomes ero (I was), eri (you were), era (it was). “C'era” means “there was”, and “c'erano” means “there were”.",
        examples: [p("Abitavo a Napoli", "I lived in Naples"), p("Dove abitavi?", "Where did you live?"), p("Andavamo al mare", "We used to go to the beach"), p("C'era un parco", "There was a park")],
      },
      {
        title: "Ho fatto or facevo?",
        text: "You already know the other past: ho mangiato, sono andato. Use it for one finished event, something that happened once: “Sabato scorso sono andato al mare” (Last Saturday I went to the beach). Use the -avo form for habits, things you did again and again: “Andavamo al mare” (We used to go to the beach). Use it for descriptions too: how a place was, the weather, how you felt. That's why you say “Faceva caldo” and “Era bellissimo” about your vacation.",
        examples: [p("Sono andato al mare", "I went to the beach (once)"), p("Andavo al mare", "I used to go to the beach"), p("Ho preso il treno", "I took the train (once)"), p("Andavo a scuola a piedi", "I used to walk to school")],
      },
      {
        title: "Da piccolo or da piccola",
        text: "“Da piccolo” (when I was little) describes you, so it changes for a woman: “Da piccola”. The same goes for “Quando ero piccolo / piccola”. When you describe a place, the word matches the place, not you: “La mia casa era piccola” (casa is feminine), “Era molto tranquillo” (about a town, il paese).",
        examples: [p("Da piccola avevo un gatto", "When I was little, I had a cat (a woman speaking)"), p("Quando ero piccolo", "When I was little (a man speaking)"), p("La mia casa era piccola", "My house was small")],
      },
    ],
    sounds: [
      { word: "Avevo", tip: "Stress the middle: a-VEH-vo. Both v's are real v sounds, top teeth on your lip, never a b." },
      { word: "C'era", tip: "Before e, c sounds like “ch” in “check”. Say it as one word: CHEH-ra." },
      { word: "Piccolo", tip: "Hold the double c a little longer, and stress the first syllable: PEEK-ko-lo." },
    ],
    regional: [
      {
        en: "I used to play soccer",
        spain: "Giocavo a calcio",
        latam: "Giocavo a calcio",
        note: "The -avo form is the same everywhere. In Italy and in Ticino, people also say ho fatto, sono andato for things that happened once; in parts of southern Italy you may hear an older past form instead.",
      },
      { en: "A cell phone", spain: "Il cellulare", latam: "Il natel", note: "Handy for “then and now”: in Ticino people often say natel, the Swiss word." },
      { en: "Middle school", spain: "La scuola media", latam: "La scuola media", note: "Same name, but in Italy it lasts three years and in Ticino four." },
    ],
  },
  22: {
    intro: "Making phone calls, leaving messages, booking appointments, and getting things done at the post office and the bank.",
    notes: [
      {
        title: "Phone phrases",
        text: "Italians answer the phone with “Pronto?”, which also means “ready”. To say who you are, use sono: “Sono Paolo” (It's Paolo), not è. To ask for someone, say “C'è Marco?” (Is Marco there?) or, more politely, “Vorrei parlare con Marco”. If the person is out, you'll hear “Adesso non c'è”. “Attenda, per favore” (Please hold) is a polite Lei form. Office staff use it with callers.",
        examples: [p("Pronto? Sono Paolo.", "Hello? It's Paolo."), p("C'è Marco?", "Is Marco there?"), p("Adesso non c'è.", "He's / She's not here right now")],
      },
      {
        title: "La and le for polite “you”",
        text: "When you speak to someone as Lei, “you” after a verb becomes La or Le, and it goes before the verb. Use La for “you” as the person you call, help or see: “La richiamo più tardi” (I'll call you back later). Use Le for “to you”: “Le lascio il mio numero” (I'll leave you my number, literally to you). Some people write them with a capital L to show respect. To a friend, both become ti: “Ti richiamo più tardi”.",
        examples: [p("La richiamo più tardi", "I'll call you back later (polite)"), p("Le lascio il mio numero", "I'll leave you my number (polite)"), p("Ti richiamo più tardi", "I'll call you back later (to a friend)")],
      },
      {
        title: "Vorrei + a verb",
        text: "You already know “Vorrei un'acqua” (I would like a water). Put a verb after vorrei to say what you would like to do. The verb stays in its basic form, ending in -are, -ere or -ire: parlare (to speak), prendere (to take), spedire (to send), prelevare (to take out). It's the easy, polite way to ask for things at the bank, the post office or the doctor's office.",
        examples: [p("Vorrei prendere un appuntamento", "I'd like to make an appointment"), p("Vorrei spedire un pacco", "I'd like to send a package"), p("Vorrei prelevare dei soldi", "I'd like to take out money")],
      },
    ],
    sounds: [
      { word: "Richiamare", tip: "ch before i is a hard k sound, never the ch in “church”: ree-kya-MAH-reh." },
      { word: "Lasciare un messaggio", tip: "sci before a sounds like “sh”, and hold the double s and double g: la-SHAH-reh oon mes-SAJ-jo." },
      { word: "Appuntamento", tip: "Double letters are held a moment longer. Hold the pp and the tt: ap-poon-ta-MEN-to. Same in bloccata: blok-KAH-ta." },
    ],
    regional: [
      { en: "A cell phone", spain: "Il cellulare", latam: "Il natel (also il cellulare)", note: "Natel is a Swiss word you'll hear all over Ticino." },
      {
        en: "Money at the ATM",
        spain: "Gli euro",
        latam: "I franchi",
        note: "Ticino uses Swiss francs, not euros. “Vorrei cambiare dei soldi” works in both places.",
      },
      {
        en: "Hello? (answering the phone)",
        spain: "Pronto?",
        latam: "Pronto? (or your surname)",
        note: "In Ticino many people answer the phone by saying their surname. “Pronto?” is understood everywhere.",
      },
    ],
  },
  23: {
    intro: "Giving directions to a friend, polite instructions to strangers, advice, and steps in a recipe.",
    notes: [
      {
        title: "Tu commands: telling a friend what to do",
        text: "To tell a friend what to do, use the tu command. For verbs ending in -are, it ends in -a: attraversa, gira, mescola, taglia. For verbs ending in -ere or -ire, it ends in -i: prendi, scendi, bevi, aggiungi. A few common verbs are irregular: “Vai” (Go) and “Vieni” (Come). To say “don't” to a friend, put non before the full verb: “Non lavorare troppo”, “Non uscire stasera”.",
        examples: [p("Attraversa la strada", "Cross the street"), p("Prendi la metro", "Take the metro"), p("Non lavorare troppo", "Don't work too hard")],
      },
      {
        title: "Lei commands: polite instructions",
        text: "With staff and strangers, use the Lei command. The endings swap. Verbs ending in -are take -i: firmi, compili, aspetti, entri. Verbs ending in -ere or -ire take -a: scriva, and “Prenda questo” (Take this), which you heard at the pharmacy. So a friend hears “Prendi”, but a stranger hears “Prenda”. “Si accomodi” (Have a seat) is a fixed polite phrase: learn it as one piece.",
        examples: [p("Firmi qui", "Sign here"), p("Compili questo modulo", "Fill out this form"), p("Si accomodi", "Have a seat")],
      },
      {
        title: "Dovresti: you should",
        text: "“Dovresti” means “you should”, to a friend. It is a soft, kind way to give advice. Put the full verb right after it, with no extra word: “Dovresti riposare”, “Dovresti andare dal medico”. To ask for advice, say “Che cosa dovrei fare?” (What should I do?).",
        examples: [p("Dovresti riposare", "You should rest"), p("Dovresti dormire di più", "You should sleep more"), p("Dovresti andare dal medico", "You should go to the doctor")],
      },
    ],
    sounds: [
      { word: "Scendi", tip: "sc before e or i sounds like the sh in “shop”: SHEN-dee." },
      { word: "Aggiungi", tip: "Both g's before i sound like the j in “jam”, and the first one is double, so hold it: ahd-JOON-jee." },
      { word: "Si accomodi", tip: "Hold the double c and stress the second syllable: see ahk-KOH-mo-dee." },
    ],
    regional: [
      {
        en: "Take the metro",
        spain: "Prendi la metro",
        latam: "Prendi il bus / Prendi il treno",
        note: "Rome, Milan and Naples have a metro. Ticino has none, so people take the bus, the train or the yellow post bus (l'autopostale).",
      },
      { en: "A form", spain: "Un modulo", latam: "Un formulario", note: "In Ticino offices often say formulario; modulo is understood too." },
      { en: "Have a seat", spain: "Si accomodi", latam: "Si accomodi", note: "Same everywhere. In Ticino, as in Italy, staff and strangers use Lei." },
    ],
  },
  24: {
    intro: "Giving your opinion, agreeing and disagreeing, and comparing places.",
    notes: [
      {
        title: "Secondo me, per me",
        text: "“Secondo me” means “in my opinion”. It is the most natural way to say “I think”: “Secondo me è buono” (I think it's good). “Per me” (for me) works the same way. Put either one at the start, then say what you think. To ask a friend, say “Che ne pensi?” (What do you think?). Remember that describing words match the thing: “Secondo me è buono” for il caffè, “Secondo me è buona” for la pizza.",
        examples: [p("Secondo me è buono", "I think it's good"), p("Per me è troppo caro", "For me it's too expensive"), p("Secondo me è bella", "I think it's beautiful (la città)")],
      },
      {
        title: "Più and meno … di",
        text: "To compare two things, put “più” (more) or “meno” (less) before the describing word, and “di” (than) before the second thing: “Roma è più grande di Firenze” (Rome is bigger than Florence). English often adds -er (bigger, faster), but Italian usually uses più. Two common exceptions are meglio and peggio (see below). When “di” meets il, l' or la, they join: di + il = del, di + l' = dell', di + la = della. With city names there is no il or la, so you just say “di”.",
        examples: [p("Roma è più grande di Firenze", "Rome is bigger than Florence"), p("Il treno è più veloce dell'autobus", "The train is faster than the bus"), p("Il taxi è più caro della metro", "The taxi is more expensive than the metro"), p("Il treno è meno caro del taxi", "The train is cheaper than the taxi")],
      },
      {
        title: "Meglio and peggio",
        text: "“Better” and “worse” have their own short words: “meglio” and “peggio”. Use them alone to give a quick opinion: “È meglio” (It's better), “È peggio” (It's worse). Pair them with “Hai ragione” or “Non credo” to answer a friend.",
        examples: [p("È meglio", "It's better"), p("È peggio", "It's worse"), p("Hai ragione, è meglio", "You're right, it's better")],
      },
    ],
    sounds: [
      { word: "Più", tip: "One quick sound, like the English word “pew”: PYOO. The stress is on the end, so don't split it into two parts." },
      { word: "D'accordo", tip: "The double c is a longer k: hold it a moment before you let it go: dak-KOR-do." },
      { word: "Meglio", tip: "gli sounds like the lli in “million”, and the g is silent: MEL-yo. Peggio is different: the gg is a long soft j: PED-jo." },
    ],
    regional: [
      { en: "In my opinion", spain: "Secondo me", latam: "Secondo me", note: "The same everywhere. “Per me” works everywhere too." },
      {
        en: "It costs ten …",
        spain: "Costa dieci euro",
        latam: "Costa dieci franchi",
        note: "Ticino is in Switzerland, so prices are in Swiss francs (franchi), not euros.",
      },
      {
        en: "A cell phone (mobile)",
        spain: "Il cellulare",
        latam: "Il natel",
        note: "In Ticino people often say “il natel”, a Swiss word. Everyone understands “il cellulare” too.",
      },
    ],
  },
  25: {
    intro: "Asking someone to repeat, describing a word you don't know, buying time, and saying what is happening right now.",
    notes: [
      {
        title: "È una cosa per…: describing a word",
        text: "Don't know a word? Describe it. Say “È una cosa per” (It's a thing for) and add a verb in its basic form, the one ending in -are, -ere or -ire: aprire (to open), cucinare (to cook), scrivere (to write). You can also say what it is like (“È come una sedia”), where you use it (“Si usa in cucina”), or who it is (“È una persona che cucina”). The other person will often help you with the word.",
        examples: [p("È una cosa per aprire le bottiglie", "It's a thing for opening bottles"), p("È come una sedia", "It's like a chair"), p("È una persona che cucina", "It's a person who cooks")],
      },
      {
        title: "Sto + -ando: what is happening now",
        text: "To say what is happening right now, use stare plus a word ending in -ando or -endo. Stare changes with the person: sto (I), stai (you, to a friend), sta (he, she, you polite), stanno (they). Verbs ending in -are take -ando: giocare becomes giocando, studiare becomes studiando. Most other verbs take -endo. Fare (to do) becomes facendo. For things you do every day, keep the normal form: “Studio l'italiano” (I study Italian).",
        examples: [p("Sto studiando l'italiano", "I'm studying Italian"), p("I bambini stanno giocando", "The children are playing"), p("Che cosa stai facendo?", "What are you doing?")],
      },
      {
        title: "Asking again, politely",
        text: "“Può ripetere?” uses Lei, the polite “you”. Use it with waiters, shop staff and strangers. Start with “Scusi” to be extra polite. To a friend, say “Puoi ripetere?”. Asking again is normal and polite in Italy, so don't be shy.",
        examples: [p("Scusi, può ripetere?", "Excuse me, can you say that again?"), p("Puoi ripetere?", "Can you say that again? (to a friend)"), p("Non ho capito", "I didn't understand")],
      },
    ],
    sounds: [
      { word: "Bottiglie", tip: "Hold the double t for a moment, and say gli like the “lli” in “million”: bot-TEEL-yeh." },
      { word: "Significa", tip: "gn sounds like the “ny” in “canyon”: see-NYEE-fee-ka." },
      { word: "Cioè", tip: "ci before o sounds like “ch” in “church”, and the i is silent. Stress the last syllable: cho-EH." },
    ],
    regional: [
      { en: "A cell phone", spain: "Il cellulare", latam: "Il natel", note: "In Ticino people often say “il natel”. “Il cellulare” is understood everywhere." },
      {
        en: "On sale",
        spain: "In offerta / in sconto",
        latam: "In azione",
        note: "In Ticino shops, “in azione” means the price is lower. In Italy, “azione” does not mean this.",
      },
      { en: "Can you say that again?", spain: "Può ripetere?", latam: "Può ripetere?", note: "The same in both places. The phrases in this unit work everywhere." },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
