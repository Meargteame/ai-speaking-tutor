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
  6: {
    intro: "Checking in, choosing a room, asking about the hotel and reporting a problem.",
    notes: [
      {
        title: "“I have” and “Is there…?”",
        text: "Use “I have” to say something is yours or you booked it: “I have a reservation.” You already know “There's a bank near here.” To ask, put “is” first: “Is there a view?” The answer is “Yes, there is” or “No, there isn't.” “There's no…” says something is missing: “There's no hot water.”",
        examples: [p("I have a reservation", "Saying you booked a room"), p("Is there a view?", "Asking if you can see something nice"), p("There's no hot water", "The water isn't hot")],
      },
      {
        title: "“Doesn't work” for broken things",
        text: "When one thing is broken, say “The … doesn't work.” “Doesn't” is “does not” made short. Use it after one thing: the TV, the air conditioning, the shower. The verb after it stays simple: “work”, never “works”.",
        examples: [p("The air conditioning doesn't work", "The cooling machine is broken"), p("The TV doesn't work", "The television is broken"), p("The TV does not work", "The same, but slower and more formal")],
      },
      {
        title: "Polite words at a hotel",
        text: "English has only one “you”, so politeness comes from other words. “Could you…?” is softer than “Can you…?” and is good for asking a favor. Add “please” at the end. Hotel staff often say “sir” to a man and “ma'am” to a woman: “Here's your key, ma'am.” You don't need to say them back, but “please” and “thanks” are always welcome.",
        examples: [p("Could you send someone?", "Politely asking for help"), p("Can I check in, please?", "Asking to arrive and get your room"), p("Here's your key, sir", "The receptionist speaking politely to a man")],
      },
    ],
    sounds: [
      {
        word: "Room, key",
        tip: "Both are long vowels. “Room” has the long oo of “food”: rooom, not a short o. “Key” has a long ee: keee, like the i in “machine”. Start the k with a small puff of air.",
      },
      {
        word: "Booked, stayed",
        tip: "The -ed is not a new syllable. After a k sound it sounds like t: “booked” is bookt. After a vowel it sounds like d: “stayed” is stayd. Only after t or d do you add “id”: in-KLOO-did.",
      },
      {
        word: "Check",
        tip: "“ch” is t plus sh, like the tch in “match”: chek. Not sh, and not the throat sound of German “ach”. The e is short, like the e in “bed”.",
      },
    ],
    regional: [
      { en: "The machine that takes you up and down", spain: "Elevator", latam: "Lift", note: "Americans always say “elevator”: “Where's the elevator?”" },
      {
        en: "The floor at street level",
        spain: "First floor",
        latam: "Ground floor",
        note: "In the US the first floor is at the street. In the UK the first floor is one level up.",
      },
      { en: "The hotel's front counter", spain: "Front desk (or reception)", latam: "Reception", note: "Americans often say “Call the front desk.”" },
      { en: "Air conditioning", spain: "The A/C", latam: "Air con", note: "In everyday speech Americans say “the A/C” (ay-see): “The A/C doesn't work.”" },
      { en: "A room you booked", spain: "A reservation", latam: "A booking (or a reservation)", note: "Both are understood. Americans say “I have a reservation.”" },
    ],
  },
  7: {
    intro: "Talking about your family, saying ages, and introducing friends.",
    notes: [
      {
        title: "My, his, her",
        text: "Use my for you, his for a man or boy, and her for a woman or girl. The word matches the person who has the thing, not the thing. So for Leo's mother, you say “his mother”, because Leo is a boy. In English, his and her don't change for the word after them: “her brother”, “her sister”, “her brothers”.",
        examples: [p("This is my mother", "Introducing your mom"), p("His name is Leo", "He is called Leo"), p("Her name is Maria", "She is called Maria")],
      },
      {
        title: "The 's of belonging",
        text: "Add 's to a person to show something is theirs: “my sister's name” means the name of my sister. English doesn't say “the name of my sister”. Don't mix it up with He's and She's: there, 's is short for is. “He's my best friend” means “He is my best friend”.",
        examples: [p("My sister's name is Ana", "Ana is what my sister is called"), p("My brother's name is Tom", "Tom is what my brother is called"), p("He's my best friend", "He is my closest friend")],
      },
      {
        title: "How old…? Use “be”, not “have”",
        text: "In English you are an age, you don't have it. Say “I'm twenty-eight”, never “I have twenty-eight”. “Years old” is optional: “She's ten” and “She is ten years old” are both right. Asking an adult's age can feel personal, so say it kindly. To be extra polite with older people, Americans often add sir or ma'am: “Nice to meet you, ma'am.”",
        examples: [p("How old are you?", "Asking someone's age"), p("I'm twenty-eight", "Saying your age: 28"), p("She is ten years old", "Saying a girl's age: 10")],
      },
    ],
    sounds: [
      {
        word: "Mother, father, brother",
        tip: "The th is not a d, z or v. Put the tip of your tongue softly between your teeth and buzz: MUH-ther, FAH-ther, BRUH-ther. The same sound starts this, than and the.",
      },
      {
        word: "Sister",
        tip: "The first i is short, like the i in ship, not long like “see”: SIS-ter. Start with a hissing s, not a buzzing z. The end is a soft, relaxed “er”.",
      },
      {
        word: "Sister's",
        tip: "After a vowel or a buzzing sound, 's sounds like z: SIS-terz, BRUH-therz. After sounds like t or k, it's a hissing s: “Pat's” sounds like pats.",
      },
    ],
    regional: [
      {
        en: "Your mother, in everyday speech",
        spain: "Mom",
        latam: "Mum",
        note: "Americans say “my mom” and “my dad” much more than “my mother” and “my father”: “This is my mom.”",
      },
      { en: "Your grandmother", spain: "Grandma", latam: "Gran or Nan", note: "Americans say Grandma and Grandpa: “My grandma lives in Chicago.”" },
      {
        en: "Where you studied after high school",
        spain: "College",
        latam: "University (or uni)",
        note: "Americans say “We met in college” for any university. “Kids” is also more common than “children” in everyday speech: “I have two kids.”",
      },
    ],
  },
  8: {
    intro: "Saying what you do and where, talking about your working day, and giving your phone number and email.",
    notes: [
      {
        title: "A or an with jobs",
        text: "In English you put a or an before a job: “I'm a teacher”, not “I'm teacher”. Use a before a consonant sound and an before a vowel sound (a, e, i, o, u). It's about the sound, not the letter. “University” starts with a “you” sound, so it's “a university”. When the job comes after “I'm”, “he's” or “she's”, you always need a or an.",
        examples: [p("I'm a teacher", "Your job (a before a consonant sound)"), p("She's an engineer", "Her job (an before a vowel sound)"), p("I'm a student", "Saying you study")],
      },
      {
        title: "He works, she studies: the -s",
        text: "With he, she or it, the verb gets an -s: “I work”, but “he works”. “I start”, but “she starts”. With I, you, we and they, there is no -s. Some verbs change a little: study becomes studies, and finish becomes finishes. In questions about he or she, the -s moves to does, and do stays the same: “What does he do?”, not “What does he does?”.",
        examples: [p("He works at a bank", "Where he works (-s with he)"), p("She starts at eight", "Her start time (-s with she)"), p("What does he do?", "Asking a man's job")],
      },
      {
        title: "Polite words at work",
        text: "English has only one “you”, for friends and for your boss. To be polite, Americans use other words. “Could you…?” is softer than “Can you…?”, and please makes any request friendly. In a shop or office, people may say sir to a man and ma'am to a woman. With a colleague, “Can you spell that?” is fine. With a client, try “Could you spell that, please?”.",
        examples: [p("Could you say that again?", "Asking someone to repeat (polite)"), p("Can you spell that, please?", "Asking for the letters (friendly)"), p("Thank you, ma'am", "Thanking a woman politely")],
      },
    ],
    sounds: [
      {
        word: "works, lives, finishes",
        tip: "The -s has three sounds. After k, p or t, it's a soft s: “wurks”, “starts”. After most other sounds, it's a buzzing z: “livz”, “STUH-deez”. After sh, ch or s, it's a new syllable, “iz”: “FIN-ish-iz”. Don't drop it, even at the end of a sentence.",
      },
      {
        word: "engineer",
        tip: "The stress is at the end: en-juh-NEER. The middle is a short, soft “juh”. Most jobs stress the first part: TEE-cher, STOO-dent, DOK-ter. Make the end of teacher and doctor short, like “er”, with a soft American r.",
      },
      {
        word: "an engineer",
        tip: "Join an to the next word, so they sound like one word: “a-nen-juh-NEER”. The a in “a” and “an” is short and soft, like the a in “about”: “uh TEE-cher”.",
      },
    ],
    regional: [
      { en: "A phone you carry with you", spain: "Cell phone", latam: "Mobile (phone)", note: "Americans often just say “What's your cell?” or “my cell number”." },
      {
        en: "Studying at a university",
        spain: "I'm in college / I go to college",
        latam: "I'm at university",
        note: "Americans use “college” for almost any university. “I study English at the university” is also fine.",
      },
      {
        en: "The days you work",
        spain: "Monday through Friday",
        latam: "Monday to Friday",
        note: "Americans say “through” a lot, but “from Monday to Friday” is understood everywhere.",
      },
      {
        en: "Saying a phone number",
        spain: "Five five five, oh one two",
        latam: "Double five five, oh one two",
        note: "Americans say each number one by one. For 0, they say “zero” or “oh”.",
      },
    ],
  },
  9: {
    intro: "Saying what someone looks like, what they're like and how they feel.",
    notes: [
      {
        title: "Be or have?",
        text: "Use be (I'm, he's, she's) for height, age, character and feelings: “She's tall”, “He's funny”, “I'm tired”. Use have for things a person has, like hair and eyes: “He has blue eyes”. Don't say “She has thirty”. Age uses be: “She's about thirty”. In everyday speech many Americans also say “He's got blue eyes”. It means the same as “He has blue eyes”.",
        examples: [p("She's tall", "Be: her height"), p("He's worried about work", "Be: how he feels"), p("He has short dark hair", "Have: his hair"), p("He's got blue eyes", "Same as “He has blue eyes”, very common in speech")],
      },
      {
        title: "The adjective comes first",
        text: "In English, the describing word comes before the noun: “blue eyes”, not “eyes blue”. With two words, size comes before color: “short dark hair”, “long black hair”. The adjective never changes. It's the same for a man or a woman, and for one thing or many: “a tall man”, “a tall woman”, “blue eyes”.",
        examples: [p("He has blue eyes", "Blue comes before eyes"), p("She has long dark hair", "Size, then color, then hair"), p("He's tall and she's tall", "Tall doesn't change")],
      },
      {
        title: "Asking kindly",
        text: "“What's he like?” asks about character. “What does he look like?” asks about looks. To check on someone, say “Are you OK?”. It's warm and kind. With people you don't know, add please, or use “Could you…?”, sir or ma'am. To be gentle, Americans often say “a little” or “not very”: “He's not very tall” sounds kinder than “He's short”.",
        examples: [p("What's she like?", "Asking about her character"), p("What does she look like?", "Asking about her looks"), p("Are you OK, ma'am?", "Asking a woman you don't know if she's all right"), p("I'm a little sad", "A soft way to say you feel unhappy")],
      },
    ],
    sounds: [
      {
        word: "Tall, short",
        tip: "Both have a long, open vowel. “Tall” is like ball: tawl, not tell or tale. Say the l at the end clearly. “Short” is like sport: short. Say the r lightly, and say the t at the end. Don't drop it.",
      },
      {
        word: "Tired, worried",
        tip: "The -ed is just a d sound, not an extra syllable. “Tired” is TIE-erd, two short beats, not tie-RED. “Worried” is WUR-eed, not wor-ree-ED. Round your lips for the w.",
      },
      {
        word: "Friendly, funny, about",
        tip: "Most describing words have the stress on the first part: FREND-lee, FUN-ee, HAP-ee, WUR-eed. Say the second part short and light. In “about”, the first a is the weak schwa sound, a quick uh: uh-BOUT.",
      },
    ],
    regional: [
      {
        en: "He has blue eyes",
        spain: "He has blue eyes",
        latam: "He's got blue eyes",
        note: "Americans say both in everyday speech. “He has” is more common in the US.",
      },
      {
        en: "Are you all right?",
        spain: "Are you OK?",
        latam: "Are you alright?",
        note: "In Britain, “You alright?” is often just “Hi, how are you?”. In the US, “Are you OK?” really asks if something is wrong.",
      },
      {
        en: "Good at thinking and learning",
        spain: "Smart",
        latam: "Clever",
        note: "Americans say “She's really smart”. In Britain, “smart” often means well dressed.",
      },
      { en: "Short hair over the forehead", spain: "Bangs", latam: "A fringe", note: "An American says “She has long hair and bangs”." },
    ],
  },
  10: {
    intro: "Describing your home, saying where things are, and asking about an apartment to rent.",
    notes: [
      {
        title: "There's and there are",
        text: "Use “there's” (there is) for one thing and “there are” for two or more. In everyday speech Americans almost always say “there's”, not “there is”. To ask, swap the words: “Is there a balcony?” You already know this from “Is there a pharmacy near here?” You can also say “It has”: “It has a balcony” means the same as “There's a balcony”.",
        examples: [p("There's a big living room", "One room: there's"), p("There are two bedrooms", "Two or more: there are"), p("It has a balcony", "Another way to say what your home has")],
      },
      {
        title: "In, on, under, next to, behind",
        text: "These little words say where things are. “In” is inside something (in the drawer). “On” is on top of something (on the table). “Under” is below it, “behind” is at the back of it, and “next to” is at its side. Floors use “on”: “It's on the second floor”. Put “the” before the place: “next to the window”, not “next to window”.",
        examples: [p("The keys are in the drawer", "Inside the drawer"), p("The lamp is on the table", "On top of the table"), p("The sofa is next to the window", "At the side of the window")],
      },
      {
        title: "Polite questions to a landlord",
        text: "English has one “you” for everyone. To sound polite, use “Could I…?” or “Can I…?” and add “please”. “Could” is a little softer and more polite than “can”. You can also say “sir” or “ma'am” to someone older, but “Excuse me” and “please” are enough.",
        examples: [p("Can I see it tomorrow?", "A friendly way to ask for a visit"), p("Could I see it tomorrow, please?", "A softer, more polite way"), p("Excuse me, how much is the rent?", "Starting a question politely")],
      },
    ],
    sounds: [
      {
        word: "bed, bad, bird",
        tip: "Three different vowels. “Bed” is a short e, like the e in “rent”. “Bad” opens your mouth wider, almost like a smile: the a in “cat”. “Bird” has no clear vowel: say “brrd”, with the r doing the work. Don't say “bad” like “bed”, or “bird” like “beard”.",
      },
      {
        word: "bedrooms",
        tip: "The s at the end buzzes like a z: BED-roomz. The same goes for “keys” (keez) and “bills” (bilz). Don't drop it: it tells people there's more than one.",
      },
      {
        word: "there is / there are",
        tip: "Say them fast and soft. “There's” is one syllable: “thairz”. “There are” sounds like “thair-ruh”. Put your tongue between your teeth for “th”, not d or z.",
      },
    ],
    regional: [
      { en: "A home in a big building", spain: "Apartment", latam: "Flat", note: "Americans say “apartment”; “flat” sounds British." },
      {
        en: "The floor at street level",
        spain: "First floor",
        latam: "Ground floor",
        note: "Important! An American “second floor” is a British “first floor”. In the US you count from the street.",
      },
      { en: "Water, gas and power you pay for", spain: "Utilities", latam: "Bills", note: "Americans say both: “Are utilities included?” or “Are bills included?”" },
      { en: "A long soft seat", spain: "Couch", latam: "Sofa", note: "Both are fine in the US; in everyday speech “couch” is more common." },
      { en: "A machine that goes up and down", spain: "Elevator", latam: "Lift" },
      { en: "A small room for clothes", spain: "Closet", latam: "Wardrobe", note: "In the US a closet is usually built into the wall." },
    ],
  },
  11: {
    intro: "Talking about your day: what you do, when you do it, and how often.",
    notes: [
      {
        title: "I get up, she gets up",
        text: "For your normal day, use the simple form of the verb: I get up, I work, I go. This is the present simple. With he, she or it, add -s: she gets up, he works, she goes. Some verbs change more: “have” becomes “has”, and “go” becomes “goes”. You already know this from Unit 8: “She starts at eight”, “He works at a bank”. For yesterday, the verb changes: “get up” becomes “got up”.",
        examples: [p("I get up at seven", "Me: no -s"), p("She gets up at seven", "She: add -s"), p("He has breakfast at eight", "He: have becomes has"), p("Yesterday I got up at nine", "Yesterday: get up becomes got up")],
      },
      {
        title: "Always, usually, sometimes, never",
        text: "These words say how often. Put them after I and before the action: “I always have coffee”, not “I have always coffee”. Never means “not at all”, so don't add “don't”: say “I never eat meat”. To ask, say “How often do you…?” and answer with once a week, twice a week or three times a week.",
        examples: [p("I always have coffee", "Every day"), p("I usually walk to work", "Most days"), p("I sometimes go to the gym", "Some days"), p("I never eat meat", "Not at all"), p("I go to the gym twice a week", "Two times every week")],
      },
      {
        title: "At seven, in the evening",
        text: "Use “at” with a clock time: at seven, at eight thirty. Use “in the” with parts of the day: in the morning, in the afternoon, in the evening. But say “at night”. To put your day in order, use first, then, after that and finally. Asking people about their day is friendly. If you don't understand the answer, ask politely: “Could you say that again?”",
        examples: [p("I cook dinner at seven", "At + a clock time"), p("In the evening, I relax", "In the + part of the day"), p("First I have breakfast, then I go to work", "Two steps in order"), p("Could you say that again?", "A polite way to ask someone to repeat")],
      },
    ],
    sounds: [
      {
        word: "Gets up",
        tip: "Say the t and s together, like the end of “cats”, then join it to “up”: “geh-tsup”. Don't drop the s: “she gets up”, not “she get up”.",
      },
      {
        word: "Has",
        tip: "Start with a soft breath for the h, like breathing on cold glass. The s at the end buzzes like a z: “haz”. In “goes” and “does” it's a z sound too, and in “watches” it's an extra “iz”: WAH-chiz.",
      },
      {
        word: "At seven, in the morning",
        tip: "In fast speech, “at” and “the” are tiny and weak. “At seven” sounds like “uh-SEV-un”, and “in the morning” sounds like “in-thuh-MOR-nin”. Put the stress on the time word, not on “at” or “in”.",
      },
    ],
    regional: [
      {
        en: "Washing in the morning",
        spain: "I take a shower",
        latam: "I take a shower",
        note: "Both are fine. Most Americans say “I take a shower”, and “I take the bus”.",
      },
      {
        en: "8:30",
        spain: "Eight thirty",
        latam: "Eight thirty",
        note: "Americans understand “eight thirty”, but in everyday speech they usually just say “eight thirty”.",
      },
      { en: "8:45", spain: "A quarter to nine (or quarter of nine)", latam: "A quarter to nine", note: "Many Americans just say “eight forty-five”." },
      { en: "Saturday and Sunday", spain: "On the weekend", latam: "At the weekend", note: "An American says “What do you do on the weekend?”" },
      { en: "The evening meal", spain: "Dinner", latam: "Dinner (or tea in some parts of Britain)", note: "In the US, dinner is always the evening meal." },
    ],
  },
  12: {
    intro: "Saying what you like and can do, agreeing with a friend, and inviting someone out.",
    notes: [
      {
        title: "Like + -ing",
        text: "To talk about an activity you like, put -ing on the action word: cook → cooking, read → reading, swim → swimming. Use the same pattern with love and don't like. For things, just say the word: “I like music”, “I love pizza”. To ask, start with Do: “Do you like football?” The short answers are “Yes, I do” and “No, I don't”. In everyday speech, Americans say “don't”, not “do not”.",
        examples: [p("I like cooking", "Cooking is a hobby I enjoy"), p("I love reading", "I enjoy books a lot"), p("I don't like swimming", "Swimming is not nice for me"), p("Do you like music? Yes, I do", "A question and a short yes")],
      },
      {
        title: "Can, can't and polite invitations",
        text: "Can shows what you're able to do. It never changes: I can, you can, she can. The next word has no -ing and no to: “I can swim”, not “I can swimming”. The no form is can't: “I can't swim”. “Sorry, I can't” is also a kind way to say no to a plan. To invite someone, “Would you like to come?” is the most polite. “Do you want to come?” is friendly and easy. In fast speech, Americans often say “Wanna come?” You'll hear it a lot, but use the full form yourself.",
        examples: [p("I can play the guitar", "I'm able to play the guitar"), p("Can you swim?", "Asking about an ability"), p("Would you like to come?", "A very polite invitation"), p("Do you want to come?", "A friendly invitation")],
      },
      {
        title: "Me too or me neither?",
        text: "To agree, look at what the other person said. After a yes sentence (“I like pizza”), say “Me too” or “So do I”. After a no sentence (“I don't like cold weather”), say “Me neither” or “Neither do I”. Don't say “me too” after a no. If you feel differently, say “Really? I don't” or “Really? I do”.",
        examples: [p("I love pizza. Me too!", "Both people love pizza"), p("I don't like cold weather. Me neither", "Both people don't like it"), p("I like it, but she doesn't", "Two people feel differently")],
      },
    ],
    sounds: [
      {
        word: "Cooking",
        tip: "The -ing has a short i, like the i in ship, then a soft ng made in the nose: COOK-ing. Not “cook-eeng”, and no hard g at the end. The same for reading, swimming and playing.",
      },
      {
        word: "Like",
        tip: "Like has a long i, the same sound as the word “eye”: l-EYE-k. With a short i, like the i in ship, it becomes lick, a different word. Say “I like it” with the same sound twice: EYE l-EYE-k it.",
      },
      {
        word: "Me too",
        tip: "Put the stress on the second word: me TOO. Keep “me” short and light, and make the oo long, like in “food”. The same with “me NEI-ther”: say it “NEE-ther”, with th like in “the”, your tongue between your teeth.",
      },
    ],
    regional: [
      {
        en: "The sport with a round ball and goals",
        spain: "Soccer",
        latam: "Football",
        note: "In the US, “football” means American football, with an oval ball. Say “soccer” for the world's football.",
      },
      {
        en: "Going to see a film",
        spain: "See a movie / go to the movies",
        latam: "See a film / go to the cinema",
        note: "Americans say “movie” and “movie theater”. “Film” is understood but sounds more formal.",
      },
      {
        en: "Inviting a friend in everyday speech",
        spain: "Wanna come? / Do you want to come?",
        latam: "Do you fancy coming?",
        note: "“Wanna” is how many Americans say “want to” in fast speech. Write and say “want to” yourself.",
      },
      { en: "Time off from work or school", spain: "Vacation", latam: "Holiday", note: "In the US, a “holiday” is a special day, like Thanksgiving." },
    ],
  },
  13: {
    intro: "Talking about the weather, months and seasons, and saying dates and birthdays.",
    notes: [
      {
        title: "“It” for the weather",
        text: "In English, every sentence needs a subject, even for the weather. Nobody is raining, so we use “it”: “It's raining”, “It's cold”, “It snows in January”. Don't drop it. Just “Is raining” is wrong. “It's” is short for “it is”. Use it with a describing word (sunny, cold, hot, cloudy) or with an -ing word for weather happening right now (raining, snowing). For the past, use “was”: “It was cold yesterday”. For later, use “going to”: “It's going to rain”.",
        examples: [p("It's sunny", "The sun is out"), p("It's raining", "Rain is falling now"), p("It was cold yesterday", "Yesterday the temperature was low"), p("It's going to rain", "Rain is coming soon")],
      },
      {
        title: "Saying dates: March tenth",
        text: "Americans say the month first, then the number: “March tenth”, “June fifth”. For dates, use “first, second, third” and then add -th to most numbers: fourth, sixth, seventh, tenth. Watch these: five becomes fifth, twelve becomes twelfth, twenty becomes twentieth. Use “on” with a date and “in” with a month or season: “My birthday is on March tenth”, “My birthday is in March”, “It's hot in July”. Months always start with a capital letter. Seasons don't: summer, fall, winter, spring.",
        examples: [p("It's June fifth", "Today is the 5th of June"), p("My birthday is on March tenth", "My birthday is the 10th of March"), p("It snows in January", "There is snow in January"), p("It's on May third", "The date is the 3rd of May")],
      },
      {
        title: "Weather small talk",
        text: "Talking about the weather is a friendly, polite way to start a chat with a neighbor, a coworker or someone in line. “Beautiful day, isn't it?” is a short question that expects a yes. The easy answer is “Yes, it's beautiful” or just “Yes!”. With people you don't know, keep it light and add “please” and “thanks”. In a shop, staff may call you “sir” or “ma'am”, which is polite, not formal.",
        examples: [p("Beautiful day, isn't it?", "Small talk: the weather is nice today"), p("Yes, it's beautiful", "Agreeing that the weather is nice"), p("What's the weather like?", "Asking how the weather is")],
      },
    ],
    sounds: [
      {
        word: "Month, Thursday",
        tip: "This “th” has no voice. Put the tip of your tongue between your teeth and blow air out, like a soft hiss: munth, THURZ-day. Don't say “mont”, “mons” or “Tursday”. The “o” in month sounds like the u in “sun”.",
      },
      {
        word: "Weather, whether",
        tip: "Here “th” has voice. Put your tongue between your teeth and buzz: WEH-thur. Not “wedder”, “wezzer” or “vezzer”. In American English, “weather” and “whether” (if) sound exactly the same. Start with a round w, not a v.",
      },
      {
        word: "Fifth, sixth, twelfth",
        tip: "Say every sound at the end. Don't drop the last one. Fifth: fifth, not “fif”. Sixth: siksth, slow at first. Twelfth: twelfth. Finish with your tongue out and air, no voice. Tenth: tenth, not “tent”.",
      },
    ],
    regional: [
      {
        en: "The date in speech",
        spain: "March tenth",
        latam: "The tenth of March",
        note: "Americans say the month first. “The tenth of March” is understood everywhere, but it sounds British.",
      },
      {
        en: "The date in writing",
        spain: "3/10 (March 10)",
        latam: "10/3 (10 March)",
        note: "In the US, 3/10 means March tenth, not October third. Check the month first!",
      },
      {
        en: "The season after summer",
        spain: "Fall",
        latam: "Autumn",
        note: "Americans say “fall” in everyday speech, often “the fall”. “Autumn” is also correct, just less common.",
      },
      {
        en: "A nice day",
        spain: "Nice day, isn't it?",
        latam: "Lovely day, isn't it?",
        note: "Americans often say “nice”, “beautiful” or “great”. “Lovely” sounds a little British, but everyone understands it.",
      },
    ],
  },
  14: {
    intro: "Asking for a color and size, trying clothes on, and choosing what to buy.",
    notes: [
      {
        title: "Too: more than you want",
        text: "Put “too” before a describing word when something is a problem: “It's too small” means it is smaller than you need. You can't wear it. “Very” is different. It only makes the word stronger: “It's very nice” is good news. Careful: “too” at the end of a sentence means “also”, like in “Nice to meet you too”.",
        examples: [p("It's too small", "It is smaller than you need (a problem)"), p("It's too expensive", "The price is too high for you"), p("It's very nice", "It is really nice (no problem)")],
      },
      {
        title: "Bigger, cheaper, more comfortable",
        text: "To compare two things, add -er to short words: small → smaller, cheap → cheaper. If a short word ends in one vowel and one consonant, write the consonant twice: big → bigger. Long words don't change. Put “more” before them instead: more comfortable, more expensive. “Good” is special: good → better. Use “than” before the second thing: “It's cheaper than that one.”",
        examples: [p("Do you have a bigger size?", "Asks for the same thing, but bigger"), p("It's cheaper than that one", "Compares two prices"), p("It's more comfortable", "Says it feels better to wear"), p("This one is better", "Says which one you prefer")],
      },
      {
        title: "Can I try it on? and polite words",
        text: "“Try on” is one idea in two parts: you put on clothes to see if they fit. A small word like “it” or “this” goes in the middle: “try it on”, never “try on it”. “Can I…?” is friendly and normal in a shop. “Could I…?” is a little more polite. Shop assistants often say “sir” or “ma'am” to customers. Add “please” and “thanks”, and you are always polite.",
        examples: [p("Can I try it on?", "Asks to put it on in the shop"), p("Could I try this on, please?", "The same question, a little more polite"), p("Can I help you, ma'am?", "The assistant offers help to a woman, politely")],
      },
    ],
    sounds: [
      {
        word: "Too / two",
        tip: "These words sound exactly the same: a long oo with round lips, like “TOO”. Only the meaning is different. “It's too big” and “It's two dollars” start the same way.",
      },
      {
        word: "Bigger, cheaper, smaller",
        tip: "The -er at the end is a short, weak sound, like the a in “about”. Americans say a soft r, and they don't roll it. Say BIG-er and CHEE-per, never big-AIR. The i in “bigger” is short, like the i in ship.",
      },
      {
        word: "Comfortable / expensive",
        tip: "“Comfortable” has its stress at the start, and Americans say only three parts: KUMF-ter-bul. Don't say com-for-TA-ble. “Expensive” has its stress in the middle: ik-SPEN-siv, with a short i at the end, like the i in ship.",
      },
    ],
    regional: [
      { en: "Clothes for your legs", spain: "Pants", latam: "Trousers", note: "In British English “pants” means underwear, so be careful in London!" },
      { en: "A warm top with long sleeves", spain: "A sweater", latam: "A jumper", note: "Americans never say “jumper” for this." },
      { en: "Sports shoes", spain: "Sneakers", latam: "Trainers" },
      { en: "The room where you try clothes on", spain: "The fitting room", latam: "The changing room", note: "Americans also say “dressing room”." },
      {
        en: "A place that sells clothes",
        spain: "A store (a clothing store)",
        latam: "A shop (a clothes shop)",
        note: "Americans understand “shop” too, but “store” is the everyday word.",
      },
      { en: "I'll take it", spain: "I'll take it", latam: "I'll take it", note: "The same in both. In everyday speech Americans join the words: “all-TAY-kit”." },
    ],
  },
  15: {
    intro: "Booking a table, ordering a meal, asking for things and paying at a restaurant.",
    notes: [
      {
        title: "Could I have…? and I'll have…",
        text: "You already know “Can I have…?” from the café. At a restaurant, “Could I have…?” is a little more polite, but both are fine. Use “Could we…?” when you ask for the whole table. When you choose from the menu, Americans often say “I'll have…”: it means “I choose this now”. “For me, the salad” is a short, easy way to order too.",
        examples: [p("Could I have the soup?", "Politely ordering the soup"), p("Could we have some more bread?", "Asking for extra bread for the table"), p("I'll have the chicken", "Choosing the chicken")],
      },
      {
        title: "Some or any?",
        text: "Use “some” when you ask for or offer things: “Some water, please”, “Could I have some fries?”. Use “any” in most other questions and in “not” sentences: “Is there any meat in it?”, “Do you have any vegetarian dishes?”. In a question, “some” is fine too when you think the answer is yes: “Do you have some vegetarian dishes?”. You don't need “a” with these words: say “some bread”, not “a bread”.",
        examples: [p("Some water, please", "Asking for water"), p("Is there any meat in it?", "Asking if a dish has meat"), p("Do you have any vegetarian dishes?", "Asking for food with no meat")],
      },
      {
        title: "Being polite: could, would, please, sir, ma'am",
        text: "English has only one “you”, so politeness comes from other words. “Could” and “would” make a request softer: the waiter will often ask “What would you like?”. Add “please” at the end, and “Excuse me” to get the waiter's attention. A waiter may call you “sir” (to a man) or “ma'am” (to a woman). You don't have to use them back: a smile and “thanks” are enough.",
        examples: [p("Excuse me, could we have some water?", "Politely getting the waiter's attention"), p("Could we have the check, please?", "Politely asking for the bill"), p("What would you like?", "The waiter asking for your order")],
      },
    ],
    sounds: [
      {
        word: "Could I / Can I",
        tip: "Join the words into one sound. The l in “could” is silent: “could I” sounds like “ku-DAI”, and “can I” sounds like “kuh-NAI”. Don't stop between the words.",
      },
      {
        word: "Menu / dessert",
        tip: "Menu has the stress at the start: MEN-yoo. Dessert has the stress at the end: dih-ZURT, with a z sound. Careful: DEZ-urt (stress at the start) is “desert”, the hot, dry place.",
      },
      {
        word: "Ordered",
        tip: "The -ed is not a new syllable here: say OR-durd (two parts), not “or-de-red”. After d or t, -ed adds a syllable (“wanted”: WAN-tid), but after most other sounds it is just a soft d or t.",
      },
    ],
    regional: [
      {
        en: "The paper with the price of the meal",
        spain: "The check",
        latam: "The bill",
        note: "Americans say “Could we get the check?” in everyday speech. A waiter may ask “Can I get you the check?”.",
      },
      { en: "Thin fried potatoes", spain: "Fries (French fries)", latam: "Chips", note: "In the US, “chips” are the thin, dry potato snacks from a bag." },
      {
        en: "The big dish of the meal",
        spain: "Entree (main course)",
        latam: "Main course",
        note: "In the US an “entree” is the main dish, not a small first dish. A small first dish is an “appetizer” (British: “starter”).",
      },
      {
        en: "Ordering in everyday speech",
        spain: "Can I get the chicken?",
        latam: "Could I have the chicken, please?",
        note: "Both are used in the US and the UK; “Can I get…?” is more typical of the US.",
      },
    ],
  },
  16: {
    intro: "Saying what hurts, explaining how you feel, and getting help at a doctor's or a pharmacy.",
    notes: [
      {
        title: "Headache, stomachache: the -ache words",
        text: "“Ache” means a pain that stays. Put it after a body part to make one word: headache, stomachache. Use “I have a …” with these words: “I have a headache.” For other body parts, use “hurts”: “My back hurts.” “Sore” is for pain when you use or touch something, like your throat: “My throat is sore.” You can't point at a word, so “It hurts here” works for any part of your body.",
        examples: [p("I have a headache", "My head hurts"), p("I have a stomachache", "My stomach hurts"), p("My back hurts", "I feel pain in my back"), p("My throat is sore", "My throat hurts when I swallow")],
      },
      {
        title: "Should or have to?",
        text: "Both come before a verb, with no “to” after “should”: “You should rest” (not “should to rest”). “Should” is advice: it's a good idea. “Have to” is a rule: you need to do it. The doctor says “You should rest” and “You have to take this twice a day.” Later you can tell a friend: “I should rest” and “I have to take it twice a day.” To ask for advice, put “should” first: “Should I take it with water?”",
        examples: [p("You should rest", "Advice: it's a good idea to rest"), p("You have to take this twice a day", "A rule: two times every day"), p("Should I take it with water?", "Asking for advice")],
      },
      {
        title: "Being polite at the doctor's",
        text: "English has one “you” for everyone. You're polite with small words instead: please, thank you, and “Could you …?” for requests. You can say “doctor” as a name: “Thank you, doctor.” At a pharmacy you can say “sir” to a man or “ma'am” to a woman, but “Excuse me” and “please” are enough. “I've had a cough for three days” uses “for” to say how long: for two days, for a week.",
        examples: [p("Thank you, doctor", "Saying thanks to the doctor"), p("Could you say that again?", "A polite request"), p("I've had a cough for three days", "The cough started three days ago")],
      },
    ],
    sounds: [
      {
        word: "Should",
        tip: "The l is silent and the vowel is short, like the oo in book: SHUD. In a sentence it gets even weaker, like the a in about: you-shuhd-REST. Put the strong beat on the verb after it, not on “should”.",
      },
      {
        word: "Doctor / medicine",
        tip: "Stress the first part and keep the rest weak: DOK-ter, MED-ih-sin. Don't stress the end like docTOR or mediCINE. Americans say the r at the end of “doctor”, with the tongue curled back and not touching anything.",
      },
      {
        word: "Headache",
        tip: "“Ache” sounds like the letter A plus k: HED-ake. The ch is a k sound here, not ch as in cheese. Start “head” with a soft breath, like fogging a window, not silent and not a hard throat sound.",
      },
    ],
    regional: [
      {
        en: "A shop that sells medicine",
        spain: "Pharmacy / drugstore",
        latam: "Chemist's",
        note: "Americans often say “the drugstore” or “the pharmacy”, like CVS or Walgreens. A drugstore also sells snacks, cards and shampoo.",
      },
      {
        en: "Having a cold",
        spain: "I have a cold",
        latam: "I've got a cold",
        note: "Americans can say both, but “I have a cold” is the most common. In fast speech: “I've gotta cold.”",
      },
      {
        en: "The place you see your doctor",
        spain: "The doctor's office",
        latam: "The surgery",
        note: "In the US a “surgery” is an operation, not a place. Americans say “I'm at the doctor's” or “I have a doctor's appointment.”",
      },
      {
        en: "A common pill for pain and fever",
        spain: "Acetaminophen (Tylenol)",
        latam: "Paracetamol",
        note: "In a US drugstore, ask for “Tylenol” or “something for a headache”.",
      },
      { en: "Hospital emergency room", spain: "The ER", latam: "A&E", note: "Americans say “the E-R”. In an emergency in the US, call 911." },
    ],
  },
  17: {
    intro: "Saying what you've done today, talking about your experiences and sharing your news.",
    notes: [
      {
        title: "I've, she's, haven't: the present perfect",
        text: "Use have or has plus a past form of the verb (worked, had, seen) to talk about things up to now, like today or your whole life. Use has with he, she and it. In speech, Americans almost always shorten it: I have = I've, we have = we've, she has = she's, have not = haven't. To ask, put have first: “Have you finished?” The short answers are “Yes, I have” and “No, I haven't”. To be polite, add sir or ma'am: “Have you finished, ma'am?”",
        examples: [p("I've worked a lot today", "Today I did a lot of work"), p("She's moved to Boston", "She lives in Boston now"), p("Have you finished?", "Asking if someone is done"), p("No, I haven't", "Short no answer")],
      },
      {
        title: "Just, already, yet, ever, never",
        text: "These small words often go with the present perfect. Just means a moment ago. Already means sooner than you expected. Yet means up to now, and it goes at the end of questions and “not” sentences. Ever asks about your whole life, and never means not at any time. Just, already, ever and never go between have and the verb: “I've just arrived”, “I've never tried sushi”.",
        examples: [p("I've just arrived", "I arrived a moment ago"), p("I've already seen it", "I saw it before now"), p("Has he arrived yet?", "Asking if he is here now"), p("Have you ever ridden a horse?", "Asking about an experience in your life")],
      },
      {
        title: "Irregular forms: had, been, seen, eaten",
        text: "Most verbs add -ed: work → worked, play → played, pass → passed. But many common verbs have their own form, and you just learn them. Some are the same as the simple past: have → had, buy → bought. Others are different: be → been, see → seen, eat → eaten, do → done, ride → ridden. Note “been to” for places you've visited: “I've been to Mexico”.",
        examples: [p("I've had breakfast", "My breakfast is done today"), p("We've bought a car", "We have a new car now"), p("I haven't eaten yet", "I have not eaten up to now"), p("I've already done it", "It's done, before now")],
      },
    ],
    sounds: [
      {
        word: "Worked, played, wanted",
        tip: "The -ed ending has three sounds. After k, p, s, sh, ch it's a t: “workt”, “past” (passed). After most other sounds it's a d: “playd”, “cawld” (called). Only after t or d do you add a syllable: “WAN-tid”. So worked and played are one syllable, never “work-ed”.",
      },
      {
        word: "I've",
        tip: "Have is weak here: say “I've” as one sound, like “aiv (ai as in Spanish “hay”)”, with a buzzing v (top teeth on your lower lip). Don't drop the v, because “I've had breakfast” and “I had breakfast” must sound different.",
      },
      { word: "Been", tip: "Americans say it short, like “bin”, with the i in ship. Don't stretch it to a long “been” like “bean”." },
    ],
    regional: [
      {
        en: "I arrived a moment ago",
        spain: "I just arrived",
        latam: "I've just arrived",
        note: "Americans often use the simple past with just, already and yet. Both are correct in the US, and “I've just arrived” is understood everywhere.",
      },
      {
        en: "Have you eaten yet?",
        spain: "Did you eat yet?",
        latam: "Have you eaten yet?",
        note: "In everyday American speech you'll hear “Did you eat yet?” a lot, often said fast like “Jeet yet?”.",
      },
      {
        en: "I have a new job (news)",
        spain: "I got a new job",
        latam: "I've got a new job",
        note: "In the US, “I've got” usually just means “I have”, so Americans share this news with “I got a new job” or “I've found a new job”. “I've got news” (I have news) is very natural.",
      },
      { en: "I've been on a trip", spain: "I've been on vacation", latam: "I've been on holiday" },
      {
        en: "I passed my exam",
        spain: "I passed my test",
        latam: "I passed my exam",
        note: "Americans use exam too, but test is more common in daily talk, for school and for a driving test.",
      },
    ],
  },
  18: {
    intro: "Talking about plans, saying when, and saying what you would like to do.",
    notes: [
      {
        title: "Plans with “going to”",
        text: "Use “be going to” + a verb for something you’ve already planned: I’m going to study, we’re going to visit my aunt. For “no”, add not: I’m not going to go. For a question, put am, is or are before the person: Are you going to come? What are you going to do? Americans often say “going to” fast, so it sounds like “gonna”: I’m gonna study. You can say “gonna” with friends, but write “going to”. When “going” is the only verb, it doesn’t change: I’m going to Chicago, not “I’m gonna Chicago”.",
        examples: [p("I'm going to study tonight", "My plan for tonight: to study"), p("I'm not going to go", "Saying you have no plan to go"), p("What are you going to do?", "Asking about someone's plans")],
      },
      {
        title: "“I'll”: deciding right now",
        text: "“I'll” is short for “I will”. Use it when you decide in the moment: to offer help (I’ll book the hotel) or to promise (I’ll call you tomorrow). Use “going to” for a plan you made before. “It’ll” (it will) is for a guess about the future: I think it’ll be fun. In speech, Americans almost always say “I'll” and “it'll”; “I will” sounds strong, like a very firm promise.",
        examples: [p("I'll book the hotel", "Offering to reserve the hotel"), p("I'll call you tomorrow", "A promise to phone tomorrow"), p("I think it'll be fun", "Guessing the trip will be good")],
      },
      {
        title: "Wishes: “I'd like to”, “I want to”",
        text: "“I'd like to” is short for “I would like to”. It’s a soft, polite way to say a wish: I’d like to learn to drive. “I’d love to” is a stronger wish. “I want to” is more direct; it’s fine for your own wishes, but in a shop or with a stranger, “I’d like…” and “Could you…?” sound more polite. To ask, say “What would you like to do?” In fast speech, “want to” often sounds like “wanna”: I wanna buy a car. Say it, but don’t write it.",
        examples: [p("I'd like to live by the sea", "A wish: a home near the sea"), p("What would you like to do?", "Asking about someone's wishes"), p("I want to buy a car", "Saying what you want")],
      },
    ],
    sounds: [
      {
        word: "Going to (gonna)",
        tip: "In fast speech it’s two quick, soft syllables: GUN-uh. Both vowels are like the u in “cup”. Don’t say every letter of “go-ing to”.",
      },
      {
        word: "I'll",
        tip: "One syllable, like “aisle”: say “eye”, then lift your tongue for a soft l at the end. Don’t add a vowel after the l. “It'll” is “IT-ul”, with a soft t.",
      },
      { word: "Want to (wanna)", tip: "The t often disappears: “want to” sounds like WAH-nuh. In “I'd like to”, the t in “to” is soft and quick: I'd LIKE tuh." },
    ],
    regional: [
      {
        en: "A trip away from work or school",
        spain: "Vacation",
        latam: "Holiday",
        note: "Americans say “I'm going on vacation”; a holiday in the US is a special day, like the Fourth of July.",
      },
      {
        en: "Saturday and Sunday",
        spain: "On the weekend",
        latam: "At the weekend",
        note: "An American says “What are you gonna do on the weekend?” or “this weekend”.",
      },
      { en: "To phone someone", spain: "I'll call you", latam: "I'll ring you (or call you)", note: "Americans say “call”: “I'll call you tomorrow.”" },
      { en: "A film at the cinema", spain: "A movie", latam: "A film", note: "An American says “I'm gonna see a movie tonight.”" },
    ],
  },
  19: {
    intro: "Saying what you did, where you went and how it was, with the past simple.",
    notes: [
      {
        title: "Did you…? I didn't…",
        text: "To ask about the past, put did before you: “What did you do?”, “Did you go anywhere?” After did, the verb goes back to its basic form: “Did you go?”, not “Did you went?” The same is true after didn't: “I didn't go out.” For a short answer, just say “Yes, I did” or “No, I didn't.” “How was your weekend?” is a friendly, polite question. Americans ask it at work on Monday morning, and a short answer like “It was great, thanks. And you?” is perfect.",
        examples: [p("What did you do yesterday?", "Asking about someone's day yesterday"), p("Did you go anywhere?", "Asking if someone went out somewhere"), p("No, I didn't", "A short no to a did question"), p("I didn't go out", "I was at home, not outside")],
      },
      {
        title: "Regular and irregular past",
        text: "Most verbs add -ed for the past: stay → stayed, watch → watched, visit → visited. Some common verbs are irregular, so learn each one: go → went, meet → met, have → had, see → saw. For be, use was with I, he, she and it, and were with you, we and they. Add not for a no: “It wasn't very good.”",
        examples: [p("I stayed at home", "I was at home all day"), p("We went to the beach", "Saying where you and others went"), p("I met my friends", "Saying who you saw"), p("We had a great time", "Saying you all enjoyed it a lot"), p("It was great", "Saying it was very good")],
      },
      {
        title: "Saying when",
        text: "Put the time at the end or the start of the sentence. Use last with night, weekend and week: “last night”, “last weekend”. Don't say “the last weekend.” Use on with days: “on Saturday morning.” Use ago after the time: “two days ago.” Use at with clock times: “at about nine.”",
        examples: [p("Last night", "Yesterday evening"), p("On Saturday morning", "Saying the day and part of the day"), p("Two days ago", "Saying how long before now"), p("At about nine", "Around nine o'clock")],
      },
    ],
    sounds: [
      {
        word: "Watched, stayed, visited",
        tip: "The -ed has three sounds. After sounds like ch, k or sh, it's a t: watched is one syllable: watch + t. After most other sounds, it's a d: stayed is STAYD, cleaned is KLEEND. Only after t or d do you add a syllable: visited is VIZ-ih-tid. Don't say “watch-ed” or “stay-ed.”",
      },
      {
        word: "Was",
        tip: "In a sentence, was is weak and fast, like “wuz”: “it-wuz-GREAT.” The stress goes on the opinion word, not on was. Were is weak too, like “wer.” Only “wasn't” keeps its stress: WUZ-nt.",
      },
      {
        word: "Went",
        tip: "Past verbs carry the stress: “we WENT to the BEACH”, “I STAYED at HOME”, “I MET my FRIENDS.” Say the t at the end of went and met clearly. Start “had” with a real breath, h, like blowing on a cold window. It's not “ad.”",
      },
    ],
    regional: [
      {
        en: "A film",
        spain: "I watched a movie",
        latam: "I watched a film",
        note: "Americans say movie in everyday speech. Film sounds a little formal or artistic in the US.",
      },
      { en: "At the weekend", spain: "On the weekend", latam: "At the weekend", note: "An American says “What did you do on the weekend?” or just “last weekend.”" },
      {
        en: "Staying in",
        spain: "I stayed home",
        latam: "I stayed in / I stayed at home",
        note: "Americans often drop the at: “I stayed home.” “I stayed at home” is fine everywhere.",
      },
      { en: "A flat", spain: "I cleaned the apartment", latam: "I cleaned the flat" },
      {
        en: "What did you do?",
        spain: "Whadja do?",
        latam: "What did you do?",
        note: "In fast American speech, “What did you do?” often sounds like “whaddya do?” or “whadja do?” You don't have to say it like this, but it helps to recognize it.",
      },
    ],
  },
  20: {
    intro: "Telling the story of a trip: where you went, what you did, what went wrong and how it ended.",
    notes: [
      {
        title: "The past simple: -ed and irregular forms",
        text: "To talk about a finished trip, use the past simple. Many verbs just add -ed: visit becomes visited, stay becomes stayed, travel becomes traveled, rain becomes rained. But many common verbs are irregular, and you learn them one by one: go becomes went, take becomes took, buy becomes bought, lose becomes lost, eat becomes ate, have becomes had. The past form is the same for I, we, she and they: “I went”, “we went”, “she went”.",
        examples: [p("We visited the old town", "visit, visited"), p("I took a lot of photos", "take, took"), p("I bought some presents", "buy, bought"), p("I lost my bag", "lose, lost")],
      },
      {
        title: "First, then, after that, in the end",
        text: "These little words put your story in order. Start with “First”. Use “Then” or “After that” for the next steps. They mean the same thing, so mix them and your story won't sound like a list. Finish with “In the end” or “Finally”. “In the end” often means “after all the problems”: the rain, the late train… but it was great. Put these words at the start of the sentence.",
        examples: [p("First we arrived at the hotel", "The first step"), p("Then we went out", "The next step"), p("After that it started to rain", "Another step"), p("In the end we had a great time", "How it finished")],
      },
      {
        title: "Questions about the past: did",
        text: "To ask about the past, use “did” and the normal verb, not the past form: “Where did you go?”, not “Where did you went?”. In the answer, use the past form: “I went to Lisbon.” “How long did it take?” asks how long the trip was, and “It took five hours” answers it. To be polite when a friend tells you about a problem, say “Oh no, that's too bad!”.",
        examples: [p("Where did you go?", "Asking about the place"), p("What did you do there?", "Asking about activities"), p("How long did it take?", "Asking about the time")],
      },
    ],
    sounds: [
      {
        word: "We went to Lisbon by plane",
        tip: "English has a strong beat in stories. Say the important words loud and long, and the small words short and quick: we WENT to LIS-bon by PLANE. “To” is fast and soft, almost “tuh”, and “by” is short and quick. Don't give every word the same weight. Don't give every word the same weight.",
      },
      {
        word: "Stayed, visited",
        tip: "The -ed ending is usually not an extra syllable: stayed is one sound, STAYD; rained is RAYND; walked is WAWKT, with a t sound. Only after t or d do you add a syllable: VI-zi-tid, STAR-tid.",
      },
      {
        word: "Bought",
        tip: "The letters gh are silent. Say BAWT, with an open aw sound, like the aw in saw, and a clear t at the end. “Took” has the short oo in book, and “lost” ends with s and t together, with no vowel after.",
      },
    ],
    regional: [
      {
        en: "A trip away from work",
        spain: "Vacation (my last vacation)",
        latam: "Holiday (my last holiday)",
        note: "Americans say “vacation”. “Holiday” in the US means a special day, like Thanksgiving.",
      },
      {
        en: "Traveled",
        spain: "Traveled (one l)",
        latam: "Travelled (two l's)",
        note: "Same word, same sound; only the spelling changes. Also: traveling, traveler.",
      },
      {
        en: "We stayed in a hotel",
        spain: "We stayed at a hotel",
        latam: "We stayed in a hotel",
        note: "Both are correct. In everyday speech, Americans often say “at a hotel”.",
      },
      {
        en: "A ticket there and back",
        spain: "A round-trip ticket",
        latam: "A return ticket",
        note: "Americans say “round-trip ticket”; “return ticket” is British. A one-way ticket is the same in both.",
      },
    ],
  },
  21: {
    intro: "Talking about your childhood, and comparing then and now.",
    notes: [
      {
        title: "Was and were: describing the past",
        text: "Was and were are the past of am, is and are. Use was with I, he, she and it. Use were with you, we and they. For the negative, add n't: wasn't, weren't. To say something existed, use “There was” for one thing and “There were” for more than one. In questions, was or were goes before the subject: “Were you shy?”, “Where were you born?”",
        examples: [p("I was very shy", "Describes how you were as a child"), p("The houses were small", "Describes the homes in your town"), p("There weren't many cars", "Says there were only a few cars"), p("Where were you born?", "Asks where someone's life started")],
      },
      {
        title: "Used to: then, but not now",
        text: "“Used to” plus a verb means something was true or happened often in the past, but not today. It's the same for everyone: I used to, she used to, we used to. In negatives and questions, say “use to” with no d, after did or didn't: “I didn't use to like fish”, “Did you use to play outside?” Add “Now…” to compare with today. For one single event, use the normal past: “I was born in Peru”, not “I used to be born”.",
        examples: [p("I used to be shy", "Says you were shy before, but not now"), p("I didn't use to like fish", "Says you didn't like fish before"), p("Now I love it", "Says you really like it today"), p("What did you use to do?", "Asks about someone's old habits")],
      },
      {
        title: "Friendly and polite questions",
        text: "Questions about someone's childhood are friendly small talk in the US. “Where were you born?” and “What did you use to do?” are fine with anyone. To be extra polite with someone new, add a soft start: “Can I ask, where were you born?” With an older person you can say ma'am or sir, but between friends just use their name.",
        examples: [p("Can I ask, where were you born?", "A softer, polite way to ask"), p("Did you use to play outside?", "Asks about someone's childhood habit")],
      },
    ],
    sounds: [
      {
        word: "Used to",
        tip: "Americans say it like one word: “YOOS-ta”. The d is silent, the s is soft like in “yes”, and “to” becomes a quick, weak “ta”. Don't say “yoozed too”.",
      },
      {
        word: "Was / Were",
        tip: "In fast speech they are short and weak. “I was born” sounds like “I wuz born”, and “we were” sounds like “we wer”, with the vowel of “her”. Only stress them in short answers: “Yes, it WAS.”",
      },
      {
        word: "Little",
        tip: "The i is short, like the i in ship or lit, not long like the ee in see: say “LIT-l”, not “lee-tle”. Americans make the tt a quick, soft d sound: “LID-l”. The end is just an l, with no vowel after it.",
      },
    ],
    regional: [
      {
        en: "The sport with a round ball and goals",
        spain: "Soccer",
        latam: "Football",
        note: "In the US, football is a different game. Americans say “We used to play soccer.”",
      },
      { en: "A child", spain: "A kid", latam: "A child (a kid)", note: "In everyday speech Americans often say “When I was a kid” instead of “When I was little”." },
      {
        en: "Your grandmother and grandfather",
        spain: "Grandma and Grandpa",
        latam: "Gran (Nan) and Grandad",
        note: "An American says “I lived with my grandma and grandpa” when talking casually.",
      },
      { en: "The first school, for ages 6 to 11", spain: "Elementary school", latam: "Primary school" },
      { en: "Where you live", spain: "Apartment, neighborhood", latam: "Flat, neighbourhood", note: "American spelling drops the u: neighborhood, color, favorite." },
    ],
  },
  22: {
    intro: "Making phone calls, leaving messages, booking appointments, and asking for help at the post office and the bank.",
    notes: [
      {
        title: "Polite requests: Could you…? and I'd like to…",
        text: "English has no polite “you”. You sound polite through other words. “Could you…?” and “Could I…?” are softer than “Can you…?”, so they’re great with people you don’t know. Let your voice rise at the end: “Could you call me back?” goes up on “back”. A flat or falling voice can sound like an order. “I’d like to…” (I would like to) is the polite way to say what you want, followed by an action word: “I’d like to send…”, “I’d like to open…”. Add “please” to sound even nicer. Staff may call you “sir” (to a man) or “ma’am” (to a woman). This is polite, not formal.",
        examples: [p("Could I speak to Dr. Smith?", "Politely asking for a person on the phone"), p("Could you help me, please?", "Politely asking for help"), p("I'd like to make an appointment", "Asking to book a time to see someone")],
      },
      {
        title: "Phone numbers: one by one",
        text: "Say phone numbers one digit at a time, not as big numbers: 555-123 is “five five five, one two three”, not “five hundred fifty-five”. Make a short pause between the groups. For 0, most Americans say “oh”, like the letter O: 555-0123 is “five five five, oh one two three”. Say the number slowly. The other person is writing it down.",
        examples: [p("My number is five five five, one two three", "Giving your phone number digit by digit"), p("It's five five five, oh four two", "A number with 0, said as “oh”")],
      },
      {
        title: "At ten, on Tuesday",
        text: "Use “at” for a clock time and “on” for a day: “at ten o’clock”, “on Tuesday”. Together, the day usually comes first: “on Tuesday at ten”. You can also just say the time, with “o’clock” or without it: “Ten is fine” and “Ten o’clock is fine” are both natural.",
        examples: [p("Are you free on Tuesday?", "Asking if Tuesday is possible"), p("Ten o'clock is fine", "Saying yes to the time"), p("My appointment is at ten", "Saying the time of your appointment")],
      },
    ],
    sounds: [
      {
        word: "Could",
        tip: "The l is silent. Say “kood”, like “good” with a k, and use the short oo in “book”. In fast speech, “could you” becomes one word: “KOO-joo”. Let your voice rise at the end of the question.",
      },
      {
        word: "This / Thank you",
        tip: "For th, put your tongue lightly between your teeth. “This” is buzzy (not “dis” or “zis”). “Thank” is just air (not “tank” or “sank”).",
      },
      {
        word: "Spain / Stamps",
        tip: "Start right on the s, with no extra “e” before it: “SPAYN”, not “es-PAYN”, and “STAMPS”, not “es-TAMPS”. Say the final ps in “stamps” clearly.",
      },
    ],
    regional: [
      { en: "A phone you carry with you", spain: "Cell phone", latam: "Mobile (phone)", note: "Americans often just say “my cell” or “my phone”." },
      {
        en: "Please wait on the line",
        spain: "Could you hold on, please?",
        latam: "Could you hold the line, please?",
        note: "In everyday speech, Americans also say “Hold on a sec” or “One moment, please”.",
      },
      { en: "Phone me again later", spain: "Could you call me back?", latam: "Could you ring me back?", note: "In the US, people “call”. They don’t “ring” someone." },
      {
        en: "Send a letter",
        spain: "Mail a letter",
        latam: "Post a letter",
        note: "Both say “post office”, but Americans talk about “the mail”. “I'd like to send this” works everywhere.",
      },
      { en: "The number for your address", spain: "Zip code", latam: "Postcode" },
      { en: "A normal bank account for everyday money", spain: "Checking account", latam: "Current account", note: "“I'd like to open an account” works in both." },
    ],
  },
  23: {
    intro: "Giving directions, polite instructions, cooking steps and advice. Most of these phrases start with a verb, and many use “if”.",
    notes: [
      {
        title: "Start with the verb",
        text: "To give an instruction, start with the verb. Don't say “you”: just “Turn left”, “Cut the onions”, “Wait here”. To say “not”, put “Don't” before the verb: “Don't turn here”. The verb is the same for one person or many people. To make an instruction polite, add “please” at the start or the end: “Please sit down”, “Wait here, please”. For a very polite request, use “Could you…?”: “Could you close the door, please?” With a stranger, you can add “sir” or “ma'am”: “Wait here, please, ma'am.”",
        examples: [p("Turn left at the corner", "An instruction: start with the verb"), p("Don't touch that", "Don't + verb: telling someone not to do it"), p("Please sit down", "Please makes it polite"), p("Could you close the door, please?", "A very polite request")],
      },
      {
        title: "If + present",
        text: "Use “if” to say when something happens. After “if”, use the present, not “will”: “If it rains”, not “If it will rain”. Then give the instruction or the result: “If it rains, take an umbrella.” When “if” comes first, write a comma. You can also put the “if” part at the end, with no comma: “Please call me if you're late.”",
        examples: [p("If it rains, take an umbrella", "If + present, then an instruction"), p("If you see the bank, you're close", "If + present, then a fact"), p("Please call me if you're late", "The if part can come at the end")],
      },
      {
        title: "Three ways to give advice",
        text: "An instruction is strong advice: “Go to bed.” “You should…” is softer and very common: “You should drink more water.” “Why don't you…?” is the friendliest: it sounds like an idea, not an order. After “should” and “Why don't you”, use the verb with no ending: “You should rest”, “Why don't you try it?” To answer advice, say “That's a good idea” or “Thanks!”.",
        examples: [p("If you're tired, go to bed", "Strong advice"), p("You should drink more water", "Softer advice"), p("Why don't you try it?", "A friendly suggestion"), p("That's a good idea", "Answering advice")],
      },
    ],
    sounds: [
      {
        word: "Turn left / Cut the onions",
        tip: "In an instruction, the verb is strong and clear: TURN left, CUT the onions, ADD some salt. Say the final consonant too: the n in “turn”, the t in “cut”, the d in “add”. Don't add a vowel after it: “cut”, not “cut-uh”.",
      },
      {
        word: "If you're",
        tip: "Americans join these words into one sound: i-fyer. Don't stop between “if” and “you”. The same in “if it”: i-fit. And “Why don't you” often sounds like “why-DOAN-chuh”.",
      },
      {
        word: "To / The",
        tip: "In a sentence, “to” and “the” are short and weak, like “tuh” and “thuh”: go-tuh-BED, take-thuh-SEK-und-street. Before a vowel, “the” sounds like “thee”: thee-UN-yunz. For “th”, put your tongue lightly between your teeth: it is not a d, a z or an f.",
      },
    ],
    regional: [
      {
        en: "Go straight",
        spain: "Go straight / Go straight ahead",
        latam: "Go straight on",
        note: "In everyday American speech: “Go straight two blocks and turn left.” Americans count blocks.",
      },
      {
        en: "Phone me if you're late",
        spain: "Call me if you're late",
        latam: "Ring me if you're late",
        note: "Americans always say “call”. A common casual form is “Give me a call”.",
      },
      { en: "Where you cook with heat", spain: "Stove", latam: "Hob / Cooker", note: "An American says: “Cook it on the stove for ten minutes.”" },
      { en: "A green herb for salads", spain: "Cilantro", latam: "Coriander" },
      {
        en: "Polite words to a stranger",
        spain: "Sir / Ma'am",
        latam: "Sir / Madam",
        note: "“Ma'am” is very common in the US, especially in the South. You can always just say “please”.",
      },
    ],
  },
  24: {
    intro: "Giving your opinion, agreeing and disagreeing, and comparing places.",
    notes: [
      {
        title: "I think… and I don't think…",
        text: "To give an opinion, start with “I think” and then say the rest: “I think it's great.” For a negative opinion, Americans usually make “think” negative: “I don't think it's good.” This is more natural than “I think it's not good.” To ask someone's opinion, say “What do you think?” A short answer is “I think so” (yes, probably). “In my opinion” means the same as “I think”, but it's a little stronger.",
        examples: [p("I think it's great", "Gives a good opinion"), p("I don't think it's good", "Gives a negative opinion"), p("What do you think?", "Asks for someone's opinion"), p("I think so", "Says yes, probably")],
      },
      {
        title: "Bigger, more interesting, the best",
        text: "To compare two things, add -er to short words and use “than”: cheap, cheaper than. Some words double the last letter: big, bigger. For long words, say “more”: more interesting than, more beautiful than. To say something is number one, use “the” and add -est: the cheapest, the biggest. For long words, say “the most”: the most interesting. Two words are different: good, better, the best, and bad, worse, the worst.",
        examples: [p("It's bigger than my town", "Compares size"), p("This is more interesting than that", "Compares two things"), p("It's the cheapest", "Says it costs the least"), p("The worst thing is the traffic", "Says the bad thing")],
      },
      {
        title: "Disagreeing politely",
        text: "“I don't agree” is fine, but it can sound strong. To be softer, start with a question or show doubt: “Really? I think it's the same” or “I'm not sure.” When you agree, “You're right” and “That's true” are warm and friendly. To invite someone politely, use “would”: “Would you like to visit?” With people you don't know, you can add “please”, “sir” or “ma'am”.",
        examples: [p("Really? I think it's the same", "A polite doubt: there's no difference"), p("I'm not sure", "Says you don't know yet"), p("You're right", "Says the other person is correct"), p("Would you like to visit?", "Invites someone to come")],
      },
    ],
    sounds: [
      {
        word: "I think it's great",
        tip: "To show your opinion, say the important words louder and a little longer: i THINK it's GREAT. To disagree, stress the word that changes: i DON'T agree. Small words like “it's” and “the” stay short and quick.",
      },
      {
        word: "The best, the cheapest",
        tip: "Say the whole end: s and then a clear t, like “BEST”, “CHEE-pist”, “BIG-ist”. Don't drop the t, and don't add a vowel after it (not “beste”). In “cheapest” and “biggest”, the -est is weak, like the i in ship: “-ist”.",
      },
      {
        word: "Interesting, beautiful",
        tip: "Stress the first syllable and keep the rest weak and quick. Many Americans say “interesting” with three syllables: IN-truh-sting. “Beautiful” is BYOO-tuh-full. Don't stress the end, and don't say every vowel clearly.",
      },
    ],
    regional: [
      {
        en: "An informal “I think”",
        spain: "I guess",
        latam: "I reckon",
        note: "In everyday talk, Americans often say “I guess it's OK” for a soft opinion. “I think” works everywhere.",
      },
      {
        en: "A very good opinion",
        spain: "It's awesome",
        latam: "It's brilliant",
        note: "Americans say “awesome” all the time: “That place is awesome!” In the US, “brilliant” usually means very smart.",
      },
      { en: "The center of a city", spain: "Downtown", latam: "The city centre", note: "Americans say “I live downtown” and spell it “center”: “the city center”." },
      {
        en: "A long wait in a row of people",
        spain: "The lines",
        latam: "The queues",
        note: "“The worst thing is the lines” is very American. In the US, “queue” is not an everyday word.",
      },
      {
        en: "Strong agreement",
        spain: "Totally!",
        latam: "Absolutely!",
        note: "Americans often agree with “Yeah, totally!” or “For sure!” in everyday speech. “I agree” is fine everywhere.",
      },
    ],
  },
  25: {
    intro: "How to ask for help when you're stuck, how to talk about a thing when you don't know its name, and how to keep talking while you think.",
    notes: [
      {
        title: "Polite requests with “Could you…?”",
        text: "“Could you…?” is the polite way to ask someone to do something. Put the action right after it: “Could you repeat that?”, “Could you speak more slowly?”, “Could you write it down?”. Add “please” to be extra polite. With a stranger, you can add “sir” (to a man) or “ma'am” (to a woman): “Could you repeat that, sir?”. “Sorry, what was that?” is shorter and very friendly, good with people you know.",
        examples: [p("Could you repeat that, please?", "Polite: say it again"), p("Could you speak more slowly, ma'am?", "Polite: slow down (to a woman)"), p("Sorry, what was that?", "Quick and friendly: say it again")],
      },
      {
        title: "Talking around a word",
        text: "Don't know the word? Describe it. Say what it does: “It's a thing for” + a verb with -ing (cutting, opening). Say what type it is: “It's a kind of fruit”. Say how people use it: “It's something you” + a verb (wear, eat). Compare it: “It's like a big spoon”. Then give the size, color or shape: “It's small and round”. People will help you find the word.",
        examples: [p("It's a thing for cutting paper", "Say what it does"), p("It's something you wear", "Say how people use it"), p("It's like a big spoon", "Compare it to something")],
      },
      {
        title: "Fillers: “um”, “well”, “let me see”",
        text: "Americans don't stay silent when they think. They say “um”, “well” or “let me see”, and the other person waits. Say the filler with your voice going up a little, then pause: “Well… let me see.” This tells people you're not finished. “That's a good question” and “Give me a second” also buy you time in a nice way.",
        examples: [p("Um, how can I say it?", "Look for the right words"), p("Well, let me see", "Start slowly while you think"), p("That's a good question. Let me think.", "Buy time before you answer")],
      },
    ],
    sounds: [
      {
        word: "Um… Well…",
        tip: "Let your voice go up a little at the end, then pause: “well?” not a flat “well.”. A falling voice sounds like you're finished. Start “well” with round lips, like a quick “oo”, not a v: WEL.",
      },
      {
        word: "Could you speak more SLOWLY?",
        tip: "Put the strongest stress on the word that matters most. Make it louder and longer: “more SLOW-lee”, “What does THAT mean?”, “Sorry, what was THAT?”. The small words (you, does, was) stay short and soft, like “yuh”, “duz”, “wuz”.",
      },
      {
        word: "Could you repeat that?",
        tip: "Say it slowly and clearly, one word at a time if you need to. The l in “could” is silent and “could you” joins: COOD-joo. Then ri-PEET, with a long ee like in “see”. Finish the t in “that” with a small stop: don't add an extra vowel after it.",
      },
    ],
    regional: [
      {
        en: "Asking someone to say it again (short)",
        spain: "Sorry? / Excuse me?",
        latam: "Sorry? / Pardon?",
        note: "In everyday speech, Americans often just say “Sorry?” or, with friends, “What?” or “Huh?”. “Pardon?” sounds a little formal in the US.",
      },
      {
        en: "A filler while you think",
        spain: "Um…",
        latam: "Erm…",
        note: "Americans say “um” or “uh”. In British writing you often see “erm”, but it sounds about the same.",
      },
      {
        en: "Asking someone to wait a little",
        spain: "Just a second / Give me a second",
        latam: "Hang on a sec / Half a mo",
        note: "Americans also say “One sec” or “Hold on” with friends.",
      },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
