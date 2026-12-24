/** A built-in survival phrasebook: no AI needed, works offline. House romaji, with the voice in kana. */
import type { Category } from "@/lib/course/types";

export const phrasebook: Category[] = [
  { id: "basics", title: "Basics", phrases: [
    { es: "Hai / Iie", en: "Yes / No" }, { es: "Onegaishimasu", en: "Please", note: "Also “please (go ahead)” when you hand something over." }, { es: "Arigatō gozaimasu", en: "Thank you", note: "Arigatō to a friend." },
    { es: "Dō itashimashite", en: "You're welcome" }, { es: "Sumimasen", en: "Excuse me / Sorry", note: "The word to call a waiter or get past someone." }, { es: "Wakarimasen", en: "I don't understand" },
    { es: "Mō ichido onegaishimasu", en: "One more time, please" }, { es: "Yukkuri onegaishimasu", en: "Slowly, please" }, { es: "Eigo o hanasemasu ka", en: "Do you speak English?" },
  ] },
  { id: "eat", title: "Café and food", phrases: [
    { es: "Futari desu", en: "A table for two" }, { es: "Menyū o onegaishimasu", en: "The menu, please" }, { es: "Kōhii o kudasai", en: "Coffee, please" },
    { es: "Bejitarian desu", en: "I'm vegetarian" }, { es: "Nattsu no arerugii ga arimasu", en: "I'm allergic to nuts" },
    { es: "Okaikei o onegaishimasu", en: "The bill, please", note: "In Japan you often pay at the register, not at the table." }, { es: "Oishikatta desu", en: "It was delicious" },
  ] },
  { id: "around", title: "Getting around", phrases: [
    { es: "Eki wa doko desu ka", en: "Where is the station?" }, { es: "Shibuya made onegaishimasu", en: "To Shibuya, please", note: "Said to a taxi driver; taxi doors open by themselves." }, { es: "Tōi desu ka", en: "Is it far?" },
    { es: "Kippu o ichimai kudasai", en: "One ticket, please" }, { es: "Densha wa nanji ni demasu ka", en: "What time does the train leave?" }, { es: "Nanban sen desu ka", en: "Which platform is it?" },
    { es: "Kono densha wa Tōkyō e ikimasu ka", en: "Does this train go to Tokyo?" },
  ] },
  { id: "stay", title: "Hotel", phrases: [
    { es: "Yoyaku shite imasu", en: "I have a reservation" }, { es: "Daburu no heya o onegaishimasu", en: "A double room, please" }, { es: "Wai-fai no pasuwaado wa nan desu ka", en: "What is the wifi password?" },
    { es: "Asagohan wa nanji desu ka", en: "What time is breakfast?" }, { es: "Tsukaemasen", en: "It doesn't work" }, { es: "Taoru o onegaishimasu", en: "A towel, please" },
  ] },
  { id: "help", title: "Health and emergencies", phrases: [
    { es: "Atama ga itai desu", en: "I have a headache" }, { es: "Koko ga itai desu", en: "It hurts here" }, { es: "Isha ga hitsuyō desu", en: "I need a doctor" },
    { es: "Yakkyoku wa doko desu ka", en: "Where is the pharmacy?" }, { es: "Tasukete kudasai", en: "Help!" }, { es: "Kyūkyūsha o yonde kudasai", en: "Call an ambulance", note: "The emergency number in Japan is 119 for an ambulance and 110 for the police." },
  ] },
];
