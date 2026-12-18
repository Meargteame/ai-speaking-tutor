# Talkly Spanish: the course to DELE A2

The plan for the whole course, from the first "Hola" to the level of the
DELE A2 exam (Instituto Cervantes). Units 1–3 are live; Units 4–6 and 7–25
are drafts in `content/drafts/`, waiting for a Spanish speaker to review them
before `npm run content:draft -- --apply`.

The course teaches the Spanish of Spain. Every unit has 4 or 5 lessons of six
phrases (the last lesson reviews the unit), a phrase to say out loud and a
question from Maya in each lesson, a spoken checkpoint role-play, and a guide
with the grammar and sounds behind the phrases.

## What DELE A2 asks for, and where the course teaches it

DELE A2 has four parts: reading, listening, writing and speaking. The speaking
part has three tasks: a short talk about yourself and your life, describing a
photo, and a role-play in an everyday situation (a shop, a restaurant, a
doctor's, a ticket office). The lessons and checkpoints train exactly these.

| A2 can-do (Instituto Cervantes) | Units |
| --- | --- |
| Introduce yourself and others: name, age, origin, family, job, contact details | 1, 7, 8 |
| Describe people, places and your home | 9, 10, 24, 25 |
| Talk about your day, habits and free time; say what you like | 5, 11, 12 |
| Shop, order food and drink, check in, ask prices, pay, complain | 2, 4, 6, 14, 15 |
| Find your way and use transport | 3, 20, 23 |
| Talk about the weather, dates and seasons | 13 |
| Explain symptoms at the doctor's and the pharmacy | 16 |
| Make, accept and refuse invitations and plans | 5, 12, 18 |
| Talk about what you have done and your experiences | 17 |
| Tell what happened: last weekend, your last holiday | 19, 20 |
| Describe how things used to be | 21 |
| Phone calls, messages, appointments, the post office and the bank | 22 |
| Give and understand instructions and advice | 23 |
| Give an opinion, agree and disagree, compare | 24 |
| Describe a photo; keep talking when you don't know a word | 25 |

Grammar by the end: present tense (regular, irregular, reflexive), ser,
estar and hay, gustar and doler, possessives and demonstratives, the perfect
(he comido), the preterite (comí, fui), the imperfect (comía, era), ir a +
infinitive, estar + gerund, tener que / hay que / deberías, the imperative
(tú and usted), lo/la/le in common phrases, comparisons.

**Not in the lesson format:** the exam's writing tasks (a short email or text
of 60–80 words) and longer reading texts. The stories screen
(`src/lib/mock/stories.ts`) is the natural place to add exam-style reading
and listening for Units 7–25.

## Units 1–6 (done or in review)

1. **Hello and introductions** (live): greetings, me llamo, soy de, vivo en, hablo, ¿qué tal?
2. **At the café** (live): un/una, quiero, por favor, ¿cuánto es?, la cuenta, pagar
3. **Getting around** (live): places, a la derecha, todo recto, ¿dónde está?, transport, un billete
4. **Shopping at the market** (draft): el/la/los/las, un kilo de, ¿tiene…?, ¿algo más?, nada más
5. **Days, times and making plans** (draft): days, la hora, por la mañana, ¿estás libre?, ¿quedamos…?
6. **Checking into a hotel** (draft): tengo una reserva, una habitación doble, ¿hay…?, no funciona, necesito

## Units 7–25

Each lesson lists the phrases it is built around; the draft has the final six.

### A1 (Units 7–13)

**7. My family** · icon smalltalk · checkpoint: Momo, a new friend at a party (heart)
1. Your family: mi madre, mi padre, mi hermano, mi hermana, tengo dos hermanos, ¿tienes hermanos?
2. How old?: ¿cuántos años tienes?, tengo treinta años, mi hermana tiene veinte años, numbers 10–100
3. Partners and children: estoy casada, estoy soltera, mi marido, mi mujer, mis hijos, no tengo hijos
4. Friends: este es mi amigo Luis, esta es mi amiga, mi mejor amiga, se llama Marta
5. Family review
- Guide: mi/mis, tu/tus, su; tener for age; hermanos for brothers and sisters; este/esta es to introduce someone.

**8. Work and studies** · icon chat · checkpoint: Maya, a form at a language school (no prop)
1. Jobs: ¿a qué te dedicas?, soy profesora, soy médico, soy camarero, soy estudiante, trabajo en una oficina
2. Where you work and study: ¿dónde trabajas?, trabajo en un hospital, trabajo en casa, estudio en la universidad, estudio español, no trabajo
3. Contact details: ¿cuál es tu número de teléfono?, mi número es…, ¿cuál es tu correo?, ¿cuál es tu dirección?, vivo en la calle Mayor
4. Your working day: empiezo a las nueve, termino a las cinco, trabajo de lunes a viernes, mi trabajo es interesante, es un poco aburrido
5. Work review
- Guide: no "un/una" before jobs (soy médico); jobs for men and women (profesor/profesora); -ar verbs: trabajo, trabajas; numbers for phone numbers.

**9. Describing people** · icon smalltalk · checkpoint: Sunny, describing a friend to meet at the airport (suitcase)
1. Looks: es alto, es baja, tiene el pelo largo, tiene los ojos azules, es moreno, lleva gafas
2. Character: es muy simpática, es divertido, es tímida, es un poco serio, es trabajador
3. How someone feels now: estoy contenta, está triste, está enfadado, está nerviosa, ¿qué te pasa?
4. Asking about someone: ¿cómo es tu hermano?, ¿cómo está tu madre?, es alto y moreno, es joven, es mayor
5. People review
- Guide: ser for what someone is like, estar for how they feel now; adjectives match (alto, alta, altos); tener el pelo / los ojos; muy and un poco.

**10. My home** · icon key · checkpoint: Pip, an estate agent showing a flat (key)
1. Rooms: la cocina, el salón, el dormitorio, el cuarto de baño, la terraza, mi piso tiene dos dormitorios
2. What it's like: vivo en un piso, es grande, es pequeño, es muy luminoso, está en el centro, es un poco ruidoso
3. Where things are: el sofá, la cama, la mesa, encima de la mesa, al lado de la ventana, debajo de la cama
4. Renting a flat: busco un piso, ¿cuánto es el alquiler?, ¿está amueblado?, ¿cuántas habitaciones tiene?, ¿puedo verlo?
5. Home review
- Guide: hay vs está (hay un sofá / el sofá está en el salón); encima de, debajo de, al lado de (+ del); piso and casa.

**11. My day** · icon chat · checkpoint: Maya, a flatmate asking about your routine (coffee)
1. Mornings: me levanto a las siete, me ducho, desayuno, me visto, salgo de casa a las ocho, ¿a qué hora te levantas?
2. Afternoons and evenings: como a las dos, vuelvo a casa, ceno a las nueve, veo la tele, leo un libro, me acuesto tarde
3. How often: siempre, nunca, a veces, todos los días, normalmente, los fines de semana
4. First, then: primero me ducho, después desayuno, luego voy al trabajo, normalmente ceno en casa, nunca desayuno
5. Day review
- Guide: reflexive verbs (me levanto, te levantas); verbs that change (vuelvo, me acuesto, salgo); where siempre/nunca go; Spanish meal times.

**12. Free time and likes** · icon smalltalk · checkpoint: Momo, a friend planning the weekend (heart)
1. What you like: me gusta leer, me gusta el cine, me gustan los deportes, no me gusta cocinar, ¿te gusta bailar?, me encanta la música
2. Me too, me neither: a mí también, a mí tampoco, a mí no, a mí sí, ¿y a ti?
3. Hobbies: juego al fútbol, hago deporte, toco la guitarra, voy al gimnasio, salgo con amigos, sé nadar
4. Invitations: ¿quieres ir al cine?, ¡qué buena idea!, me encantaría, otro día, ¿vamos a la playa?, prefiero ir al teatro
5. Free time review
- Guide: gustar (me gusta + one thing or a verb, me gustan + more than one); también/tampoco and a mí sí / a mí no; jugar a, tocar, hacer.

**13. Weather, months and dates** · icon plane · checkpoint: Sunny, planning a trip with a friend (suitcase)
1. The weather: hace calor, hace frío, hace sol, llueve, nieva, hace buen tiempo
2. Seasons and months: en verano, en invierno, en primavera, en otoño, en agosto, en enero
3. Dates and birthdays: ¿cuándo es tu cumpleaños?, mi cumpleaños es el doce de mayo, ¿qué fecha es hoy?, hoy es tres de junio, ¡feliz cumpleaños!
4. Talking about the weather: ¿qué tiempo hace?, hace mucho calor, está nublado, hace viento, hace veinte grados
5. Weather review
- Guide: hacer for weather (hace frío), llueve and nieva; dates (el + number + de + month; months without a capital); mucho calor, not muy calor.

### A2 (Units 14–25)

**14. Shopping for clothes** · icon key · checkpoint: Maya, a shop assistant (no prop)
1. Clothes: una camiseta, unos pantalones, un vestido, una chaqueta, unos zapatos, busco una camiseta
2. Colours and sizes: la camiseta roja, los zapatos negros, ¿qué talla usa?, ¿lo tiene en azul?, ¿tiene una talla más grande?
3. Trying it on: ¿puedo probármelo?, ¿dónde están los probadores?, me queda bien, me queda pequeño, me lo llevo
4. Choosing: esta camiseta, ese vestido, esta es más barata, este es más bonito, es demasiado caro, prefiero esta
5. Clothes review
- Guide: colours match (rojo, roja, rojos); este/esta/ese/esa; lo, la, los, las (¿lo tiene…?, me lo llevo); más… que.

**15. At the restaurant** · icon coffee · checkpoint: Sunny, a waiter at a restaurant (coffee)
1. Booking a table: quiero reservar una mesa, para cuatro personas, para esta noche, ¿tienen mesa para dos?
2. The menu: el menú del día, de primero, de segundo, de postre, ¿qué me recomienda?, para beber
3. Ordering: de primero, la sopa; de segundo, el pescado; soy vegetariana; soy alérgica a los frutos secos; quisiera…
4. During the meal: está muy rico, ¿me trae más pan?, falta un tenedor, la sopa está fría, ¿está incluido el servicio?
5. Restaurant review
- Guide: quisiera as a polite "I'd like"; ¿me trae…?; está rico (tastes good) vs es bueno; the menú del día.

**16. Health** · icon chat · checkpoint: Pip, a doctor at a health centre (heart)
1. Where it hurts: me duele la cabeza, me duele el estómago, me duele la garganta, me duelen los pies, ¿qué te duele?
2. How you feel: tengo fiebre, tengo tos, estoy resfriada, tengo gripe, no me encuentro bien
3. At the doctor's: necesito una cita, ¿desde cuándo?, desde ayer, tiene que descansar, tres veces al día
4. At the pharmacy: ¿tiene algo para la tos?, necesito unas aspirinas, ¿necesito receta?, ¡que te mejores!
5. Health review
- Guide: doler works like gustar (me duele / me duelen); tener fiebre vs estar resfriada; tener que + verb.

**17. What have you done?** (the perfect) · icon chat · checkpoint: Momo, a friend you meet after work (coffee)
1. Today: ¿qué has hecho hoy?, he trabajado mucho, he comido en casa, he ido al gimnasio, he estudiado español
2. Already, not yet: ya he comido, todavía no he cenado, ¿ya has terminado?, todavía no, esta semana he trabajado mucho
3. Experiences: ¿has estado alguna vez en México?, nunca he estado en Perú, he estado dos veces, ¿has probado la paella?
4. News: he perdido las llaves, he encontrado trabajo, ¿qué te ha pasado?, ¡qué bien!, ¡qué pena!
5. Perfect review
- Guide: he/has/ha + -ado/-ido; irregular hecho, visto, dicho, escrito, vuelto, puesto; ya and todavía no; hoy, esta semana, alguna vez.

**18. Plans and the future** · icon plane · checkpoint: Maya, a colleague asking about your holidays (suitcase)
1. Going to: ¿qué vas a hacer?, voy a viajar, voy a estudiar, vamos a comer fuera, no voy a salir
2. When: este fin de semana, la semana que viene, el mes que viene, el año que viene, pasado mañana, esta noche
3. Wishes: quiero aprender a nadar, me gustaría ir a Perú, pienso cambiar de trabajo, ¿qué planes tienes?
4. A trip ahead: voy a ir a la playa, vamos a alquilar un coche, ¿con quién vas?, voy con mi familia, voy a estar dos semanas
5. Plans review
- Guide: ir a + verb; time words for the future; quiero / me gustaría / pienso + verb.

**19. Last weekend** (the preterite) · icon smalltalk · checkpoint: Sunny, a friend on Monday morning (coffee)
1. Yesterday: ayer trabajé mucho, ayer comí con mi madre, anoche cené fuera, ¿qué hiciste ayer?, no hice nada
2. Where you went: el sábado fui al cine, fuimos a la playa, ¿adónde fuiste?, estuve en casa, ¿dónde estuviste?
3. How was it?: ¿qué tal el fin de semana?, fue genial, fue muy aburrido, lo pasé muy bien, me gustó mucho
4. When it happened: el fin de semana pasado, la semana pasada, el año pasado, hace dos días, después volví a casa
5. Weekend review
- Guide: -é/-aste/-ó and -í/-iste/-ió; fui (ir and ser), hice, estuve; he comido (today) vs comí (yesterday).

**20. Your last holiday** · icon plane · checkpoint: Pip, a friend who wants to hear about your trip (suitcase)
1. Where and how: el verano pasado fui a Italia, fui en avión, viajé en tren, estuve una semana, ¿cuándo volviste?
2. What you did: visité muchos museos, comí muy bien, conocí a gente muy simpática, hice muchas fotos, nadé en el mar
3. Things that went wrong: perdí el pasaporte, el vuelo llegó tarde, perdí el tren, hizo mal tiempo, llovió mucho
4. Telling the story: primero, después, al final, el primer día, fue un viaje increíble, ¿qué tal el viaje?
5. Holiday review
- Guide: more preterites (tuve, hizo, llovió); conocer a for people; story words: primero, después, luego, al final.

**21. When I was little** (the imperfect) · icon smalltalk · checkpoint: Momo, a grandmother's photo album (heart)
1. Childhood: cuando era pequeña, vivía en un pueblo, jugaba en la calle, tenía un perro, iba al colegio andando
2. Then and now: antes trabajaba en un banco, ahora trabajo en casa, antes no había móviles, ya no vivo allí
3. Describing the past: mi casa era muy grande, mi profesora era muy simpática, el colegio estaba cerca, era muy feliz
4. What we used to do: siempre íbamos a la playa, los domingos comíamos con mis abuelos, de pequeña me gustaba…
5. Childhood review
- Guide: -aba and -ía; era, iba, veía; imperfect for habits and descriptions, preterite for one event; antes, ahora, ya no.

**22. Phone calls and errands** · icon chat · checkpoint: Maya, booking an appointment by phone (no prop)
1. On the phone: ¿diga?, ¿está Marta?, ¿de parte de quién?, soy Ana, un momento, ahora no está
2. Messages: ¿puedo dejar un mensaje?, la llamo más tarde, ¿puede hablar más despacio?, ¿puede repetir, por favor?
3. Appointments: quería pedir una cita, ¿tiene hora para el jueves?, ¿le va bien a las diez?, me va bien, tengo que cancelar la cita
4. Post office and bank: quería enviar un paquete, quería abrir una cuenta, he perdido mi tarjeta, ¿dónde hay un cajero?
5. Calls and errands review
- Guide: phone phrases; quería as a polite request; ¿puede + verb?; le and la with usted.

**23. Instructions and advice** (the imperative) · icon chat · checkpoint: Sunny, a friend who is new in town (no prop)
1. Directions for a friend: toma la primera calle, coge el metro, baja en la tercera parada, cruza la plaza, sigue todo recto
2. Polite instructions: pase, por favor; siéntese; espere un momento; firme aquí; rellene este formulario
3. Advice: tienes que descansar, deberías dormir más, ¿por qué no vas al médico?, te recomiendo…, no te preocupes
4. Cooking: primero corta las patatas, pon aceite en la sartén, añade sal, espera cinco minutos, ya está
5. Instructions review
- Guide: tú commands (toma, coge, sigue; pon, ven, haz, sal); usted commands (pase, espere, firme); tienes que / deberías / hay que.

**24. Opinions and comparisons** · icon smalltalk · checkpoint: Pip, a friend deciding where to live (no prop)
1. What you think: creo que sí, creo que no, creo que es caro, para mí es mejor, me parece interesante
2. Agreeing: estoy de acuerdo, no estoy de acuerdo, tienes razón, depende, no sé
3. Comparing: es más grande que…, el tren es más rápido que el autobús, es menos caro, es tan bonito como…, es mejor, es peor
4. Your town: mi ciudad es tranquila, hay mucho tráfico, hay muchos parques, lo mejor es la comida, prefiero vivir en el campo
5. Opinions review
- Guide: creo que / me parece; más… que, menos… que, tan… como; mejor, peor, mayor, menor; lo mejor.

**25. Ready for the exam** · icon chat · checkpoint: Maya, a DELE A2 speaking examiner (no prop)
1. What's happening: ¿qué estás haciendo?, estoy estudiando, está comiendo, están hablando, la mujer está esperando el autobús
2. Describing a photo: en la foto hay…, a la izquierda hay…, al fondo hay…, creo que están en un parque, parecen contentos
3. Talking about yourself: además, porque, por eso, pero, también, sobre todo
4. When you're stuck: ¿puede repetir la pregunta?, ¿cómo se dice … en español?, ¿qué significa…?, no sé cómo se dice, déjeme pensar
5. Exam review
- Guide: estar + -ando/-iendo (leyendo); hay and está in a picture; parecer; linking words for a short talk.
