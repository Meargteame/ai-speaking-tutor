import type { Ask, LangRules, LessonDef, Phrase } from "@/lib/course/types";

/*
 * The French lessons, in the same shape as the Spanish ones: each lesson is
 * six phrases, one phrase to say out loud, and one question from Maya to
 * answer in your own words. Written as French is written in France, with a
 * straight apostrophe (j'ai, l'eau) and no space before ? or !.
 */

const p = (es: string, en: string): Phrase => ({ es, en });

/** One question per lesson, in lesson order. */
export const asks: Record<number, Ask[]> = {
  1: [
    {
  q: "Bonjour!",
  en: "Hello!",
  accept: ["bonjour", "salut", "bonsoir"],
  hint: "Bonjour!",
  tip: "Greet Maya back: “Bonjour” or “Salut”.",
  reply: "Bonjour! Bienvenue!",
  replyEn: "Hello! Welcome!",
},
    {
  q: "Comment tu t'appelles?",
  en: "What's your name?",
  accept: ["je m appelle _", "m appelle _", "moi c est _", "c est _", "je suis _"],
  hint: "Je m'appelle …",
  tip: "Say your name: “Je m'appelle…” or “Moi, c'est…”.",
  reply: "Enchantée! Moi, c'est Maya.",
  replyEn: "Nice to meet you! I'm Maya.",
},
    {
  q: "Tu viens d'où?",
  en: "Where are you from?",
  accept: ["je viens de _", "je viens des _", "je viens du _", "je viens d _", "viens de _", "je suis de _", "je suis _", "de _", "j habite a _"],
  hint: "Je viens de …",
  tip: "Say your city or country: “Je viens de…” or “Je suis de…”.",
  reply: "Super! Moi, je viens de Paris.",
  replyEn: "Great! I'm from Paris.",
},
    {
  q: "Salut! Ça va?",
  en: "Hi! How are you?",
  accept: ["ca va", "bien", "tres bien", "pas mal", "oui"],
  hint: "Ça va bien, merci. Et toi?",
  tip: "Say how you are: “Ça va bien”, “Très bien” or “Pas mal”.",
  reply: "Très bien, merci!",
  replyEn: "Very well, thanks!",
},
    {
  q: "Bonjour! Comment tu t'appelles, et tu viens d'où?",
  en: "Hello! What's your name, and where are you from?",
  accept: ["je m appelle _", "moi c est _", "je viens de _", "je viens du _", "je viens des _", "je viens d _", "je suis de _"],
  hint: "Je m'appelle … et je viens de …",
  tip: "Say your name and where you are from.",
  reply: "Enchantée! Bienvenue!",
  replyEn: "Nice to meet you! Welcome!",
},
  ],
  2: [
    {
  q: "Bonjour! Qu'est-ce que vous prenez?",
  en: "Hello! What will you have?",
  accept: ["cafe", "the", "jus", "orange"],
  hint: "Un café, s'il vous plaît.",
  tip: "Choose a drink: “Un café”, “Un thé” or “Un jus d'orange”.",
  reply: "Très bien! Tout de suite.",
  replyEn: "Very good! Right away.",
},
    {
  q: "Et pour manger?",
  en: "And to eat?",
  accept: ["croissant", "croque _", "croque", "salade"],
  hint: "Un croissant, s'il vous plaît.",
  tip: "Choose some food: “Un croissant”, “Un croque-monsieur” or “Une salade”.",
  reply: "Parfait!",
  replyEn: "Perfect!",
},
    {
  q: "Voilà votre café. Autre chose?",
  en: "Here is your coffee. Anything else?",
  accept: ["combien", "c est combien", "ca fait combien", "combien ca fait"],
  hint: "Non, merci. C'est combien?",
  tip: "Ask the price: “C'est combien?” or “Ça fait combien?”",
  reply: "Ça fait deux euros.",
  replyEn: "That's two euros.",
},
    {
  q: "Ça fait six euros. Par carte ou en espèces?",
  en: "That's six euros. By card or in cash?",
  accept: ["carte", "especes", "liquide"],
  hint: "Je paie par carte.",
  tip: "Say how you will pay: “Je paie par carte” or “Je paie en espèces”.",
  reply: "Merci beaucoup! Bonne journée!",
  replyEn: "Thank you very much! Have a nice day!",
},
    {
  q: "Bonjour! Vous désirez?",
  en: "Hello! What would you like?",
  accept: ["cafe", "the", "jus", "orange", "croissant", "croque _", "croque", "salade"],
  hint: "Un thé et un croissant, s'il vous plaît.",
  tip: "Order something: a drink, some food, or both.",
  reply: "Très bien! Tout de suite.",
  replyEn: "Very good! Right away.",
},
  ],
  3: [
    {
  q: "Tu cherches quoi?",
  en: "What are you looking for?",
  accept: ["gare", "musee", "pharmacie", "toilettes", "ou est _", "ou sont _"],
  hint: "Où est la gare?",
  tip: "Name a place: “la gare”, “le musée”, “la pharmacie” or “les toilettes”.",
  reply: "Ah! C'est tout près.",
  replyEn: "Ah! It's very close.",
},
    {
  q: "Le café, c'est à gauche ou à droite?",
  en: "The café: is it on the left or on the right?",
  accept: ["a gauche", "a droite", "tout droit", "gauche", "droite"],
  hint: "C'est à gauche.",
  tip: "Choose a direction: “à gauche”, “à droite” or “tout droit”.",
  reply: "Merci beaucoup!",
  replyEn: "Thank you very much!",
},
    {
  q: "Bonjour! Je peux vous aider?",
  en: "Hello! Can I help you?",
  accept: ["ou est _", "ou est la _", "ou est le _", "ou sont _", "perdu", "perdue", "loin"],
  hint: "Oui, merci. Où est la …?",
  tip: "Ask for a place: “Où est la gare?”, or say “Je suis perdu”.",
  reply: "C'est tout droit, à cinq minutes.",
  replyEn: "It's straight ahead, five minutes away.",
},
    {
  q: "Tu prends le métro ou le bus?",
  en: "Are you taking the metro or the bus?",
  accept: ["metro", "bus", "pied", "taxi", "velo"],
  hint: "Je prends le métro.",
  tip: "Say how you travel: “le métro”, “le bus” or “à pied”.",
  reply: "Bonne idée!",
  replyEn: "Good idea!",
},
    {
  q: "Excusez-moi, où est la gare?",
  en: "Excuse me, where is the station?",
  accept: ["gauche", "droite", "tout droit", "loin", "pres", "metro", "bus", "pied"],
  hint: "Allez tout droit, et tournez à …",
  tip: "Help Maya: say “à gauche”, “à droite” or “tout droit”.",
  reply: "Merci beaucoup! Bonne journée!",
  replyEn: "Thank you very much! Have a good day!",
},
  ],
  4: [
    {
  q: "Bonjour! Qu'est-ce que je vous sers?",
  en: "Hello! What can I get you?",
  accept: ["pommes", "pomme", "fraises", "fraise"],
  hint: "Un kilo de pommes, s'il vous plaît.",
  tip: "Choose some fruit: “Des pommes” or “Des fraises”.",
  reply: "Voilà! Elles sont très bonnes.",
  replyEn: "Here you are! They are very good.",
},
    {
  q: "Bonjour! Vous cherchez quelque chose?",
  en: "Hello! Are you looking for something?",
  accept: ["vous avez _", "vous avez du _", "vous avez des _", "vous avez une _", "vous avez un _", "qu est ce que vous avez", "pain", "baguette", "fromage", "comte"],
  hint: "Oui. Vous avez du …?",
  tip: "Ask what they have: “Vous avez du pain?” or “Vous avez du fromage?”",
  reply: "Oui, bien sûr! Regardez.",
  replyEn: "Yes, of course! Have a look.",
},
    {
  q: "Et avec ça?",
  en: "Anything else?",
  accept: ["c est tout", "c est tout merci", "non merci", "non c est tout", "et aussi _", "et aussi du _", "et aussi des _", "et aussi un _", "et aussi une _", "je voudrais _", "je voudrais du _", "je voudrais des _", "je voudrais un _", "je voudrais une _", "ca fait combien", "ca fait combien en tout", "c est combien"],
  hint: "C'est tout, merci.",
  tip: "Say you are done: “C'est tout, merci”. Or add something: “Et aussi une baguette”.",
  reply: "Très bien. Ça fait douze euros.",
  replyEn: "Very good. That's twelve euros.",
},
    {
  q: "Bonjour! Qu'est-ce que je vous sers?",
  en: "Hello! What can I get you?",
  accept: ["pommes", "pomme", "fraises", "fraise", "pain", "baguette", "fromage", "comte", "vous avez _", "vous avez du _", "vous avez des _"],
  hint: "Un kilo de pommes et une baguette, s'il vous plaît.",
  tip: "Order something: some fruit, some bread, some cheese, or all three.",
  reply: "Très bien! Et avec ça?",
  replyEn: "Very good! Anything else?",
},
  ],
  5: [
    {
  q: "On est quel jour aujourd'hui?",
  en: "What day is it today?",
  accept: ["on est _", "c est _", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
  hint: "Aujourd'hui, on est …",
  tip: "Say the day: “On est lundi” or “On est samedi”.",
  reply: "Super, merci!",
  replyEn: "Great, thanks!",
},
    {
  q: "Pardon, quelle heure est-il?",
  en: "Excuse me, what time is it?",
  accept: ["il est _ heures", "il est _ heure", "_ heures", "_ heure", "_ heures et demie", "_ heure et demie", "il est midi", "il est minuit", "midi", "minuit"],
  hint: "Il est … heures.",
  tip: "Say the time: “Il est trois heures” or “Il est midi”.",
  reply: "Merci! C'est l'heure du café.",
  replyEn: "Thanks! It's coffee time.",
},
    {
  q: "Tu es libre samedi?",
  en: "Are you free on Saturday?",
  accept: ["oui", "je suis libre", "non", "je ne peux pas", "desole", "desolee", "je travaille", "peut etre _"],
  hint: "Oui, je suis libre.",
  tip: "Say yes or no: “Oui, je suis libre” or “Désolé, je ne peux pas”.",
  reply: "D'accord, merci!",
  replyEn: "OK, thanks!",
},
    {
  q: "Samedi, on se retrouve où?",
  en: "On Saturday, where shall we meet?",
  accept: ["devant _", "devant _ _", "au _", "a la _", "a l _", "a _"],
  hint: "Devant le …",
  tip: "Say a place: “Devant le musée” or “Au café”.",
  reply: "D'accord! À samedi!",
  replyEn: "OK! See you Saturday!",
},
    {
  q: "On se retrouve à quelle heure samedi?",
  en: "What time shall we meet on Saturday?",
  accept: ["a _ heures", "a _ heure", "_ heures", "_ heure", "a _ heures et demie", "_ heures et demie", "a midi", "midi"],
  hint: "À … heures.",
  tip: "Say a time: “À sept heures” or “À midi”.",
  reply: "Parfait! À samedi!",
  replyEn: "Perfect! See you Saturday!",
},
  ],
  6: [
    {
  q: "Bonsoir! Bienvenue à l'hôtel. Vous avez une réservation?",
  en: "Good evening! Welcome to the hotel. Do you have a booking?",
  accept: ["reservation", "au nom de _", "pour _ nuit", "pour _ nuits", "une chambre", "oui", "non"],
  hint: "Oui, j'ai une réservation au nom de …",
  tip: "Say you have a booking, and give your name: “J'ai une réservation au nom de …”",
  reply: "Parfait, je regarde.",
  replyEn: "Perfect, I'll have a look.",
},
    {
  q: "Une chambre simple ou double?",
  en: "A single or a double room?",
  accept: ["simple", "double", "salle de bains", "salle de bain", "vue sur la mer"],
  hint: "Une chambre double, s'il vous plaît.",
  tip: "Choose a room: “Une chambre simple” or “Une chambre double”.",
  reply: "Très bien. C'est quatre-vingts euros la nuit.",
  replyEn: "Very good. It's eighty euros a night.",
},
    {
  q: "Voici votre clé. Vous avez une question?",
  en: "Here is your key. Do you have a question?",
  accept: ["wifi", "ascenseur", "petit dejeuner", "quelle heure", "ou est _", "non merci"],
  hint: "Oui. Quel est le code wifi?",
  tip: "Ask about the wifi, the lift (elevator) or breakfast.",
  reply: "Bonne question! Tout est sur cette carte.",
  replyEn: "Good question! It's all on this card.",
},
    {
  q: "Réception, bonsoir! Il y a un problème?",
  en: "Reception, good evening! Is there a problem?",
  accept: ["ne marche pas", "marche pas", "pas de _", "bruyant", "changer de chambre", "probleme"],
  hint: "Oui, le chauffage ne marche pas.",
  tip: "Say what's wrong: “La douche ne marche pas” or “Il n'y a pas de serviettes”.",
  reply: "Oh, désolée! J'arrive tout de suite.",
  replyEn: "Oh, sorry! I'm coming right away.",
},
    {
  q: "Bonsoir! Je peux vous aider?",
  en: "Good evening! Can I help you?",
  accept: ["reservation", "chambre", "pour _ nuit", "pour _ nuits", "au nom de _"],
  hint: "Bonsoir. J'ai une réservation au nom de …",
  tip: "Check in: say you have a booking, or ask for a room.",
  reply: "Bienvenue! Voici votre clé.",
  replyEn: "Welcome! Here is your key.",
},
  ],
};

export const defs: Record<number, LessonDef[]> = {
  1: [
    {
  speak: p("Au revoir, à bientôt!", "Goodbye, see you soon!"),
  tip: "Say “au revoir” as oh-ruh-VWAR, with a soft r from the back of the throat. Hear it slowly, then try again.",
  phrases: [p("Bonjour", "Hello"), p("Salut", "Hi"), p("Bonsoir", "Good evening"), p("Au revoir", "Goodbye"), p("À bientôt", "See you soon"), p("Bonne journée", "Have a good day")],
},
    {
  speak: p("Je m'appelle Paul", "My name is Paul"),
  tip: "In “m'appelle” the last e is silent: ma-PELL. Hear it slowly, then try again.",
  phrases: [p("Comment tu t'appelles?", "What's your name?"), p("Comment vous appelez-vous?", "What is your name? (polite)"), p("Je m'appelle Paul", "My name is Paul"), p("Moi, c'est Léa", "I'm Léa"), p("Enchanté", "Nice to meet you (a woman writes Enchantée)"), p("Et toi?", "And you?")],
},
    {
  speak: p("Je viens de Londres", "I'm from London"),
  tip: "In “viens” the “en” goes through your nose, with no real n sound: vyeh(n), never vee-ENS. Hear it slowly, then try again.",
  phrases: [p("Tu viens d'où?", "Where are you from?"), p("Vous venez d'où?", "Where are you from? (polite)"), p("Je viens de Londres", "I'm from London"), p("Je suis de New York", "I'm from New York"), p("Je suis anglais", "I am English (anglaise for a woman)"), p("J'habite à Paris", "I live in Paris")],
},
    {
  speak: p("Ça va bien, merci", "I'm fine, thanks"),
  tip: "The ç is an s sound: sa va. In “merci”, say mair-SEE with a soft throat r. Hear it slowly, then try again.",
  phrases: [p("Ça va?", "How are you?"), p("Ça va bien, merci", "I'm fine, thanks"), p("Comment allez-vous?", "How are you? (polite)"), p("Très bien, merci", "Very well, thank you"), p("Pas mal", "Not bad"), p("Et vous?", "And you? (polite)")],
},
    {
  speak: p("Je m'appelle Paul et je viens de Londres", "My name is Paul and I'm from London"),
  tip: "In “Paul” you say the l. In “Londres” the final s is silent: LON-druh. Hear it slowly, then try again.",
  phrases: [p("Bonjour", "Hello"), p("Je m'appelle Paul", "My name is Paul"), p("Enchanté", "Nice to meet you (a woman writes Enchantée)"), p("Tu viens d'où?", "Where are you from?"), p("Je viens de Londres", "I'm from London"), p("Au revoir", "Goodbye")],
},
  ],
  2: [
    {
  speak: p("Un café, s'il vous plaît", "A coffee, please"),
  tip: "Say “s'il vous plaît” as three quick beats: seel-voo-PLEH. The final t is silent. Hear it slowly, then try again.",
  phrases: [p("Un café", "A coffee"), p("Un thé", "A tea"), p("Un jus d'orange", "An orange juice"), p("S'il vous plaît", "Please"), p("Un café, s'il vous plaît", "A coffee, please"), p("Pour moi, un thé", "For me, a tea")],
},
    {
  speak: p("Je voudrais un croissant", "I would like a croissant"),
  tip: "In “voudrais”, the “ais” sounds like “eh” and the s is silent: voo-DREH. In “croissant”, don't say the final t: krwa-SAHN. Hear it slowly, then try again.",
  phrases: [p("Un croissant", "A croissant"), p("Un croque-monsieur", "A toasted ham and cheese sandwich"), p("Une salade", "A salad"), p("Je voudrais un croissant", "I would like a croissant"), p("Je vais prendre une salade", "I'll have a salad"), p("Et pour moi, un croque-monsieur", "And for me, a toasted ham and cheese sandwich")],
},
    {
  speak: p("Ça fait combien, s'il vous plaît?", "How much is the total, please?"),
  tip: "“Combien” ends in a nasal sound: koh(n)-byeh(n), said through the nose, without a real n at the end. Let your voice rise at the end, like a question. Hear it slowly, then try again.",
  phrases: [p("C'est combien?", "How much is it?"), p("Ça fait combien?", "How much is the total?"), p("Ça fait six euros", "That's six euros"), p("C'est deux euros", "It's two euros"), p("C'est très cher", "It's very expensive"), p("Ce n'est pas cher", "It's not expensive")],
},
    {
  speak: p("Je paie par carte", "I'll pay by card"),
  tip: "“Paie” is one short sound, like “peh”. In “carte”, the r is soft, from the back of the throat: KART. Hear it slowly, then try again.",
  phrases: [p("L'addition, s'il vous plaît", "The bill, please"), p("Je paie par carte", "I'll pay by card"), p("Je paie en espèces", "I'll pay in cash"), p("Je peux payer par carte?", "Can I pay by card?"), p("Voilà", "Here you are"), p("Gardez la monnaie", "Keep the change")],
},
    {
  speak: p("Un thé et un croissant, s'il vous plaît", "A tea and a croissant, please"),
  tip: "“Et” is just “ay”: the t is silent. In “thé”, the h is silent too: just TAY. Keep it smooth, in one breath. Hear it slowly, then try again.",
  phrases: [p("Un café, s'il vous plaît", "A coffee, please"), p("Je voudrais un croissant", "I would like a croissant"), p("Ça fait combien?", "How much is the total?"), p("L'addition, s'il vous plaît", "The bill, please"), p("Je paie par carte", "I'll pay by card"), p("Merci beaucoup", "Thank you very much")],
},
  ],
  3: [
    {
  speak: p("Où est la gare?", "Where is the station?"),
  tip: "“Où” sounds like “oo” and “est” is a short “eh”. The s and t are silent: oo-eh-la-GAR. Let your voice rise at the end. Hear it slowly, then try again.",
  phrases: [p("La gare", "The train station"), p("Le musée", "The museum"), p("La pharmacie", "The pharmacy"), p("Les toilettes", "The toilets"), p("Où est la gare?", "Where is the station?"), p("Où sont les toilettes?", "Where are the toilets?")],
},
    {
  speak: p("Tournez à droite", "Turn right"),
  tip: "“Droite” sounds like “drwat”: say the t at the end. The French r is soft, made at the back of the throat. Hear it slowly, then try again.",
  phrases: [p("À gauche", "On the left"), p("À droite", "On the right"), p("Tout droit", "Straight ahead"), p("Tournez à gauche", "Turn left"), p("Tournez à droite", "Turn right"), p("Allez tout droit", "Go straight ahead")],
},
    {
  speak: p("Excusez-moi, où est le musée?", "Excuse me, where is the museum?"),
  tip: "Say “ex-ku-zay-MWA”. In “musée”, say “ee” with your lips round, as if to whistle: mu-ZAY. Hear it slowly, then try again.",
  phrases: [p("Excusez-moi", "Excuse me"), p("Où est le musée?", "Where is the museum?"), p("C'est loin?", "Is it far?"), p("C'est près d'ici", "It's near here"), p("C'est à cinq minutes", "It's five minutes away"), p("Je suis perdu", "I am lost (Je suis perdue for a woman)")],
},
    {
  speak: p("Je prends le métro", "I take the metro"),
  tip: "In “prends”, the n, d and s are silent: push the vowel through your nose, like “prahn” without the n. Then “may-TRO”. Hear it slowly, then try again.",
  phrases: [p("Le métro", "The metro"), p("Le bus", "The bus"), p("À pied", "On foot"), p("Je prends le métro", "I take the metro"), p("Je vais à la gare", "I am going to the station"), p("Un ticket, s'il vous plaît", "A ticket, please")],
},
    {
  speak: p("Excusez-moi, où est la pharmacie?", "Excuse me, where is the pharmacy?"),
  tip: "“ph” is an f sound, and the stress is light on the last part: far-ma-SEE. Hear it slowly, then try again.",
  phrases: [p("Excusez-moi", "Excuse me"), p("Où est la gare?", "Where is the station?"), p("C'est loin?", "Is it far?"), p("Tournez à gauche", "Turn left"), p("Allez tout droit", "Go straight ahead"), p("Je prends le métro", "I take the metro")],
},
  ],
  4: [
    {
  speak: p("Un kilo de pommes, s'il vous plaît", "A kilo of apples, please"),
  tip: "“Pommes” is one short syllable, POM. The -es at the end is silent. Hear it slowly, then try again.",
  phrases: [p("Des pommes", "Some apples"), p("Des fraises", "Some strawberries"), p("Un kilo de pommes", "A kilo of apples"), p("Une barquette de fraises", "A small box of strawberries"), p("Je voudrais des fraises", "I would like some strawberries"), p("C'est combien, le kilo?", "How much is it per kilo?")],
},
    {
  speak: p("Vous avez du fromage?", "Do you have any cheese?"),
  tip: "Join “vous” and “avez”: the s becomes a z sound, voo-za-VAY. Let your voice rise at the end. Hear it slowly, then try again.",
  phrases: [p("Du pain", "Some bread"), p("Une baguette", "A baguette"), p("Du fromage", "Some cheese"), p("Un morceau de comté", "A piece of Comté cheese"), p("Vous avez du fromage?", "Do you have any cheese?"), p("Qu'est-ce que vous avez?", "What do you have?")],
},
    {
  speak: p("C'est tout, merci", "That's all, thank you"),
  tip: "The t at the end of “tout” is silent: say TOO. “C'est” sounds like “say”. Hear it slowly, then try again.",
  phrases: [p("Et avec ça?", "Anything else?"), p("Et aussi une baguette", "And a baguette too"), p("C'est tout, merci", "That's all, thank you"), p("Non, merci", "No, thank you"), p("Ça fait combien en tout?", "How much is that altogether?"), p("Ça fait douze euros", "That's twelve euros")],
},
    {
  speak: p("Une baguette et du fromage, s'il vous plaît", "A baguette and some cheese, please"),
  tip: "For “du”, round your lips as if to say “oo”, then say “ee”. Keep it all in one smooth breath. Hear it slowly, then try again.",
  phrases: [p("Un kilo de pommes, s'il vous plaît", "A kilo of apples, please"), p("Vous avez du fromage?", "Do you have any cheese?"), p("Une baguette, s'il vous plaît", "A baguette, please"), p("C'est combien, le kilo?", "How much is it per kilo?"), p("C'est tout, merci", "That's all, thank you"), p("Ça fait combien en tout?", "How much is that altogether?")],
},
  ],
  5: [
    {
  speak: p("Aujourd'hui, on est lundi", "Today is Monday"),
  tip: "Say “aujourd'hui” as oh-zhoor-DWEE. The j is soft, like the s in “measure”, and the last part is quick: dwee. Hear it slowly, then try again.",
  phrases: [p("Aujourd'hui", "Today"), p("Demain", "Tomorrow"), p("Lundi", "Monday"), p("Samedi", "Saturday"), p("On est quel jour?", "What day is it?"), p("Aujourd'hui, on est lundi", "Today is Monday")],
},
    {
  speak: p("Il est trois heures", "It is three o'clock"),
  tip: "The h in “heures” is silent, so the s of “trois” joins on as a z sound: trwa-ZER. Hear it slowly, then try again.",
  phrases: [p("Quelle heure est-il?", "What time is it?"), p("Il est midi", "It is noon"), p("Il est trois heures", "It is three o'clock"), p("Il est huit heures et demie", "It is half past eight"), p("À quelle heure?", "At what time?"), p("À sept heures", "At seven o'clock")],
},
    {
  speak: p("Tu es libre samedi?", "Are you free on Saturday?"),
  tip: "In “libre”, the final e is almost silent: LEEBR. Make the r soft, at the back of your throat, and let your voice rise at the end. Hear it slowly, then try again.",
  phrases: [p("Tu es libre ce soir?", "Are you free tonight?"), p("Tu es libre samedi?", "Are you free on Saturday?"), p("Oui, je suis libre", "Yes, I'm free"), p("Désolé, je ne peux pas", "Sorry, I can't (a woman writes Désolée)"), p("Je travaille demain", "I'm working tomorrow"), p("Peut-être dimanche?", "Maybe Sunday?")],
},
    {
  speak: p("On se retrouve à quelle heure?", "What time shall we meet?"),
  tip: "“On” is a nasal sound: say it through your nose and don't touch the n. In “heure”, the h is silent: just ER with rounded lips. Hear it slowly, then try again.",
  phrases: [p("On se retrouve où?", "Where shall we meet?"), p("On se retrouve à quelle heure?", "What time shall we meet?"), p("Devant le musée", "In front of the museum"), p("Au café", "At the café"), p("D'accord", "OK"), p("À samedi!", "See you Saturday!")],
},
    {
  speak: p("À sept heures, devant le musée", "At seven o'clock, in front of the museum"),
  tip: "The p in “sept” is silent, and the t joins onto “heures”: seh-TER. Hear it slowly, then try again.",
  phrases: [p("Tu es libre samedi?", "Are you free on Saturday?"), p("Oui, je suis libre", "Yes, I'm free"), p("Désolé, je ne peux pas", "Sorry, I can't (a woman writes Désolée)"), p("On se retrouve à quelle heure?", "What time shall we meet?"), p("À sept heures", "At seven o'clock"), p("D'accord, à samedi!", "OK, see you Saturday!")],
},
  ],
  6: [
    {
  speak: p("J'ai une réservation", "I have a booking"),
  tip: "In “réservation”, the s between two vowels sounds like z, and the end is a soft nasal “syon” with no real n: ray-zair-va-SYON. Hear it slowly, then try again.",
  phrases: [p("J'ai une réservation", "I have a booking"), p("Au nom de Smith", "In the name of Smith"), p("Pour une nuit", "For one night"), p("Pour deux nuits", "For two nights"), p("Voici mon passeport", "Here is my passport"), p("Vous avez une chambre?", "Do you have a room?")],
},
    {
  speak: p("Je voudrais une chambre double", "I would like a double room"),
  tip: "In “chambre”, ch sounds like English sh, and “am” is a nasal sound with no m: SHAHN-bruh. Hear it slowly, then try again.",
  phrases: [p("Une chambre simple", "A single room"), p("Une chambre double", "A double room"), p("Avec salle de bains", "With a bathroom"), p("Avec vue sur la mer", "With a sea view"), p("Je voudrais une chambre double", "I would like a double room"), p("C'est combien, la nuit?", "How much is it per night?")],
},
    {
  speak: p("Où est l'ascenseur?", "Where is the lift (elevator)?"),
  tip: "Say “ascenseur” as a-sahn-SEUR: the c before e is an s, and “eu” is like the “ur” in “fur” with rounded lips. Let your voice rise at the end. Hear it slowly, then try again.",
  phrases: [p("La clé", "The key"), p("Le code wifi", "The wifi code"), p("L'ascenseur", "The lift (elevator)"), p("Où est l'ascenseur?", "Where is the lift (elevator)?"), p("Quel est le code wifi?", "What is the wifi code?"), p("Le petit-déjeuner est à quelle heure?", "What time is breakfast?")],
},
    {
  speak: p("Le chauffage ne marche pas", "The heating doesn't work"),
  tip: "In “chauffage”, ch is sh, “au” is oh, and the g is soft like the s in “measure”: show-FAHZH. Keep “ne” short and light. Hear it slowly, then try again.",
  phrases: [p("Il y a un problème", "There is a problem"), p("Le chauffage ne marche pas", "The heating doesn't work"), p("La douche ne marche pas", "The shower doesn't work"), p("Il n'y a pas de serviettes", "There are no towels"), p("C'est très bruyant", "It's very noisy"), p("Je peux changer de chambre?", "Can I change rooms?")],
},
    {
  speak: p("J'ai une réservation pour deux nuits", "I have a booking for two nights"),
  tip: "The s in “nuits” is silent, and “nuit” is one quick sound, like “nwee” with rounded lips: deu NWEE. Hear it slowly, then try again.",
  phrases: [p("J'ai une réservation", "I have a booking"), p("Pour deux nuits", "For two nights"), p("Je voudrais une chambre double", "I would like a double room"), p("Quel est le code wifi?", "What is the wifi code?"), p("La douche ne marche pas", "The shower doesn't work"), p("Vous pouvez m'aider?", "Can you help me?")],
},
  ],
};

/** Phrases with a picture in public/words. */
const pictures: Record<string, string> = {
  "Un café": "cafe", "Un thé": "te", "Une salade": "ensalada",
  "La gare": "estacion", "Le musée": "museo", "La pharmacie": "pharmacy",
  "À gauche": "izquierda", "À droite": "derecha", "Tout droit": "recto", "Le bus": "autobus",
};

/** Phrases an English speaker could translate the same way. Never a wrong answer for each other. */
const twins: [string, string][] = [["Comment tu t'appelles?", "Comment vous appelez-vous?"], ["Tu viens d'où?", "Vous venez d'où?"], ["Ça va?", "Comment allez-vous?"], ["Et toi?", "Et vous?"], ["C'est combien?", "Ça fait combien?"], ["Ça fait combien en tout?", "Ça fait combien?"]];

/** Words that would also make a phrase right, so they are never offered as wrong ones. */
const alsoRight: Record<string, string[]> = {
  "Bonjour": ["Salut"],
  "Au revoir": ["Salut"],
  "Enchanté": ["Enchantée"],
  "Je suis anglais": ["anglaise"],
  "Je suis perdu": ["perdue"],
  "Je viens de Londres": ["suis"],
  "Je paie par carte": ["paye"],
  "Je paie en espèces": ["paye", "liquide"],
  "Ça fait combien?": ["C'est"],
  "C'est combien?": ["Ça fait"],
  "Où est la gare?": ["pharmacie"],
  "Où est le musée?": ["métro", "bus"],
  "Tournez à gauche": ["droite"],
  "Tournez à droite": ["gauche"],
  "C'est à cinq minutes": ["deux", "dix"],
  "Je prends le métro": ["bus"],
  "Je vais à la gare": ["pharmacie"],
  "Ça fait combien en tout?": ["c'est"],
  "Je voudrais des fraises": ["une barquette de"],
  "Désolé, je ne peux pas": ["Désolée"],
  "Aujourd'hui, on est lundi": ["c'est"],
  "La clé": ["clef"],
  "C'est très bruyant": ["trop"],
  "Le chauffage ne marche pas": ["fonctionne"],
  "La douche ne marche pas": ["fonctionne"],
};

/** Words learners really do mix up, the likeliest first: the best wrong answers, once they have been taught. */
const mixUps: Record<string, string[]> = {
  un: ["une"], une: ["un"], le: ["la"], la: ["le"], les: ["des"], des: ["les"],
  je: ["tu"], tu: ["je"], suis: ["ai"], ai: ["suis"], est: ["es"], es: ["est"], sont: ["est"],
  de: ["à"], à: ["de"], au: ["aux"], du: ["des"], pour: ["par"], par: ["pour"], avec: ["de"],
  bonjour: ["bonsoir"], bonsoir: ["bonjour"], merci: ["pardon"], où: ["comment", "quoi"], combien: ["comment"],
  voudrais: ["veux"], veux: ["voudrais"], mon: ["ma"], ma: ["mon"],
};

/** What the practice generator needs to know about French. */
export const rules: LangRules = {
  twins, alsoRight, mixUps, pictures, and: "et",
  // As the grader compares them: lowercase, no accents, an apostrophe read as a space (d', l').
  dangling: ["de", "d", "du", "des", "a", "au", "aux", "en", "le", "la", "les", "l", "un", "une", "pour", "par", "avec", "et", "chez", "appelle", "voudrais", "veux", "mon", "ma", "mes"],
};
