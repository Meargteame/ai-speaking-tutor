/** A built-in survival phrasebook: no AI needed, works offline. */
import type { Category } from "@/lib/course/types";

export const phrasebook: Category[] = [
  { id: "basics", title: "Basics", phrases: [
    { es: "Oui / Non", en: "Yes / No" }, { es: "S'il vous plaît", en: "Please", note: "S'il te plaît to a friend." }, { es: "Merci", en: "Thank you" }, { es: "De rien", en: "You’re welcome" },
    { es: "Pardon", en: "Sorry / Excuse me", note: "Excusez-moi is the polite way to get someone’s attention." }, { es: "Je ne comprends pas", en: "I don’t understand" },
    { es: "Vous pouvez répéter, s'il vous plaît?", en: "Can you repeat that, please?" }, { es: "Plus lentement, s'il vous plaît", en: "More slowly, please" }, { es: "Vous parlez anglais?", en: "Do you speak English?" },
  ] },
  { id: "eat", title: "Café and food", phrases: [
    { es: "Une table pour deux, s'il vous plaît", en: "A table for two, please" }, { es: "La carte, s'il vous plaît", en: "The menu, please" }, { es: "Je voudrais un café crème", en: "I’d like a coffee with milk" },
    { es: "Je suis végétarien", en: "I’m vegetarian", note: "Say végétarienne if you are a woman." }, { es: "Je suis allergique aux fruits à coque", en: "I’m allergic to nuts" },
    { es: "Qu'est-ce que vous me conseillez?", en: "What do you recommend?" }, { es: "L'addition, s'il vous plaît", en: "The bill, please" }, { es: "C'était délicieux", en: "It was delicious" },
  ] },
  { id: "around", title: "Getting around", phrases: [
    { es: "Où est la gare?", en: "Where is the station?" }, { es: "Pour aller au centre-ville?", en: "How do I get to the town center?" }, { es: "C'est loin?", en: "Is it far?" },
    { es: "Un aller-retour", en: "A return (round-trip) ticket" }, { es: "Le train part à quelle heure?", en: "What time does the train leave?" }, { es: "C'est combien, le taxi pour l'aéroport?", en: "How much is a taxi to the airport?" },
    { es: "Vous pouvez vous arrêter ici, s'il vous plaît?", en: "Can you stop here, please?" }, { es: "Je suis perdu", en: "I’m lost", note: "Say perdue if you are a woman. It sounds the same." },
  ] },
  { id: "shop", title: "Shopping", phrases: [
    { es: "C'est combien?", en: "How much is it?" }, { es: "C'est très cher", en: "It’s very expensive" }, { es: "Vous avez moins cher?", en: "Do you have something cheaper?" },
    { es: "Je le prends", en: "I’ll take it" }, { es: "Je peux payer par carte?", en: "Can I pay by card?" }, { es: "Je regarde, merci", en: "I’m just looking, thanks" },
    { es: "Vous l'avez dans une autre taille?", en: "Do you have this in another size?" }, { es: "Je peux avoir un sac?", en: "Could I have a bag?" },
  ] },
  { id: "hotel", title: "Hotel", phrases: [
    { es: "J'ai une réservation", en: "I have a reservation" }, { es: "Le petit-déjeuner est à quelle heure?", en: "What time is breakfast?" }, { es: "Quel est le mot de passe du wifi?", en: "What’s the wifi password?", note: "Also: le code wifi." },
    { es: "Il fait très froid dans la chambre", en: "The room is very cold" }, { es: "J'ai besoin d'une serviette", en: "I need a towel" }, { es: "Je peux laisser mes bagages ici?", en: "Can I leave my bags here?" },
  ] },
  { id: "help", title: "Help and health", phrases: [
    { es: "Au secours!", en: "Help!" }, { es: "J'ai besoin d'un médecin", en: "I need a doctor" }, { es: "J'ai mal à la tête", en: "I have a headache" },
    { es: "Où est la pharmacie?", en: "Where is the pharmacy?" }, { es: "Appelez une ambulance", en: "Call an ambulance", note: "In France the emergency number is 112 (or 15 for an ambulance)." }, { es: "J'ai perdu mon passeport", en: "I’ve lost my passport" },
  ] },
  { id: "chat", title: "Small talk", phrases: [
    { es: "Je m'appelle… et toi?", en: "My name is… and you?" }, { es: "C'est la première fois que je viens", en: "It’s my first time here" }, { es: "J'apprends le français", en: "I’m learning French" },
    { es: "Tu fais quoi dans la vie?", en: "What do you do for a living?" }, { es: "J'adore cet endroit", en: "I love this place" }, { es: "À bientôt", en: "See you soon" },
  ] },
];
