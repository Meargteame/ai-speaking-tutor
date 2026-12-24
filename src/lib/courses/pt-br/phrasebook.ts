/** A built-in survival phrasebook: no AI needed, works offline. */
import type { Category } from "@/lib/course/types";

export const phrasebook: Category[] = [
  { id: "basics", title: "Basics", phrases: [
    { es: "Sim / Não", en: "Yes / No" }, { es: "Por favor", en: "Please" }, { es: "Obrigado / Obrigada", en: "Thank you", note: "Men say obrigado, women say obrigada." }, { es: "De nada", en: "You're welcome" },
    { es: "Com licença", en: "Excuse me" }, { es: "Desculpa", en: "Sorry" }, { es: "Não entendi", en: "I didn't understand" },
    { es: "Pode repetir, por favor?", en: "Can you repeat that, please?" }, { es: "Mais devagar, por favor", en: "More slowly, please" }, { es: "Você fala inglês?", en: "Do you speak English?" },
  ] },
  { id: "eat", title: "Café and food", phrases: [
    { es: "Uma mesa para dois, por favor", en: "A table for two, please" }, { es: "O cardápio, por favor", en: "The menu, please", note: "In Portugal it is a ementa." }, { es: "Um café, por favor", en: "A coffee, please" },
    { es: "Sou vegetariano / vegetariana", en: "I'm vegetarian" }, { es: "Sou alérgico / alérgica a amendoim", en: "I'm allergic to peanuts" },
    { es: "A conta, por favor", en: "The check, please", note: "Many restaurants add a 10% service charge (serviço) to the bill." }, { es: "Estava uma delícia!", en: "It was delicious!" },
  ] },
  { id: "around", title: "Getting around", phrases: [
    { es: "Onde fica a estação?", en: "Where is the station?" }, { es: "Como eu chego ao centro?", en: "How do I get to the center?" }, { es: "Fica longe?", en: "Is it far?" },
    { es: "Uma passagem para o Rio, por favor", en: "A ticket to Rio, please" }, { es: "A que horas sai o ônibus?", en: "When does the bus leave?" }, { es: "De qual plataforma?", en: "From which platform?" },
    { es: "Pode me deixar aqui, por favor", en: "Can you drop me here, please?", note: "Handy in a taxi or a ride-hailing car." },
  ] },
  { id: "stay", title: "Hotel", phrases: [
    { es: "Tenho uma reserva", en: "I have a reservation" }, { es: "Um quarto de casal, por favor", en: "A double room, please" }, { es: "Qual é a senha do wi-fi?", en: "What is the wi-fi password?" },
    { es: "A que horas é o café da manhã?", en: "What time is breakfast?" }, { es: "Não funciona", en: "It doesn't work" }, { es: "Pode me dar uma toalha?", en: "Can I have a towel?" },
  ] },
  { id: "help", title: "Health and emergencies", phrases: [
    { es: "Estou com dor de cabeça", en: "I have a headache" }, { es: "Dói aqui", en: "It hurts here" }, { es: "Preciso de um médico", en: "I need a doctor" },
    { es: "Onde fica a farmácia?", en: "Where is the pharmacy?" }, { es: "Socorro!", en: "Help!" }, { es: "Chame uma ambulância", en: "Call an ambulance", note: "The emergency number for an ambulance in Brazil is 192, for the police 190." },
  ] },
];
