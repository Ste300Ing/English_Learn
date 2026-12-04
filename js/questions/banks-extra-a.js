/* ==========================================================================
   MOTOR DE PREGUNTAS · Ampliación de bancos A1–A2
   ========================================================================== */

QG.extendBank('a1-tobe', [
    { s: 'We ___ students at the same university.', a: 'are', w: [['is', 'We es plural: se usa are.'], ['am', 'Am solo se usa con I.'], ['have', 'La identidad se expresa con to be, no con have.']], e: 'Con we / you / they usamos are.' },
    { s: 'It ___ very hot in {city} in July.', a: 'is', w: [['are', 'It es singular: is.'], ['has', 'El clima se expresa con to be: it is hot.'], ['does', 'Does no sustituye a to be.']], e: 'El clima usa it is + adjetivo.' },
    { a: 'I am not a doctor; I am a nurse.', w: [['I not am a doctor; I am a nurse.', 'En la negativa, not va después de am.'], ['I don’t am a doctor; I am a nurse.', 'Con to be no se usa don’t.'], ['I am no a doctor; I am a nurse.', 'En inglés la negación es not, no “no”.']], e: 'Negativa con I: I am not (I’m not).' },
    { s: '___ you tired? — No, I’m not.', a: 'Are', w: [['Do', 'Con to be no se usa do.'], ['Is', 'Con you se usa are.'], ['Am', 'Am solo se usa con I.']], e: 'Pregunta con to be: Are + you + adjetivo?' },
    { s: 'My keys ___ on the kitchen table.', a: 'are', w: [['is', '“Keys” es plural: are.'], ['has', 'La ubicación se expresa con to be.'], ['do', 'Do no expresa ubicación.']], e: 'Ubicación de cosas plurales: are.' },
    { s: '{N} and {N2} ___ good friends.', a: 'are', w: [['is', 'Dos personas forman un sujeto plural: are.'], ['am', 'Am solo se usa con I.'], ['has', 'La amistad se expresa con to be.']], e: 'Sujeto compuesto (A and B) = plural: are.' },
    { s: 'How ___ you today? — I’m fine, thanks.', a: 'are', w: [['do', 'Para preguntar por el estado se usa to be: How are you?'], ['is', 'Con you se usa are.'], ['have', 'No se usa have para el estado.']], e: 'How + are + you?' }
]);

QG.extendBank('a1-pronouns', [
    { s: 'I like Tom. I often talk to ___.', a: 'him', w: [['he', 'He es sujeto; tras una preposición va el pronombre objeto.'], ['his', 'His es posesivo, necesita un sustantivo detrás.'], ['her', 'Tom es hombre: him.']], e: 'Tras preposición: pronombre objeto (me, you, him, her, it, us, them).' },
    { s: 'This is my sister. ___ name is Ana.', a: 'Her', w: [['She', 'She es sujeto; antes de un sustantivo va un posesivo.'], ['Hers', 'Hers no acompaña a un sustantivo.'], ['His', 'Es una mujer: her.']], e: 'Posesivo femenino: her + sustantivo.' },
    { s: 'We love ___ new house. It has a big garden.', a: 'our', w: [['we', 'We es pronombre sujeto.'], ['us', 'Us es pronombre objeto.'], ['ours', 'Ours sustituye al sustantivo: “it is ours”.']], e: 'Antes de un sustantivo: our.' },
    { s: 'Where are the children? I can’t see ___.', a: 'them', w: [['they', 'They es sujeto; después del verbo va el objeto.'], ['their', 'Their es posesivo.'], ['theirs', 'Theirs sustituye a un sustantivo.']], e: 'Objeto de “ellos”: them.' },
    { s: 'Is this your pen? — No, it isn’t ___. It’s Carlos’s.', a: 'mine', w: [['my', 'My necesita un sustantivo detrás.'], ['me', 'Me es un pronombre objeto.'], ['I', 'I es un pronombre sujeto.']], e: 'Pronombre posesivo (sin sustantivo): mine, yours, his, hers, ours, theirs.' },
    { a: 'My brother’s wife is a teacher.', w: [['The wife of my brother’s is a teacher.', 'Forma incorrecta: “my brother’s wife” o “the wife of my brother”.'], ['My brother wife is a teacher.', 'Falta ’s después del poseedor.'], ['My brother’s wife are a teacher.', '“Wife” es singular: is.']], e: 'Genitivo sajón: poseedor + ’s + cosa poseída.' },
    { s: 'Peter and I are friends. ___ play tennis together.', a: 'We', w: [['Us', 'Us es pronombre objeto.'], ['They', 'They no incluye al hablante.'], ['Our', 'Our es posesivo.']], e: 'Yo + otra persona = We.' }
]);

QG.extendBank('a1-present-continuous', [
    { s: 'Be quiet! The baby ___.', a: 'is sleeping', w: [['sleeps', '“Be quiet!” indica una acción que ocurre ahora.'], ['are sleeping', '“Baby” es singular: is.'], ['is sleep', 'Falta -ing.']], e: 'Acción en este momento: is + verbo-ing.' },
    { s: 'I can’t talk now. I ___ dinner.', a: 'am cooking', w: [['cook', 'Now pide presente continuo.'], ['is cooking', 'Con I se usa am.'], ['am cook', 'Falta -ing.']], e: 'Con I: am + verbo-ing.' },
    { a: 'What are you reading?', w: [['What you are reading?', 'En preguntas el auxiliar va antes del sujeto.'], ['What do you reading?', 'Do no se combina con -ing.'], ['What are you read?', 'Falta -ing.']], e: 'Wh- + am / is / are + sujeto + verbo-ing?' },
    { s: 'It ___ raining, so we are staying at home.', a: 'is', w: [['are', 'It es singular: is.'], ['does', 'Does no forma el presente continuo.'], ['has', 'Has no forma el presente continuo.']], e: 'It + is + verbo-ing.' },
    { s: 'Where ___ they going? — To the airport.', a: 'are', w: [['is', 'They es plural: are.'], ['do', 'Do no se combina con -ing.'], ['does', 'Does no se combina con -ing.']], e: 'Where + are + they + going?' },
    { a: 'He isn’t wearing a coat today.', w: [['He doesn’t wearing a coat today.', 'La negativa continua es isn’t + -ing.'], ['He isn’t wear a coat today.', 'Falta -ing.'], ['He not is wearing a coat today.', 'Not va después de is.']], e: 'Negativa: is not (isn’t) + verbo-ing.' }
]);

QG.extendBank('a1-modals-likes', [
    { s: '___ you swim? — Yes, I can.', a: 'Can', w: [['Do', 'Con can no se usa do.'], ['Are', 'Are no forma la pregunta con can.'], ['Does', 'Con can no se usa does.']], e: 'Pregunta con can: Can + sujeto + verbo base?' },
    { s: 'She can’t play the piano, but she ___ the guitar very well.', a: 'plays', w: [['can’t play', 'El enunciado contrasta: la guitarra sí la toca.'], ['don’t play', 'Con she el auxiliar es doesn’t.'], ['playing', 'Falta el verbo conjugado.']], e: 'Presente simple 3.ª persona: verbo + -s.' },
    { s: 'My brother hates ___ the dishes.', a: 'washing', w: [['wash', 'Después de hate se usa -ing (o to + verbo).'], ['washes', 'No se conjuga el segundo verbo.'], ['to washing', 'No se mezcla to con -ing.']], e: 'like / love / hate + verbo-ing.' },
    { s: 'I’d like ___ a coffee, please.', a: 'to have', w: [['having', 'Would like va seguido de to + verbo.'], ['have', 'Falta to.'], ['has', 'Después de would like va to + verbo base.']], e: 'I’d like + to + verbo base (peticiones corteses).' },
    { a: 'Do you like cooking?', w: [['Are you like cooking?', 'Like es un verbo normal: se pregunta con do.'], ['Do you likes cooking?', 'Tras do el verbo va en forma base.'], ['Does you like cooking?', 'Con you se usa do.']], e: 'Pregunta de gustos: Do / Does + sujeto + like + -ing?' },
    { s: 'They can’t ___ the answer. It is too difficult.', a: 'find', w: [['to find', 'Después de can’t el verbo va sin to.'], ['finds', 'Después de can’t no se añade -s.'], ['finding', 'Después de can’t va el verbo base.']], e: 'Can’t + verbo base.' }
]);

QG.extendBank('a1-there-quantifiers', [
    { s: 'There ___ a lot of people in the square.', a: 'are', w: [['is', '“People” es plural: there are.'], ['have', 'Para existencia se usa there is / are.'], ['does', 'Does no se usa con there.']], e: 'There are + plural (a lot of people).' },
    { s: 'I don’t have ___ money. Can you lend me some?', a: 'any', w: [['some', 'En negativas se usa any.'], ['a', 'Money es incontable: no lleva a.'], ['many', 'Many es para contables.']], e: 'Negativa + incontable: any.' },
    { s: 'Would you like ___ tea? — Yes, please.', a: 'some', w: [['any', 'En ofrecimientos se usa some, no any.'], ['many', 'Tea es incontable: many no sirve.'], ['much', 'Much no se usa así en ofrecimientos afirmativos.']], e: 'Ofrecimientos y peticiones: some.' },
    { s: 'How ___ milk do we need?', a: 'much', w: [['many', 'Milk es incontable: how much.'], ['some', 'Some no se usa en How ...?'], ['a', 'A no se usa en How ...?']], e: 'Incontables: how much.' },
    { a: 'There isn’t a cinema in this town.', w: [['There aren’t a cinema in this town.', '“Cinema” es singular: isn’t.'], ['It isn’t a cinema in this town.', 'Para existencia se usa there is / isn’t.'], ['There not is a cinema in this town.', 'La negación va después de is: there isn’t.']], e: 'Negativa singular: there isn’t + a / an.' },
    { s: 'There are too ___ cars on the road today.', a: 'many', w: [['much', 'Cars es contable plural: many.'], ['any', 'Any no se usa con too.'], ['a', 'A no se usa con plurales.']], e: 'Too many + contable plural.' }
]);

QG.extendBank('a1-wh-questions', [
    { s: '___ is your favourite colour? — Blue.', a: 'What', w: [['Who', 'Who pregunta por personas.'], ['Where', 'Where pregunta por lugares.'], ['When', 'When pregunta por el momento.']], e: 'What = qué (cosas).' },
    { s: '___ do you get up on Sundays? — At nine.', a: 'What time', w: [['Where', 'Where pregunta por lugares.'], ['Who', 'Who pregunta por personas.'], ['How old', 'How old pregunta por la edad.']], e: 'What time = hora.' },
    { s: '___ is that man? — He is my uncle.', a: 'Who', w: [['What time', 'What time pregunta por la hora.'], ['Where', 'Where pregunta por lugares.'], ['How much', 'How much pregunta por precio o cantidad.']], e: 'Who = quién.' },
    { s: '___ do you come from? — From {city}.', a: 'Where', w: [['When', 'When pregunta por el momento.'], ['Why', 'Why pregunta por el motivo.'], ['How many', 'How many pregunta por cantidades.']], e: 'Where … from? = origen.' },
    { a: 'Why are you laughing?', w: [['Why you are laughing?', 'En preguntas el auxiliar va antes del sujeto.'], ['Why do you laughing?', 'Do no se combina con -ing.'], ['Why are you laugh?', 'Falta -ing.']], e: 'Wh- + am / is / are + sujeto + verbo-ing?' },
    { s: '___ brothers and sisters do you have? — Two.', a: 'How many', w: [['How much', 'Brothers and sisters es contable: how many.'], ['How old', 'How old pregunta por la edad.'], ['What time', 'What time pregunta por la hora.']], e: 'Contables: how many.' }
]);

QG.bank({
    id: 'a1-prepositions-place', level: 'A1', topic: 'a1-prepositions', tag: 'Preposiciones de lugar · A1', items: [
        { s: 'The book is ___ the table.', a: 'on', w: [['in', 'In se usa para estar dentro de algo.'], ['to', 'To indica movimiento, no ubicación.'], ['by', 'By significa junto a, no encima.']], e: 'On = sobre una superficie.' },
        { s: 'My keys are ___ my bag.', a: 'in', w: [['on', 'On = sobre una superficie; aquí están dentro.'], ['at', 'At se usa con puntos o lugares concretos.'], ['to', 'To indica movimiento.']], e: 'In = dentro de.' },
        { s: 'She is ___ the bus stop, waiting for the bus.', a: 'at', w: [['in', 'Con puntos concretos (bus stop) se usa at.'], ['on', 'On no se usa con bus stop.'], ['to', 'To indica movimiento.']], e: 'At = en un punto o lugar concreto.' },
        { s: 'The cat is ___ the sofa and the chair. It is sleeping.', a: 'between', w: [['among', 'Among se usa con más de dos cosas.'], ['behind', 'Behind = detrás de.'], ['over', 'Over = por encima de.']], e: 'Between = entre dos cosas.' },
        { s: 'I go ___ school by bus.', a: 'to', w: [['at', 'At indica ubicación, no movimiento.'], ['in', 'In indica estar dentro.'], ['on', 'On no se usa con school.']], e: 'Movimiento hacia un lugar: to.' },
        { s: 'There is a picture ___ the wall.', a: 'on', w: [['in', 'In = dentro de.'], ['at', 'At se usa con puntos concretos.'], ['to', 'To indica movimiento.']], e: 'On the wall = sobre / pegado a la pared.' },
        { s: 'He is ___ home. Call him tomorrow.', a: 'at', w: [['in', 'Con home se usa at: at home.'], ['on', 'On no se usa con home.'], ['to', 'To indica movimiento.']], e: 'At home = en casa.' },
        { s: 'The hotel is ___ front of the station.', a: 'in', w: [['on', 'La expresión fija es in front of.'], ['at', 'La expresión fija es in front of.'], ['by', 'La expresión fija es in front of.']], e: 'In front of = delante de.' }
    ]
});

QG.extendBank('a2-past-continuous', [
    { s: 'At 9 p.m. last night, we ___ a film at the cinema.', a: 'were watching', w: [['was watching', 'Con we se usa were.'], ['watch', 'Es una acción pasada en progreso: pasado continuo.'], ['are watching', 'Estamos hablando de anoche.']], e: 'Momento concreto del pasado en progreso: was / were + -ing.' },
    { s: 'I ___ along the street when I saw an accident.', a: 'was walking', w: [['walked', 'La acción de fondo en progreso va en pasado continuo.'], ['were walking', 'Con I se usa was.'], ['am walking', 'La historia está en pasado.']], e: 'Acción larga (was walking) + acción corta (saw).' },
    { a: 'It wasn’t raining when we left.', w: [['It weren’t raining when we left.', 'Con it se usa wasn’t.'], ['It didn’t raining when we left.', 'Did no se combina con -ing.'], ['It wasn’t rain when we left.', 'Falta -ing.']], e: 'Negativa: wasn’t / weren’t + -ing.' },
    { s: '___ she working when you called?', a: 'Was', w: [['Were', 'Con she se usa was.'], ['Did', 'Did no se combina con -ing.'], ['Is', 'Es una pregunta sobre el pasado.']], e: 'Was / Were + sujeto + verbo-ing?' },
    { s: 'The students ___ when the teacher came in.', a: 'were talking', w: [['was talking', '“Students” es plural: were.'], ['talked', 'La acción en progreso se interrumpe: pasado continuo.'], ['are talking', 'Estamos hablando del pasado.']], e: 'Pasado continuo para la acción interrumpida.' }
]);

QG.extendBank('a2-future-forms', [
    { s: '“Are you ready?” “Wait! I ___ my coat.”', a: 'will get', w: [['get', 'El presente simple no expresa decisiones espontáneas.'], ['got', 'Es pasado; hablamos de lo que haré ahora.'], ['getting', 'Falta el auxiliar para formar el continuo.']], e: 'Decisión espontánea: will + verbo base.' },
    { s: 'My cousins ___ visit us next month. They bought their tickets yesterday.', a: 'are going to', w: [['will', 'Un plan ya decidido se expresa con be going to.'], ['visits', 'Con cousins (plural) y plan futuro, no se usa presente simple.'], ['go to', 'Falta el auxiliar y -ing: are going to.']], e: 'Plan ya decidido: be going to.' },
    { s: 'Careful! You ___ spill your coffee!', a: 'are going to', w: [['will', 'Hay evidencia inmediata: be going to.'], ['spill', 'Falta el auxiliar.'], ['spills', 'No expresa una predicción inmediata.']], e: 'Algo inminente que vemos venir: be going to.' }
]);

QG.extendBank('a2-modals-obligation', [
    { s: 'You ___ drive faster than 50 km/h in this area. It’s dangerous and illegal.', a: 'mustn’t', w: [['don’t have to', 'Don’t have to = no es necesario; aquí está prohibido.'], ['should', 'Should es un consejo, no una prohibición.'], ['might', 'Might expresa posibilidad.']], e: 'Prohibición: mustn’t.' },
    { s: 'We ___ get up early tomorrow. It’s a holiday.', a: 'don’t have to', w: [['must', 'Must = obligación; es festivo.'], ['mustn’t', 'Mustn’t = prohibido.'], ['can’t', 'Can’t = no permitido o imposible.']], e: 'No hay obligación: don’t have to.' },
    { s: 'You ___ eat so much sugar. It’s bad for your teeth.', a: 'shouldn’t', w: [['must', 'Must expresaría una obligación de comer.'], ['can', 'Can expresa permiso o capacidad.'], ['might', 'Might expresa posibilidad.']], e: 'Consejo negativo: shouldn’t.' },
    { s: 'Children under twelve ___ be accompanied by an adult.', a: 'must', w: [['mustn’t', 'Mustn’t prohibiría que los acompañen.'], ['don’t have to', 'No es opcional: es una norma.'], ['might', 'Might expresa posibilidad, no obligación.']], e: 'Norma obligatoria: must.' }
]);

(() => {
    const rows = [
        ['you press this button', 'you will press this button', 'you pressed this button', 'the machine will start', 'the machine would start'],
        ['I see Anna', 'I will see Anna', 'I saw Anna', 'I will give her your message', 'I would give her your message'],
        ['it is sunny on Sunday', 'it will be sunny on Sunday', 'it was sunny on Sunday', 'we will go to the beach', 'we would go to the beach'],
        ['you don’t leave now', 'you won’t leave now', 'you didn’t leave now', 'you will miss the flight', 'you would miss the flight']
    ];
    QG.extendBank('a2-first-conditional', rows.map(([c, cWill, cPast, r, rWould]) => ({
        a: `If ${c}, ${r}.`,
        w: [
            [`If ${cWill}, ${r}.`, 'Después de if no se usa will: la condición va en presente simple.'],
            [`If ${cPast}, ${r}.`, 'La condición real de futuro va en presente simple, no en pasado.'],
            [`If ${c}, ${rWould}.`, 'Would pertenece al segundo condicional; aquí se usa will.']
        ],
        e: 'Primer condicional: If + presente simple, will + verbo base.'
    })));
})();

QG.bank({
    id: 'a2-present-perfect-bank', level: 'A2', topic: 'a2-present-perfect', tag: 'Present Perfect · A2', items: [
        { s: 'I have never ___ sushi.', a: 'eaten', w: [['ate', 'Con have se necesita el participio, no el pasado.'], ['eat', 'Con have se usa el participio.'], ['eating', 'Con -ing no se forma el present perfect simple.']], e: 'Have / has + participio (eat → ate → eaten).' },
        { s: 'She has just ___ the office.', a: 'left', w: [['leave', 'Con has se usa el participio.'], ['leaves', 'Con has se usa el participio.'], ['leaving', 'Con -ing no se forma el present perfect simple.']], e: 'Just + have / has + participio.' },
        { s: 'They have ___ to Paris three times.', a: 'been', w: [['gone', 'Have been = ha ido y ha vuelto; gone = sigue allí.'], ['was', 'Con have se necesita el participio.'], ['be', 'Con have se necesita el participio.']], e: 'Experiencias de viaje: have been to.' },
        { a: 'Have you finished your homework yet?', w: [['Did you finished your homework yet?', 'Después de did va el verbo base.'], ['Have you finish your homework yet?', 'Falta el participio: finished.'], ['Has you finished your homework yet?', 'Con you se usa have.']], e: 'Pregunta con yet: Have / Has + sujeto + participio?' },
        { s: 'We haven’t seen each other ___ last summer.', a: 'since', w: [['for', 'For se usa con una duración, no con un punto de inicio.'], ['ago', 'Ago se usa con pasado simple.'], ['during', 'During no marca el inicio de un periodo hasta hoy.']], e: 'Since + punto de inicio.' },
        { s: 'He has lived here ___ ten years.', a: 'for', w: [['since', 'Since necesita un punto de inicio (since 2015).'], ['ago', 'Ago se usa con pasado simple.'], ['from', 'From no expresa duración hasta ahora.']], e: 'For + duración.' }
    ]
});
