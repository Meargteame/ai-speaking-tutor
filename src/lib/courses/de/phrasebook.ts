/** A built-in survival phrasebook: no AI needed, works offline. */
import type { Category } from "@/lib/course/types";

export const phrasebook: Category[] = [
  { id: "basics", title: "Basics", phrases: [
    { es: "Ja / Nein", en: "Yes / No" }, { es: "Bitte", en: "Please / You're welcome" }, { es: "Danke", en: "Thank you" }, { es: "Bitte schön", en: "You're welcome" },
    { es: "Entschuldigung", en: "Excuse me / Sorry" }, { es: "Ich verstehe nicht", en: "I don't understand" },
    { es: "Können Sie das bitte wiederholen?", en: "Can you repeat that, please?", note: "Kannst du das wiederholen? to a friend." }, { es: "Langsamer, bitte", en: "More slowly, please" }, { es: "Sprechen Sie Englisch?", en: "Do you speak English?" },
  ] },
  { id: "eat", title: "Café and food", phrases: [
    { es: "Einen Tisch für zwei, bitte", en: "A table for two, please" }, { es: "Die Speisekarte, bitte", en: "The menu, please" }, { es: "Einen Kaffee, bitte", en: "A coffee, please" },
    { es: "Ich bin Vegetarier", en: "I'm vegetarian", note: "Say Vegetarierin if you are a woman." }, { es: "Ich bin allergisch gegen Nüsse", en: "I'm allergic to nuts" },
    { es: "Die Rechnung, bitte", en: "The bill, please", note: "In Germany you say how much you are paying when the waiter comes: “Zusammen oder getrennt?” means together or separately." }, { es: "Es war sehr lecker!", en: "It was delicious!" },
  ] },
  { id: "around", title: "Getting around", phrases: [
    { es: "Wo ist der Bahnhof?", en: "Where is the station?" }, { es: "Wie komme ich zum Zentrum?", en: "How do I get to the center?" }, { es: "Ist es weit?", en: "Is it far?" },
    { es: "Eine Fahrkarte nach Berlin, bitte", en: "A ticket to Berlin, please" }, { es: "Wann fährt der Zug?", en: "When does the train leave?" }, { es: "Von welchem Gleis?", en: "From which platform?" },
    { es: "Muss ich die Fahrkarte entwerten?", en: "Do I have to validate my ticket?", note: "On many buses, trams and regional trains you must stamp a paper ticket before boarding." },
  ] },
  { id: "stay", title: "Hotel", phrases: [
    { es: "Ich habe eine Reservierung", en: "I have a reservation" }, { es: "Ein Doppelzimmer, bitte", en: "A double room, please" }, { es: "Wie ist das WLAN-Passwort?", en: "What is the wifi password?" },
    { es: "Wann gibt es Frühstück?", en: "What time is breakfast?" }, { es: "Es funktioniert nicht", en: "It doesn't work" }, { es: "Kann ich ein Handtuch haben?", en: "Can I have a towel?" },
  ] },
  { id: "help", title: "Health and emergencies", phrases: [
    { es: "Ich habe Kopfschmerzen", en: "I have a headache" }, { es: "Es tut hier weh", en: "It hurts here" }, { es: "Ich brauche einen Arzt", en: "I need a doctor" },
    { es: "Wo ist die Apotheke?", en: "Where is the pharmacy?" }, { es: "Hilfe!", en: "Help!" }, { es: "Rufen Sie einen Krankenwagen", en: "Call an ambulance", note: "The emergency number in Germany and all of Europe is 112." },
  ] },
];
