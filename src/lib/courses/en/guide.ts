import type { Guide, Phrase } from "@/lib/course/types";

/** The unit guides (grammar, sounds, American and British English) and the "good to know" notes. Added unit by unit with the drafter. */

const p = (es: string, en: string): Phrase => ({ es, en });
export const guides: Record<number, Guide> = {
  1: {
    intro: "Saying hello, your name, where you're from, and asking how someone is.",
    notes: [
      {
        title: "I'm = I am",
        text: "“I'm” is the short form of “I am”. In everyday speech, Americans almost always say “I'm”. Use it for your name, your country and how you feel. Always say the “I”: English sentences need a subject, so “From Brazil” alone is only a short answer.",
        examples: [p("I'm Sam", "My name is Sam"), p("I'm from Brazil", "My country is Brazil"), p("I'm tired", "I feel tired")],
      },
      {
        title: "Questions with “are you”",
        text: "To ask a question, put the question word first, then “are you”: “Where are you from?”, “How are you?”. For a name, say “What's your name?” (“What's” = “What is”). “And you?” is a short way to ask the same question back. Let your voice go down at the end of these questions, and up on “And you?”.",
        examples: [p("Where are you from?", "Asking someone's country"), p("How are you?", "Asking how someone feels"), p("What's your name?", "Asking someone's name")],
      },
      {
        title: "Polite and friendly",
        text: "English has only one “you”, for friends and for strangers. To be polite, add “please” and “thanks”, and use “Could you…?” for requests. In shops and hotels, staff may say “sir” to a man and “ma'am” to a woman. “Hi” and “See you later” are friendly; “Hello”, “Good morning” and “Goodbye” are a little more formal and work everywhere.",
        examples: [p("Good morning, ma'am", "A polite greeting to a woman"), p("Thanks", "A short thank you"), p("Nice to meet you", "A polite thing to say after you meet")],
      },
    ],
    sounds: [
      { word: "Hello", tip: "Say the h: a soft push of air, like you fog up a glass. Not silent, not rough from the throat: heh-LOH." },
      { word: "Thanks", tip: "Put the tip of your tongue between your teeth and blow: th. Not “tanks”, “sanks” or “fanks”." },
      {
        word: "Meet",
        tip: "A long ee, like in “sheep”. English also has a short i, like in “ship”. You'll practice “ship / sheep” later; for now, make “meet” long.",
      },
    ],
    regional: [
      {
        en: "I feel well (answer to “How are you?”)",
        spain: "I'm good, thanks",
        latam: "I'm fine, thanks / I'm well",
        note: "Both are fine everywhere. Americans very often say “I'm good” or just “Good, you?”.",
      },
      { en: "A friendly hello", spain: "Hi / Hey", latam: "Hiya / All right?", note: "In the US, “Hey, how's it going?” is a very common casual hello." },
      {
        en: "A friendly goodbye",
        spain: "See you later / Bye",
        latam: "See you later / Cheers",
        note: "Americans often say “See ya!” or “Bye!”, and “Have a good one!” in shops.",
      },
    ],
  },
  2: {
    intro: "How to order a drink and food, ask the price, and pay. You'll see how “I'd like” and “Can I have…?” work, when to say “a” or “an”, and how to make the key sounds clear.",
    notes: [
      {
        title: "I'd like and Can I have…?: polite orders",
        text: "“I'd like” is short for “I would like”. It's softer and more polite than “I want”. “Can I have…?” is another friendly way to order. Add “please” at the end and you're always polite. You may hear staff say “sir” or “ma'am”. That's just politeness, and you don't need to say it back. For other requests, “Could you…?” is extra polite, but for ordering, “I'd like” and “Can I have…?” are perfect.",
        examples: [p("I'd like a coffee, please", "A polite order"), p("Can I have a tea?", "Another polite way to order"), p("Can I pay by card?", "A polite question about paying")],
      },
      {
        title: "A or an?",
        text: "Use “a” before a consonant sound: a coffee, a tea, a sandwich. Use “an” before a vowel sound (a, e, i, o, u): an orange juice, an egg sandwich. It's about the sound, not the letter. “A” and “an” are only for one thing. For water, say “a glass of water”.",
        examples: [p("A sandwich", "One sandwich"), p("An orange juice", "An before a vowel sound"), p("A glass of water, please", "Asking for water")],
      },
      {
        title: "Is or are for prices?",
        text: "For one thing, use “is” and “it's”: “How much is it?” “It's four dollars.” For more than one thing, add -s to the word and use “are” and “they're”: “How much are the cookies?” “They're two dollars.” Prices take -s too: one dollar, four dollars.",
        examples: [p("How much is a coffee?", "The price of one thing"), p("How much are the cookies?", "The price of many things"), p("They're two dollars", "A price for many things")],
      },
    ],
    sounds: [
      {
        word: "I'd like a coffee",
        tip: "“I'd” sounds like the word “eyed”: one sound with a soft d. Don't say “I-de”. The “a” is a short, weak “uh”, not “ah” or “ay”: eyed-like-uh-KAW-fee.",
      },
      {
        word: "Coffee, water",
        tip: "Stress the first part and keep the second short: KAW-fee, WAH-ter. In everyday American speech, the t in “water” sounds like a quick, soft d: WAH-der.",
      },
      {
        word: "Cookies, dollars, drinks",
        tip: "Always say the final s. Your language may drop it or make it soft, but in English it tells people there's more than one. After k it's a clear hiss: drinks. After most other sounds it buzzes like a z: COOK-eez, DAH-lerz.",
      },
    ],
    regional: [
      {
        en: "Asking to order (everyday)",
        spain: "Can I get a coffee?",
        latam: "Can I have a coffee?",
        note: "Americans often say “Can I get…?” at a café counter. “Can I have…?” and “I'd like…” work everywhere.",
      },
      {
        en: "The paper with the price at a restaurant",
        spain: "The check",
        latam: "The bill",
        note: "In the US, “Check, please” at a table. At a café counter you just pay and ask for the receipt.",
      },
      { en: "A sweet snack", spain: "A cookie", latam: "A biscuit", note: "In the US, a “biscuit” is a soft bread roll, not a sweet snack." },
      { en: "Food you take with you", spain: "To go", latam: "Takeaway", note: "In the US, servers often ask “For here or to go?”" },
      { en: "Giving something to someone", spain: "Here you go", latam: "Here you are", note: "Both are fine. Americans say “Here you go” a lot in everyday speech." },
    ],
  },
  3: {
    intro: "Asking where places are, following simple directions, and taking the bus or train.",
    notes: [
      {
        title: "Where's…? or Is there…?",
        text: "“Where's” is short for “where is”. Use “Where's the…?” when you know the place is there: the station, the hotel. Use “Is there a…?” when you don't know if there is one: “Is there a pharmacy near here?” The answer is often “There's a…” (there is) or “It's…” (it is).",
        examples: [p("Where's the station?", "Asking for the station"), p("Is there a pharmacy near here?", "Looking for a pharmacy close by"), p("There's a bank near here", "A bank is close by")],
      },
      {
        title: "Giving directions",
        text: "Directions start with the action word, with no “you”: “Turn left”, “Go straight ahead”. They're short and clear, not rude. To say where a place is, use “on” for a side or a street (on the left, on Main Street) and “at” for a point where you turn (at the bank).",
        examples: [p("Turn left at the bank", "Turn left when you get to the bank"), p("It's on the right", "You'll see it on your right"), p("The bank is on Main Street", "Saying which street the bank is on")],
      },
      {
        title: "Being polite on the street",
        text: "English has one “you” for everyone. To be polite, use friendly words: start with “Excuse me”, add “please”, and finish with “Thank you very much”. You may hear “sir” or “ma'am” from staff: “Here you are, ma'am.” A polite request starts with “Could you…?”.",
        examples: [p("Excuse me, where's the bank?", "Politely asking where the bank is"), p("One ticket to the center, please", "Buying a ticket to the center"), p("Thank you very much", "Thanks a lot")],
      },
    ],
    sounds: [
      {
        word: "Station, hotel, museum",
        tip: "The stress is in a different place in each word: STAY-shun, ho-TEL, myoo-ZEE-um. Don't stress the first part of “museum”. Say the h in “hotel” as a soft breath, like fogging a window: not silent, and not a strong throat sound.",
      },
      {
        word: "Right, left",
        tip: "For the American r, curl your tongue tip back a little and don't let it touch anything: no rolled r and no r from the throat. For the l, touch your tongue tip behind your top teeth. Say “right” and “left” slowly to hear the difference.",
      },
      {
        word: "Turn LEFT at the BANK",
        tip: "In directions, stress the important words: the direction and the place. Say the small words fast and light: turn-LEFT-at-the-BANK, go-STRAIGHT-a-HEAD.",
      },
    ],
    regional: [
      {
        en: "The middle of the city",
        spain: "Downtown (the center)",
        latam: "The city centre",
        note: "Americans write “center”, not “centre”. In everyday speech they say “downtown”: “Is it far from downtown?”",
      },
      { en: "The train under the city", spain: "The subway", latam: "The underground (the Tube in London)", note: "New Yorkers say “take the subway”." },
      {
        en: "A ticket for one trip",
        spain: "A one-way ticket",
        latam: "A single ticket",
        note: "There and back is “round-trip” in the US, “return” in the UK. “One ticket to the center, please” works everywhere.",
      },
      { en: "A shop for medicine", spain: "A pharmacy (a drugstore)", latam: "A chemist's (a pharmacy)", note: "Americans often say “drugstore”, or the store name." },
      { en: "A distance in a city", spain: "Two blocks", latam: "Two streets", note: "Americans measure in blocks: “Go straight ahead two blocks and turn left.”" },
    ],
  },
  4: {
    intro: "Buying fruit and vegetables: asking for amounts, asking prices, and finishing your order.",
    notes: [
      {
        title: "This, that, these, those",
        text: "Use this for one thing near you and that for one thing farther away. For more than one thing, this becomes these and that becomes those. At a market, point and say “this one” or “that one”. “What's this?” asks about a thing you don't know.",
        examples: [p("What's this?", "Asking about one thing near you"), p("That one, please", "Choosing one thing a little far away"), p("Are these fresh?", "Asking about many things near you")],
      },
      {
        title: "One or many: -s and How much is/are…?",
        text: "Most words add -s for more than one: apple, apples; kilo, kilos. Some add -es: tomato, tomatoes; potato, potatoes. To ask a price, use is for one thing and are for many: “How much is this?”, “How much are these?” The answer follows the same rule: “It's three fifty” for one, “They're two dollars” for many. “Do you have any…?” goes with many: “Do you have any oranges?”",
        examples: [p("How much is this?", "The price of one thing"), p("How much are these?", "The price of many things"), p("Two kilos of tomatoes, please", "Asking for an amount of many tomatoes")],
      },
      {
        title: "Asking politely",
        text: "English has only one “you”, so you show politeness with other words. Add please at the end. Use “I'd like…” or “Can I have…?”; “Could I have…?” is a little more polite. Sellers may call you sir (to a man) or ma'am (to a woman): “Anything else, ma'am?” You can answer with a simple “No, that's all, thanks.”",
        examples: [p("I'd like some apples, please", "A polite way to ask"), p("Could I have a bag?", "A very polite request"), p("Anything else, sir?", "The seller speaking politely to a man")],
      },
    ],
    sounds: [
      {
        word: "Cats, dogs, oranges",
        tip: "The plural -s has three sounds. After p, t, k it is a soft s: cats. After most other sounds it buzzes like a bee: dogz, appelz, KEE-lohz. After s, sh, ch, j sounds it adds a whole beat: OR-in-jiz, three beats. Don't drop the ending; it tells people you mean more than one.",
      },
      {
        word: "This, that",
        tip: "Put the tip of your tongue lightly between your top and bottom teeth and let your voice buzz. It is not a d (dis) and not a z (zis). Keep the tongue out for a moment, then say the rest: this, that, these, those.",
      },
      {
        word: "Thirteen, thirty",
        tip: "Stress tells them apart. Thirteen: thur-TEEN, strong on the end, with a long ee and a clear n. Thirty: THUR-tee, strong at the start, and Americans often make the t soft, like a quick d: THUR-dee. If you aren't sure, ask: “Thirteen or thirty?”",
      },
    ],
    regional: [
      {
        en: "Asking for food in a shop",
        spain: "Can I get some apples?",
        latam: "Could I have some apples?",
        note: "Americans often say “Can I get…?” in shops and cafés. It's friendly, not rude. “I'd like…” works everywhere.",
      },
      {
        en: "Weight at the market",
        spain: "A pound of tomatoes",
        latam: "A kilo of tomatoes",
        note: "In the US, prices are usually per pound (about half a kilo). Saying “a kilo” is fine, and sellers will understand you.",
      },
      { en: "A long green vegetable", spain: "Zucchini", latam: "Courgette" },
      { en: "A purple vegetable", spain: "Eggplant", latam: "Aubergine" },
      { en: "A green herb", spain: "Cilantro", latam: "Coriander" },
      {
        en: "Saying a price",
        spain: "Three fifty ($3.50)",
        latam: "Three pounds fifty (£3.50)",
        note: "In everyday speech Americans drop the word dollars: “It's three fifty a kilo.” They also run words together: “How much're these?”",
      },
    ],
  },
  5: {
    intro: "Saying the day and time, asking if someone is free, and making a plan to meet.",
    notes: [
      {
        title: "On or at?",
        text: "Use on with days: on Monday, on Saturday. Use at with clock times: at six, at seven o'clock. Use at with meeting places too: at the park, at the station. With today and tomorrow, don't add a little word: say “Are you free tomorrow?”, not “on tomorrow”.",
        examples: [p("I'm free on Saturday", "on + a day"), p("See you at six", "at + a clock time"), p("Let's meet at the park", "at + a place")],
      },
      {
        title: "Are you free? Asking and saying no politely",
        text: "To ask a yes or no question, put are before you: “You are free” becomes “Are you free?”. Answer with “Yes, I'm free” or “Sorry, I'm busy”. Saying “sorry” first makes a no friendly, and “How about Sunday?” offers another day. English has one “you” for everyone. To be polite, add please, sorry or thanks, and use could for requests: “Could you meet at six?”. With people you don't know, you can say sir or ma'am.",
        examples: [p("Are you free tomorrow?", "Asking a friend"), p("Sorry, I'm busy", "Saying no politely"), p("How about Sunday?", "Offering another day")],
      },
      {
        title: "Plans with going to",
        text: "For a plan, say I'm going to + an action word: I'm going to see a movie, I'm going to be at home. The action word stays simple: “to see”, never “to seeing”. In everyday speech Americans say “gonna”: I'm gonna see a movie. Say it that way if you like, but write going to.",
        examples: [p("I'm going to see a movie", "A plan"), p("I'm going to be at home", "A plan to stay home"), p("I'm going to visit the museum", "Another plan")],
      },
    ],
    sounds: [
      {
        word: "Thirteen or thirty?",
        tip: "Stress tells them apart. Thirteen has a long ee and the stress at the end: thur-TEEN. Thirty has the stress at the start, and Americans say the t like a quick, soft d: THUR-dee. The same goes for fourteen and forty, fifteen and fifty. If someone isn't sure, ask: “Thirteen or thirty?”",
      },
      {
        word: "Thursday",
        tip: "Put the tip of your tongue between your teeth and blow gently for th. Don't say t, s or f. The ur is like the ir in bird, and the s sounds like z: THURZ-day.",
      },
      {
        word: "See you at six",
        tip: "In fast speech at and on are short and weak: at sounds like “ut”, on like “un”. Stress the important word instead: see-ya-ut-SIX, see-ya-un-FRY-day.",
      },
    ],
    regional: [
      {
        en: "What time should we meet?",
        spain: "What time should we meet?",
        latam: "What time should we meet?",
        note: "Shall is correct everywhere, but in everyday speech Americans usually say should.",
      },
      { en: "On Saturday and Sunday", spain: "On the weekend", latam: "At the weekend", note: "Americans say “on the weekend”: I'm free on the weekend." },
      { en: "See you on Friday", spain: "See you Friday", latam: "See you on Friday", note: "Americans often drop on before a day: See you Friday!" },
      {
        en: "3:30",
        spain: "Three thirty",
        latam: "Half past three",
        note: "Both are fine in the US, but Americans usually just read the numbers: It's three thirty.",
      },
      { en: "4:45", spain: "Four forty-five", latam: "A quarter to five", note: "Americans understand “a quarter to five” and often say “four forty-five”." },
      { en: "I'm going to see a movie", spain: "A movie", latam: "A film", note: "Americans say movie and “go to the movies”." },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
