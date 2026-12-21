import type { Ask, LangRules, LessonDef, Phrase } from "@/lib/course/types";

/*
 * The Spanish lessons. Each lesson is six phrases, one phrase to say out loud,
 * and one question from Maya to answer in your own words. The practice
 * exercises are built from the phrases (src/lib/course/practice.ts), so every
 * lesson has the same shape.
 */

const p = (es: string, en: string): Phrase => ({ es, en });

const drinks = ["cafe", "te", "agua"];
const food = ["bocadillo", "ensalada", "tortilla"];
const directions = ["derecha", "izquierda", "todo recto", "cerca", "lejos"];

/** One question per lesson, in lesson order. */
export const asks: Record<number, Ask[]> = {
  1: [
    { q: "¡Hola! Buenos días.", en: "Hi! Good morning.", accept: ["hola", "buenos dias", "buenas tardes", "buenas noches"], hint: "¡Hola! Buenos días.", tip: "Greet her back: “Hola” or “Buenos días”.", reply: "¡Muy bien! Hasta luego.", replyEn: "Very good! See you later." },
    { q: "Me llamo Maya. ¿Cómo te llamas?", en: "My name is Maya. What is your name?", accept: ["me llamo _", "soy _", "mi nombre es _"], hint: "Me llamo …", tip: "Start with “Me llamo…”, then your name.", reply: "¡Mucho gusto!", replyEn: "Nice to meet you!", own: "name" },
    { q: "¿De dónde eres?", en: "Where are you from?", accept: ["soy de _", "de _", "vivo en _"], hint: "Soy de …", tip: "Start with “Soy de…”, then your country.", reply: "¡Qué bien!", replyEn: "How nice!" },
    { q: "¡Hola! ¿Qué tal?", en: "Hi! How are you?", accept: ["bien", "mas o menos", "estoy _", "cansado", "cansada", "regular", "mal"], hint: "Muy bien, gracias. ¿Y tú?", tip: "Say how you are: “Muy bien”, “Más o menos”…", reply: "Yo estoy muy bien, gracias.", replyEn: "I am very well, thank you." },
  ],
  2: [
    { q: "¡Hola! ¿Qué quieres beber?", en: "Hi! What would you like to drink?", accept: drinks, hint: "Un café, por favor.", tip: "Choose a drink: “Un café”, “Un té” or “Un agua”.", reply: "¡Muy bien! Ahora mismo.", replyEn: "Very good! Right away." },
    { q: "¿Y para comer?", en: "And to eat?", accept: food, hint: "Una tortilla, por favor.", tip: "Choose some food: “Un bocadillo”, “Una ensalada” or “Una tortilla”.", reply: "¡Perfecto!", replyEn: "Perfect!" },
    { q: "Aquí tiene su café. ¿Algo más?", en: "Here is your coffee. Anything else?", accept: ["cuanto es", "cuanto cuesta"], hint: "No, gracias. ¿Cuánto es?", tip: "Ask the price: “¿Cuánto es?”", reply: "Son dos euros.", replyEn: "That is two euros." },
    { q: "Son seis euros. ¿Con tarjeta o en efectivo?", en: "That is six euros. By card or in cash?", accept: ["tarjeta", "efectivo"], hint: "Pago con tarjeta.", tip: "Say how you will pay: “Pago con tarjeta” or “Pago en efectivo”.", reply: "¡Gracias! Aquí tiene.", replyEn: "Thank you! Here you are." },
    { q: "Buenas tardes. ¿Qué desea?", en: "Good afternoon. What would you like?", accept: [...drinks, ...food], hint: "Un té y un bocadillo, por favor.", tip: "Order something: a drink, some food, or both.", reply: "¡Muy bien! Ahora mismo.", replyEn: "Very good! Right away." },
  ],
  3: [
    { q: "¿Adónde vas?", en: "Where are you going?", accept: ["voy a _", "voy al _", "a la _", "al _"], hint: "Voy a la estación.", tip: "Start with “Voy a…”, then a place.", reply: "¡Muy bien! Hasta luego.", replyEn: "Very good! See you later." },
    { q: "Perdone, ¿dónde está el museo?", en: "Excuse me, where is the museum?", accept: directions, hint: "Todo recto, a la derecha.", tip: "Give a direction: “A la derecha”, “A la izquierda” or “Todo recto”.", reply: "¡Muchas gracias!", replyEn: "Thank you very much!" },
    { q: "Hola, ¿necesitas ayuda?", en: "Hi, do you need help?", accept: ["donde esta _"], hint: "Sí. ¿Dónde está la estación?", tip: "Ask where a place is: “¿Dónde está…?”", reply: "Está cerca. Todo recto.", replyEn: "It is near. Straight ahead." },
    { q: "Buenos días. ¿Qué desea?", en: "Good morning. What would you like? (at the ticket office)", accept: ["billete"], hint: "Un billete, por favor.", tip: "Ask for a ticket: “Un billete, por favor”.", reply: "Aquí tiene. Son dos euros.", replyEn: "Here you are. That is two euros." },
    { q: "¿Está lejos el banco?", en: "Is the bank far?", accept: directions, hint: "No, está cerca. Todo recto.", tip: "Say if it is near or far: “Está cerca” or “Está lejos”.", reply: "¡Gracias!", replyEn: "Thank you!" },
  ],
};

export const defs: Record<number, LessonDef[]> = {
  1: [
    { speak: p("Hola, buenos días", "Hello, good morning"), tip: "The “h” in “hola” is silent: O-la. Hear it slowly, then try again.", phrases: [p("Hola", "Hello"), p("Buenos días", "Good morning"), p("Buenas tardes", "Good afternoon"), p("Buenas noches", "Good evening / Good night"), p("Hasta luego", "See you later"), p("Adiós", "Goodbye")] },
    { speak: p("Me llamo Ana. Mucho gusto.", "My name is Ana. Nice to meet you."), tip: "The double “ll” in “llamo” sounds like a “y”: YA-mo. Hear it slowly, then try again.", phrases: [p("Me llamo Ana", "My name is Ana"), p("¿Cómo te llamas?", "What is your name?"), p("Soy Carlos", "I am Carlos"), p("Mucho gusto", "Nice to meet you"), p("Encantada", "Pleased to meet you"), p("¿Y tú?", "And you?")] },
    { speak: p("Soy de Kenia", "I am from Kenya"), tip: "Keep “de” short and soft, almost “the”. Hear it slowly, then try again.", phrases: [p("¿De dónde eres?", "Where are you from?"), p("Soy de Kenia", "I am from Kenya"), p("Soy de Inglaterra", "I am from England"), p("Vivo en Londres", "I live in London"), p("Hablo inglés", "I speak English"), p("Hablo un poco de español", "I speak a little Spanish")] },
    { speak: p("Muy bien, gracias. ¿Y tú?", "Very well, thank you. And you?"), tip: "Let your voice rise on “¿Y tú?”, like a question. Hear it slowly, then try again.", phrases: [p("¿Qué tal?", "How are you?"), p("Muy bien, gracias", "Very well, thank you"), p("Estoy bien", "I am well"), p("Más o menos", "So-so"), p("Estoy cansada", "I am tired"), p("¿Y tú?", "And you?")] },
  ],
  2: [
    { speak: p("Un café, por favor", "A coffee, please"), tip: "The stress falls on the last syllable of “café”: ca-FÉ. Hear it slowly, then try again.", phrases: [p("Un café", "A coffee"), p("Un té", "A tea"), p("Un agua", "A water"), p("Por favor", "Please"), p("Un café, por favor", "A coffee, please"), p("Para mí, un té", "For me, a tea")] },
    { speak: p("Quiero un bocadillo", "I want a sandwich"), tip: "The “qu” is a hard k sound: KIE-ro. Hear it slowly, then try again.", phrases: [p("Un bocadillo", "A sandwich"), p("Una ensalada", "A salad"), p("Una tortilla", "An omelette"), p("Quiero un bocadillo", "I want a sandwich"), p("Para comer, una tortilla", "To eat, an omelette"), p("Y para mí, una ensalada", "And for me, a salad")] },
    { speak: p("¿Cuánto es, por favor?", "How much is it, please?"), tip: "Let your voice rise at the end, like a question. Hear it slowly, then try again.", phrases: [p("¿Cuánto cuesta?", "How much does it cost?"), p("¿Cuánto es?", "How much is the total?"), p("Son seis euros", "That is six euros"), p("Cuesta dos euros", "It costs two euros"), p("Es muy caro", "It is very expensive"), p("Es barato", "It is cheap")] },
    { speak: p("Pago con tarjeta", "I'll pay by card"), tip: "The “j” in “tarjeta” is a strong breath from the back of the throat: tar-HE-ta. Hear it slowly, then try again.", phrases: [p("La cuenta, por favor", "The bill, please"), p("Pago con tarjeta", "I'll pay by card"), p("Pago en efectivo", "I pay in cash"), p("¿Puedo pagar con tarjeta?", "Can I pay by card?"), p("Aquí tiene", "Here you are"), p("Quédese con el cambio", "Keep the change")] },
    { speak: p("Un té y un bocadillo, por favor", "A tea and a sandwich, please"), tip: "Keep it smooth: one breath for the whole order. Hear it slowly, then try again.", phrases: [p("Un café, por favor", "A coffee, please"), p("Quiero un bocadillo", "I want a sandwich"), p("¿Cuánto es?", "How much is the total?"), p("La cuenta, por favor", "The bill, please"), p("Pago con tarjeta", "I'll pay by card"), p("Muchas gracias", "Thank you very much")] },
  ],
  3: [
    { speak: p("Voy a la estación", "I am going to the station"), tip: "“Estación” stresses the last syllable: es-ta-CIÓN. Hear it slowly, then try again.", phrases: [p("La estación", "The station"), p("El banco", "The bank"), p("La farmacia", "The pharmacy"), p("El museo", "The museum"), p("La plaza", "The square"), p("Voy a la estación", "I am going to the station")] },
    { speak: p("Gire a la derecha", "Turn right"), tip: "The “r” in “derecha” is one quick tap of the tongue, like the “tt” in American “butter”. Hear it slowly, then try again.", phrases: [p("A la derecha", "To the right"), p("A la izquierda", "To the left"), p("Todo recto", "Straight ahead"), p("Gire a la derecha", "Turn right"), p("Está cerca", "It is near"), p("Está lejos", "It is far")] },
    { speak: p("¿Dónde está la estación?", "Where is the station?"), tip: "Say “dónde” with a strong start: DÓN-de. Hear it slowly, then try again.", phrases: [p("¿Dónde está la estación?", "Where is the station?"), p("¿Dónde está el banco?", "Where is the bank?"), p("Perdone, ¿dónde está el hotel?", "Excuse me, where is the hotel?"), p("¿Está lejos?", "Is it far?"), p("¿Está cerca?", "Is it near?"), p("No entiendo", "I do not understand")] },
    { speak: p("Un billete, por favor", "A ticket, please"), tip: "The double “ll” sounds like a “y”: bi-YE-te. Hear it slowly, then try again.", phrases: [p("El autobús", "The bus"), p("El tren", "The train"), p("El taxi", "The taxi"), p("Un billete, por favor", "A ticket, please"), p("¿A qué hora sale el tren?", "What time does the train leave?"), p("¿Cuánto cuesta el billete?", "How much is the ticket?")] },
    { speak: p("Perdone, ¿dónde está el banco?", "Excuse me, where is the bank?"), tip: "Slow down at the comma, then finish the question. Hear it slowly, then try again.", phrases: [p("¿Dónde está la estación?", "Where is the station?"), p("A la derecha", "To the right"), p("Todo recto", "Straight ahead"), p("¿Está lejos?", "Is it far?"), p("Un billete, por favor", "A ticket, please"), p("Muchas gracias", "Thank you very much")] },
  ],
};

/** Phrases with a picture in public/words, for the "Which one of these is…?" exercise. */
const pictures: Record<string, string> = {
  "Buenos días": "buenos-dias", "Buenas tardes": "buenas-tardes", "Buenas noches": "buenas-noches",
  "Un café": "cafe", "Un té": "te", "Un agua": "agua",
  "Un bocadillo": "bocadillo", "Una ensalada": "ensalada", "Una tortilla": "tortilla",
  "La estación": "estacion", "El banco": "banco", "La farmacia": "pharmacy", "El museo": "museo", "La plaza": "plaza",
  "A la derecha": "derecha", "A la izquierda": "izquierda", "Todo recto": "recto",
  "El autobús": "autobus", "El tren": "tren", "El taxi": "taxi",
};

/** Phrases an English speaker could translate the same way. Never a wrong answer for each other. */
const twins: [string, string][] = [["Mucho gusto", "Encantada"], ["¿Cuánto cuesta?", "¿Cuánto es?"]];

/** Words that would also make a right sentence, so they are never offered as wrong ones. */
const alsoRight: Record<string, string[]> = {
  "Me llamo Ana": ["soy"],
  "Soy Carlos": ["llamo"],
  "Muy bien, gracias": ["estoy"],
  "Estoy bien": ["muy"],
  "Pago en efectivo": ["con"],
  "Son seis euros": ["cuesta"],
  "Cuesta dos euros": ["son"],
};

/** Words learners really do mix up, the likeliest first: the best wrong answers, once they have been taught. */
const mixUps: Record<string, string[]> = {
  un: ["una"], una: ["un"], el: ["la"], la: ["el"], buenos: ["buenas"], buenas: ["buenos"],
  me: ["te"], te: ["me"], soy: ["estoy"], estoy: ["soy", "hablo"], es: ["son"], son: ["es"], está: ["es"],
  por: ["para"], para: ["por"], de: ["en"], en: ["de"], con: ["en"],
  dónde: ["cómo", "qué"], cuánto: ["cómo", "qué"], gracias: ["favor", "tardes"], entiendo: ["hablo", "quiero"],
  vivo: ["soy", "hablo"],
};

/** What the practice generator needs to know about Spanish. */
export const rules: LangRules = {
  twins, alsoRight, mixUps, pictures, and: "y",
  dangling: ["de", "del", "en", "a", "al", "el", "la", "los", "las", "un", "una", "unos", "unas", "por", "para", "con", "y", "llamo", "quiero", "mi"],
};
