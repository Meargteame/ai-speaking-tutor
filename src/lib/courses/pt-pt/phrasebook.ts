/** A built-in survival phrasebook: no AI needed, works offline. */
import type { Category } from "@/lib/course/types";

export const phrasebook: Category[] = [
  { id: "basics", title: "Basics", phrases: [
    { es: "Sim / Não", en: "Yes / No" }, { es: "Por favor", en: "Please" }, { es: "Obrigado / Obrigada", en: "Thank you", note: "Men say obrigado, women say obrigada." }, { es: "De nada", en: "You're welcome" },
    { es: "Com licença", en: "Excuse me" }, { es: "Desculpe", en: "Sorry" }, { es: "Não percebi", en: "I didn't understand" },
    { es: "Pode repetir, por favor?", en: "Can you repeat that, please?" }, { es: "Mais devagar, por favor", en: "More slowly, please" }, { es: "Fala inglês?", en: "Do you speak English?", note: "To a stranger or an older person, use the verb in the he/she form (fala) or o senhor / a senhora. With friends, use tu: falas." },
  ] },
  { id: "eat", title: "Café and food", phrases: [
    { es: "Uma mesa para dois, por favor", en: "A table for two, please" }, { es: "A ementa, por favor", en: "The menu, please", note: "In Brazil it is o cardápio." }, { es: "Um café, por favor", en: "A coffee, please", note: "A small black coffee is um café (or uma bica in Lisbon). With milk: um galão or um meia de leite." },
    { es: "Sou vegetariano / vegetariana", en: "I'm vegetarian" }, { es: "Sou alérgico / alérgica a amendoins", en: "I'm allergic to peanuts" },
    { es: "A conta, por favor", en: "The check, please", note: "A couvert (bread, butter, olives) is often brought to the table and charged if you eat it." }, { es: "Estava delicioso!", en: "It was delicious!" },
  ] },
  { id: "around", title: "Getting around", phrases: [
    { es: "Onde fica a estação?", en: "Where is the station?" }, { es: "Como chego ao centro?", en: "How do I get to the center?" }, { es: "Fica longe?", en: "Is it far?" },
    { es: "Um bilhete para o Porto, por favor", en: "A ticket to Porto, please" }, { es: "A que horas sai o comboio?", en: "When does the train leave?" }, { es: "De que linha?", en: "From which platform?" },
    { es: "Pode deixar-me aqui, por favor", en: "Can you drop me here, please?", note: "Handy in a taxi or a ride-hailing car." },
  ] },
  { id: "stay", title: "Hotel", phrases: [
    { es: "Tenho uma reserva", en: "I have a reservation" }, { es: "Um quarto de casal, por favor", en: "A double room, please" }, { es: "Qual é a palavra-passe do wi-fi?", en: "What is the wi-fi password?" },
    { es: "A que horas é o pequeno-almoço?", en: "What time is breakfast?" }, { es: "Não funciona", en: "It doesn't work" }, { es: "Pode dar-me uma toalha?", en: "Can I have a towel?" },
  ] },
  { id: "help", title: "Health and emergencies", phrases: [
    { es: "Dói-me a cabeça", en: "I have a headache" }, { es: "Dói-me aqui", en: "It hurts here" }, { es: "Preciso de um médico", en: "I need a doctor" },
    { es: "Onde fica a farmácia?", en: "Where is the pharmacy?" }, { es: "Socorro!", en: "Help!" }, { es: "Chame uma ambulância", en: "Call an ambulance", note: "The emergency number in Portugal, as in the rest of the EU, is 112." },
  ] },
];
