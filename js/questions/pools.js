/* ==========================================================================
   MOTOR DE PREGUNTAS · 3. Reservas léxicas (personas, ciudades, oficios,
   rutinas y acciones con su traducción al español).
   Los nombres solo "decoran": NO cuentan como pregunta distinta.
   ========================================================================== */
QG.pools = {
    people: [
        { n: 'Mateo', g: 'm' }, { n: 'Camila', g: 'f' }, { n: 'Daniel', g: 'm' }, { n: 'Laura', g: 'f' },
        { n: 'Andrés', g: 'm' }, { n: 'Sofía', g: 'f' }, { n: 'Julián', g: 'm' }, { n: 'Valentina', g: 'f' },
        { n: 'Santiago', g: 'm' }, { n: 'Isabela', g: 'f' }, { n: 'Tomás', g: 'm' }, { n: 'Lucía', g: 'f' },
        { n: 'Noah', g: 'm' }, { n: 'Emma', g: 'f' }, { n: 'Oliver', g: 'm' }, { n: 'Nora', g: 'f' }
    ],
    cities: ['Bogotá', 'Medellín', 'Cali', 'Lima', 'Quito', 'Madrid', 'Cartagena', 'Buenos Aires', 'Barcelona', 'Montevideo', 'Mexico City', 'Valparaíso'],
    jobs: [
        { en: 'nurse', m: 'enfermero', f: 'enfermera' }, { en: 'architect', m: 'arquitecto', f: 'arquitecta' },
        { en: 'teacher', m: 'profesor', f: 'profesora' }, { en: 'engineer', m: 'ingeniero', f: 'ingeniera' },
        { en: 'chef', m: 'cocinero', f: 'cocinera' }, { en: 'pilot', m: 'piloto', f: 'piloto' },
        { en: 'journalist', m: 'periodista', f: 'periodista' }, { en: 'dentist', m: 'dentista', f: 'dentista' },
        { en: 'mechanic', m: 'mecánico', f: 'mecánica' }, { en: 'accountant', m: 'contador', f: 'contadora' },
        { en: 'photographer', m: 'fotógrafo', f: 'fotógrafa' }, { en: 'lawyer', m: 'abogado', f: 'abogada' },
        { en: 'electrician', m: 'electricista', f: 'electricista' }, { en: 'doctor', m: 'médico', f: 'médica' }
    ],
    // Presente simple: v = verbo base, o = resto de la frase, es = 3ª persona en español
    routines: [
        { v: 'play', o: 'football on Saturdays', es: 'juega al fútbol los sábados' },
        { v: 'study', o: 'English at night', es: 'estudia inglés por la noche' },
        { v: 'watch', o: 'the news every morning', es: 've las noticias todas las mañanas' },
        { v: 'drink', o: 'coffee after lunch', es: 'toma café después del almuerzo' },
        { v: 'go', o: 'to the gym after work', es: 'va al gimnasio después del trabajo' },
        { v: 'cook', o: 'dinner for the family', es: 'cocina la cena para la familia' },
        { v: 'read', o: 'the newspaper on the bus', es: 'lee el periódico en el bus' },
        { v: 'teach', o: 'maths at a high school', es: 'enseña matemáticas en un colegio' },
        { v: 'fix', o: 'computers at home', es: 'arregla computadores en casa' },
        { v: 'wash', o: 'the car on Sundays', es: 'lava el carro los domingos' },
        { v: 'have', o: 'lunch at one o’clock', es: 'almuerza a la una' },
        { v: 'do', o: 'yoga before breakfast', es: 'hace yoga antes del desayuno' },
        { v: 'try', o: 'new recipes at the weekend', es: 'prueba recetas nuevas los fines de semana' },
        { v: 'carry', o: 'a heavy backpack to school', es: 'lleva una mochila pesada al colegio' },
        { v: 'finish', o: 'work at six', es: 'termina de trabajar a las seis' },
        { v: 'drive', o: 'to the office', es: 'conduce hasta la oficina' },
        { v: 'travel', o: 'by train', es: 'viaja en tren' },
        { v: 'write', o: 'emails in the morning', es: 'escribe correos por la mañana' },
        { v: 'listen', o: 'to music on the bus', es: 'escucha música en el bus' },
        { v: 'walk', o: 'the dog in the park', es: 'pasea al perro en el parque' }
    ],
    // Pasado / participio: v = verbo base, o = complemento, es = 3ª persona pretérito
    acts: [
        { v: 'visit', o: 'the museum', es: 'visitó el museo' },
        { v: 'buy', o: 'a new phone', es: 'compró un teléfono nuevo' },
        { v: 'go', o: 'to the cinema', es: 'fue al cine' },
        { v: 'eat', o: 'pizza for dinner', es: 'comió pizza en la cena' },
        { v: 'see', o: 'an old friend', es: 'vio a un viejo amigo' },
        { v: 'write', o: 'a long email', es: 'escribió un correo largo' },
        { v: 'take', o: 'a taxi to the airport', es: 'tomó un taxi al aeropuerto' },
        { v: 'cook', o: 'a big lunch', es: 'cocinó un almuerzo grande' },
        { v: 'clean', o: 'the kitchen', es: 'limpió la cocina' },
        { v: 'call', o: 'the doctor', es: 'llamó al médico' },
        { v: 'lose', o: 'the keys', es: 'perdió las llaves' },
        { v: 'drive', o: 'to the coast', es: 'manejó hasta la costa' },
        { v: 'speak', o: 'with the manager', es: 'habló con el gerente' },
        { v: 'send', o: 'the documents', es: 'envió los documentos' },
        { v: 'play', o: 'tennis with a friend', es: 'jugó tenis con un amigo' },
        { v: 'study', o: 'for the exam', es: 'estudió para el examen' },
        { v: 'find', o: 'a cheap hotel', es: 'encontró un hotel barato' },
        { v: 'watch', o: 'a documentary', es: 'vio un documental' },
        { v: 'meet', o: 'some new colleagues', es: 'conoció a unos colegas nuevos' },
        { v: 'sell', o: 'the old car', es: 'vendió el carro viejo' }
    ],
    pastTimes: [
        { en: 'yesterday', es: 'ayer' }, { en: 'last night', es: 'anoche' },
        { en: 'last weekend', es: 'el fin de semana pasado' }, { en: 'two days ago', es: 'hace dos días' },
        { en: 'last Friday', es: 'el viernes pasado' }, { en: 'last month', es: 'el mes pasado' }
    ],
    // Sujetos para auxiliares de presente simple
    subjects: [
        { t: 'I', third: false }, { t: 'You', third: false }, { t: 'We', third: false }, { t: 'They', third: false },
        { t: 'My parents', third: false }, { t: 'The children', third: false },
        { t: 'He', third: true }, { t: 'She', third: true }, { t: 'My brother', third: true },
        { t: 'Our teacher', third: true }, { t: 'My sister', third: true }, { t: 'The manager', third: true }
    ]
};
