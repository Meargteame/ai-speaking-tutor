/** A built-in survival phrasebook for visitors to the United States: no AI needed, works offline. */
import type { Category } from "@/lib/course/types";

export const phrasebook: Category[] = [
  { id: "basics", title: "Basics", phrases: [
    { es: "Yes / No", en: "Yes / No" }, { es: "Please", en: "Please" }, { es: "Thank you", en: "Thank you" }, { es: "You're welcome", en: "You're welcome" },
    { es: "Excuse me", en: "Excuse me" }, { es: "I'm sorry", en: "I'm sorry" }, { es: "I don't understand", en: "I didn't understand" },
    { es: "Could you repeat that, please?", en: "Can you repeat that, please?" }, { es: "Could you speak more slowly?", en: "More slowly, please" }, { es: "Do you speak Spanish?", en: "Do you speak my language?" },
  ] },
  { id: "eat", title: "Café and food", phrases: [
    { es: "A table for two, please", en: "A table for two, please" }, { es: "Could I see the menu?", en: "The menu, please" }, { es: "I'd like a coffee, please", en: "A coffee, please" },
    { es: "I'm vegetarian", en: "I'm vegetarian" }, { es: "I'm allergic to peanuts", en: "I'm allergic to peanuts" },
    { es: "Could we have the check, please?", en: "The check, please", note: "In the U.S. a tip of 15 to 20 percent is usual in restaurants; it is not included in the check." }, { es: "It was delicious!", en: "It was delicious!" },
  ] },
  { id: "around", title: "Getting around", phrases: [
    { es: "Where is the station?", en: "Where is the station?" }, { es: "How do I get to downtown?", en: "How do I get to the center?" }, { es: "Is it far?", en: "Is it far?" },
    { es: "One ticket to Boston, please", en: "A ticket to Boston, please" }, { es: "When does the bus leave?", en: "When does the bus leave?" }, { es: "Which platform?", en: "Which platform?" },
    { es: "Could you drop me here, please?", en: "Can you drop me here, please?", note: "Handy in a taxi or a ride-hailing car." },
  ] },
  { id: "stay", title: "Hotel", phrases: [
    { es: "I have a reservation", en: "I have a reservation" }, { es: "A room for two, please", en: "A room for two, please" }, { es: "What's the wifi password?", en: "What is the wifi password?" },
    { es: "What time is breakfast?", en: "What time is breakfast?" }, { es: "It doesn't work", en: "It doesn't work" }, { es: "Could I have a towel?", en: "Can I have a towel?" },
  ] },
  { id: "help", title: "Health and emergencies", phrases: [
    { es: "I have a headache", en: "I have a headache" }, { es: "It hurts here", en: "It hurts here" }, { es: "I need a doctor", en: "I need a doctor" },
    { es: "Where is the pharmacy?", en: "Where is the pharmacy?" }, { es: "Help!", en: "Help!" }, { es: "Call an ambulance", en: "Call an ambulance", note: "The emergency number in the U.S. is 911, for the police, an ambulance and the fire department." },
  ] },
];
