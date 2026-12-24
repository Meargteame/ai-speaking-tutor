import type { Guide, Phrase } from "@/lib/course/types";

/** The unit guides (grammar, sounds, Brazil and Portugal) and the "good to know" notes. Added unit by unit with the drafter. */

const p = (es: string, en: string): Phrase => ({ es, en });
export const guides: Record<number, Guide> = {
  1: {
    intro: "Greeting people, saying your name and where you are from, and asking how someone is.",
    notes: [
      {
        title: "Tu, o senhor / a senhora, or the name",
        text: "Portuguese has more than one way to say “you”. Use tu with friends, family, children and people your age, like other travelers at a hostel. The verb then ends in -s: “Como te chamas?”, “De onde és?”. With older people, staff and strangers, use o senhor (to a man) or a senhora (to a woman), and the verb goes in the he/she form: “Como está o senhor?”. In Portugal people also often just use the person’s name in the same he/she form: “Como está a Marta?” (How are you, Marta?). You may hear você in Brazil, but in Portugal it can sound cold or even rude, so leave it out.",
        examples: [p("Como estás?", "How are you? (to a friend)"), p("Como está o senhor?", "How are you? (polite, to a man)"), p("Como está a Marta?", "How are you, Marta? (polite, using her name)")],
      },
      {
        title: "Chamo-me and Sou de",
        text: "“Chamo-me Marta” means “My name is Marta”. Word for word it is “I call myself Marta”. The little word me (myself) comes after the verb, joined by a hyphen: chamo-me. After question words like como, it moves in front: “Como te chamas?” (What do you call yourself?). To say where you are from, use sou (I am) + de (from): “Sou de Lisboa”. For the city where you live now, say “Vivo em …”: “Vivo em Lisboa”.",
        examples: [p("Chamo-me Marta", "My name is Marta"), p("Como te chamas?", "What's your name?"), p("Sou de Lisboa", "I'm from Lisbon")],
      },
      {
        title: "Sou da Inglaterra, sou do Brasil",
        text: "Most countries have a “the” before them in Portuguese: a Inglaterra, o Brasil. When de (from) meets a (the), they join into da. When de meets o, they join into do. So you say “Sou da Inglaterra” and “Sou do Brasil”. Most cities have no “the”, so you just say de: “Sou de Lisboa”. Em (in) works the same way: em + o = no, so “Vivo no Porto”, but “Vivo em Lisboa”.",
        examples: [p("Sou da Inglaterra", "I'm from England"), p("Sou do Brasil", "I'm from Brazil"), p("Vivo no Porto", "I live in Porto")],
      },
    ],
    sounds: [
      { word: "Chamo-me", tip: "ch sounds like English “sh”, the o at the end is a short “oo”, and the e in “me” almost disappears: SHUH-moo-muh." },
      { word: "Bom dia / Bem", tip: "These end through your nose, with no clear n or m: bom DEE-uh, BAYNG. Let the air go out through your nose as you finish." },
      { word: "Obrigado", tip: "Stress the GAH, and the final o is a short “oo”: oh-bree-GAH-doo. A woman says obrigada: oh-bree-GAH-duh." },
    ],
    regional: [
      { en: "Hi", spain: "Olá", latam: "Oi (or Olá)", note: "Oi is the everyday Brazilian hello; in Portugal olá is the usual word." },
      {
        en: "My name is Marta",
        spain: "Chamo-me Marta",
        latam: "Me chamo Marta / Meu nome é Marta",
        note: "In Portugal the me comes after the verb; in Brazil it usually comes first.",
      },
      {
        en: "How are you? (polite, to a man)",
        spain: "Como está o senhor? / Como está a Marta?",
        latam: "Como você está?",
        note: "Brazilians use você all the time; in Portugal use o senhor / a senhora or the person’s name instead.",
      },
      {
        en: "Bye",
        spain: "Adeus / Até logo",
        latam: "Tchau / Até logo",
        note: "In Portugal adeus is an everyday goodbye; in Brazil it can sound like goodbye forever. Tchau is common in both.",
      },
    ],
  },
  2: {
    intro: "Ordering a drink and food, asking the price and paying.",
    notes: [
      {
        title: "Um, uma, o, a",
        text: "Every noun is masculine or feminine, and the little word before it matches. Masculine: um café (a coffee), um chá (a tea), um pastel de nata (a custard tart). Feminine: uma água (a water), uma torrada (a piece of toast), uma fatia de bolo (a piece of cake). For “the”, say o or a: a conta (the check). Many words ending in -o are masculine and many ending in -a are feminine. But not all: uma sandes is feminine. So learn each word together with its um or uma.",
        examples: [p("Um sumo de laranja", "An orange juice"), p("Uma sandes", "A sandwich"), p("A conta, por favor", "The check, please")],
      },
      {
        title: "Queria: the polite way to order",
        text: "“Queria” means “I would like”. Put it in front of what you want: queria + um or uma + the food or drink. It sounds friendly and polite, and you will hear it all the time in Portuguese cafés. You can also just name the thing and add “por favor”: “Um café, por favor.” Both are perfect.",
        examples: [p("Queria um sumo de laranja", "I'd like an orange juice"), p("Queria uma sandes", "I'd like a sandwich"), p("Um café, por favor", "A coffee, please")],
      },
      {
        title: "Euros and cêntimos",
        text: "Portugal uses the euro. One euro has 100 cêntimos (cents). For a price, say the euros, then “e” (and), then the cêntimos: “três euros e vinte” is €3.20. People often leave out the word cêntimos at the end. When the amount is plural, use “são”: “São três euros e vinte”, “São cinquenta cêntimos.” For one euro, say “é” or “custa”: “É um euro”, “Custa um euro.”",
        examples: [p("Quanto é?", "How much is it (total)?"), p("São três euros e vinte", "That's three euros twenty"), p("São cinquenta cêntimos", "That's fifty cents")],
      },
    ],
    sounds: [
      { word: "Pastel", tip: "An s before a consonant sounds like “sh”, and the stress is at the end: pash-TEL." },
      { word: "Cartão", tip: "-ão is a nasal sound: say “ow” through your nose, with no clear n at the end: kar-TOW." },
      { word: "Sumo", tip: "A final -o that is not stressed sounds like a short “oo”: SOO-moo. In the same way, “obrigado” ends in “oo”: oh-bree-GAH-doo." },
    ],
    regional: [
      { en: "A juice", spain: "Um sumo", latam: "Um suco", note: "In Portugal, “suco” is rarely used; say “sumo”." },
      { en: "A sandwich", spain: "Uma sandes (or uma sanduíche)", latam: "Um sanduíche", note: "In Portugal the word is feminine; in Brazil it is masculine." },
      { en: "Cents", spain: "Cêntimos (euros)", latam: "Centavos (reais)", note: "Different money: Portugal uses euros, Brazil uses reais." },
      { en: "A coffee", spain: "Um café (uma bica in Lisbon)", latam: "Um cafezinho", note: "In Portugal “um café” is a small, strong espresso." },
    ],
  },
  3: {
    intro: "Asking where places are, following simple directions, and saying how you travel.",
    notes: [
      {
        title: "Onde fica…?",
        text: "“Onde fica…?” means “Where is…?” and asks where a place is. Put the place after it, with its article: o for masculine words (o museu, o hotel), a for feminine words (a estação, a farmácia). The answer often starts with fica too: “Fica perto” (It's close), “Fica ali” (It's over there). Ask “Fica longe?” to find out if it is far.",
        examples: [p("Onde fica a estação?", "Where is the station?"), p("Onde fica o museu?", "Where is the museum?"), p("Fica longe?", "Is it far?"), p("Fica perto", "It's close")],
      },
      {
        title: "À direita, à esquerda, em frente",
        text: "These are the three direction phrases. “À” is a + a joined together, and it always has the accent: à direita (on the right), à esquerda (on the left). “Em frente” means straight ahead. Add “Vire” (turn) in front of à direita or à esquerda, and “Siga” (go, keep going) in front of em frente. A passer-by says “Vire” and “Siga” to you because these are the polite forms for a stranger.",
        examples: [p("Vire à direita", "Turn right"), p("Vire à esquerda", "Turn left"), p("Siga em frente", "Go straight ahead"), p("Fica à direita", "It's on the right")],
      },
      {
        title: "Com licença: getting a stranger's attention",
        text: "Start with “Com licença” (Excuse me) before you ask a stranger for help. It is polite and friendly. Then ask your question, and finish with “Muito obrigado”, or “Muito obrigada” if you are a woman.",
        examples: [p("Com licença, onde fica o museu?", "Excuse me, where is the museum?"), p("Com licença, onde fica a estação?", "Excuse me, where is the station?"), p("Muito obrigado", "Thank you very much")],
      },
    ],
    sounds: [
      { word: "Estação", tip: "The first “e” almost disappears, the “s” before “t” sounds like “sh”, and “ão” is a nasal “own” said through your nose: shta-SOWN." },
      { word: "Esquerda", tip: "Again the first “e” almost disappears and the “s” sounds like “sh”: sh-KAIR-da." },
      { word: "Licença", tip: "“ç” is always an “s” sound, and “en” is nasal: lee-SEN-sa." },
    ],
    regional: [
      { en: "The bus", spain: "O autocarro", latam: "O ônibus", note: "In Brazil the word is completely different." },
      { en: "I take the bus", spain: "Apanho o autocarro", latam: "Pego o ônibus", note: "Portugal uses apanhar (to catch) for transport; Brazil uses pegar." },
      { en: "The restroom", spain: "A casa de banho", latam: "O banheiro" },
      { en: "The metro", spain: "O metro", latam: "O metrô", note: "Same word, but Brazil writes it with a hat on the last “o” and stresses the end: meh-TROH." },
      { en: "Go straight ahead", spain: "Siga em frente", latam: "Siga em frente (often siga reto)", note: "Both are understood everywhere." },
    ],
  },
  4: {
    intro: "Buying food by amount, asking what a stall has, understanding prices and finishing your order.",
    notes: [
      {
        title: "Um quilo de, meio quilo de: amounts with de",
        text: "To ask for an amount, say the amount, then de (of), then the food: um quilo de maçãs, uma dúzia de ovos. For half a kilo, just say meio quilo de, with no um before it. Food you count, like apples or bananas, is plural after the amount: um quilo de maçãs. Food you don't count, like cheese, stays singular: meio quilo de queijo. With a number you don't need de: duas laranjas, um melão.",
        examples: [p("Um quilo de maçãs", "A kilo of apples"), p("Meio quilo de queijo", "Half a kilo of cheese"), p("Uma dúzia de ovos", "A dozen eggs"), p("Duas laranjas, por favor", "Two oranges, please")],
      },
      {
        title: "Tem...? asks if they have something",
        text: "Tem means “do you have” when you speak politely to a stall holder or other staff. Just put the food after it and let your voice rise: “Tem tomate?” The seller answers with temos (we have): “Temos, sim” or “Não, não temos”. To say “I have”, use tenho: “Tenho saco”. People often use the singular for a kind of food: “Tem tomate?” means “Do you have tomatoes?”",
        examples: [p("Tem abacate?", "Do you have avocados?"), p("Temos, sim", "Yes, we do"), p("Não, não temos", "No, we don't"), p("Tenho saco", "I have a bag")],
      },
      {
        title: "Numbers up to 100 and prices in euros",
        text: "Some key numbers: 1 um / uma, 2 dois / duas, 3 três, 4 quatro, 5 cinco, 6 seis, 7 sete, 8 oito, 9 nove, 10 dez, 20 vinte, 30 trinta, 40 quarenta, 50 cinquenta, 100 cem. One and two change with the word: dois euros, but duas laranjas. Join tens and units with e (and): vinte e cinco (25). For prices, say the euros, then e, then the cêntimos: €2.50 is “dois euros e cinquenta”. In Portugal the price is written with a comma: 2,50 €. Use “São” with a plural amount: “São vinte euros”, “São cinquenta cêntimos”. For one euro, say “É um euro” or “Custa um euro”.",
        examples: [p("Cinco euros", "Five euros"), p("Dois euros e cinquenta", "Two euros fifty"), p("Dez euros o quilo", "Ten euros a kilo"), p("São vinte euros", "That's twenty euros")],
      },
    ],
    sounds: [
      { word: "Maçãs", tip: "ç sounds like s, ã is a nasal “an” said through the nose, and a final s sounds like “sh”: ma-SANSH." },
      { word: "Queijo", tip: "ei sounds like “ay”, j sounds like the s in “measure”, and the final o is a short “oo”: KAY-zhoo." },
      { word: "Custa", tip: "In Portugal an s before a consonant sounds like “sh”. The same happens in isto: KOOSH-ta, EESH-too." },
    ],
    regional: [
      { en: "Do you have tomatoes?", spain: "Tem tomate?", latam: "Você tem tomate?", note: "In Brazil você is normal. In Portugal, leave it out: just “Tem…?”" },
      { en: "That's all", spain: "Só isto", latam: "Só isso", note: "Both are understood everywhere." },
      { en: "A bag", spain: "Um saco", latam: "Uma sacola", note: "Many markets charge for bags, so people often bring their own." },
      {
        en: "How much is it?",
        spain: "Quanto custa? (KWAN-too KOOSH-ta)",
        latam: "Quanto custa? (KWAN-too KOOS-ta)",
        note: "Same words. In Portugal the s before t sounds like “sh”.",
      },
    ],
  },
  5: {
    intro: "Saying the day and the time, and making plans to meet a friend.",
    notes: [
      {
        title: "Que horas são? São três horas",
        text: "To ask the time, say “Que horas são?” (What time is it?). The answer uses são, because hours are plural: “São três horas”. One o'clock is singular, so it uses é: “É uma hora”. Noon is also one thing: “É meio-dia”. To say “at” a time, use às: “às sete” (at seven). Às is a + as joined together. For half past, add “e meia”: “às sete e meia”.",
        examples: [p("Que horas são?", "What time is it?"), p("São três horas", "It's three o'clock"), p("É uma hora", "It's one o'clock"), p("Às sete e meia", "At seven thirty")],
      },
      {
        title: "Ir + infinitive: vou trabalhar",
        text: "To talk about plans, use a form of ir (to go) and then a verb ending in -r. You already know “vou” from “Vou a pé”. “Vou trabalhar” means “I'm going to work”. “Vamos” means “we go” or “let's go”, so “Vamos tomar um café?” means “Shall we have a coffee?”. Let your voice rise at the end to make it a question.",
        examples: [p("Vou trabalhar", "I'm going to work"), p("Vamos tomar um café?", "Shall we have a coffee?"), p("Vamos encontrar-nos às sete", "Let's meet at seven")],
      },
      {
        title: "Vamos encontrar-nos",
        text: "Nós is the everyday “we” in Portugal, and its verbs end in -mos: vamos, encontramos. “Nos” means “each other” or “us”. In a plain sentence it goes after the verb with a hyphen, like “chamo-me”: “Vamos encontrar-nos”. After a question word like onde, it moves before the verb: “Onde nos encontramos?”.",
        examples: [p("Vamos encontrar-nos às sete", "Let's meet at seven"), p("Onde nos encontramos?", "Where shall we meet?"), p("Chamo-me Marta", "My name is Marta")],
      },
    ],
    sounds: [
      { word: "São", tip: "A nasal sound: say “ow” as in “cow” and let it hum through your nose, with no n at the end: SOW (nasal)." },
      { word: "Amanhã", tip: "nh is like the ny in “canyon”, and the last ã is nasal: ah-muh-NYAN." },
      { word: "Hoje", tip: "j sounds like the s in “measure”, and the last e is almost silent: OHZH." },
    ],
    regional: [
      {
        en: "Let's meet",
        spain: "Vamos encontrar-nos",
        latam: "Vamos nos encontrar",
        note: "In Portugal the pronoun goes after the verb with a hyphen; in Brazil it usually goes before.",
      },
      {
        en: "Are you free tomorrow?",
        spain: "Estás livre amanhã?",
        latam: "Você está livre amanhã?",
        note: "In Portugal, say tu to friends. Brazilians use você, which can sound rude in Portugal.",
      },
      {
        en: "We're going to have a coffee",
        spain: "Nós vamos tomar um café",
        latam: "A gente vai tomar um café",
        note: "Brazilians often say “a gente” for “we”; in Portugal nós is the everyday form.",
      },
      { en: "I'm working", spain: "Estou a trabalhar", latam: "Estou trabalhando", note: "Portugal uses estar a + the -r form; Brazil uses the -ndo form." },
    ],
  },
  6: {
    intro: "Checking in, choosing a room, asking about the hotel and reporting a problem.",
    notes: [
      {
        title: "Tenho, tem and preciso de",
        text: "Two verbs do most of the work at a hotel. “Tenho” means “I have”: “Tenho uma reserva”. “Tem” means “you have” when you speak politely to staff, so “Tem um quarto?” asks “Do you have a room?”. It also means “here you are” in “Aqui tem”. “Preciso de” means “I need”. Always keep the “de”: “Preciso de um quarto”, “Preciso de uma toalha”. You already know “Tem tomate?” from the market. It is the same pattern.",
        examples: [p("Tenho uma reserva", "I have a reservation"), p("Tem um quarto para duas pessoas?", "Do you have a room for two?"), p("Preciso de uma toalha", "I need a towel")],
      },
      {
        title: "Não goes before the verb",
        text: "To say “not”, put “não” just before the verb: “funciona” (it works) becomes “não funciona” (it doesn't work). “Há” means “there is” or “there are”, so “não há” means “there is no” or “there are no”. You don't need any extra words like “do” or “any”. To answer “no” to a question, you often hear “não” twice: “Não, não temos” (No, we don't).",
        examples: [p("O duche não funciona", "The shower doesn't work"), p("Não há toalhas", "There are no towels"), p("Não há água quente", "There's no hot water")],
      },
      {
        title: "Hotel words",
        text: "Learn each hotel word with its “o” or “a”, so you know if it is masculine or feminine. “Do” is “de” + “o”: “a chave do quarto” (the key of the room), “a palavra-passe do wi-fi” (the password of the wi-fi). “O meu” and “a minha” mean “my”, and in Portugal the “o” or “a” stays in front: “o meu nome”, “o meu passaporte”.",
        examples: [p("O quarto", "The room"), p("A chave do quarto, por favor", "The room key, please"), p("O pequeno-almoço está incluído?", "Is breakfast included?")],
      },
    ],
    sounds: [
      { word: "Tenho", tip: "nh sounds like the “ny” in “canyon”, and the final o is a short “oo”: TAY-nyoo." },
      { word: "Não", tip: "Say it through your nose, like “now” with a hum at the end: nown." },
      { word: "Chave", tip: "ch sounds like the English “sh”, and the final e almost disappears: SHAHV. Duche works the same way: DOOSH." },
    ],
    regional: [
      { en: "Breakfast", spain: "O pequeno-almoço", latam: "O café da manhã" },
      { en: "The shower", spain: "O duche", latam: "O chuveiro", note: "In Brazil “tomar banho” is also the everyday way to say “take a shower”." },
      { en: "The password", spain: "A palavra-passe", latam: "A senha", note: "“Senha” is also used in Portugal for a PIN or a ticket number." },
      {
        en: "Can you help me?",
        spain: "Pode ajudar-me?",
        latam: "Pode me ajudar?",
        note: "In Portugal the “me” goes after the verb with a hyphen. In Brazil it goes before the verb.",
      },
      { en: "The bathroom", spain: "A casa de banho", latam: "O banheiro" },
    ],
  },
  7: {
    intro: "Talking about your family, saying ages and introducing friends.",
    notes: [
      {
        title: "O meu, a minha: they match the noun",
        text: "The word for “my” matches the person or thing you talk about, not you. A masculine noun takes o meu: o meu pai (my father), o meu irmão (my brother). A feminine noun takes a minha: a minha mãe (my mother), a minha irmã (my sister). A man and a woman both say “a minha mãe”. In Portugal you keep the little word o or a in front: “a minha família”, not just “minha família”. To say “a friend of mine”, put meu or minha after the noun: “um amigo meu”, “uma amiga minha”.",
        examples: [p("O meu irmão", "My brother"), p("A minha irmã", "My sister"), p("Ela é uma amiga minha", "She's a friend of mine")],
      },
      {
        title: "Ter for age: tenho trinta anos",
        text: "In Portuguese you “have” years. You use ter (to have), never ser (to be): “Tenho trinta anos” is literally “I have thirty years”. Always say anos (years) at the end. To a friend: “Quantos anos tens?” (How old are you?). About someone else, use tem: “O meu pai tem sessenta anos”, “Ele tem vinte e cinco anos”. The same verb also says what family you have: “Tenho uma irmã”, “Tenho dois filhos”.",
        examples: [p("Tenho trinta anos", "I'm thirty years old"), p("Quantos anos tens?", "How old are you?"), p("A minha irmã tem dez anos", "My sister is ten")],
      },
      {
        title: "Este é, esta é: introducing people",
        text: "To introduce someone, say “Este é…” for a man or boy and “Esta é…” for a woman or girl. Then add the person: “Este é o meu marido”, “Esta é a minha amiga Júlia”. The other person usually answers “Muito prazer” (Very nice to meet you), and you can reply “O prazer é meu” (The pleasure is mine).",
        examples: [p("Este é o meu marido", "This is my husband"), p("Esta é a minha amiga Júlia", "This is my friend Júlia"), p("O prazer é meu", "The pleasure is mine")],
      },
    ],
    sounds: [
      { word: "Minha", tip: "nh is like the “ny” in “canyon”: MEE-nya." },
      { word: "Filhos", tip: "lh is like the “lli” in “million”, and the final s sounds like “sh”: FEE-lyoosh." },
      { word: "Mãe, irmão", tip: "The ã is said through your nose. “Mãe” is close to “my” through the nose; “irmão” is eer-MOW, with a nasal “ow”." },
    ],
    regional: [
      { en: "My mother", spain: "A minha mãe", latam: "Minha mãe", note: "In Portugal the article stays before “my”; in Brazil it is often dropped." },
      {
        en: "How old are you?",
        spain: "Quantos anos tens?",
        latam: "Quantos anos você tem?",
        note: "In Portugal, use tu with friends. Você is everyday in Brazil but avoided in Portugal.",
      },
      { en: "This is my friend", spain: "Esta é a minha amiga", latam: "Essa é minha amiga", note: "Brazilians often say esse / essa in everyday speech." },
      { en: "My wife", spain: "A minha mulher", latam: "Minha esposa (or minha mulher)", note: "Esposa is also understood in Portugal, but mulher is more common." },
    ],
  },
  8: {
    intro: "Saying what you do, where you work or study, and sharing your contact details.",
    notes: [
      {
        title: "No “um” or “uma” with jobs",
        text: "In English you say “I'm a teacher”. In Portuguese you leave out the “a”: “Sou professora”, not “Sou uma professora”. The same goes for he and she: “Ele é engenheiro”. Many jobs have two forms. Use the -o form for a man and the -a form for a woman: professor and professora, médico and médica, enfermeiro and enfermeira. Some words, like estudante, are the same for both.",
        examples: [p("Sou professora", "I'm a teacher (woman)"), p("Sou professor", "I'm a teacher (man)"), p("Ele é engenheiro", "He's an engineer"), p("Ela é médica", "She's a doctor"), p("Sou estudante", "I'm a student")],
      },
      {
        title: "Verbs ending in -ar",
        text: "Many everyday verbs end in -ar: trabalhar (to work), estudar (to study), começar (to start), almoçar (to have lunch). Take off -ar and add a new ending. For I, add -o: trabalho. For tu (a friend), add -as: trabalhas. For he, she, o senhor and a senhora, add -a: trabalha. Learn this once and it works for all of these verbs.",
        examples: [p("Trabalho num escritório", "I work in an office"), p("Onde trabalhas?", "Where do you work?"), p("Ela trabalha num hospital", "She works in a hospital"), p("Estudo português", "I study Portuguese"), p("Começo às oito", "I start at eight")],
      },
      {
        title: "Num, numa, no, na",
        text: "“Em” means “in” or “at”. It joins with the next little word, and you always write it joined. Em + um = num, em + uma = numa: “in a”. Em + o = no, em + a = na: “in the”. Choose by the noun: escritório and hospital go with um and o, so you say num or no. Escola and universidade go with uma and a, so you say numa or na.",
        examples: [p("Trabalho num escritório", "I work in an office"), p("Trabalho numa escola", "I work at a school"), p("Estudo na universidade", "I study at the university"), p("Vivo no Porto", "I live in Porto")],
      },
    ],
    sounds: [
      { word: "Trabalho", tip: "“lh” sounds like the “lli” in “million”, and the final o is a short “oo”: tra-BA-lyoo." },
      { word: "Começo", tip: "“ç” is always an s sound, never a k: koo-MEH-soo." },
      { word: "Num", tip: "Say it through your nose, short, with no clear m at the end: “noong”. Numa is NOO-ma, with the first part through the nose." },
    ],
    regional: [
      {
        en: "My phone number is…",
        spain: "O meu telemóvel é…",
        latam: "O meu celular é…",
        note: "In Portugal a mobile phone is o telemóvel. In Brazil it's o celular.",
      },
      {
        en: "What do you do? (to a friend)",
        spain: "O que fazes?",
        latam: "O que você faz?",
        note: "In Portugal, use tu with friends and peers. Você can sound rude there, so avoid it.",
      },
      { en: "I'm working", spain: "Estou a trabalhar", latam: "Estou trabalhando", note: "Portugal uses estar a + the -ar form. The -ando form is Brazilian." },
    ],
  },
  9: {
    intro: "Saying what people look like, what they are like and how they feel.",
    notes: [
      {
        title: "Ser or estar?",
        text: "Portuguese has two verbs for “to be”. Use ser for what someone is like: looks and character. These don’t change from day to day. Use estar for how someone is right now: tired, happy, sad. So “Ela é simpática” means she is a nice person, and “Ela está feliz” means she is happy today. To ask what someone is like, say “Como é ele?” To ask how someone is now, say “Como está ela?”",
        examples: [p("Ela é alta", "She's tall"), p("Ele é muito simpático", "He's very nice"), p("Ele está cansado", "He's tired"), p("Como está ela?", "How is she?")],
      },
      {
        title: "Alto, alta: words that match",
        text: "Describing words match the person. For a man or a boy, they end in -o: alto, cansado, engraçado. For a woman or a girl, they end in -a: alta, cansada, engraçada. So a man says “Estou cansado”, and a woman says “Estou cansada”, just like obrigado and obrigada. Words ending in -e or -z don’t change: inteligente, triste, feliz. With more than one thing, the describing word matches the thing and adds -s: olhos castanhos. Azul becomes azuis: olhos azuis.",
        examples: [p("Ele é engraçado", "He's funny"), p("Ela é engraçada", "She's funny"), p("A minha irmã é inteligente", "My sister is smart"), p("Ela tem olhos castanhos", "She has brown eyes")],
      },
      {
        title: "Estou com fome: hungry and thirsty",
        text: "In English you “are” hungry. In Portuguese you are “with” hunger: “Estou com fome” (I'm hungry), “Estou com sede” (I'm thirsty). You can also say “Tenho fome” (I have hunger), with ter, the verb from “Tenho uma irmã”. Both are correct and common in Portugal. Fome and sede are nouns, so they never change: a man and a woman both say “Estou com fome”.",
        examples: [p("Estou com fome", "I'm hungry"), p("Estou com sede", "I'm thirsty"), p("Tenho fome", "I'm hungry")],
      },
    ],
    sounds: [
      {
        word: "Olhos castanhos",
        tip: "“lh” sounds like the “lli” in “million”. “nh” sounds like the “ny” in “canyon”. A final s sounds like “sh”: OH-lyoosh kash-TAH-nyoosh.",
      },
      {
        word: "Cansado",
        tip: "A final o sounds like a short “oo”, and the first syllable is nasal, through the nose: kan-SAH-doo. The feminine ends in a soft “a”: kan-SAH-da.",
      },
      {
        word: "Estou com fome",
        tip: "The first e of “Estou” almost disappears: shtoh. In “com”, don’t close your lips. Let the sound go through your nose: shtoh kon FOM.",
      },
    ],
    regional: [
      {
        en: "What's your friend like?",
        spain: "Como é a tua amiga?",
        latam: "Como é sua amiga?",
        note: "In Brazil people say você and sua to friends, and often drop the article. In Portugal, use tu and keep the article: a tua amiga.",
      },
      { en: "How are you?", spain: "Como estás?", latam: "Como você está?", note: "Portugal uses tu with friends. Você can sound rude in Portugal, so avoid it." },
      { en: "Brown (a thing)", spain: "Castanho", latam: "Marrom", note: "For eyes and hair, both countries usually say castanho." },
      { en: "Cool!", spain: "Fixe!", latam: "Legal!" },
    ],
  },
  10: {
    intro: "Describing your home, saying where things are, and asking about a place to rent.",
    notes: [
      {
        title: "Há and fica",
        text: "Há means “there is” and “there are”. It never changes, for one thing or many: “Há uma casa de banho”, “Há dois quartos”. Use it to say what a place has. Fica tells you where something is, like in “Onde fica a estação?” from Unit 3. Use it for things that stay in one place, like rooms and furniture: “O sofá fica na sala”. For small things that move, like a book or a cat, say está: “O livro está em cima da mesa”.",
        examples: [p("Há dois quartos", "There are two bedrooms"), p("Há uma casa de banho", "There is one bathroom"), p("O sofá fica na sala", "The sofa is in the living room"), p("O gato está debaixo da cama", "The cat is under the bed")],
      },
      {
        title: "Em cima de, ao lado de, debaixo de",
        text: "These place words all end in de, and de joins the next little word: de + a = da, de + o = do. So “em cima de a mesa” becomes “em cima da mesa”. In the same way, em joins too: em + a = na, em + o = no. Learn each phrase as a whole: “na sala”, “no quarto”, “ao lado da janela”.",
        examples: [p("Em cima da mesa", "On the table"), p("Ao lado da janela", "Next to the window"), p("Debaixo da cama", "Under the bed"), p("A cama fica no quarto", "The bed is in the bedroom")],
      },
      {
        title: "Renda, condomínio: renting in Portugal",
        text: "A renda is the rent you pay every month. O condomínio is a monthly fee for the shared parts of the building, like cleaning the stairs or the elevator. Sometimes it is in the rent, sometimes not, so it is good to ask. To ask what a place has, use tem, like “Tem tomate?” at the market: “Tem varanda?”",
        examples: [p("Quanto é a renda?", "How much is the rent?"), p("São setecentos euros por mês", "It's seven hundred euros a month"), p("O condomínio está incluído?", "Are the building fees included?"), p("Tem varanda?", "Does it have a balcony?")],
      },
    ],
    sounds: [
      { word: "Há", tip: "The h is always silent in Portuguese. Just say AH, short and open." },
      { word: "Cozinha", tip: "nh sounds like the “ny” in “canyon”. The o is a light “oo”: koo-ZEE-nya." },
      { word: "Debaixo", tip: "x here sounds like “sh”, and the first e is very short: d'BYE-shoo." },
    ],
    regional: [
      { en: "The bathroom", spain: "A casa de banho", latam: "O banheiro" },
      { en: "The rent", spain: "A renda", latam: "O aluguel", note: "In Brazil, “renda” means income, not rent." },
      {
        en: "There are two bedrooms",
        spain: "Há dois quartos",
        latam: "Tem dois quartos",
        note: "In everyday speech Brazilians use tem for “there is”. In Portugal, say há.",
      },
      {
        en: "A two-bedroom apartment",
        spain: "Um T2",
        latam: "Um apartamento de dois quartos",
        note: "In Portugal, ads use T and the number of bedrooms: T1, T2, T3.",
      },
    ],
  },
  11: {
    intro: "Talking about your day: what you do, when, in what order, and how often.",
    notes: [
      {
        title: "Levanto-me: the little word after the verb",
        text: "Some verbs about your routine come with a small extra word that means “myself”: me. “Levanto-me” is “I get (myself) up”, “Deito-me” is “I put myself to bed”, “Visto-me” is “I dress myself”. In a plain sentence, me goes after the verb, joined with a hyphen. After nunca, não or sempre, and in a question like “A que horas…?”, it moves in front of the verb, with no hyphen. To a friend, me becomes te: “A que horas te deitas?” “Acordo” (I wake up) has no extra word.",
        examples: [p("Levanto-me às sete", "I get up at seven"), p("Nunca me levanto cedo", "I never get up early"), p("A que horas te deitas?", "What time do you go to bed?")],
      },
      {
        title: "Sempre, às vezes, nunca, todos os dias",
        text: "These words say how often. Sempre (always), às vezes (sometimes) and nunca (never) usually go before the verb. Todos os dias (every day) often goes at the end. Nunca is enough on its own to say “not”: “Nunca me levanto cedo” needs no não. With levanto-me, people often put sempre after the verb: “Levanto-me sempre às sete”.",
        examples: [p("Às vezes vou ao ginásio", "Sometimes I go to the gym"), p("Tomo duche todos os dias", "I take a shower every day"), p("Levanto-me sempre às sete", "I always get up at seven")],
      },
      {
        title: "Primeiro, depois, mais tarde",
        text: "To tell your day in order, start with primeiro (first), then use depois (then, after that) and mais tarde (later). Put them at the start of the sentence. “Depois do trabalho” means “after work”: de + o join to make do. In “vou ao ginásio”, a + o join to make ao.",
        examples: [p("Primeiro tomo café", "First I have coffee"), p("Depois vou trabalhar", "Then I go to work"), p("Mais tarde vou ao ginásio", "Later I go to the gym")],
      },
    ],
    sounds: [
      { word: "Levanto-me", tip: "The first “e” is very weak, the final “o” sounds like “oo”, and “me” is a quick “muh” joined on: le-VAN-too-muh." },
      { word: "Às vezes", tip: "An “s” at the end of a word sounds like “sh”, and the last “e” almost disappears: ash VAY-zush." },
      { word: "Ginásio", tip: "“g” before “i” sounds like the “s” in “measure”: zhee-NAH-zee-oo." },
    ],
    regional: [
      {
        en: "I get up",
        spain: "Levanto-me",
        latam: "Me levanto",
        note: "In Brazil the little word usually goes before the verb. In Portugal it goes after, with a hyphen.",
      },
      { en: "I take a shower", spain: "Tomo duche", latam: "Tomo banho", note: "In Portugal “tomo banho” is also common, for a shower or a bath." },
      { en: "I have breakfast", spain: "Tomo o pequeno-almoço", latam: "Tomo café da manhã" },
      { en: "The gym", spain: "O ginásio", latam: "A academia" },
      { en: "I watch TV", spain: "Vejo televisão", latam: "Assisto televisão (or Vejo TV)" },
    ],
  },
  12: {
    intro: "Saying what you like, agreeing with a friend, and inviting someone out.",
    notes: [
      {
        title: "Gostar de: always add “de”",
        text: "To say you like something, use “gosto de” and then the thing. After “de” you can put a noun (música, café) or a verb in its basic form (cozinhar, ler, esperar). Do not forget the “de”: “gosto música” is wrong. To say you don't like something, put “não” first: “Não gosto de esperar”. To ask a friend, use the tu form, ending in -s: “Gostas de música?”",
        examples: [p("Gosto de música", "I like music"), p("Gosto de cozinhar", "I like cooking"), p("Não gosto de esperar", "I don't like waiting"), p("Gostas de música?", "Do you like music?")],
      },
      {
        title: "Eu também, eu também não",
        text: "To agree, match what your friend said. If they say something positive (“Gosto de música”), agree with “Eu também” (me too). If they say something negative (“Não gosto de esperar”), agree with “Eu também não” (me neither). To disagree, say the opposite: “Eu não” (not me) after a positive, and “Eu sim” (I do) after a negative.",
        examples: [p("Gosto de café. – Eu também.", "I like coffee. – Me too."), p("Não gosto de esperar. – Eu também não.", "I don't like waiting. – Me neither."), p("Gosto de cozinhar. – Eu não.", "I like cooking. – Not me."), p("Não gosto de futebol. – Eu sim.", "I don't like soccer. – I do.")],
      },
      {
        title: "Queres…? and Vamos…? to invite",
        text: "To invite a friend, ask “Queres…?” (Do you want…?) and add a verb: “Queres ir ao cinema?” Or use “Vamos…?” (Shall we…?): “Vamos jogar futebol?” On its own, “Vamos?” means “Shall we?” Notice the little words: ir a + o cinema becomes “ao cinema”, and ir a + a praia becomes “à praia”. To answer, say “Sim, quero”, “Boa ideia”, or “Não posso, desculpa”.",
        examples: [p("Queres ir ao cinema?", "Do you want to go to the movies?"), p("Vamos jogar futebol?", "Shall we play soccer?"), p("Sim, quero. Boa ideia!", "Yes, I want to. Good idea!"), p("Não posso, desculpa", "I can't, sorry")],
      },
    ],
    sounds: [
      { word: "Gosto", tip: "In Portugal, s before a consonant sounds like “sh”, and the final o is a soft “oo”: GOSH-too." },
      { word: "Também", tip: "The end goes through your nose, like “ayng” without fully saying the g: tum-BAYNG. “Não” is nasal too: nowng." },
      { word: "Queres", tip: "qu is a hard k, and the final s sounds like “sh”: KEH-resh." },
    ],
    regional: [
      {
        en: "I like music",
        spain: "Gosto de música (GOSH-too)",
        latam: "Gosto de música (GOS-too)",
        note: "Same words. In Portugal the s sounds like “sh”; in most of Brazil it is a plain s.",
      },
      {
        en: "Do you want to go to the movies?",
        spain: "Queres ir ao cinema?",
        latam: "Você quer ir ao cinema?",
        note: "In Portugal, use tu with friends; “você” is avoided and can sound rude.",
      },
      {
        en: "I'm watching a movie",
        spain: "Estou a ver um filme",
        latam: "Estou assistindo um filme",
        note: "Portugal uses estar a + verb; Brazil uses the -ndo form.",
      },
      { en: "Cool!", spain: "Fixe!", latam: "Legal!" },
    ],
  },
  13: {
    intro: "Talking about the weather, naming the months and seasons, and saying dates and birthdays.",
    notes: [
      {
        title: "Está calor, faz sol: estar and fazer for the weather",
        text: "For the weather, Portuguese usually uses está (it is), from estar: “Está calor” (It's hot), “Está frio” (It's cold), “Está vento” (It's windy). You can also use faz (it makes), from fazer: “Faz sol” means the same as “Está sol”. For weather happening right now, say está a + the verb: “Está a chover” (It's raining). For tomorrow, use vai + the verb: “Amanhã vai chover” (It's going to rain tomorrow). To ask, say “Como está o tempo?” (What's the weather like?).",
        examples: [p("Está calor", "It's hot"), p("Faz sol", "It's sunny"), p("Está a chover", "It's raining"), p("Amanhã vai chover", "It's going to rain tomorrow")],
      },
      {
        title: "Months and seasons have no capital letter",
        text: "In Portuguese, the months and seasons start with a small letter: janeiro, março, junho, agosto, o verão, o inverno. To say “in” a month, use em: “em agosto”. Seasons take their article, so em + o becomes no: “no inverno” (in winter), “no verão” (in summer).",
        examples: [p("Em agosto está calor", "In August it's hot"), p("No inverno está frio", "In winter it's cold"), p("A primavera", "Spring")],
      },
      {
        title: "Dates: dia três de junho",
        text: "Say the date as dia + number + de + month: “dia três de junho” (June third). The number comes first, and you use the normal number: dia dois, dia dez. The first of the month is also just a number: “dia um de maio”. For a birthday, give the month with em (“O meu aniversário é em março”) or the full date with dia (“O meu aniversário é dia três de junho”). Say “Parabéns!” on someone's birthday, and for any good news.",
        examples: [p("Que dia é hoje?", "What's the date today?"), p("Hoje é dia três de junho", "Today is June third"), p("Hoje é dia um de maio", "Today is May first"), p("O meu aniversário é em março", "My birthday is in March")],
      },
    ],
    sounds: [
      { word: "Está", tip: "The first e almost disappears, and s before t sounds like sh: SHTAH. Stress the end." },
      { word: "Julho", tip: "j sounds like the s in “measure”, and lh sounds like the lli in “million”. The final o is a soft “oo”: ZHOO-lyoo." },
      { word: "Amanhã", tip: "nh sounds like the ny in “canyon”, and ã is an “ah” said through the nose: ah-mah-NYAH." },
    ],
    regional: [
      { en: "It's raining", spain: "Está a chover", latam: "Está chovendo", note: "Portugal says está a + the verb; Brazil uses the -ndo form." },
      {
        en: "May first",
        spain: "Dia um de maio",
        latam: "Dia primeiro de maio",
        note: "In Brazil the first of the month is “primeiro” (first); in Portugal it is just “um”.",
      },
      { en: "It's hot", spain: "Está calor", latam: "Está quente / Está calor", note: "In everyday speech Brazilians often shorten está to “tá”." },
      { en: "It's sunny", spain: "Está sol / Faz sol", latam: "Está sol / Está fazendo sol" },
    ],
  },
  14: {
    intro: "Asking for a color and size, trying clothes on, and choosing between them.",
    notes: [
      {
        title: "Este, esse, aquele: pointing at things",
        text: "Use este for something near you (this), esse for something near the person you are talking to (that), and aquele for something far from both of you (that one over there). They match the noun: este casaco, esta t-shirt, esses sapatos, aquelas calças. Without the noun they mean “this one” or “that one”: “Vou levar esta”. After gostar de they join with de: de + esta = desta, de + esse = desse, de + aquela = daquela. For a thing you can't name, use isto (this) or isso (that): “Quanto custa isto?”",
        examples: [p("Queria este casaco", "I would like this jacket"), p("Quanto custa esta t-shirt?", "How much is this T-shirt?"), p("Gosto desta", "I like this one"), p("Vou levar esta", "I'll take this one")],
      },
      {
        title: "Mais … do que: comparing",
        text: "To compare two things, put mais (more) before the describing word and do que (than) after it: mais barato do que (cheaper than). The describing word matches the thing: “Esta é mais barata” (a t-shirt), “Este é mais bonito” (a jacket). Grande has its own form: maior (bigger), not “mais grande”. In Portugal, smaller is mais pequeno.",
        examples: [p("Esta é mais barata do que aquela", "This one is cheaper than that one"), p("Este é mais bonito do que esse", "This one is nicer than that one"), p("Tem um tamanho maior?", "Do you have a bigger size?")],
      },
      {
        title: "Tamanho, cor and “Tem em…?”: asking in a shop",
        text: "“Tem em…?” plus a color asks if they have it in that color: “Tem em azul?”, “Tem em preto?”. Shop staff speak to you politely in the o senhor / a senhora form, so they say “Qual é o seu tamanho?” (What's your size?). Answer with o before the size: “O meu tamanho é o 38” or “O meu tamanho é o M”. To say how it fits, use “Fica-me bem” and, after não, “Não me fica bem”.",
        examples: [p("Tem em azul?", "Do you have it in blue?"), p("Qual é o seu tamanho?", "What's your size?"), p("O meu tamanho é o 38", "My size is 38"), p("Não me fica bem", "It doesn't fit me well")],
      },
    ],
    sounds: [
      { word: "Tamanho", tip: "nh sounds like the ny in “canyon”, and the last o is a soft “oo”: ta-MA-nyoo." },
      { word: "Este", tip: "An s before a consonant sounds like sh, and the last e almost disappears: ESH-tuh. Same in “custa”: KOOSH-tuh." },
      { word: "Calças", tip: "ç sounds like s, and the s at the end sounds like sh: KAL-sush." },
    ],
    regional: [
      { en: "A T-shirt", spain: "Uma t-shirt", latam: "Uma camiseta" },
      { en: "A jacket", spain: "Um casaco", latam: "Uma jaqueta (casaco is a heavier coat)" },
      { en: "The fitting room", spain: "Os provadores", latam: "O provador" },
      {
        en: "A smaller size",
        spain: "Um tamanho mais pequeno",
        latam: "Um tamanho menor",
        note: "Menor is also correct in Portugal, but mais pequeno is more common.",
      },
      { en: "It fits me well", spain: "Fica-me bem", latam: "Fica bem em mim", note: "In Portugal the pronoun goes after the verb with a hyphen." },
      {
        en: "This one / that one",
        spain: "Esta (near me), essa (near you)",
        latam: "Essa (often for both)",
        note: "In Brazil people often say esse/essa for “this” too; in Portugal keep este and esse apart.",
      },
    ],
  },
  15: {
    intro: "Booking a table, ordering a meal, asking for things and paying in a restaurant in Portugal.",
    notes: [
      {
        title: "Queria and Pode trazer-me…?: polite ordering",
        text: "“Queria” means “I would like”. It sounds softer and more polite than “Quero” (I want), so it is the best way to order. To ask for something, say “Pode trazer-me…?” (Can you bring me…?). “Pode” is the he/she form, the one you use with o senhor or a senhora, so it is polite with waiters. The little word “me” goes after the verb, joined with a hyphen: trazer-me. After “não” or a question word it moves before the verb, but in these requests it stays after.",
        examples: [p("Queria o frango com arroz", "I would like the chicken with rice"), p("Pode trazer-me mais pão?", "Can you bring me more bread?"), p("Pode trazer-me um guardanapo?", "Can you bring me a napkin?")],
      },
      {
        title: "Pode + a second verb",
        text: "After “pode” (can you) and “queria” (I would like), the second verb stays in its basic form, ending in -r: trazer (to bring), reservar (to book). You can also leave out “me”: “Pode trazer a conta?” is just as polite. Let your voice rise at the end to make it a question.",
        examples: [p("Pode trazer a conta?", "Can you bring the check?"), p("Pode trazer a ementa?", "Can you bring the menu?"), p("Queria reservar uma mesa", "I would like to book a table")],
      },
      {
        title: "A ementa, a conta: restaurant words",
        text: "In Portugal the menu is “a ementa” and the check (bill) is “a conta”. Both are feminine, so they take “a”. Learn each word with its article: o prato do dia (the dish of the day), a sopa do dia (the soup of the day), o peixe (the fish). To say the food tastes good, use “está”: “Está delicioso” (It's delicious). For a feminine dish, the word ends in -a: “A sopa está deliciosa”.",
        examples: [p("A ementa, por favor", "The menu, please"), p("A conta, por favor", "The check, please"), p("Qual é o prato do dia?", "What is the dish of the day?")],
      },
    ],
    sounds: [
      { word: "Queria", tip: "The first e is very weak, so the word often sounds like two beats: kree-uh." },
      { word: "Pão", tip: "One nasal sound: say “pow” and let the air go through your nose. Don't add an n at the end." },
      { word: "Trazer-me", tip: "The final e of “me” almost disappears: truh-ZER-m. Say it as one word." },
    ],
    regional: [
      { en: "The menu", spain: "A ementa", latam: "O cardápio", note: "In Portugal you may also hear “a carta”; “cardápio” sounds Brazilian." },
      {
        en: "Can you bring me the check?",
        spain: "Pode trazer-me a conta?",
        latam: "Pode me trazer a conta?",
        note: "Portugal puts “me” after the verb with a hyphen; Brazil puts it before.",
      },
      { en: "The waiter", spain: "O empregado de mesa", latam: "O garçom", note: "In Portugal people often just call “Se faz favor!” to get the waiter's attention." },
      { en: "I would like…", spain: "Queria…", latam: "Eu queria… / Gostaria…", note: "“Queria” works in both countries." },
    ],
  },
  16: {
    intro: "Saying what hurts, how you feel, and getting help at the doctor's and the pharmacy.",
    notes: [
      {
        title: "Dói-me: where it hurts",
        text: "“Dói-me” means “it hurts me”. The part that hurts comes after it, with its article: “Dói-me a cabeça” (my head hurts), “Dói-me o braço” (my arm hurts). You don't need “a minha” here, because “me” already tells us whose head it is. In a plain sentence, “me” goes after the verb with a hyphen. After “não”, it moves before the verb: “Não me dói” (it doesn't hurt). You saw the same thing with “Não me sinto bem”.",
        examples: [p("Dói-me aqui", "It hurts here"), p("Dói-me a barriga", "My stomach hurts"), p("Não me dói", "It doesn't hurt")],
      },
      {
        title: "Estou com…: how you feel right now",
        text: "Use “estou com” for something you have right now. You already know “Estou com fome” (I'm hungry). It works the same for illness: “Estou com febre” (I have a fever), “Estou com tosse” (I have a cough). For pain, say “Estou com dores de” and the body part, with no article after “de”: “Estou com dores de cabeça”, “Estou com dores de garganta”. “Dores” means pains. It is plural, and Portuguese people often use the plural form.",
        examples: [p("Estou com febre", "I have a fever"), p("Estou com dores de garganta", "I have a sore throat"), p("Estou com dores de cabeça", "I have a headache")],
      },
      {
        title: "At the pharmacy",
        text: "Learn the key words with their articles: o medicamento (the medicine), a receita (the prescription), um comprimido (a pill). Careful: “a receita” also means a recipe for cooking. In Portugal, pharmacists give good advice for small problems, so a pharmacy is often your first stop. Ask “Tem algo para…?” (Do you have something for…?). Some medicines need a prescription, so ask “Preciso de receita?”",
        examples: [p("Tem algo para dores de cabeça?", "Do you have something for a headache?"), p("Preciso de receita?", "Do I need a prescription?"), p("Um comprimido três vezes por dia", "One pill three times a day")],
      },
    ],
    sounds: [
      { word: "Dói-me", tip: "“Dói” rhymes with “boy”. The “me” is very short, almost just an m, and it joins the next word: DOY-m' a ka-BAY-sa." },
      { word: "Quantas vezes", tip: "An s at the end of a word sounds like “sh”, and the middle e in “vezes” is like “ay”: KWAN-tush VAY-zush." },
      { word: "Constipado", tip: "An s before a consonant also sounds like “sh”. The final o is a short “oo”: kon-shtee-PAH-doo." },
    ],
    regional: [
      { en: "I have a cold", spain: "Estou constipado", latam: "Estou resfriado", note: "Be careful: in Brazil “constipado” usually means constipated!" },
      {
        en: "I have a headache",
        spain: "Dói-me a cabeça / Estou com dores de cabeça",
        latam: "Estou com dor de cabeça / Minha cabeça está doendo",
        note: "Brazil puts “me” before the verb (“Me dói aqui”) and often uses the singular “dor”.",
      },
      {
        en: "The medicine",
        spain: "O medicamento",
        latam: "O remédio",
        note: "Both words are understood in both countries, but “medicamento” is the everyday word in Portugal.",
      },
      { en: "I feel better", spain: "Sinto-me melhor", latam: "Me sinto melhor", note: "Same words; only the place of “me” changes." },
    ],
  },
  17: {
    intro: "Saying what you did today, what you have already done or never done, and sharing your news.",
    notes: [
      {
        title: "Comi, fui, fiz: one past for “I did” and “I have done”",
        text: "To talk about something finished, Portuguese uses one simple past, the pretérito perfeito. English says “I ate” or “I have eaten”, but Portuguese just says “comi”. For most -ar verbs, the “I” form ends in -ei: acordar → acordei, tomar → tomei. For -er verbs, it ends in -i: comer → comi. Some common verbs are irregular: ir → fui (I went, I have been), fazer → fiz (I did, I made). When you ask a friend (tu), the verb ends in -ste: almoçaste?, comeste?, foste?, fizeste? Watch the spelling: almoçar → almocei and chegar → cheguei. The letters change, but the sound stays the same.",
        examples: [p("Tomei café", "I had coffee"), p("Nunca comi sushi", "I've never eaten sushi"), p("O que fizeste hoje?", "What did you do today?")],
      },
      {
        title: "Já, ainda não, nunca",
        text: "Put these little words before the verb. Já means “already”: “Já almocei” (I've already had lunch). Ainda não means “not yet”: “Ainda não almocei” (I haven't had lunch yet). Nunca means “never”: “Nunca fui ao Porto” (I've never been to Porto). For a short answer, you don't need the verb. Say “Sim, já” (Yes, I have) or “Ainda não” (Not yet).",
        examples: [p("Já fiz isso", "I've already done that"), p("Ainda não", "Not yet"), p("Nunca fui ao Porto", "I've never been to Porto")],
      },
      {
        title: "Já foste...? Have you ever...?",
        text: "To ask about an experience, start with já and use the past: “Já foste ao Porto?” (Have you ever been to Porto?), “Já comeste sushi?” (Have you ever eaten sushi?). Answer with “Já fui” (I have been), “Nunca fui” (I've never been) or “Ainda não” (Not yet). Remember the contraction: a + o = ao, so it's “ao Porto”. Lisboa has no article, so it's “a Lisboa”.",
        examples: [p("Já foste ao Porto?", "Have you ever been to Porto?"), p("Já fui a Lisboa", "I've been to Lisbon"), p("Já viajei de avião", "I've traveled by plane")],
      },
    ],
    sounds: [
      { word: "Hoje", tip: "The j is like the s in “measure”, and the last e is almost silent: OH-zh." },
      { word: "Foste", tip: "An s before a t sounds like “sh”, and the final e almost disappears: FOSH-t." },
      { word: "Almocei", tip: "The c before e is a soft s, and -ei at the end sounds like “ay”: al-moo-SAY." },
    ],
    regional: [
      {
        en: "Have you had lunch yet?",
        spain: "Já almoçaste?",
        latam: "Você já almoçou?",
        note: "In Portugal, say tu to a friend (almoçaste). Brazilians use você with the he/she form (almoçou).",
      },
      {
        en: "I got a new job",
        spain: "Arranjei um emprego novo",
        latam: "Consegui um emprego novo",
        note: "Arranjar (to get, to find) is very common in Portugal. Brazilians usually say conseguir.",
      },
      {
        en: "I moved house",
        spain: "Mudei de casa",
        latam: "Eu me mudei / Mudei de casa",
        note: "Brazilians often put the little word me before the verb. “Mudei de casa” is understood everywhere.",
      },
    ],
  },
  18: {
    intro: "Talking about your plans, saying when, and saying what you would like to do.",
    notes: [
      {
        title: "Vou + an action: plans",
        text: "To talk about plans, use a form of ir (to go) and then the action word exactly as you find it in the dictionary: vou viajar (I'm going to travel). The ir form changes with the person, but the action word never does: eu vou, tu vais, ele / ela vai, nós vamos. You already know “Vou trabalhar” and “Vamos tomar um café?”, which work the same way. To say how you travel, use de: “Vou de avião”, “Vou de comboio”. On foot is different: “Vou a pé”.",
        examples: [p("Vou viajar", "I'm going to travel"), p("Vamos ficar em casa", "We're going to stay at home"), p("O que vais fazer amanhã?", "What are you going to do tomorrow?")],
      },
      {
        title: "Gostava de, queria, quero: wishes",
        text: "To say what you would like to do, use “Gostava de” and then the action: “Gostava de ir à praia”. Don't forget the de: you also say it in “Gosto de música”. “Queria” means the same and needs no de: “Queria viver perto da praia”. “Quero” (I want) is stronger and more direct. To ask a friend, say “O que gostavas de fazer?” (What would you like to do?). Notice à in “à praia”: it is a + a joined together.",
        examples: [p("Gostava de aprender a dançar", "I'd like to learn to dance"), p("Queria viver perto da praia", "I'd like to live near the beach"), p("Quero viajar mais", "I want to travel more")],
      },
      {
        title: "Na próxima semana, no próximo mês: when",
        text: "Próximo means “next”, and it matches the word after it. Semana is feminine, so you say “na próxima semana”. Mês and ano are masculine, so you say “no próximo mês”, “no próximo ano”. With months, just use em: “em julho”. With este (this), you need nothing before it: “este fim de semana”. You can put the time at the start or at the end: “Em julho vou viajar” or “Vou viajar em julho”.",
        examples: [p("Na próxima semana vou viajar", "Next week I'm going to travel"), p("No próximo mês", "Next month"), p("Vou viajar em julho", "I'm going to travel in July")],
      },
    ],
    sounds: [
      { word: "Gostava", tip: "In Portugal an s before a t sounds like “sh”, and the first o is like “oo”: goosh-TAH-va." },
      { word: "Próxima", tip: "Here the x sounds like “s”, and the stress is on the first part: PRAW-see-ma." },
      { word: "Avião", tip: "The ending ão goes through your nose, like starting “owng” but stopping before the g: uh-vee-OWN." },
    ],
    regional: [
      {
        en: "I'd like to travel",
        spain: "Gostava de viajar",
        latam: "Gostaria de viajar",
        note: "In Portugal “gostava” is the everyday form; “gostaria” is also correct but sounds more formal.",
      },
      {
        en: "What are you going to do?",
        spain: "O que vais fazer?",
        latam: "O que você vai fazer?",
        note: "In Portugal, say tu to friends (vais). Avoid você: it can sound rude.",
      },
      { en: "I'm going by train", spain: "Vou de comboio", latam: "Vou de trem" },
      {
        en: "Next week",
        spain: "Na próxima semana",
        latam: "Na próxima semana / Semana que vem",
        note: "Brazilians often say “semana que vem”; in Portugal “na próxima semana” is the most common.",
      },
    ],
  },
  19: {
    intro: "Saying what you did last weekend, where you went, when, and how it was.",
    notes: [
      {
        title: "Fui, fiz: the past of ir and fazer",
        text: "To talk about a finished action, Portuguese uses the pretérito perfeito. Ir (to go) is irregular: fui (I went), foste (you went), foi (he or she went), fomos (we went). Fazer (to do, to make) is irregular too: fiz (I did), fizeste (you did). Many other verbs are regular. For -ar verbs, drop -ar and add -ei for “I”: descansar → descansei, cozinhar → cozinhei. Ficar becomes fiquei: the c changes to qu to keep the hard k sound. For “we”, add -ámos: ficámos, descansámos. Ver (to see) gives vi, and ouvir (to hear) gives ouvi.",
        examples: [p("Fui à praia", "I went to the beach"), p("Fomos a um restaurante", "We went to a restaurant"), p("O que fizeste ontem?", "What did you do yesterday?"), p("Ontem fiquei em casa", "Yesterday I stayed home")],
      },
      {
        title: "Ontem, no sábado, no domingo: when it happened",
        text: "Ontem means yesterday. For a day of the week, use no or na. These are short forms: em + o = no, em + a = na. Sábado and domingo are masculine, so you say no sábado and no domingo. The weekdays ending in -feira are feminine, so you say na sexta-feira. To add the part of the day, say de manhã (in the morning), à tarde (in the afternoon) or à noite (at night). You can put the time words at the start or at the end of the sentence.",
        examples: [p("No sábado fui à praia", "On Saturday I went to the beach"), p("Na sexta-feira à noite", "On Friday night"), p("No domingo de manhã", "On Sunday morning"), p("Ontem à noite", "Last night")],
      },
      {
        title: "Foi + adjective: how it was",
        text: "Foi is also the past of ser (to be), so it means “it was” as well as “he went” or “she went”. The rest of the sentence shows which one you mean. To say how something was, use foi + a describing word: foi ótimo, foi divertido. To ask, say “Como foi?” For “it wasn’t”, put não before foi.",
        examples: [p("Como foi?", "How was it?"), p("Foi ótimo", "It was great"), p("Foi divertido", "It was fun"), p("Não foi muito bom", "It wasn't very good")],
      },
    ],
    sounds: [
      { word: "Fui", tip: "One quick syllable, like “fwee”: FWEE. Fomos is FOH-moosh, with a soft “sh” at the end." },
      { word: "Ontem", tip: "Start with a nasal “oh” and end softly through the nose. Don’t say a clear m: OHN-taym." },
      { word: "Sexta-feira", tip: "In Portugal, s before a t sounds like “sh”: SAYSH-ta FAY-ra. The r is a quick tap, like the tt in American “better”." },
    ],
    regional: [
      {
        en: "What did you do yesterday?",
        spain: "O que fizeste ontem?",
        latam: "O que você fez ontem?",
        note: "In Portugal, friends use tu with the -ste ending (fizeste, foste). Brazil uses você.",
      },
      { en: "I watched a movie", spain: "Vi um filme", latam: "Assisti (a) um filme", note: "Vi um filme is understood in Brazil too." },
      { en: "It was boring", spain: "Foi aborrecido", latam: "Foi chato", note: "In Portugal, chato is also used, but it often means annoying." },
      { en: "It was cool", spain: "Foi fixe", latam: "Foi legal" },
    ],
  },
  20: {
    intro: "Telling the story of a trip, step by step, and saying what went wrong.",
    notes: [
      {
        title: "Primeiro, depois, no fim",
        text: "To tell a story in order, start with primeiro (first), go on with depois (then, after that), and finish with no fim (in the end). You already used primeiro and depois for your day. Now they help you tell a trip. Put them at the start of the sentence. You can use depois more than once.",
        examples: [p("Primeiro fomos a Roma", "First we went to Rome"), p("Depois visitámos Florença", "Then we visited Florence"), p("No fim, voltámos para casa", "In the end, we went back home")],
      },
      {
        title: "The past: viajei, visitámos, comeu",
        text: "For a finished action in the past, change the verb ending. -ar verbs: viajei (I), viajaste (you), viajou (he/she), viajámos (we). -er verbs: comi, comeste, comeu, comemos. -ir verbs: parti, partiste, partiu, partimos. The nós form of -ar verbs has an accent in the past: visitámos (we visited). Without the accent, visitamos means “we visit” now. Ir (to go) is irregular: fui (I went), foi (he/she went), fomos (we went). Foi also means “it was”: Foi ótimo.",
        examples: [p("Viajei para Itália", "I traveled to Italy"), p("Visitámos museus", "We visited museums"), p("Ela comeu muito", "She ate a lot")],
      },
      {
        title: "Things that went wrong: perdi, atrasou-se, choveu",
        text: "Perdi comes from perder. It means “I lost” (perdi a mala) and also “I missed” (perdi o comboio). Atrasou-se means “it was delayed”. The little word se goes after the verb with a hyphen. After não it moves before the verb: O voo não se atrasou. Choveu means “it rained”. Like “está a chover”, it has no subject. In Portuguese you do not say “it”.",
        examples: [p("Perdi a mala", "I lost my suitcase"), p("O voo atrasou-se", "The flight was delayed"), p("Choveu o tempo todo", "It rained the whole time")],
      },
    ],
    sounds: [
      { word: "Viajei", tip: "The j sounds like the “s” in “measure”, and “ei” sounds like “ay”: vya-ZHAY. The stress is on the last part." },
      {
        word: "Visitámos",
        tip: "In the past, the stressed a is open, like “ah”: vee-zee-TAH-moosh. In the present “visitamos” it is a short “uh”: vee-zee-TUH-moosh. The final s sounds like “sh”.",
      },
      { word: "Atrasou-se", tip: "One s between vowels sounds like “z”, “ou” sounds like “oh”, and the last e is almost silent: a-tra-ZOH-suh." },
    ],
    regional: [
      {
        en: "We visited",
        spain: "Visitámos",
        latam: "Visitamos",
        note: "In Brazil the past and the present are spelled and said the same. In Portugal the accent and the open “ah” sound show it is the past.",
      },
      {
        en: "The flight was delayed",
        spain: "O voo atrasou-se",
        latam: "O voo atrasou (or O voo se atrasou)",
        note: "In Portugal se goes after the verb with a hyphen. In Brazil it often goes before the verb, or is dropped.",
      },
      { en: "I missed the train", spain: "Perdi o comboio", latam: "Perdi o trem" },
      { en: "How cool!", spain: "Que fixe!", latam: "Que legal!", note: "Both are friendly and casual. Use them with friends." },
    ],
  },
  21: {
    intro: "Talking about your childhood, how things used to be, and how they are now.",
    notes: [
      {
        title: "Era, tinha, vivia: how things used to be",
        text: "To describe the past, how things were or what was usual, Portuguese uses the imperfeito. It is a different past from fui, foi, comi. Era (ser) and tinha (ter) are irregular: learn them as they are. “Foi divertido” is about one event: it was fun (that day). “Era divertido” is about a long time: it was fun (back then, in general). For eu (I) and ele/ela (he/she) the form is the same: era (was), tinha (had), vivia (lived). For tu, add -s: eras, tinhas, vivias. Many verbs ending in -er or -ir take -ia: viver → vivia, fazer → fazia.",
        examples: [p("Quando era pequena", "When I was little"), p("Tinha um cão", "I had a dog"), p("Onde vivias?", "Where did you live?"), p("Fazia calor", "It was hot")],
      },
      {
        title: "-ar verbs: brincava, jogava, brincávamos",
        text: "Verbs ending in -ar take -ava: brincar → brincava, jogar → jogava, visitar → visitava. For nós (we), the ending is -ávamos, and it always has an accent on the á: brincávamos, jogávamos, visitávamos. Two verbs mean “play”. Brincar is to play like a child, with toys or games outside. Jogar is to play a game or a sport, like futebol.",
        examples: [p("Brincava na rua", "I used to play in the street"), p("Jogava futebol com os meus primos", "I used to play soccer with my cousins"), p("Brincávamos no parque", "We used to play in the park")],
      },
      {
        title: "Nós in everyday speech",
        text: "In Portugal, people say nós (we) every day, with the nós ending on the verb. You don't need the word nós itself: the ending -ávamos already says “we”. Keep the article before family words, as always: a avó, os meus avós, os meus primos.",
        examples: [p("Todos os domingos visitávamos a avó", "Every Sunday we used to visit grandma"), p("Visitava os meus avós", "I used to visit my grandparents")],
      },
    ],
    sounds: [
      { word: "Visitávamos", tip: "Stress the á, and the s at the end sounds like “sh”: vee-zee-TA-va-moosh." },
      { word: "Tinha", tip: "nh sounds like the “ny” in “canyon”: TEEN-ya." },
      { word: "Cão", tip: "Say “cow” through your nose, with a very soft n at the end: KOWN." },
    ],
    regional: [
      {
        en: "We used to visit grandma",
        spain: "Visitávamos a avó",
        latam: "A gente visitava a vó",
        note: "In Brazil “a gente” (with the he/she verb form) often replaces nós, and “vó” is a casual word for grandma.",
      },
      {
        en: "When I was little",
        spain: "Quando era pequena",
        latam: "Quando eu era pequena (or criança)",
        note: "Brazilians usually say “eu”. In Portugal it is often left out.",
      },
      { en: "I used to play soccer", spain: "Jogava futebol", latam: "Jogava bola (or futebol)", note: "“Jogar à bola” is also common in Portugal." },
    ],
  },
  22: {
    intro: "Making phone calls, leaving messages, booking appointments, and using the post office and bank.",
    notes: [
      {
        title: "O senhor / a senhora: the polite “you”",
        text: "To older people, office staff and strangers, Portuguese speakers say o senhor (to a man) or a senhora (to a woman) instead of tu. The verb takes the he/she form, with no -s at the end: “O senhor tem…?”, not “tens”. You can often leave out o senhor or a senhora and just use the verb: “Quer deixar recado?” (Do you want to leave a message?). Before a woman’s first name, “dona” is a polite title: a dona Marta (Ms. Marta). Don’t say você to people’s faces. In Portugal it can sound cold or rude.",
        examples: [p("O senhor tem vaga na segunda-feira?", "Do you have a slot on Monday? (to a man)"), p("A senhora pode dar um recado?", "Can you give a message? (to a woman)"), p("Posso falar com a dona Marta?", "Can I speak to Ms. Marta?")],
      },
      {
        title: "On the phone: Estou?, Posso…? and Pode…?",
        text: "In Portugal you answer the phone with “Estou?” (literally “I'm here?”) or “Está lá?” (Is anyone there?). Then you say who is speaking with fala: “Fala a Marta Silva”. To ask for something, use “Posso…?” (Can I…?) for yourself and “Pode…?” (Can you…?) for the other person. Both are followed by a verb in its basic form: falar, repetir, dar. In “Diga-lhe para me ligar”, lhe means “to her” or “to him”. It comes after the verb with a hyphen. After para, me goes before the verb: “para me ligar” (to call me).",
        examples: [p("Estou? Fala a Marta Silva", "Hello, this is Marta Silva"), p("Pode repetir, por favor?", "Can you repeat that, please?"), p("Diga-lhe para me ligar", "Ask her to call me")],
      },
      {
        title: "Marcar uma consulta: booking an appointment",
        text: "Marcar means “to book” or “to set” a time. “Uma consulta” is an appointment with a doctor, dentist or other professional. With “Queria…” (I would like…) your request sounds polite: “Queria marcar uma consulta”. For days, say “na segunda-feira” (na = em + a). For times, say “às dez horas” (às = a + as). A free slot is “uma vaga”.",
        examples: [p("Queria marcar uma consulta", "I'd like to book an appointment"), p("Às dez horas está bem", "Ten o'clock is fine"), p("Então, até segunda-feira", "See you on Monday, then")],
      },
    ],
    sounds: [
      { word: "Estou", tip: "The first e is almost silent and the s sounds like “sh”. Stress the end: ish-TOH." },
      { word: "Diga-lhe", tip: "lh sounds like the “lli” in “million”, and the final e is a tiny “uh”: DEE-ga-lyuh." },
      { word: "Espanha", tip: "Start with “ish”. The nh sounds like the “ny” in “canyon”: ish-PA-nya." },
    ],
    regional: [
      { en: "Hello? (answering the phone)", spain: "Estou? / Está lá?", latam: "Alô?", note: "In Portugal, “Alô?” sounds Brazilian." },
      {
        en: "Polite “you”",
        spain: "O senhor / a senhora",
        latam: "Você (o senhor / a senhora for elders)",
        note: "In Brazil você is normal and friendly. In Portugal, use o senhor or a senhora, or just the verb.",
      },
      { en: "Ask her to call me", spain: "Diga-lhe para me ligar", latam: "Peça para ela me ligar" },
      { en: "An ATM", spain: "O multibanco", latam: "O caixa eletrônico", note: "Multibanco is the name of the Portuguese ATM network, and everyone uses it." },
      { en: "To withdraw money", spain: "Levantar dinheiro", latam: "Sacar dinheiro" },
    ],
  },
  23: {
    intro: "Telling a friend the way, asking someone politely to wait or slow down, giving advice, and following a simple recipe.",
    notes: [
      {
        title: "Commands for tu and for o senhor / a senhora",
        text: "To tell a friend what to do, take the tu form you already know and drop the final -s: vais (you go) becomes vai, viras becomes vira, bebes becomes bebe, atravessas becomes atravessa. To a stranger, a member of staff or an older person, use the polite command. For most -ar verbs, change the ending to -e: virar gives vire, esperar gives espere, falar gives fale, atravessar gives atravesse. You already know “Siga em frente” and “Vire à direita” from Unit 3: those are polite commands too. With a verb like sentar-se (to sit down), the little word se goes after the verb with a hyphen: “Sente-se, por favor”.",
        examples: [p("Vai em frente e vira à esquerda", "Go straight and turn left (to a friend)"), p("Vire à esquerda", "Turn left (polite)"), p("Espere um momento", "Wait a moment (polite)"), p("Sente-se, por favor", "Please sit down (polite)")],
      },
      {
        title: "Devias + a verb: you should",
        text: "To give a friend advice, say devias and then the verb in its basic form, the one that ends in -r: dormir, ir, descansar. Devias comes from dever (to have to), and it sounds softer than a command. You don't need to say tu: the -s at the end already means “you”. If you want to be more direct, just use the tu command: “Bebe mais água”, “Descansa um pouco”.",
        examples: [p("Devias dormir mais", "You should sleep more"), p("Devias ir ao médico", "You should go to the doctor"), p("Bebe mais água", "Drink more water")],
      },
      {
        title: "Cooking words: corta, mistura, põe",
        text: "Recipes and cooking with friends use the same tu commands: corta (cut), mistura (mix), põe (put, add). Põe comes from pôr (to put), and it is irregular, so just learn it as it is. To say how long, put the time right after it: “Põe no forno vinte minutos”. Remember that no means em + o: no forno (in the oven). Primeiro (first) and depois (then) put the steps in order.",
        examples: [p("Corta a cebola", "Cut the onion"), p("Mistura os ovos", "Mix the eggs"), p("Põe no forno vinte minutos", "Put it in the oven for twenty minutes"), p("Primeiro, corta o tomate. Depois, mistura tudo.", "First, cut the tomato. Then mix everything.")],
      },
    ],
    sounds: [
      { word: "Esquerda", tip: "The s before a consonant sounds like “sh”, and the first e almost disappears: shKAIR-da." },
      { word: "Devagar", tip: "The first e is almost silent, so the word starts with a quick d: d'va-GAR. The same happens in devias: d'VEE-ash." },
      { word: "Põe", tip: "A nasal sound, said partly through your nose, like “poyn” without closing the n. Don't say “po-ee” in two parts." },
    ],
    regional: [
      {
        en: "Turn left (to a friend)",
        spain: "Vira à esquerda",
        latam: "Vira à esquerda / Vire à esquerda",
        note: "In Brazil people use você, so you often hear the polite form vire, even between friends.",
      },
      { en: "Take the bus", spain: "Apanha o autocarro", latam: "Pega o ônibus", note: "In Brazil, apanhar can mean “to get hit”, so Brazilians say pegar." },
      {
        en: "You should sleep more",
        spain: "Devias dormir mais",
        latam: "Você devia dormir mais",
        note: "In Portugal you talk to a friend with tu and don't need to say the pronoun. In Brazil you'll hear você.",
      },
      {
        en: "Have some tea",
        spain: "Bebe um chá / Toma um chá",
        latam: "Toma um chá",
        note: "Both countries say toma for drinks; bebe is also very common in Portugal.",
      },
    ],
  },
  24: {
    intro: "Giving your opinion, agreeing and disagreeing, and comparing things.",
    notes: [
      {
        title: "Acho que + your opinion",
        text: "“Acho” means “I think” when you give an opinion. Put “que” after it, then say what you think: “Acho que é uma boa ideia”. For a quick answer, say “Acho que sim” (I think so) or “Acho que não” (I don't think so). To ask a friend, say “O que achas?” (What do you think?). The -s at the end is the tu form, for friends and family.",
        examples: [p("Acho que é uma boa ideia", "I think it's a good idea"), p("Acho que é muito caro", "I think it's very expensive"), p("O que achas?", "What do you think?")],
      },
      {
        title: "Melhor and pior: better and worse",
        text: "To compare, put “mais” before the describing word and “do que” (than) after it: “O metro é mais rápido do que o autocarro”. The word changes to match the noun: a cidade é mais calma, o metro é mais rápido. But “good” and “bad” have their own words: melhor (better) and pior (worse). Never say “mais bom”. “Big” works the same way: maior (bigger). Melhor, pior and maior are the same for masculine and feminine.",
        examples: [p("Este é melhor do que aquele", "This one is better than that one"), p("Este é pior", "This one is worse"), p("É mais calma do que Lisboa", "It's quieter than Lisbon")],
      },
      {
        title: "Concordo, não concordo",
        text: "“Concordo” means “I agree”. To say no, put “não” in front: “Não concordo”. Add “contigo” for “with you” when you talk to a friend. You can also agree with “Também acho” (I think so too) or “Tens razão” (You're right). If you don't know, say “Não tenho a certeza” (I'm not sure).",
        examples: [p("Concordo contigo", "I agree with you"), p("Também acho", "I think so too"), p("Não concordo", "I don't agree")],
      },
    ],
    sounds: [
      { word: "Acho", tip: "“ch” sounds like the English “sh”, and the last “o” is a soft “oo”: A-shoo." },
      { word: "Melhor", tip: "“lh” is like the “lli” in “million”, and the first “e” is very short: muh-LYOR." },
      { word: "Concordo", tip: "Let the “n” in “con” go through your nose, and end with a soft “oo”: kon-KOR-doo." },
    ],
    regional: [
      {
        en: "What do you think?",
        spain: "O que achas?",
        latam: "O que você acha?",
        note: "In Portugal, use the tu form with friends. In Brazil, você is normal in everyday speech.",
      },
      { en: "You're right", spain: "Tens razão", latam: "Você tem razão" },
      { en: "The bus", spain: "O autocarro", latam: "O ônibus" },
      { en: "The subway", spain: "O metro", latam: "O metrô", note: "Brazilians stress the last syllable: meh-TROH. In Portugal it's MEH-troo." },
      { en: "The train", spain: "O comboio", latam: "O trem" },
    ],
  },
  25: {
    intro: "Asking people to repeat, describing words you don't know, and saying what is happening right now.",
    notes: [
      {
        title: "Pode repetir? and Não percebi",
        text: "When someone speaks too fast, ask for help. “Pode repetir, por favor?” means “Can you repeat that, please?”. “Pode” is the polite form for staff, elders and strangers. With a friend, say “Podes repetir?”. “Não percebi” means “I didn't understand”. It talks about what was just said, so it uses the past. To ask someone to slow down, say “Fale mais devagar, por favor”, or “Fala mais devagar” to a friend.",
        examples: [p("Desculpe, não percebi. Pode repetir, por favor?", "Sorry, I didn't understand. Can you repeat that, please?"), p("Podes repetir?", "Can you repeat that? (to a friend)"), p("Fale mais devagar, por favor", "Speak more slowly, please")],
      },
      {
        title: "When you don't know the word",
        text: "Don't stop talking. Describe the thing instead. For an object, say “É uma coisa para” and an action: “É uma coisa para abrir garrafas”. For a person, say “É uma pessoa que” and what they do: “É uma pessoa que trabalha num restaurante”. You can also give its size or shape: “É pequeno e redondo”. Or point and ask “Como se diz isto em português?” or “Como se chama isto?”.",
        examples: [p("Não sei a palavra. É uma coisa para abrir garrafas", "I don't know the word. It's a thing for opening bottles"), p("É uma pessoa que trabalha num hospital", "It's a person who works in a hospital"), p("Como se diz isto em português?", "How do you say this in Portuguese?")],
      },
      {
        title: "Estar a + verb: what is happening now",
        text: "To say what is happening right now, use estar and then “a” and the full verb (the form ending in -ar, -er or -ir). You already know “Está a chover” (It's raining). Change estar to match the person: estou a, estás a, está a, estamos a, estão a. The plain verb tells what you do in general: “Leio muito” (I read a lot). “Estou a ler” means “I'm reading now”.",
        examples: [p("Ele está a correr", "He's running"), p("Elas estão a conversar", "They're talking"), p("O que estás a fazer?", "What are you doing?")],
      },
    ],
    sounds: [
      { word: "Percebi", tip: "The e sounds are very short, almost lost, and the stress is at the end: pur-suh-BEE." },
      { word: "Coisa", tip: "An s between two vowels sounds like z: KOY-za." },
      { word: "Correr", tip: "rr is a rough sound from the back of the throat, like a strong h, and the first o sounds like oo: koo-HAIR." },
    ],
    regional: [
      {
        en: "I didn't understand",
        spain: "Não percebi",
        latam: "Não entendi",
        note: "“Não entendi” is also understood in Portugal, but “Não percebi” is the everyday choice.",
      },
      {
        en: "He's running",
        spain: "Ele está a correr",
        latam: "Ele está correndo",
        note: "Portugal uses estar a + the full verb. Brazil uses a form ending in -ndo. Use “está a correr” in Portugal.",
      },
      { en: "Let me think", spain: "Deixe-me pensar", latam: "Deixa eu pensar", note: "In Portugal the little word “me” goes after the verb with a hyphen." },
      { en: "Sorry? / Pardon?", spain: "Desculpe?", latam: "Como? / Oi?", note: "In Brazil, “Oi?” is a casual way to ask someone to repeat." },
      {
        en: "Can you repeat? (to a friend)",
        spain: "Podes repetir?",
        latam: "Você pode repetir?",
        note: "Brazil says você to friends. In Portugal, use the tu form with friends: podes.",
      },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
