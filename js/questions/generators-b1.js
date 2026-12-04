/* ==========================================================================
   MOTOR DE PREGUNTAS · Generadores B1
   ========================================================================== */

QG.bank({
    id: 'b1-perfect-vs-past', level: 'B1', topic: 'b1-perfect-vs-past', tag: 'Present Perfect vs Pasado Simple · B1', items: [
        { s: '{N} ___ in this lab since 2022.', a: 'has worked', w: [['worked', 'Since marca un inicio que llega hasta ahora: present perfect.'], ['is working', 'Since / for con duración hasta ahora piden present perfect.'], ['works', 'Since no se usa con presente simple.']], e: 'Since + punto de inicio / for + duración, hasta el presente: present perfect.' },
        { s: 'We ___ to Cartagena last summer.', a: 'went', w: [['have gone', 'Con un tiempo terminado (last summer) se usa pasado simple.'], ['have been going', 'Last summer es un momento concluido: pasado simple.'], ['go', 'Hablamos de un viaje pasado.']], e: 'Tiempo pasado concreto (last summer, yesterday, in 2019): pasado simple.' },
        { s: 'I ___ English for five years and I’m still learning.', a: 'have studied', w: [['studied', 'Como todavía estudias, la acción llega al presente: present perfect.'], ['am studying', 'For + duración hasta ahora pide present perfect.'], ['study', 'For no se usa con presente simple.']], e: 'For + duración que continúa hasta hoy: present perfect.' },
        { s: '___ you ever visited Machu Picchu?', a: 'Have', w: [['Did', 'Con visited (participio) se necesita have; Did pediría el verbo base.'], ['Do', 'Do pediría el verbo base.'], ['Are', 'Are no forma el present perfect.']], e: 'Experiencias de vida (ever): Have you ever + participio?' },
        { s: '{N} ___ the keys yesterday, so {he} couldn’t open the door.', a: 'lost', w: [['has lost', 'Yesterday es un tiempo terminado: pasado simple.'], ['loses', 'Es una situación pasada.'], ['has been losing', 'Yesterday pide pasado simple.']], e: 'Yesterday / last night / ago: pasado simple.' },
        { s: 'How long ___ you lived in {city}?', a: 'have', w: [['did', 'Con lived (participio) se necesita have.'], ['do', 'Do pediría el verbo base.'], ['are', 'Are no forma el present perfect.']], e: 'How long + duración hasta ahora: present perfect.' },
        { s: 'I ___ him since we were at school.', a: 'haven’t seen', w: [['didn’t see', 'Since llega hasta hoy: present perfect.'], ['don’t see', 'Since no se usa con presente simple.'], ['am not seeing', 'See no suele usarse en continuo con este sentido.']], e: 'Since + momento pasado → present perfect.' },
        { s: 'Mozart ___ more than 600 works.', a: 'composed', w: [['has composed', 'Mozart ya murió: se usa pasado simple.'], ['composes', 'Es un hecho histórico, en pasado.'], ['has been composing', 'Mozart ya no vive: pasado simple.']], e: 'Personas fallecidas o periodos cerrados: pasado simple.' },
        { s: 'The film ___ at 8:00 last night.', a: 'started', w: [['has started', 'Con una hora concreta pasada se usa pasado simple.'], ['starts', 'Es un hecho pasado.'], ['has been starting', 'La hora concreta pide pasado simple.']], e: 'Hora o fecha concreta pasada: pasado simple.' }
    ]
});

QG.bank({
    id: 'b1-past-perfect', level: 'B1', topic: 'b1-past-perfect', tag: 'Past Perfect · B1', items: [
        { s: 'When we arrived at the station, the train ___ already left.', a: 'had', w: [['has', 'Estamos en el pasado: had.'], ['have', 'Estamos en el pasado: had.'], ['was', 'Was + participio forma la pasiva; para acciones anteriores usamos had.']], e: 'Past perfect: had + participio, para la acción anterior a otra pasada.' },
        { s: '{N} ___ never seen snow before {he} moved to Canada.', a: 'had', w: [['has', 'La referencia es pasada (moved): had.'], ['did', 'Did se combina con el verbo base.'], ['was', 'Was no forma el past perfect.']], e: 'Antes de otra acción pasada: had + participio.' },
        { a: 'I realised that I had left my wallet at home.', w: [['I realised that I have left my wallet at home.', 'Tras un verbo en pasado, la acción anterior va en past perfect (had left).'], ['I realised that I was leaving my wallet at home.', 'Was leaving es una acción en progreso, no una acción anterior.'], ['I realised that I had leave my wallet at home.', 'Falta el participio: had left.']], e: 'Acción anterior: had + participio (left).' },
        { s: 'By the time the police arrived, the thief ___.', a: 'had escaped', w: [['escapes', 'La historia está en pasado.'], ['has escaped', 'Con by the time + pasado se usa past perfect.'], ['was escaped', 'Escape no se usa en esta pasiva; aquí se necesita had escaped.']], e: 'By the time + pasado simple → past perfect en la otra acción.' },
        { s: 'After I ___ dinner, I watched a film.', a: 'had eaten', w: [['have eaten', 'Estamos en el pasado: had eaten.'], ['was eating', 'After + acción terminada: past perfect.'], ['eat', 'Hablamos del pasado.']], e: 'After + past perfect para la acción terminada primero.' },
        { a: 'They had already eaten when we got there.', w: [['They had already eat when we got there.', 'Falta el participio eaten.'], ['They have already eaten when we got there.', 'Con un momento pasado (got there) se usa had, no have.'], ['They were already eaten when we got there.', 'Was / were + participio forma la pasiva; aquí falta had.']], e: 'Acción previa a otra pasada: had + participio.' },
        { s: 'We couldn’t get tickets because they ___ out.', a: 'had sold', w: [['have sold', 'Estamos en el pasado: had sold.'], ['sell', 'Es una situación pasada.'], ['were selling', 'Were selling no expresa algo ya terminado antes.']], e: 'Causa anterior a un hecho pasado: past perfect.' }
    ]
});

/* ---------- Segundo condicional ---------- */
(() => {
    const T = [
        ['I had more free time', 'I would have more free time', 'I have more free time', 'I would learn Japanese', 'I will learn Japanese'],
        ['she lived near the sea', 'she would live near the sea', 'she lives near the sea', 'she would swim every day', 'she will swim every day'],
        ['I knew the answer', 'I would know the answer', 'I know the answer', 'I would tell you', 'I will tell you'],
        ['we earned more money', 'we would earn more money', 'we earn more money', 'we would buy a bigger flat', 'we will buy a bigger flat'],
        ['he spoke German', 'he would speak German', 'he speaks German', 'he would apply for the job in Berlin', 'he will apply for the job in Berlin'],
        ['you were taller', 'you would be taller', 'you are taller', 'you would play basketball', 'you will play basketball'],
        ['they left earlier', 'they would leave earlier', 'they leave earlier', 'they would avoid the traffic', 'they will avoid the traffic'],
        ['I won the lottery', 'I would win the lottery', 'I win the lottery', 'I would travel around the world', 'I will travel around the world']
    ];
    QG.bank({
        id: 'b1-second-conditional', level: 'B1', topic: 'b1-second-conditional', tag: 'Segundo Condicional · B1',
        items: T.map(([c, cWould, cNow, r, rWill]) => ({
            a: `If ${c}, ${r}.`,
            w: [
                [`If ${cWould}, ${r}.`, 'Después de if no se usa would: la condición hipotética va en pasado simple.'],
                [`If ${cNow}, ${r}.`, 'Con would en la principal, la condición va en pasado simple (hipotética), no en presente.'],
                [`If ${c}, ${rWill}.`, 'Will pertenece al primer condicional (posible); una situación hipotética usa would.']
            ],
            e: 'Segundo condicional: If + pasado simple, would + verbo base (situación hipotética o poco probable).'
        }))
    });
})();

/* ---------- Voz pasiva (generador con morfología) ---------- */
QG.register({
    id: 'b1-passive', level: 'B1', topic: 'b1-passive-voice', kinds: ['ABCD'],
    build() {
        const T = [
            { O: 'The bridge', o: 'the bridge', pl: false, v: 'build', ag: 'the company', agPl: false, x: 'in 1990', t: 'past' },
            { O: 'These cars', o: 'these cars', pl: true, v: 'make', ag: 'Mexican workers', agPl: true, x: '', t: 'present' },
            { O: 'The letters', o: 'the letters', pl: true, v: 'write', ag: 'the manager', agPl: false, x: 'yesterday', t: 'past' },
            { O: 'English', o: 'English', pl: false, v: 'speak', ag: 'millions of people', agPl: true, x: 'all over the world', t: 'present' },
            { O: 'The window', o: 'the window', pl: false, v: 'break', ag: 'a football', agPl: false, x: 'last night', t: 'past' },
            { O: 'The report', o: 'the report', pl: false, v: 'send', ag: 'the secretary', agPl: false, x: 'every Friday', t: 'present' },
            { O: 'My phone', o: 'my phone', pl: false, v: 'steal', ag: 'a thief', agPl: false, x: 'on the bus', t: 'past' },
            { O: 'The documents', o: 'the documents', pl: true, v: 'sign', ag: 'the director', agPl: false, x: 'this morning', t: 'past' },
            { O: 'The pizza', o: 'the pizza', pl: false, v: 'cook', ag: 'the chef', agPl: false, x: 'in a wood oven', t: 'present' },
            { O: 'The photos', o: 'the photos', pl: true, v: 'take', ag: 'my brother', agPl: false, x: 'at the wedding', t: 'past' },
            { O: 'The cake', o: 'the cake', pl: false, v: 'eat', ag: 'the children', agPl: true, x: 'at the party', t: 'past' },
            { O: 'These products', o: 'these products', pl: true, v: 'sell', ag: 'local farmers', agPl: true, x: 'at the market', t: 'present' },
            { O: 'The song', o: 'the song', pl: false, v: 'sing', ag: 'a famous singer', agPl: false, x: 'at the concert', t: 'past' },
            { O: 'The rooms', o: 'the rooms', pl: true, v: 'clean', ag: 'the cleaners', agPl: true, x: 'every morning', t: 'present' },
            { O: 'The painting', o: 'the painting', pl: false, v: 'steal', ag: 'two men', agPl: true, x: 'in 1990', t: 'past' },
            { O: 'The tickets', o: 'the tickets', pl: true, v: 'buy', ag: 'my parents', agPl: true, x: 'online', t: 'past' }
        ];
        const it = QG.rnd.pick(T);
        const M = QG.morph;
        const cap = M.cap;
        const x = it.x ? ` ${it.x}` : '';
        const verbActive = it.t === 'past' ? M.past(it.v) : (it.agPl ? it.v : M.third(it.v));
        const active = `${cap(it.ag)} ${verbActive} ${it.o}${x}.`;
        const beOk = it.t === 'past' ? (it.pl ? 'were' : 'was') : (it.pl ? 'are' : 'is');
        const beAgr = it.t === 'past' ? (it.pl ? 'was' : 'were') : (it.pl ? 'is' : 'are');
        const beTense = it.t === 'past' ? (it.pl ? 'are' : 'is') : (it.pl ? 'were' : 'was');
        const pp = M.pp(it.v);
        const badPart = pp !== M.past(it.v) ? M.past(it.v) : it.v;
        const make = (be, part) => `${it.O} ${be} ${part} by ${it.ag}${x}.`;
        return QG.mc({
            tag: 'Voz Pasiva · B1',
            question: `Which sentence is the correct passive of: “${active}”`,
            correct: make(beOk, pp),
            wrongs: [
                [make(beAgr, pp), `El verbo to be debe concordar con “${it.O.toLowerCase()}”: ${beOk}.`],
                [make(beOk, badPart), `En la pasiva se usa el participio pasado (${pp}), no ${badPart === it.v ? 'el verbo base' : 'el pasado simple'}.`],
                [make(beTense, pp), `El tiempo no coincide con la oración activa (${it.t === 'past' ? 'pasado: was / were' : 'presente: is / are'}).`],
                [`${it.O} ${verbActive} by ${it.ag}${x}.`, 'La pasiva necesita to be + participio; aquí falta el auxiliar.']
            ],
            why: `Pasiva: objeto + to be (mismo tiempo) + participio (${it.v} → ${pp}) + by + agente.`,
            sig: `b1-pass#${it.v}`, topic: 'b1-passive-voice'
        });
    }
});

/* ---------- Estilo indirecto ---------- */
QG.bank({
    id: 'b1-reported-speech', level: 'B1', topic: 'b1-reported-speech', tag: 'Estilo Indirecto · B1', items: [
        { q: 'Which sentence reports: {N} said, “I am very busy.”?', a: '{N} said that {he} was very busy.', w: [['{N} said me that {he} was very busy.', 'Say no lleva complemento de persona directo: said (to me) / told me.'], ['{N} told that {he} was very busy.', 'Tell necesita complemento de persona (told me / told us).'], ['{N} said that {he} were very busy.', 'Con he / she se usa was.']], e: 'Estilo indirecto: el presente pasa a pasado simple (am → was).' },
        { q: 'Which sentence reports: {N} to me, “I will call you tomorrow.”?', a: '{N} told me that {he} would call me the next day.', w: [['{N} said me that {he} would call me the next day.', 'Said no admite “me” directamente: said to me / told me.'], ['{N} told that {he} would call me the next day.', 'Tell necesita complemento de persona: told me.'], ['{N} told me that {he} would to call me the next day.', 'Después de would va el verbo base, sin to.']], e: 'will → would; tomorrow → the next day.' },
        { q: 'Which sentence reports the question: “Where do you live?”', a: 'She asked me where I lived.', w: [['She asked me where did I live.', 'En estilo indirecto la pregunta pierde la inversión: where I lived.'], ['She asked me where do I live.', 'No se usa do en estilo indirecto: where I lived.'], ['She asked me that where I lived.', 'Con preguntas Wh- no se usa that.']], e: 'Preguntas Wh- indirectas: orden afirmativo, sin do / does / did.' },
        { q: 'Which sentence reports the question: “Do you like coffee?”', a: 'He asked me if I liked coffee.', w: [['He asked me did I like coffee.', 'Las preguntas de sí/no se reportan con if / whether.'], ['He asked me that I liked coffee.', 'Falta if / whether.'], ['He asked me if did I like coffee.', 'Sin inversión: if I liked coffee.']], e: 'Preguntas sí/no indirectas: asked + if / whether + orden afirmativo.' },
        { q: 'Which sentence reports the request: “Close the window, please.”', a: 'She asked me to close the window.', w: [['She asked me close the window.', 'Peticiones: asked + persona + to + verbo.'], ['She asked me that I close the window.', 'Se usa to + infinitivo, no that.'], ['She asked me closing the window.', 'No se usa -ing: to + verbo.']], e: 'Órdenes y peticiones: asked / told + persona + to + verbo.' },
        { q: 'Which sentence reports: “I have finished my homework.”', a: 'The boy said that he had finished his homework.', w: [['The boy said me that he had finished his homework.', 'Said no lleva “me” directamente.'], ['The boy told that he had finished his homework.', 'Tell necesita complemento de persona.'], ['The boy said that he had finish his homework.', 'Falta el participio: had finished.']], e: 'Present perfect → past perfect (have finished → had finished).' },
        { s: '{N} ___ me that the shop was closed.', a: 'told', w: [['said', 'Say no lleva persona directa (said to me).'], ['spoke', 'Speak no introduce estilo indirecto.'], ['talked', 'Talk no introduce estilo indirecto.']], e: 'Tell + persona + that; say + that (sin persona).' },
        { s: 'He asked me ___ I had ever been to London.', a: 'whether', w: [['that', 'Las preguntas de sí/no usan whether o if, no that.'], ['what', 'What pide un dato; la pregunta es de sí/no.'], ['why', 'Why pregunta por el motivo; la pregunta es de sí/no.']], e: 'Preguntas sí/no indirectas: if / whether.' }
    ]
});

/* ---------- Deducción con modales ---------- */
QG.bank({
    id: 'b1-modals-deduction', level: 'B1', topic: 'b1-modals-deduction', tag: 'Modales de Deducción · B1', items: [
        { s: 'They left for Spain yesterday, so they ___ be at home now.', a: 'can’t', w: [['must', 'Must expresa certeza afirmativa; sabemos que se fueron.'], ['might', 'Might expresa solo posibilidad; aquí la certeza es negativa.'], ['should', 'Should no expresa deducción segura.']], e: 'Certeza de que algo NO es posible: can’t be.' },
        { s: 'He is wearing a white coat and carrying a stethoscope. He ___ be a doctor.', a: 'must', w: [['can’t', 'Can’t expresa certeza de que no lo es.'], ['might', 'Might es posibilidad débil; la evidencia es fuerte.'], ['should', 'Should expresa consejo o expectativa, no certeza.']], e: 'Certeza basada en evidencia: must be.' },
        { s: 'I don’t know where {N} is. {He} ___ be at the gym or at work.', a: 'might', w: [['must', 'Must expresa certeza; no sabemos dónde está.'], ['can’t', 'Can’t expresa certeza negativa.'], ['will', 'Will no expresa posibilidad aquí.']], e: 'Posibilidad: might / may / could.' },
        { s: 'You have been working for twelve hours. You ___ be exhausted!', a: 'must', w: [['can’t', 'Can’t expresaría que es imposible.'], ['might not', 'Might not expresa duda, pero la evidencia es fuerte.'], ['shouldn’t', 'Shouldn’t es consejo, no deducción.']], e: 'Deducción casi segura: must be.' },
        { s: 'That ___ be Pedro’s car. He sold it last month.', a: 'can’t', w: [['must', 'Must expresa certeza afirmativa; él lo vendió.'], ['might', 'Might expresa posibilidad, pero sabemos que lo vendió.'], ['will', 'Will no expresa deducción.']], e: 'Imposibilidad deducida: can’t be.' },
        { s: 'Take an umbrella. It ___ rain later, according to the forecast.', a: 'might', w: [['must', 'Must expresa certeza; un pronóstico solo da posibilidad.'], ['can’t', 'Can’t expresa certeza negativa.'], ['mustn’t', 'Mustn’t expresa prohibición.']], e: 'Posibilidad incierta: might.' },
        { a: 'She must be tired after the long flight.', w: [['She must to be tired after the long flight.', 'Después de must va el verbo base sin to.'], ['She musts be tired after the long flight.', 'Los modales no llevan -s.'], ['She must being tired after the long flight.', 'Para estados: must be, no must being.']], e: 'Deducción: must + be + adjetivo.' },
        { a: 'He can’t be the thief; he was with me all night.', w: [['He mustn’t be the thief; he was with me all night.', 'Para deducir que es imposible se usa can’t be, no mustn’t.'], ['He doesn’t can be the thief; he was with me all night.', 'Can no usa do / does.'], ['He can’t to be the thief; he was with me all night.', 'Después de can’t va el verbo base sin to.']], e: 'Imposibilidad deducida: can’t be.' }
    ]
});

/* ---------- Conectores y gerundios ---------- */
QG.bank({
    id: 'b1-gerunds-connectors', level: 'B1', topic: 'b1-gerunds-connectors', tag: 'Conectores y Gerundios · B1', items: [
        { s: '___ the heavy traffic, we arrived on time.', a: 'Despite', w: [['Although', 'Although introduce una cláusula con sujeto y verbo; despite va con sustantivo o -ing.'], ['However', 'However conecta dos oraciones separadas.'], ['Because', 'Because expresa causa, no contraste.']], e: 'Despite + sustantivo / -ing; although + sujeto + verbo.' },
        { s: '___ it was raining, they played outside.', a: 'Although', w: [['Despite', 'Despite necesita sustantivo o -ing, no una cláusula completa.'], ['Because', 'Because expresa causa, no contraste.'], ['So that', 'So that expresa propósito.']], e: 'Although + cláusula completa.' },
        { s: 'She was tired. ___, she kept working.', a: 'However', w: [['Although', 'Although no conecta dos oraciones separadas por un punto.'], ['Because', 'Because expresa causa.'], ['So that', 'So that expresa propósito.']], e: 'However conecta dos oraciones independientes (con coma después).' },
        { s: 'He studied hard ___ he could pass the exam.', a: 'so that', w: [['although', 'Although expresa contraste.'], ['however', 'However conecta oraciones separadas.'], ['despite', 'Despite expresa contraste.']], e: 'So that expresa propósito.' },
        { s: 'I’m interested ___ learning Italian.', a: 'in', w: [['on', 'Interested va con in.'], ['at', 'Interested va con in.'], ['for', 'Interested va con in.']], e: 'Adjetivo + preposición (interested in) + verbo-ing.' },
        { s: 'She is good at ___ new people.', a: 'meeting', w: [['meet', 'Después de una preposición se usa -ing.'], ['to meet', 'Después de una preposición se usa -ing, no to + verbo.'], ['met', 'Después de una preposición se usa -ing.']], e: 'Preposición + verbo-ing.' },
        { s: 'We decided ___ a taxi because it was late.', a: 'to take', w: [['taking', 'Decide va seguido de to + infinitivo.'], ['take', 'Decide necesita to + verbo.'], ['took', 'Decide va seguido de to + infinitivo.']], e: 'decide / want / hope + to + verbo.' },
        { s: 'He enjoys ___ football on Sundays.', a: 'playing', w: [['to play', 'Enjoy va seguido de -ing.'], ['play', 'Enjoy va seguido de -ing.'], ['played', 'Enjoy va seguido de -ing.']], e: 'enjoy / avoid / finish + verbo-ing.' },
        { s: 'I look forward to ___ you next week.', a: 'seeing', w: [['see', 'En look forward to, la palabra to es una preposición: se usa -ing.'], ['to see', 'No se duplica to.'], ['saw', 'Después de la preposición to se usa -ing.']], e: 'look forward to + verbo-ing.' },
        { s: '___ being tired, {N} went to the party.', a: 'Despite', w: [['Although', 'Although va con sujeto + verbo, no con -ing directo.'], ['However', 'However conecta oraciones separadas.'], ['But', 'But no se usa al principio de esta estructura.']], e: 'Despite + verbo-ing.' }
    ]
});

/* ---------- Used to / be used to (tema transversal) ---------- */
QG.bank({
    id: 'b1-used-to', level: 'B1', topic: null, tag: 'Used to / Be used to · B1', items: [
        { s: 'When I was a child, I ___ play football every day.', a: 'used to', w: [['am used to', 'Be used to significa “estar acostumbrado”, no hábito pasado.'], ['use to', 'En afirmativa se escribe used to.'], ['was used to', 'Be used to significa “estar acostumbrado”.']], e: 'Used to + verbo base: hábitos pasados que ya no existen.' },
        { s: 'I’m not ___ to getting up so early.', a: 'used', w: [['use', 'La forma es used.'], ['using', 'La forma es used.'], ['usually', 'Usually es un adverbio de frecuencia.']], e: 'Be used to + -ing: estar acostumbrado.' },
        { s: 'Did you ___ live in Lima?', a: 'use to', w: [['used to', 'Con did, used pierde la -d: use to.'], ['using to', 'No existe esa forma.'], ['be used to', 'Be used to significa estar acostumbrado.']], e: 'Pregunta / negativa: did + use to.' },
        { s: 'It took me a while to get ___ to the cold weather.', a: 'used', w: [['use', 'La forma es get used to.'], ['using', 'La forma es get used to.'], ['used to', 'Se escribe get used to; used to to es incorrecto.']], e: 'Get used to + sustantivo / -ing: acostumbrarse.' },
        { a: 'We didn’t use to have a car.', w: [['We didn’t used to have a car.', 'Con didn’t se usa use to.'], ['We not used to have a car.', 'La negación necesita didn’t.'], ['We didn’t be used to have a car.', 'Se usa use to, no be used to.']], e: 'Negativa: didn’t use to + verbo base.' },
        { a: 'She is used to working at night.', w: [['She used to working at night.', 'Used to + verbo base es hábito pasado; para acostumbrarse: be used to + -ing.'], ['She is used to work at night.', 'Be used to va con -ing.'], ['She is use to working at night.', 'Se escribe used, no use.']], e: 'Be used to + verbo-ing: estar acostumbrado a.' }
    ]
});
