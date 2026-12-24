import type { Guide, Phrase } from "@/lib/course/types";

/** The unit guides (grammar, sounds, Japan and the Kansai way of talking) and the "good to know" notes. Added unit by unit with the drafter. */

const p = (es: string, en: string): Phrase => ({ es, en });
export const guides: Record<number, Guide> = {
  1: {
    intro: "Greeting people, saying your name and where you are from, and asking how someone is.",
    notes: [
      {
        title: "Romaji, kana and spaces",
        text: "Japanese is written in kana (two sound alphabets) and kanji (characters that carry meaning). This course shows romaji first, which is Japanese written in our letters, so you can start speaking right away. The kana track runs beside the units, so you can learn to read at your own pace. Real Japanese is written with no spaces between words. Here we put a space between words so you can see where each one starts and ends.",
        examples: [p("Watashi wa Yui desu.", "I'm Yui"), p("Konnichiwa.", "Hello")],
      },
      {
        title: "X wa Y desu",
        text: "This is your first sentence pattern. Wa marks the topic, the thing you are talking about. It is written with the kana は, which is usually read “ha”, but here it is always said “wa”. Desu comes at the end. It works like “am”, “is” or “are”, and it makes the sentence polite. No joins two words like “of” or the English ’s: watashi no namae is “my name”. You don't need to say watashi every time: “Yui desu” is enough when it's clear who you mean.",
        examples: [p("Watashi wa Yui desu.", "I'm Yui"), p("Shusshin wa Rondon desu.", "I'm from London"), p("Watashi no namae wa Yui desu.", "My name is Yui")],
      },
      {
        title: "Ka makes a question",
        text: "To ask a question, add ka to the end of a sentence. Nothing else changes, and the word order stays the same. “Genki desu” means “I'm fine”, so “Ogenki desu ka?” asks “Are you well?” To speak to someone, use their name and -san (Tanaka-san) instead of “you”. Japanese speakers rarely say anata to a person whose name they know.",
        examples: [p("Tanaka-san desu ka?", "Are you Mr. Tanaka? / Are you Ms. Tanaka?"), p("Ogenki desu ka?", "How are you? (polite)"), p("Onamae wa nan desu ka?", "What's your name? (polite)")],
      },
    ],
    sounds: [
      { word: "Desu", tip: "The u at the end is almost silent, so it sounds like “dess”. The same goes for “-masu”, which sounds like “mass”." },
      { word: "Konnichiwa", tip: "Hold the double n for an extra beat, and keep every syllable even: kon-nee-chee-wah." },
      { word: "Sayōnara", tip: "The ō is a long o. Hold it twice as long as a short one: sah-yoh-oh-nah-rah. If you make it short, the word sounds wrong." },
    ],
    regional: [
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "Ookini is the warm Osaka thank-you. You hear it most from older people and in shops. Arigatō gozaimasu works everywhere.",
      },
      {
        en: "No, that's not right",
        spain: "Iie, chigaimasu.",
        latam: "Iie, chaimasu.",
        note: "Chaimasu is the Kansai way to say chigaimasu. It is friendly and casual.",
      },
      {
        en: "That's right",
        spain: "Sō desu.",
        latam: "Sō ya.",
        note: "Sō ya is relaxed, for friends only. With strangers and staff, Kansai people also say Sō desu.",
      },
      {
        en: "How's it going?",
        spain: "Ogenki desu ka?",
        latam: "Mōkarimakka?",
        note: "Mōkarimakka (Making money?) is the famous old Osaka shopkeeper greeting. The answer is Bochi bochi denna (So-so). Today people mostly say it as a joke. Standard Japanese is used in class, on TV and with people you don't know, so learn that first. In Osaka you will hear Kansai speech among friends and locals.",
      },
    ],
  },
  2: {
    intro: "Ordering, pointing at things, asking the price and paying.",
    notes: [
      {
        title: "o kudasai: asking for something",
        text: "To ask for something, say the thing, then o kudasai: Koohii o kudasai (Coffee, please). The little word o marks the thing you want. Japanese has no a or the, and no plurals, so Keeki o kudasai can mean “a cake” or “some cake”. To ask for two things, join them with to (and): Koohii to mizu o kudasai. When someone offers something or you want them to go ahead, Onegaishimasu (Please) works on its own.",
        examples: [p("Koohii o kudasai.", "Coffee, please."), p("Koohii to mizu o kudasai.", "Coffee and water, please."), p("Genkin de onegaishimasu.", "Cash, please.")],
      },
      {
        title: "Kore, sore, are: this and that",
        text: "Japanese has three words for pointing. Kore is a thing near you: this. Sore is a thing near the person you are talking to: that. Are is a thing far from both of you: that over there. Use them with the phrases you know: Kore o kudasai (This one, please), Sore wa nan desu ka? (What is that?). On a menu or in a display case, just point and say Kore o kudasai.",
        examples: [p("Kore o kudasai.", "This one, please."), p("Sore wa nan desu ka?", "What is that?"), p("Are wa nan desu ka?", "What is that over there?")],
      },
      {
        title: "Prices: number + en + desu",
        text: "To ask the price, say Ikura desu ka? (How much is it?), or point first: Kore wa ikura desu ka? (How much is this?). For the total, say Zenbu de ikura desu ka? The answer is the number, then en (yen), then desu: Sanbyaku en desu (It's 300 yen). The same word works for one yen or a thousand, because Japanese has no plurals.",
        examples: [p("Kore wa ikura desu ka?", "How much is this?"), p("Sanbyaku en desu.", "It's 300 yen."), p("Hyakugojuu en desu.", "It's 150 yen.")],
      },
    ],
    sounds: [
      { word: "Koohii", tip: "Two long sounds. Hold the oo and the ii for two beats each: koh-oh-hee-ee. A short ko-hi sounds like a different word." },
      { word: "En", tip: "Japanese says en, like the start of “end”, not “yen”: sahn-byah-koo en dess." },
      {
        word: "Tsukaemasu",
        tip: "Tsu starts like the end of “cats”, and the u is almost silent. The final u in masu and desu nearly disappears too: ts-kah-eh-mass.",
      },
    ],
    regional: [
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "You'll hear ookini from shop and café staff in Osaka. Arigatō gozaimasu is understood and polite everywhere.",
      },
      {
        en: "How much is it?",
        spain: "Ikura desu ka?",
        latam: "Nanbo desu ka?",
        note: "Nanbo is the Osaka way to ask a price, common at markets. Use Ikura desu ka? anywhere in Japan.",
      },
      {
        en: "Iced coffee",
        spain: "Aisu koohii",
        latam: "Reikoo",
        note: "Reikoo is an old Osaka café word you may still see on menus. Aisu koohii works everywhere, including Osaka.",
      },
    ],
  },
  3: {
    intro: "Asking where a place is, and understanding the answer.",
    notes: [
      {
        title: "Wa doko desu ka: where is it?",
        text: "To ask where a place is, say the place, then wa doko desu ka. Doko means “where”. You already know this pattern from Shusshin wa doko desu ka? (Where are you from?). Start with Sumimasen (Excuse me) to stop a stranger politely. The answer is usually short: just the place and desu, like Asoko desu (It's over there) or Migi desu (It's on the right).",
        examples: [p("Sumimasen, eki wa doko desu ka?", "Excuse me, where is the station?"), p("Toire wa doko desu ka?", "Where is the toilet (restroom)?"), p("Migi desu.", "It's on the right.")],
      },
      {
        title: "Eki no tonari: next to the station",
        text: "Tonari means “next to”. In Japanese, the place comes first, then no, then tonari: Ginkō no tonari is “next to the bank”. It is the same no as in Watashi no namae (my name). Think of it as “the bank's next-door”. Add desu to make a full answer.",
        examples: [p("Ginkō no tonari desu.", "It's next to the bank."), p("Konbini no tonari desu.", "It's next to the convenience store."), p("Eki no tonari desu.", "It's next to the station.")],
      },
      {
        title: "Koko, soko, asoko",
        text: "These work just like kore, sore and are from Unit 2, but for places. Koko is “here”, near the speaker. Soko is “there”, near the person you are talking to. Asoko is “over there”, far from both of you. Doko, “where”, belongs to the same family. People often point while they say them, so watch their hand.",
        examples: [p("Koko desu.", "It's here."), p("Soko desu.", "It's there (near you)."), p("Asoko desu.", "It's over there.")],
      },
    ],
    sounds: [
      { word: "Massugu", tip: "The double s is a tiny pause before the s, like in “bus stop”: mass-soo-goo." },
      { word: "Konbini", tip: "The n turns into an m before the b, because your lips close anyway: kom-bee-nee." },
      { word: "Sumimasen", tip: "The first u almost disappears: s'mee-ma-sen. Keep every beat even, with no strong stress." },
    ],
    regional: [
      { en: "It's here.", spain: "Koko desu.", latam: "Koko ya.", note: "Kansai uses ya where Tokyo uses da or desu, in relaxed talk." },
      { en: "Excuse me", spain: "Sumimasen.", latam: "Sunmasen.", note: "You will hear sunmasen in Osaka streets and shops; sumimasen is understood everywhere." },
      {
        en: "No, that's not right.",
        spain: "Iie, chigaimasu.",
        latam: "Chaimasu.",
        note: "Kansai people say chau with friends and chaimasu to be a bit more polite.",
      },
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "Ookini is warm and old-fashioned, often heard from shop staff. Standard Japanese is used on TV, in stations and at work everywhere; Kansai speech is for everyday chat in and around Osaka. As a learner, use the standard forms.",
      },
    ],
  },
  4: {
    intro: "Asking for food, counting, understanding prices, and finishing an order at a market stall.",
    notes: [
      {
        title: "Numbers 1 to 99",
        text: "Learn 1 to 10 first: ichi, ni, san, yon, go, roku, nana, hachi, kyuu, juu. (You may also hear shi for 4 and shichi for 7.) Then build the rest like blocks. 11 is ten + one: juuichi. 20 is two tens: nijuu. 25 is two tens + five: nijuugo. 99 is kyuujuukyuu. Once you know 1 to 10, you can say every number up to 99.",
        examples: [p("Juuichi", "11"), p("Nijuu", "20"), p("Nijuugo", "25")],
      },
      {
        title: "Hundreds and thousands",
        text: "100 is hyaku and 1,000 is sen. Put a number in front for more: nihyaku (200), gohyaku (500), nisen (2,000). A few change their sound to be easier to say: sanbyaku (300), roppyaku (600), happyaku (800), sanzen (3,000), hassen (8,000). For prices, add en (yen) and desu: Sanbyaku en desu.",
        examples: [p("Sanbyaku en desu.", "It's 300 yen"), p("Roppyaku en desu.", "It's 600 yen"), p("Sanzen en desu.", "It's 3,000 yen")],
      },
      {
        title: "… o onegaishimasu",
        text: "Say the thing you want, then o, then onegaishimasu: Ringo o onegaishimasu (Apples, please). It is polite and works with any shop staff, just like … o kudasai from the café. Use to for “and” (Ringo to banana o onegaishimasu) and mo for “too” (Mikan mo onegaishimasu). Japanese has no plurals, so ringo can mean one apple or some apples.",
        examples: [p("Tomato o onegaishimasu.", "Tomatoes, please"), p("Ringo to banana o onegaishimasu.", "Apples and bananas, please"), p("Mikan mo onegaishimasu.", "Mandarins too, please")],
      },
    ],
    sounds: [
      { word: "Onegaishimasu", tip: "The u at the end is almost silent, and every syllable gets the same weight: oh-neh-guy-shee-mas." },
      { word: "Zenbu", tip: "The n turns into an m before the b, so your lips close: zem-boo." },
      { word: "Ookii", tip: "Both vowels are long. Hold each one for two beats: oh-oh-kee-ee, not “oh-key”." },
    ],
    regional: [
      {
        en: "How much is it?",
        spain: "Ikura desu ka?",
        latam: "Nanbo desu ka?",
        note: "Nanbo is a friendly Osaka word you may hear at markets. Ikura is understood everywhere.",
      },
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "Ookini is the warm Kansai thank you, often from shopkeepers (Maido ookini). As a visitor, arigatō gozaimasu is always right.",
      },
      {
        en: "That's fine / No, thank you",
        spain: "Ii desu.",
        latam: "Ee desu.",
        note: "In Kansai, ii often sounds like ee. Learn standard Japanese to speak; just be ready to hear the Kansai way in Osaka.",
      },
    ],
  },
  5: {
    intro: "Saying how many things or people you want, with counters.",
    notes: [
      {
        title: "Hitotsu, futatsu, mittsu",
        text: "In Japanese, you don't just say a number. You add a small counting word, and which one you use depends on the shape of the thing. The good news: the -tsu numbers work for most things, so use them when you are not sure. So far you know hitotsu (1), futatsu (2), mittsu (3), itsutsu (5) and muttsu (6). The set goes on up to ten.",
        examples: [p("Hitotsu.", "One (thing)"), p("Futatsu.", "Two (things)"), p("Zenbu de muttsu desu.", "Six in all")],
      },
      {
        title: "-mai, -hon, -nin",
        text: "Flat things like tickets and paper use -mai: ichimai, sanmai. Long things like bottles and pens use -hon, which can change its sound: ippon (1), nihon (2). People use -nin: sannin, yonin. Two people has its own word: futari. Add de onegaishimasu to ask for a table: Futari de onegaishimasu.",
        examples: [p("Kippu o sanmai kudasai.", "Three tickets, please"), p("Pen o ippon kudasai.", "One pen, please"), p("Yonin de onegaishimasu.", "A table for four, please")],
      },
      {
        title: "The number comes after the thing",
        text: "In English the number comes first: two beers. In Japanese, first say the thing with o, then the number, then kudasai: Biiru o nihon kudasai. If the thing is clear, drop it and just say the number: Nihon kudasai. To ask for more, put mō before the number.",
        examples: [p("Biiru o nihon kudasai.", "Two bottles of beer, please"), p("Kore o futatsu kudasai.", "Two of these, please"), p("Mō hitotsu kudasai.", "One more, please")],
      },
    ],
    sounds: [
      { word: "Mittsu", tip: "The double t is a short pause: say “mit”, stop for one beat, then “tsu”: mit-TSU. Without the pause, it sounds like a different word." },
      { word: "Ippon", tip: "Same idea with the double p: “ip”, a tiny stop, then “pon”: ip-PON. Kippu works the same way: kip-POO." },
      { word: "Futari", tip: "The r is a quick tap of the tongue, between an English r, l and d: foo-TAH-ree. The u in “fu” is very light." },
    ],
    regional: [
      {
        en: "How much is it?",
        spain: "Ikura desu ka?",
        latam: "Nanbo desu ka?",
        note: "In Osaka markets you will often hear just “Nanbo?”. Ikura desu ka works everywhere.",
      },
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "Shop staff in Osaka may say ookini. Use arigatō gozaimasu yourself; it is always right.",
      },
      { en: "There aren't any", spain: "Arimasen.", latam: "Arimahen.", note: "A Kansai shop clerk may say arimahen. It means the same thing." },
      {
        en: "Two, five",
        spain: "Ni, go",
        latam: "Nii, goo",
        note: "In Kansai, short one-beat numbers are often stretched, for example in prices or phone numbers. Standard Japanese is used on TV and in announcements all over Japan.",
      },
    ],
  },
  6: {
    intro: "Saying the day and the time, asking if someone is free, and making a plan to meet.",
    notes: [
      {
        title: "Polite verbs end in -masu",
        text: "Polite action words end in -masu: tabemasu (I eat / I will eat), ikimasu (I go / I will go), aimasu (I meet / I will meet). The same form works for now and for later, so ikimasu can mean “I go” or “I'll go”. You don't need a word for “I” or “you”; it is clear from the situation. To say “not”, change -masu to -masen: ikimasen (I don't go / I won't go). Use these polite forms with people you don't know well, staff and teachers.",
        examples: [p("Gogo sanji ni ikimasu.", "I'll go at three in the afternoon (polite)"), p("Hai, ikimasu.", "Yes, it goes / Yes, I'll go"), p("Iie, ikimasen.", "No, it doesn't go / No, I won't go")],
      },
      {
        title: "Ni: at a time, to a place",
        text: "The little word ni comes after a time to say when something happens: Kuji ni (at nine), Doyōbi ni (on Saturday). It can also mark where you are going: Eki ni ikimasu (I'll go to the station), just like e in “Shibuya e ikimasu”. Words like kyō (today) and ashita (tomorrow) don't need ni. And remember: the place where you do something takes de, as in Eki de aimashō (Let's meet at the station).",
        examples: [p("Kuji ni ikimasu.", "I'll go at nine"), p("Doyōbi ni ikimashō.", "Let's go on Saturday"), p("Eki de aimashō.", "Let's meet at the station")],
      },
      {
        title: "-masen ka invites, -mashō suggests",
        text: "To invite someone kindly, ask with -masen ka: Ikimasen ka? means “Won't you go?” or “Would you like to go?”. It sounds softer than a plain question, so it's the usual way to invite. To suggest doing something together, use -mashō: Ikimashō! (Let's go!). Add ka to ask “Shall we…?”: Nanji ni aimashō ka? (What time shall we meet?). A friendly yes is Ii desu ne (That sounds good).",
        examples: [p("Issho ni ikimasen ka?", "Won't you come with me? (polite invitation)"), p("Ikimashō!", "Let's go!"), p("Nanji ni aimashō ka?", "What time shall we meet?")],
      },
    ],
    sounds: [
      {
        word: "Nan'yōbi",
        tip: "The n is a full beat of its own, then comes yoh with a long o held for two beats: nah-n-yoh-oh-bee. Don't blend it into “nyo”. Keep the syllables even.",
      },
      { word: "Issho ni", tip: "The double s is a small っ: make a short silent beat before sho, as if you pause for a moment: ee-(pause)-shoh nee." },
      {
        word: "Ikimashō",
        tip: "It ends with a long o, so hold it for two beats: ee-kee-mah-shoh-oh. Keep every syllable the same length and don't push any of them harder.",
      },
    ],
    regional: [
      {
        en: "Won't you go? / Shall we go?",
        spain: "Ikimasen ka?",
        latam: "Ikahen?",
        note: "Ikahen is casual Kansai talk between friends in Osaka. With strangers and staff, use the standard polite Ikimasen ka? everywhere in Japan.",
      },
      {
        en: "That sounds good",
        spain: "Ii desu ne.",
        latam: "Ee na.",
        note: "Ee na is the relaxed Osaka way among friends. Ii desu ne is polite and understood everywhere.",
      },
      {
        en: "See you tomorrow then",
        spain: "Jaa, mata ashita.",
        latam: "Hona, mata ashita.",
        note: "Hona (well then) is very typical of Osaka friends saying goodbye.",
      },
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "You'll hear Ookini from shopkeepers and older people in Osaka and Kyoto. Standard Japanese is used on TV, at work and with strangers; Kansai talk is for friends and local chat, so learn to recognize it first.",
      },
    ],
  },
  7: {
    intro: "Checking in, choosing a room, asking about the key and wifi, and reporting a problem.",
    notes: [
      {
        title: "Arimasu ka: is there…? do you have…?",
        text: "Arimasu means “there is” or “we have” for things. Add ka and it becomes a question: “Is there…?” or “Do you have…?” Put the thing first with wa: “Heya wa arimasu ka?” (Do you have a room?). The answer is “Hai, arimasu” (Yes, we do) or “Sumimasen, arimasen” (Sorry, we don't). You already used this at the market: “Mikan wa arimasu ka?” When you report that something is missing, use ga instead of wa: “Taoru ga arimasen” (There are no towels).",
        examples: [p("Heya wa arimasu ka?", "Do you have a room?"), p("Shinguru no heya wa arimasu ka?", "Do you have a single room?"), p("Hai, arimasu.", "Yes, we do."), p("Taoru ga arimasen.", "There are no towels.")],
      },
      {
        title: "Hotel talk is set phrases",
        text: "Phrases like “Yoyaku shite imasu” and “Eakon ga kowarete imasu” have grammar you will meet later. For now, learn them whole, like one long word. The good news: many work like a frame. Change the thing before ga and the rest stays the same: “Terebi ga kowarete imasu” (The TV is broken). Nights are counted with their own words: ippaku (one night), nihaku (two nights).",
        examples: [p("Yoyaku shite imasu.", "I have a reservation."), p("Eakon ga kowarete imasu.", "The air conditioner is broken."), p("Terebi ga kowarete imasu.", "The TV is broken."), p("Nihaku onegaishimasu.", "Two nights, please.")],
      },
      {
        title: "Extra-polite words you will hear",
        text: "Hotel staff speak very politely, with special honorific words. You don't need to say them yet: just recognize them. “Irasshaimase” means “Welcome”. “Shōshō omachi kudasai” means “Please wait a moment”. The o in “onamae” is a polite touch added to namae (name). Answer with your normal desu and masu phrases: that is perfectly polite.",
        examples: [p("Irasshaimase.", "Welcome. (you hear this)"), p("Shōshō omachi kudasai.", "Please wait a moment. (you hear this)"), p("Onamae wa?", "May I have your name?")],
      },
    ],
    sounds: [
      { word: "Chekku-in", tip: "The double k is a short silent beat: cheh (pause) koo-een. Keep the syllables even, and give the final n its own beat." },
      { word: "Erebeetaa", tip: "Hold both long vowels for two beats: eh-reh-beh-eh-tah-ah. The r is a light tap, close to a quick d." },
      { word: "Kowarete imasu", tip: "Keep every syllable even: koh-wah-reh-teh ee-mahs. The u at the end of imasu is almost silent, just a soft breath." },
    ],
    regional: [
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "Hotel staff in Osaka say Arigatō gozaimasu to guests; you hear Ookini from local shopkeepers and friends.",
      },
      {
        en: "How much is it?",
        spain: "Ikura desu ka?",
        latam: "Nanbo desu ka?",
        note: "Nanbo is friendly Osaka talk, often heard at markets. Ikura desu ka? is understood everywhere.",
      },
      {
        en: "There isn't any",
        spain: "Arimasen.",
        latam: "Arahen.",
        note: "Arahen is casual Kansai speech between friends. At a hotel desk, in Osaka or Tokyo, use Arimasen.",
      },
    ],
  },
  8: {
    intro: "Talking about your family, saying ages and introducing friends.",
    notes: [
      {
        title: "My family, your family",
        text: "Japanese uses different words for your own family and for someone else's. For your own family, use the short, humble words: haha (my mother), chichi (my father), ane (my older sister), ani (my older brother), imōto (my younger sister), otōto (my younger brother), otto (my husband), tsuma (my wife). For the family of the person you are talking to, use the polite words: okaasan (your mother), otōsan (your father), oneesan, oniisan, imōtosan, otōtosan. So you say Haha wa genki desu about your own mother, but Okaasan wa ogenki desu ka? about someone else's. The o- in ogenki adds politeness, too.",
        examples: [p("Haha wa genki desu.", "My mother is well."), p("Okaasan wa ogenki desu ka?", "Is your mother well? (polite)"), p("Chichi to haha desu.", "My father and mother.")],
      },
      {
        title: "Counting people",
        text: "One and two people have their own words: hitori (1 person) and futari (2 people). From three, add -nin to the number: sannin (3), yonin (4), gonin (5). Say yonin, not yonnin. Ask how many with nannin. To say someone is in your family, use imasu (there is, for people and animals), not arimasu (for things): Ane ga hitori imasu. Hitorikko means an only child.",
        examples: [p("Ane ga hitori imasu.", "I have one older sister."), p("Kodomo ga futari imasu.", "I have two children."), p("Kazoku wa yonin desu.", "There are four in my family.")],
      },
      {
        title: "Saying ages with -sai",
        text: "Add -sai (years old) to the number, then desu: nijuugo (25) becomes nijuugosai desu. Ask with Nansai desu ka? (How old are you?). A few numbers change a little before -sai: 1 is issai, 8 is hassai, 10 is jussai. Twenty is often said hatachi. You don't need watashi wa: just Nijuugosai desu.",
        examples: [p("Nansai desu ka?", "How old are you?"), p("Nijuugosai desu.", "I'm 25."), p("Imōto wa juunisai desu.", "My younger sister is 12.")],
      },
    ],
    sounds: [
      { word: "Otōto", tip: "Hold the long o in the middle for two beats: oh-toh-oh-toh. If you make it short, it sounds like a different word." },
      { word: "Juunisai", tip: "Hold the uu for two beats and keep every beat even, with no strong syllable: joo-oo-nee-sigh." },
      { word: "Kekkon", tip: "The small っ is a short silent beat before the second k: keh (pause) kohn, like the gap in bookcase." },
    ],
    regional: [
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "Ookini is the warm Osaka thank you, heard in shops and between friends. Arigatō gozaimasu is right everywhere.",
      },
      {
        en: "My mom (casual)",
        spain: "Haha (polite), okaasan (casual)",
        latam: "Okan",
        note: "Okan and oton are casual Kansai words for your own mom and dad, used with friends. With strangers, say haha and chichi.",
      },
      { en: "My dad (casual)", spain: "Chichi (polite), otōsan (casual)", latam: "Oton" },
      {
        en: "Really?",
        spain: "Hontō desu ka?",
        latam: "Honma?",
        note: "Honma is everyday Osaka talk with friends. In polite talk, use standard Japanese anywhere in Japan.",
      },
    ],
  },
  9: {
    intro: "Saying what you do and where you do it, swapping phone numbers and email addresses, and talking about your working day.",
    notes: [
      {
        title: "Jobs use desu",
        text: "To say your job, put the job word before desu: “Gakusei desu” (I'm a student), “Kaishain desu” (I'm an office worker). You don't need watashi wa, because it's clear you are talking about yourself. To ask someone else, say “Oshigoto wa nan desu ka?” The o- at the start of oshigoto makes it polite, because it is their job. For your own job, say shigoto with no o-: “Shigoto wa kuji kara goji made desu.”",
        examples: [p("Gakusei desu.", "I'm a student."), p("Sensei desu.", "I'm a teacher."), p("Oshigoto wa nan desu ka?", "What do you do? (polite)")],
      },
      {
        title: "Where you work: de hataraite imasu",
        text: "Learn “de hataraite imasu” (I work at) and “de benkyō shite imasu” (I study at) as whole set phrases. Put the place in front, and de marks the place where you do it: “Ginkō de hataraite imasu.” To say where something is, to say where something is, use ni and arimasu: “Kaisha wa Tōkyō ni arimasu.” “Dochira” is a polite way to say “where”, so “Dochira de hataraite imasu ka?” is a good question for a new colleague.",
        examples: [p("Ginkō de hataraite imasu.", "I work at a bank."), p("Daigaku de benkyō shite imasu.", "I study at a university."), p("Kaisha wa Tōkyō ni arimasu.", "My company is in Tokyo.")],
      },
      {
        title: "Numbers and email addresses",
        text: "Say phone numbers one digit at a time. Zero is zero or rei. Use yon for 4, nana for 7 and kyuu for 9, so they are easy to hear. Between groups of digits, say no, where English has a dash. In an email address, @ is atto and the dot is dotto. If you miss something, say “Mō ichido onegaishimasu” (One more time, please).",
        examples: [p("Zero kyuu zero no ichi ni san yon.", "090-1234."), p("Yui atto meeru dotto komu desu.", "It's yui@meeru.com."), p("Mō ichido onegaishimasu.", "One more time, please.")],
      },
    ],
    sounds: [
      { word: "Kaishain", tip: "Five even beats with no strong syllable: kah-ee-shah-ee-n. The final n is a full beat of its own." },
      {
        word: "Hataraite imasu",
        tip: "The r is a light tap, like the dd in ladder. Keep every beat even: hah-tah-rah-ee-teh ee-mah-s. The u at the end of imasu is almost silent.",
      },
      { word: "Bangō", tip: "Hold the ō for two beats: bahn-goh-oh. Tōkyō has two long ō sounds: toh-oh-kyoh-oh, and kyo is one quick beat." },
    ],
    regional: [
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "You will hear ookini (oh-oh-kee-nee) in Osaka shops and among friends. Arigatō gozaimasu works everywhere.",
      },
      {
        en: "I'm busy today.",
        spain: "Kyō wa isogashii desu.",
        latam: "Kyō wa isogashii nen.",
        note: "Nen is a friendly Kansai ending used with friends and family. At work and with strangers, use desu.",
      },
      {
        en: "That's right.",
        spain: "Hai, sō desu.",
        latam: "Sō ya.",
        note: "Kansai uses ya where casual Tokyo speech uses da. Many people in Osaka speak standard polite Japanese at work, so the desu forms in this unit are always safe.",
      },
    ],
  },
  10: {
    intro: "Saying what someone looks like, what they are like and how they feel, and asking about someone.",
    notes: [
      {
        title: "Two kinds of adjective",
        text: "Japanese has two kinds of describing word. I-adjectives end in -i: takai (tall), nagai (long), yasashii (kind), ureshii (happy). Put one straight before a noun: omoshiroi hito (a funny person). Na-adjectives take na before a noun: shizuka na hito (a quiet person), majime na hito (a serious person). Before desu there is no na: Shizuka desu. Watch out for kirei (beautiful). It ends in -i, but it is a na-adjective: kirei na hito. Learn each word together with its type.",
        examples: [p("Omoshiroi hito desu.", "He or she is a funny person."), p("Shizuka na hito desu.", "He or she is a quiet person."), p("Kirei na hito desu.", "She is a beautiful person.")],
      },
      {
        title: "Totemo: very",
        text: "To say very, put totemo just before the adjective. It works with both kinds: totemo ookii (very big), totemo shinsetsu (very kind). Add yo at the end when you are telling someone something new, like a friendly nudge: Totemo ii hito desu yo (He's a really nice person, you know).",
        examples: [p("Totemo ookii desu.", "It is very big."), p("Totemo ureshii desu.", "I'm very happy."), p("Totemo ii hito desu yo.", "He or she is a very nice person.")],
      },
      {
        title: "Donna hito desu ka?",
        text: "Donna means what kind of, so Donna hito desu ka? asks what someone is like. Answer with an adjective and desu, or an adjective and hito desu. To ask about age, say Nansai gurai desu ka? Gurai means about. Japanese usually drops he and she when it is clear who you mean. Use kare and kanojo only when you first point someone out, or use the person's name with -san.",
        examples: [p("Donna hito desu ka?", "What kind of person is he or she?"), p("Yasashii desu.", "He or she is kind."), p("Nijussai gurai desu.", "About twenty.")],
      },
    ],
    sounds: [
      {
        word: "Ureshii",
        tip: "Hold the long ii for two full beats: oo-reh-shee-ee. Keep the other syllables short and even. If you cut the ii short, the word sounds wrong.",
      },
      {
        word: "Shinsetsu",
        tip: "The n is a beat of its own: shee-n-seh-tsoo. Tsu sounds like the ts at the end of cats, with a short u. Keep all four beats the same length.",
      },
      { word: "Kirei", tip: "The ei sounds like a long ay, held for two beats: kee-ray-ay. There is no stress on any syllable, so say it flat and even." },
    ],
    regional: [
      {
        en: "Very funny",
        spain: "Totemo omoshiroi desu.",
        latam: "Metcha omoroi.",
        note: "In Osaka, friends say metcha for very and omoroi for funny. With strangers and at work, use the standard words everywhere.",
      },
      {
        en: "He's a nice person.",
        spain: "Ii hito desu.",
        latam: "Ee hito ya.",
        note: "Kansai says ee for ii and ya for the plain form of desu. This is friendly, casual talk. Many people in Osaka still use desu with strangers.",
      },
      {
        en: "I'm tired.",
        spain: "Tsukarete imasu.",
        latam: "Shindoi.",
        note: "Shindoi means tired or worn out, and you will hear it a lot among friends in Osaka. Tsukarete imasu is understood everywhere and is polite.",
      },
    ],
  },
  11: {
    intro: "Describing your home, saying where things are, and asking about a room to rent.",
    notes: [
      {
        title: "Adjectives before nouns: atarashii heya, shizuka na heya",
        text: "A describing word goes before the noun, just like in English. Most of them end in i, and they go straight in front of the noun: atarashii heya (a new room), hiroi heya (a spacious room). A second group adds na before the noun: shizuka na heya (a quiet room), kirei na heya (a clean room). You saw this with people in Unit 10: Kirei na hito desu. At the end of a sentence, before desu, there is no na: Heya wa shizuka desu (The room is quiet). Kirei ends in i, but it takes na, so learn it with its na.",
        examples: [p("Akarui heya desu.", "It's a bright room."), p("Shizuka na heya desu.", "It's a quiet room."), p("Heya wa shizuka desu.", "The room is quiet.")],
      },
      {
        title: "Joining two ideas with ga (but)",
        text: "To say two things about one place, make two short sentences and join them with ga, which here means “but”: Heya wa hiroi desu ga, furui desu (The room is big but old). Keep desu in the first part, then add ga. Use it when the two ideas pull in different directions: one good, one not so good. This ga is not the same as the ga in “hon ga arimasu”; there it marks what exists.",
        examples: [p("Heya wa hiroi desu ga, furui desu.", "The room is big but old."), p("Chiisai desu ga, kirei desu.", "It's small but clean."), p("Hiroi desu ga, chotto takai desu.", "It's spacious but a bit expensive.")],
      },
      {
        title: "Location words: ue, shita, naka, mae, ushiro",
        text: "To say where something is, use place + no + location word: tsukue no ue (on the desk), beddo no shita (under the bed), heya no naka (in the room), tsukue no mae (in front of the desk), isu no ushiro (behind the chair), mado no tonari (next to the window). There are two patterns. Thing wa place desu tells where a thing is: Kaban wa beddo no shita desu. Place ni thing ga arimasu says what is there: Tsukue no ue ni hon ga arimasu.",
        examples: [p("Kaban wa beddo no shita desu.", "The bag is under the bed."), p("Kaban wa isu no ushiro desu.", "The bag is behind the chair."), p("Tsukue no ue ni hon ga arimasu.", "There's a book on the desk.")],
      },
    ],
    sounds: [
      { word: "Chiisai", tip: "Hold the long ii for two full beats: chee-ee-sah-ee. If you make it short, it sounds wrong, so keep every syllable even." },
      { word: "Tsukue", tip: "Start with the ts at the end of “cats”, and make the first u almost silent: tsoo-koo-eh. Say ue as two short, even beats: oo-eh." },
      { word: "Chotto", tip: "The small っ is a short silent beat: say cho, stop for a moment, then toh. It's like the pause in “hot tea” said slowly." },
    ],
    regional: [
      {
        en: "How much is the rent?",
        spain: "Chinryō wa ikura desu ka?",
        latam: "Chinryō wa nanbo desu ka?",
        note: "Nanbo is the Kansai word for “how much”. You'll hear it in Osaka shops and markets; ikura is understood everywhere.",
      },
      {
        en: "It's very expensive.",
        spain: "Totemo takai desu.",
        latam: "Metcha takai desu.",
        note: "Metcha (very) comes from Kansai and is now used by young people all over Japan, but only in casual talk.",
      },
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "Ookini is a warm, old Osaka thank you, heard from shopkeepers. Standard Japanese is used with landlords, staff and on TV everywhere; Kansai talk is for friends and locals in Osaka. Stick to standard Japanese, and enjoy hearing Kansai.",
      },
    ],
  },
  12: {
    intro: "Saying what is in a room, who is there, and where things are.",
    notes: [
      {
        title: "Arimasu or imasu?",
        text: "Japanese has two words for “there is”. Use arimasu for things that don’t move by themselves: chairs, keys, books, a phone. Use imasu for people and animals: a friend, a cat, a dog. For “there isn’t”, change the end to -masen: arimasen, imasen. Arimashita means “it was there”, so you say it when you find something.",
        examples: [p("Tsukue ga arimasu.", "There is a desk"), p("Heya ni neko ga imasu.", "There is a cat in the room"), p("Inu wa imasen.", "There is no dog"), p("Arimashita.", "I found it (it was there)")],
      },
      {
        title: "Position words come after no",
        text: "To say “on”, “under” or “next to”, name the thing first, then no, then the position word: tsukue no ue is “the desk’s top”, so “on the desk”. The order is the opposite of English. Learn these five: ue (on, above), shita (under), mae (in front of), tonari (next to), ushiro (behind), plus naka (in, inside).",
        examples: [p("Tsukue no ue.", "On the desk"), p("Isu no shita.", "Under the chair"), p("Baggu no naka.", "In the bag")],
      },
      {
        title: "Ni marks where it is",
        text: "Put ni after the place: Heya ni (in the room), tsukue no ue ni (on the desk). Then say what is there with ga and end with arimasu or imasu. To answer “where is it?”, you can also simply say the place + desu: “Isu no shita desu”. Use ga for something new (“There is a chair”), and wa when you ask about one thing you have in mind (“Kagi wa arimasu ka?”).",
        examples: [p("Heya ni isu ga arimasu.", "There is a chair in the room"), p("Tsukue no ue ni arimasu.", "It's on the desk"), p("Neko wa isu no shita desu.", "The cat is under the chair")],
      },
    ],
    sounds: [
      {
        word: "Arimasu",
        tip: "Four even beats: ah-ree-mahs. The final u is almost silent, just a soft breath. The r is a light tap of the tongue, close to the d in “ladder”.",
      },
      { word: "Shita", tip: "The i is almost silent, so it sounds like sh-tah. Keep both beats short and even." },
      { word: "Tsukue", tip: "Start with ts, like the end of “cats”: tsoo-koo-eh. Say the u and e of ue as two separate beats: oo-eh." },
    ],
    regional: [
      {
        en: "There is a dog",
        spain: "Inu ga imasu.",
        latam: "Inu ga oru. (casual)",
        note: "In Kansai, friends often say oru instead of iru for people and animals. With staff and strangers, imasu is used everywhere.",
      },
      {
        en: "There is no umbrella",
        spain: "Kasa wa arimasen.",
        latam: "Kasa arahen. (casual)",
        note: "Arahen is everyday Osaka talk among friends and family. Use arimasen when you speak politely.",
      },
      {
        en: "Where is it?",
        spain: "Doko desu ka?",
        latam: "Doko ya? (casual)",
        note: "In Kansai, ya replaces desu in casual talk. Standard Japanese is understood everywhere, so use it with people you don’t know.",
      },
    ],
  },
  13: {
    intro: "Talking about your day: daily verbs, how often you do things, putting things in order, and your first past tense with -mashita.",
    notes: [
      {
        title: "Daily verbs and the past with -mashita",
        text: "Japanese verbs don't change for I, you or she. Okimasu can mean I get up, you get up or she gets up, so you usually drop watashi. The -masu form is polite, and it covers what you do every day and what you will do: okimasu (get up), tabemasu (eat), ikimasu (go), nemasu (go to bed). For the past, change -masu to -mashita: nemasu (I go to bed) becomes nemashita (I went to bed). A time takes ni (Rokuji ni), a food or thing takes o (Asagohan o), and how you travel takes de (basu de).",
        examples: [p("Rokuji ni okimasu.", "I get up at six."), p("Asagohan o tabemasu.", "I eat breakfast."), p("Kinō wa hayaku nemashita.", "I went to bed early yesterday."), p("Kinō wa terebi o mimashita.", "Yesterday I watched TV.")],
      },
      {
        title: "How often: mainichi, tokidoki, amari ... masen",
        text: "Put the frequency word before the verb. Mainichi (every day), yoku (often) and tokidoki (sometimes) go with a normal -masu verb. Amari (not much) and zenzen (never, not at all) need the negative -masen at the end. On their own, Mainichi or Tokidoki make a perfect short answer.",
        examples: [p("Mainichi basu de ikimasu.", "I go by bus every day."), p("Tokidoki terebi o mimasu.", "Sometimes I watch TV."), p("Amari ikimasen.", "I don't go much."), p("Zenzen shimasen.", "I never do it.")],
      },
      {
        title: "First, then, after that",
        text: "To tell your day in order, start each sentence with mazu (first), sorekara (then) or sono ato (after that). Make a small pause after the word, like a comma. Sorekara and sono ato mean almost the same, so you can use either one.",
        examples: [p("Mazu, koohii o nomimasu.", "First I drink coffee."), p("Sorekara, shigoto ni ikimasu.", "Then I go to work."), p("Sono ato, tomodachi ni aimasu.", "After that I meet friends.")],
      },
    ],
    sounds: [
      { word: "Okimasu", tip: "Give each syllable the same length: oh-kee-mahs. The u at the end is almost silent, a tiny breath after the s." },
      { word: "Kinō", tip: "Hold the long o for two beats: kee-noh-oh. If you cut it short, it sounds like a different word." },
      { word: "Nemashita", tip: "The i in shi is almost silent: neh-mahsh-tah. Keep the other beats even and don't push on any of them." },
    ],
    regional: [
      {
        en: "I don't go",
        spain: "Ikimasen.",
        latam: "Ikimahen.",
        note: "-mahen is a traditional Osaka polite ending, heard mostly from older people. Ikimasen is understood and used everywhere.",
      },
      {
        en: "Not much",
        spain: "Amari ikimasen.",
        latam: "Anmari ikimasen.",
        note: "Anmari is the casual form you hear all over Japan, in Osaka and Tokyo too. Amari is the safe form in class and with strangers.",
      },
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "Ookini is a warm Kansai thank-you, heard in Osaka shops and among locals. Arigatō gozaimasu works everywhere.",
      },
    ],
  },
  14: {
    intro: "Saying what you like, agreeing with someone, talking about hobbies and inviting a new friend.",
    notes: [
      {
        title: "Ga suki desu: I like it",
        text: "To say you like something, put the thing first, then ga suki desu: “Eiga ga suki desu” (I like films (movies)). Daisuki desu means you love it. You don’t need to say watashi (I); it is clear who likes it. To ask, add ka: “Nani ga suki desu ka?” (What do you like?). To say politely that you don't like something, use wa instead of ga, then chotto (a little), and stop there: “Koohii wa chotto.” Leaving the sentence unfinished is the kind, soft way to say no.",
        examples: [p("Eiga ga suki desu.", "I like films (movies)"), p("Sushi ga daisuki desu.", "I love sushi"), p("Koohii wa chotto.", "Coffee isn't really for me")],
      },
      {
        title: "Watashi mo: me too",
        text: "Mo means “too” or “also”. It takes the place of wa: watashi wa (as for me) becomes watashi mo (me too). “Watashi mo desu” is a quick “Me too”. You can also say the whole thing: “Watashi mo eiga ga suki desu.” If you don't agree, say “Watashi wa chigaimasu” (I'm different). Here watashi wa is useful, because it shows the contrast between you and the other person.",
        examples: [p("Watashi mo desu.", "Me too"), p("Watashi mo eiga ga suki desu.", "I like films (movies) too"), p("Watashi wa chigaimasu.", "I'm not (I'm different)")],
      },
      {
        title: "Won't you…? Inviting someone",
        text: "To invite someone, use the -masen form (won't…) and add ka: “Issho ni ikimasen ka?” means “Won't you go with me?” It sounds friendly and gentle, because it leaves room to say no. Issho ni means “together”. To say yes, use “Ii desu ne” (That sounds good). To say no politely, use “Zannen desu ga, dekimasen” (Sorry, but I can't).",
        examples: [p("Issho ni ikimasen ka?", "Won't you go with me?"), p("Ii desu ne.", "That sounds good"), p("Doyōbi wa dō desu ka?", "How about Saturday?"), p("Zannen desu ga, dekimasen.", "Sorry, but I can't")],
      },
    ],
    sounds: [
      { word: "Suki", tip: "The u is almost silent, so suki sounds like skee. Keep the two beats even: s(u)-kee." },
      { word: "Ryōri", tip: "Ryo starts with one sound, not ree-oh. The r is a light tap, like the dd in ladder, and the ō is held for two beats: ryoh-oh-ree." },
      { word: "Issho", tip: "The double s is a short silent beat. Stop for a moment before sho: ee-(pause)-shoh." },
    ],
    regional: [
      {
        en: "I like it",
        spain: "Suki desu.",
        latam: "Suki ya nen.",
        note: "In Osaka people say this with friends. With staff and strangers, Kansai speakers also use the polite Suki desu.",
      },
      { en: "Really?", spain: "Hontō desu ka?", latam: "Honma?", note: "Honma is very common in Osaka, but it is casual. Hontō desu ka? works everywhere." },
      {
        en: "No, that's not it",
        spain: "Chigaimasu.",
        latam: "Chau.",
        note: "Chau is the friendly Kansai way between friends. Use Chigaimasu with people you don't know.",
      },
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "You may hear Ookini in Osaka shops and restaurants. Arigatō gozaimasu is always right.",
      },
    ],
  },
  15: {
    intro: "Talking about the weather, the seasons, dates and birthdays. You also learn to say how the weather was yesterday.",
    notes: [
      {
        title: "How it was: -katta and deshita",
        text: "To talk about the past, the ending changes. Words like atsui (hot) and samui (cold) end in -i. Drop the -i and add -katta, then keep desu for politeness: atsui becomes atsukatta desu (it was hot). Nouns like ame (rain) and kumori (clouds) just change desu to deshita: Ame desu (it's raining) becomes Ame deshita (it rained). Words like hima (free) and shizuka (quiet) work the same way: Hima deshita (I was free). One word is different: ii (good) becomes yokatta desu (it was good).",
        examples: [p("Kinō wa atsukatta desu.", "It was hot yesterday"), p("Samukatta desu ne.", "It was cold, wasn't it?"), p("Kinō wa ame deshita.", "It rained yesterday")],
      },
      {
        title: "Months and dates",
        text: "Months are easy: a number plus gatsu. Ichigatsu is January, Gogatsu is May, Juunigatsu is December. Watch three of them: April is Shigatsu, July is Shichigatsu and September is Kugatsu. Days are harder. The first days of the month have their own names: tsuitachi (the 1st), futsuka (the 2nd), mikka (the 3rd) and tooka (the 10th). Say the month first, then the day: Gogatsu mikka (May 3rd). To ask the date, say Nangatsu nannichi desu ka? (What month, what day?).",
        examples: [p("Kyō wa nangatsu nannichi desu ka?", "What's today's date?"), p("Gogatsu mikka desu.", "It's May 3rd"), p("Tanjōbi wa Hachigatsu tooka desu.", "My birthday is August 10th")],
      },
      {
        title: "Asking and chatting about the weather",
        text: "Tenki wa dō desu ka? means “How's the weather?”. For yesterday, change desu to deshita: Kinō wa dō deshita ka? (How was yesterday?). Deshō means “probably”, and it's how weather forecasts talk: Ashita wa ame deshō (It will probably rain tomorrow). Add ne at the end to invite the other person to agree. It's the friendly way to start small talk.",
        examples: [p("Tenki wa dō desu ka?", "How's the weather?"), p("Ashita wa ame deshō.", "It will probably rain tomorrow"), p("Ii tenki desu ne.", "It's nice weather, isn't it?")],
      },
    ],
    sounds: [
      {
        word: "Natsu",
        tip: "tsu is one quick sound, like the ts at the end of “cats”, with a very light u: nah-tsoo. You hear it again in gatsu and tsuitachi: tsoo-ee-tah-chee. Keep the syllables even.",
      },
      {
        word: "Atsukatta",
        tip: "The small っ is a short silent beat. Stop for a moment before the last ta: ah-tsoo-kah-(pause)-tah. Mikka works the same way: mee-(pause)-kah.",
      },
      {
        word: "Tanjōbi",
        tip: "Hold long vowels for two beats: tahn-joh-oh-bee. Kyō is kyoh-oh, and juu in Juunigatsu is joo-oo. If you cut them short, the word can change or sound wrong.",
      },
    ],
    regional: [
      {
        en: "It's nice weather, isn't it?",
        spain: "Ii tenki desu ne.",
        latam: "Ee tenki ya naa.",
        note: "In Osaka, ya often replaces da or desu between friends. With strangers and staff, use the standard polite form.",
      },
      {
        en: "It will probably rain",
        spain: "Ame deshō.",
        latam: "Ame yaro.",
        note: "Yaro is the Kansai way to say “probably” among friends. Weather forecasts on TV always use deshō.",
      },
      {
        en: "Really?",
        spain: "Hontō desu ka?",
        latam: "Honma ni?",
        note: "You'll hear honma all over Osaka in casual talk. Hontō desu ka? is polite and works everywhere in Japan.",
      },
    ],
  },
  16: {
    intro: "Asking people to do things, asking for help, and saying what you are doing right now.",
    notes: [
      {
        title: "Te-form + kudasai: a polite request",
        text: "To ask someone to do something, use the te-form of a verb (it usually ends in -te or -de) and add kudasai. Mite kudasai means “Please look.” Put the thing before o, as usual: Kore o mite kudasai (Please look at this). Add chotto (a little) to sound softer: Chotto matte kudasai. For a small favor from a stranger, Chotto tetsudatte moraemasu ka? (Could you help me a bit?) is even more polite. Tasukete kudasai! is for real trouble, like an emergency. For everyday help, say Tetsudatte kudasai.",
        examples: [p("Chotto matte kudasai.", "Please wait a moment."), p("Kore o mite kudasai.", "Please look at this."), p("Michi o oshiete kudasai.", "Please tell me the way.")],
      },
      {
        title: "Te imasu: what is happening now",
        text: "The te-form + imasu says what someone is doing right now: Tabete imasu (I'm eating). Nani o shite imasu ka? asks “What are you doing?” You already know this pattern from earlier units. There it was for something that goes on over time, like Ginkō de hataraite imasu (I work at a bank). Verbs with shimasu become shite: Benkyō shimasu → Benkyō shite imasu.",
        examples: [p("Nani o shite imasu ka?", "What are you doing?"), p("Tabete imasu.", "I'm eating."), p("Tomodachi o matte imasu.", "I'm waiting for a friend.")],
      },
      {
        title: "How verbs change in the te-form",
        text: "Some verbs are easy: drop masu and add te. Tabemasu → tabete, mimasu → mite, misemasu → misete. Many others change a little. Kakimasu (write) → kaite, kikimasu (listen) → kiite, nomimasu (drink) → nonde, machimasu (wait) → matte, iimasu (say) → itte, hanashimasu (speak) → hanashite, shimasu (do) → shite. Don't try to learn rules yet. Learn each te-form inside a phrase, like Kaite kudasai or Koohii o nonde imasu.",
        examples: [p("Koko ni kaite kudasai.", "Please write it here."), p("Koohii o nonde imasu.", "I'm drinking coffee."), p("Mō ichido itte kudasai.", "Please say it again.")],
      },
    ],
    sounds: [
      {
        word: "Matte",
        tip: "The small tsu is a short silent beat. Say mah, stop for one beat, then teh: mah (beat) teh. Itte, kitte and tetsudatte work the same way. If you skip the beat, the word sounds wrong.",
      },
      { word: "Kudasai", tip: "The first u is almost silent, so it sounds like k-dah-sigh. Keep the beats even and don't push any syllable harder than the others." },
      {
        word: "Nonde imasu",
        tip: "The n in nonde is a full beat of its own: noh-n-deh. The u at the end of imasu is almost silent: ee-mahs. Keep every beat the same length: noh-n-deh ee-mahs.",
      },
    ],
    regional: [
      {
        en: "What are you doing?",
        spain: "Nani o shite imasu ka?",
        latam: "Nani shiten no?",
        note: "Friends in Osaka say Nani shiten no? With strangers, staff and teachers, people in Osaka use the standard polite form too.",
      },
      {
        en: "I'm eating.",
        spain: "Tabete imasu.",
        latam: "Tabetoru.",
        note: "In casual Kansai talk, te imasu often becomes -toru or -teru. Use the polite standard form when you speak to people you don't know.",
      },
      {
        en: "Wait a moment.",
        spain: "Chotto matte kudasai.",
        latam: "Chotto matte na.",
        note: "Chotto matte na is a friendly Kansai way to say it. Chotto matte kudasai is polite and works everywhere in Japan.",
      },
    ],
  },
  17: {
    intro: "Asking for a color and size, trying clothes on, and choosing what to buy.",
    notes: [
      {
        title: "May I…? with te mo ii desu ka",
        text: "To ask permission, take the te form of a verb (like mite and kaite in “Mite kudasai” and “Kaite kudasai”) and add mo ii desu ka. It means “Is it OK if I…?” Kite mite mo ii desu ka? is “May I try it on?”: kite is “wearing” and mite is “try”. Use kite for clothes on your top half, like a shirt or a jacket. For shoes and pants, say haite instead. The clerk will usually answer “Hai, dōzo” (Yes, go ahead). Careful: kite in “Chotto kite kudasai” (Please come here) sounds the same but comes from a different verb.",
        examples: [p("Kite mite mo ii desu ka?", "May I try it on?"), p("Kutsu o haite mite mo ii desu ka?", "May I try on the shoes?"), p("Hai, dōzo.", "Yes, go ahead.")],
      },
      {
        title: "Comparing with yori and no hō ga",
        text: "To compare two things, say A wa B yori, then the describing word: “Kore wa sore yori yasui desu” means “This is cheaper than that.” The thing before yori is the one you compare against. To say which one you like better, use no hō ga: “Kuro no hō ga ii desu” (I prefer the black one). To ask which is better, say “Dochira ga ii desu ka?”",
        examples: [p("Kore wa sore yori yasui desu.", "This is cheaper than that."), p("Kore wa sore yori ookii desu.", "This is bigger than that."), p("Aka no hō ga suki desu.", "I like the red one better.")],
      },
      {
        title: "Sizes: esu, emu, eru",
        text: "Shops in Japan use S, M and L, said the Japanese way: esu, emu, eru. Add the word saizu (size): “Emu saizu desu” (It's size M). To ask for another size, use mō sukoshi (a little more): “Mō sukoshi ookii saizu wa arimasu ka?” For a smaller one, swap ookii for chiisai. Japanese sizes often run small, so asking for a bigger size is very common.",
        examples: [p("Emu saizu desu.", "It's size M."), p("Mō sukoshi ookii saizu wa arimasu ka?", "Do you have a slightly bigger size?"), p("Mō sukoshi chiisai saizu wa arimasu ka?", "Do you have a slightly smaller size?")],
      },
    ],
    sounds: [
      {
        word: "Shichakushitsu",
        tip: "It looks long, but keep every syllable even: shee-chah-koo-shee-tsoo. The u in ku is almost silent, so it can sound like shee-chahk-shee-tsoo.",
      },
      { word: "Chōdo", tip: "Hold the first o for two beats: choh-oh-doh. A short cho-do sounds like a different word." },
      { word: "Eru", tip: "The r is a quick light tap, like the d in “ladder”: eh-roo. Don't roll it, and don't say an English l." },
    ],
    regional: [
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "You will hear ookini from shopkeepers in Osaka and Kyoto. Arigatō gozaimasu is understood and polite everywhere, so use it.",
      },
      {
        en: "How much is it?",
        spain: "Ikura desu ka?",
        latam: "Nanbo desu ka?",
        note: "Nanbo is friendly Osaka talk, often heard at markets. Ikura desu ka is the standard, polite way.",
      },
      {
        en: "That's right",
        spain: "Sō desu.",
        latam: "Sō ya.",
        note: "Kansai people use ya where Tokyo uses da in casual talk. With clerks and strangers, use standard sō desu.",
      },
    ],
  },
  18: {
    intro: "Booking a table, choosing from the menu, saying what you want, and the polite words for before and after a meal.",
    notes: [
      {
        title: "Ni shimasu: how you choose",
        text: "When you decide on something, say the thing + ni shimasu. It means “I'll have …” or “I'll go with …”. You already used it in the clothes shop: Kore ni shimasu. At a restaurant it works for any dish or drink. Point and say Sore ni shimasu, or name the dish.",
        examples: [p("Sore ni shimasu.", "I'll have that."), p("Kore ni shimasu.", "I'll have this one."), p("Tenpura teishoku ni shimasu.", "I'll have the tempura set meal.")],
      },
      {
        title: "-tai desu: what you want to do",
        text: "To say what you want to do, take a masu word, drop masu and add tai desu. Tabemasu (I eat) becomes tabetai desu (I want to eat). Nomimasu (I drink) becomes nomitai desu (I want to drink). Yoyaku shimasu (I book) becomes yoyaku shitai desu (I want to book). The food or drink usually takes ga: Ramen ga tabetai desu. You will also hear o, and both are fine. Use -tai desu for your own wishes. When you order, ni shimasu and onegaishimasu sound a little softer.",
        examples: [p("Ramen ga tabetai desu.", "I want to eat ramen."), p("Osake ga nomitai desu.", "I want to drink sake."), p("Konban yoyaku shitai desu.", "I'd like to book for tonight.")],
      },
      {
        title: "What the staff will ask you",
        text: "Restaurant staff use extra-polite words. Nanmei-sama desu ka? means “How many people?”. It is the polite version of Nannin desu ka?, and you answer the same way: Futari desu. Gochuumon wa? means “Your order?”. Answer with a dish + ni shimasu or + o onegaishimasu. You don't need to use these polite forms yourself. Just understand them.",
        examples: [p("Nanmei-sama desu ka?", "How many people? (staff, very polite)"), p("Futari desu.", "Two people."), p("Gochuumon wa?", "What would you like to order?")],
      },
    ],
    sounds: [
      { word: "Kin'en seki", tip: "The n' is a full beat of its own, so say kin-en, not ki-nen: keen-en seh-kee. Keep all the beats even." },
      { word: "Chuumon", tip: "Hold the long uu for two beats: choo-oo-mohn. If you make it short, it sounds like a different word." },
      { word: "Gochisōsama deshita", tip: "Hold the long ō for two beats: goh-chee-soh-oh-sah-mah. The i in deshita is almost silent: desh-tah." },
    ],
    regional: [
      {
        en: "Thank you",
        spain: "Arigatō gozaimasu.",
        latam: "Ookini.",
        note: "In Osaka you may hear older shop and restaurant staff say Ookini. Arigatō gozaimasu works everywhere, so use it yourself.",
      },
      {
        en: "How much is it?",
        spain: "Ikura desu ka?",
        latam: "Nanbo desu ka?",
        note: "Nanbo is friendly, casual Osaka talk, often heard at markets. Ikura desu ka? is polite and understood all over Japan.",
      },
      {
        en: "Really?",
        spain: "Hontō desu ka?",
        latam: "Honma?",
        note: "Honma is very common among friends in Osaka. With staff and strangers, Hontō desu ka? is the safe choice anywhere.",
      },
    ],
  },
  19: {
    intro: "Saying what hurts and how you feel, and getting help at a doctor's or pharmacy.",
    notes: [
      {
        title: "N desu: explaining how you feel",
        text: "When a doctor asks “Dō shimashita ka?” (What's the matter?), you can answer with a plain fact: “Atama ga itai desu.” Add n before desu and it becomes an explanation: “Atama ga itai n desu” (I have a headache, you see). It sounds softer and more natural, because you are giving the reason you came. For now, use it after itai.",
        examples: [p("Dō shimashita ka?", "What's the matter?"), p("Atama ga itai n desu.", "I have a headache, you see."), p("Onaka ga itai n desu.", "My stomach hurts, you see.")],
      },
      {
        title: "Hō ga ii desu: giving advice",
        text: "Yasunda comes from yasumimasu (to rest). Put hō ga ii desu after it and you get advice: “Yasunda hō ga ii desu” (It's better to rest, you should rest). Doctors and pharmacists often add yo at the end. Yo makes it warm and sure: “I'm telling you, rest.” You will mostly hear this, but you can ask it too, with ka at the end.",
        examples: [p("Yasunda hō ga ii desu yo.", "You should rest."), p("Yasunda hō ga ii desu ka?", "Should I rest?")],
      },
      {
        title: "Parts of the body + ga itai desu",
        text: "To say what hurts, name the body part, then ga itai desu. Ga marks the thing that hurts. Atama is head, onaka is stomach, nodo is throat, te is hand (and often the arm), ashi is leg or foot. Don't know the word? Point and say “Koko ga itai desu” (It hurts here).",
        examples: [p("Te ga itai desu.", "My hand hurts."), p("Ashi ga itai desu.", "My leg hurts. / My foot hurts."), p("Koko ga itai desu.", "It hurts here.")],
      },
    ],
    sounds: [
      { word: "Itai", tip: "Three short, even beats: ee-tah-ee. Don't blend the end into one sound like English “tie”; say the a and the i separately." },
      {
        word: "Hō ga ii",
        tip: "Two long vowels. Hold hō for two beats (hoh-oh) and ii for two beats (ee-ee): hoh-oh gah ee-ee. If you cut them short, the words change.",
      },
      { word: "Kusuri", tip: "The first u is almost silent, so it sounds like k-soo-ree. Keep the beats even and don't stress any of them." },
    ],
    regional: [
      {
        en: "I have a headache, you see.",
        spain: "Atama ga itai n desu.",
        latam: "Atama ga itai nen.",
        note: "Nen is the Kansai way to explain, used with friends and family in Osaka. At a clinic or pharmacy, use the standard polite form.",
      },
      {
        en: "I'm tired. / I feel rough.",
        spain: "Tsukarete imasu.",
        latam: "Shindoi.",
        note: "Shindoi comes from Kansai and is now heard all over Japan between friends. With a doctor, say “Sukoshi tsukarete imasu.”",
      },
      {
        en: "You should rest.",
        spain: "Yasunda hō ga ii desu yo.",
        latam: "Yasunda hō ga ee de.",
        note: "In Kansai, ii often becomes ee and yo becomes de. This is friendly talk; doctors and pharmacists in Osaka usually speak standard Japanese to customers.",
      },
    ],
  },
  20: {
    intro: "Asking if you may do something, saying yes or no, and reading short signs.",
    notes: [
      {
        title: "Allowed or not: te mo ii desu, te wa ikemasen",
        text: "You already know the te form from asking people to do things: haitte kudasai (please come in). Take that same te form and add mo ii desu, and it means “it's fine if you do it”: you may. Add yo at the end to sound warm and encouraging. To say something is not allowed, add wa ikemasen instead: you must not. Ikemasen is firm, like a rule. In everyday talk people often say dame desu (it's not allowed), and sumimasen in front makes it softer.",
        examples: [p("Haitte mo ii desu.", "You may come in."), p("Tsukatte mo ii desu yo.", "You may use it. (friendly)"), p("Suwatte wa ikemasen.", "You must not sit down."), p("Sumimasen, dame desu.", "Sorry, it's not allowed.")],
      },
      {
        title: "Asking permission: … te mo ii desu ka?",
        text: "To ask “May I…?”, put ka at the end: … te mo ii desu ka? You don't need watashi. It is clear that you mean yourself. Use o for the thing (Shashin o totte…) and de for the place (Koko de tabete…). To say yes, answer Ii desu yo, Daijōbu desu or just Dōzo. To say no, answer Sumimasen, dame desu.",
        examples: [p("Shashin o totte mo ii desu ka?", "May I take a photo?"), p("Koko de tabete mo ii desu ka?", "May I eat here?"), p("Hai, dōzo.", "Yes, go ahead.")],
      },
      {
        title: "Signs: short and to the point",
        text: "Signs skip desu and full sentences. They use short words, often ending in kinshi, which means “not allowed”. Kin'en alone means no smoking. When you see kinshi, read it as “No …”. Shizuka ni shite kudasai (please be quiet) is the usual polite way to ask for quiet, and it is what you will see in museums and libraries.",
        examples: [p("Tachiiri kinshi.", "No entry."), p("Satsuei kinshi.", "No photography."), p("Kin'en.", "No smoking."), p("Shizuka ni shite kudasai.", "Please be quiet.")],
      },
    ],
    sounds: [
      {
        word: "Haitte",
        tip: "The small っ is a short silent beat, like the pause in the middle of “hot tea”: high-(pause)-teh. Keep the four beats even: hah-ee-(pause)-teh.",
      },
      { word: "Ii", tip: "Hold the long vowel for two beats: ee-ee. A short “i” sounds like a different word, so don't rush it: moh ee-ee dess." },
      { word: "Kin'en", tip: "The n is a full beat of its own, a short hum, before the e: keen-(hum)-en. Don't join it into “ki-nen”." },
    ],
    regional: [
      {
        en: "Sure, go ahead.",
        spain: "Ii desu yo.",
        latam: "Ee yo.",
        note: "In Osaka, ii often becomes ee. Use Ii desu yo with staff and strangers anywhere in Japan.",
      },
      {
        en: "It's not allowed.",
        spain: "Dame desu.",
        latam: "Akan.",
        note: "Akan is the everyday Kansai word for “no good”. You will hear it from friends and locals. Dame desu is always fine.",
      },
      {
        en: "You must not go in.",
        spain: "Haitte wa ikemasen.",
        latam: "Haittara akan.",
        note: "Kansai speech is relaxed and friendly and is used mostly among friends. Signs and staff use standard Japanese, even in Osaka.",
      },
    ],
  },
  21: {
    intro: "Saying what you did, what you have done already or not yet, what you have done before, and sharing news.",
    notes: [
      {
        title: "Did and didn't: -mashita and -masen deshita",
        text: "To talk about the past, change -masu to -mashita: tabemasu (I eat) becomes tabemashita (I ate). For “didn't”, change -masu to -masen deshita: mimasu (I watch) becomes mimasen deshita (I didn't watch). Shimasu (I do) works the same way: shimashita (I did). These are all polite forms, good with anyone.",
        examples: [p("Hirugohan o tabemashita.", "I ate lunch."), p("Kaimono o shimashita.", "I went shopping."), p("Terebi wa mimasen deshita.", "I didn't watch TV.")],
      },
      {
        title: "Mō (already) and mada (not yet)",
        text: "Put mō before a past verb to say something is already done: Mō tabemashita (I've already eaten). Mō ... ka? asks if it is done yet. To say “not yet”, the short answer is Mada desu. For the full sentence, use mada with -te imasen: Mada tabete imasen (I haven't eaten yet). Don't use -masen deshita here: Tabemasen deshita means “I didn't eat”, as if the chance is over.",
        examples: [p("Mō tabemashita.", "I've already eaten."), p("Mada desu.", "Not yet."), p("Mada tabete imasen.", "I haven't eaten yet.")],
      },
      {
        title: "Have you ever? -ta koto ga arimasu",
        text: "To say you have done something at least once in your life, use the -ta form of the verb + koto ga arimasu. The -ta form is easy if you know the -te form: just change the last e to a. Itte (go) becomes itta, tabete (eat) becomes tabeta, mite (see) becomes mita. Add ka to ask. To answer, you only need Hai, arimasu (Yes, I have) or Iie, arimasen (No, I haven't).",
        examples: [p("Nihon ni itta koto ga arimasu.", "I've been to Japan."), p("Sushi o tabeta koto ga arimasu ka?", "Have you ever eaten sushi?"), p("Iie, arimasen.", "No, I haven't.")],
      },
    ],
    sounds: [
      { word: "Tabemashita", tip: "The i in shi is almost silent, so mashita sounds close to mahsh-tah. Keep the other syllables even: tah-beh-mahsh-tah." },
      { word: "Itta koto", tip: "The small っ in itta is a short silent beat: say ee, pause for one beat, then tah: eet-tah. Koto has two short, even o's: koh-toh." },
      { word: "Nyuusu", tip: "Nyu is one smooth sound, like the start of “new”, held for two beats: nyoo-oo-soo. Ii in ii nyuusu is two beats too: ee-ee." },
    ],
    regional: [
      {
        en: "Really?",
        spain: "Hontō desu ka?",
        latam: "Honma?",
        note: "Honma is the famous Kansai word for “really”. It is casual: use it with friends in Osaka, not with staff or teachers.",
      },
      {
        en: "Not yet",
        spain: "Mada desu.",
        latam: "Mada ya.",
        note: "In casual Kansai talk, ya takes the place of da. With strangers, people in Osaka say Mada desu too.",
      },
      {
        en: "I'm glad to hear it",
        spain: "Yokatta desu ne.",
        latam: "Yokatta na.",
        note: "Kansai friends often end with na instead of ne. Yokatta desu ne is polite and works everywhere.",
      },
      {
        en: "I didn't watch TV",
        spain: "Terebi wa mimasen deshita.",
        latam: "Terebi wa mihenkatta.",
        note: "Kansai makes casual “didn't” with -henkatta. You will hear it among friends in Osaka; for this course, use the polite standard form.",
      },
    ],
  },
  22: {
    intro: "Saying what you plan to do, saying when, and saying what you would like to do.",
    notes: [
      {
        title: "Tsumori desu: what you plan to do",
        text: "To say what you plan to do, put the dictionary form of a verb before tsumori desu. The dictionary form is the short form you find in a dictionary: ikimasu becomes iku, shimasu becomes suru, aimasu becomes au. Tsumori desu means you have already decided. If you are not sure yet, say Tabun ikimasu (I'll probably go) or Mada kimete imasen (I haven't decided yet).",
        examples: [p("Nihon e iku tsumori desu.", "I plan to go to Japan."), p("Kaimono o suru tsumori desu.", "I plan to go shopping."), p("Tomodachi ni au tsumori desu.", "I plan to meet a friend.")],
      },
      {
        title: "-tai desu: what you want to do",
        text: "To say what you want to do, take the masu form, drop masu and add tai: noborimasu becomes noboritai, tabemasu becomes tabetai, ikimasu becomes ikitai. Add desu to keep it polite. The thing you want can take ga or o: Sushi ga tabetai desu and Sushi o tabetai desu are both right. Places keep ni or e: Onsen ni hairitai desu. Nani ga shitai desu ka? is fine with friends, but with a teacher or a boss it can sound a little direct.",
        examples: [p("Fuji-san ni noboritai desu.", "I want to climb Mount Fuji."), p("Sushi ga tabetai desu.", "I want to eat sushi."), p("Nihongo ga jōzu ni naritai desu.", "I want to get good at Japanese.")],
      },
      {
        title: "Raishuu, raigetsu, rainen",
        text: "Rai means “next”: raishuu is next week, raigetsu is next month, rainen is next year. These words need no ni after them: just say Raishuu ikimasu. Seasons and holidays do take ni: Natsuyasumi ni ikimasu. To say “next spring”, join the words with no: rainen no haru.",
        examples: [p("Raigetsu desu.", "Next month."), p("Rainen ikimasu.", "I'll go next year."), p("Rainen no haru desu.", "Next spring.")],
      },
    ],
    sounds: [
      { word: "Raishuu", tip: "Hold the long u for two beats: rye-shoo-oo. A short shu changes the word, so count the beats: rai-shu-u." },
      {
        word: "Tsumori",
        tip: "Start with the ts of “cats”, then a light u: tsu-mo-ree. The r is a quick tap, close to the d in “ladder”. Keep the three syllables even.",
      },
      {
        word: "Fuji-san",
        tip: "Fu is a soft breath through rounded lips, not an English f with your teeth on your lip: foo-jee-sahn. No syllable is louder than the others.",
      },
    ],
    regional: [
      {
        en: "That sounds good.",
        spain: "Ii desu ne.",
        latam: "Ee na.",
        note: "Ee na is Kansai and plain, for friends and family. Use Ii desu ne with staff and people you don't know well.",
      },
      {
        en: "I haven't decided yet.",
        spain: "Mada kimete imasen.",
        latam: "Mada kimetehen.",
        note: "In Osaka, -hen ends a plain negative among friends. In polite speech, people in Osaka say Mada kimete imasen too.",
      },
      {
        en: "I'm looking forward to it.",
        spain: "Tanoshimi desu.",
        latam: "Tanoshimi ya.",
        note: "Kansai friends often say ya where Tokyo friends say da. With strangers, desu is used everywhere.",
      },
      {
        en: "Really?",
        spain: "Hontō desu ka?",
        latam: "Honma?",
        note: "Honma is very common in Osaka chat between friends. Hontō desu ka? is the safe polite choice anywhere in Japan.",
      },
    ],
  },
  23: {
    intro: "Chatting like friends in plain forms, and knowing when to stay polite.",
    notes: [
      {
        title: "Plain forms: what friends use",
        text: "Every verb has a polite form and a plain form. You know the polite ones: tabemasu, tabemasen, tabemashita. Friends and family use the plain ones: taberu (I eat), tabenai (I don't eat), tabeta (I ate). The meaning is the same; only the feeling changes. Polite sounds kind but a little distant; plain sounds close and relaxed. For iku (go): ikimasu becomes iku, and ikimasen becomes ikanai. With hima (free), just drop desu: Hima desu becomes Hima.",
        examples: [p("Taberu.", "I eat / I'll eat (casual)"), p("Tabemasu.", "I eat / I'll eat (polite)"), p("Tabenai.", "I don't eat (casual)"), p("Tabemasen.", "I don't eat (polite)"), p("Tabeta.", "I ate (casual)"), p("Tabemashita.", "I ate (polite)")],
      },
      {
        title: "Questions without ka",
        text: "Among friends, you usually drop ka. Your voice does the work: let it rise at the end, just like an English question. The same word can be a statement or a question. Iku. with a flat voice means 'I'm going'. Iku? with a rising voice means 'Are you going?'. To answer, say un (yeah) or uun (no) instead of hai and iie.",
        examples: [p("Iku?", "Are you going? (casual)"), p("Ikimasu ka?", "Are you going? (polite)"), p("Hima?", "Are you free? (casual)"), p("Hima desu ka?", "Are you free? (polite)"), p("Un, iku.", "Yeah, I'm going (casual)")],
      },
      {
        title: "Who gets plain forms?",
        text: "Use plain forms only with friends, family and people your age who have become close. With teachers, staff, people you just met and anyone older at work, keep desu and masu. If you are not sure, stay polite: it is never rude. Often a friend will invite you to switch by saying Tameguchi de ii yo (It's fine to speak casually). Tameguchi means casual talk; keigo means polite speech.",
        examples: [p("Tameguchi de ii yo.", "It's fine to speak casually (casual)"), p("Sensei ni wa desu masu o tsukaimasu.", "With teachers I use desu and masu (polite)"), p("Tameguchi de hanashite mo ii desu ka?", "May I speak casually? (polite)")],
      },
    ],
    sounds: [
      {
        word: "Uun",
        tip: "Hold the uu for two beats, then add n: oo-oon. Let your voice dip a little in the middle. A short un (oon) means yeah, so the long sound matters.",
      },
      { word: "Ikanai", tip: "Keep the syllables even: ee-kah-nah-ee. The ai at the end is two quick sounds, nah-ee, not one sound like 'nigh'." },
      { word: "Taberu", tip: "The r is a quick tap of the tongue, close to the d in 'ladder': tah-beh-roo. Keep every beat the same length." },
    ],
    regional: [
      {
        en: "I'm not going (casual)",
        spain: "Ikanai.",
        latam: "Ikahen.",
        note: "In Kansai, plain negatives often end in hen instead of nai: Tabehen (I don't eat). Some people say Ikehen.",
      },
      { en: "That's right / True (casual)", spain: "Sō da ne.", latam: "Sō ya na.", note: "Kansai uses ya where Tokyo uses da, and na where Tokyo often uses ne." },
      { en: "No, that's wrong (casual)", spain: "Chigau yo.", latam: "Chau yo.", note: "Chau is short and very common in Osaka." },
      {
        en: "Yeah, sure (casual)",
        spain: "Un, ii yo.",
        latam: "Un, ee yo.",
        note: "Kansai speech is used among friends and family in Osaka, Kyoto and nearby. Standard Japanese is used on TV, at work and with strangers everywhere, and everyone understands it, so learn the standard forms first.",
      },
    ],
  },
  24: {
    intro: "Telling a friend what you did last weekend and how it was, in casual speech.",
    notes: [
      {
        title: "Plain past: mita, itta, yonda",
        text: "With friends, you drop the polite -mashita. To make the plain past, take the te form you already know and change the final e to a: mite becomes mita, itte becomes itta, nonde becomes nonda. So tabemashita becomes tabeta, shimashita becomes shita, and imashita becomes ita. To say you didn't do something, start from the plain 'not' form, like tabenai or ikanai, and change -nai to -nakatta: tabenakatta, ikanakatta, yomanakatta. For i-adjectives, change the last i to -katta: tanoshii becomes tanoshikatta, and ii becomes yokatta. Keep -mashita with teachers, staff and people you have just met.",
        examples: [p("Sushi o tabeta.", "I ate sushi. (casual)"), p("Shibuya ni itta.", "I went to Shibuya. (casual)"), p("Hon wa yomanakatta.", "I didn't read the book. (casual)"), p("Tanoshikatta.", "It was fun. (casual)")],
      },
      {
        title: "Nani shita? and Dō datta?",
        text: "The polite question is “Nani o shimashita ka?” Friends say “Nani shita?”: they drop o and ka, and the voice just rises at the end. “Dō datta?” is the casual way to say “Dō deshita ka?” (How was it?). Datta is the plain past of desu. Answer with a short plain past, and add yo when you want to share something new with your friend.",
        examples: [p("Kinō nani shita?", "What did you do yesterday? (casual)"), p("Dō datta?", "How was it? (casual)"), p("Omoshirokatta yo.", "It was interesting, you know. (casual)")],
      },
      {
        title: "Soshite, sorekara, demo",
        text: "To tell a story, say one short sentence, then link the next one with a joining word at the start. Soshite means 'and'. Sorekara and sono ato mean 'and then' or 'after that', so they put events in order. Demo means 'but', and you use it for a change or a surprise.",
        examples: [p("Kōen ni itta. Sorekara, eiga o mita.", "I went to the park. And then I saw a film. (casual)"), p("Soshite, sushi o tabeta.", "And I ate sushi. (casual)"), p("Tanoshikatta. Demo, tsukareta.", "It was fun. But I got tired. (casual)")],
      },
    ],
    sounds: [
      {
        word: "Itta",
        tip: "The double t is a small silent beat. Stop for a moment before tah: ee, pause, tah. Keep the pause as long as one syllable. The same goes for mita versus itta: mita has no pause.",
      },
      {
        word: "Dō datta?",
        tip: "Hold the long ō for two beats: doh-oh. Then say daht-tah with a short silent beat before tah. Keep every syllable even, and let your voice rise a little at the end.",
      },
      { word: "Shita", tip: "The i is almost silent, so it sounds close to sh-tah. You hear the same light i in shimashita: shee-mahsh-tah." },
    ],
    regional: [
      {
        en: "What did you do?",
        spain: "Nani shita?",
        latam: "Nani shitan?",
        note: "In Osaka, friends often add a soft n at the end of questions. Standard Japanese is fine everywhere.",
      },
      {
        en: "It was interesting, you know.",
        spain: "Omoshirokatta yo.",
        latam: "Omorokatta de.",
        note: "Kansai speakers shorten omoshiroi to omoro and use de where Tokyo uses yo.",
      },
      {
        en: "I didn't do anything.",
        spain: "Nanimo shinakatta.",
        latam: "Nanimo sehenkatta.",
        note: "Kansai has its own 'not' ending, -hen. You will hear it from friends in Osaka, but you don't need to use it.",
      },
      {
        en: "Really?",
        spain: "Hontō?",
        latam: "Honma?",
        note: "Honma is the classic Osaka word. Use the standard forms in this course. Kansai speech is casual talk between friends from the region.",
      },
    ],
  },
  25: {
    intro: "Telling the story of a trip: where you went, what you did, what went wrong, and in what order.",
    notes: [
      {
        title: "-tari -tari: things like this and that",
        text: "Use -tari -tari to list a few things you did, out of many. Take the plain past you learned in Unit 24 and add -ri: mita becomes mitari, shita becomes shitari, yonda becomes yondari. Oyoida (swam) becomes oyoidari. Put two of these in a row, then finish with shimashita. It means “I did things like A and B.” If you only did one thing, use -mashita on its own: Oishii mono o tabemashita.",
        examples: [p("Eiga o mitari, kaimono o shitari shimashita.", "I watched movies, went shopping and so on."), p("Umi de oyoidari, kaimono o shitari shimashita.", "I swam in the sea, went shopping and so on."), p("Eiga o mitari, hon o yondari shimashita.", "I watched movies, read books and so on.")],
      },
      {
        title: "Mazu, tsugi ni, saigo ni",
        text: "These words put your story in order. Mazu means “first”, tsugi ni means “next”, and saigo ni means “finally”. You already know sorekara (then) from Unit 13, and it fits in the middle too. Put the word at the start of the sentence and make a small pause after it.",
        examples: [p("Mazu, Naha ni tsukimashita.", "First, I arrived in Naha."), p("Tsugi ni, hoteru ni ikimashita.", "Next, I went to the hotel."), p("Saigo ni, omiyage o kaimashita.", "Finally, I bought souvenirs.")],
      },
      {
        title: "The polite past again",
        text: "In Unit 24 you told a friend about your weekend with plain forms: itta, tanoshikatta. With people you don't know well, a teacher or a coworker, use the polite past: -masu becomes -mashita, and desu becomes deshita. Words like tanoshii keep their -katta ending and just add desu: Tanoshikatta desu, never tanoshii deshita.",
        examples: [p("Okinawa e ikimashita.", "I went to Okinawa. (polite)"), p("Okinawa ni itta.", "I went to Okinawa. (to a friend)"), p("Tanoshikatta desu.", "It was fun. (polite)"), p("Taihen deshita.", "It was tough. (polite)")],
      },
    ],
    sounds: [
      {
        word: "Hikōki",
        tip: "The ō is long: hold it for two beats, hee-koh-oh-kee. Keep all four beats even. If you cut the ō short, it sounds like a different word.",
      },
      {
        word: "Noriokuremashita",
        tip: "Eight even beats: noh-ree-oh-koo-reh-mah-shee-tah, but the i in shi is almost silent, so the end sounds like mash-tah. Each r is a light tap, like the dd in ladder.",
      },
      {
        word: "Itta",
        tip: "The small tsu is a short silent beat: ee-(pause)-tah. Stop for one beat before the t, like the gap in “hot tea”. Without the pause, ita means “was there”.",
      },
    ],
    regional: [
      {
        en: "It was really fun (to a friend)",
        spain: "Totemo tanoshikatta.",
        latam: "Metcha tanoshikatta.",
        note: "Metcha comes from Kansai, but young people all over Japan now use it with friends. Use totemo with people you don't know well.",
      },
      {
        en: "I didn't go (to a friend)",
        spain: "Ikanakatta.",
        latam: "Ikahenkatta.",
        note: "Kansai speakers use -hen for “not” in casual talk. With strangers, both say Ikimasen deshita.",
      },
      {
        en: "Thank you",
        spain: "Arigatō.",
        latam: "Ookini.",
        note: "Ookini is the warm Osaka thank you, often heard in shops. Arigatō gozaimasu works everywhere in Japan.",
      },
    ],
  },
  26: {
    intro: "Talking about your childhood, saying what you often did, and comparing then and now.",
    notes: [
      {
        title: "Toki: when",
        text: "Toki means “time” or “when”. Put it after a noun with no: kodomo no toki (when I was a child). After a na word like hima (free), use na: hima na toki (when I had free time). Add wa to make it the topic of your sentence: “Kodomo no toki wa…” (As for when I was a child…). The verb at the end tells you if it is past or present.",
        examples: [p("Kodomo no toki wa Oosaka ni sunde imashita.", "When I was a child, I lived in Osaka."), p("Hima na toki wa yoku hon o yomimashita.", "When I had free time, I often read books."), p("Kodomo no toki, doko ni sunde imashita ka?", "Where did you live when you were a child?")],
      },
      {
        title: "Yoku -mashita: what you often did",
        text: "Yoku means “often” or “a lot”. Put it before a past verb ending in -mashita to say what you often did, like English “used to”. To compare then and now, start with mukashi wa (in the past) or mae wa (before), then ima wa (now). The wa shows the contrast: then it was one way, now it is another.",
        examples: [p("Mukashi wa yoku asobimashita.", "I used to play a lot."), p("Yoku kōen de asobimashita.", "I often played in the park."), p("Ima wa isogashii desu.", "Now I'm busy.")],
      },
      {
        title: "Was small, was lively",
        text: "For words that end in -i, like chiisai (small) or atsui (hot), drop the last i and add -katta desu: chiisakatta desu (it was small). You already know one: ii (good) becomes yokatta desu. For na words like nigiyaka (lively) and for nouns, just change desu to deshita: nigiyaka deshita (it was lively), chiisai machi deshita (it was a small town).",
        examples: [p("Ie wa chiisakatta desu.", "The house was small."), p("Nigiyaka na machi deshita.", "It was a lively town."), p("Mae wa se ga hikukatta desu.", "I used to be short.")],
      },
    ],
    sounds: [
      { word: "Oosaka", tip: "Hold the long oo for two beats, then keep the rest even: oh-oh-sa-ka. A short o sounds wrong to Japanese ears." },
      {
        word: "Hikukatta",
        tip: "The small tsu is a short silent beat before ta: hee-koo-kat (pause) ta. The same beat comes in every -katta word: chiisakatta, nagakatta, tanoshikatta.",
      },
      { word: "Obaasan", tip: "Hold the aa for two beats: oh-baa-san means “grandmother”. With a short a, oh-ba-san means “aunt”." },
    ],
    regional: [
      { en: "Thank you", spain: "Arigatō.", latam: "Ookini.", note: "You still hear ookini in Osaka shops and from older people." },
      { en: "It's different / No", spain: "Chigaimasu. / Chigau.", latam: "Chau.", note: "Chau is very common in casual Kansai talk." },
      { en: "Really?", spain: "Hontō desu ka?", latam: "Honma?" },
      {
        en: "Very, really (casual)",
        spain: "Totemo",
        latam: "Metcha",
        note: "Metcha has spread to young people all over Japan. Use standard Japanese with strangers, teachers and at work; Kansai speech is for relaxed talk with friends from the Osaka area.",
      },
    ],
  },
  27: {
    intro: "Polite set phrases for phone calls, appointments, the post office and the bank.",
    notes: [
      {
        title: "Phone phrases: Moshi moshi and Shitsurei shimasu",
        text: "Moshi moshi means “hello”, but only on the phone, never face to face. After it, say your name with no -san: “Moshi moshi, Tanaka desu.” Never put -san on your own name. To end a call politely, say “Shitsurei shimasu”. It means “excuse me for leaving”, and you also say it when you leave an office. Staff often say “Shōshō omachi kudasai”, a polite “please wait a moment”. “Irasshaimasu ka” is a very polite fixed phrase for “is he there?”. When staff talk about someone from their own company, they drop -san: “Suzuki wa ima rusu desu.”",
        examples: [p("Moshi moshi, Tanaka desu.", "Hello, this is Tanaka."), p("Suzuki-san wa irasshaimasu ka?", "Is Mr. Suzuki there? (very polite)"), p("Shitsurei shimasu.", "Goodbye (formal, at the end of a call)")],
      },
      {
        title: "-te itadakemasu ka: a very polite request",
        text: "You already know -te kudasai (please do). “-te itadakemasu ka” is softer and more polite, a bit like “could you possibly…?”. It is good on the phone and with staff at the bank or the post office. Learn it as a whole phrase: take a te form you know (shite, hanashite, kuzushite) and add itadakemasu ka.",
        examples: [p("Kakunin shite itadakemasu ka?", "Could you check it for me? (very polite)"), p("Yukkuri hanashite itadakemasu ka?", "Could you speak slowly? (very polite)"), p("Ichiman en o kuzushite itadakemasu ka?", "Could you break a 10,000 yen bill? (very polite)")],
      },
      {
        title: "Booking: ni yoyaku o onegaishimasu",
        text: "To book, say the day or time, then “ni yoyaku o onegaishimasu”. Ni marks the time. To move a booking, say “Yoyaku o henkō shitai n desu ga.” The ga at the end is like a soft “but…”: you stop there and let the other person help. “Kono nimotsu o okuritai n desu ga” works the same way. To suggest a time, use “… wa dō desu ka?”",
        examples: [p("Kin'yōbi ni yoyaku o onegaishimasu.", "I'd like to book for Friday, please."), p("Yoyaku o henkō shitai n desu ga.", "I'd like to change my reservation."), p("Ashita no juuji wa dō desu ka?", "How about 10 tomorrow?")],
      },
    ],
    sounds: [
      { word: "Kōkuubin", tip: "Two long vowels in a row. Hold each for two beats: koh-oh-koo-oo-been. If you cut them short, the word sounds wrong." },
      {
        word: "Shitsurei shimasu",
        tip: "Keep the syllables even: shee-tsoo-ray shee-mahs. The i in shi is almost a whisper, and the u at the end of shimasu is almost silent.",
      },
      { word: "Kitte", tip: "The double t is a short silent beat: kee, pause, teh. Stop for a moment before the t, as in “hot tea”." },
    ],
    regional: [
      { en: "Thank you", spain: "Arigatō gozaimasu.", latam: "Ookini.", note: "You hear ookini in Osaka shops and markets. Arigatō gozaimasu works everywhere." },
      {
        en: "How much is it?",
        spain: "Ikura desu ka?",
        latam: "Nanbo desu ka?",
        note: "Nanbo is friendly Kansai talk. At the post office or bank, staff use standard Japanese.",
      },
      {
        en: "That's no good / You can't",
        spain: "Dame desu.",
        latam: "Akan.",
        note: "Akan is casual, used with friends in Osaka. With staff and on formal calls, people in Kansai switch to standard polite Japanese.",
      },
    ],
  },
  28: {
    intro: "Giving gifts, getting gifts, and thanking people for their help.",
    notes: [
      {
        title: "Three verbs for giving and getting",
        text: "English uses “give” for almost everything. Japanese picks the verb by who gives and who gets. Agemasu: I give (or someone gives) to another person. Moraimasu: I receive. Kuremasu: someone gives to me, or to my family. So when your mother gives you a sweater, say kuremashita, not agemashita. Never use kuremasu for things you give away.",
        examples: [p("Tomodachi ni purezento o agemashita.", "I gave my friend a present."), p("Tomodachi ni hon o moraimashita.", "I received a book from my friend."), p("Haha ga seetaa o kuremashita.", "My mother gave me a sweater.")],
      },
      {
        title: "Ni or ga?",
        text: "With agemasu, ni marks the person who gets the gift: Haha ni (to my mother). With moraimasu, ni marks the person you got it from: Sensei ni (from my teacher). You can also say kara (from) here. With kuremasu, the giver gets ga: Sensei ga (my teacher gave). You usually drop watashi, because it is clear the gift is yours.",
        examples: [p("Haha ni hana o agemasu.", "I'll give my mother flowers."), p("Sensei ni jisho o moraimashita.", "I received a dictionary from my teacher."), p("Sensei ga jisho o kuremashita.", "My teacher gave me a dictionary.")],
      },
      {
        title: "Thanks for doing something: -te kurete arigatō",
        text: "Take the -te form you already know (tetsudatte, oshiete, kite), add kurete, then arigatō. It means “thank you for doing this for me”. Arigatō alone is for friends; with a teacher or a stranger, say arigatō gozaimasu. To thank someone for a lot of help, say Taihen osewa ni narimashita. Answer thanks with Dō itashimashite.",
        examples: [p("Tetsudatte kurete arigatō.", "Thanks for helping me. (to a friend)"), p("Oshiete kurete arigatō gozaimasu.", "Thank you for telling me. (polite)"), p("Dō itashimashite.", "You're welcome.")],
      },
    ],
    sounds: [
      {
        word: "Tetsudatte",
        tip: "The small tsu before the last t is a short silent beat. Stop for a moment, then go on: teh-tsoo-dah (pause) teh. Keep every syllable even.",
      },
      { word: "Seetaa", tip: "Two long vowels: hold ee and aa for two beats each, seh-eh-tah-ah. A short version sounds like a different word." },
      {
        word: "Moraimashita",
        tip: "Even beats, no strong syllable: moh-rah-ee-mah-shee-tah. Say ra and i as two beats; the i in shi is almost silent, close to mah-shtah. The r is a quick tap, like the tt in American “butter”.",
      },
    ],
    regional: [
      {
        en: "Thank you",
        spain: "Arigatō.",
        latam: "Ookini.",
        note: "Ookini is the classic Osaka thanks, heard from shopkeepers and older people. Arigatō is understood and used everywhere, Osaka too.",
      },
      {
        en: "Thanks for helping me",
        spain: "Tetsudatte kurete arigatō.",
        latam: "Tetsudōte kurete ookini.",
        note: "In Kansai, verbs like tetsudau make tetsudōte instead of tetsudatte. Use it with friends in Osaka; use the standard form in class and at work.",
      },
      {
        en: "No problem, it's fine (to a friend)",
        spain: "Ii yo.",
        latam: "Ee yo.",
        note: "Both are casual, for friends only. With strangers or staff, say Dō itashimashite anywhere in Japan.",
      },
    ],
  },
  29: {
    intro: "Asking people to do or not do things, giving directions and a recipe, and giving friendly advice.",
    notes: [
      {
        title: "-te kudasai and -naide kudasai",
        text: "You already know -te kudasai from “Chotto matte kudasai”. It politely asks someone to do something: itte kudasai (please go), kaite kudasai (please write), irete kudasai (please put in). To ask someone not to do something, start from the nai form you learned with friends (taberu, tabenai), add -de, then kudasai: tabenaide kudasai (please don't eat). Isogu becomes isoganaide, sawaru becomes sawaranaide, toru becomes toranaide. You see these on signs and hear them from staff all the time.",
        examples: [p("Eki no mae de matte kudasai.", "Please wait in front of the station."), p("Tabenaide kudasai.", "Please don't eat (it)."), p("Sawaranaide kudasai.", "Please don't touch.")],
      },
      {
        title: "-ta hō ga ii desu: friendly advice",
        text: "To say “you should”, take the plain past form of the verb (neta, nonda, itta) and add hō ga ii desu. Word for word it means “the side of having slept is good”. You met it in the health unit: “Yasunda hō ga ii desu yo.” For “you'd better not”, use the nai form instead: shinai hō ga ii desu. Adding yo at the end makes it sound warm and caring, like “you know”. Use this with people you know; with a teacher or a stranger, keep advice gentle or skip it.",
        examples: [p("Hayaku neta hō ga ii desu yo.", "You should go to bed early."), p("Mizu o takusan nonda hō ga ii desu.", "You should drink lots of water."), p("Muri o shinai hō ga ii desu.", "You'd better not overdo it.")],
      },
      {
        title: "Steps in a row",
        text: "For several steps, put the verbs in the te form one after another. Only the last verb needs kudasai: “Yasai o kitte, sorekara itamete kudasai.” With a friend you can drop kudasai completely, just like the plain forms in the friends unit: “Mazu kitte, sorekara itamete.” Order words help the listener follow: mazu (first), tsugi ni (next), sorekara (then), saigo ni (finally). In recipes, people also describe each step with the masu form: “Mazu yasai o kirimasu.”",
        examples: [p("Mazu kitte, sorekara itamete.", "First cut them, then stir-fry them. (to a friend)"), p("Yasai o kitte, sorekara itamete kudasai.", "Cut the vegetables, then stir-fry them."), p("Saigo ni, tamago o irete kudasai.", "Finally, add the egg.")],
      },
    ],
    sounds: [
      {
        word: "Itte, magatte, kitte",
        tip: "The small tsu is a short silent beat. Stop for a moment before the double t: eet-teh, mah-gaht-teh, keet-teh. Without the pause, itte (go) sounds like ite (be).",
      },
      {
        word: "Hō ga ii desu",
        tip: "Hold both long vowels for two beats: hoh-oh gah ee-ee dess. Keep every syllable even, with no strong beat. The u in desu is almost silent.",
      },
      { word: "Irete", tip: "The Japanese r is one quick tap of the tongue behind the top teeth, close to a soft d: ee-reh-teh. Three short, even beats." },
    ],
    regional: [
      {
        en: "Please don't hurry (to a friend)",
        spain: "Isoganaide.",
        latam: "Isogantoite.",
        note: "In Osaka, friends often say -ntoite for “don't”: sawarantoite (don't touch).",
      },
      {
        en: "You should go to bed early (to a friend)",
        spain: "Hayaku neta hō ga ii yo.",
        latam: "Hayō neta hō ga ee de.",
        note: "Kansai says ee for ii and de for yo. It sounds friendly and lively.",
      },
      {
        en: "Wait for me, okay? (to a friend)",
        spain: "Matte ne.",
        latam: "Matte na.",
        note: "Use standard Japanese everywhere, and always with staff, teachers and strangers. In polite speech, -te kudasai is the same in Osaka. Kansai forms are for chatting with friends in the Osaka area.",
      },
    ],
  },
  30: {
    intro: "Saying what you think, agreeing and disagreeing, and comparing two things.",
    notes: [
      {
        title: "to omoimasu: what you think",
        text: "To say what you think, put a describing word first, then add to omoimasu (I think). Ii to omoimasu: I think it's good. Muzukashii to omoimasu: I think it's difficult. The word before to stays short and plain (with na-words and nouns, add da before to: Shizuka da to omoimasu, I think it is quiet; Benri da to omoimasu), and omoimasu keeps the whole sentence polite. Chigau is the short form of chigaimasu, which you used with friends, so Chotto chigau to omoimasu is still polite. To ask someone's opinion, say Dō omoimasu ka? (What do you think?). Japanese often drops watashi here; add Watashi wa only to stress that this is your view.",
        examples: [p("Ii to omoimasu.", "I think it's good."), p("Chotto takai to omoimasu.", "I think it's a bit expensive."), p("Dō omoimasu ka?", "What do you think?")],
      },
      {
        title: "yori and no hō ga: comparing two things",
        text: "You met Kore wa sore yori yasui desu and Aka no hō ga suki desu at the clothes shop. Now put them together. Yori means “than” and comes after the loser. No hō ga comes after the winner. So Basu yori densha no hō ga hayai desu means “The train is faster than the bus”. To ask which is better, say Dochira no hō ga ii desu ka? Answer with the one you choose plus no hō ga, or say Onaji gurai desu (They are about the same).",
        examples: [p("Basu yori densha no hō ga hayai desu.", "The train is faster than the bus."), p("Dochira no hō ga ii desu ka?", "Which is better?"), p("Kochira no hō ga suki desu.", "I like this one better.")],
      },
      {
        title: "Agreeing, and disagreeing gently",
        text: "To agree, say Watashi mo sō omoimasu (I think so too), Tashika ni (Indeed) or Sono toori desu (That's right). Here mo means “too”, just like in Watashi mo desu. In Japan people rarely say a flat “no” to an opinion. Chotto chigau to omoimasu (I think it's a bit different) is soft and kind: chotto makes it gentler. Sō wa omoimasen (I don't think so) is clearer, but still polite.",
        examples: [p("Watashi mo sō omoimasu.", "I think so too."), p("Sono toori desu.", "That's right."), p("Chotto chigau to omoimasu.", "I think it's a bit different.")],
      },
    ],
    sounds: [
      { word: "Omoimasu", tip: "Keep all the beats even, with no strong syllable: oh-moh-ee-mahs. The final u is almost silent, so it ends on a soft s." },
      { word: "Hō", tip: "The o in hō and sō is long: hold it for two beats, hoh-oh, soh-oh. A short ho means something else, so give it the full time." },
      { word: "Ii", tip: "Ii is one long ee held for two beats: ee-ee. In Kōen ga ooi desu, hold both long o sounds too: koh-oh-en gah oh-oh-ee dess." },
    ],
    regional: [
      { en: "That's right / I agree", spain: "Sō desu ne.", latam: "Sō ya na.", note: "In Osaka, ya often takes the place of da or desu in casual talk." },
      { en: "It's different / No, that's wrong", spain: "Chigaimasu.", latam: "Chau.", note: "You will hear “Chau chau!” a lot among friends in Osaka." },
      { en: "That's good", spain: "Ii desu ne.", latam: "Ee na.", note: "Kansai stretches ii into ee and adds na." },
      {
        en: "Very",
        spain: "Totemo",
        latam: "Metcha",
        note: "Kansai speech is warm and casual, for friends and family in Osaka. With strangers, staff and teachers, use standard polite Japanese everywhere, Osaka too.",
      },
    ],
  },
  31: {
    intro: "Saying what you can and can't do, and giving reasons with kara and node.",
    notes: [
      {
        title: "Can: the potential form",
        text: "To say you can do something, change the masu verb a little. Many verbs change their i sound to e: ikimasu (I go) becomes ikemasu (I can go), hanashimasu becomes hanasemasu, tsukaimasu becomes tsukaemasu, oyogimasu becomes oyogemasu. Verbs like tabemasu add rare: taberaremasu (I can eat). Two verbs are special: kimasu becomes koraremasu, and shimasu becomes dekimasu. The thing you can do usually takes ga, not o: Nihongo ga hanasemasu. To say you can't, end with masen. Use wa to contrast: Kanji wa yomemasen (Kanji, I can't read).",
        examples: [p("Hashi ga tsukaemasu.", "I can use chopsticks."), p("Nattō wa taberaremasen.", "I can't eat natto."), p("Unten ga dekimasu.", "I can drive.")],
      },
      {
        title: "Because: kara and node",
        text: "In Japanese the reason comes first, then what happens. Put kara or node right after the reason: Isogashii kara ikimasen (I'm busy, so I won't go). Kara is direct and very common. Node sounds softer and a little more polite, so it is nice when you explain or say no to someone. After a noun or a na word like hima, say na before node: Ame na node, Hima na node. Before kara and node, verbs use the short form you met in the friends units: nai, iru.",
        examples: [p("Ame na node ie ni imasu.", "It's raining, so I'm staying home."), p("Okane ga nai kara kaemasen.", "I can't buy it because I have no money."), p("Jikan ga nai node isogimasu.", "I have no time, so I'm in a hurry.")],
      },
      {
        title: "Asking why, answering with kara desu",
        text: "Ask why with Dōshite desu ka? Naze desu ka? means the same and sounds a little more formal. To answer, give only the reason and end with kara desu (it's because…). You don't need to repeat the whole sentence.",
        examples: [p("Dōshite desu ka?", "Why?"), p("Tsukarete iru kara desu.", "Because I'm tired."), p("Atama ga itai kara desu.", "Because I have a headache.")],
      },
    ],
    sounds: [
      {
        word: "Taberaremasu",
        tip: "The Japanese r is a light tap of the tongue, between an English r, l and d. Keep all six syllables even: tah-beh-rah-reh-mahs, with the final u almost silent.",
      },
      { word: "Isogashii", tip: "Hold the long ii for two beats: ee-soh-gah-shee-ee. If you cut it short, it sounds wrong." },
      { word: "Tsukarete", tip: "Tsu sounds like the ts at the end of cats, plus a short u: tsoo-kah-reh-teh. Keep every beat the same length." },
    ],
    regional: [
      {
        en: "Because I'm busy (to a friend)",
        spain: "Isogashii kara",
        latam: "Isogashii sakai",
        note: "Sakai is old Kansai and mostly heard from older people; young people in Osaka often say kara too. Use kara everywhere.",
      },
      {
        en: "I can't go (to a friend)",
        spain: "Ikenai",
        latam: "Ikehen",
        note: "Kansai changes the nai ending to hen among friends. With strangers and staff, Osaka people use Ikemasen like everyone else.",
      },
      { en: "That's no good / You can't", spain: "Dame", latam: "Akan", note: "Akan is very typical of Osaka casual speech. Dame is understood everywhere." },
      {
        en: "Why? (to a friend)",
        spain: "Dōshite?",
        latam: "Nande?",
        note: "Nande is casual in Tokyo too, but you hear it all the time in Osaka. Polite Dōshite desu ka? works everywhere.",
      },
    ],
  },
  32: {
    intro: "How to keep a conversation going in Japanese when you get stuck: ask again, ask what a word means, talk around a word you don't know, and buy a little time to think.",
    notes: [
      {
        title: "Ask again: Mō ichido onegaishimasu",
        text: "Put onegaishimasu after a word to make a short, polite request. Mō ichido means one more time, and yukkuri means slowly. This is shorter than “Mō ichido itte kudasai”, which you already know, and just as polite. Say “Sumimasen” first to sound softer. If you still don't follow, say “Wakarimasen deshita” (I didn't understand). People are happy to help when you add “Nihongo wa mada jōzu ja arimasen” (My Japanese isn't good yet).",
        examples: [p("Mō ichido onegaishimasu.", "One more time, please."), p("Yukkuri onegaishimasu.", "Slowly, please."), p("Sumimasen, mō sukoshi yukkuri onegaishimasu.", "Sorry, a little more slowly, please.")],
      },
      {
        title: "Around the word: tte nan desu ka",
        text: "When you hear a new word, say it back and add tte nan desu ka: “Nattō tte nan desu ka?” (What does nattō mean?). Tte points to the word you just heard. “Eigo de nan desu ka?” asks for the English word. Here de means “in”. If you don't know the name of something, describe it with mono (thing): ookii mono (a big thing), chiisai mono (a small thing), ano akai mono (that red thing over there). Then check with “Sō iu imi desu ka?” (Do you mean that?).",
        examples: [p("Nattō tte nan desu ka?", "What does nattō mean?"), p("Eigo de nan desu ka?", "What is it in English?"), p("Ano akai mono wa nan desu ka?", "What is that red thing over there?")],
      },
      {
        title: "Buy time with ano, eeto and chotto matte",
        text: "Japanese speakers use small words to show they are still thinking. “Eeto…” and “Sō desu ne…” both mean something like “let me see”. “Ano…” is a soft “um”, often before “sumimasen”. Before a word, ano means “that over there” (ano hito: that person). Alone, it is just “um”. “Nan to iu ka na” (How shall I put it?) is something you say half to yourself, so it's fine even in polite talk. If you need longer, ask politely: “Chotto matte kudasai.”",
        examples: [p("Eeto…", "Let me see…"), p("Ano, sumimasen.", "Um, excuse me."), p("Chotto matte kudasai.", "Wait a moment, please.")],
      },
    ],
    sounds: [
      { word: "Mō ichido", tip: "Hold the long ō for two beats: moh-oh. Then keep every syllable even, with no strong beat: moh-oh ee-chee-doh." },
      {
        word: "Yukkuri",
        tip: "The small っ is a short silent beat. Stop for a moment before the k: yook (pause) koo-ree. The r is a light tap, close to the d in “ladder”.",
      },
      { word: "Eeto", tip: "Hold the first ee for two beats, like eh-eh, then add toh: eh-eh-toh. You can stretch it longer while you think." },
    ],
    regional: [
      {
        en: "I don't understand.",
        spain: "Wakarimasen.",
        latam: "Wakarahen.",
        note: "In Osaka, people use Kansai forms with friends and family. With staff, customers and strangers, most people switch to standard polite Japanese. Use the standard form.",
      },
      {
        en: "Really?",
        spain: "Hontō desu ka?",
        latam: "Honma?",
        note: "Honma (or honma ni) is very common in Osaka in casual talk. You will hear it often, but it is only for friends.",
      },
      {
        en: "That's right, isn't it.",
        spain: "Sō desu ne.",
        latam: "Sō ya na.",
        note: "Kansai uses ya where standard casual Japanese uses da. With people you don't know, Kansai speakers usually say “Sō desu ne” too.",
      },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
