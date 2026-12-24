/** A built-in survival phrasebook: no AI needed, works offline. */
import type { Category } from "@/lib/course/types";

export const phrasebook: Category[] = [
  { id: "basics", title: "Basics", phrases: [
    { es: "Sì / No", en: "Yes / No" }, { es: "Per favore", en: "Please" }, { es: "Grazie", en: "Thank you" }, { es: "Prego", en: "You're welcome" },
    { es: "Scusi", en: "Excuse me / Sorry", note: "Scusa to a friend." }, { es: "Non capisco", en: "I don't understand" },
    { es: "Può ripetere, per favore?", en: "Can you repeat that, please?", note: "Puoi ripetere? to a friend." }, { es: "Più lentamente, per favore", en: "More slowly, please" }, { es: "Parla inglese?", en: "Do you speak English?" },
  ] },
  { id: "eat", title: "Café and food", phrases: [
    { es: "Un tavolo per due, per favore", en: "A table for two, please" }, { es: "Il menù, per favore", en: "The menu, please" }, { es: "Un caffè, per favore", en: "A coffee, please", note: "A plain “caffè” is an espresso." },
    { es: "Sono vegetariano", en: "I'm vegetarian", note: "Say vegetariana if you are a woman." }, { es: "Sono allergico alla frutta secca", en: "I'm allergic to nuts" },
    { es: "Il conto, per favore", en: "The bill, please" }, { es: "Era buonissimo!", en: "It was delicious!" },
  ] },
  { id: "around", title: "Getting around", phrases: [
    { es: "Dov'è la stazione?", en: "Where is the station?" }, { es: "Come arrivo in centro?", en: "How do I get to the center?" }, { es: "È lontano?", en: "Is it far?" },
    { es: "Un biglietto per Roma, per favore", en: "A ticket to Rome, please" }, { es: "A che ora parte il treno?", en: "What time does the train leave?" }, { es: "Da quale binario?", en: "From which platform?" },
    { es: "Si può convalidare il biglietto qui?", en: "Can I validate my ticket here?", note: "On Italian regional trains you must stamp a paper ticket before boarding." },
  ] },
  { id: "stay", title: "Hotel", phrases: [
    { es: "Ho una prenotazione", en: "I have a reservation" }, { es: "Una camera doppia, per favore", en: "A double room, please" }, { es: "Qual è la password del wifi?", en: "What is the wifi password?" },
    { es: "A che ora è la colazione?", en: "What time is breakfast?" }, { es: "Non funziona", en: "It doesn't work" }, { es: "Posso avere un asciugamano?", en: "Can I have a towel?" },
  ] },
  { id: "help", title: "Health and emergencies", phrases: [
    { es: "Ho mal di testa", en: "I have a headache" }, { es: "Mi fa male qui", en: "It hurts here" }, { es: "Ho bisogno di un medico", en: "I need a doctor" },
    { es: "Dov'è la farmacia?", en: "Where is the pharmacy?" }, { es: "Aiuto!", en: "Help!" }, { es: "Chiami un'ambulanza", en: "Call an ambulance", note: "The emergency number in Italy and all of Europe is 112." },
  ] },
];
