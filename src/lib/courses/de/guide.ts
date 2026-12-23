import type { Guide, Phrase } from "@/lib/course/types";

/** The unit guides (grammar, sounds, Germany, Austria and Switzerland) and the "good to know" notes. Added unit by unit with the drafter. */

const p = (es: string, en: string): Phrase => ({ es, en });
export const guides: Record<number, Guide> = {
  1: {
    intro: "Greeting people, saying your name and where you are from, and asking how someone is.",
    notes: [
      {
        title: "Du or Sie?",
        text: "German has two words for “you”. Say du to friends, family, children and young people, like other travelers at a hostel. Say Sie to strangers, staff in shops and hotels, and older people. Sie always starts with a capital letter, and so does Ihnen (“Und Ihnen?”). If you are not sure, start with Sie. People will tell you if they want du.",
        examples: [p("Wie heißt du?", "What's your name? (to a friend)"), p("Wie heißen Sie?", "What's your name? (polite)"), p("Und dir?", "And you? (to a friend)"), p("Und Ihnen?", "And you? (polite)")],
      },
      {
        title: "Verb endings change",
        text: "The end of a German verb changes with the person. With ich, the verb ends in -e. With du, it ends in -st (or just -t after ß). With Sie, it ends in -en. Learn the three together: ich heiße, du heißt, Sie heißen.",
        examples: [p("Ich heiße Anna", "My name is Anna"), p("Woher kommst du?", "Where are you from?"), p("Woher kommen Sie?", "Where are you from? (polite)"), p("Ich wohne in Berlin", "I live in Berlin")],
      },
      {
        title: "Nouns start with a capital letter",
        text: "In German, every noun starts with a capital letter, not only names. That is why you write “Guten Morgen” and “Guten Tag”. Every noun also has a little word before it: der, die or das. Learn each noun together with it.",
        examples: [p("der Morgen", "the morning"), p("der Tag", "the day"), p("der Abend", "the evening")],
      },
    ],
    sounds: [
      { word: "Ich", tip: "The ch is a soft hiss, like the h in “huge” said strongly: ikh. Don't say “ick” or “itch”." },
      { word: "Heiße", tip: "ei sounds like the English word “eye”, and ß is a sharp s. The e at the end is short and soft: HYE-suh." },
      { word: "Woher", tip: "German w sounds like an English v: voh-HAIR. Same in “Wie”: vee." },
    ],
    regional: [
      { en: "Hello (daytime)", spain: "Guten Tag", latam: "Grüß Gott (Austria), Grüezi (Switzerland)", note: "Guten Tag is understood everywhere." },
      {
        en: "Hi",
        spain: "Hallo",
        latam: "Servus (Austria), Hoi or Sali (Switzerland)",
        note: "In the north of Germany many people say “Moin”. Servus is also used in the south of Germany.",
      },
      { en: "Bye", spain: "Tschüss", latam: "Baba or Servus (Austria), Tschau or Ade (Switzerland)", note: "Auf Wiedersehen is polite and works everywhere." },
    ],
  },
  2: {
    intro: "Ordering a drink and food, asking the price and paying.",
    notes: [
      {
        title: "Der, die, das and ein, eine, ein",
        text: "Every German noun has a gender: der, die or das (all three mean “the”). The word for “a” follows the same idea: ein for der words, eine for die words, ein for das words. You can't always guess the gender, so learn each noun with its little word: der Kaffee, die Cola, das Wasser.",
        examples: [p("Der Kaffee → ein Kaffee", "The coffee → a coffee"), p("Die Brezel → eine Brezel", "The pretzel → a pretzel"), p("Das Brötchen → ein Brötchen", "The bread roll → a bread roll")],
      },
      {
        title: "Ein Kaffee or einen Kaffee?",
        text: "After “Ich möchte”, a der word changes ein to einen: “Ich möchte einen Kaffee”. Die and das words don't change: “Ich möchte eine Cola”, “Ich möchte ein Wasser”. Don't worry about the rule yet. Learn each order as a whole phrase. When you order with just the thing and “bitte”, you'll hear both “Ein Kaffee, bitte” and “Einen Kaffee, bitte”. Both are fine.",
        examples: [p("Ich möchte einen Tee", "I'd like a tea"), p("Einen Tee, bitte", "A tea, please"), p("Ich möchte ein Brötchen", "I'd like a bread roll")],
      },
      {
        title: "Always add bitte",
        text: "Bitte means “please”. Add it to every order and request, and you will always sound polite with staff. Staff say Sie to you (“Was möchten Sie?”), and you say Sie back. Bitte also means “here you go” when someone hands you something. Say thank you with “Danke” or “Danke schön”.",
        examples: [p("Ein Wasser, bitte", "A water, please"), p("Die Rechnung, bitte", "The check, please"), p("Danke schön", "Thank you very much")],
      },
    ],
    sounds: [
      {
        word: "Möchte",
        tip: "For the ö, say “eh” with your lips rounded as if for “oh”. The ch is a soft hiss, like the h in “huge”, never “sh”: MUHH-teh (hh = that soft hiss).",
      },
      { word: "Kuchen", tip: "After a, o or u, ch is a rough breath from the back of your throat, like clearing it gently, never a k: KOO-khen." },
      { word: "Zahlen", tip: "German z is always a “ts” sound, like the end of “cats”: TSAH-len. Zusammen is the same: tsoo-ZAH-men." },
    ],
    regional: [
      {
        en: "A bread roll",
        spain: "Ein Brötchen",
        latam: "Eine Semmel (Austria), ein Weggli or ein Brötli (Switzerland)",
        note: "In the south of Germany you will also hear die Semmel.",
      },
      {
        en: "The check, please",
        spain: "Die Rechnung, bitte",
        latam: "Zahlen, bitte (Austria and Switzerland)",
        note: "“Zahlen, bitte” (Pay, please) is also common in Germany. Both work everywhere.",
      },
      { en: "Thank you", spain: "Danke", latam: "Danke (Austria), Merci (Switzerland)", note: "Swiss German speakers often say “Merci”, from French." },
      {
        en: "A coffee",
        spain: "Ein Kaffee",
        latam: "Ein Kaffee or eine Melange (Austria), ein Kaffee or ein Kafi (Switzerland)",
        note: "In Vienna, cafés have many kinds of coffee. A Melange is like a cappuccino. “Ein Kaffee, bitte” works everywhere.",
      },
    ],
  },
  3: {
    intro: "Asking where places are, asking the way, and following simple directions.",
    notes: [
      {
        title: "Der, die, das: the word before the noun",
        text: "Every German noun has a gender, and the little word before it shows which one. Der is for masculine words, die for feminine and das for neuter: der Bahnhof, die Bank, das Hotel. You can't always guess the gender from the meaning, so learn each noun with its word. From this unit: der Bahnhof, der Flughafen, der Zug, der Bus, die Bank, die Post, die Toilette, die U-Bahn, die Bushaltestelle, die Straße, das Hotel, das Café, das Ticket, das Gleis.",
        examples: [p("Wo ist der Bahnhof?", "Where is the train station?"), p("Wo ist die Post?", "Where is the post office?"), p("Wo ist das Hotel?", "Where is the hotel?")],
      },
      {
        title: "Zum and zur mean “to the”",
        text: "When you ask the way, der and das change to zum, and die changes to zur. So der Bahnhof becomes zum Bahnhof, das Hotel becomes zum Hotel, and die Post becomes zur Post. For now, learn them as whole phrases: zum Bahnhof, zum Hotel, zum Flughafen, zur Post. For a city, use nach: nach Hamburg.",
        examples: [p("Wie komme ich zum Bahnhof?", "How do I get to the train station?"), p("Wie komme ich zur Post?", "How do I get to the post office?"), p("Welcher Bus fährt zum Flughafen?", "Which bus goes to the airport?")],
      },
      {
        title: "Directions use the Sie command",
        text: "To tell a stranger what to do, put the verb first and Sie right after it: “Gehen Sie geradeaus” (Go straight ahead). Some verbs have a small extra part that jumps to the end: biegen … ab means “turn”, so you hear “Biegen Sie links ab” (Turn left). People in the street use Sie with you, and you say Sie to them too.",
        examples: [p("Gehen Sie geradeaus", "Go straight ahead"), p("Biegen Sie links ab", "Turn left"), p("Biegen Sie rechts ab", "Turn right")],
      },
    ],
    sounds: [
      { word: "Bahnhof", tip: "The h after a is silent and just makes the a long. The h in “hof” is said: BAHN-hohf." },
      { word: "Zum, zur", tip: "z is always a ts sound, like the end of “cats”: tsoom, tsoor." },
      { word: "Straße", tip: "st at the start of a word sounds like sht, and ß is a sharp s: SHTRAH-seh." },
    ],
    regional: [
      {
        en: "A ticket",
        spain: "Ein Ticket (or eine Fahrkarte)",
        latam: "Ein Ticket (in Switzerland also ein Billett)",
        note: "“Ein Ticket” is understood everywhere.",
      },
      { en: "The restroom", spain: "Die Toilette", latam: "Die Toilette (often das WC, said vay-TSAY)", note: "You see WC on signs in Germany too." },
      { en: "Excuse me", spain: "Entschuldigung", latam: "Entschuldigung (in Swiss German you may hear Exgüsi)", note: "“Entschuldigung” works everywhere." },
    ],
  },
  4: {
    intro: "Buying food by amount, asking the price and finishing an order.",
    notes: [
      {
        title: "One apple, two apples: plurals",
        text: "German plurals don't just add an s. Most change the ending, and some also add an umlaut: der Apfel, die Äpfel. Many words add -n or -en: die Banane, die Bananen; die Tomate, die Tomaten; die Kartoffel, die Kartoffeln; die Erdbeere, die Erdbeeren. The good news: the plural word for “the” is always die. Learn each noun with its plural, like a pair. After an amount you use the plural: “Ein Kilo Äpfel” (a kilo of apples). German has no “of” here. Things you don't count, like cheese, stay singular: “ein Stück Käse”. One more thing: a German Pfund is 500 grams, half a kilo.",
        examples: [p("Der Apfel, die Äpfel", "The apple, the apples"), p("Die Banane, die Bananen", "The banana, the bananas"), p("Ein Pfund Tomaten, bitte", "A pound (500 grams) of tomatoes, please")],
      },
      {
        title: "Numbers 1 to 20, then tens",
        text: "Learn 1 to 12 by heart: eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf. From 13 to 19, add zehn: dreizehn (13), vierzehn (14), fünfzehn (15). Careful: 16 is sechzehn and 17 is siebzehn (not sechs- or sieben-). The tens end in -zig: zwanzig (20), vierzig (40), fünfzig (50). In the same way, 60 is sechzig and 70 is siebzig. Only 30 ends in -ßig: dreißig. When you count, say “eins”. Before a noun, say “ein”: “ein Kilo”.",
        examples: [p("Zehn, zwanzig, dreißig", "Ten, twenty, thirty"), p("Das macht zwölf Euro", "That's twelve euros"), p("Ich möchte drei Äpfel", "I would like three apples")],
      },
      {
        title: "Prices: Euro and Cent",
        text: "Germany writes prices with a comma, not a point: 2,50 €. You say the euros, then the cents: “zwei Euro fünfzig”. You don't need to say “Cent” after the euros. Euro doesn't change: one euro, two euros are “ein Euro, zwei Euro”. To ask the price of one thing, say “Was kostet der Käse?”. For more than one thing, say “Was kosten die Äpfel?”.",
        examples: [p("Drei Euro fünfzig", "Three euros fifty (3,50 €)"), p("Zwei Euro das Kilo", "Two euros a kilo"), p("Was kosten die Äpfel?", "How much are the apples?")],
      },
    ],
    sounds: [
      { word: "Äpfel", tip: "ä sounds like the e in “bed”. Say p and f together, fast, like one sound: EP-fel." },
      { word: "Zwanzig", tip: "z is always “ts”, like in “cats”, and w sounds like v. The -ig at the end is a soft hiss, like the h in “huge”: TSVAN-tsikh." },
      { word: "Fünf", tip: "For ü, say “ee” and hold it, then round your lips into a tight “oo” shape without moving your tongue. It is not “oo” and not “fyoo”." },
    ],
    regional: [
      { en: "Potatoes", spain: "Die Kartoffeln", latam: "Die Erdäpfel (Austria), die Kartoffeln (Switzerland)", note: "Everyone understands Kartoffeln." },
      {
        en: "Tomatoes",
        spain: "Die Tomaten",
        latam: "Die Paradeiser (Austria), die Tomaten (Switzerland)",
        note: "In Vienna you will see Paradeiser on market signs.",
      },
      {
        en: "Hello (at a shop or stall)",
        spain: "Guten Tag",
        latam: "Grüß Gott (Austria), Grüezi (Switzerland)",
        note: "Guten Tag works everywhere. In southern Germany, for example Munich, you will also hear Grüß Gott.",
      },
      { en: "Money", spain: "Der Euro, der Cent", latam: "Der Euro (Austria), der Franken and der Rappen (Switzerland)", note: "Switzerland does not use the euro." },
    ],
  },
  5: {
    intro: "Getting a table, ordering a full meal, enjoying it and paying.",
    notes: [
      {
        title: "Der becomes den, ein becomes einen",
        text: "When you order or have something, the word for “the” or “a” can change. This is called the accusative. Only der words change: der becomes den, and ein becomes einen. Die, das and eine stay the same. You already know this from the café: “Ich möchte einen Tee”. It works the same after nehmen (to take), haben (to have) and trinken (to drink).",
        examples: [p("Der Salat → Ich nehme den Salat", "The salad → I'll have the salad"), p("Der Tisch → Haben Sie einen Tisch frei?", "The table → Do you have a free table?"), p("Die Suppe → Ich hätte gern die Suppe", "The soup → I'd like the soup"), p("Das Schnitzel → Ich nehme das Schnitzel", "The schnitzel → I'll have the schnitzel")],
      },
      {
        title: "Learn the pairs as phrases",
        text: "Learn each word with its der, die or das, then learn the whole order as one phrase. For der words, the phrase has den or einen: der Kaffee, so “einen Kaffee”. For die and das words, nothing changes: das Bier, so “ein Bier”. If you learn “ich nehme den Salat” as one block, you will say it right without thinking.",
        examples: [p("Der Kaffee → Und einen Kaffee, bitte", "The coffee → And a coffee, please"), p("Der Fisch → Ich empfehle den Fisch", "The fish → I recommend the fish"), p("Der Wein → Ich trinke einen Wein", "The wine → I'll drink a wine"), p("Das Bier → Ich trinke ein Bier", "The beer → I'll drink a beer")],
      },
      {
        title: "Ich hätte gern: polite and natural",
        text: "“Ich hätte gern” means “I would like”. It is a polite, natural way to order, just like “Ich möchte”. “Ich nehme” (I'll have) is also very common and friendly. The waiter will say Sie to you: “Was nehmen Sie?” Say Sie back: “Was empfehlen Sie?”",
        examples: [p("Ich hätte gern die Suppe", "I'd like the soup"), p("Ich hätte gern einen Tee", "I'd like a tea"), p("Was nehmen Sie?", "What will you have?")],
      },
    ],
    sounds: [
      { word: "Hätte", tip: "The ä sounds like the e in “bet”, and the final e is a soft “uh”: HET-uh." },
      { word: "Empfehlen", tip: "Say p and f together: close your lips, then open them with an f sound: em-PFAY-len." },
      { word: "Rechnung", tip: "The ch is a soft hiss, like the h in “huge” said with more air: REH-noong, with the hiss after REH." },
    ],
    regional: [
      {
        en: "Hello (when you walk in)",
        spain: "Guten Abend / Guten Tag",
        latam: "Austria: Grüß Gott · Switzerland: Grüezi",
        note: "Guten Tag and Guten Abend are understood everywhere.",
      },
      {
        en: "Enjoy your meal!",
        spain: "Guten Appetit!",
        latam: "Austria: Guten Appetit! · Switzerland: En Guete!",
        note: "Guten Appetit works everywhere. “Mahlzeit!” is a lunchtime greeting in Germany and Austria.",
      },
      { en: "Cheers!", spain: "Prost!", latam: "Austria: Prost! · Switzerland: Proscht! or Zum Wohl!", note: "Zum Wohl is also common in Germany, often with wine." },
      {
        en: "The schnitzel",
        spain: "Das Schnitzel (often pork)",
        latam: "Austria: das Wiener Schnitzel (made with veal)",
        note: "In Germany, a pork version is often called “Schnitzel Wiener Art”.",
      },
    ],
  },
  6: {
    intro: "Saying the day and the time, and making plans with a friend.",
    notes: [
      {
        title: "Time first, then the verb",
        text: "In a German statement, the verb is always the second piece. You can start with a time word, like “am Samstag”, “morgen” or “heute Abend”. Then the verb comes right after it, and “ich” moves behind the verb: “Am Freitag habe ich Zeit” (I'm free on Friday). It sounds backwards in English, so learn these as whole phrases. Just swap in a new day or time.",
        examples: [p("Am Samstag habe ich Zeit", "I'm free on Saturday"), p("Morgen habe ich keine Zeit", "I'm not free tomorrow"), p("Heute Abend kann ich nicht", "I can't tonight")],
      },
      {
        title: "Telling the time",
        text: "“Uhr” means o'clock: “Es ist drei Uhr” (It's three o'clock). For half past, Germans count toward the next hour. So “halb vier” means “half to four”, which is half past three. To say when something happens, put “um” before the time: “um acht Uhr” (at eight o'clock). Germans also often use the 24-hour clock, especially for trains, movies and work: “zwanzig Uhr” is 8 p.m.",
        examples: [p("Es ist drei Uhr", "It's three o'clock"), p("Es ist halb vier", "It's half past three"), p("Um acht Uhr", "At eight o'clock"), p("Es ist zwanzig Uhr", "It's eight p.m. (20:00)")],
      },
      {
        title: "Am Freitag, am Wochenende",
        text: "All the days are “der” words: der Montag, der Freitag, der Samstag. The weekend is “das Wochenende”. To say “on” a day, use “am”: “am Freitag” (on Friday), “am Wochenende” (on the weekend). These plans are for friends, so you say “du”: “Hast du Zeit?” To a stranger or your boss, you would say “Haben Sie Zeit?”",
        examples: [p("Am Freitag", "On Friday"), p("Am Wochenende", "On the weekend"), p("Hast du morgen Zeit?", "Are you free tomorrow?")],
      },
    ],
    sounds: [
      { word: "Heute", tip: "eu sounds like “oy” in “boy”, and the final e is a soft “uh”: HOY-tuh." },
      { word: "Zeit", tip: "z is a ts sound, like the end of “cats”, and ei sounds like English “eye”: TSITE." },
      { word: "Halb", tip: "A b at the end of a word sounds like p: HALP. The same happens with g in “Montag”: MOHN-tahk." },
    ],
    regional: [
      { en: "Saturday", spain: "Samstag (in the north and east also Sonnabend)", latam: "Samstag", note: "Samstag is understood everywhere." },
      {
        en: "Bye! / See you!",
        spain: "Tschüss! / Bis dann!",
        latam: "Servus! or Baba! (Austria); Ciao! or Tschüss! (Switzerland)",
        note: "“Bis dann!” works in all three countries.",
      },
      {
        en: "Do you have time?",
        spain: "Hast du Zeit?",
        latam: "Hast du Zeit? (Austria); Häsch Ziit? (spoken Swiss German)",
        note: "The Swiss speak Swiss German day to day. They all understand “Hast du Zeit?”",
      },
    ],
  },
  7: {
    intro: "Checking in, choosing a room, asking about the hotel and saying what's wrong.",
    notes: [
      {
        title: "Ich habe and es gibt",
        text: "Use “ich habe” (I have) for what you have: “Ich habe ein Zimmer reserviert” (I reserved a room). Use “es gibt” (there is) for what exists in a place. To ask, put “gibt” first: “Gibt es einen Aufzug?” (Is there an elevator?). After “es gibt”, a der word changes ein to einen, just like in “Ich möchte einen Tee”: der Balkon → einen Balkon, der Aufzug → einen Aufzug. Das and die words stay the same: ein Zimmer, eine Nacht.",
        examples: [p("Ich habe ein Zimmer reserviert", "I reserved a room"), p("Gibt es einen Aufzug?", "Is there an elevator?"), p("Gibt es einen Balkon?", "Is there a balcony?")],
      },
      {
        title: "Nicht or kein?",
        text: "Both mean “not” or “no”, but they do different jobs. “Nicht” says that something doesn't happen. It comes after the verb, often at the end: “Die Heizung funktioniert nicht” (The heating doesn't work). “Kein” goes in front of a noun. It means “no” or “not a”: “Es gibt kein warmes Wasser” (There's no hot water). Kein changes like ein: ein Wasser → kein Wasser, eine Brezel → keine Brezel. You already know it from “Morgen habe ich keine Zeit”.",
        examples: [p("Die Heizung funktioniert nicht", "The heating doesn't work"), p("Das WLAN geht nicht", "The wifi isn't working"), p("Es gibt kein warmes Wasser", "There's no hot water"), p("Morgen habe ich keine Zeit", "Tomorrow I have no time")],
      },
      {
        title: "Sie at the hotel",
        text: "Hotel staff speak to you with Sie, the polite “you”, and you answer with Sie too. Sie always has a capital S. Its forms are capitalized too: “Ihr Schlüssel” (your key). For your own things, say “mein”: “mein Pass” (my passport). With a friend you use du: “Hast du Zeit?”",
        examples: [p("Hier ist Ihr Schlüssel", "Here is your key"), p("Haben Sie ein Einzelzimmer?", "Do you have a single room?"), p("Können Sie mir helfen?", "Can you help me?"), p("Hier ist mein Pass", "Here is my passport")],
      },
    ],
    sounds: [
      {
        word: "Schlüssel",
        tip: "sch is “sh”, and ss is a sharp s. For ü, say “ee” and hold it, then round your lips as if for “oo” without moving your tongue. It is not “oo” and not “yoo”.",
      },
      {
        word: "Nächte",
        tip: "ä is like the e in “bed”. After it, ch is the soft hiss of the h in “huge” said with more air, not the harsh sound of “Bach”: NEKH-tuh.",
      },
      {
        word: "Frühstück",
        tip: "Both ü sounds are “ee” said with rounded lips (not “oo”, not “yoo”). st inside the word is “sht”: FRÜ-shtük, with the two ü sounds as just described.",
      },
    ],
    regional: [
      { en: "The elevator", spain: "Der Aufzug (also der Fahrstuhl)", latam: "Austria and Switzerland: der Lift", note: "All three words are understood everywhere." },
      { en: "Hello (at reception)", spain: "Guten Tag", latam: "Austria: Grüß Gott · Switzerland: Grüezi", note: "“Guten Tag” works in every country." },
      {
        en: "Breakfast",
        spain: "Das Frühstück",
        latam: "Das Frühstück (Swiss German speakers also say “Zmorge”)",
        note: "On hotel signs you will see “Frühstück” everywhere.",
      },
    ],
  },
  8: {
    intro: "Talking about your family, saying ages and introducing friends.",
    notes: [
      {
        title: "Mein or meine?",
        text: "“Mein” and “meine” mean “my”. Use mein with der and das words: der Vater, so “mein Vater”; das Kind, so “mein Kind”. Use meine with die words: die Mutter, so “meine Mutter”. Use meine for plurals too, even if the word is a der word: die Freunde, so “meine Freunde”. Learn each word with its der, die or das, and you will know which one to use.",
        examples: [p("Das ist mein Bruder", "This is my brother"), p("Das ist meine Schwester", "This is my sister"), p("Das ist mein Kind", "This is my child"), p("Das sind meine Kinder", "These are my children")],
      },
      {
        title: "Age uses sein, not haben",
        text: "In German you say how old you are with sein (to be), just like in English: “Ich bin dreißig.” Never say “Ich habe dreißig Jahre”, even if your own language uses “have” for age. “Jahre alt” (years old) is optional. To ask a friend or a child, say “Wie alt bist du?”. To ask a stranger or an older person, say “Wie alt sind Sie?”.",
        examples: [p("Ich bin dreißig Jahre alt", "I'm thirty years old"), p("Ich bin dreißig", "I'm thirty"), p("Meine Schwester ist zwölf", "My sister is twelve"), p("Wie alt sind Sie?", "How old are you? (polite)")],
      },
      {
        title: "Ages from 21",
        text: "The tens are zwanzig (20), dreißig (30), vierzig (40), fünfzig (50), sechzig (60). For 21 to 99, say the ones first, then “und”, then the tens: einundzwanzig (one-and-twenty) is 21, vierunddreißig is 34. Just the number is fine: “Ich bin einunddreißig.”",
        examples: [p("Ich bin einunddreißig", "I'm thirty-one"), p("Ich bin vierunddreißig", "I'm thirty-four"), p("Er ist vierzig", "He is forty"), p("Meine Mutter ist sechzig", "My mother is sixty")],
      },
      {
        title: "Ich habe einen Bruder",
        text: "When a der word is the thing you have, want or take (after haben, möchte, nehmen), ein changes to einen: der Bruder, so “Ich habe einen Bruder”. You saw this at the café: “Ich möchte einen Kaffee.” Die words keep eine, and das words keep ein: “Ich habe eine Schwester”, “Ich habe ein Kind”. For more than one, there is no ein at all: “Ich habe zwei Kinder.”",
        examples: [p("Ich habe einen Bruder", "I have a brother"), p("Ich habe eine Schwester", "I have a sister"), p("Ich habe ein Kind", "I have a child"), p("Ich habe zwei Kinder", "I have two children")],
      },
      {
        title: "Freund or boyfriend?",
        text: "“Mein Freund” and “meine Freundin” can mean “my boyfriend” and “my girlfriend”. Germans often make it clear from the situation. To avoid confusion you can say “Wir sind Freunde” (We are friends).",
        examples: [p("Das ist mein Freund Jan", "This is my friend Jan"), p("Wir sind Freunde", "We are friends")],
      },
    ],
    sounds: [
      { word: "Bruder", tip: "The u is long, like in “food”, and the -er at the end is a soft “uh”: BROO-duh." },
      { word: "Dreißig", tip: "ß is a sharp s, “ei” sounds like “eye”, and in Germany the -ig at the end is the soft hiss from “ich”: DRY-sikh." },
      { word: "Schwester", tip: "“sch” is “sh”, and the w sounds like an English v: SHVES-tuh." },
    ],
    regional: [
      {
        en: "Thirty",
        spain: "Dreißig (ends with a soft hiss: DRY-sikh)",
        latam: "Austria: dreißig (often DRY-sik, with a k sound); Switzerland: dreissig",
        note: "Switzerland never writes ß. It always writes ss instead.",
      },
      {
        en: "Hello (when you meet someone)",
        spain: "Hallo, Guten Tag",
        latam: "Austria: Servus, Grüß Gott; Switzerland: Grüezi, Hoi",
        note: "“Hallo” is understood everywhere.",
      },
      { en: "The boy", spain: "Der Junge", latam: "Austria and Switzerland: der Bub", note: "You also hear “der Bub” in the south of Germany." },
    ],
  },
  9: {
    intro: "Saying what you do, where you work or study, and giving your phone number and email.",
    notes: [
      {
        title: "No “ein” with jobs",
        text: "When you say your job in German, leave out “ein” or “eine”. Say “Ich bin Lehrerin”, not “Ich bin eine Lehrerin”. Many jobs have a woman's form that ends in -in: der Lehrer, die Lehrerin; der Ingenieur, die Ingenieurin; der Student, die Studentin. A woman says “Ich bin Lehrerin”; a man says “Ich bin Lehrer”. To ask a friend, say “Was machst du beruflich?”. To ask a stranger or an older person, say “Was sind Sie von Beruf?”.",
        examples: [p("Ich bin Lehrerin", "I'm a teacher (woman)"), p("Ich bin Ingenieur", "I'm an engineer (man)"), p("Ich bin Studentin", "I'm a student (woman)")],
      },
      {
        title: "Arbeiten and studieren",
        text: "“Arbeiten” means to work, and “studieren” means to study at a university. With “ich”, both end in -e: ich arbeite, ich studiere. With “du”, they end in -st: du studierst. “Arbeiten” adds an extra e, because the t at the end is hard to say: du arbeitest. Use “bei” with a company and “in” with a place or city: “Ich arbeite bei Siemens”, “Ich studiere in Berlin”. To a stranger, say “Wo arbeiten Sie?”.",
        examples: [p("Wo arbeitest du?", "Where do you work?"), p("Ich arbeite bei Siemens", "I work at Siemens"), p("Ich studiere Medizin", "I study medicine")],
      },
      {
        title: "Numbers and emails",
        text: "Germans often say a phone number one digit at a time: null, eins, sieben, zwei. Some people say pairs, like dreiundzwanzig for 23. Digit by digit is always fine. For an email, the @ is said “at”, like in English, and the dot is “Punkt”. If a name is new to you, ask “Kannst du das buchstabieren?” (Can you spell that?), or “Können Sie das buchstabieren?” to a stranger.",
        examples: [p("Meine Nummer ist null, eins, sieben, zwei", "My number is zero, one, seven, two"), p("Anna at web Punkt de", "Anna at web dot de"), p("Kannst du das buchstabieren?", "Can you spell that?")],
      },
    ],
    sounds: [
      { word: "Ingenieur", tip: "The g is soft, like the s in “measure”, and the end sounds like “fur” with rounded lips: in-zheh-NYUR." },
      { word: "Büro", tip: "For ü, say “ee” and round your lips as if for “oo”. Stress the end: bew-ROH." },
      { word: "Studiere", tip: "At the start of a word, st sounds like “sht”: shtoo-DEE-ruh." },
    ],
    regional: [
      {
        en: "Two (on the phone)",
        spain: "Zwo",
        latam: "Zwei",
        note: "In Germany, people often say “zwo” for 2 in phone numbers, so it doesn't sound like “drei” (3). “Zwei” is always right.",
      },
      {
        en: "The mobile phone (cell phone)",
        spain: "Das Handy",
        latam: "Das Handy (Austria), das Natel (Switzerland)",
        note: "In Switzerland, “das Handy” is common too.",
      },
      { en: "The email", spain: "Die E-Mail", latam: "Das E-Mail", note: "In Austria and Switzerland, many people say “das E-Mail”. The word is the same." },
    ],
  },
  10: {
    intro: "Saying what someone looks like, what they are like and how they feel.",
    notes: [
      {
        title: "Sein and haben do the work",
        text: "You need just two verbs to describe people. Use sein (to be) for size, character and mood: ich bin, du bist, er ist, sie ist. Use haben (to have) for hair and eyes: ich habe, du hast, er hat, sie hat. You already know haben from “Ich habe Hunger” and “Hast du Zeit?”. One special case: for cold and warm, German says “Mir ist kalt” (literally “To me it is cold”). “Ich bin kalt” sounds like you are a cold, unfriendly person!",
        examples: [p("Er ist groß", "He is tall"), p("Sie hat blaue Augen", "She has blue eyes"), p("Mir ist kalt", "I'm cold")],
      },
      {
        title: "After sein, the adjective stays the same",
        text: "After ist, bin or bist, the describing word never changes. It is the same for a man, a woman, or you: er ist nett, sie ist nett, ich bin nett. Before a noun it does take an ending: lange Haare (long hair), blaue Augen (blue eyes). For now, learn those as whole phrases.",
        examples: [p("Sie ist nett", "She is nice"), p("Er ist nett", "He is nice"), p("Er hat kurze Haare", "He has short hair")],
      },
      {
        title: "Wie ist er? or Wie sieht er aus?",
        text: "“Wie ist er?” asks about character: What is he like? The answer is nett, lustig, ruhig… “Wie sieht er aus?” asks about looks: What does he look like? The answer is groß, klein, lange Haare… Notice that aus goes to the very end. To a friend, say dein Chef or deine Chefin (your boss). To a stranger, say Ihr Chef.",
        examples: [p("Wie ist sie?", "What is she like?"), p("Wie sieht er aus?", "What does he look like?"), p("Wie ist dein Chef?", "What's your boss like?")],
      },
    ],
    sounds: [
      { word: "Groß", tip: "ß sounds like ss, and the o is long, like in “go”: GROHS." },
      { word: "Müde", tip: "Say “ee” but round your lips as if for “oo”: close to MEW-duh, not “moo-duh”." },
      { word: "Freundlich", tip: "eu sounds like “oy” in “boy”, and the ch at the end is a soft hiss, like the h in “huge”: FROYNT-lish." },
    ],
    regional: [
      {
        en: "He is tall",
        spain: "Er ist groß",
        latam: "Er ist groß (Austria); Er ist gross (Switzerland)",
        note: "Switzerland never writes ß. It always writes ss instead: gross, heissen.",
      },
      {
        en: "I'm cold",
        spain: "Mir ist kalt",
        latam: "Mir ist kalt (Austria); Mir isch chalt (Swiss German)",
        note: "In Switzerland people speak Swiss German dialect every day, but “Mir ist kalt” is understood everywhere.",
      },
      { en: "I'm tired", spain: "Ich bin müde", latam: "Ich bin müde (Austria); I bi müed (Swiss German)", note: "“Ich bin müde” works in all three countries." },
    ],
  },
  11: {
    intro: "Describing your home, saying where things are and asking about an apartment to rent.",
    notes: [
      {
        title: "Es gibt: there is, there are",
        text: "“Es gibt” means “there is” or “there are”. It works for one thing or many: “Es gibt zwei Zimmer” (There are two rooms). After es gibt, a der word changes: ein Balkon becomes einen Balkon. Die and das words stay the same: eine Küche, ein Bad. The same change happens after “Wir haben” and “Ich habe”. To ask a question, swap the first two words: “Gibt es einen Aufzug?” (Is there an elevator?).",
        examples: [p("Es gibt einen Balkon", "There is a balcony"), p("Es gibt zwei Zimmer", "There are two rooms"), p("Gibt es einen Aufzug?", "Is there an elevator?")],
      },
      {
        title: "Learn each noun with der, die or das",
        text: "Every German noun is der, die or das, and there is often no rule to guess it. So learn the word and its article together: der Flur, die Küche, das Bad. It helps later too. When you say “it”, use er for a der word and sie for a die word: “Wo ist der Schlüssel? Er ist im Flur.” For a das word, say es: “Wo ist das Sofa? Es ist im Wohnzimmer.”",
        examples: [p("Der Flur, die Küche, das Bad", "The hallway, the kitchen, the bathroom"), p("Wo ist der Schlüssel? Er ist im Flur.", "Where is the key? It is in the hallway."), p("Wo ist die Lampe? Sie ist in der Küche", "Where is the lamp? It is in the kitchen.")],
      },
      {
        title: "Wo ist…? and whole place phrases",
        text: "Ask “Wo ist…?” (Where is…?) and answer with a whole place phrase. For now, learn these as fixed chunks: im Flur (in the hallway), in der Küche (in the kitchen), auf dem Tisch (on the table), neben dem Sofa (next to the sofa). The little words change after in, auf and neben, and a later unit shows why. To show a room, say “Das ist…”: “Das ist die Küche.”",
        examples: [p("Der Schlüssel ist auf dem Tisch", "The key is on the table"), p("Die Lampe ist neben dem Sofa", "The lamp is next to the sofa"), p("Das ist das Schlafzimmer", "This is the bedroom")],
      },
    ],
    sounds: [
      { word: "Küche", tip: "For ü, say “ee” but round your lips as if to say “oo”. The ch after it is a soft hiss, like the h in “huge”: KEW-hyuh." },
      { word: "Schlüssel", tip: "sch is “sh”, and ü is “ee” with round lips. The ss is a sharp s: SHLEW-sel." },
      { word: "Zimmer", tip: "German z is always ts, like the end of “cats”: TSIM-mer. The same in zwei (tsvy) and Wohnzimmer (VOHN-tsim-mer)." },
    ],
    regional: [
      { en: "An elevator", spain: "Der Aufzug", latam: "Der Lift (Austria and Switzerland)", note: "People in Germany understand Lift too." },
      { en: "The hallway", spain: "Der Flur", latam: "Das Vorzimmer (Austria), der Gang (Switzerland)" },
      {
        en: "Utilities",
        spain: "Die Nebenkosten",
        latam: "Die Betriebskosten (Austria), die Nebenkosten (Switzerland)",
        note: "In Germany, ads often show the Kaltmiete (rent without utilities) and the Warmmiete (rent with utilities).",
      },
    ],
  },
  12: {
    intro: "Saying where things and people are, and asking where something is.",
    notes: [
      {
        title: "Where? Use the dative",
        text: "When you say where something is, the words in (in), an (at, on a wall), auf (on top of) and neben (next to) change the little word after them. This form is called the dative. The question “Wo?” (Where?) asks for a place, so the answer uses the dative: “Wo ist das Buch?” “Auf dem Tisch.”",
        examples: [p("Wo ist das Buch?", "Where is the book?"), p("Das Buch ist auf dem Tisch", "The book is on the table"), p("Die Lampe steht neben dem Bett", "The lamp is next to the bed")],
      },
      {
        title: "Dem and der",
        text: "In the dative, der and das both become dem: der Tisch, auf dem Tisch; das Bett, neben dem Bett. Die becomes der: die Wand, an der Wand; die Tasche, in der Tasche. This is why you learn each noun with its der, die or das: it tells you which word to use.",
        examples: [p("Der Tisch: auf dem Tisch", "The table: on the table"), p("Das Sofa: auf dem Sofa", "The sofa: on the sofa"), p("Die Wand: an der Wand", "The wall: on the wall")],
      },
      {
        title: "Im and am",
        text: "Two short forms come up all the time. In dem becomes im, and an dem becomes am. So you say “im Auto”, “im Büro”, “am Fenster”, “am Bahnhof”. With die there is no short form: “in der Stadt”, “an der Wand”.",
        examples: [p("Die Tasche ist im Auto", "The bag is in the car"), p("Ich stehe am Fenster", "I am standing at the window"), p("Ich bin in der Stadt", "I am downtown")],
      },
    ],
    sounds: [
      { word: "Schlüssel", tip: "For ü, say “ee” but round your lips as if you were saying “oo”: SHLEW-sel. The same sound is in Büro: bew-ROH." },
      { word: "Stuhl", tip: "At the start of a word, st sounds like “sht”: SHTOOL. The same happens in steht: SHTAYT." },
      { word: "Wand", tip: "German w is always an English v sound: VANT. Wo sounds like “voh”." },
    ],
    regional: [
      {
        en: "The chair",
        spain: "Der Stuhl",
        latam: "Austria: der Sessel; Switzerland: der Stuhl",
        note: "In Germany, der Sessel is an armchair. In Austria it is any chair.",
      },
      {
        en: "The cell phone (mobile)",
        spain: "Das Handy",
        latam: "Austria: das Handy; Switzerland: das Handy or das Natel",
        note: "Natel is an older Swiss word, but you still hear it.",
      },
      {
        en: "The main train station",
        spain: "Der Hauptbahnhof (Hbf)",
        latam: "Austria: der Hauptbahnhof (Hbf); Switzerland: der Hauptbahnhof (HB)",
        note: "Look for Hbf on signs in Germany and Austria, HB in Switzerland.",
      },
    ],
  },
  13: {
    intro: "Talking about your day: when you do things, in what order, and how often.",
    notes: [
      {
        title: "The verb comes second",
        text: "In a German sentence, the verb is always the second part. Often “ich” comes first: “Ich stehe um sieben auf.” But you can start with the time instead: “Um sieben stehe ich auf.” The verb stays in second place, so “ich” moves to after the verb. Both sentences mean the same thing.",
        examples: [p("Ich stehe um sieben auf", "I get up at seven"), p("Um sieben stehe ich auf", "At seven I get up"), p("Um elf gehe ich ins Bett", "I go to bed at eleven")],
      },
      {
        title: "Verbs that split in two",
        text: "Some verbs have a small front part that breaks off. Aufstehen (to get up) becomes “ich stehe … auf”: the main verb goes in second place, and “auf” goes to the very end. The same happens with einkaufen (to go shopping), fernsehen (to watch TV) and anrufen (to call). In a dictionary you find the whole verb: aufstehen, einkaufen, fernsehen, anrufen.",
        examples: [p("Ich stehe nie früh auf", "I never get up early"), p("Abends kaufe ich ein", "In the evening I go shopping"), p("Später rufe ich meine Mutter an", "Later I call my mother")],
      },
      {
        title: "Starting with a time word",
        text: "Words like morgens (in the morning), abends (in the evening), oft (often), manchmal (sometimes), zuerst (first), dann (then), danach (after that) and später (later) can start the sentence. Then the verb comes right after, and “ich” comes after the verb: “Manchmal gehe ich ins Fitnessstudio.” You can also put them later: “Ich koche jeden Tag.”",
        examples: [p("Manchmal gehe ich ins Fitnessstudio", "Sometimes I go to the gym"), p("Zuerst dusche ich", "First I take a shower"), p("Danach trinke ich einen Kaffee", "After that I drink a coffee")],
      },
    ],
    sounds: [
      { word: "Stehe", tip: "At the start of a word or word part, “st” sounds like “sht”: SHTAY-uh. The same in “Fitnessstudio”: FIT-ness-shtoo-dee-oh." },
      {
        word: "Frühstücke",
        tip: "For “ü”, say “ee” but round your lips as if you say “oo”. “St” is “sht” again: FREW-shtew-kuh, with both “ew” sounds made with round lips.",
      },
      {
        word: "Manchmal",
        tip: "The “ch” after “n” or “i” is not the “ch” in “church”. It is a soft hiss, like the “h” in “huge” said strongly: MAHN-h-mahl. The word “ich” has the same sound.",
      },
    ],
    regional: [
      {
        en: "Breakfast",
        spain: "Das Frühstück",
        latam: "Austria: das Frühstück · Switzerland: das Frühstück or das Zmorge",
        note: "Zmorge is Swiss German; in Swiss standard German “Frühstück” is fine too.",
      },
      {
        en: "The gym",
        spain: "Das Fitnessstudio",
        latam: "Austria and Switzerland: das Fitnesscenter (often just “das Fitness” in Switzerland)",
        note: "Everyone understands “Fitnessstudio”.",
      },
      {
        en: "I call my mother",
        spain: "Ich rufe meine Mutter an",
        latam: "Austria: Ich rufe meine Mutter an · Switzerland: Ich telefoniere meiner Mutter",
        note: "In Switzerland people often say “telefonieren” with “meiner”.",
      },
      { en: "To go grocery shopping", spain: "Einkaufen", latam: "Austria: einkaufen · Switzerland: einkaufen (in Swiss German “poschte”)" },
    ],
  },
  14: {
    intro: "Saying what you like, agreeing with a friend, and inviting someone out.",
    notes: [
      {
        title: "Gern: I like doing it",
        text: "To say you like doing something, use the normal verb and put gern after the verb (and after ich or du if they come after the verb). “Ich spiele Fußball” means “I play soccer”. “Ich spiele gern Fußball” means “I like playing soccer”. For something you don't like doing, put nicht before gern: “Ich esse nicht gern Fisch”. You can also use gern alone to say yes to an invitation: “Gern!” (Gladly!).",
        examples: [p("Ich höre gern Musik", "I like listening to music"), p("Ich spiele gern Fußball", "I like playing soccer"), p("Ich esse nicht gern Fisch", "I don't like eating fish"), p("Am Wochenende spiele ich gern Fußball", "On the weekend I like playing soccer")],
      },
      {
        title: "Mögen: I like it",
        text: "To say you like a thing, an animal or a person, use mögen with a noun. It is irregular: ich mag (I like), du magst (you like). For “I don't like”, use keine before a plural noun: “Ich mag keine Katzen”. Be careful: “Ich mag” (I like) is not “Ich möchte” (I would like), which you use to order at a café.",
        examples: [p("Ich mag Hunde", "I like dogs"), p("Magst du Katzen?", "Do you like cats?"), p("Ich mag keine Katzen", "I don't like cats")],
      },
      {
        title: "Gefallen: it pleases me",
        text: "Gefallen works the other way round. The thing you like comes first, and you are “mir” (to me). “Der Film gefällt mir” really means “The movie pleases me”. It works like “Mir ist kalt”, which you already know. Use it for things you see or try, like a movie or an apartment.",
        examples: [p("Der Film gefällt mir", "I like the movie"), p("Die Wohnung gefällt mir", "I like the apartment")],
      },
    ],
    sounds: [
      { word: "Ich mag", tip: "A g at the end of a word sounds like k, so “mag” is MAHK, with a long “ah”." },
      { word: "Gefällt mir", tip: "Stress the second part: guh-FELT. The ä sounds like the e in “bet”, and “mir” sounds like “meer”." },
      { word: "Zu", tip: "German z always sounds like “ts”, as in “cats”: TSOO. Same in “Zeit”: TSITE." },
    ],
    regional: [
      {
        en: "The bike",
        spain: "Das Fahrrad",
        latam: "Austria: das Fahrrad (also das Radl); Switzerland: das Velo",
        note: "In Switzerland “Velo” is the everyday word.",
      },
      { en: "Soccer", spain: "Fußball", latam: "Austria: Fußball; Switzerland: Fussball", note: "Switzerland never uses ß and always writes ss instead." },
      {
        en: "Bye! (to a friend)",
        spain: "Tschüss!",
        latam: "Austria: Servus! or Baba!; Switzerland: Tschau! or Ciao!",
        note: "In Austria “Servus” means both hi and bye among friends.",
      },
    ],
  },
  15: {
    intro: "Talking about the weather and the seasons, and saying dates and birthdays.",
    notes: [
      {
        title: "Weather uses es",
        text: "In German, weather sentences start with es (it), just like in English: “Es regnet” (It is raining), “Es schneit” (It is snowing), “Es ist kalt” (It is cold). The es does not point to anything; it is just there because the verb needs it. If you start with another word, like heute (today), the verb stays second and es moves after it: “Heute ist es kalt”, “Heute regnet es”.",
        examples: [p("Es regnet", "It is raining"), p("Es ist kalt", "It is cold"), p("Es schneit", "It is snowing"), p("Heute ist es warm", "Today it is warm")],
      },
      {
        title: "Dates use ordinals: am ersten Mai",
        text: "For dates, German uses “first, second, third” words. To say “on” a date, use am and add -ten to the number: am zehnten Mai. From twenty on, add -sten: am zwanzigsten Juli. A few are special: am ersten (1st), am dritten (3rd), am siebten (7th), am achten (8th). To say what today is, use der and -te: “Heute ist der fünfte Mai”. In writing, a dot after the number shows it is an ordinal: 5. Mai.",
        examples: [p("Am ersten Mai", "On May first"), p("Am dritten Juni", "On June third"), p("Am zwanzigsten Juli", "On July twentieth"), p("Heute ist der fünfte Mai", "Today is May fifth")],
      },
      {
        title: "The months",
        text: "The months are Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November and Dezember. They are all der words: der Mai, der Juni. To say “in” a month, use im: im Mai (in May), im Oktober (in October).",
        examples: [p("Im Mai", "In May"), p("Mein Lieblingsmonat ist Juni", "My favorite month is June"), p("Ich habe im Oktober Geburtstag", "My birthday is in October")],
      },
      {
        title: "War: the past of ist",
        text: "To talk about the past, change ist (is) to war (was). You already know it from “Das war lecker” (That was delicious). With gestern (yesterday) at the start, the verb comes second: “Gestern war es sehr heiß”.",
        examples: [p("Es ist heiß", "It is hot"), p("Gestern war es sehr heiß", "Yesterday it was very hot"), p("Das war lecker", "That was delicious")],
      },
    ],
    sounds: [
      { word: "Wetter", tip: "A German w sounds like an English v: VET-ter." },
      { word: "Juni", tip: "A German j sounds like an English y: YOO-nee. Juli is YOO-lee." },
      { word: "Geburtstag", tip: "A g at the end of a word sounds like a k, and the stress is in the middle: guh-BOORTS-tahk." },
    ],
    regional: [
      {
        en: "January",
        spain: "Januar",
        latam: "Jänner (Austria); Januar (Switzerland)",
        note: "In Austria you will hear and read Jänner, even on calendars and in the news.",
      },
      { en: "February", spain: "Februar", latam: "Februar; sometimes Feber (Austria)", note: "Feber is less common than Jänner, but you may hear it in Austria." },
      {
        en: "Happy birthday!",
        spain: "Alles Gute zum Geburtstag!",
        latam: "Alles Gute zum Geburtstag! (in Swiss German speech: Alles Gueti zum Geburtstag!)",
        note: "The standard phrase works everywhere; Swiss people often say it in their own dialect.",
      },
    ],
  },
  16: {
    intro: "Asking for a color and size, trying things on, and choosing between two things.",
    notes: [
      {
        title: "Passt mir, gefällt mir",
        text: "With passen (to fit) and gefallen (to please), the clothes are the subject, and the verb agrees with them. You add mir, which means “me” or “to me”. “Die Jacke passt mir” means “The jacket fits me”. “Das Kleid gefällt mir” means “The dress pleases me”, so “I like the dress”. For more than one thing, use passen and gefallen: “Die Schuhe passen mir”, “Die Schuhe gefallen mir”. To ask a customer, use Ihnen instead of mir. To ask a friend, use dir.",
        examples: [p("Die Hose passt mir gut", "The pants fit me well"), p("Das Kleid gefällt mir", "I like the dress"), p("Welche Jacke gefällt Ihnen?", "Which jacket do you like?"), p("Gefällt dir die Jacke?", "Do you like the jacket? (to a friend)")],
      },
      {
        title: "Bigger, cheaper, better",
        text: "To compare two things, add -er to the describing word, just like English: klein becomes kleiner, billig becomes billiger, schön becomes schöner. Some short words also get an umlaut: groß becomes größer. Two words change completely. Gut (good) becomes besser (better). Gern (gladly) becomes lieber (rather): “Ich nehme lieber das Hemd” means “I'd rather take the shirt”.",
        examples: [p("Haben Sie das eine Nummer größer?", "Do you have this one size bigger?"), p("Das ist billiger", "This is cheaper"), p("Das gefällt mir besser", "I like this one better"), p("Ich nehme lieber das Hemd", "I'd rather take the shirt")],
      },
      {
        title: "Sie in the shop",
        text: "Shop staff are strangers, so they say Sie to you, and you say Sie back. “Kann ich Ihnen helfen?” means “Can I help you?”. Ihnen is the form of Sie that goes with helfen, passen and gefallen. You answer with “Haben Sie…?” to ask for something. Save du for friends who shop with you.",
        examples: [p("Kann ich Ihnen helfen?", "Can I help you?"), p("Welche Größe tragen Sie?", "What size do you wear?"), p("Haben Sie das in Blau?", "Do you have this in blue?")],
      },
    ],
    sounds: [
      { word: "Größe", tip: "For ö, say “ay” but round your lips as if for “oo”. The ß is a sharp s: GRAY-seh, with no r sound." },
      { word: "Umkleidekabine", tip: "Say it in small parts: OOM-kly-deh-ka-bee-neh. “ei” sounds like “eye”, and “ie” is a long ee." },
      { word: "Gefällt", tip: "The ä sounds like the e in “bed”, and the stress is on the second part: ge-FELT." },
    ],
    regional: [
      {
        en: "Hello (when you walk into a shop)",
        spain: "Guten Tag",
        latam: "Grüß Gott (Austria), Grüezi (Switzerland)",
        note: "“Guten Tag” is understood everywhere.",
      },
      {
        en: "The size",
        spain: "Die Größe",
        latam: "Die Größe (Austria), die Grösse (Switzerland)",
        note: "Switzerland never writes ß. It writes ss instead, but the word sounds the same.",
      },
      {
        en: "A bag (for your shopping)",
        spain: "Die Tüte",
        latam: "Das Sackerl (Austria), das Säckli (Switzerland)",
        note: "At the checkout, staff may ask if you need one.",
      },
      { en: "A warm winter hat", spain: "Die Mütze", latam: "Die Haube (Austria), die Kappe (Switzerland)" },
    ],
  },
  17: {
    intro: "Booking a table, ordering politely, asking for things and paying.",
    notes: [
      {
        title: "Ich hätte gern: the polite way to order",
        text: "“Ich hätte gern …” means “I would like …”. Hätte comes from haben (to have), so word for word it is “I would have gladly”. It sounds softer and more polite than “Ich nehme …” (I'll have …). Gern comes right after hätte, and then the thing you want: “Ich hätte gern eine Suppe.” The waiter often asks the same way: “Was hätten Sie gern?” You may also hear gerne with an e. It means the same.",
        examples: [p("Ich hätte gern eine Suppe", "I would like a soup"), p("Ich hätte gern das Schnitzel", "I would like the schnitzel"), p("Was hätten Sie gern?", "What would you like?")],
      },
      {
        title: "Könnten Sie …? A polite request",
        text: "“Könnten Sie …?” means “Could you …?”. It is more polite than “Können Sie …?” (Can you …?). In a yes/no question, könnten comes first. The action word, like bringen (to bring), goes to the very end. Mir means “to me” or “me”. To ask for something for yourself, say “Könnte ich … haben?” (Could I have …?).",
        examples: [p("Könnten Sie mir die Karte bringen?", "Could you bring me the menu?"), p("Könnten Sie mir bitte Brot bringen?", "Could you bring me some bread, please?"), p("Könnte ich die Speisekarte haben?", "Could I have the menu?")],
      },
      {
        title: "Paying: Zahlen, bitte",
        text: "In Germany the waiter does not bring the bill on their own. You ask for it: “Zahlen, bitte” (literally “Pay, please”) or “Die Rechnung, bitte”. The waiter often asks “Zusammen oder getrennt?” (Together or separately?) and you pay at the table. When you pay, say the total you want to give, with the tip added. A tip of about 5 to 10 percent is usual. If the bill is 18 euros, you can give 20 and say “Zwanzig, bitte” or “Stimmt so” (Keep the change).",
        examples: [p("Zahlen, bitte", "The check, please"), p("Zusammen, bitte", "Together, please"), p("Zwanzig Euro, bitte. Stimmt so", "Twenty euros, please. Keep the change")],
      },
    ],
    sounds: [
      { word: "Könnten", tip: "For ö, say “eh” but round your lips as if for “oh”. Don't let it slide into plain “o”: KÖN-ten." },
      { word: "Zahlen", tip: "German z always sounds like ts, as in “cats”, and the ah is long: TSAH-len." },
      { word: "Nachtisch", tip: "ch after a is a rough sound in the back of the throat, like the ch in “Bach”. The sch is sh: NAKH-tish." },
    ],
    regional: [
      { en: "Dessert", spain: "Der Nachtisch", latam: "Austria: die Nachspeise. Switzerland: das Dessert", note: "Dessert is understood everywhere." },
      {
        en: "A bread roll",
        spain: "Das Brötchen",
        latam: "Austria: die Semmel. Switzerland: das Brötli",
        note: "In many restaurants a basket of bread or rolls costs extra.",
      },
      {
        en: "Schnitzel",
        spain: "Das Schnitzel (often pork)",
        latam: "Austria: das Schnitzel too; a Wiener Schnitzel is always veal",
        note: "In Germany a pork version is called “Schnitzel Wiener Art”.",
      },
      {
        en: "The tip",
        spain: "About 5 to 10 percent, said when you pay",
        latam: "Austria: the same. Switzerland: service is included, so people just round up a little",
      },
    ],
  },
  18: {
    intro: "Saying what hurts, how you feel, and getting help at the doctor's and the pharmacy.",
    notes: [
      {
        title: "Two ways to say what hurts",
        text: "Use tut weh (hurts) with the body part: “Mein Kopf tut weh” (My head hurts). For more than one thing, use tun weh: “Meine Füße tun weh” (My feet hurt). You can also start with mir (to me): “Mir tut der Rücken weh” (My back hurts). The verb still comes second. Or say “Ich habe … Schmerzen” (I have … pain): join the body part and Schmerzen into one word. Der Kopf becomes Kopfschmerzen (a headache), der Bauch becomes Bauchschmerzen (a stomachache). Die Schmerzen means pain.",
        examples: [p("Mein Kopf tut weh", "My head hurts"), p("Meine Füße tun weh", "My feet hurt"), p("Mir tut der Rücken weh", "My back hurts"), p("Ich habe Bauchschmerzen", "I have a stomachache")],
      },
      {
        title: "Sollen: what you are told to do",
        text: "Sollen means you are told to, or supposed to, do something. A doctor uses it to give instructions: “Sie sollen viel trinken” (You are to drink a lot). You can also pass on what the doctor said: “Du sollst viel trinken” (You should drink a lot, the doctor says). Sollen is the second element, and the other verb goes to the very end of the sentence. To a doctor or stranger it is “Sie sollen”. To a friend it is “du sollst”. To ask for instructions, say “Was soll ich tun?” (What should I do?).",
        examples: [p("Sie sollen viel trinken", "You should drink a lot"), p("Sie sollen im Bett bleiben", "You should stay in bed"), p("Du sollst viel trinken", "You should drink a lot (to a friend)"), p("Was soll ich tun?", "What should I do?")],
      },
      {
        title: "Die Apotheke and das Rezept",
        text: "In Germany you buy medicine at die Apotheke (the pharmacy), even simple pills for a headache. Supermarkets do not sell them. Many medicines need das Rezept (the prescription) from der Arzt or die Ärztin (the doctor). For the doctor, you usually need der Termin (an appointment) first. At the pharmacy, ask “Haben Sie etwas gegen …?” (Do you have something for …?).",
        examples: [p("Ich habe einen Termin um zehn", "I have an appointment at ten"), p("Ich habe ein Rezept", "I have a prescription"), p("Haben Sie etwas gegen Husten?", "Do you have something for a cough?")],
      },
    ],
    sounds: [
      { word: "Tut weh", tip: "The w is an English v sound, and “weh” rhymes with “say”: toot VAY." },
      {
        word: "Füße",
        tip: "For ü, say “ee” but keep your lips rounded as for “oo”. ß is a sharp s, like in “kiss”. Then a soft “uh” at the end: say “FEE-suh” with rounded lips.",
      },
      { word: "Kopfschmerzen", tip: "Say p and f together, like “pf” in “cupful”. Then “sch” is “sh” and z is “ts”: KOPF-shmer-tsen." },
    ],
    regional: [
      {
        en: "I have a cold",
        spain: "Ich bin erkältet",
        latam: "Austria: Ich bin verkühlt. Switzerland: Ich bin erkältet",
        note: "Everyone understands “Ich bin erkältet”.",
      },
      { en: "The doctor's office", spain: "Die Praxis", latam: "Austria: die Ordination. Switzerland: die Praxis" },
      { en: "The hospital", spain: "Das Krankenhaus", latam: "Austria and Switzerland: das Spital (also das Krankenhaus)" },
      { en: "Get well soon!", spain: "Gute Besserung!", latam: "Gute Besserung!", note: "The same in all three countries." },
    ],
  },
  19: {
    intro: "Saying what you have done today, what you have already done or not yet, and sharing news.",
    notes: [
      {
        title: "Haben + a word at the end",
        text: "To talk about the past in everyday speech, German uses haben plus a past form of the verb, called the participle. Haben changes with the person (ich habe, du hast, wir haben) and stands in second place. The participle goes to the very end of the sentence. The same German sentence can mean “I drank” or “I have drunk”: “Ich habe Kaffee getrunken”. A few verbs of movement use sein instead of haben: “Ich bin noch nie Ski gefahren”.",
        examples: [p("Ich habe Kaffee getrunken", "I drank coffee"), p("Was hast du heute gemacht?", "What did you do today?"), p("Wir haben letztes Jahr ein Haus gekauft", "We bought a house last year")],
      },
      {
        title: "ge- … -t or ge- … -en",
        text: "Regular participles start with ge- and end in -t: machen becomes gemacht, kaufen becomes gekauft, arbeiten becomes gearbeitet. Many common verbs end in -en instead, and some change their middle too: essen becomes gegessen, sehen becomes gesehen, finden becomes gefunden, trinken becomes getrunken. Learn these with the verb. Verbs ending in -ieren have no ge-: probiert.",
        examples: [p("Ich habe Brötchen gekauft", "I bought rolls"), p("Ich habe schon gegessen", "I have already eaten"), p("Ich habe eine neue Arbeit gefunden", "I found a new job")],
      },
      {
        title: "Schon, noch nicht, noch nie",
        text: "Schon means “already” or “yet” in a question. Noch nicht means “not yet”. Noch nie means “never (so far)”. They go in the middle of the sentence: after haben, often after a short word like den Film, and always before the participle at the end. To ask “ever”, add mal: “Hast du schon mal Sushi probiert?”",
        examples: [p("Ich habe noch nicht gefrühstückt", "I haven't had breakfast yet"), p("Hast du den Film schon gesehen?", "Have you seen the movie yet?"), p("Ich habe noch nie Sushi gegessen", "I have never eaten sushi")],
      },
    ],
    sounds: [
      { word: "gemacht", tip: "The “ch” after “a” is a soft scrape at the back of the throat, like the ch in “Bach”: ge-MAKHT." },
      { word: "gefrühstückt", tip: "For “ü”, say “ee” but round your lips as for “oo”. “st” sounds like “sht”: ge-FRÜ-shtükt." },
      { word: "freue", tip: "“eu” sounds like “oy” in “boy”: FROY-e. The same in “neue”: NOY-e." },
    ],
    regional: [
      {
        en: "A roll",
        spain: "Das Brötchen",
        latam: "Die Semmel (Austria), das Brötli or das Weggli (Switzerland)",
        note: "In the south of Germany you also hear die Semmel.",
      },
      {
        en: "I sat",
        spain: "Ich habe gesessen",
        latam: "Ich bin gesessen",
        note: "In Austria, Switzerland and southern Germany, sitzen, stehen and liegen use sein in the past.",
      },
      { en: "Breakfast", spain: "Das Frühstück", latam: "Das Frühstück (Austria), das Zmorge (Switzerland)", note: "Das Frühstück is understood everywhere." },
    ],
  },
  20: {
    intro: "Talking about plans and saying what you would like to do.",
    notes: [
      {
        title: "The present for the future",
        text: "German usually talks about plans with the normal present tense. A time word shows it's the future: morgen (tomorrow), am Wochenende (this weekend), nächste Woche (next week), im Sommer (in the summer). “Morgen fahre ich nach Berlin” means “Tomorrow I'm going to Berlin”. When the sentence starts with the time word, the verb still comes second and “ich” moves behind it: “Morgen fahre ich”, never “Morgen ich fahre”.",
        examples: [p("Morgen fahre ich nach Hamburg", "Tomorrow I'm going to Hamburg"), p("Am Wochenende besuche ich meine Eltern", "This weekend I'm visiting my parents"), p("Nächsten Monat fahre ich nach Italien", "Next month I'm going to Italy")],
      },
      {
        title: "Möchte or will?",
        text: "“Ich möchte” means “I would like”. It is a polite, soft wish. You already use it at the café: “Ich möchte einen Kaffee”. “Ich will” means “I want”. It is stronger, for something you really want: “Ich will gewinnen” (I want to win). Be careful: German “will” is not the English future “will”. It always means “want”. The forms: ich möchte, du möchtest, wir möchten; ich will, du willst, wir wollen. When you ask staff for something, say “Ich möchte”. “Ich will” can sound rude.",
        examples: [p("Ich möchte mehr reisen", "I would like to travel more"), p("Ich will Deutsch sprechen lernen", "I want to learn to speak German"), p("Was möchtest du machen?", "What would you like to do?")],
      },
      {
        title: "The second verb goes to the end",
        text: "With möchte or will, the action verb (reisen, fahren, lernen) goes to the very end of the sentence. Möchte or will stays in second place. Everything else goes in the middle: “Ich möchte im Sommer nach Italien fahren” (I would like to go to Italy in the summer).",
        examples: [p("Wir möchten nach Wien fahren", "We would like to go to Vienna"), p("Ich will nach Japan reisen", "I want to travel to Japan"), p("Ich möchte im Sommer nach Italien fahren", "I would like to go to Italy in the summer")],
      },
    ],
    sounds: [
      {
        word: "Möchte",
        tip: "For ö, say “eh” with your lips rounded as for “oh”. The ch after it is a soft hiss, like a strong h in “huge”, not the throaty sound in “Bach”: MÖ-hteh.",
      },
      { word: "Wien", tip: "w sounds like an English v, and ie is a long ee: VEEN." },
      { word: "Zug", tip: "z sounds like ts, as in “cats”, and the g at the end sounds like a k: TSOOK." },
    ],
    regional: [
      {
        en: "January",
        spain: "Der Januar",
        latam: "Der Jänner (Austria)",
        note: "Austrians say Jänner (YEN-er) in daily life. In Switzerland it's Januar, as in Germany.",
      },
      {
        en: "The vacation (holiday)",
        spain: "Der Urlaub",
        latam: "Die Ferien (Switzerland)",
        note: "In Germany and Austria, die Ferien is mostly school or university vacation.",
      },
      {
        en: "A train ticket",
        spain: "Die Fahrkarte, das Ticket",
        latam: "Das Billett (Switzerland)",
        note: "“Ein Ticket nach Hamburg, bitte” is understood everywhere.",
      },
      { en: "Hello (to a stranger)", spain: "Guten Tag", latam: "Grüß Gott (Austria), Grüezi (Switzerland)", note: "“Guten Tag” works everywhere too." },
    ],
  },
  21: {
    intro: "Saying what you did last weekend, where you were and how it was.",
    notes: [
      {
        title: "Perfekt: haben or sein + a past form at the end",
        text: "To talk about the past, German uses a helper verb plus a past form of the main verb (the Partizip). The helper (habe, hast, hat, haben or bin, bist, ist, sind) comes second. The past form goes to the very end. Most past forms start with ge-: machen becomes gemacht, essen becomes gegessen, schlafen becomes geschlafen. Most verbs use haben. Verbs of moving from place to place, like fahren and gehen, use sein: Ich bin nach Hamburg gefahren. Verbs that start with ver- or end in -ieren have no ge- (reserviert, probiert).",
        examples: [p("Ich habe Kaffee getrunken", "I drank coffee"), p("Er hat den ganzen Tag gearbeitet", "He worked all day"), p("Wir sind nach Hamburg gefahren", "We went to Hamburg")],
      },
      {
        title: "War and hatte: the short past of sein and haben",
        text: "For sein (to be) and haben (to have), Germans rarely use the Perfekt. They use the short forms war (was) and hatte (had). For sein: ich war, du warst, er/sie/es war, wir waren, Sie waren. For haben: ich hatte, du hattest, er/sie/es hatte, wir hatten, Sie hatten. Use them to say where you were and how it was.",
        examples: [p("Es war schön", "It was nice"), p("Wo warst du am Sonntag?", "Where were you on Sunday?"), p("Wir hatten viel Spaß", "We had a lot of fun")],
      },
      {
        title: "Time words and verb second",
        text: "Time words help you tell a story: gestern (yesterday), am Samstag (on Saturday), am Sonntagmorgen (on Sunday morning), am Abend (in the evening), zuerst (first), dann and danach (then, after that). You can put a time word first. The verb then stays in second place, so ich moves after it. The past form still goes to the end.",
        examples: [p("Am Samstag war ich im Kino", "On Saturday I was at the movies"), p("Zuerst habe ich gefrühstückt", "First I had breakfast"), p("Danach haben wir einen Spaziergang gemacht", "Then we went for a walk")],
      },
    ],
    sounds: [
      {
        word: "Gefrühstückt",
        tip: "For ü, say “ee” but round your lips as if to say “oo”. The “st” sounds like “sht”: ge-FRÜ-shtükt. Both ü sounds need rounded lips.",
      },
      { word: "Spaziergang", tip: "“Sp” at the start of a word sounds like “shp”, and “z” sounds like “ts”: shpa-TSEER-gahng." },
      { word: "Hatte", tip: "A double t means the “a” before it is short and quick, as in “hut”: HUT-teh. Compare the long “a” in war: VAHR." },
    ],
    regional: [
      {
        en: "I was at the movies",
        spain: "Ich war im Kino",
        latam: "Ich bin im Kino gewesen (common in Austria and Switzerland)",
        note: "In the south, people often use the Perfekt of sein too. Ich war im Kino is understood everywhere.",
      },
      { en: "The bike", spain: "Das Fahrrad", latam: "Das Rad or das Radl (Austria), das Velo (Switzerland)", note: "Fahrrad is understood everywhere." },
      { en: "Saturday", spain: "Der Samstag (in the north also der Sonnabend)", latam: "Der Samstag", note: "Samstag works in every German-speaking country." },
    ],
  },
  22: {
    intro: "Saying where you went, how you got there and when you came back.",
    notes: [
      {
        title: "Sein, not haben, for moving",
        text: "In Unit 19 you made the past with haben: “Ich habe gegessen”. Verbs that mean moving from one place to another use sein instead: ich bin, du bist, er/sie ist, wir sind. Sein comes second in the sentence, and the past form (gefahren, gegangen) goes to the very end. In a question, the form of sein comes first, or right after the question word.",
        examples: [p("Ich bin ins Kino gegangen", "I went to the movies"), p("Wir sind in die Stadt gefahren", "We went into town"), p("Wohin bist du gefahren?", "Where did you go?")],
      },
      {
        title: "Five verbs that take sein",
        text: "Learn these five: gehen → gegangen, fahren → gefahren, kommen → gekommen, fliegen → geflogen, bleiben → geblieben. Bleiben (to stay) does not move, but it still takes sein: “Ich bin zu Hause geblieben”. Use gehen for walking and for going out (ins Kino gehen), and fahren for any car, bus, train or bike. With ankommen (to arrive) and zurückkommen (to come back), the “ge” goes in the middle: angekommen, zurückgekommen.",
        examples: [p("Ich bin nach Wien geflogen", "I flew to Vienna"), p("Ich bin zu Hause geblieben", "I stayed home"), p("Wir sind spät angekommen", "We arrived late")],
      },
      {
        title: "Where to: nach, ins, in die, in den",
        text: "For cities and countries, use nach: nach Berlin, nach Mexiko. Going home is “nach Hause”, but being at home is “zu Hause”. For other places, use in, and the little word changes: der Park → in den Park, die Stadt → in die Stadt, das Kino → ins Kino. Compare where you are: im Park, in der Stadt, im Kino. For how you travel, use mit dem: mit dem Zug, mit dem Fahrrad. With die words it is mit der: mit der U-Bahn. On foot is “zu Fuß”.",
        examples: [p("Ich bin in den Park gegangen", "I went to the park"), p("Sie ist nach Hause gekommen", "She came home"), p("Ich bin mit dem Zug gefahren", "I went by train")],
      },
    ],
    sounds: [
      { word: "Zurückgekommen", tip: "z sounds like ts. For ü, say “ee” but round your lips as for “oo”. Stress the middle: tsoo-RÜK-geh-kom-men." },
      { word: "Angekommen", tip: "Stress the first part, an: AHN-geh-kom-men. Say the n and then a hard g, as in “an” + “get”." },
      { word: "Fahrrad", tip: "The h is silent and just makes the a long. Say both parts, with a sharp t at the end: FAHR-raht." },
    ],
    regional: [
      { en: "The bike", spain: "Das Fahrrad", latam: "Das Fahrrad, das Radl (Austria); das Velo (Switzerland)", note: "Everyone understands Fahrrad." },
      {
        en: "I stayed home",
        spain: "Ich bin zu Hause geblieben",
        latam: "Ich bin daheim geblieben (Austria, Switzerland)",
        note: "Daheim is also common in southern Germany.",
      },
      {
        en: "I sat",
        spain: "Ich habe gesessen",
        latam: "Ich bin gesessen",
        note: "In Austria, Switzerland and southern Germany, sitzen (to sit) and stehen (to stand) also take sein.",
      },
      { en: "On foot", spain: "Zu Fuß", latam: "Zu Fuß (Austria); zu Fuss (Switzerland)", note: "Switzerland does not use ß. It always writes ss." },
    ],
  },
  23: {
    intro: "Telling the story of a trip, step by step, and saying what went wrong.",
    notes: [
      {
        title: "Zuerst, dann, danach, am Ende",
        text: "These words put your story in order: zuerst (first), dann (then), danach (after that), am Ende (in the end). When one of them starts the sentence, the verb still comes second, so “wir” moves after the verb: “Zuerst sind wir…”, not “Zuerst wir sind…”. The past form, like angekommen or gesucht, goes to the very end.",
        examples: [p("Zuerst sind wir spät angekommen", "First we arrived late"), p("Dann haben wir den Koffer gesucht", "Then we looked for the suitcase"), p("Am Ende war alles gut", "In the end everything was fine")],
      },
      {
        title: "Haben or sein?",
        text: "In one story you often need both. Use sein when you move from one place to another, or when you stay: geflogen (flown), gefahren (gone, driven), angekommen (arrived), geschwommen (swum), geblieben (stayed). Most other verbs use haben: gebucht (booked), gemacht (made, done), besichtigt (toured), geregnet (rained). Learn each verb with its helper: “ist geflogen”, “hat gebucht”.",
        examples: [p("Wir sind geflogen und haben ein Hotel gebucht", "We flew and booked a hotel"), p("Wir sind eine Woche geblieben", "We stayed a week"), p("Wir haben viele Fotos gemacht", "We took lots of photos")],
      },
      {
        title: "When things go wrong: leider, aber, plötzlich",
        text: "Leider (unfortunately) and plötzlich (suddenly) can start a sentence, and then the verb comes right after them: “Leider hat es geregnet”. Aber (but) is different: it joins two sentences and does not move the verb. For haben and sein, stories usually use the short past forms hatte (had) and war (was): “Der Zug hatte Verspätung” means “The train was late” (word for word: “had a delay”).",
        examples: [p("Leider hat es geregnet", "Unfortunately it rained"), p("Es war toll, aber der Koffer ist nicht angekommen", "It was great, but the suitcase didn't arrive"), p("Der Zug hatte Verspätung", "The train was late"), p("Plötzlich war ich krank", "Suddenly I was sick")],
      },
    ],
    sounds: [
      { word: "Verspätung", tip: "The v sounds like f, the sp sounds like “shp”, and ä is like the “e” in “bed” but longer: fair-SHPAY-toong." },
      { word: "Plötzlich", tip: "For ö, say “eh” with your lips rounded as if to whistle. The ch at the end is a soft hiss, like a cat: PLEHTS-likh (no English r)." },
      { word: "Angekommen", tip: "Stress the first part, an, not the ge in the middle: AHN-geh-kom-en." },
    ],
    regional: [
      {
        en: "The vacation",
        spain: "Der Urlaub",
        latam: "Der Urlaub (Austria), die Ferien (Switzerland)",
        note: "In Germany, die Ferien are mostly school or university holidays.",
      },
      {
        en: "I was in Spain",
        spain: "Ich war in Spanien",
        latam: "Ich bin in Spanien gewesen",
        note: "Austrians and Swiss often use the Perfekt even for “was”. Both are correct everywhere.",
      },
      {
        en: "I sat on the beach",
        spain: "Ich habe am Strand gesessen",
        latam: "Ich bin am Strand gesessen",
        note: "In Austria, Switzerland and southern Germany, sitzen, stehen and liegen use sein.",
      },
      {
        en: "The ticket",
        spain: "Die Fahrkarte, das Ticket",
        latam: "Der Fahrschein (Austria), das Billett (Switzerland)",
        note: "“Ticket” is understood everywhere.",
      },
    ],
  },
  24: {
    intro: "Talking about your childhood and comparing then and now.",
    notes: [
      {
        title: "War and hatte: was and had",
        text: "For most verbs, spoken German uses the perfect tense you already know: “Ich bin in einem Dorf aufgewachsen”, “Wir haben oft draußen gespielt”. But sein (to be) and haben (to have) usually use a short past form instead: war (was) and hatte (had). The ich form and the er/sie/es form are the same: ich war, er war, ich hatte, sie hatte (not “er wart” or “sie hattet”). For wir, add -en: wir waren, wir hatten. To a friend: du warst, du hattest.",
        examples: [p("Als Kind war ich sehr schüchtern", "As a child I was very shy"), p("Wir hatten einen Hund", "We had a dog"), p("Die Schule war weit weg", "School was far away")],
      },
      {
        title: "Konnte, musste, durfte: could, had to, was allowed to",
        text: "Können, müssen and dürfen also use a short past form. They lose the dots on the vowel and add -te: können becomes konnte (could), müssen becomes musste (had to), dürfen becomes durfte (was allowed to). Again, ich and er/sie/es are the same. As in the present, the second verb goes to the very end of the sentence, in its basic form.",
        examples: [p("Ich konnte schon früh schwimmen", "I could swim at an early age"), p("Ich musste jeden Tag früh aufstehen", "I had to get up early every day"), p("Ich durfte nicht lange fernsehen", "I wasn't allowed to watch TV for long")],
      },
      {
        title: "Früher, jetzt and als Kind",
        text: "Früher means “in the past” or “before”, and it pairs nicely with jetzt (now) or heute (today) to compare. Als Kind means “as a child” or “when I was a child”. If you start a sentence with one of these words, the verb still comes second, so ich moves after the verb: “Früher habe ich…”, “Jetzt wohne ich…”, “Als Kind war ich…”.",
        examples: [p("Früher habe ich in einem Dorf gewohnt", "I used to live in a village"), p("Jetzt wohne ich in der Stadt", "Now I live in the city"), p("Früher war alles ruhiger", "Everything used to be quieter")],
      },
    ],
    sounds: [
      { word: "Früher", tip: "Say “ee” with your lips rounded as for “oo”. The h is silent and -er is a soft “uh”: FREE-uh, with round lips." },
      { word: "Schüchtern", tip: "sch is “sh”, ü is “ee” with round lips, and ch is a soft hiss, like a cat: SHEE(h)-tern, with a light hiss after the vowel." },
      { word: "Aufgewachsen", tip: "au is “ow” as in “how”, w is an English v, and chs sounds like “ks”: OWF-ge-vak-sen." },
    ],
    regional: [
      {
        en: "I was (in speech)",
        spain: "Ich war",
        latam: "Ich bin gewesen (Austria and Switzerland)",
        note: "In Austria, Switzerland and southern Germany, people often use the perfect tense even for sein. Both are correct, and everyone understands “ich war”.",
      },
      { en: "Primary school", spain: "Die Grundschule", latam: "Die Volksschule (Austria); die Primarschule (Switzerland)" },
      { en: "To watch TV", spain: "fernsehen", latam: "fernsehen or fernschauen (Austria); fernsehen (Switzerland)" },
      { en: "A bike", spain: "Das Fahrrad", latam: "Das Fahrrad or das Radl (Austria); das Velo (Switzerland)", note: "“Das Fahrrad” is understood everywhere." },
    ],
  },
  25: {
    intro: "Making phone calls, leaving messages, booking appointments, and getting things done at the post office and bank.",
    notes: [
      {
        title: "Polite requests with Sie",
        text: "To ask politely, start with “Könnten Sie …?” (Could you …?). It is a question, so the verb comes first, and the action word goes to the very end: “Könnten Sie mir das bitte erklären?” To say what you want, use “Ich hätte gern …” (I would like …). It means the same as “Ich möchte …”, and both are polite. For a polite request with Sie, put the verb first, then Sie: “Bitte rufen Sie mich zurück.” Some verbs split in two: zurückrufen (to call back) becomes “rufen … zurück”, and the small part goes to the end.",
        examples: [p("Könnten Sie mir das bitte erklären?", "Could you explain that to me, please?"), p("Könnten Sie ihr etwas ausrichten?", "Could you give her a message?"), p("Ich hätte gern einen Termin", "I'd like an appointment"), p("Bitte rufen Sie mich zurück", "Please call me back")],
      },
      {
        title: "On the phone: Hier spricht …",
        text: "In Germany, people often answer the phone with their last name or the name of the office: “Praxis Dr. Weber, guten Tag.” When you call, say who you are with “Hier spricht …” or “Hier ist …” (This is …). “Hier spricht …” or “Hier ist …” sounds more natural on the phone than “Ich bin …”. To ask for someone, say “Kann ich bitte mit Frau Becker sprechen?” Mit means “with”, and sprechen goes to the end. Use Frau (Ms.) for a woman and Herr (Mr.) for a man, with the last name.",
        examples: [p("Guten Tag, hier spricht Anna Meyer", "Hello, this is Anna Meyer"), p("Hier ist Tom Müller", "This is Tom Müller"), p("Kann ich bitte mit Frau Becker sprechen?", "Could I speak to Ms. Becker, please?"), p("Einen Moment, ich verbinde Sie", "One moment, I'll put you through")],
      },
      {
        title: "Appointments: am Montag um zehn Uhr",
        text: "Der Termin (the appointment) becomes einen Termin after “Ich hätte gern”, just like “Ich hätte gern einen Tee”. For the day, use am: am Montag, am Freitag. For the time, use um: um zehn Uhr. Put the day first, then the time: “am Montag um zehn Uhr”. Remember, in a statement the verb is always second: “Am Montag habe ich Zeit.”",
        examples: [p("Ich hätte gern einen Termin", "I'd like an appointment"), p("Am Montag um zehn Uhr", "On Monday at ten o'clock"), p("Hätten Sie am Montag Zeit?", "Do you have time on Monday?"), p("Um zehn Uhr passt gut", "Ten o'clock works well")],
      },
    ],
    sounds: [
      { word: "Spricht", tip: "At the start of a word, “sp” sounds like “shp”. The “ch” after “i” is a soft hiss, like the “h” in “huge”: SHPRIKHT." },
      {
        word: "Nachricht",
        tip: "Two different “ch” sounds! After “a”, it is a rough sound from the back of the throat, like clearing it gently. After “i”, it is the soft hiss again: NAKH-rikht.",
      },
      { word: "Zurück", tip: "“z” sounds like “ts” in “cats”. For “ü”, say “ee” but round your lips like “oo”: tsoo-REWK." },
    ],
    regional: [
      {
        en: "Hello (on the phone or at the counter)",
        spain: "Guten Tag",
        latam: "Austria: Grüß Gott; Switzerland: Grüezi",
        note: "“Guten Tag” is understood everywhere.",
      },
      {
        en: "Two (when giving a phone number)",
        spain: "zwei, often zwo",
        latam: "Austria and Switzerland: zwei",
        note: "On the phone, many Germans say “zwo” so that zwei and drei don’t sound alike.",
      },
      {
        en: "The cell phone",
        spain: "das Handy",
        latam: "Austria: das Handy; Switzerland: das Handy or das Natel",
        note: "Natel is an older Swiss word, still heard today.",
      },
      { en: "The package", spain: "das Paket", latam: "Austria: das Paket (casually: das Packerl); Switzerland: das Paket" },
    ],
  },
  26: {
    intro: "Telling a friend or a stranger where to go, giving advice, and following a recipe.",
    notes: [
      {
        title: "Commands: du and Sie",
        text: "To tell a friend what to do, start from the du form and drop the -st ending and the word du: du gehst becomes “Geh!”, du machst becomes “Mach!”. Verbs that change e to i keep the i: du nimmst becomes “Nimm!”, du gibst becomes “Gib!”. To a stranger, staff or an older person, use Sie. Keep the whole verb first and put Sie right after it: “Gehen Sie geradeaus!” Add bitte to sound friendly. You may also hear an extra -e, as in “Gehe” or “Mache”. It means the same thing.",
        examples: [p("Geh geradeaus und dann links", "Go straight and then left (to a friend)"), p("Gehen Sie bitte geradeaus", "Please go straight ahead (polite)"), p("Nimm die zweite Straße rechts", "Take the second street on the right (to a friend)")],
      },
      {
        title: "Advice with du solltest",
        text: "“Du solltest…” means “You should…”. It works like “Du sollst…” from the health unit. Solltest is the second element, and the main verb goes to the very end. To a stranger or someone older, say “Sie sollten…”. You can also give friendly advice with a simple du command: “Trink viel Wasser.”",
        examples: [p("Du solltest mehr schlafen", "You should sleep more"), p("Du solltest zum Arzt gehen", "You should go to the doctor"), p("Sie sollten mehr Sport machen", "You should exercise more (polite)")],
      },
      {
        title: "Two-part verbs in commands",
        text: "Some verbs have a small front part, like an (anmachen, to turn on) or um (umrühren, to stir). In a command, the verb goes first and the small part goes to the end of the sentence. This works with du and with Sie. (A word like bitte can come before the verb.)",
        examples: [p("Mach den Herd an", "Turn on the stove"), p("Rühr alles gut um", "Stir everything well"), p("Bitte füllen Sie das Formular aus", "Please fill out the form")],
      },
    ],
    sounds: [
      { word: "Straße", tip: "St at the start of a word sounds like “sht”, and ß is a sharp s: SHTRAH-seh." },
      { word: "Geradeaus", tip: "Four parts, stress on the last one, and au sounds like “ow” in “now”: guh-rah-deh-OWSS." },
      { word: "Zwiebel", tip: "Z is a ts sound, w sounds like v, and ie is a long “ee”: TSVEE-bel." },
    ],
    regional: [
      { en: "The traffic light", spain: "Die Ampel", latam: "Die Ampel (Austria); das Lichtsignal (Switzerland)", note: "Die Ampel is understood everywhere." },
      {
        en: "The onion",
        spain: "Die Zwiebel",
        latam: "Der Zwiebel (Austria, often); die Zwiebel (Switzerland)",
        note: "Same word, but many Austrians make it masculine.",
      },
      {
        en: "The pasta",
        spain: "Die Nudeln",
        latam: "Die Nudeln (Austria); die Teigwaren (Switzerland)",
        note: "In Swiss shops and on menus you will often read Teigwaren.",
      },
    ],
  },
  27: {
    intro: "Giving your opinion, agreeing and disagreeing, and comparing things.",
    notes: [
      {
        title: "Giving your opinion",
        text: "“Ich finde” + a thing + a describing word gives your opinion: “Ich finde den Film gut”. After “finde”, der changes to den, just like after “Ich nehme” (Ich nehme den Salat). Die and das stay the same. “Ich glaube, …” (I think, I believe) is followed by a normal sentence: “Ich glaube, das ist zu teuer”. For a stronger opinion, start with “Meiner Meinung nach” (In my opinion). Then the verb comes right after it, in second place: “Meiner Meinung nach ist das zu teuer”.",
        examples: [p("Ich finde den Film gut", "I think the movie is good"), p("Ich glaube, das ist zu teuer", "I think that's too expensive"), p("Meiner Meinung nach ist das Buch langweilig", "In my opinion, the book is boring")],
      },
      {
        title: "Comparing: größer als, so … wie, lieber",
        text: "To say “more”, add -er to the describing word: schön, schöner; schnell, schneller; ruhig, ruhiger. Some short words also get an umlaut: groß, größer. “Als” means “than”: “Das Kino ist größer als das Café”. When two things are the same, use “so … wie” (as … as), or “genauso … wie” (just as … as). “Gern” is special: gern (like to), lieber (would rather), am liebsten (like most of all).",
        examples: [p("Der Zug ist schneller als der Bus", "The train is faster than the bus"), p("Der Park ist genauso schön wie der See", "The park is just as nice as the lake"), p("Ich gehe lieber ins Café", "I'd rather go to the cafe"), p("Am liebsten gehe ich am Fluss spazieren", "Most of all I like to walk by the river")],
      },
      {
        title: "Agreeing and disagreeing",
        text: "To agree, say “Das stimmt” (That's right) or “Das finde ich auch” (I think so too). “Da hast du recht” is for a friend; to a stranger or someone you call Sie, say “Da haben Sie recht”. To disagree politely, say “Da bin ich anderer Meinung” (I disagree). “Das stimmt nicht” (That's not right) is more direct, so use it with care.",
        examples: [p("Ja, das stimmt", "Yes, that's right"), p("Da haben Sie recht", "You're right about that (polite)"), p("Da bin ich anderer Meinung", "I disagree")],
      },
    ],
    sounds: [
      {
        word: "Größer",
        tip: "For ö, say the “ay” in “say” with your lips rounded as if for “oo”. The ß is a sharp s, and the end is a soft “uh”: GRAY-suh, with the first vowel rounded and no hard r.",
      },
      { word: "Am liebsten", tip: "The b at the end of a syllable sounds like p, and ie is a long ee: am LEEP-stun." },
      { word: "Glaube", tip: "au sounds like the “ow” in “cow”, and the last e is a soft “uh”: GLOW-buh." },
    ],
    regional: [
      { en: "Bigger", spain: "Größer", latam: "Austria: größer; Switzerland: grösser", note: "Switzerland doesn't use ß. It always writes ss instead." },
      {
        en: "A café",
        spain: "Das Café",
        latam: "Austria: das Kaffeehaus (in Vienna); Switzerland: das Café",
        note: "A Viennese Kaffeehaus is a classic café where people sit for hours.",
      },
      { en: "Great! (casual)", spain: "Super! / Toll!", latam: "Austria: Leiwand! (in Vienna); Switzerland: Mega!", note: "“Super” works everywhere." },
    ],
  },
  28: {
    intro: "Giving reasons with weil (because), and saying what you think, hope and know with dass (that).",
    notes: [
      {
        title: "Weil and dass send the verb to the end",
        text: "In a normal sentence the verb is the second element: “Ich bin müde.” But after weil (because) or dass (that), the verb jumps to the very end: “weil ich müde bin”. If there are two verbs, the one that changes for the person (bin, habe, muss, ist) goes last of all: “weil ich arbeiten muss”, “weil es geregnet hat”. Tip: say the weil part, then wait for the verb as your last word.",
        examples: [p("Ich bleibe zu Hause, weil ich müde bin", "I'm staying home because I'm tired"), p("Ich lerne Deutsch, weil ich in Berlin arbeite", "I'm learning German because I work in Berlin"), p("Wir sind geblieben, weil es geregnet hat", "We stayed because it rained"), p("Weil ich arbeiten muss", "Because I have to work")],
      },
      {
        title: "A comma before weil and dass",
        text: "In German, always write a comma before weil and dass. In English we often skip it, but German needs it every time. When you speak, make a tiny pause there. To answer a question with “Warum?” (Why?), you can start with “Weil…” on its own, and the verb still goes last.",
        examples: [p("Ich komme nicht, weil ich krank bin", "I'm not coming because I'm sick"), p("Warum warst du nicht da? Weil ich keine Zeit hatte", "Why weren't you there? Because I had no time"), p("Es ist schön, dass du hier bist", "It's nice that you're here")],
      },
      {
        title: "Dass after think, hope, know and hear",
        text: "Use dass after words like glauben (to think, to believe), finden (to think, about an opinion), hoffen (to hope), wissen (to know) and hören (to hear). English often drops “that”, but here German keeps dass, and the verb goes to the end. Careful: dass (that, with ss) is not das (the, that one). In everyday speech you can also leave out dass, like in Unit 27: “Ich glaube, das ist zu teuer.” Then the verb stays in second place.",
        examples: [p("Ich glaube, dass es morgen regnet", "I think it will rain tomorrow"), p("Ich hoffe, dass du kommst", "I hope you're coming"), p("Ich weiß, dass du viel arbeitest", "I know you work a lot"), p("Ich habe gehört, dass das Café neu ist", "I heard that the café is new")],
      },
    ],
    sounds: [
      { word: "Weil", tip: "The w is an English v, and ei sounds like the English word “eye”: it sounds just like “vile”." },
      { word: "Dass", tip: "A short a, like the u in “bus”: “duss”. Das (the) sounds exactly the same, so only the spelling is different." },
      { word: "Weiß", tip: "The w is a v and ß is a sharp s: it sounds like English “vice”." },
    ],
    regional: [
      {
        en: "I know that…",
        spain: "Ich weiß, dass…",
        latam: "Ich weiß, dass… (Switzerland writes: Ich weiss, dass…)",
        note: "Swiss German writing never uses ß; it always writes ss instead. The sound is the same.",
      },
      {
        en: "I'm staying home",
        spain: "Ich bleibe zu Hause",
        latam: "Ich bleibe zu Hause (often written zuhause in Austria and Switzerland)",
        note: "Both spellings are correct; Germany usually writes two words.",
      },
      {
        en: "The café",
        spain: "Das Café",
        latam: "Das Café (in Austria also das Kaffeehaus)",
        note: "A Viennese Kaffeehaus is a traditional café where people sit for hours with coffee and a newspaper.",
      },
    ],
  },
  29: {
    intro: "Asking someone to repeat, describing a word you don't know, and filler words that give you time to think.",
    notes: [
      {
        title: "Asking to repeat",
        text: "When you don't understand, just ask. To a stranger, staff or an older person, say “Können Sie das bitte wiederholen?” (Sie). To a friend, say “Kannst du das bitte wiederholen?” (du). Short forms work with everyone: “Noch mal, bitte” (Once more, please), “Wie bitte?” (Sorry?) and “Etwas langsamer, bitte” (A bit slower, please). Avoid a plain “Was?” (What?), because it can sound rude.",
        examples: [p("Können Sie das bitte wiederholen?", "Could you repeat that, please? (polite)"), p("Kannst du das bitte wiederholen?", "Could you repeat that, please? (to a friend)"), p("Noch mal, bitte", "Once more, please")],
      },
      {
        title: "Talking around a word",
        text: "Can't find a word? Describe it. Say what it is for with “ein Ding zum …” plus an action word. After “zum”, the action word starts with a capital letter, because it works like a noun: zum Öffnen (for opening), zum Kochen (for cooking). Or say what it is like: “Es ist wie ein Stuhl” (It's like a chair). Use “wie eine” for die words: “Es ist wie eine Lampe”. And remember: das Ding (the thing), das Wort (the word).",
        examples: [p("Das ist ein Ding zum Öffnen", "It's a thing for opening"), p("Man braucht das zum Kochen", "You need it for cooking"), p("Es ist wie ein Stuhl", "It's like a chair")],
      },
      {
        title: "Filler words buy time",
        text: "Germans use small words to think out loud: “Also …” (So …), “Mal sehen …” (Let's see …), “Moment” (Wait). Careful: German “also” means “so” or “well”, not “too”. For “too”, German says “auch”. After “Also” and a short pause, the sentence goes on as normal: “Also, ich esse gern Pizza.”",
        examples: [p("Also, ich esse gern Pizza", "So, I like eating pizza"), p("Mal sehen ...", "Let's see ..."), p("Einen Moment, bitte", "One moment, please")],
      },
    ],
    sounds: [
      { word: "Können", tip: "For ö, say “eh” with your lips rounded as for “oo”, and keep it short: KEH-nen. No r sound." },
      { word: "Wiederholen", tip: "The w sounds like an English v, and the stress is on “hoh”: vee-der-HOH-len." },
      { word: "Zum", tip: "German z is always “ts”, like the end of “cats”: tsoom. So “zum Öffnen” is tsoom EFF-nen, with rounded lips on the first vowel." },
    ],
    regional: [
      { en: "Sorry? / Pardon?", spain: "Wie bitte?", latam: "Wie bitte? (in Austria often just “Bitte?”)", note: "A plain “Was?” (What?) sounds rude everywhere." },
      {
        en: "Let's see …",
        spain: "Mal sehen …",
        latam: "Schauen wir mal … / Mal schauen …",
        note: "“Schauen” (to look) is the usual word in Austria and Switzerland, and in the south of Germany too.",
      },
      {
        en: "A bottle opener",
        spain: "Der Flaschenöffner",
        latam: "Der Flaschenöffner",
        note: "Same word everywhere. If you forget it, “ein Ding zum Flaschenöffnen” works in every country.",
      },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
