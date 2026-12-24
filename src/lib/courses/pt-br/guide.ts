import type { Guide, Phrase } from "@/lib/course/types";

/** The unit guides (grammar, sounds, Brazil and Portugal) and the "good to know" notes. Added unit by unit with the drafter. */

const p = (es: string, en: string): Phrase => ({ es, en });
export const guides: Record<number, Guide> = {
  1: {
    intro: "Greeting people, saying your name and where you are from, and asking how someone is.",
    notes: [
      {
        title: "Você or o senhor / a senhora",
        text: "Você is the everyday “you” in Brazil. Use it with friends, other travelers and people your age. To be polite with older people, or with staff like a hotel clerk, say o senhor (to a man) or a senhora (to a woman). The verb stays the same, so only the word for “you” changes.",
        examples: [p("Como você se chama?", "What are you called?"), p("Como o senhor se chama?", "What's your name? (polite, to a man)"), p("Como vai a senhora?", "How are you? (polite, to a woman)")],
      },
      {
        title: "Eu me chamo and Eu sou de",
        text: "“Eu me chamo Ana” means “My name is Ana”. Word for word, it is “I call myself Ana”. In Brazil, me goes before chamo. “Meu nome é Ana” means the same thing. To say where you are from, use “Eu sou de …”. You can drop eu, because the verb already shows it is you: “Me chamo Ana”, “Sou de Londres”.",
        examples: [p("Eu me chamo Ana", "My name is Ana"), p("Meu nome é Ana", "My name's Ana"), p("Sou de Londres", "I'm from London")],
      },
      {
        title: "Sou da Inglaterra: de + a = da",
        text: "Many country names have a little word for “the” in front of them: a Inglaterra, o Brasil. When de (from) meets a, the two join into da. When de meets o, they join into do. Most city names have no “the”, so you just say de.",
        examples: [p("Eu sou da Inglaterra", "I'm from England"), p("Eu sou do Brasil", "I'm from Brazil"), p("Eu sou de Londres", "I'm from London")],
      },
    ],
    sounds: [
      { word: "Bom dia", tip: "In Brazil, di sounds like “jee”, and bom ends softly through the nose, without a full m: bohn JEE-a." },
      { word: "Chamo", tip: "ch sounds like the English “sh”, and a final o sounds like “oo”: SHAH-moo." },
      { word: "Inglaterra", tip: "The double r is a breathy h sound, like in “hat”: een-gla-TEH-ha." },
    ],
    regional: [
      { en: "My name is Ana", spain: "Eu me chamo Ana", latam: "Chamo-me Ana", note: "In Brazil, me comes before the verb. In Portugal, it often comes after it." },
      { en: "Hi", spain: "Oi", latam: "Olá", note: "Olá is understood everywhere. Oi sounds very Brazilian." },
      { en: "Good morning", spain: "Bom dia (bohn JEE-a)", latam: "Bom dia (bohn DEE-a)", note: "Same words, different sound: in Brazil, di sounds like “jee”." },
      { en: "Bye", spain: "Tchau", latam: "Adeus / Tchau", note: "In Brazil, people say tchau to everyone, all day." },
    ],
  },
  2: {
    intro: "Ordering, asking the price and paying at a Brazilian café.",
    notes: [
      {
        title: "Um, uma: a or an",
        text: "Every noun in Portuguese is masculine or feminine. The word for “a” or “an” matches it: um for masculine words, uma for feminine words. Most words ending in -o are masculine, and most ending in -a are feminine. Some words give no clue, like o café, o chá and o sanduíche (all masculine). So learn each word with its um or uma. “The” matches too: o for masculine, a for feminine, as in “a conta” (the check).",
        examples: [p("Um café", "A coffee"), p("Uma água", "A water"), p("Um pedaço de bolo", "A piece of cake"), p("Uma salada", "A salad")],
      },
      {
        title: "Queria: the polite way to order",
        text: "Put queria before what you want: “Queria um sanduíche”. It means “I would like”, and it is the soft, polite way to order. “Quero” means “I want”. It is fine with friends, but at a counter queria sounds nicer. You can also just name the thing and add por favor: “Um café, por favor.”",
        examples: [p("Queria um suco de laranja", "I would like an orange juice"), p("Queria um pão de queijo", "I would like a cheese bread"), p("Um café, por favor", "A coffee, please")],
      },
      {
        title: "Reais and centavos: Brazil's money",
        text: "Brazil's money is the real. One is “um real”, and two or more are “reais”. Each real has 100 centavos. Prices are written with R$ and a comma, not a dot: R$ 12,50. People often say just the numbers: “doze e cinquenta”. For more than one real, say “São…”: “São doze reais.” To ask the price, say “Quanto custa?” for one thing or “Quanto é?” for the total.",
        examples: [p("Quanto é?", "How much is it (total)?"), p("São doze reais", "That's twelve reais"), p("Custa cinco reais", "It costs five reais")],
      },
    ],
    sounds: [
      { word: "Pão", tip: "ão is a nasal sound. Say “pown” as in “town”, and let the end hum through your nose without fully saying the n: POWN." },
      { word: "Reais", tip: "An r at the start of a word sounds like an English h in Brazil: hay-ICE. One real is hay-OW, because a final l sounds like w." },
      { word: "Pão de queijo", tip: "In Brazil “de” sounds like “jee”, and the j in “queijo” is like the s in “measure”: pown jee KAY-zhoo." },
    ],
    regional: [
      { en: "An orange juice", spain: "Um suco de laranja", latam: "Um sumo de laranja", note: "Suco is the Brazilian word. In Portugal juice is sumo." },
      {
        en: "A small black coffee",
        spain: "Um cafezinho",
        latam: "Um café (uma bica in Lisbon)",
        note: "In Brazil “um café” can be any coffee. A cafezinho is small, strong and often sweet.",
      },
      {
        en: "A sandwich",
        spain: "Um sanduíche",
        latam: "Uma sandes or uma sanduíche",
        note: "In Brazil sanduíche is masculine (um). In Portugal it is usually feminine (uma).",
      },
      { en: "Quick phone payment", spain: "Pix", latam: "MB Way", note: "Pix is Brazil's instant payment by phone. Almost every café takes it." },
    ],
  },
  3: {
    intro: "Asking where a place is, following simple directions, and saying how you travel.",
    notes: [
      {
        title: "Onde fica...? asks where a place is",
        text: "“Onde fica...?” means “Where is...?”. Use it for places, like a station or a museum. Put o or a before the place, just as you learned it: “Onde fica o museu?”, “Onde fica a estação?”. The answer often starts with fica too: “Fica perto” (It's near), “Fica à direita” (It's on the right). You may also hear “Onde é...?”. It means the same thing.",
        examples: [p("Onde fica o banheiro?", "Where is the restroom?"), p("Onde fica a farmácia?", "Where is the pharmacy?"), p("Fica perto", "It's near")],
      },
      {
        title: "À direita, à esquerda, em frente",
        text: "These are the three direction phrases. “À direita” is on the right, “à esquerda” is on the left, and “em frente” is straight ahead. The à with the little mark is a + a joined together, so always write the mark. Add vire (turn) or siga (go) in front: “Vire à esquerda” (Turn left), “Siga em frente” (Go straight ahead). Em frente never takes à.",
        examples: [p("Vire à direita", "Turn right"), p("Fica à esquerda", "It's on the left"), p("Siga em frente", "Go straight ahead")],
      },
      {
        title: "Com licença gets a stranger's attention",
        text: "Say “Com licença” (Excuse me) before you ask a stranger for help. It's polite and friendly. Brazilians also say it when they need to pass someone. When you get your answer, say thank you: “Muito obrigado” if you are a man, “Muito obrigada” if you are a woman.",
        examples: [p("Com licença, onde fica a estação?", "Excuse me, where is the station?"), p("Fica longe?", "Is it far?"), p("Muito obrigada", "Thank you very much (said by a woman)")],
      },
    ],
    sounds: [
      { word: "Direita", tip: "In Brazil, d before an i sound is like the j in “jeep”, and the r is a quick tap of the tongue: jee-RAY-ta." },
      { word: "Banheiro", tip: "nh sounds like the ny in “canyon”, and the final o sounds like “oo”: ba-NYAY-roo." },
      { word: "Estação", tip: "ç sounds like s, and ão is said through the nose, like “ow” with a hum: es-ta-SOWN." },
    ],
    regional: [
      { en: "The restroom", spain: "O banheiro", latam: "A casa de banho", note: "In Brazil, “a casa de banho” sounds very foreign." },
      { en: "I take the bus", spain: "Eu pego o ônibus", latam: "Eu apanho o autocarro", note: "Both the verb and the word for bus change." },
      { en: "The subway", spain: "O metrô", latam: "O metro", note: "Same word, but in Brazil the stress falls on the end: meh-TROH." },
      { en: "Excuse me", spain: "Com licença", latam: "Com licença / Desculpe", note: "“Com licença” works in both countries." },
    ],
  },
  4: {
    intro: "Buying food by amount, asking what they have, understanding prices and finishing your order.",
    notes: [
      {
        title: "Um quilo de, meio quilo de: amounts with de",
        text: "To ask for an amount, say the amount, then de, then the food: um quilo de maçãs (a kilo of apples). Half is meio: meio quilo de queijo (half a kilo of cheese). Quilo is masculine, so half a kilo is always meio quilo. You can also just count: uma maçã (an apple), duas laranjas (two oranges). The numbers one and two match the word. Laranja is feminine, so you say uma laranja, duas laranjas. Quilo is masculine, so you say um quilo, dois quilos.",
        examples: [p("Um quilo de bananas", "A kilo of bananas"), p("Meio quilo de queijo", "Half a kilo of cheese"), p("Duas laranjas, por favor", "Two oranges, please")],
      },
      {
        title: "Tem...? asks if they have something",
        text: "Tem means “have” or “there is”. Say it with a rising voice to ask: “Tem tomate?” (Do you have tomatoes?). In Brazil people often use the singular for a food in general, so “Tem tomate?” means any tomatoes. To answer, Brazilians repeat the verb instead of only saying yes or no: “Tem, sim” (Yes, we have some) or “Não tem” (We don't have any). Add mais barato to ask for something cheaper: “Tem mais barato?”",
        examples: [p("Tem abacate?", "Do you have avocados?"), p("Tem, sim", "Yes, we have some"), p("Não tem", "We don't have any")],
      },
      {
        title: "Numbers and prices in reais",
        text: "Brazil's money is the real. Say um real for one, and reais for more than one: cinco reais, dez reais. Some useful numbers: um, dois, três, cinco, dez, doze, vinte, cinquenta, cem (100). At a market, prices are often for a kilo: “Dez reais o quilo” (Ten reais a kilo). Ask with “Quanto custa o quilo?” (How much is a kilo?) or just “Quanto custa?” (How much is it?).",
        examples: [p("Um real", "One real"), p("Vinte reais", "Twenty reais"), p("Dez reais o quilo", "Ten reais a kilo")],
      },
    ],
    sounds: [
      { word: "Queijo", tip: "The j is soft, like the s in “measure”, and ei sounds like “ay”: KAY-zhoo." },
      { word: "Reais", tip: "In Brazil an r at the start of a word sounds like an English h: hay-ICE. One real is hay-OW." },
      { word: "Tem", tip: "The ending goes through the nose. Say “tayn” and stop before the n is fully there." },
    ],
    regional: [
      {
        en: "Can you put it in a bag?",
        spain: "Pode colocar numa sacola?",
        latam: "Pode pôr num saco?",
        note: "In Brazil a shopping bag is a sacola; in Portugal it is usually um saco.",
      },
      { en: "Ten reais / ten euros a kilo", spain: "Dez reais o quilo", latam: "Dez euros o quilo", note: "Brazil pays in reais; Portugal pays in euros." },
      {
        en: "Half a kilo of cheese",
        spain: "Meio quilo de queijo",
        latam: "Meio quilo de queijo",
        note: "Same words, different sound: in Brazil de sounds like “jee”, in Portugal it is a quick “d”.",
      },
    ],
  },
  5: {
    intro: "Saying the day and the time, and making a plan to meet a friend.",
    notes: [
      {
        title: "Que horas são? São três horas",
        text: "To ask the time, say “Que horas são?”. The answer uses são, because hours are plural: “São três horas”, “São dez horas”. One o'clock is only one hour, so it uses é: “É uma hora”. Noon is one thing too: “É meio-dia”. For half past, add “e meia”: “sete e meia” is seven thirty. To say “at” a time, use às: “Às sete” (at seven), “Às sete e meia” (at seven thirty).",
        examples: [p("Que horas são?", "What time is it?"), p("São três horas", "It's three o'clock"), p("É uma hora", "It's one o'clock"), p("Às sete e meia", "At seven thirty")],
      },
      {
        title: "Ir + an action: vou trabalhar, vamos tomar um café",
        text: "To talk about plans, use a form of ir (to go) and then the action word, just like “going to” in English. Vou means “I'm going to”: “Vou trabalhar” (I'm going to work (I have work)). Vamos means “we're going to” or “let's”. As a question, “Vamos tomar um café?” means “How about a coffee?”. To say yes, answer “Vamos, sim!”.",
        examples: [p("Vou trabalhar", "I'm going to work (I have work)"), p("Vamos tomar um café?", "How about a coffee?"), p("Vamos, sim!", "Yes, let's!")],
      },
      {
        title: "A gente: the everyday “we”",
        text: "In everyday Brazilian Portuguese, people say a gente for “we”. It sounds friendly and relaxed. The verb after it uses the same form as for “he” or “she”: “a gente se encontra” (we meet). With friends, a gente is the most natural choice. In “Vamos nos encontrar”, nos is the little word for “each other”: let's meet each other.",
        examples: [p("Onde a gente se encontra?", "Where do we meet?"), p("A gente se encontra no café", "Let's meet at the café"), p("Vamos nos encontrar às sete", "Let's meet at seven")],
      },
    ],
    sounds: [
      { word: "Hoje", tip: "The h is silent, the j sounds like the s in “measure”, and the last e sounds like “ee”: OH-zhee." },
      { word: "Sete", tip: "In Brazil, te at the end of a word sounds like “chee”: SEH-chee. Gente works the same way: ZHEN-chee." },
      { word: "Amanhã", tip: "The nh sounds like the ny in “canyon”, and the last a is nasal, said through your nose: a-ma-NYAH." },
    ],
    regional: [
      {
        en: "Are you free tomorrow?",
        spain: "Você está livre amanhã?",
        latam: "Estás livre amanhã?",
        note: "In Portugal friends use tu for “you”. In Brazil, você works with everyone.",
      },
      {
        en: "Let's meet at the café",
        spain: "A gente se encontra no café",
        latam: "Encontramo-nos no café",
        note: "Portugal uses nós more, with the little word after the verb. In Brazil, a gente is the everyday choice.",
      },
      { en: "A coffee", spain: "Um café", latam: "Um café (uma bica in Lisbon)", note: "In Portugal, um café is a small strong espresso." },
    ],
  },
  6: {
    intro: "Checking in, choosing a room, asking for the key and the wi-fi, and saying when something is wrong.",
    notes: [
      {
        title: "Tenho uma reserva: tem and preciso",
        text: "Two verbs do most of the work in a hotel. Tenho means “I have”: “Tenho uma reserva”. Tem asks “Do you have…?” or “Is there…?”: “Tem wi-fi?” You know tem from the market (“Tem abacate?”). Preciso means “I need”. Put de after it before a thing: “Preciso de um quarto”, “Preciso de uma toalha”. You can add eu (“Eu tenho uma reserva”), but Brazilians often leave it out.",
        examples: [p("Tenho uma reserva", "I have a reservation"), p("Tem um quarto para duas pessoas?", "Do you have a room for two?"), p("Preciso de uma toalha", "I need a towel")],
      },
      {
        title: "Não goes before the verb",
        text: "To say “not”, put não just before the verb. Funciona means “it works”, so não funciona is “it doesn't work”. Tem means “there is”, so não tem is “there's no”. That's all: no extra word like “don't” or “doesn't”.",
        examples: [p("O chuveiro não funciona", "The shower doesn't work"), p("Não tem água quente", "There's no hot water"), p("Não tenho reserva", "I don't have a reservation")],
      },
      {
        title: "Hotel words",
        text: "Learn each word with o or a, so you know if it's masculine or feminine. O quarto is the room (not a quarter!). A chave is the key, and “a chave do quarto” is the room key: do is de + o. O café da manhã is breakfast: literally “the coffee of the morning”. O wi-fi is the same word as in English.",
        examples: [p("O quarto", "The room"), p("A chave do quarto", "The room key"), p("O café da manhã", "Breakfast"), p("A toalha", "The towel")],
      },
    ],
    sounds: [
      { word: "Reserva", tip: "The r at the start of a word sounds like an English h, and s between vowels sounds like z: heh-ZEHR-va." },
      { word: "Não", tip: "The sound goes through your nose. Say “now” and let it end in a hum: nowng." },
      { word: "Toalha", tip: "lh sounds like the lli in “million”: too-AL-ya. In “chuveiro”, ch is sh: shoo-VAY-roo." },
    ],
    regional: [
      { en: "Breakfast", spain: "O café da manhã", latam: "O pequeno-almoço", note: "In Portugal, breakfast is literally “the small lunch”." },
      { en: "There's no towel", spain: "Não tem toalha", latam: "Não há toalha", note: "Brazilians use tem for “there is”; in Portugal you'll hear há." },
      { en: "Can you help me?", spain: "Pode me ajudar?", latam: "Pode ajudar-me?", note: "In Brazil me goes before the verb; in Portugal it often goes after." },
      { en: "The shower", spain: "O chuveiro", latam: "O duche", note: "In Portugal o chuveiro is also used, but tomar um duche is “to take a shower”." },
    ],
  },
  7: {
    intro: "Talking about your family, saying ages and introducing friends.",
    notes: [
      {
        title: "Meu / minha: the word matches the noun",
        text: "“My” changes to match the person you are talking about. A male noun takes meu: meu irmão (my brother), meu pai (my father). A female noun takes minha: minha irmã (my sister), minha mãe (my mother). It matches the noun, not you. A man and a woman both say “minha mãe”. In Brazil you can put o or a before it or leave it out. “O meu irmão” and “meu irmão” mean the same. Learn each family word with its o or a: o irmão, a irmã.",
        examples: [p("Este é o meu irmão", "This is my brother"), p("Esta é a minha irmã", "This is my sister"), p("Meu pai tem sessenta anos", "My father is sixty")],
      },
      {
        title: "Ter for age: “I have thirty years”",
        text: "In Portuguese you don’t say you “are” an age; you “have” it. Use ter (to have) with anos (years): “Eu tenho trinta anos” is “I’m thirty years old”, word for word “I have thirty years”. For he, she or you, say tem: “Ele tem vinte e cinco anos”, “Você tem filhos?” To ask an age, say “Quantos anos você tem?” (How many years do you have?). Don’t say “Eu sou trinta”.",
        examples: [p("Quantos anos você tem?", "How old are you?"), p("Eu tenho trinta anos", "I'm thirty years old"), p("Ele tem vinte e cinco anos", "He's twenty-five")],
      },
      {
        title: "Esse é… / Esta é…: introducing people",
        text: "To introduce someone, say “Este é…” or “Esse é…” for a man, and “Esta é…” or “Essa é…” for a woman. Both pairs mean “This is…”. In Brazil people use them the same way in everyday talk, so you can choose either. Just match the person: este/esse for a man, esta/essa for a woman. The polite answer is “Muito prazer” (Very nice to meet you), and the reply is “Igualmente” (Likewise).",
        examples: [p("Esta é a minha amiga Júlia", "This is my friend Júlia"), p("Esse é o meu marido", "This is my husband"), p("Muito prazer", "Very nice to meet you")],
      },
    ],
    sounds: [
      { word: "Mãe", tip: "The ã is nasal: start to say “mine” but stop before the n, and let the air go through your nose: MY-ee." },
      {
        word: "Filhos",
        tip: "lh sounds like the lli in “million”, and the last o sounds like “oo”: FEEL-yoos. In tenho, nh is different: it sounds like the ny in “canyon”: TEN-yoo.",
      },
      { word: "Vinte e cinco", tip: "In Brazil, te at the end of a word sounds like “chee”: VEEN-chee ee SEEN-koo." },
    ],
    regional: [
      {
        en: "My brother",
        spain: "Meu irmão or O meu irmão",
        latam: "O meu irmão",
        note: "In Brazil the o is often left out. In Portugal people almost always say it.",
      },
      {
        en: "This is my friend",
        spain: "Essa é a minha amiga",
        latam: "Esta é a minha amiga",
        note: "Brazilians use esse/essa a lot for “this”. In Portugal, este/esta is more usual for a person right next to you.",
      },
      { en: "My wife", spain: "Minha esposa (or minha mulher)", latam: "A minha mulher", note: "In Portugal, esposa sounds formal. Both words are fine in Brazil." },
      { en: "Mom", spain: "Mãe or mamãe", latam: "Mãe or mamã" },
    ],
  },
  8: {
    intro: "Saying what you do, where you work or study, your working day, and your contact details.",
    notes: [
      {
        title: "No “um” or “uma” with jobs",
        text: "In English you say “I'm a teacher”. In Portuguese you leave out the “a”: “Eu sou professora”, not “Eu sou uma professora”. Most jobs change for a man or a woman. Endings in -o become -a (médico, médica), and professor adds -a (professor, professora). Some words stay the same for everyone, like estudante.",
        examples: [p("Eu sou professora", "I'm a teacher (a woman speaking)"), p("Eu sou professor", "I'm a teacher (a man speaking)"), p("Ele é engenheiro", "He's an engineer"), p("Eu sou estudante", "I'm a student")],
      },
      {
        title: "Regular -ar verbs: trabalho, trabalha",
        text: "Many verbs end in -ar: trabalhar (to work), estudar (to study), começar (to start), almoçar (to have lunch). For “I”, drop -ar and add -o: eu trabalho, eu estudo, eu começo. For “you”, “he” and “she”, drop -ar and add -a: você trabalha, ele trabalha, ela começa. Put “não” before the verb to say “not”: eu não trabalho.",
        examples: [p("Eu trabalho num escritório", "I work in an office"), p("Onde você trabalha?", "Where do you work?"), p("A que horas você começa?", "What time do you start?"), p("Eu não trabalho no domingo", "I don't work on Sundays")],
      },
      {
        title: "Em + o = no, em + um = num",
        text: "“Em” means “in” or “at”. Before o, a, um or uma it joins with them into one word: em + o = no, em + a = na, em + um = num, em + uma = numa. No and na are always joined; num and numa are the usual spoken forms (you may also see em um, em uma in writing). With no article, “em” stays alone: “em casa” (at home).",
        examples: [p("Eu estudo na universidade", "I study at the university"), p("Eu trabalho num hospital", "I work in a hospital"), p("Eu trabalho numa escola", "I work at a school"), p("Eu trabalho em casa", "I work from home")],
      },
      {
        title: "Digits for a phone number",
        text: "To give a phone number, say the digits one by one: zero, um, dois, três, quatro, cinco, seis, sete, oito, nove. In phone numbers many Brazilians say “meia” for six (it is short for “meia dúzia”, half a dozen), so a speaker may say “meia” instead of “seis”. Mobile numbers have nine digits, and people often say them in small groups.",
        examples: [p("Zero, um, dois", "Zero, one, two"), p("Três, quatro, cinco", "Three, four, five"), p("Seis ou meia", "Six, or “meia” in a phone number"), p("Sete, oito, nove", "Seven, eight, nine")],
      },
    ],
    sounds: [
      { word: "Trabalho", tip: "lh sounds like the “lli” in “million”, and the final o is a short oo: tra-BAH-lyoo." },
      { word: "Começo", tip: "ç is always an s sound: koh-MEH-soo." },
      { word: "E-mail", tip: "In Brazil an l at the end of a word sounds like a soft w: ee-MAY-oo. “Qual” sounds like kwow." },
    ],
    regional: [
      { en: "What do you do?", spain: "O que você faz?", latam: "O que é que faz?", note: "In Portugal people often leave out você and add “é que”." },
      { en: "A cell phone (mobile)", spain: "Um celular", latam: "Um telemóvel", note: "“Meu telefone é…” works in both countries." },
      { en: "I'm working", spain: "Estou trabalhando", latam: "Estou a trabalhar", note: "Brazil uses the -ndo form; Portugal uses a + the -ar verb." },
    ],
  },
  9: {
    intro: "Saying what someone looks like, what they are like, and how they feel right now.",
    notes: [
      {
        title: "É or está?",
        text: "Portuguese has two words for “is”. Use “é” (from ser) for what someone is like: looks and character that don’t change from day to day. Use “está” (from estar) for how someone is right now: tired, happy, sad. So “Ele é simpático” means he is a nice person, and “Ele está cansado” means he is tired today. To ask what someone is like, say “Como ele é?”. To ask how someone is now, say “Como ele está?”.",
        examples: [p("Ela é alta", "She's tall"), p("Ela está feliz", "She's happy"), p("Como ele é?", "What's he like?"), p("Como ela está?", "How is she?")],
      },
      {
        title: "Alto, alta: words that match",
        text: "Describing words change to match the person. For a man or boy, many end in -o: alto, cansado, simpático. For a woman or girl, they end in -a: alta, cansada, simpática. Say “cansado” or “cansada” to match yourself. Some words, like “feliz” and “triste”, are the same for everyone. For more than one thing, add -s: “olhos castanhos” (brown eyes).",
        examples: [p("Ele é alto", "He's tall"), p("Ela é alta", "She's tall"), p("Eu estou cansado", "I'm tired (said by a man)"), p("Eu estou cansada", "I'm tired (said by a woman)"), p("Ele está triste", "He's sad")],
      },
      {
        title: "Tem cabelo curto, estou com fome",
        text: "Use “tem” (has) for hair and eyes, just like English: “Ele tem cabelo curto”. For hunger and thirst, Brazilians say “estou com”, which means “I am with”: “Estou com fome” (I'm hungry), “Estou com sede” (I'm thirsty). Fome and sede don't change, so men and women say them the same way.",
        examples: [p("Ele tem cabelo curto", "He has short hair"), p("Ela tem olhos castanhos", "She has brown eyes"), p("Estou com fome", "I'm hungry"), p("Estou com sede", "I'm thirsty")],
      },
    ],
    sounds: [
      { word: "Simpático", tip: "In Brazil “ti” sounds like “chee”, and the final o sounds like “oo”: seem-PA-chee-koo." },
      { word: "Castanhos", tip: "“nh” is like the “ny” in “canyon”, and the final “os” sounds like “oos”: kas-TAN-yoos." },
      { word: "Muito", tip: "It is nasal and has an “ee” glide before the t: MWEEN-too." },
    ],
    regional: [
      { en: "I'm hungry", spain: "Estou com fome", latam: "Tenho fome (also: Estou com fome)", note: "In Brazil “Estou com fome” is the everyday way to say it." },
      {
        en: "What's your friend like?",
        spain: "Como é a sua amiga?",
        latam: "Como é a tua amiga?",
        note: "In Portugal people use “tu” and “tua” with friends. In Brazil, “você” and “sua” work with everyone.",
      },
      { en: "Nice (friendly)", spain: "Simpático (seem-PA-chee-koo)", latam: "Simpático (seem-PA-tee-koo)", note: "Same word, but in Portugal “ti” keeps a t sound." },
      { en: "Cool!", spain: "Legal!", latam: "Fixe!" },
    ],
  },
  10: {
    intro: "Describing your home, saying where things are, and asking about a place to rent.",
    notes: [
      {
        title: "Tem and fica",
        text: "Use tem to say what a place has. It means “it has” or “there is”: “Tem dois quartos” (It has two bedrooms). Ask with the same word and a rising voice: “Tem varanda?” (Does it have a balcony?). Use fica to say where something is. It works best for things that don't move, like rooms, buildings and big furniture: “A cozinha fica ao lado da sala”. For small things you move around, like a book or a key, Brazilians often say está: “O livro está em cima da mesa”.",
        examples: [p("Tem dois quartos", "It has two bedrooms"), p("Tem varanda?", "Does it have a balcony?"), p("A cozinha fica ao lado da sala", "The kitchen is next to the living room"), p("O livro está em cima da mesa", "The book is on the table")],
      },
      {
        title: "Em cima de, ao lado de, embaixo de",
        text: "These place words all end in de, and de joins the next little word: de + a = da, de + o = do. So for a feminine word you say “em cima da mesa” (on the table), and for a masculine word “ao lado do sofá” (next to the sofa). To say “in” a room, em joins the word too: em + a = na, em + o = no. “Na sala” (in the living room), “no quarto” (in the bedroom). This is why learning o or a with each noun helps.",
        examples: [p("Em cima da mesa", "On the table"), p("Ao lado do sofá", "Next to the sofa"), p("Embaixo da cama", "Under the bed"), p("O sofá fica na sala", "The sofa is in the living room")],
      },
      {
        title: "Aluguel and condomínio: renting in Brazil",
        text: "The rent is o aluguel, and to rent is alugar. Many apartments in Brazil are in buildings that charge a monthly fee called o condomínio. It pays for things like cleaning, the elevator and the doorman. Sometimes it is part of the rent, sometimes you pay it on top, so it's smart to ask: “O condomínio está incluído?”",
        examples: [p("Quero alugar um apartamento", "I want to rent an apartment"), p("Quanto é o aluguel?", "How much is the rent?"), p("O condomínio está incluído?", "Are the building fees included?")],
      },
    ],
    sounds: [
      { word: "Cozinha", tip: "nh sounds like the ny in “canyon”: koo-ZEE-nya." },
      { word: "Aluguel", tip: "The final l sounds like a w, so the end sounds like “eh-oo” said fast, and gu is a hard g as in “get”: a-loo-GEH-oo." },
      { word: "Embaixo", tip: "The first syllable is nasal, and x sounds like sh: ayn-BYE-shoo." },
    ],
    regional: [
      { en: "The rent", spain: "O aluguel", latam: "A renda", note: "In Brazil, “renda” means income, not rent." },
      { en: "The bathroom", spain: "O banheiro", latam: "A casa de banho" },
      { en: "A two-bedroom apartment", spain: "Um apartamento de dois quartos", latam: "Um T2", note: "In Portugal, ads count bedrooms with a T: T1, T2, T3." },
      { en: "Under the bed", spain: "Embaixo da cama", latam: "Debaixo da cama", note: "Brazilians say debaixo too, but embaixo is more common." },
    ],
  },
  11: {
    intro: "Your daily routine: what you do in the morning and evening, in what order, and how often.",
    notes: [
      {
        title: "Eu me levanto: the little word before the verb",
        text: "Some verbs come with a small extra word that points back to you. In English you just say “I get up”. In Portuguese you say “eu me levanto”, which is literally “I get myself up”. You already know one: “eu me chamo” (my name is). Use me with eu and se with você. In Brazil this little word goes before the verb. Not every routine verb needs it: “eu acordo” (I wake up) and “eu tomo banho” (I take a shower) have none.",
        examples: [p("Eu me levanto às sete", "I get up at seven"), p("Eu me deito às onze", "I go to bed at eleven"), p("A que horas você se deita?", "What time do you go to bed?")],
      },
      {
        title: "How often: sempre, às vezes, nunca, todos os dias",
        text: "Put sempre (always) and nunca (never) just before the verb: “eu sempre tomo”, “eu nunca tomo”. With nunca you don’t need não. Às vezes (sometimes) usually goes at the start, and todos os dias (every day) usually goes at the end. You can also answer a question with just the word: “Sempre!”",
        examples: [p("Eu sempre tomo café da manhã", "I always have breakfast"), p("Eu nunca janto em casa", "I never have dinner at home"), p("Às vezes eu vou à academia", "Sometimes I go to the gym"), p("Eu tomo banho todos os dias", "I take a shower every day")],
      },
      {
        title: "Primeiro, depois, mais tarde: your day in order",
        text: "Start each sentence with an order word: primeiro (first), depois (then, after that), mais tarde (later). To say when, use de manhã (in the morning), à tarde (in the afternoon) and à noite (in the evening, at night). The à is a + a. In “às sete” (at seven) it is a + as.",
        examples: [p("Primeiro eu tomo café", "First I have coffee"), p("Depois eu vou trabalhar", "Then I go to work"), p("Mais tarde eu volto para casa", "Later I go back home"), p("À noite eu janto", "In the evening I have dinner")],
      },
    ],
    sounds: [
      { word: "Levanto", tip: "The “an” is nasal: let the air go through your nose, and the final o sounds like “oo”: leh-VAHN-too." },
      { word: "Todos os dias", tip: "The s before a vowel sounds like z, and “di” sounds like “jee”: TOH-dooz ooz JEE-ahs." },
      { word: "Às vezes", tip: "The s of “às” sounds like z before the v, the z in “vezes” is a z sound, and the final e is “ee”: ahz VEH-zees." },
    ],
    regional: [
      {
        en: "I get up",
        spain: "Eu me levanto",
        latam: "Eu levanto-me",
        note: "In Portugal the little word usually comes after the verb, joined with a dash. In Brazil it goes before.",
      },
      { en: "Breakfast", spain: "O café da manhã", latam: "O pequeno-almoço" },
      {
        en: "I take a shower",
        spain: "Eu tomo banho",
        latam: "Eu tomo um duche (or eu tomo banho)",
        note: "In Brazil “tomar banho” is the everyday word for a shower.",
      },
      { en: "The gym", spain: "A academia", latam: "O ginásio", note: "In Brazil “ginásio” is a sports hall, not a gym." },
    ],
  },
  12: {
    intro: "Saying what you like, agreeing with a friend, and inviting someone out.",
    notes: [
      {
        title: "Gostar de: I like",
        text: "To say what you like, use “Eu gosto de” and then a thing or an action. A thing: “Eu gosto de música”. An action: “Eu gosto de cozinhar”. The “de” is always there, even before an action. For “I don't like”, put “não” before “gosto”: “Eu não gosto de esperar”. To ask a friend, say “Você gosta de…?” To answer yes, Brazilians often just say “Gosto!” (I do!). Before “o” or “a”, “de” joins with it: “de + o = do”, “de + a = da”.",
        examples: [p("Eu gosto de música", "I like music"), p("Eu gosto de cozinhar", "I like cooking"), p("Eu não gosto de esperar", "I don't like waiting"), p("Você gosta de música?", "Do you like music?")],
      },
      {
        title: "Eu também, eu também não",
        text: "When a friend says something, you can agree or disagree in two or three words. If they like something and you do too: “Eu também” (Me too). If they don't like something and you don't either: “Eu também não” (Me neither). To disagree, say the opposite: “Eu não” (Not me) or “Eu sim” (I do). Then you can add more: “Eu também gosto”.",
        examples: [p("Eu gosto de música. Eu também!", "I like music. Me too!"), p("Eu não gosto de esperar. Eu também não.", "I don't like waiting. Me neither."), p("Eu não", "Not me"), p("Eu sim", "I do")],
      },
      {
        title: "Quer…? and Vamos…?: inviting",
        text: "“Quer…?” means “Do you want…?”. Brazilians usually drop “você” here: “Quer tomar um café?”. “Vamos…?” means “Let's…?” or “How about…?”: “Vamos à praia no sábado?”. To say yes: “Boa ideia!” or “Claro, vamos!”. After words for going, like “ir” and “vamos”, “a + o” becomes “ao” and “a + a” becomes “à”: ir ao cinema, vamos à praia.",
        examples: [p("Quer ir ao cinema?", "Do you want to go to the movies?"), p("Vamos à praia no sábado?", "Shall we go to the beach on Saturday?"), p("Boa ideia!", "Good idea!"), p("Claro, vamos!", "Sure, let's go!")],
      },
    ],
    sounds: [
      { word: "Também", tip: "The ending goes through your nose, and your lips don't close on the m: tam-BAYN. “Não” is nasal too: NOWN." },
      { word: "Cozinhar", tip: "“nh” sounds like the “ny” in “canyon”: ko-zee-NYAR." },
      { word: "Música", tip: "The s between two vowels sounds like a z, and the stress is on the first syllable: MOO-zee-ka." },
    ],
    regional: [
      { en: "That's cool!", spain: "Que legal!", latam: "Que fixe!", note: "“Legal” is everywhere in Brazil. In Portugal you'll hear “fixe” (FEESH)." },
      {
        en: "I play the guitar",
        spain: "Eu toco violão",
        latam: "Eu toco viola",
        note: "In Portugal, “guitarra” usually means the Portuguese guitar used in fado music.",
      },
      {
        en: "Do you want to get a coffee?",
        spain: "Quer tomar um café?",
        latam: "Queres tomar um café? (uma bica in Lisbon)",
        note: "In Lisbon a small strong coffee is often called “uma bica”.",
      },
    ],
  },
  13: {
    intro: "Talking about the weather, naming the months, and saying dates and birthdays.",
    notes: [
      {
        title: "Faz calor, faz frio: fazer for the weather",
        text: "Portuguese uses fazer (to make, to do) for hot and cold. “Faz calor” is literally “it makes heat”, and “Faz frio” is “it makes cold”. There is no word for “it”: just start with the verb. For what is happening right now, Brazilians use está with an -ndo word: “Está chovendo” (It's raining), “Está ventando” (It's windy). You also say “Está sol”, “Está frio” and “Está bem quente”. For tomorrow, use vai: “Vai chover amanhã” (It's going to rain tomorrow).",
        examples: [p("Faz calor", "It's hot"), p("Está chovendo", "It's raining"), p("Vai chover amanhã", "It's going to rain tomorrow")],
      },
      {
        title: "Months: small letters and “em”",
        text: "Months are written with a small letter in Portuguese: janeiro, junho, dezembro. Days of the week are small too. To say “in” a month, use em: “em março” (in March), “em julho” (in July). Seasons take o: o verão (summer), o inverno (winter). Remember that in Brazil December is summer and July is winter! The months: janeiro, fevereiro, março, abril, maio, junho, julho, agosto, setembro, outubro, novembro, dezembro.",
        examples: [p("Em dezembro faz calor", "In December it's hot"), p("Faz frio em julho", "It's cold in July"), p("Meu aniversário é em março", "My birthday is in March")],
      },
      {
        title: "Dates: dia três de junho",
        text: "Say a date as dia + number + de + month: “dia três de junho” (June third). The day always comes before the month. For the first day of the month, say primeiro (first), not um: “dia primeiro de maio” (May first). For all other days, use the normal number: dois, três, dez, vinte.",
        examples: [p("Que dia é hoje?", "What's the date today?"), p("Hoje é dia três de junho", "Today is June third"), p("Hoje é dia primeiro de maio", "Today is May first")],
      },
    ],
    sounds: [
      { word: "Chovendo", tip: "ch sounds like English sh, and the final o is a short oo: sho-VEN-doo." },
      { word: "Julho", tip: "j is soft, like the s in “measure”, and lh is like the “lli” in “million”: ZHOO-lyoo." },
      { word: "Março", tip: "ç is always an s sound, and the final o is oo: MAR-soo." },
    ],
    regional: [
      {
        en: "It's raining",
        spain: "Está chovendo",
        latam: "Está a chover",
        note: "Brazil uses the -ndo form for things happening now; Portugal uses a + the infinitive.",
      },
      { en: "It's windy", spain: "Está ventando", latam: "Está vento" },
      {
        en: "May first",
        spain: "Dia primeiro de maio",
        latam: "Dia um de maio (or primeiro de maio)",
        note: "In Brazil, primeiro for the first of the month is the normal way.",
      },
      {
        en: "Happy birthday!",
        spain: "Parabéns! / Feliz aniversário!",
        latam: "Parabéns! / Muitos parabéns!",
        note: "Parabéns works everywhere, for birthdays and for good news.",
      },
    ],
  },
  14: {
    intro: "Pointing at clothes, comparing them, and asking for a color and size.",
    notes: [
      {
        title: "Esse, essa, isso: pointing at things",
        text: "To say “this” or “that” about a thing, use esse before a masculine word and essa before a feminine word: esse vestido (this dress), essa camiseta (this T-shirt). You can also drop the noun and just say “this one”: Eu gosto dessa (I like this one). Dessa is de + essa joined together, and desse is de + esse. In everyday Brazilian speech, este/esta and esse/essa mean the same thing, so Vou levar esta and Vou levar essa are both fine. For something farther away, say aquele or aquela (that one over there). Isso means “this” or “that” when you don’t name the thing, as in Só isso (Just this).",
        examples: [p("Posso experimentar esse vestido?", "Can I try on this dress?"), p("Quanto custa essa camiseta?", "How much is this T-shirt?"), p("Eu gosto dessa", "I like this one"), p("Vou levar aquela", "I'll take that one")],
      },
      {
        title: "Mais … que: comparing",
        text: "To compare two things, put mais (more) before the describing word and que (than) after it: mais barata que (cheaper than). You will also hear do que, with the same meaning: mais barato do que. The describing word matches the thing: a camiseta is barata, o sapato is barato. Two words are special. For “bigger”, say maior, not “mais grande”. For “smaller”, say menor. That is why you ask Tem um tamanho maior?",
        examples: [p("Esta é mais barata que aquela", "This one is cheaper than that one"), p("Este é mais bonito do que aquele", "This one is nicer than that one"), p("Tem um tamanho maior?", "Do you have a bigger size?")],
      },
      {
        title: "Tamanho, cor and Tem em…?",
        text: "In a shop, Tem em … ? asks if they have something in a color: Tem em azul? (Do you have it in blue?). The color comes right after em. Clothes sizes in Brazil are letters: P (small), M (medium), G (large), GG (extra large). Say them “pay”, “EH-mee”, “zhay”, “zhay-zhay”. After you try something on, say how it fits with ficou: Ficou bom (It fits well), Ficou pequeno (It's too small), Ficou grande (It's too big). For a feminine thing, say pequena: A jaqueta ficou pequena. Ficou bom is fine for anything.",
        examples: [p("Tem em preto?", "Do you have it in black?"), p("Meu tamanho é M", "My size is M (medium)"), p("Ficou pequeno", "It's too small")],
      },
    ],
    sounds: [
      { word: "Tamanho", tip: "nh sounds like the “ny” in “canyon”: ta-MUN-yoo (the “un” is said through the nose)." },
      { word: "Jaqueta", tip: "j is soft, like the “s” in “measure”, and qu is a hard k: zha-KAY-ta." },
      { word: "Experimentar", tip: "The x sounds like “s”, and the final r is a light breath, almost an h: es-peh-ree-men-TAR." },
    ],
    regional: [
      { en: "The T-shirt", spain: "A camiseta", latam: "A t-shirt", note: "In Portugal, “camisola” is a sweater, so it is easy to mix them up." },
      { en: "The jacket", spain: "A jaqueta", latam: "O casaco (or o blusão)" },
      { en: "The pants", spain: "A calça", latam: "As calças", note: "Brazilians often use the singular for one pair; in Portugal it is usually plural." },
      { en: "The sneakers", spain: "O tênis", latam: "As sapatilhas" },
      {
        en: "This one",
        spain: "Esse / essa (or este / esta)",
        latam: "Este / esta (near me), esse / essa (near you)",
        note: "In Brazil the two are used the same way in speech; in Portugal people keep them apart.",
      },
    ],
  },
  15: {
    intro: "Booking a table, ordering a meal and asking for things politely at a restaurant in Brazil.",
    notes: [
      {
        title: "Queria and Pode trazer…?: polite ordering",
        text: "“Queria” means “I would like”. It is softer and more polite than “Quero” (I want), so it is the best word for booking and ordering. Put a thing or an action after it: “Queria uma mesa”, “Queria reservar uma mesa”. To ask the waiter for something, say “Pode trazer…?” (Can you bring…?). It is friendly and polite. Add “por favor” to be extra kind.",
        examples: [p("Queria reservar uma mesa", "I'd like to book a table"), p("Eu queria o frango com arroz", "I'd like the chicken with rice"), p("Pode trazer mais pão?", "Can you bring more bread?")],
      },
      {
        title: "Pode + an action word",
        text: "“Pode” means “can you”. After it, use the basic form of the action word, the one that ends in -r: trazer (to bring), repetir (to repeat), escrever (to write). You already know “Pode repetir, por favor?” and “Pode escrever?”. Now just change the action: “Pode trazer a conta?”. Your voice goes up at the end, like any question.",
        examples: [p("Pode trazer a conta?", "Can you bring the check?"), p("Pode trazer um garfo?", "Can you bring a fork?"), p("Pode repetir, por favor?", "Can you repeat, please?")],
      },
      {
        title: "A conta, o cardápio: restaurant words",
        text: "Learn each restaurant word with its o or a: o cardápio (the menu), a conta (the check), a mesa (the table), o prato (the dish), o garfo (the fork), o guardanapo (the napkin). For a time, say “para as” before the hour: “Para as oito horas”. In fast speech many Brazilians say “pras oito”, but “para as” is always right.",
        examples: [p("O cardápio, por favor", "The menu, please"), p("A conta, por favor", "The check, please"), p("Para as oito horas", "For eight o'clock")],
      },
    ],
    sounds: [
      { word: "Reservar", tip: "The r at the start sounds like an English h, and the s between vowels sounds like z: heh-zehr-VAH." },
      { word: "Pode", tip: "In Brazil, “de” at the end of a word sounds like “jee”: PO-jee." },
      { word: "Arroz", tip: "The double rr sounds like an English h, and the z at the end sounds like s: a-HOHS." },
    ],
    regional: [
      { en: "The menu", spain: "O cardápio", latam: "A ementa", note: "In Portugal “o menu” is also common, and in Brazil “o menu” is heard too." },
      { en: "The waiter", spain: "O garçom", latam: "O empregado de mesa", note: "In both countries, a polite “Com licença” gets the waiter's attention." },
      { en: "A juice", spain: "Um suco", latam: "Um sumo" },
      {
        en: "Can you bring the check?",
        spain: "Pode trazer a conta?",
        latam: "Pode trazer a conta?",
        note: "Same words, different sound: Brazilians say PO-jee, people in Portugal say something closer to POD.",
      },
    ],
  },
  16: {
    intro: "Saying what hurts, saying how you feel, and getting help at a doctor's or a pharmacy.",
    notes: [
      {
        title: "Estou com dor de…: I have a … ache",
        text: "You already know “Estou com fome” (I'm hungry) and “Estou com sede” (I'm thirsty). Portuguese uses estou com (literally “I am with”) for things you have right now, so it works for feeling sick too: “Estou com febre” (I have a fever), “Estou com tosse” (I have a cough). For pain, say a dor (pain), then de and the body part, with no “the” or “my”: dor de cabeça (headache), dor de garganta (sore throat), dor de dente (toothache).",
        examples: [p("Estou com dor de cabeça", "I have a headache"), p("Estou com dor de garganta", "I have a sore throat"), p("Estou com febre", "I have a fever")],
      },
      {
        title: "Dói: it hurts",
        text: "Dói means “it hurts”. Point and say “Dói aqui” (It hurts here), or add the body part with its “the”: “Dói a barriga” (My stomach hurts), “Dói a perna” (My leg hurts). Portuguese says “the stomach”, not “my stomach”: it is clear that it is yours. To ask someone, say “Onde dói?” (Where does it hurt?). Add muito for a lot: “Dói muito”.",
        examples: [p("Dói aqui", "It hurts here"), p("Dói a barriga", "My stomach hurts"), p("Onde dói?", "Where does it hurt?")],
      },
      {
        title: "At the pharmacy: o remédio, a receita, o comprimido",
        text: "Three key words: o remédio (the medicine), a receita (the prescription) and o comprimido (the tablet). Ask for help with “Tem algo para…?” (Do you have something for…?) or “Tem um remédio para…?”. Preciso de means “I need”, and it takes de before a thing: “Preciso de receita?” (Do I need a prescription?). To ask how often, say “Quantas vezes por dia?” (How many times a day?). The answer often sounds like “Um comprimido três vezes por dia”.",
        examples: [p("Tem um remédio para tosse?", "Do you have medicine for a cough?"), p("Preciso de receita?", "Do I need a prescription?"), p("Um comprimido três vezes por dia", "One tablet three times a day")],
      },
    ],
    sounds: [
      { word: "Dói", tip: "One smooth sound, like the English word “boy” with a d: DOY." },
      { word: "Cabeça", tip: "The ç is always an s sound, and the stress is in the middle: ka-BAY-sa." },
      { word: "Remédio", tip: "An r at the start of a word sounds like an English h in Brazil, and “di” sounds like “jee”: hay-MEH-jee-oo." },
    ],
    regional: [
      {
        en: "I have a headache",
        spain: "Estou com dor de cabeça",
        latam: "Tenho dor de cabeça / Dói-me a cabeça",
        note: "In Portugal people often say “tenho” (I have) or put “me” after dói. “Estou com dor de cabeça” is understood everywhere.",
      },
      {
        en: "I'm not feeling well",
        spain: "Não estou me sentindo bem",
        latam: "Não me estou a sentir bem",
        note: "Brazil uses the -ndo form (sentindo); Portugal uses a + the base form (a sentir).",
      },
      {
        en: "The medicine",
        spain: "O remédio",
        latam: "O medicamento",
        note: "Remédio is understood in Portugal too, but medicamento is more common at the pharmacy there.",
      },
    ],
  },
  17: {
    intro: "Saying what you did today, what you have or haven't done yet, what you have ever done, and sharing your news.",
    notes: [
      {
        title: "One past tense for “I did” and “I have done”",
        text: "Brazilians use one past form, the pretérito perfeito, for both “I did” and “I have done”. “Comi” can mean “I ate” or “I have eaten”. Regular verbs follow a pattern. For -ar verbs, “I” ends in -ei: acordei, tomei, almocei. For -er verbs, “I” ends in -i: comi. Some common verbs are irregular, so learn them as whole words: fui (I went), fiz (I did). For “you” (você), the endings are -ou and -eu: almoçou, comeu. The irregular forms are foi and fez. Small spelling note: almoçar has a ç, but before e it is written c: almocei. The sound doesn't change.",
        examples: [p("Eu tomei café", "I had coffee"), p("Eu comi um sanduíche", "I ate a sandwich"), p("Eu fui ao trabalho", "I went to work"), p("O que você fez hoje?", "What did you do today?")],
      },
      {
        title: "Já, ainda não, nunca",
        text: "Put these little words before the verb. Já means “already”. Ainda não means “not yet”. Nunca means “never”. With nunca you don't need não: “Nunca comi sushi”. To answer a question quickly, you can just say “Já!” (yes, already) or “Ainda não” (not yet).",
        examples: [p("Já almocei", "I've already had lunch"), p("Ainda não almocei", "I haven't had lunch yet"), p("Nunca comi sushi", "I've never eaten sushi"), p("Já fiz isso", "I've already done that")],
      },
      {
        title: "Você já foi…? Asking about experiences",
        text: "In a question, já means “ever” or “yet”. “Você já foi ao Rio?” means “Have you ever been to Rio?” Here foi means “been”, like going there. Ao is a + o, because it's “o Rio”. Some cities have no article, so you just say a: “Já fui a Salvador”. Answer with “Já fui” (yes) or “Nunca fui” (never).",
        examples: [p("Você já foi ao Rio?", "Have you ever been to Rio?"), p("Já fui a Salvador", "I've been to Salvador"), p("Você já comeu feijoada?", "Have you ever eaten feijoada?")],
      },
    ],
    sounds: [
      { word: "Já", tip: "j sounds like the s in “measure”, not like an English j: ZHAH." },
      { word: "Almocei", tip: "An l at the end of a syllable sounds like w, and the stress falls on the last part: ow-moh-SAY." },
      { word: "Notícia", tip: "In Brazil, t before an i sounds like ch: no-CHEE-see-a." },
    ],
    regional: [
      {
        en: "What did you do today?",
        spain: "O que você fez hoje?",
        latam: "O que fizeste hoje?",
        note: "Portugal often uses tu with friends, so the verb changes. In Brazil, use você.",
      },
      { en: "Have you ever been to Rio?", spain: "Você já foi ao Rio?", latam: "Já foste ao Rio?" },
      {
        en: "I had breakfast",
        spain: "Tomei café da manhã",
        latam: "Tomei o pequeno-almoço",
        note: "In Brazil, “Tomei café” can mean you had coffee or you had breakfast.",
      },
      { en: "That's cool!", spain: "Que legal!", latam: "Que fixe!", note: "“Que ótimo!” works in both countries." },
    ],
  },
  18: {
    intro: "Talking about your plans and saying what you would like to do.",
    notes: [
      {
        title: "Vou + verb: talking about plans",
        text: "To say what you are going to do, use vou (I'm going) and then a verb in its basic form, the one that ends in -r: viajar, trabalhar, ficar. The verb after vou never changes. Only the first word changes: eu vou (I'm going), você vai (you're going), a gente vai (we're going, casual) and vamos (we're going). Vou can also mean you are going somewhere: “Vou para Salvador” (I'm going to Salvador). With de, it says how you travel: “Vou de avião” (I'm going by plane).",
        examples: [p("Eu vou viajar", "I'm going to travel"), p("O que você vai fazer?", "What are you going to do?"), p("Vamos ficar em casa", "We're going to stay at home"), p("Vou de ônibus", "I'm going by bus")],
      },
      {
        title: "Gostaria de, queria, quero: wishes",
        text: "To say what you would like to do, use “Eu gostaria de” and a verb. Don't forget the de: “gostaria de viajar”. Queria means the same thing, “I would like”, but it takes no de: “Queria morar na praia”. You already use queria at the café (“Queria um suco de laranja”). Quero is stronger and more direct: “I want”. In “Eu gostaria de ir à praia”, à is a + a (to the).",
        examples: [p("Eu gostaria de conhecer o Rio", "I'd like to visit Rio"), p("Queria morar na praia", "I'd like to live at the beach"), p("Quero viajar mais", "I want to travel more")],
      },
      {
        title: "When: next week, next month, in July",
        text: "To say when, add a time phrase at the start or the end of the sentence. “Na semana que vem” means next week. For next month, you can say “no próximo mês” or “no mês que vem”. Both are common. With months, use em: “em julho”. The little words na and no are em + a and em + o, so they match the noun: a semana, o mês, o fim de semana.",
        examples: [p("Vou viajar em julho", "I'm going to travel in July"), p("Na semana que vem eu vou trabalhar", "Next week I'm going to work"), p("No fim de semana", "On the weekend")],
      },
    ],
    sounds: [
      { word: "Amanhã", tip: "nh sounds like the ny in “canyon”, and ã goes through your nose: ah-mah-NYAHN." },
      { word: "Gostaria de", tip: "The stress is on “REE”, and in Brazil “de” sounds like “jee”: gos-tah-REE-ah jee." },
      { word: "Viajar", tip: "j sounds like the s in “measure”, and the stress is on the end: vee-ah-ZHAR." },
    ],
    regional: [
      { en: "Next week", spain: "Na semana que vem", latam: "Para a semana / Na próxima semana", note: "Brazilians also say “na próxima semana”." },
      { en: "I'm going by bus", spain: "Vou de ônibus", latam: "Vou de autocarro", note: "In Portugal, people say autocarro." },
      {
        en: "I'm going to Salvador",
        spain: "Vou para Salvador (pra Salvador when speaking)",
        latam: "Vou a Salvador / Vou para Salvador",
        note: "In Portugal, “ir a” is common for a short visit and “ir para” for a longer stay. In Brazil, people say “para” (often “pra”).",
      },
    ],
  },
  19: {
    intro: "Saying what you did, where you went, when, and how it was.",
    notes: [
      {
        title: "Fui, fiz: past forms of ir and fazer",
        text: "To talk about a finished action, Portuguese uses the pretérito perfeito (the simple past). Ir (to go) and fazer (to do) are irregular, so learn them by heart. Ir: eu fui (I went), você foi (you went), a gente foi (we went, casual), nós fomos (we went). Fazer: eu fiz (I did), você fez (you did). Most other verbs follow a pattern. Verbs ending in -ar take -ei for “I”: ficar → fiquei, cozinhar → cozinhei, descansar → descansei. Verbs ending in -er or -ir take -i: comer → comi, assistir → assisti. Ler (to read) is short and simple: li.",
        examples: [p("Eu fui à praia", "I went to the beach"), p("O que você fez ontem?", "What did you do yesterday?"), p("Fomos a um restaurante", "We went to a restaurant"), p("Eu cozinhei", "I cooked")],
      },
      {
        title: "Ontem, no sábado, no domingo: when it happened",
        text: "Put the time at the start or the end of your sentence. Ontem means yesterday. For days, use no before a masculine day (no sábado, no domingo) and na before the days that end in -feira, which are feminine (na sexta, na segunda). Add a part of the day: de manhã (in the morning), à tarde (in the afternoon), à noite (at night). Remember the contractions: em + o = no, em + a = na, a + a = à.",
        examples: [p("No sábado eu fui à praia", "On Saturday I went to the beach"), p("Na sexta à noite", "On Friday night"), p("No domingo de manhã", "On Sunday morning"), p("Ontem à noite", "Last night")],
      },
      {
        title: "Foi + adjective: how it was",
        text: "Foi is also the past of ser, so it means “it was”. Just add a describing word: Foi ótimo (It was great), Foi divertido (It was fun), Foi chato (It was boring). After foi on its own, use the -o form. To say “not”, put não before foi: Não foi muito bom. Ask “Como foi?” (How was it?) to keep the conversation going.",
        examples: [p("Como foi?", "How was it?"), p("Foi divertido", "It was fun"), p("Não foi muito bom", "It wasn't very good")],
      },
    ],
    sounds: [
      { word: "Ontem", tip: "The end is a soft nasal sound, not a full m. Close your lips only a little: ON-tayn." },
      { word: "Noite", tip: "In Brazil, t before an i sound becomes “ch”, and a final e sounds like ee: NOY-chee." },
      {
        word: "Ótimo",
        tip: "Stress the first syllable, which is open like the “aw” in “law”. The t before i is “ch” again, and the final o sounds like oo: AW-chee-moo.",
      },
    ],
    regional: [
      {
        en: "We went",
        spain: "A gente foi / Nós fomos",
        latam: "Fomos",
        note: "Brazilians often say a gente foi in casual talk. In Portugal, fomos is the usual form.",
      },
      {
        en: "I watched a movie",
        spain: "Eu assisti a um filme",
        latam: "Vi um filme",
        note: "In casual Brazilian speech you will also hear “assisti um filme”, without the a.",
      },
      { en: "It was nice", spain: "Foi legal", latam: "Foi giro / Foi fixe", note: "Legal is very Brazilian. In Portugal, giro and fixe mean nice or cool." },
      { en: "I stayed home", spain: "Eu fiquei em casa", latam: "Fiquei em casa", note: "Brazilians often say the eu; in Portugal it is usually left out." },
    ],
  },
  20: {
    intro: "Telling the story of a trip: where you went, what you did, what went wrong, and how it was in the end.",
    notes: [
      {
        title: "Telling a story in order",
        text: "Three little words help you tell a story step by step. Primeiro means “first”, depois means “then” or “after that”, and no final means “in the end”. Put them at the start of the sentence, and your listener can follow you easily.",
        examples: [p("Primeiro fomos a Lisboa", "First we went to Lisbon"), p("Depois visitamos o Porto", "Then we visited Porto"), p("No final, voltamos para casa", "In the end, we went back home")],
      },
      {
        title: "Talking about the past: viajei, comeu, visitamos",
        text: "To say what happened, change the end of the verb. For -ar verbs like viajar: eu viajei (I traveled), ele or ela viajou (he or she traveled), nós viajamos (we traveled). For -er verbs like comer: eu comi (I ate), ele or ela comeu (he or she ate), nós comemos (we ate). The “we” form looks the same as today’s “we” form (visitamos), so words like ontem or “na viagem” show it is the past. Some common verbs are irregular: ir gives fui, foi, fomos. In casual talk you also hear “a gente viajou” for “we traveled”.",
        examples: [p("Eu viajei para Portugal", "I traveled to Portugal"), p("Comi muito", "I ate a lot"), p("Visitamos museus", "We visited museums"), p("Fui de avião", "I went by plane")],
      },
      {
        title: "Things that went wrong: perdi, atrasou, choveu",
        text: "The same past endings tell what went wrong. Perder (to lose) gives perdi (I lost). Atrasar (to be late) gives atrasou (it was delayed), used for the flight or the bus. Chover (to rain) gives choveu (it rained), with no person: just “choveu”. Notice “Perdi a mala”: Portuguese says “the suitcase” where English says “my suitcase”, because it is clear whose it is.",
        examples: [p("Perdi a mala", "I lost my suitcase"), p("O voo atrasou", "The flight was delayed"), p("Choveu o tempo todo", "It rained the whole time")],
      },
    ],
    sounds: [
      { word: "Viagem", tip: "The g before e sounds like the s in “measure”, and the end is a soft nasal sound, close to “ayn”: vee-A-zhayn." },
      { word: "Inesquecível", tip: "Stress the SEE, and the final l sounds like a w: ee-nes-keh-SEE-vew." },
      { word: "Atrasou", tip: "The s between vowels sounds like z, and ou at the end is a long o, stressed: a-tra-ZOH." },
    ],
    regional: [
      {
        en: "We traveled",
        spain: "Nós viajamos (or a gente viajou)",
        latam: "Nós viajámos",
        note: "In Portugal the past “we” form gets an accent to tell it apart from the present.",
      },
      { en: "I went by bus", spain: "Fui de ônibus", latam: "Fui de autocarro" },
      {
        en: "The flight was delayed",
        spain: "O voo atrasou",
        latam: "O voo atrasou-se",
        note: "Portugal puts the little word se after the verb; Brazil usually leaves it out.",
      },
      { en: "We took a lot of photos", spain: "Tiramos muitas fotos", latam: "Tirámos muitas fotografias", note: "“Foto” is understood in both countries." },
    ],
  },
  21: {
    intro: "Talking about your childhood: how things used to be, what you used to do, and how life is different now.",
    notes: [
      {
        title: "Eu era, eu tinha, eu morava",
        text: "To describe how things used to be, Portuguese uses a past form called the imperfeito. It paints the background: where you lived, what you had, what you were like. In Units 19 and 20 you used “fui” and “visitei” for one finished event, like a trip. Use “era”, “tinha” and “morava” for life back then. “Era” comes from ser, “tinha” from ter, and “morava” from morar. The same form works for eu, você, ele, ela and a gente, so “a casa era grande” uses “era” too. For weather back then, say “fazia”: “Fazia calor”.",
        examples: [p("Quando eu era pequena", "When I was little"), p("Eu tinha um cachorro", "I had a dog"), p("Eu morava numa cidade pequena", "I lived in a small town")],
      },
      {
        title: "-ar verbs: brincava, jogava",
        text: "For verbs ending in -ar, take off -ar and add -ava: brincar becomes brincava, jogar becomes jogava, morar becomes morava. It often means “used to”. Compare now and then: “Eu moro em São Paulo” (I live in São Paulo), “Eu morava em Londres” (I used to live in London). Two verbs mean “play”: brincar is how children play, and jogar is for a game or sport, like soccer.",
        examples: [p("Eu brincava na rua", "I used to play in the street"), p("Eu jogava futebol com meus primos", "I used to play soccer with my cousins"), p("Eu andava de bicicleta", "I used to ride a bike")],
      },
      {
        title: "A gente: “we” in everyday speech",
        text: "In Brazil, people usually say “a gente” for “we” when they talk. You already know it from “A gente se encontra no café”. It takes the same verb form as ele and ela, so there is nothing new to learn: “a gente visitava”, “a gente brincava”.",
        examples: [p("Todo domingo a gente visitava a minha avó", "Every Sunday we used to visit grandma"), p("A gente brincava muito", "We used to play a lot")],
      },
    ],
    sounds: [
      { word: "Tinha", tip: "In Brazil, “ti” sounds like “chee”, and nh is like the ny in “canyon”: CHEE-nya." },
      { word: "Cachorro", tip: "ch is a soft “sh”, and the double rr sounds like an English h. The final o is an “oo”: ka-SHOH-hoo." },
      { word: "Era", tip: "A single r between vowels is one quick tap, like the tt in American “better”: EH-ra." },
    ],
    regional: [
      { en: "A dog", spain: "Um cachorro", latam: "Um cão", note: "In Portugal, “cachorro” usually means a puppy." },
      {
        en: "We used to visit grandma",
        spain: "A gente visitava a minha avó",
        latam: "Nós visitávamos a avó",
        note: "Portugal uses “a gente” too, but “nós” is much more common there. Many Brazilians also say “a vó” for grandma.",
      },
      {
        en: "I lived in a small town",
        spain: "Eu morava numa cidade pequena",
        latam: "Eu vivia numa cidade pequena",
        note: "Both verbs work in both countries. “Morar” is the everyday choice in Brazil.",
      },
    ],
  },
  22: {
    intro: "Making phone calls, leaving messages, booking appointments, and asking politely at the post office and the bank.",
    notes: [
      {
        title: "O senhor / a senhora: the polite you",
        text: "With older people and with staff, such as receptionists, bank clerks and people on the phone at work, Brazilians often say o senhor (to a man) or a senhora (to a woman) instead of você. The verb stays exactly the same as with você: “Você tem…?” becomes “O senhor tem…?”. Before an older person’s first name, say dona for a woman and seu for a man: dona Marta, seu João. It sounds warm and respectful.",
        examples: [p("A senhora pode dar um recado?", "Can you pass on a message? (to a woman, politely)"), p("O senhor tem horário na segunda?", "Do you have a slot on Monday? (to a man, politely)"), p("Posso falar com a dona Marta?", "Can I speak to Ms. Marta?")],
      },
      {
        title: "Posso falar com…? and Pode…?",
        text: "Posso means “I can” or “Can I…?”. Pode means “Can you…?”, and it works with você, o senhor and a senhora. After them, use the basic form of the action word, the one ending in -ar, -er or -ir: falar, repetir, ligar. On the phone, say who you are with “Aqui é a…” (for a woman) or “Aqui é o…” (for a man), not “Eu sou…”.",
        examples: [p("Alô, aqui é a Ana Souza", "Hello, this is Ana Souza"), p("Pode falar mais devagar?", "Can you speak more slowly?"), p("Pode repetir, por favor?", "Can you repeat, please?")],
      },
      {
        title: "Marcar uma consulta: booking an appointment",
        text: "Marcar means to book or to set a time. Uma consulta is an appointment with a doctor, a dentist or another professional. Um horário is a free time slot. To change the appointment, add re- to the front: remarcar. To accept a time, say “… está bom”. To ask for another time, say “Pode ser…?”. Note that conta means both “the bill” (A conta, por favor) and “a bank account” (abrir uma conta).",
        examples: [p("Queria marcar uma consulta", "I would like to book an appointment"), p("Às dez horas está bom", "Ten o'clock is fine"), p("Pode ser às duas?", "Can it be at two?")],
      },
    ],
    sounds: [
      { word: "Falar", tip: "The r at the end of a word is very soft, like a light h, or almost silent: fa-LAH. Same in ligar (lee-GAH) and marcar (mar-KAH)." },
      { word: "Consulta", tip: "An l before another consonant sounds like a w: kon-SOOW-ta." },
      { word: "Pacote", tip: "At the end of a word, te sounds like chee and de like jee: pa-KO-chee, ESS-chee (este)." },
    ],
    regional: [
      { en: "Hello? (answering the phone)", spain: "Alô?", latam: "Estou? / Sim?", note: "Alô is the usual phone greeting in Brazil." },
      { en: "A cell phone (mobile phone)", spain: "Um celular", latam: "Um telemóvel" },
      {
        en: "Ask her to call me",
        spain: "Peça para ela me ligar",
        latam: "Peça-lhe para me ligar",
        note: "In Portugal, people often say “Peça-lhe” (lhe = to her) after the verb. In Brazil, people say “Peça para ela”.",
      },
      { en: "The ATM", spain: "O caixa eletrônico", latam: "O multibanco" },
      { en: "A package", spain: "Um pacote", latam: "Uma encomenda", note: "Pacote is understood in Portugal too." },
    ],
  },
  23: {
    intro: "Giving directions, polite instructions, advice and cooking steps.",
    notes: [
      {
        title: "Commands with você: vire, pegue, espere",
        text: "To tell someone what to do, Brazilians use a special verb form that goes with você. For verbs ending in -ar, the end changes to -e: virar → vire (turn), esperar → espere (wait), falar → fale (speak). For verbs ending in -er or -ir, the end changes to -a: beber → beba (drink). Some verbs change their spelling to keep the same sound: pegar → pegue (take), colocar → coloque (put), ficar → fique (stay). One is irregular: ir → vá (go). With friends, many Brazilians also say “vira”, “espera” or “senta” in casual talk. Both are fine.",
        examples: [p("Vire à direita na esquina", "Turn right at the corner"), p("Pegue a segunda rua", "Take the second street"), p("Espere um momento", "Wait a moment"), p("Vá ao médico", "Go to the doctor")],
      },
      {
        title: "Deveria + infinitive: you should",
        text: "To give advice gently, say “Você deveria” and then the basic form of a verb (the infinitive, ending in -ar, -er or -ir). It means “you should”. Put não before deveria for “you shouldn't”. The same word works for him or her: “Ele deveria…”, “Ela deveria…”. A command like “Beba mais água” is more direct, but between friends it still sounds warm.",
        examples: [p("Você deveria dormir mais", "You should sleep more"), p("Você não deveria trabalhar tanto", "You shouldn't work so much"), p("Ele deveria ir ao médico", "He should go to the doctor"), p("Beba mais água", "Drink more water")],
      },
      {
        title: "Cooking words: corte, misture, coloque",
        text: "Recipes use the same command forms: cortar → corte (cut), misturar → misture (mix), colocar → coloque (put, add), lavar → lave (wash). Learn each food with its article: a cebola (the onion), o sal (the salt), os ovos (the eggs), os tomates (the tomatoes). “In the oven” is no forno, because em + o = no.",
        examples: [p("Corte a cebola", "Cut the onion"), p("Misture os ovos", "Mix the eggs"), p("Coloque no forno por vinte minutos", "Put it in the oven for twenty minutes")],
      },
    ],
    sounds: [
      { word: "Pegue", tip: "The u is silent. It is only there to keep the g hard, like in “go”. The final e sounds like “ee”: PEH-gee." },
      { word: "Vinte", tip: "In Brazil, t before an “ee” sound becomes “ch”, and the n makes the vowel nasal: VEEN-chee." },
      { word: "Rua", tip: "An r at the start of a word sounds like an English h: HOO-a." },
    ],
    regional: [
      {
        en: "Turn left (to a friend)",
        spain: "Vire à esquerda (or casual: Vira à esquerda)",
        latam: "Vira à esquerda",
        note: "In Portugal, friends use tu, so they say “vira”. In Brazil, “vire” goes with você, and many people say “vira” casually too.",
      },
      {
        en: "Take the second street",
        spain: "Pegue a segunda rua",
        latam: "Vire na segunda rua",
        note: "Pegar (to take) is everywhere in Brazil. In Portugal, people don't use pegar for streets. They say “Vire na segunda rua”, and they use apanhar for buses and trains.",
      },
      {
        en: "You should sleep more",
        spain: "Você deveria dormir mais",
        latam: "Devias dormir mais",
        note: "In Portugal, people often say “devia” or “devias” instead of “deveria”.",
      },
      { en: "Put it in the oven", spain: "Coloque no forno", latam: "Ponha no forno", note: "Brazilians say “ponha” too, but “coloque” is more common." },
    ],
  },
  24: {
    intro: "Giving your opinion, agreeing and disagreeing, and comparing things.",
    notes: [
      {
        title: "Acho que + your opinion",
        text: "To give your opinion, start with “Eu acho que” (I think that), then say the idea: “Eu acho que é uma boa ideia.” The “que” is needed in Portuguese, even when English drops “that”. For short answers, say “Acho que sim” (I think so) or “Acho que não” (I don't think so). To ask someone, say “O que você acha?” (What do you think?). For something that is over, like a movie, use the past: “O que você achou do filme?” Many people answer with “Eu gostei muito do filme”, where do = de + o.",
        examples: [p("Eu acho que é uma boa ideia", "I think it's a good idea"), p("Eu acho que não", "I don't think so"), p("O que você achou do filme?", "What did you think of the movie?")],
      },
      {
        title: "Melhor and pior: better and worse",
        text: "To compare most words, use mais + the word + que: “O ônibus é mais lento que o metrô” (The bus is slower than the subway), “O táxi é mais caro que o ônibus”. But bom (good) and ruim (bad) have their own words: melhor (better) and pior (worse). Never say “mais bom”. Melhor and pior are the same for masculine and feminine: “Este é melhor”, “Esta é melhor”. You will also hear “do que” instead of “que”: “mais lento do que o metrô”. Both are right.",
        examples: [p("Este é melhor que aquele", "This one is better than that one"), p("Este é pior", "This one is worse"), p("É mais tranquila que São Paulo", "It's quieter than São Paulo")],
      },
      {
        title: "Concordo, não concordo: agreeing and disagreeing",
        text: "“Concordo” means “I agree”. To say who you agree with, add com: “Concordo com você.” To disagree, put não before the verb: “Não concordo.” Other easy answers: “Também acho” (I think so too), “Você tem razão” (You're right) and “Depende” (It depends). You can join them with your reason: “Concordo, é melhor.”",
        examples: [p("Concordo com você", "I agree with you"), p("Não concordo", "I don't agree"), p("Você tem razão", "You're right")],
      },
    ],
    sounds: [
      { word: "Acho", tip: "ch sounds like English sh, and the final o sounds like “oo”: A-shoo." },
      { word: "Melhor", tip: "lh sounds like the lli in “million”: meh-LYOR. The same sound is in “mulher”." },
      {
        word: "Não",
        tip: "A nasal sound: say “now” through your nose, with no n at the end. The same nasal sound is in “São” and “razão”: ha-ZOW, through your nose.",
      },
    ],
    regional: [
      { en: "I think…", spain: "Eu acho que…", latam: "Eu acho que…", note: "Both countries say “Eu acho que…” and “Acho que…”. Both are correct." },
      { en: "The bus", spain: "O ônibus", latam: "O autocarro" },
      { en: "The subway", spain: "O metrô", latam: "O metro", note: "Same word, but Brazil stresses the end (meh-TROH) and Portugal the start (MEH-troo)." },
      {
        en: "That's cool!",
        spain: "Que legal!",
        latam: "Que fixe!",
        note: "“Que legal” is everywhere in Brazil; in Portugal “legal” mostly means “legal” (allowed by law).",
      },
    ],
  },
  25: {
    intro: "How to keep a conversation going: asking someone to repeat, describing a word you don't know, and saying what is happening right now.",
    notes: [
      {
        title: "Pode repetir? Não entendi",
        text: "When you get lost, just say so. Brazilians are happy to help. “Não entendi” means “I didn't understand”. Add “Desculpe” (Sorry) to sound polite. Then ask: “Pode repetir, por favor?” (Can you repeat that, please?) or “Fale mais devagar, por favor” (Speak more slowly, please). “Pode…?” means “Can you…?” and works for many requests: “Pode falar mais alto?” (Can you speak louder?).",
        examples: [p("Desculpe, não entendi", "Sorry, I didn't understand"), p("Pode repetir, por favor?", "Can you repeat that, please?"), p("Fale mais devagar, por favor", "Speak more slowly, please")],
      },
      {
        title: "Talking around a word",
        text: "Don't know a word? Describe it. Use “É uma coisa para…” (It's a thing for…) for objects, “É um lugar para…” (It's a place for…) for places, and “É uma pessoa que…” (It's a person who…) for people. After “para”, use the basic form of the verb: abrir, comprar. You can also point and ask: “Como se diz isso em português?” (How do you say this in Portuguese?) or “Como se chama isso?” (What is this called?). And while you think, “Deixa eu pensar” (Let me think) or “Um momento” (One moment) buys you time.",
        examples: [p("É uma coisa para abrir garrafas", "It's a thing for opening bottles"), p("É um lugar para comprar remédios", "It's a place for buying medicine"), p("Como se diz isso em português?", "How do you say this in Portuguese?")],
      },
      {
        title: "Estar + -ndo: what is happening now",
        text: "To say what someone is doing right now, use estar (estou, está, estão) and a verb ending in -ndo. Take the basic verb and swap the final r for -ndo: correr becomes correndo, conversar becomes conversando, ler becomes lendo. You already know one: “Está chovendo” (It's raining). Brazilians use this all the time, just like “-ing” in English.",
        examples: [p("Ele está correndo", "He's running"), p("Elas estão conversando", "They're talking"), p("O que você está fazendo?", "What are you doing?")],
      },
    ],
    sounds: [
      { word: "Entendi", tip: "In Brazil, “di” at the end sounds like “jee”: en-ten-JEE. The first part goes through the nose." },
      { word: "Coisa", tip: "An s between two vowels sounds like z: KOY-za." },
      { word: "Correndo", tip: "The double r sounds like an English h, and -ndo sounds like “doo”: ko-HEN-doo." },
    ],
    regional: [
      {
        en: "He's running",
        spain: "Ele está correndo",
        latam: "Ele está a correr",
        note: "Brazil uses the -ndo form; Portugal usually says estar a + the basic verb.",
      },
      {
        en: "I didn't understand",
        spain: "Não entendi",
        latam: "Não percebi",
        note: "Both countries understand “Não entendi”, but in Portugal “Não percebi” is very common.",
      },
      { en: "Let me think", spain: "Deixa eu pensar", latam: "Deixa-me pensar", note: "“Deixa eu pensar” is relaxed everyday Brazilian speech." },
    ],
  },
};

export const phraseNotes: Record<string, string> = {};
