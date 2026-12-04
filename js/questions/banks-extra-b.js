/* ==========================================================================
   MOTOR DE PREGUNTAS · Ampliación de bancos B1–B2
   ========================================================================== */

QG.extendBank('b1-perfect-vs-past', [
    { s: 'We ___ each other since we were children.', a: 'have known', w: [['knew', 'Since llega hasta hoy: present perfect.'], ['know', 'Since no se usa con presente simple.'], ['are knowing', 'Know no suele usarse en continuo.']], e: 'Since + inicio en el pasado → present perfect.' },
    { s: 'When ___ you arrive in Bogotá?', a: 'did', w: [['have', 'Con When se pregunta por un momento pasado: pasado simple.'], ['do', 'Arrive va en pasado: did.'], ['are', 'Are no forma esta pregunta.']], e: 'When + pasado simple (momento concreto).' },
    { s: 'She ___ here for two weeks. She’s leaving on Friday.', a: 'has been', w: [['was', 'La situación continúa hasta hoy: present perfect.'], ['will be', 'For + duración hasta ahora pide present perfect.'], ['had been', 'Past perfect no encaja: aún está aquí.']], e: 'For + duración hasta el presente: present perfect.' },
    { s: 'They ___ married in 2015.', a: 'got', w: [['have got', 'Con un año concreto se usa pasado simple.'], ['have gotten', 'Con un año concreto se usa pasado simple.'], ['get', 'Es un hecho pasado.']], e: 'Año concreto: pasado simple.' },
    { s: 'It’s the first time I ___ in a helicopter.', a: 'have flown', w: [['flew', 'Con “the first time” se usa present perfect.'], ['fly', 'Es una experiencia, no un hábito.'], ['am flying', 'No expresa experiencia.']], e: 'It’s the first time + present perfect.' }
]);

QG.extendBank('b1-past-perfect', [
    { s: 'I couldn’t open the door because I ___ my key at home.', a: 'had left', w: [['have left', 'Estamos en el pasado: had left.'], ['was leaving', 'No expresa una acción terminada antes.'], ['leave', 'Es una situación pasada.']], e: 'Causa anterior en el pasado: had + participio.' },
    { s: 'The film ___ already started when we got to the cinema.', a: 'had', w: [['has', 'La referencia es pasada: had.'], ['was', 'Was no forma el past perfect.'], ['did', 'Did se combina con el verbo base.']], e: 'Already + had + participio.' },
    { a: 'He hadn’t eaten all day, so he was very hungry.', w: [['He didn’t eaten all day, so he was very hungry.', 'Después de didn’t va el verbo base.'], ['He hasn’t eaten all day, so he was very hungry.', 'La narración está en pasado: hadn’t.'], ['He hadn’t ate all day, so he was very hungry.', 'Falta el participio: eaten.']], e: 'Negativa: hadn’t + participio.' },
    { s: 'By the time we arrived, they ___ the cake.', a: 'had eaten', w: [['have eaten', 'La referencia es pasada: had eaten.'], ['eat', 'Es una situación pasada.'], ['were eating', 'No expresa una acción ya terminada.']], e: 'By the time + pasado → past perfect.' }
]);

(() => {
    const rows = [
        ['I lived in a big city', 'I would live in a big city', 'I live in a big city', 'I would use the metro every day', 'I will use the metro every day'],
        ['she had a car', 'she would have a car', 'she has a car', 'she would drive to work', 'she will drive to work'],
        ['they were rich', 'they would be rich', 'they are rich', 'they would buy an island', 'they will buy an island'],
        ['you tried harder', 'you would try harder', 'you try harder', 'you would improve quickly', 'you will improve quickly']
    ];
    QG.extendBank('b1-second-conditional', rows.map(([c, cWould, cNow, r, rWill]) => ({
        a: `If ${c}, ${r}.`,
        w: [
            [`If ${cWould}, ${r}.`, 'Después de if no se usa would: la condición hipotética va en pasado simple.'],
            [`If ${cNow}, ${r}.`, 'Con would en la principal, la condición va en pasado simple, no en presente.'],
            [`If ${c}, ${rWill}.`, 'Will pertenece al primer condicional; lo hipotético usa would.']
        ],
        e: 'Segundo condicional: If + pasado simple, would + verbo base.'
    })));
})();

QG.extendBank('b1-reported-speech', [
    { q: 'Which sentence reports: “I can swim.”', a: 'She said that she could swim.', w: [['She said me that she could swim.', 'Said no lleva “me” directamente: said to me / told me.'], ['She told that she could swim.', 'Tell necesita complemento de persona.'], ['She said that she could to swim.', 'Después de could va el verbo base, sin to.']], e: 'can → could en estilo indirecto.' },
    { q: 'Which sentence reports: “Don’t touch the wires.”', a: 'He told us not to touch the wires.', w: [['He told us to not touching the wires.', 'Tras to va el verbo base, no -ing.'], ['He told us don’t touch the wires.', 'En estilo indirecto no se repite el imperativo: not to + verbo.'], ['He told us that not touch the wires.', 'Las órdenes usan to + infinitivo, no that.']], e: 'Orden negativa indirecta: told + persona + not to + verbo.' },
    { q: 'Which sentence reports the question: “What time does the train leave?”', a: 'She asked what time the train left.', w: [['She asked what time did the train leave.', 'En estilo indirecto no hay inversión ni did.'], ['She asked what time does the train leave.', 'No se usa does en la pregunta indirecta.'], ['She asked that what time the train left.', 'Con Wh- no se usa that.']], e: 'Preguntas Wh- indirectas: orden afirmativo y retroceso de tiempo.' },
    { q: 'Which sentence reports: “We are leaving tomorrow.”', a: 'They said that they were leaving the next day.', w: [['They said me that they were leaving the next day.', 'Said no lleva “me” directamente.'], ['They told that they were leaving the next day.', 'Tell necesita complemento de persona.'], ['They said that they was leaving the next day.', 'Con they se usa were.']], e: 'are leaving → were leaving; tomorrow → the next day.' }
]);

QG.extendBank('b1-modals-deduction', [
    { s: 'She has studied for three days. She ___ be nervous about the exam.', a: 'might', w: [['can’t', 'Can’t expresa certeza de que no lo está.'], ['mustn’t', 'Mustn’t expresa prohibición.'], ['needn’t', 'Needn’t expresa ausencia de necesidad.']], e: 'Posibilidad: might be.' },
    { s: 'He has a red face and keeps sneezing. He ___ be ill.', a: 'must', w: [['can’t', 'Can’t expresaría que es imposible.'], ['mustn’t', 'Mustn’t expresa prohibición.'], ['won’t', 'Won’t no expresa deducción.']], e: 'Deducción casi segura: must be.' },
    { a: 'That can’t be the right address.', w: [['That mustn’t be the right address.', 'Para imposibilidad deducida se usa can’t be.'], ['That can’t to be the right address.', 'Después de can’t va el verbo base sin to.'], ['That can’t being the right address.', 'Después de can’t va be, no being.']], e: 'Imposibilidad deducida: can’t be.' },
    { s: 'She ___ be at home; her car isn’t outside.', a: 'can’t', w: [['must', 'Must expresaría certeza de que está en casa.'], ['will', 'Will no expresa deducción aquí.'], ['has to', 'Has to be sería una deducción afirmativa.']], e: 'La evidencia indica que no está: can’t be.' }
]);

QG.extendBank('b1-gerunds-connectors', [
    { s: 'She is afraid ___ flying.', a: 'of', w: [['from', 'Afraid va con of.'], ['for', 'Afraid va con of.'], ['to', 'Afraid va con of.']], e: 'Afraid of + -ing.' },
    { s: 'I’m tired, ___ I’m going to bed early.', a: 'so', w: [['because', 'Because introduce la causa, no la consecuencia.'], ['although', 'Although expresa contraste.'], ['despite', 'Despite expresa contraste.']], e: 'So introduce una consecuencia.' },
    { s: 'I stayed at home ___ it was raining.', a: 'because', w: [['so', 'So introduce la consecuencia, no la causa.'], ['however', 'However conecta oraciones separadas.'], ['despite', 'Despite necesita sustantivo o -ing.']], e: 'Because introduce una causa.' },
    { s: 'They agreed ___ the contract.', a: 'to sign', w: [['signing', 'Agree va seguido de to + infinitivo.'], ['sign', 'Falta to.'], ['signed', 'Agree va seguido de to + infinitivo.']], e: 'agree / refuse / promise + to + verbo.' },
    { s: 'He suggested ___ a taxi.', a: 'taking', w: [['to take', 'Suggest va seguido de -ing.'], ['take', 'Suggest va seguido de -ing.'], ['took', 'Suggest va seguido de -ing.']], e: 'suggest + verbo-ing.' },
    { s: 'We went out ___ the cold weather.', a: 'despite', w: [['although', 'Although necesita sujeto + verbo.'], ['however', 'However conecta oraciones separadas.'], ['because', 'Because expresa causa, no contraste.']], e: 'Despite + sustantivo.' }
]);

QG.extendBank('b1-used-to', [
    { s: 'My grandfather ___ smoke, but he stopped ten years ago.', a: 'used to', w: [['is used to', 'Be used to = estar acostumbrado.'], ['uses to', 'La forma es used to.'], ['was use to', 'La forma es used to.']], e: 'Used to + verbo base: hábito pasado.' },
    { s: 'Are you ___ to driving on the left?', a: 'used', w: [['use', 'La forma es used.'], ['using', 'La forma es used.'], ['usual', 'Usual es un adjetivo distinto.']], e: 'Be used to + -ing: estar acostumbrado.' },
    { a: 'Did they use to live near the sea?', w: [['Did they used to live near the sea?', 'Con did se usa use to.'], ['Do they used to live near the sea?', 'Used to es pasado; no se usa con do.'], ['Were they use to live near the sea?', 'Were no forma esta pregunta.']], e: 'Pregunta: Did + sujeto + use to + verbo.' }
]);

QG.extendBank('b2-mixed-conditionals', [
    { s: 'If I ___ harder at school, I would have a better job now.', a: 'had studied', w: [['studied', 'Una condición irreal del pasado va en past perfect.'], ['would study', 'Después de if no va would.'], ['study', 'Es una condición irreal pasada.']], e: 'If + past perfect, would + verbo base (efecto presente).' },
    { s: 'If she weren’t so shy, she ___ the speech last week.', a: 'would have given', w: [['would give', 'Last week apunta al pasado: would have + participio.'], ['gave', 'La principal necesita would have + participio.'], ['had given', 'La principal no usa past perfect.']], e: 'If + pasado simple, would have + participio.' },
    { s: 'If we had saved more money, we ___ afford a bigger house now.', a: 'could', w: [['can', 'La condición es irreal: could.'], ['will', 'La condición es irreal: would / could.'], ['had', 'Had no forma la principal.']], e: 'Mixto: If + past perfect, could + verbo base.' }
]);

QG.extendBank('b2-perfect-modals', [
    { s: 'They ___ have left already; their car isn’t here.', a: 'must', w: [['can’t', 'Can’t have expresa imposibilidad; la evidencia indica lo contrario.'], ['needn’t', 'Needn’t have no expresa deducción.'], ['mustn’t', 'Mustn’t no se usa para deducir.']], e: 'Deducción segura sobre el pasado: must have + participio.' },
    { s: 'I ___ have shouted at her. I feel terrible.', a: 'shouldn’t', w: [['must', 'Must have expresa deducción, no arrepentimiento.'], ['can’t', 'Can’t have niega que ocurriera.'], ['mustn’t', 'Mustn’t have no se usa así.']], e: 'Arrepentimiento: shouldn’t have + participio.' },
    { s: 'She ___ have been very rich; she lived in a tiny flat.', a: 'can’t', w: [['must', 'Must have expresa certeza afirmativa.'], ['should', 'Should have expresa reproche.'], ['needn’t', 'Needn’t have no expresa deducción.']], e: 'Deducción negativa: can’t have + participio.' },
    { a: 'You needn’t have brought a gift.', w: [['You needn’t brought a gift.', 'Falta have: needn’t have + participio.'], ['You needn’t to have brought a gift.', 'Después de needn’t no se usa to.'], ['You don’t need have brought a gift.', 'Don’t need necesita to; la estructura es needn’t have.']], e: 'Needn’t have + participio.' }
]);

QG.extendBank('b2-impersonal-causative', [
    { s: 'I had my passport ___ at the airport.', a: 'stolen', w: [['steal', 'Have + objeto + participio.'], ['stole', 'Se necesita el participio.'], ['stealing', 'Se necesita el participio.']], e: 'Have + objeto + participio (algo que nos sucede).' },
    { a: 'The company is reported to have lost millions.', w: [['The company reports to have lost millions.', 'Se necesita la pasiva: is reported.'], ['The company is reported have lost millions.', 'Falta to: to have + participio.'], ['The company is reported to has lost millions.', 'Después de to va have, no has.']], e: 'Is reported + to have + participio.' },
    { s: 'We’re getting the kitchen ___ next month.', a: 'painted', w: [['paint', 'Get + objeto + participio.'], ['painting', 'Get + objeto + participio.'], ['to paint', 'Get + objeto + participio.']], e: 'Get + objeto + participio: encargar un servicio.' }
]);

QG.extendBank('b2-verb-patterns', [
    { s: 'I forgot ___ the milk, so we have no milk for breakfast.', a: 'to buy', w: [['buying', 'Forget + -ing = olvidar algo que ya hiciste.'], ['buy', 'Falta to.'], ['bought', 'Falta to + verbo.']], e: 'Forget + to + verbo: olvidé hacerlo.' },
    { s: 'I’ll never forget ___ the Eiffel Tower for the first time.', a: 'seeing', w: [['to see', 'Forget + to se refiere a una tarea pendiente.'], ['see', 'Falta -ing.'], ['saw', 'Falta -ing.']], e: 'Forget + -ing: no olvidar una experiencia pasada.' },
    { s: 'He went on ___ about his holiday for an hour.', a: 'talking', w: [['to talk', 'Go on + to = pasar a hacer otra cosa.'], ['talk', 'Falta -ing.'], ['talked', 'Falta -ing.']], e: 'Go on + -ing: continuar haciendo algo.' }
]);

QG.extendBank('b2-phrasal-three-part', [
    { s: 'I really look up ___ my English teacher.', a: 'to', w: [['at', 'Look up to = admirar.'], ['on', 'Look up on no existe con ese sentido.'], ['for', 'Look up for no existe con ese sentido.']], e: 'Look up to = admirar.' },
    { s: 'We should cut down ___ sugar.', a: 'on', w: [['in', 'La forma fija es cut down on.'], ['at', 'La forma fija es cut down on.'], ['of', 'La forma fija es cut down on.']], e: 'Cut down on = reducir.' },
    { s: 'He couldn’t keep up ___ the other runners.', a: 'with', w: [['to', 'La forma fija es keep up with.'], ['for', 'La forma fija es keep up with.'], ['by', 'La forma fija es keep up with.']], e: 'Keep up with = seguir el ritmo de.' },
    { s: 'I’ll never get round ___ cleaning the garage.', a: 'to', w: [['at', 'La forma fija es get round to.'], ['with', 'La forma fija es get round to.'], ['on', 'La forma fija es get round to.']], e: 'Get round to + -ing = encontrar tiempo para.' },
    { s: 'Nothing can make up ___ the time we lost.', a: 'for', w: [['to', 'La forma fija es make up for.'], ['with', 'La forma fija es make up for.'], ['of', 'La forma fija es make up for.']], e: 'Make up for = compensar.' }
]);
