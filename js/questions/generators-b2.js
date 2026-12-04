/* ==========================================================================
   MOTOR DE PREGUNTAS · Generadores B2
   ========================================================================== */

/* ---------- Tercer condicional (pares causa-efecto coherentes + participios reales) ---------- */
QG.register({
    id: 'b2-third-conditional', level: 'B2', topic: 'b2-third-mixed-conditionals', kinds: ['ABCD'],
    build(ctx) {
        const M = QG.morph;
        const PAIRS = [
            ['study', 'harder', 'pass', 'the exam'], ['leave', 'earlier', 'catch', 'the train'], ['take', 'an umbrella', 'stay', 'dry'],
            ['buy', 'the tickets online', 'save', 'some money'], ['see', 'the sign', 'avoid', 'the accident'], ['send', 'the documents on time', 'get', 'the job'],
            ['call', 'the doctor', 'feel', 'better much sooner'], ['win', 'the match', 'celebrate', 'all night'], ['write', 'down the address', 'find', 'the house'],
            ['sleep', 'more', 'make', 'fewer mistakes']
        ];
        const [a, ao, b, bo] = QG.rnd.pick(PAIRS);
        const ppA = M.pp(a), ppB = M.pp(b), pastA = M.past(a);
        return QG.mc({
            tag: 'Tercer Condicional · B2',
            question: 'Which sentence is a correct third conditional (unreal past)?',
            correct: QG.fill(`If {N} had ${ppA} ${ao}, {he} would have ${ppB} ${bo}.`, ctx),
            wrongs: [
                [QG.fill(`If {N} would have ${ppA} ${ao}, {he} would have ${ppB} ${bo}.`, ctx), 'Después de if no se usa would have: la condición va en past perfect (had + participio).'],
                [QG.fill(`If {N} had ${ppA} ${ao}, {he} would ${ppB} ${bo}.`, ctx), 'La principal necesita would have + participio, no would + participio.'],
                [QG.fill(`If {N} ${pastA} ${ao}, {he} would have ${ppB} ${bo}.`, ctx), 'La condición irreal del pasado va en past perfect (had + participio), no en pasado simple.'],
                [QG.fill(`If {N} had ${ppA} ${ao}, {he} had ${ppB} ${bo}.`, ctx), 'La principal lleva would have + participio.']
            ],
            why: 'Tercer condicional: If + past perfect (had + participio), would have + participio.',
            sig: `b2-c3#${a}-${b}`, topic: 'b2-third-mixed-conditionals'
        });
    }
});

QG.bank({
    id: 'b2-mixed-conditionals', level: 'B2', topic: 'b2-third-mixed-conditionals', tag: 'Condicionales Mixtos · B2', items: [
        { s: 'If I had taken that job, I ___ rich now.', a: 'would be', w: [['would have been', 'Now indica resultado en el presente: would + verbo base.'], ['will be', 'Condición irreal: would, no will.'], ['had been', 'La principal no usa past perfect.']], e: 'Condición pasada irreal → resultado presente: If + past perfect, would + verbo base.' },
        { s: 'If she ___ more careful, she wouldn’t have broken the vase.', a: 'were', w: [['had been', 'Describimos una característica general (presente), no un hecho puntual del pasado.'], ['would be', 'Después de if no va would.'], ['is', 'Es una condición irreal: pasado simple (were).']], e: 'Condición presente irreal → resultado pasado: If + pasado simple, would have + participio.' },
        { s: 'If we had left earlier, we ___ stuck in traffic now.', a: 'wouldn’t be', w: [['wouldn’t have been', 'Now pide would + verbo base.'], ['won’t be', 'Es hipotético: would.'], ['hadn’t been', 'La principal no usa past perfect.']], e: 'If + past perfect, would + verbo base (efecto presente).' },
        { s: 'If I ___ Spanish, I wouldn’t have needed a translator yesterday.', a: 'spoke', w: [['had spoken', 'Habla de una habilidad general, no de un hecho pasado.'], ['would speak', 'Después de if no va would.'], ['speak', 'Es irreal: pasado simple.']], e: 'If + pasado simple (estado actual), would have + participio.' },
        { s: 'If he hadn’t missed the bus, he ___ here by now.', a: 'would be', w: [['would have been', 'By now apunta al presente: would be.'], ['will be', 'Es irreal.'], ['had been', 'La principal no usa past perfect.']], e: 'Mixto: pasado irreal con consecuencia actual.' },
        { s: 'If they hadn’t sold the house, they ___ living in the city today.', a: 'would still be', w: [['would still have been', 'Today apunta al presente.'], ['will still be', 'Es irreal.'], ['had still been', 'La principal no usa past perfect.']], e: 'If + past perfect, would + be + -ing / verbo base.' }
    ]
});

/* ---------- Futuro perfecto ---------- */
QG.register({
    id: 'b2-future-perfect', level: 'B2', topic: 'b2-future-perfect', kinds: ['CLOZE', 'ABCD'],
    build(ctx) {
        const M = QG.morph;
        const [a, b] = QG.rnd.sample(QG.pools.acts, 2);
        const when = QG.rnd.pick(['next Friday', 'the end of the year', '2030', 'next June', 'this time tomorrow']);
        if (QG.rnd.chance(0.5)) {
            return QG.cloze({
                tag: 'Completar · Futuro Perfecto B2',
                instruction: 'Completa con el futuro perfecto (will have + participio):',
                template: QG.fill(`By ${when}, {N} ___ (${a.v}) ${a.o} and ___ (${b.v}) ${b.o}.`, ctx),
                blanks: [[`will have ${M.pp(a.v)}|'ll have ${M.pp(a.v)}`, 'will have + participio'], [`will have ${M.pp(b.v)}|'ll have ${M.pp(b.v)}`, 'will have + participio']],
                why: 'By + momento futuro → will have + participio (acción terminada antes de ese momento).',
                sig: `b2-fp-cloze#${a.v}-${b.v}`, topic: 'b2-future-perfect'
            });
        }
        return QG.mc({
            tag: 'Futuro Perfecto · B2',
            stem: QG.fill(`By ${when}, {N} ___ ${a.o}.`, ctx),
            correct: `will have ${M.pp(a.v)}`,
            wrongs: [[`will ${M.pp(a.v)}`, 'Falta have: will have + participio.'], [`will have ${M.past(a.v) !== M.pp(a.v) ? M.past(a.v) : a.v}`, 'Después de will have va el participio.'], [`has ${M.pp(a.v)}`, 'Has + participio es present perfect, no futuro.'], [`would have ${M.pp(a.v)}`, 'Would have es tercer condicional, no futuro real.']],
            why: `By + futuro: will have + participio (${a.v} → ${M.pp(a.v)}).`,
            sig: `b2-fp-mc#${a.v}`, topic: 'b2-future-perfect'
        });
    }
});

/* ---------- Modales perfectos ---------- */
QG.bank({
    id: 'b2-perfect-modals', level: 'B2', topic: 'b2-perfect-modals', tag: 'Modales Perfectos · B2', items: [
        { s: 'You ___ bought more milk; there are already three cartons in the fridge.', a: 'needn’t have', w: [['mustn’t have', 'Mustn’t have no se usa para algo innecesario.'], ['can’t have', 'Can’t have expresa deducción negativa, no innecesario.'], ['wouldn’t have', 'No expresa que la acción fue innecesaria.']], e: 'Needn’t have + participio: lo hiciste y no era necesario.' },
        { s: 'He ___ have taken the keys; they were on the table a minute ago.', a: 'can’t', w: [['must', 'Must have expresa certeza afirmativa.'], ['should', 'Should have expresa reproche o consejo pasado.'], ['needn’t', 'Needn’t have no expresa deducción.']], e: 'Deducción negativa sobre el pasado: can’t have + participio.' },
        { s: 'You ___ have told me earlier! Now it’s too late.', a: 'should', w: [['must', 'Must have es deducción, no reproche.'], ['can’t', 'Can’t have es deducción negativa.'], ['might', 'Might have expresa posibilidad.']], e: 'Reproche o crítica del pasado: should have + participio.' },
        { s: 'The streets are wet. It ___ have rained during the night.', a: 'must', w: [['can’t', 'Las calles mojadas indican lo contrario.'], ['needn’t', 'Needn’t have no expresa deducción.'], ['shouldn’t', 'Shouldn’t have expresa reproche.']], e: 'Deducción segura sobre el pasado: must have + participio.' },
        { s: 'I’m not sure why she didn’t come. She ___ have forgotten.', a: 'might', w: [['should', 'Should have expresaría reproche.'], ['needn’t', 'No expresa posibilidad.'], ['mustn’t', 'Mustn’t no se usa para deducir.']], e: 'Posibilidad en el pasado: might / may / could have + participio.' },
        { a: 'They should have called us before leaving.', w: [['They should have call us before leaving.', 'Falta el participio: called.'], ['They should had called us before leaving.', 'Después de should va have, no had.'], ['They should of called us before leaving.', '“Should of” es un error de escritura: la forma correcta es should have.']], e: 'Should + have + participio.' }
    ]
});

/* ---------- Causativo e impersonal ---------- */
QG.bank({
    id: 'b2-impersonal-causative', level: 'B2', topic: 'b2-impersonal-causative', tag: 'Causativo y Pasiva Impersonal · B2', items: [
        { s: 'We ___ our roof repaired next week.', a: 'are having', w: [['are repairing', 'No somos nosotros quienes lo reparamos: have + objeto + participio.'], ['have', 'Falta el tiempo continuo para un plan futuro con hora ya fijada.'], ['are having to repair', 'Cambia el significado: tener que reparar.']], e: 'Causativo: have + objeto + participio (alguien lo hace por nosotros).' },
        { a: 'She had her car washed yesterday.', w: [['She had washed her car yesterday.', 'Significa que ella ya había lavado el carro; no es causativo.'], ['She had her car wash yesterday.', 'Falta el participio: washed.'], ['She has her car washed yesterday.', 'Yesterday pide pasado: had.']], e: 'Causativo en pasado: had + objeto + participio.' },
        { a: 'He is said to have left the country.', w: [['It is said to have left the country.', 'El sujeto debe ser la persona (he).'], ['He is said to has left the country.', 'Después de to va have + participio.'], ['He says to have left the country.', 'Se necesita la pasiva: is said.']], e: 'Pasiva impersonal: sujeto + is said + to have + participio.' },
        { a: 'It is believed that the painting was stolen in 1990.', w: [['It believes that the painting was stolen in 1990.', 'La pasiva impersonal usa is believed.'], ['It is believed that the painting stole in 1990.', 'Falta la pasiva: was stolen.'], ['It is believing that the painting was stolen in 1990.', 'Se usa is believed, no -ing.']], e: 'It + is believed / said / thought + that + cláusula.' },
        { s: 'I need to ___ my hair cut before the wedding.', a: 'get', w: [['do', 'Do no forma el causativo.'], ['make', 'Make no forma el causativo aquí.'], ['cutting', 'Se necesita get + objeto + participio.']], e: 'Get / have + objeto + participio.' },
        { s: 'The new bridge is expected ___ next year.', a: 'to open', w: [['opening', 'Is expected va seguido de to + infinitivo.'], ['open', 'Falta to.'], ['to opens', 'Después de to va el verbo base.']], e: 'Is expected / said / thought + to + infinitivo.' },
        { a: 'They are thought to be living abroad.', w: [['They think to be living abroad.', 'Se necesita la pasiva: are thought.'], ['They are thought being living abroad.', 'Falta to be.'], ['They are thought to living abroad.', 'Después de to va be + -ing.']], e: 'Pasiva impersonal con infinitivo continuo: to be + -ing.' }
    ]
});

/* ---------- Patrones verbales ---------- */
QG.bank({
    id: 'b2-verb-patterns', level: 'B2', topic: 'b2-verb-patterns-participles', tag: 'Patrones Verbales · B2', items: [
        { s: 'I remember ___ the door; I’m sure it’s locked.', a: 'locking', w: [['to lock', 'Remember + -ing = recordar algo que ya hiciste.'], ['lock', 'Falta -ing.'], ['locked', 'Falta la forma -ing.']], e: 'Remember + -ing: recuerdo haberlo hecho.' },
        { s: 'Remember ___ the door when you leave tonight.', a: 'to lock', w: [['locking', 'Remember + -ing se refiere al pasado.'], ['lock', 'Falta to.'], ['locked', 'Falta to + verbo.']], e: 'Remember + to + verbo: no olvides hacerlo.' },
        { s: 'We stopped ___ some water on the way.', a: 'to buy', w: [['buying', 'Stop + -ing significa dejar de hacer algo.'], ['buy', 'Falta to.'], ['bought', 'Falta to + verbo.']], e: 'Stop + to + verbo: nos detuvimos para hacer algo.' },
        { s: 'He stopped ___ when he heard the news and sat down.', a: 'working', w: [['to work', 'Stop + to + verbo expresa propósito, aquí deja de trabajar.'], ['work', 'Falta -ing.'], ['worked', 'Falta -ing.']], e: 'Stop + -ing: dejar de hacer algo.' },
        { s: 'I regret ___ you that the flight has been cancelled.', a: 'to tell', w: [['telling', 'Regret + -ing expresa arrepentirse de algo pasado.'], ['tell', 'Falta to.'], ['told', 'Falta to + verbo.']], e: 'Regret + to + verbo: lamento tener que decir (ahora).' },
        { s: 'She regrets ___ that expensive jacket; she never wears it.', a: 'buying', w: [['to buy', 'Regret + to se usa para dar malas noticias.'], ['buy', 'Falta -ing.'], ['bought', 'Falta -ing.']], e: 'Regret + -ing: arrepentirse de algo hecho.' },
        { s: 'If the printer doesn’t work, try ___ it off and on again.', a: 'turning', w: [['to turn', 'Try + to expresa esfuerzo; aquí se prueba un método.'], ['turn', 'Falta -ing.'], ['turned', 'Falta -ing.']], e: 'Try + -ing: probar un método.' },
        { s: 'I tried ___ the box, but it was too heavy.', a: 'to lift', w: [['lifting', 'Try + -ing es probar un método; aquí es esforzarse.'], ['lift', 'Falta to.'], ['lifted', 'Falta to + verbo.']], e: 'Try + to + verbo: intentar con esfuerzo.' }
    ]
});

/* ---------- Phrasal verbs de tres partículas ---------- */
QG.bank({
    id: 'b2-phrasal-three-part', level: 'B2', topic: 'b2-phrasal-three-part', tag: 'Phrasal Verbs de 3 Partículas · B2', items: [
        { s: 'I look forward ___ meeting you next week.', a: 'to', w: [['for', 'La forma fija es look forward to.'], ['at', 'La forma fija es look forward to.'], ['on', 'La forma fija es look forward to.']], e: 'Look forward to + -ing.' },
        { s: 'We have run ___ of printer ink again.', a: 'out', w: [['off', 'La forma fija es run out of.'], ['away', 'Run away significa huir.'], ['up', 'Run up significa acumular.']], e: 'Run out of = quedarse sin.' },
        { s: 'I can’t put ___ with the noise any longer.', a: 'up', w: [['on', 'Put on significa ponerse.'], ['off', 'Put off significa aplazar.'], ['out', 'Put out significa apagar.']], e: 'Put up with = tolerar.' },
        { s: 'She came ___ with a brilliant solution.', a: 'up', w: [['out', 'Come out significa salir / publicarse.'], ['over', 'Come over significa visitar.'], ['off', 'Come off significa salir bien.']], e: 'Come up with = idear.' },
        { s: 'Sorry I’m late. I need to catch ___ with my emails.', a: 'up', w: [['on', 'Catch on significa entender / ponerse de moda.'], ['out', 'Catch out significa pillar en un error.'], ['off', 'No es la forma.']], e: 'Catch up with = ponerse al día.' },
        { s: 'Don’t look ___ on people who have less money than you.', a: 'down', w: [['up', 'Look up to = admirar; look down on = despreciar.'], ['out', 'Look out = tener cuidado.'], ['after', 'Look after = cuidar.']], e: 'Look down on = menospreciar.' },
        { s: 'He got ___ with the crime because there were no witnesses.', a: 'away', w: [['off', 'Get off with se usa distinto; aquí es get away with.'], ['up', 'Get up = levantarse.'], ['out', 'Get out = salir.']], e: 'Get away with = salirse con la suya sin castigo.' },
        { s: 'How are you getting ___ with your new colleagues?', a: 'on', w: [['up', 'Get up = levantarse.'], ['out', 'Get out = salir.'], ['off', 'Get off = bajarse.']], e: 'Get on with = llevarse bien con.' }
    ]
});
