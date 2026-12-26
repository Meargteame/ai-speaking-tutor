import type { Guide, Phrase } from "@/lib/course/types";

/*
 * The unit guidebooks: the grammar and sounds behind each unit's phrases, in
 * a few short notes, and what changes between Spain and Latin America. The
 * course teaches the Spanish of Spain. Written by hand, no AI.
 *
 * `phraseNotes` are one-line "Good to know" notes for single phrases that
 * hide a trap. Lessons show them next to the phrase, and a wrong answer
 * involving the phrase shows them again.
 */


const p = (es: string, en: string): Phrase => ({ es, en });

export const guides: Record<number, Guide> = {
  1: {
    intro: "Greetings, your name, where you’re from and how you are.",
    notes: [
      {
        title: "Encantado or encantada?",
        text: "Some words change their ending to match the person they describe. A man says “encantado”, a woman says “encantada”. The same goes for how you feel: a man is “cansado”, a woman “cansada”. The lessons show the -a forms; use the one that fits you.",
        examples: [p("Encantado", "Pleased to meet you (said by a man)"), p("Encantada", "Pleased to meet you (said by a woman)"), p("Estoy cansado", "I am tired (a man)"), p("Estoy cansada", "I am tired (a woman)")],
      },
      {
        title: "Soy or estoy?", show: [0, 2],
        text: "Spanish has two verbs for “to be”. Use “soy” (from ser) for who you are and where you’re from. Use “estoy” (from estar) for how you are right now.",
        examples: [p("Soy Carlos", "I am Carlos"), p("Soy de Kenia", "I am from Kenya"), p("Estoy bien", "I am well"), p("Estoy cansada", "I am tired")],
      },
      {
        title: "Tú: “you” for friends",
        text: "“¿Cómo te llamas?” and “¿Y tú?” use tú, the friendly “you”, for friends, children and people your age. With older strangers, or anywhere formal, Spanish uses usted: “¿Cómo se llama?”, “¿Y usted?”. You’ll meet usted properly at the café.",
        examples: [p("¿Y tú?", "And you? (to a friend)"), p("¿Y usted?", "And you? (polite)"), p("¿Cómo se llama?", "What is your name? (polite)")],
      },
      {
        title: "Questions start upside down", show: [0, 2],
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
      { en: "Bye", spain: "Hasta luego", latam: "Adiós / Nos vemos", note: "In Spain, “hasta luego” is an everyday goodbye, even if you won’t see the person later." },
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
        text: "Staff in cafés and shops often speak to you with usted, the polite “you”, and it’s polite to use it back. In Spain many waiters use tú too (“¿Qué quieres?”). “¿Qué desea?” (What would you like?), “Aquí tiene” (Here you are) and “Quédese con el cambio” (Keep the change) are all usted forms. To a friend you’d say “Aquí tienes” and “Quédate con el cambio”.",
        examples: [p("Aquí tiene", "Here you are (polite)"), p("Aquí tienes", "Here you are (to a friend)"), p("Quédese con el cambio", "Keep the change (polite)")],
      },
      {
        title: "Es or son for prices?",
        text: "“¿Cuánto es?” asks for the total. The answer uses son for more than one euro, because euros are plural: “Son seis euros”. For one euro: “Es un euro”. “Cuesta” means “it costs”: “Cuesta dos euros”. For more than one thing, say “cuestan”: “Los cafés cuestan seis euros”.",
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
        text: "To say where a place or thing is, Spanish uses estar: “¿Dónde está la estación?”, “Está cerca”. Even a building that never moves “está” somewhere.",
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
  4: {
    intro: "Buying fruit, bread and cheese, understanding prices and finishing your order.",
    notes: [
      {
        title: "El, la, los, las",
        text: "For more than one thing, add -s to a noun that ends in a vowel: tomate becomes tomates. The word for “the” changes too. Masculine: el tomate, los tomates. Feminine: la manzana, las manzanas. So “los” and “las” are just the plural of “el” and “la”.",
        examples: [p("Los tomates", "The tomatoes"), p("Las manzanas", "The apples"), p("Las naranjas", "The oranges")],
      },
      {
        title: "A kilo of, a little of: de", show: [0, 2],
        text: "De means “of”. Use it to say how much you want: “un kilo de tomates” (a kilo of tomatoes), “una barra de pan” (a loaf of bread), “un poco de queso” (a little cheese). For half, say “medio kilo”. There is no word for “a” before medio.",
        examples: [p("Un kilo de tomates", "A kilo of tomatoes"), p("Medio kilo de naranjas", "Half a kilo of oranges"), p("Un poco de queso", "A little cheese")],
      },
      {
        title: "¿Tiene…? Do you have…?",
        text: "Spanish has no extra word like “do” for questions. Just say the words and let your voice rise: “¿Tiene pan?” (Do you have bread?). Tiene is the polite usted form, right for a stallholder. To a friend you’d say “¿Tienes pan?”",
        examples: [p("¿Tiene pan?", "Do you have bread? (polite)"), p("¿Tienes pan?", "Do you have bread? (to a friend)"), p("Sí, claro", "Yes, of course")],
      },
      {
        title: "Prices: numbers and euros",
        text: "The first ten numbers: uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez. Before a thing, uno becomes un: “un euro”. For a price, say the euros, then the cents: “un euro cincuenta”, or “cuatro euros con cincuenta”. With more than one euro, start with son: “Son ocho euros”.",
        examples: [p("Uno, dos, tres", "One, two, three"), p("Un euro cincuenta", "One euro fifty"), p("Son ocho euros", "That is eight euros")],
      },
    ],
    sounds: [
      { word: "Naranjas", tip: "j is a breathy sound from the back of the throat, like a strong h: na-RAN-has." },
      { word: "Barra", tip: "rr is a rolled r: let the tip of your tongue tap several times, fast, on the ridge just behind your top teeth: BA-rra." },
      { word: "Gracias", tip: "In Spain, c before i or e sounds like the “th” in “think”: GRA-thias." },
    ],
    regional: [
      { en: "Tomatoes", spain: "Tomates", latam: "Tomates (jitomates in Mexico)", note: "In Mexico, “tomate” often means a green tomatillo." },
      {
        en: "Half a kilo",
        spain: "Medio kilo",
        latam: "Medio kilo (una libra in some countries)",
        note: "In places like Colombia, people often buy by the libra, about half a kilo.",
      },
      {
        en: "What can I get you?",
        spain: "¿Qué le pongo?",
        latam: "¿Qué le doy? / ¿Qué va a llevar?",
        note: "Stallholders in Spain say “¿Qué le pongo?” all the time; it is friendly and polite.",
      },
    ],
  },
  5: {
    intro: "Saying the day and the time, and making a plan with a friend.",
    notes: [
      {
        title: "Days, today and tomorrow", show: [1, 2],
        text: "To say “on Monday”, just put el before the day: el lunes, el sábado. There is no extra word for “on”. Days are written with a small letter. To say what day it is, drop the el: “Hoy es lunes”. Watch out for mañana: on its own it means “tomorrow”, but la mañana is “the morning”. So “por la mañana” is “in the morning”.",
        examples: [p("El sábado", "On Saturday"), p("Hoy es lunes", "Today is Monday"), p("Mañana por la mañana", "Tomorrow morning")],
      },
      {
        title: "Es la una, son las dos",
        text: "For one o’clock, use es la, because there is only one hour: “Es la una”. For every other hour, use son las, because there is more than one: “Son las dos”, “Son las cinco”. Add y media for half past. To say “at” a time, use a: “A las ocho”, “A la una”.",
        examples: [p("Es la una", "It is one o'clock"), p("Son las cinco y media", "It is half past five"), p("A las ocho", "At eight o'clock")],
      },
      {
        title: "“Shall we…?” with -amos",
        text: "Verbs ending in -amos mean “we”: tomamos (we have, for food and drink), quedamos (we meet). Ask them as a question and they become a friendly suggestion: “¿Tomamos un café?” means “Shall we have a coffee?”. Quedar is the everyday word for meeting up with friends. One more thing: a woman says “Estoy ocupada” and a man says “Estoy ocupado”, just like cansada and cansado.",
        examples: [p("¿Tomamos un café?", "Shall we have a coffee?"), p("¿Quedamos mañana?", "Shall we meet tomorrow?"), p("Estoy ocupado", "I am busy (said by a man)")],
      },
    ],
    sounds: [
      { word: "Hoy", tip: "The h is always silent in Spanish. Just say OY, like the start of “oyster”." },
      { word: "Mañana", tip: "ñ sounds like the “ny” in “canyon”: ma-NYA-na." },
      { word: "Cinco", tip: "In Spain, c before i or e sounds like the “th” in “thin”: THIN-co. The second c is a hard k." },
    ],
    regional: [
      { en: "Okay", spain: "Vale", latam: "Está bien (dale in Argentina)", note: "You will hear vale all the time in Spain. Outside Spain it sounds very Spanish." },
      {
        en: "Shall we meet?",
        spain: "¿Quedamos?",
        latam: "¿Nos vemos?",
        note: "Quedar for meeting up is mostly used in Spain. “¿Nos vemos mañana?” is understood everywhere.",
      },
      {
        en: "Five",
        spain: "Cinco (with a “th” sound)",
        latam: "Cinco (with an “s” sound)",
        note: "Same word. In Latin America and parts of southern Spain, c before i or e sounds like s.",
      },
    ],
  },
  6: {
    intro: "Checking in, choosing a room, asking about the hotel and reporting a problem.",
    notes: [
      {
        title: "Hay: there is, there are",
        text: "“Hay” means both “there is” and “there are”. It never changes. Ask a question just by raising your voice at the end: “¿Hay wifi?” (Is there wifi?). Put “no” in front to say something is missing: “No hay agua caliente” (There is no hot water). The h is silent, so “hay” sounds like the English word “eye”.",
        examples: [p("¿Hay wifi?", "Is there wifi?"), p("No hay agua caliente", "There is no hot water")],
      },
      {
        title: "Tengo or tiene?", show: [0, 2],
        text: "A verb ending in -o often means “I”: tengo (I have), necesito (I need). You already know quiero, pago, vivo and hablo. When you talk to the receptionist, use the polite usted form, which often ends in -e: “¿Tiene una habitación?” (Do you have a room?), “¿Puede ayudarme?” (Can you help me?).",
        examples: [p("Tengo una reserva", "I have a booking"), p("Necesito una toalla", "I need a towel"), p("¿Tiene una habitación?", "Do you have a room? (polite)")],
      },
      {
        title: "Saying something doesn't work",
        text: "To make a sentence negative, put “no” just before the verb. “Funciona” means “it works”, so “no funciona” means “it doesn't work”. Name the thing first, then say “no funciona”: “La ducha no funciona”. If you don't know the word, point and say “No funciona”.",
        examples: [p("No funciona", "It does not work"), p("La ducha no funciona", "The shower does not work"), p("El aire acondicionado no funciona", "The air conditioning does not work")],
      },
    ],
    sounds: [
      { word: "Reserva", tip: "An r at the start of a word is a strong roll, like a purring cat: rre-SER-va." },
      { word: "Habitación", tip: "The h is silent. In Spain “ci” sounds like the “th” in “think”, and the accent puts the stress at the end: a-bi-ta-THYON." },
      { word: "Llave", tip: "ll sounds like y, and v sounds much like a soft b: YA-be." },
    ],
    regional: [
      { en: "A booking", spain: "Una reserva", latam: "Una reserva (una reservación in Mexico)" },
      { en: "The elevator", spain: "El ascensor", latam: "El ascensor (el elevador in Mexico)" },
      {
        en: "The first floor",
        spain: "La primera planta",
        latam: "El primer piso",
        note: "In Spain the ground floor is “la planta baja”, so “la primera planta” is one floor up. In much of Latin America “el primer piso” can mean the ground floor.",
      },
      { en: "The shower", spain: "La ducha", latam: "La ducha (la regadera in Mexico)" },
      {
        en: "Wifi",
        spain: "El wifi, said “WEE-fee” (often almost “GWEE-fee”)",
        latam: "El wifi, said “WHY-fy”",
        note: "Spaniards usually say it the Spanish way. In Latin America it often sounds like English.",
      },
    ],
  },
  7: {
    intro: "Your family, ages, partners and children, and introducing your friends.",
    notes: [
      {
        title: "Mi, tu, su: my, your, his and her", show: [0, 2],
        text: "Mi means “my”: mi madre, mi hermano. To a friend, “your” is tu, with no accent (tú with an accent means “you”). Su means “his”, “her”, or the polite “your”, so su madre can be his mother or her mother. For more than one thing, add -s: mis hijos, tus hermanos. Careful with hermanos: it means brothers, or brothers and sisters together. “Tengo dos hermanos” can be two brothers, or a brother and a sister. Hijos (children) and padres (parents) work the same way.",
        examples: [p("Mi hermano", "My brother"), p("¿Y tu hermano?", "And your brother?"), p("Su madre", "His mother, or her mother"), p("Mis hijos", "My children")],
      },
      {
        title: "Tengo treinta años: tener for age",
        text: "In Spanish you don’t “be” thirty: you “have” thirty years. “Tengo treinta años” means “I am thirty years old”. Ask a friend “¿Cuántos años tienes?”. The tens are diez, veinte, treinta, cuarenta, cincuenta, sesenta, setenta, ochenta and noventa, and 100 is cien. From 31 on, join them with y: treinta y uno, sesenta y cinco. From 16 to 29 a number is one word: dieciocho, veinticinco.",
        examples: [p("Tengo treinta años", "I am thirty years old"), p("Mi hermana tiene veinte años", "My sister is twenty years old"), p("Mi padre tiene sesenta y cinco años", "My father is sixty-five years old")],
      },
      {
        title: "Este es, esta es: introducing someone",
        text: "To introduce a man, say “Este es…”; to introduce a woman, “Esta es…”. Friend changes too: amigo for a man, amiga for a woman. Married and single work the same way: a woman says “Estoy casada” or “Estoy soltera”, a man says “Estoy casado” or “Estoy soltero”. Spanish usually uses estar for being married, though you will also hear “Soy soltera”.",
        examples: [p("Este es mi amigo Luis", "This is my friend Luis"), p("Esta es mi amiga Marta", "This is my friend Marta"), p("Estoy casado", "I am married (said by a man)")],
      },
    ],
    sounds: [
      { word: "Hermano", tip: "The h is silent: er-MA-no." },
      { word: "Años", tip: "ñ sounds like the “ny” in “canyon”: A-nyos. Don’t drop the wave: “anos” is a different, rude word." },
      { word: "Hijos", tip: "The h is silent, and j is a breathy sound from the back of the throat: EE-hos." },
    ],
    regional: [
      { en: "My husband", spain: "Mi marido", latam: "Mi esposo" },
      {
        en: "My wife",
        spain: "Mi mujer",
        latam: "Mi esposa",
        note: "In Spain “mi mujer” is the everyday way to say it. In much of Latin America “mi esposa” is more usual.",
      },
      {
        en: "This is my friend",
        spain: "Este es mi amigo",
        latam: "Este es mi amigo / Él es mi amigo",
        note: "In Latin America you will often hear “Él es…” or “Ella es…” to introduce someone.",
      },
    ],
  },
  8: {
    intro: "Your job, where you work or study, your contact details and your working day.",
    notes: [
      {
        title: "Soy profesora: no “a” before a job",
        text: "English says “I am a teacher”, but Spanish leaves out the “a”: “Soy profesora”, “Mi marido es médico”. Many jobs change for men and women: profesor and profesora, camarero and camarera, médico and médica. Most jobs ending in -e or -ista stay the same: estudiante, periodista. The lessons use profesora because you are Ana; a man says “Soy profesor”.",
        examples: [p("Soy profesora", "I am a teacher"), p("Soy profesor", "I am a teacher (said by a man)"), p("Mi hermano es camarero", "My brother is a waiter")],
      },
      {
        title: "Trabajo, trabajas: verbs ending in -ar",
        text: "Most Spanish verbs end in -ar: trabajar (to work), estudiar (to study), terminar (to finish). For “I”, change -ar to -o: trabajo, estudio, termino. For “you” (a friend), change it to -as: trabajas, estudias. A few verbs also change in the middle: empezar (to start) gives empiezo and empiezas.",
        examples: [p("Trabajo en una oficina", "I work in an office"), p("¿Dónde trabajas?", "Where do you work?"), p("Empiezo a las nueve", "I start at nine")],
      },
      {
        title: "Phone numbers and emails", show: [0, 2],
        text: "The numbers 0 to 9 are cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve. Spaniards often say a phone number in small groups, but you can always say it one digit at a time: seis, uno, dos… Start with “es el”: “Mi número es el seis, uno, dos…”. In an email address, @ is “arroba” and a dot is “punto”. If you don’t catch a name or a street, ask “¿Cómo se escribe?”.",
        examples: [p("¿Cuál es tu número de teléfono?", "What is your phone number?"), p("Te doy mi número", "Let me give you my number"), p("¿Cómo se escribe?", "How do you spell it?"), p("Cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve", "Zero, one, two, three, four, five, six, seven, eight, nine")],
      },
    ],
    sounds: [
      { word: "Trabajo", tip: "j is a breathy sound from the back of the throat, like a strong h: tra-BA-ho." },
      { word: "Oficina", tip: "In Spain “ci” sounds like the “th” in “think”: o-fi-THI-na." },
      { word: "Dirección", tip: "The first c is a k; in Spain the second sounds like “th”: di-rek-THION." },
    ],
    regional: [
      { en: "A waiter", spain: "Un camarero", latam: "Un mesero (un mozo in Argentina)" },
      { en: "A mobile phone", spain: "Un móvil", latam: "Un celular", note: "In Spain you give “mi número de móvil”; in Latin America “mi número de celular”." },
      { en: "A computer", spain: "Un ordenador", latam: "Una computadora (un computador in some countries)" },
    ],
  },
  9: {
    intro: "What people look like, what they are like, and how they feel today.",
    notes: [
      {
        title: "Es or está?",
        text: "Use es (from ser) for what someone is like: their looks and their character. Use está (from estar) for how someone feels right now. So “Es simpática” means she is a nice person, and “Está triste” means she is sad at the moment. The questions work the same way: “¿Cómo es tu hermano?” asks what he is like, and “¿Cómo está tu madre?” asks how she is today.",
        examples: [p("Es muy simpática", "She is very nice"), p("Está triste", "She is sad"), p("¿Cómo es tu hermano?", "What is your brother like?"), p("¿Cómo está tu madre?", "How is your mother?")],
      },
      {
        title: "Alto, alta, altos: describing words match",
        text: "Describing words match the person. For a man: alto, moreno, serio, trabajador. For a woman: alta, morena, seria, trabajadora. For more than one person, add -s (altos, altas), or -es after a consonant (trabajadores, jóvenes). Words ending in -e, and words like joven, are the same for a man or a woman: triste, inteligente, joven. Careful: simpático means nice or friendly, not “sympathetic”.",
        examples: [p("Es alto", "He is tall"), p("Es baja", "She is short"), p("Es trabajador", "He is hard-working")],
      },
      {
        title: "Tiene el pelo largo; muy and un poco", show: [0, 2],
        text: "For hair and eyes, Spanish uses tener with el or los: “Tiene el pelo largo”, “Tiene los ojos azules”. For glasses, use llevar (to wear): “Lleva gafas”. Make a word stronger with muy (very), or softer with un poco (a bit). Un poco sounds kinder before something negative: “Es un poco serio”.",
        examples: [p("Tiene el pelo largo", "She has long hair"), p("Lleva gafas", "She wears glasses"), p("Es un poco serio", "He is a bit serious")],
      },
    ],
    sounds: [
      { word: "Ojos", tip: "j is a breathy sound from the back of the throat: O-hos." },
      { word: "Azules", tip: "In Spain z sounds like the “th” in “think”: a-THU-les." },
      { word: "Simpática", tip: "The accent shows the stress: sim-PÁ-ti-ca." },
    ],
    regional: [
      { en: "Glasses", spain: "Gafas", latam: "Lentes (anteojos in Argentina)" },
      { en: "Angry", spain: "Enfadado", latam: "Enojado", note: "Spaniards understand “enojado”, but they say “enfadado”." },
      {
        en: "Dark-haired",
        spain: "Moreno",
        latam: "Moreno (morocho in Argentina)",
        note: "In Spain “moreno” usually means dark-haired, or tanned after the summer. In parts of Latin America it more often describes dark skin.",
      },
    ],
  },
  10: {
    intro: "The rooms in your home, what it is like, where things are, and renting an apartment.",
    notes: [
      {
        title: "Hay or está?",
        text: "Use hay (there is, there are) to say that something exists, usually with un, una or a number: “Hay un sofá en el salón”. Use está to say where a particular thing is, usually with el or la: “El sofá está en el salón”. For more than one thing, está becomes están: “¿Dónde están mis llaves?”.",
        examples: [p("Hay un sofá en el salón", "There is a sofa in the living room"), p("El sofá está en el salón", "The sofa is in the living room"), p("¿Dónde están mis llaves?", "Where are my keys?")],
      },
      {
        title: "Encima de, debajo de, al lado de",
        text: "These place words all end in de: encima de (on top of), debajo de (under), al lado de (next to). Before el, de and el join into del: “al lado del sofá”, “cerca del metro”. With la, nothing changes: “debajo de la cama”.",
        examples: [p("Encima de la mesa", "On top of the table"), p("Al lado del sofá", "Next to the sofa"), p("¿Está cerca del metro?", "Is it near the metro?")],
      },
      {
        title: "Piso, casa and habitación",
        text: "In Spanish towns most people live in a piso (an apartment). A casa is a house, but casa also means home: “Trabajo en casa”. A habitación is a room, but in an apartment ad it usually means a bedroom: “un piso de dos habitaciones” has two bedrooms. Describe your home with es (es grande, es luminoso), but say where it is with está: “Está en el centro”.",
        examples: [p("Vivo en un piso", "I live in an apartment"), p("Es muy luminoso", "It is very bright"), p("Está en el centro", "It is in the center")],
      },
    ],
    sounds: [
      { word: "Cocina", tip: "The first c is a hard k; in Spain “ci” sounds like “th”: co-THI-na." },
      { word: "Debajo", tip: "j is a breathy sound from the back of the throat: de-BA-ho." },
      { word: "Alquiler", tip: "qu is a hard k and the u is silent: al-ki-LER." },
    ],
    regional: [
      { en: "An apartment", spain: "Un piso", latam: "Un departamento (un apartamento in some countries)" },
      { en: "The bedroom", spain: "El dormitorio, la habitación", latam: "El cuarto (la recámara in Mexico)" },
      { en: "The living room", spain: "El salón", latam: "La sala" },
    ],
  },
  11: {
    intro: "Your morning and evening, how often you do things, and the order of your day.",
    notes: [
      {
        title: "Me levanto: verbs with me",
        text: "Some verbs take me when you do them to yourself: levantarse (to get up), ducharse (to take a shower), vestirse (to get dressed), acostarse (to go to bed). The me goes just before the verb: “Me levanto”, “Me ducho”. When you ask a friend, me becomes te: “¿A qué hora te levantas?”.",
        examples: [p("Me levanto a las siete", "I get up at seven"), p("Me ducho", "I take a shower"), p("¿A qué hora te levantas?", "What time do you get up?")],
      },
      {
        title: "Vuelvo, me acuesto, salgo: verbs that change",
        text: "Some verbs change in the middle when you say “I”: volver (to go back) gives vuelvo, acostarse gives me acuesto, vestirse gives me visto. You met empiezo in Unit 8. Salir (to leave, to go out) adds a g: salgo. And ver (to see, to watch) gives veo. And a + el becomes al: “Voy al trabajo” (but “Voy a la estación”).",
        examples: [p("Vuelvo a casa", "I go back home"), p("Me acuesto tarde", "I go to bed late"), p("Salgo de casa a las ocho", "I leave the house at eight")],
      },
      {
        title: "Siempre, nunca, a veces; and Spanish meal times", show: [0, 2],
        text: "Words for how often usually go before the verb: “Siempre desayuno en casa”, “Nunca veo la tele”. Nunca can also go after the verb, but then you need no in front: “No veo nunca la tele”. Spain eats late: lunch is around two and dinner around nine or ten. Comer means “to eat”, and also “to have lunch”: “Como a las dos”.",
        examples: [p("Siempre desayuno en casa", "I always have breakfast at home"), p("Nunca veo la tele", "I never watch TV"), p("Como a las dos", "I have lunch at two")],
      },
    ],
    sounds: [
      { word: "Levanto", tip: "v sounds like a soft b: le-BAN-to." },
      { word: "Ceno", tip: "In Spain “ce” sounds like the “th” in “think”: THEH-no." },
      { word: "Acuesto", tip: "“cue” sounds like the “kwe” in “quest”: a-KWES-to." },
    ],
    regional: [
      { en: "Lunch", spain: "La comida (comer)", latam: "El almuerzo (almorzar)", note: "In Spain “la comida” is lunch, the main meal of the day, at about two." },
      { en: "To take a shower", spain: "Ducharse", latam: "Ducharse (bañarse in Mexico)" },
      { en: "To watch TV", spain: "Ver la tele", latam: "Ver la tele (mirar tele in Argentina)" },
    ],
  },
  12: {
    intro: "Saying what you like, agreeing and disagreeing, hobbies and invitations.",
    notes: [
      {
        title: "Me gusta, me gustan",
        text: "Spanish says what you like the other way round: “me gusta” means “it pleases me”. Use “me gusta” with one thing or with a verb: “Me gusta el cine”, “Me gusta leer”. Use “me gustan” with more than one thing: “Me gustan los deportes”. Put “no” in front for “don’t”: “No me gusta cocinar”. To ask a friend, change me to te: “¿Te gusta bailar?”. “Me encanta” (I love) works the same way.",
        examples: [p("Me gusta leer", "I like reading"), p("Me gustan los deportes", "I like sports"), p("¿Te gusta bailar?", "Do you like dancing?")],
      },
      {
        title: "Me too, me neither",
        text: "When a friend says what they like, agree with “A mí también” (me too). When they say what they don’t like, agree with “A mí tampoco” (me neither). To disagree, say the opposite: “A mí no” after a yes, “A mí sí” after a no. Then ask back: “¿Y a ti?”. Mí has an accent here; without one, mi means “my”.",
        examples: [p("A mí también", "Me too"), p("A mí tampoco", "Me neither"), p("A mí sí", "I do (like it)")],
      },
      {
        title: "Jugar, tocar, hacer",
        text: "English “play” is two Spanish verbs. Games and sports use jugar a: “Juego al fútbol” (a + el becomes al). Instruments use tocar: “Toco la guitarra”. For exercise in general, Spanish says “I do sport”: “Hago deporte”. And sé + a verb says you know how to do something: “Sé nadar” (I can swim).",
        examples: [p("Juego al fútbol", "I play soccer"), p("Toco la guitarra", "I play the guitar"), p("Sé nadar", "I can swim")],
      },
    ],
    sounds: [
      { word: "Guitarra", tip: "The u after g is silent, so “gui” sounds like the “gi” in “give”. Then a rolled rr: gi-TA-rra." },
      { word: "Gimnasio", tip: "g before i is the breathy throat sound of j, like a strong h: him-NA-sio." },
      { word: "Me encantaría", tip: "The accent puts the stress on the í, and the í and the a are two beats: en-can-ta-RÍ-a." },
    ],
    regional: [
      {
        en: "Cool!",
        spain: "¡Qué guay!",
        latam: "¡Qué chévere! in Colombia and Venezuela, ¡qué padre! in Mexico, ¡qué bacán! in Chile and Peru",
        note: "“Guay” is very Spanish. People in Latin America understand it but don’t say it.",
      },
      { en: "Soccer", spain: "El fútbol", latam: "El fútbol (el futbol in Mexico, stressed at the end)" },
      { en: "The swimming pool", spain: "La piscina", latam: "La piscina (la alberca in Mexico, la pileta in Argentina)" },
    ],
  },
  13: {
    intro: "The weather, the seasons and months, dates and birthdays.",
    notes: [
      {
        title: "Hace frío: the weather with hacer",
        text: "Most weather uses “hace” (literally “it makes”): hace calor, hace frío, hace sol, hace viento, hace buen tiempo. Rain and snow have verbs of their own: “llueve” (it rains, it’s raining) and “nieva” (it snows, it’s snowing). Clouds use está: “Está nublado”. To ask about the weather, say “¿Qué tiempo hace?”.",
        examples: [p("Hace frío", "It is cold"), p("Llueve", "It is raining"), p("Está nublado", "It is cloudy")],
      },
      {
        title: "Mucho calor, not muy calor", show: [0, 2],
        text: "In Spanish, calor and frío are nouns (heat, cold), so “very” is mucho: “Hace mucho calor”, “Hace mucho frío”. Muy goes with describing words: “Está muy nublado”.",
        examples: [p("Hace mucho calor", "It is very hot"), p("Hace mucho frío", "It is very cold"), p("Está muy nublado", "It is very cloudy")],
      },
      {
        title: "Dates: el doce de mayo",
        text: "Say el, the number, de and the month: “el doce de mayo”. Spanish uses the ordinary numbers, not “twelfth”. After “hoy es” you can leave el out: “Hoy es tres de junio”. Months and seasons have no capital letter, and “in” is en: “en mayo”, “en verano”. To talk about a season as a thing, use el or la: “Me gusta el verano”.",
        examples: [p("Mi cumpleaños es el doce de mayo", "My birthday is on the twelfth of May"), p("Hoy es tres de junio", "Today is the third of June"), p("En verano", "In summer")],
      },
    ],
    sounds: [
      { word: "Llueve", tip: "ll sounds like y, and “ue” is one quick beat, like “weh”: YWEH-beh." },
      { word: "Cumpleaños", tip: "ñ sounds like the “ny” in “canyon”: koom-pleh-AH-nyohs." },
      { word: "Invierno", tip: "v sounds like b, and the n before it turns into an m: eem-BYEHR-noh." },
    ],
    regional: [
      {
        en: "The first of May",
        spain: "El uno de mayo",
        latam: "El primero de mayo",
        note: "Spain usually says “el uno” for the first of the month; Latin America prefers “el primero”.",
      },
      {
        en: "Summer",
        spain: "El verano: June to September",
        latam: "In Argentina and Chile: December to March",
        note: "South of the equator the seasons are the other way round, so Christmas comes in summer.",
      },
      { en: "Winter", spain: "El invierno: the cold months", latam: "Near the equator, “el invierno” often means the rainy season" },
    ],
  },
  14: {
    intro: "Clothes, colors and sizes, trying things on and choosing.",
    notes: [
      {
        title: "Colors match",
        text: "Colors go after the noun and match it, like other describing words: “la camiseta roja”, “el vestido rojo”, “los zapatos negros”. Colors that end in -e or a consonant, like verde and azul, stay the same for masculine and feminine; for more than one they add -s or -es: “los zapatos azules”.",
        examples: [p("La camiseta roja", "The red T-shirt"), p("Los zapatos negros", "The black shoes"), p("Los zapatos azules", "The blue shoes")],
      },
      {
        title: "Este, ese: this and that", show: [0, 2],
        text: "“Este” means this and “ese” means that. They match the noun: este vestido, esta camiseta, ese vestido, esa camiseta. On their own they mean “this one” and “that one”: “Prefiero esta”. To compare, add más (more) and que (than): “Este es más bonito que ese”. “Demasiado” means too: “Es demasiado caro”.",
        examples: [p("Esta camiseta", "This T-shirt"), p("Prefiero esta", "I prefer this one"), p("Este es más bonito que ese", "This one is nicer than that one")],
      },
      {
        title: "Lo and la: it",
        text: "Spanish “it” goes before the verb and matches the thing: lo for el vestido, la for la camiseta. “¿Lo tiene en azul?” asks about the dress, “¿La tiene en azul?” about the T-shirt, and “Me lo llevo” means “I will take it”. For more than one thing, use los or las: “¿Los tiene en azul?” (the shoes). After a verb ending in -r, it joins the end of the verb: “¿Puedo probármelo?” (Can I try it on?).",
        examples: [p("¿Lo tiene en azul?", "Do you have it in blue? (the dress)"), p("¿La tiene en azul?", "Do you have it in blue? (the T-shirt)"), p("Me lo llevo", "I will take it")],
      },
    ],
    sounds: [
      { word: "Talla", tip: "ll sounds like y: TA-ya." },
      { word: "Zapatos", tip: "In Spain z sounds like the th in “think”: tha-PA-tos." },
      { word: "Probármelo", tip: "The accent keeps the stress on “bar”, even with me and lo on the end: pro-BAR-me-lo." },
    ],
    regional: [
      { en: "A T-shirt", spain: "Una camiseta", latam: "Una camiseta (una playera in Mexico, una remera in Argentina, una polera in Chile)" },
      { en: "A jacket", spain: "Una chaqueta", latam: "Una chaqueta (una chamarra in Mexico, una campera in Argentina)" },
      { en: "The fitting rooms", spain: "Los probadores", latam: "Los probadores (los vestidores in Mexico)" },
    ],
  },
  15: {
    intro: "Booking a table, the menu, ordering, and asking for things during the meal.",
    notes: [
      {
        title: "Quisiera and ¿me trae…?",
        text: "“Quiero” (I want) is fine in a café, but in a restaurant “quisiera” sounds softer and more polite: “Quisiera el pollo” (I would like the chicken). To ask the waiter for something, use “¿Me trae…?” (Could you bring me…?): “¿Me trae más pan?”, “¿Me trae la cuenta?”.",
        examples: [p("Quisiera el pollo", "I would like the chicken"), p("¿Me trae más pan?", "Could you bring me more bread?"), p("¿Me trae la cuenta?", "Could you bring me the bill?")],
      },
      {
        title: "Está rico: how food tastes",
        text: "Use está for how food tastes or is right now: “Está muy rico” (It tastes delicious), “La sopa está fría” (The soup is cold). Use es for what something is like in general: “El gazpacho es una sopa fría” (Gazpacho is a cold soup), “El pescado aquí es muy bueno” (The fish here is very good). Rico matches the food: “el pescado está rico”, “la sopa está rica”.",
        examples: [p("Está muy rico", "It tastes delicious"), p("La sopa está fría", "The soup is cold"), p("El gazpacho es una sopa fría", "Gazpacho is a cold soup")],
      },
      {
        title: "The menú del día",
        text: "On weekdays most Spanish restaurants offer a “menú del día” at lunch, usually from two to four: one price for a first course (de primero), a main course (de segundo), dessert or coffee (de postre), bread and a drink. “La carta” is the full menu, where you pay dish by dish. Service is included in the price; leaving a little change is kind, not a rule.",
        examples: [p("El menú del día", "The set menu of the day"), p("De primero, la sopa", "For the first course, the soup"), p("De segundo, el pescado", "For the main course, the fish")],
      },
    ],
    sounds: [
      { word: "Quisiera", tip: "qu is a hard k and the u is silent; the r is one quick tap: ki-SIE-ra." },
      { word: "Recomienda", tip: "Roll the r at the start, and say “mien” in one beat: rre-co-MIEN-da." },
      { word: "Pescado", tip: "The d between vowels is soft, close to the th in “this”: pes-CA-do." },
    ],
    regional: [
      {
        en: "The menu",
        spain: "La carta",
        latam: "El menú or la carta",
        note: "In Spain “el menú” usually means the set menu; the full list of dishes is “la carta”.",
      },
      { en: "The waiter", spain: "El camarero", latam: "El mesero (Mexico), el mozo (Argentina)" },
      { en: "Enjoy your meal!", spain: "¡Que aproveche!", latam: "¡Buen provecho!", note: "Say it to anyone who is eating, even people you don’t know." },
    ],
  },
  16: {
    intro: "Saying what hurts and how you feel, at the doctor’s and at the pharmacy.",
    notes: [
      {
        title: "Me duele, me duelen",
        text: "Doler (to hurt) works like gustar: the thing that hurts comes after it. One thing: “Me duele la cabeza”. More than one: “Me duelen los pies”. Spanish says “the head”, not “my head”, because “me” already shows whose it is. A friend asks “¿Qué te duele?”; the doctor asks “¿Qué le duele?”.",
        examples: [p("Me duele la cabeza", "I have a headache"), p("Me duelen los pies", "My feet hurt"), p("¿Qué le duele?", "What hurts? (polite)")],
      },
      {
        title: "Tengo fiebre, estoy resfriada",
        text: "Many symptoms use tener (to have): “Tengo fiebre”, “Tengo tos”, “Tengo gripe”. Being ill is how you are now, so it uses estar: “Estoy resfriada”, “Estoy enferma”. A man says “resfriado” and “enfermo”. To say you feel unwell: “No me encuentro bien”.",
        examples: [p("Tengo fiebre", "I have a fever"), p("Estoy resfriada", "I have a cold"), p("Estoy resfriado", "I have a cold (a man)")],
      },
      {
        title: "Tener que, desde", show: [0, 2],
        text: "“Tener que” + a verb means “have to”: “Tengo que descansar” (I have to rest). The doctor uses the polite form: “Tiene que descansar”. To say how long you’ve been ill, use desde: “desde ayer” (since yesterday), “desde hace dos días” (for two days now). To a friend: “¡Que te mejores!”. The doctor, being polite, says “¡Que se mejore!”.",
        examples: [p("Tengo que descansar", "I have to rest"), p("Tiene que descansar", "You have to rest (polite)"), p("Desde hace dos días", "For two days now")],
      },
    ],
    sounds: [
      { word: "Duele", tip: "“ue” is one quick beat, like “weh”: DUE-le." },
      { word: "Garganta", tip: "Both g’s are hard, as in “go”: gar-GAN-ta." },
      { word: "Receta", tip: "Roll the r at the start; in Spain c before e is a th sound: rre-THE-ta." },
    ],
    regional: [
      {
        en: "I have a cold",
        spain: "Estoy resfriada, or estoy constipada",
        latam: "Estoy resfriada",
        note: "Careful: in Spain “constipada” means you have a cold, not that you are constipated.",
      },
      { en: "The flu", spain: "La gripe", latam: "La gripe (la gripa in Mexico and Colombia)" },
      {
        en: "The health center",
        spain: "El centro de salud",
        latam: "La clínica, el consultorio",
        note: "In Spain you see your family doctor at the local “centro de salud”.",
      },
    ],
  },
  17: {
    intro: "Saying what you have done today and this week, what you haven’t done yet, and what you have done in your life.",
    notes: [
      {
        title: "He, has, ha + -ado or -ido",
        text: "The perfect is two words. First a short form of haber: he (I have), has (you have), ha (he, she, or you polite), hemos (we have). Then the main verb with a new ending: -ar verbs take -ado (trabajar → trabajado), -er and -ir verbs take -ido (comer → comido, ir → ido). The -ado word never changes: a woman says “he terminado” too. Nothing goes between the two words, so “no” and “nunca” go in front: “No he hecho nada”.",
        examples: [p("He trabajado mucho", "I have worked a lot"), p("¿Qué has hecho hoy?", "What have you done today?"), p("Mi hermana ha tenido un bebé", "My sister has had a baby")],
      },
      {
        title: "Hecho, visto and other special forms",
        text: "A few common verbs have their own form instead of -ado or -ido. Learn them as you meet them: hacer → hecho (done), ver → visto (seen), decir → dicho (said), escribir → escrito (written), volver → vuelto (come back), poner → puesto (put).",
        examples: [p("No he hecho nada", "I have not done anything"), p("Nunca he visto la nieve", "I have never seen snow"), p("He escrito un correo", "I have written an email")],
      },
      {
        title: "When Spain uses the perfect",
        text: "In Spain the perfect is for a time that isn’t over yet: hoy (today), esta semana (this week), este año (this year). It is also for your life so far: alguna vez (ever), nunca (never), dos veces (twice). “Ya” means already and “todavía no” means not yet. For yesterday and before, Spain uses another past tense: it comes in Unit 19. And remember that in Spain “comer” is usually lunch, the big meal of the day.",
        examples: [p("Esta semana he trabajado mucho", "I have worked a lot this week"), p("Ya he comido", "I have already had lunch"), p("Todavía no he cenado", "I have not had dinner yet")],
      },
    ],
    sounds: [
      { word: "He", tip: "The h is silent, so “he” sounds like the “e” in “bed”: just “eh”." },
      { word: "Hecho", tip: "Silent h again, and ch as in “church”: E-cho." },
      { word: "Todavía", tip: "Four beats, with the stress on the í: to-da-VÍ-a. The d is soft, like the th in “this”." },
    ],
    regional: [
      {
        en: "I have had lunch at home today",
        spain: "Hoy he comido en casa",
        latam: "Hoy comí en casa",
        note: "Spain uses the perfect for today and this week. Most of Latin America uses the simple past (comí) instead. Both are understood everywhere.",
      },
      { en: "What has happened to you?", spain: "¿Qué te ha pasado?", latam: "¿Qué te pasó?" },
      {
        en: "A job",
        spain: "Un trabajo (un curro, informal)",
        latam: "Un trabajo (una chamba in Mexico and Peru)",
        note: "“He encontrado trabajo” works everywhere. “Curro” is everyday slang in Spain.",
      },
    ],
  },
  18: {
    intro: "Saying what you are going to do, when, and what you would like to do.",
    notes: [
      {
        title: "Voy a + verb: going to",
        text: "To talk about plans, use ir (to go) + a + a verb in its basic form, ending in -ar, -er or -ir: “Voy a viajar” (I am going to travel). Only the first word changes: voy (I), vas (you), va (he, she, or you polite), vamos (we). For “not”, put no in front: “No voy a salir”. With ir itself it looks doubled, but it’s right: “Voy a ir a la playa”.",
        examples: [p("Voy a viajar", "I am going to travel"), p("¿Qué vas a hacer?", "What are you going to do?"), p("Vamos a alquilar un coche", "We are going to rent a car")],
      },
      {
        title: "Next week, this weekend",
        text: "“Que viene” means next, literally “that is coming”: la semana que viene, el mes que viene, el año que viene. “Este” and “esta” mean this: este fin de semana, esta noche. “Pasado mañana” is the day after tomorrow. Time words can go at the start or at the end: “El mes que viene voy a viajar” or “Voy a viajar el mes que viene”.",
        examples: [p("La semana que viene", "Next week"), p("Esta noche", "Tonight"), p("El mes que viene voy a viajar", "I am going to travel next month")],
      },
      {
        title: "Quiero, me gustaría, pienso",
        text: "These also take a verb in its basic form. “Quiero” is I want. “Me gustaría” is the softer I would like, and it works like “me gusta”. “Pienso” comes from pensar (to think), but before a verb it means I am planning to.",
        examples: [p("Quiero aprender a nadar", "I want to learn to swim"), p("Me gustaría ir a Perú", "I would like to go to Peru"), p("Pienso cambiar de trabajo", "I am planning to change jobs")],
      },
    ],
    sounds: [
      { word: "Vamos", tip: "The v sounds like a soft b, lips just touching: BA-mos." },
      { word: "Viajar", tip: "The j is a breathy sound from the throat, and the stress is at the end: bya-HAR." },
      { word: "Gustaría", tip: "Four beats, with the stress on the í: gus-ta-RÍ-a." },
    ],
    regional: [
      { en: "A car", spain: "Un coche", latam: "Un carro (un auto in Argentina and Chile)" },
      {
        en: "Next week",
        spain: "La semana que viene",
        latam: "La próxima semana",
        note: "Both are understood everywhere, and “la próxima semana” is common in Spain too.",
      },
      { en: "To rent", spain: "Alquilar", latam: "Alquilar (rentar in Mexico)" },
    ],
  },
  19: {
    intro: "Saying what you did yesterday and last weekend, where you went and how it was.",
    notes: [
      {
        title: "-é, -aste, -ó and -í, -iste, -ió",
        text: "The preterite tells what happened at a finished time: yesterday, last night, on Saturday. For -ar verbs: trabajé (I worked), trabajaste (you worked), trabajó (he or she worked). For -er and -ir verbs: comí, comiste, comió. Watch the written accents: “trabajo” is I work, but “trabajó” is he worked. “Me gustó” (I liked it) works just like “me gusta”.",
        examples: [p("Ayer trabajé mucho", "Yesterday I worked a lot"), p("Ayer comí con mi madre", "Yesterday I had lunch with my mother"), p("Me gustó mucho", "I liked it a lot")],
      },
      {
        title: "Fui, hice, estuve", show: [0, 3],
        text: "The most common verbs are irregular, and they have no written accent. Ir (to go) and ser (to be) share the same forms, so “fui al cine” is I went to the movies and “fue genial” is it was great. Hacer (to do): hice, hiciste, hizo. Estar (to be): estuve, estuviste, estuvo. For “we went”, say fuimos.",
        examples: [p("El sábado fui al cine", "On Saturday I went to the movies"), p("Fue genial", "It was great"), p("No hice nada", "I did not do anything"), p("Estuve en casa", "I was at home")],
      },
      {
        title: "He comido or comí?",
        text: "In Spain the two past tenses split the time. Today, this week and “ever” take the perfect: “Hoy he comido en casa”. Yesterday, last night, last weekend and any other finished time take the preterite: “Ayer comí con mi madre”. Ayer, anoche, el sábado, la semana pasada and hace dos días are your signal for the preterite.",
        examples: [p("Hoy he comido en casa", "I had lunch at home today"), p("Ayer comí con mi madre", "Yesterday I had lunch with my mother"), p("La semana pasada estuve en Sevilla", "Last week I was in Seville")],
      },
    ],
    sounds: [
      { word: "Trabajé", tip: "The accent puts the stress at the end: tra-ba-HÉ. “Trabajo” (I work) stresses the middle: tra-BA-ho." },
      { word: "Fui", tip: "One quick beat, like “fwee”, not two." },
      { word: "Hiciste", tip: "The h is silent and, in Spain, the c sounds like th: ee-THEES-teh." },
    ],
    regional: [
      {
        en: "What have you done today?",
        spain: "¿Qué has hecho hoy?",
        latam: "¿Qué hiciste hoy?",
        note: "For today, Spain uses the perfect and most of Latin America the preterite. For yesterday, everyone says “¿Qué hiciste ayer?”.",
      },
      { en: "I had a very good time", spain: "Lo pasé muy bien", latam: "La pasé muy bien", note: "In much of Latin America it’s “la pasé”, not “lo pasé”." },
      {
        en: "Great!",
        spain: "¡Genial! (¡Guay!, informal)",
        latam: "¡Genial! (¡Qué chévere! in Colombia and Venezuela, ¡Qué padre! in Mexico)",
        note: "“Genial” works everywhere. “Guay” sounds very Spanish.",
      },
    ],
  },
  20: {
    intro: "Telling the story of a trip: where you went, what you did, what went wrong and how it was.",
    notes: [
      {
        title: "More irregular past forms",
        text: "Some everyday verbs have their own preterite. Tener (to have): tuve, tuviste, tuvo, and “tuve que…” means I had to. Hacer: hice (I did, I made), hizo (he, she or it did). The weather uses hizo: “Hizo mal tiempo”, “Hizo calor”. Llover (to rain) gives llovió (it rained). For “we”, -ar verbs end in -amos, the same as the present: “visitamos”, “descansamos”. Words like ayer or el verano pasado tell you it’s the past.",
        examples: [p("Tuve que esperar tres horas", "I had to wait three hours"), p("Hizo mal tiempo", "The weather was bad"), p("Llovió mucho", "It rained a lot")],
      },
      {
        title: "Conocer a: meeting people",
        text: "Conocer means to know, or to meet for the first time. In the past, “conocí” usually means I met. Put a before a person: “Conocí a Marta en Roma”. A place needs no a: “Conocí Roma” means I got to know Rome.",
        examples: [p("Conocí a gente muy simpática", "I met some very nice people"), p("Conocí a Marta en Roma", "I met Marta in Rome")],
      },
      {
        title: "Primero, después, al final",
        text: "Story words put your trip in order: primero (first), después or luego (then, afterwards), al final (in the end). Before a masculine singular noun, primero drops its -o: el primer día (the first day).",
        examples: [p("Primero fuimos a Roma", "First we went to Rome"), p("Después fuimos a Venecia", "Then we went to Venice"), p("Al final todo salió bien", "In the end everything went well")],
      },
    ],
    sounds: [
      { word: "Llegó", tip: "ll sounds like y, and the stress is at the end: ye-GÓ." },
      { word: "Avión", tip: "The v is a soft b, and the stress is at the end: a-BIÓN." },
      { word: "Increíble", tip: "The c is a hard k (it comes before r), and the í carries the stress: in-kre-Í-ble." },
    ],
    regional: [
      { en: "To take photos", spain: "Hacer fotos", latam: "Sacar fotos (tomar fotos)", note: "“Sacar fotos” is common in Spain too." },
      {
        en: "Nice (about people)",
        spain: "Simpático, majo",
        latam: "Simpático, amable",
        note: "“Majo” is very common in Spain and rarely heard in Latin America: “Conocí a gente muy maja”.",
      },
      { en: "A plane ticket", spain: "Un billete de avión", latam: "Un boleto de avión (un pasaje)" },
    ],
  },
  21: {
    intro: "Describing your childhood, how things used to be and what you used to do.",
    notes: [
      {
        title: "-aba and -ía: the imperfect",
        text: "The imperfect paints the past as a scene: how things were and what used to happen. -ar verbs take -aba: jugaba, trabajaba, and for “we” -ábamos. -er and -ir verbs take -ía: comía, vivía, and for “we” -íamos. “I” and “he or she” look the same, so “vivía” can mean I lived or she lived. Only three verbs are irregular: ser → era, ir → iba, ver → veía. And hay becomes había (there was, there were).",
        examples: [p("Jugaba en la calle", "I used to play in the street"), p("Vivía en un pueblo", "I used to live in a village"), p("Siempre íbamos a la playa", "We always used to go to the beach")],
      },
      {
        title: "Imperfect or preterite?", show: [0, 2],
        text: "Use the imperfect for habits (what you used to do) and descriptions (what something was like). Use the preterite for one event that happened and finished. Think of a film: the imperfect is the background, the preterite is what happens. “Cuando era pequeña, vivía en un pueblo” sets the scene; “El sábado fui al cine” is one event.",
        examples: [p("Iba al colegio andando", "I used to walk to school"), p("Mi casa era muy grande", "My house was very big"), p("El sábado fui al cine", "On Saturday I went to the movies")],
      },
      {
        title: "Antes, ahora, ya no",
        text: "Antes (before, in the past) and ahora (now) help you compare: “Antes trabajaba en un banco. Ahora trabajo en casa.” Ya no means not anymore: “Ya no vivo allí”. One more thing: a man says “cuando era pequeño” and “de pequeño”; a woman says “pequeña”.",
        examples: [p("Antes trabajaba en un banco", "I used to work in a bank"), p("Ya no vivo allí", "I don't live there anymore"), p("Cuando era pequeño", "When I was little (said by a man)")],
      },
    ],
    sounds: [
      { word: "Vivía", tip: "Three beats, with the stress on the í, and both v’s sound like a soft b: bi-BÍ-a." },
      { word: "Íbamos", tip: "Stress the first beat: Í-ba-mos." },
      { word: "Había", tip: "The h is silent: a-BÍ-a." },
    ],
    regional: [
      {
        en: "When I was little",
        spain: "Cuando era pequeña",
        latam: "Cuando era chica (cuando era niña)",
        note: "“Pequeña” is understood everywhere, but in much of Latin America “chica” or “niña” is more usual.",
      },
      { en: "A cell phone", spain: "Un móvil", latam: "Un celular" },
      { en: "To walk", spain: "Andar, ir andando", latam: "Caminar, ir caminando", note: "Spain uses both andar and caminar; Latin America mostly says caminar." },
    ],
  },
  22: {
    intro: "Phone calls, messages, appointments, and errands at the post office and the bank.",
    notes: [
      {
        title: "On the phone",
        text: "In Spain people answer the phone with “¿Diga?” or “¿Dígame?”, or just “¿Sí?”. To say who is calling, use “soy”, just as when you meet someone: “Hola, soy Ana” (Hi, this is Ana). To ask for someone, use estar, as for where people are: “¿Está Marta?” (Is Marta there?). If she is out, you’ll hear “Ahora no está”.",
        examples: [p("¿Diga?", "Hello? (answering the phone)"), p("Hola, soy Ana", "Hi, this is Ana"), p("¿Está Marta?", "Is Marta there?"), p("Ahora no está", "She is not here right now")],
      },
      {
        title: "Quería: the polite way to ask",
        text: "“Quería” comes from querer (to want). It is a past form, but at a counter or on the phone it simply means “I would like”, and it sounds softer than “quiero”. You will hear it all day in Spanish shops and offices. To ask staff to do something, use “¿Puede…?” plus a verb: “¿Puede repetir?” (Can you repeat that?).",
        examples: [p("Quería pedir una cita", "I would like to make an appointment"), p("Quería enviar un paquete", "I would like to send a package"), p("¿Puede hablar más despacio?", "Can you speak more slowly?")],
      },
      {
        title: "Le and la: “you” with usted", show: [0, 2],
        text: "With usted, “you” before the verb is le or la. “¿Le va bien a las diez?” means “Does ten work for you?”. It is built like “me gusta”: “me va bien” (it works for me), and to a friend “¿te va bien?”. With llamar (to call), la means “her”, or “you” to a woman you call usted: “La llamo más tarde” (I will call her later). For a man it is “lo”, though in Spain you will often hear “le”.",
        examples: [p("¿Le va bien a las diez?", "Does ten o'clock work for you? (polite)"), p("Sí, me va bien", "Yes, that works for me"), p("La llamo más tarde", "I will call her later"), p("Lo llamo más tarde", "I will call him later")],
      },
    ],
    sounds: [
      { word: "¿Diga?", tip: "A g as in “go”, but softer, with the tongue barely touching: DI-ga. Let your voice rise at the end." },
      { word: "Despacio", tip: "In Spain “ci” sounds like the th in “think”: des-PA-thio." },
      { word: "Cajero", tip: "The j is a breathy sound from the back of the throat, stronger than an English h: ka-HE-ro." },
    ],
    regional: [
      { en: "Hello? (on the phone)", spain: "¿Diga? / ¿Dígame?", latam: "¿Aló? (¿Bueno? in Mexico, ¿Hola? in Argentina)" },
      { en: "A cell phone", spain: "Un móvil", latam: "Un celular" },
      {
        en: "An appointment",
        spain: "Una cita",
        latam: "Una cita (un turno in Argentina)",
        note: "In Spain you can also “pedir hora” at the doctor’s or the hairdresser’s: “¿Tiene hora para el jueves?”",
      },
      { en: "The post office", spain: "Correos", latam: "El correo", note: "In Spain the post office is named after the company: “Voy a Correos”." },
    ],
  },
  23: {
    intro: "Directions for a friend, polite instructions, advice and a recipe.",
    notes: [
      {
        title: "Commands for a friend",
        text: "To tell a friend what to do, use the “he/she” form of the present: toma (take), coge (take), sigue (carry on), cruza (cross), corta (cut), espera (wait). A few common ones are short and irregular: pon (put), ven (come), haz (do, make) and sal (go out). Careful: “sal” is also the word for salt. “No te preocupes” (don’t worry) is a fixed phrase: learn it whole.",
        examples: [p("Coge el metro", "Take the metro"), p("Sigue todo recto", "Go straight ahead"), p("Pon aceite en la sartén", "Put oil in the frying pan"), p("Ven a mi casa", "Come to my place")],
      },
      {
        title: "Polite commands with usted",
        text: "To a stranger, a receptionist or a doctor, swap the vowel at the end. -ar verbs end in -e: pase, espere, firme, rellene. -er and -ir verbs end in -a: vuelva. Little words like se join the end: “siéntese” (sit down). You already met “Gire a la derecha” and “Perdone”: they are usted commands too. Compare “Espere un momento” (polite) with “Espera cinco minutos” (to a friend).",
        examples: [p("Pase, por favor", "Come in, please (polite)"), p("Espere un momento", "Wait a moment (polite)"), p("Espera cinco minutos", "Wait five minutes (to a friend)"), p("Siéntese, por favor", "Please sit down (polite)")],
      },
      {
        title: "Tienes que, deberías, hay que",
        text: "“Tienes que” + verb means “you have to”: strong advice. “Deberías” + verb means “you should”: softer and friendlier. “Hay que” + verb means “you have to” as a general rule, for everyone: “Hay que añadir sal”. To suggest something kindly, ask “¿Por qué no…?” (Why don’t you…?).",
        examples: [p("Tienes que descansar", "You have to rest (to a friend)"), p("Deberías dormir más", "You should sleep more"), p("Hay que añadir sal", "You have to add salt"), p("¿Por qué no vas al médico?", "Why don't you go to the doctor?")],
      },
    ],
    sounds: [
      { word: "Coge", tip: "g before e or i is the breathy Spanish j: KO-he." },
      { word: "Siéntese", tip: "Stress the first part, where the accent is: SIEN-te-se." },
      { word: "Añade", tip: "ñ sounds like the ny in “canyon”: a-NYA-de." },
    ],
    regional: [
      {
        en: "Take the metro",
        spain: "Coge el metro",
        latam: "Toma el metro",
        note: "In Spain “coger” is everyday. In parts of Latin America it is rude slang, so say “tomar” there.",
      },
      { en: "Potatoes", spain: "Patatas", latam: "Papas" },
      { en: "Fill out this form", spain: "Rellene este formulario", latam: "Llene este formulario" },
      {
        en: "Come in (to a group of friends)",
        spain: "Pasad",
        latam: "Pasen",
        note: "To a group of friends Spain uses the vosotros command; Latin America uses the ustedes form.",
      },
    ],
  },
  24: {
    intro: "Opinions, agreeing and disagreeing, comparisons and your town.",
    notes: [
      {
        title: "Creo que and me parece", show: [0, 2],
        text: "“Creo que” + a sentence means “I think (that)…”: “Creo que es caro”. For a quick answer: “Creo que sí” (I think so), “Creo que no” (I don’t think so). “Me parece” works like “me gusta”: “Me parece interesante” (I find it interesting). To ask a friend: “¿Qué te parece?” (What do you think of it?).",
        examples: [p("Creo que es caro", "I think it is expensive"), p("Creo que no", "I don't think so"), p("Me parece interesante", "I find it interesting"), p("¿Qué te parece?", "What do you think of it?")],
      },
      {
        title: "Más… que, menos… que, tan… como", show: [0, 2],
        text: "To compare, put más (more) or menos (less) before the describing word and que (than) after it: “más rápido que el autobús” (faster than the bus). To say two things are equal, use tan… como: “tan bonita como Sevilla” (as pretty as Seville). The describing word still matches: Valencia is una ciudad, so it is “bonita”.",
        examples: [p("El tren es más rápido que el autobús", "The train is faster than the bus"), p("Es menos caro", "It is less expensive"), p("Valencia es tan bonita como Sevilla", "Valencia is as pretty as Seville")],
      },
      {
        title: "Mejor, peor and lo mejor",
        text: "Good and bad have their own words for comparing: mejor (better) and peor (worse), not “más bueno” or “más malo”. Mayor (older) and menor (younger) work the same way for people: “Mi hermano es menor que yo”. “Lo mejor” means “the best thing” and “lo peor” “the worst thing”.",
        examples: [p("El metro es mejor", "The metro is better"), p("Es peor que antes", "It is worse than before"), p("Mi hermano es menor que yo", "My brother is younger than me"), p("Lo mejor es la comida", "The best thing is the food")],
      },
    ],
    sounds: [
      { word: "Acuerdo", tip: "cu sounds like kw: a-KWER-do." },
      { word: "Razón", tip: "Roll the r at the start; in Spain the z is a th: rra-THON." },
      { word: "Ciudad", tip: "In Spain: thyoo-DAD, with a final d so soft it almost disappears." },
    ],
    regional: [
      {
        en: "Okay",
        spain: "Vale",
        latam: "Está bien (dale in Argentina, sale in Mexico)",
        note: "In Spain “vale” is everywhere: to agree, to say yes, or to end a conversation.",
      },
      { en: "Great! Cool!", spain: "¡Qué guay!", latam: "¡Qué padre! (Mexico), ¡Qué chévere! (Colombia, Venezuela), ¡Qué bueno!" },
      { en: "A traffic jam", spain: "Un atasco", latam: "Un embotellamiento (un trancón in Colombia, un taco in Chile)" },
    ],
  },
  25: {
    intro: "Keeping a conversation going when you don't know a word: asking again, saying it another way, buying time and saying what you see.",
    notes: [
      {
        title: "Asking again",
        text: "If you miss something, ask. “¿Puede repetir, por favor?” and “¿Puede hablar más despacio?” use the polite usted, for people you don't know. To a friend, say “¿Puedes repetir?”. For a new word, ask “¿Qué significa esta palabra?”, and to find one, “¿Cómo se dice esto en español?”.",
        examples: [p("¿Puede repetir, por favor?", "Can you repeat that, please?"), p("¿Qué significa esta palabra?", "What does this word mean?"), p("No entiendo", "I do not understand")],
      },
      {
        title: "Es una cosa para…: describe the word",
        text: "When a word is missing, don't stop: describe the thing. “Es una cosa para…” plus a verb says what it is for. “Es como…” (it is like) compares it with something you know, and “Es una persona que…” (it is a person who) describes a job or a person.",
        examples: [p("Es una cosa para abrir botellas", "It is a thing for opening bottles"), p("Es como un autobús, pero más pequeño", "It is like a bus, but smaller"), p("Es una persona que trabaja en un hospital", "It is a person who works in a hospital")],
      },
      {
        title: "Buying time",
        text: "Spanish speakers fill pauses with small words, and you can too. “Pues…” (well…) and “A ver…” (let's see…) give you a second to think. If you need longer, say “Déjeme pensar” or “Un momento”. A woman who isn't sure says “No estoy segura”, a man “No estoy seguro”.",
        examples: [p("Pues...", "Well..."), p("A ver...", "Let's see..."), p("Déjeme pensar", "Let me think (polite)")],
      },
      {
        title: "Describing what you see: hay, está, -ando",
        text: "Start with hay (there is, there are) and un, una or a number: “hay un perro”. Use está with el, la or mi: “el mar está al fondo”. For what people are doing right now, use está or están with the -ando or -iendo form: hablar gives hablando, comer gives comiendo, and leer becomes leyendo.",
        examples: [p("A la izquierda hay un perro", "On the left there is a dog"), p("El hombre está leyendo un libro", "The man is reading a book"), p("Están hablando por teléfono", "They are talking on the phone"), p("Creo que están en la playa", "I think they are on the beach")],
      },
      {
        title: "Linking words",
        text: "To keep talking, join your sentences: y (and), también (also), pero (but), porque (because), por eso (that is why), además (besides) and sobre todo (especially).",
        examples: [p("Vivo en Madrid porque trabajo allí", "I live in Madrid because I work there"), p("Por eso estudio español", "That is why I study Spanish"), p("Además, me encanta la comida", "Besides, I love the food")],
      },
    ],
    sounds: [
      { word: "Déjeme", tip: "The j is a breathy sound from the back of the throat, like a strong h: DE-he-me." },
      { word: "Haciendo", tip: "The h is silent and, in Spain, c before i sounds like th: a-THYEN-do." },
      {
        word: "Porque / ¿Por qué?",
        tip: "“Porque” (because) is one word stressed at the start: POR-ke. “¿Por qué?” (why?) is two words stressed at the end: por-KÉ.",
      },
    ],
    regional: [
      {
        en: "Um… (while you think)",
        spain: "Pues… / A ver… / Bueno…",
        latam: "Este… / Bueno…",
        note: "In Spain “pues” and “a ver” buy you a second to think. In Latin America you will often hear “este…”.",
      },
      { en: "Children", spain: "Niños (críos, informal)", latam: "Niños (chicos in Argentina, chamacos in Mexico)" },
      { en: "A car", spain: "Un coche", latam: "Un carro (un auto in Argentina and Chile)" },
    ],
  },
};

/** "Good to know" notes for single course phrases, keyed by the phrase as the lessons write it. */
export const phraseNotes: Record<string, string> = {
  "Encantada": "A woman says “encantada”; a man says “encantado”.",
  "Estoy cansada": "A woman says “cansada”; a man says “cansado”.",
  "¿Qué tal?": "Word for word it’s “what such?”. Together the two words mean “how are you?”.",
  "Más o menos": "Word for word it’s “more or less”. As an answer to “¿Qué tal?” it means “so-so”.",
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
