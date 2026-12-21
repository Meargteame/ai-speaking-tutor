/** A built-in survival phrasebook: no AI needed, works offline. */
import type { Category } from "@/lib/course/types";

export const phrasebook: Category[] = [
  { id: "basics", title: "Basics", phrases: [
    { es: "Sí / No", en: "Yes / No" }, { es: "Por favor", en: "Please" }, { es: "Gracias", en: "Thank you" }, { es: "De nada", en: "You’re welcome" },
    { es: "Perdón", en: "Sorry / Excuse me", note: "Perdone is the polite form for getting someone’s attention." },
    { es: "Perdone", en: "Excuse me (polite)" }, { es: "No entiendo", en: "I don’t understand" },
    { es: "¿Puede repetir, por favor?", en: "Can you repeat that, please?" }, { es: "Más despacio, por favor", en: "More slowly, please" }, { es: "¿Habla inglés?", en: "Do you speak English?" },
  ] },
  { id: "eat", title: "Café and food", phrases: [
    { es: "Una mesa para dos, por favor", en: "A table for two, please" }, { es: "La carta, por favor", en: "The menu, please" }, { es: "Quiero un café con leche", en: "I’d like a coffee with milk" },
    { es: "Soy vegetariano", en: "I’m vegetarian", note: "Say vegetariana if you are a woman." }, { es: "Tengo alergia a los frutos secos", en: "I’m allergic to nuts" },
    { es: "¿Qué recomienda?", en: "What do you recommend?" }, { es: "La cuenta, por favor", en: "The bill, please" }, { es: "Estaba delicioso", en: "It was delicious" },
  ] },
  { id: "around", title: "Getting around", phrases: [
    { es: "¿Dónde está la estación?", en: "Where is the station?" }, { es: "¿Cómo llego al centro?", en: "How do I get to the centre?" }, { es: "¿Está lejos?", en: "Is it far?" },
    { es: "Un billete de ida y vuelta", en: "A return (round-trip) ticket" }, { es: "¿A qué hora sale el tren?", en: "What time does the train leave?" }, { es: "¿Cuánto cuesta el taxi al aeropuerto?", en: "How much is a taxi to the airport?" },
    { es: "Pare aquí, por favor", en: "Stop here, please" }, { es: "Estoy perdido", en: "I’m lost", note: "Say perdida if you are a woman." },
  ] },
  { id: "shop", title: "Shopping", phrases: [
    { es: "¿Cuánto cuesta?", en: "How much does it cost?" }, { es: "Es muy caro", en: "It’s very expensive" }, { es: "¿Tiene algo más barato?", en: "Do you have something cheaper?" },
    { es: "Me lo llevo", en: "I’ll take it" }, { es: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?" }, { es: "Pago con tarjeta", en: "I’ll pay by card" }, { es: "Pago en efectivo", en: "I’ll pay in cash" }, { es: "Solo estoy mirando", en: "I’m just looking" },
    { es: "¿Tiene esto en otra talla?", en: "Do you have this in another size?" }, { es: "¿Me da una bolsa?", en: "Could I have a bag?" },
  ] },
  { id: "hotel", title: "Hotel", phrases: [
    { es: "Tengo una reserva", en: "I have a reservation" }, { es: "¿A qué hora es el desayuno?", en: "What time is breakfast?" }, { es: "¿Cuál es la contraseña del wifi?", en: "What’s the wifi password?" },
    { es: "La habitación está muy fría", en: "The room is very cold" }, { es: "Necesito una toalla", en: "I need a towel" }, { es: "¿Puedo dejar las maletas aquí?", en: "Can I leave my bags here?" },
  ] },
  { id: "help", title: "Help and health", phrases: [
    { es: "¡Ayuda!", en: "Help!" }, { es: "Necesito un médico", en: "I need a doctor" }, { es: "Me duele la cabeza", en: "I have a headache" },
    { es: "¿Dónde está la farmacia?", en: "Where is the pharmacy?" }, { es: "Llame a una ambulancia", en: "Call an ambulance" }, { es: "He perdido mi pasaporte", en: "I’ve lost my passport" },
  ] },
  { id: "chat", title: "Small talk", phrases: [
    { es: "Me llamo… ¿Y tú?", en: "My name is… And you?" }, { es: "Es la primera vez que vengo", en: "It’s my first time here" }, { es: "Estoy aprendiendo español", en: "I’m learning Spanish" },
    { es: "¿A qué te dedicas?", en: "What do you do for a living?" }, { es: "Me encanta este lugar", en: "I love this place" }, { es: "Hasta pronto", en: "See you soon" },
  ] },
];
