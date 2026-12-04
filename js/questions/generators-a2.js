/* ==========================================================================
   MOTOR DE PREGUNTAS · Generadores A2
   ========================================================================== */

/* ---------- Pasado simple ---------- */
const _subjPast = ['I', 'We', 'They', 'She', 'He', 'My parents', 'Our neighbours', 'The manager'];

QG.register({
    id: 'a2-pst-negative', level: 'A2', topic: 'a2-past-simple', kinds: ['ABCD'],
    build() {
        const r = QG.rnd.pick(QG.pools.acts);
        const t = QG.rnd.pick(QG.pools.pastTimes);
        const s = QG.rnd.pick(_subjPast);
        const plural = /^(We|They|My parents|Our neighbours)$/.test(s);
        return QG.mc({
            tag: 'Pasado Simple negativo · A2',
            stem: `${s} ___ ${r.o} ${t.en}.`,
            correct: `didn't ${r.v}`,
            wrongs: [
                [`didn't ${QG.morph.past(r.v)}`, 'Después de didn’t el verbo vuelve a la forma base: el pasado ya lo marca did.'],
                [`not ${QG.morph.past(r.v)}`, 'En pasado simple la negación necesita el auxiliar did + not.'],
                [`${plural ? 'weren’t' : 'wasn’t'} ${r.v}`, 'Was / were pertenecen a to be, no se usan para negar un verbo de acción.'],
                [`don't ${r.v}`, 'Don’t es presente; con un marcador de pasado se usa didn’t.']
            ],
            why: `Negativa en pasado simple: sujeto + didn’t + verbo base (“${s} didn’t ${r.v} ${r.o}”).`,
            sig: `a2-pst-neg#${r.v}`, topic: 'a2-past-simple'
        });
    }
});

QG.register({
    id: 'a2-pst-question', level: 'A2', topic: 'a2-past-simple', kinds: ['ABCD'],
    build(ctx) {
        const r = QG.rnd.pick(QG.pools.acts);
        const t = QG.rnd.pick(QG.pools.pastTimes);
        if (QG.rnd.chance(0.5)) {
            return QG.mc({
                tag: 'Pasado Simple · Preguntas · A2',
                stem: `___ ${ctx.p.n} ${r.v} ${r.o} ${t.en}?`,
                correct: 'Did',
                wrongs: [['Does', 'Does es presente; con un marcador de pasado se usa Did.'], ['Was', 'Was pertenece a to be, no se usa con un verbo de acción.'], ['Has', 'Has forma el present perfect y necesitaría el participio.']],
                why: 'Pregunta en pasado simple: Did + sujeto + verbo base.',
                sig: `a2-pst-q-aux#${r.v}`, topic: 'a2-past-simple'
            });
        }
        return QG.mc({
            tag: 'Pasado Simple · Preguntas · A2',
            stem: `Did you ___ ${r.o} ${t.en}?`,
            correct: r.v,
            wrongs: [[QG.morph.past(r.v), 'Después de Did el verbo va en forma base: el pasado ya lo marca Did.'], [QG.morph.third(r.v), 'Después de Did no se añade -s.'], [QG.morph.ing(r.v), 'Después de Did va el verbo base, no -ing.']],
            why: 'Did + sujeto + verbo base.',
            sig: `a2-pst-q-verb#${r.v}`, topic: 'a2-past-simple'
        });
    }
});

QG.register({
    id: 'a2-pst-cloze', level: 'A2', topic: 'a2-past-simple', kinds: ['CLOZE'],
    build(ctx) {
        const [a, b, c] = QG.rnd.sample(QG.pools.acts, 3);
        const t = QG.rnd.pick(QG.pools.pastTimes);
        const P = QG.morph.past;
        return QG.cloze({
            tag: 'Completar · Pasado Simple A2',
            instruction: 'Completa con el pasado simple (verbos regulares e irregulares):',
            template: QG.fill(`${QG.morph.cap(t.en)}, {N} ___ (${a.v}) ${a.o} and ___ (${b.v}) ${b.o}, but {he} ___ (not / ${c.v}) ${c.o}.`, ctx),
            blanks: [[P(a.v), 'pasado simple'], [P(b.v), 'pasado simple'], [`didn't ${c.v}|did not ${c.v}`, 'negación en pasado']],
            why: 'Regulares: + -ed (study → studied, stop → stopped). Irregulares: hay que memorizarlos (go → went, buy → bought). En negativa: didn’t + verbo base.',
            sig: `a2-pst-cloze#${a.v}-${b.v}-${c.v}`, topic: 'a2-past-simple'
        });
    }
});

QG.register({
    id: 'a2-pst-translate', level: 'A2', topic: 'a2-past-simple', kinds: ['REWRITE'],
    build(ctx) {
        const r = QG.rnd.pick(QG.pools.acts);
        const t = QG.rnd.pick(QG.pools.pastTimes);
        const n = ctx.p.n;
        const k = keyWord(r.o);
        if (QG.rnd.chance(0.6)) {
            return QG.rewrite({ tag: 'Traducción · Pasado Simple A2', es: `Traduce: “${n} ${r.es} ${t.es}.”`, en: `${n} ${QG.morph.past(r.v)} ${r.o} ${t.en}.`, keys: [QG.morph.past(r.v), k], why: 'Pasado simple afirmativo: verbo en pasado (regular -ed o irregular).', sig: `a2-pst-tr-aff#${r.v}`, topic: 'a2-past-simple' });
        }
        return QG.rewrite({ tag: 'Traducción · Pasado Simple A2', es: `Traduce: “${n} no ${r.es} ${t.es}.”`, en: `${n} didn't ${r.v} ${r.o} ${t.en}.`, keys: [`did not ${r.v}`, k], why: 'Negativa en pasado: didn’t + verbo base.', sig: `a2-pst-tr-neg#${r.v}`, topic: 'a2-past-simple' });
    }
});

/* ---------- Pasado continuo ---------- */
QG.bank({
    id: 'a2-past-continuous', level: 'A2', topic: 'a2-past-continuous', tag: 'Pasado Continuo vs Simple · A2', items: [
        { s: 'I ___ a documentary when the lights went out.', a: 'was watching', w: [['watched', 'Una acción en progreso interrumpida por otra se expresa con pasado continuo.'], ['am watching', 'Am watching es presente.'], ['have watched', 'El present perfect no encaja con un momento pasado concreto.']], e: 'Acción larga en progreso (was watching) + acción corta que la interrumpe (went out).' },
        { s: 'They ___ football when it started to rain.', a: 'were playing', w: [['was playing', 'They es plural: were.'], ['played', 'La acción estaba en progreso cuando empezó a llover: pasado continuo.'], ['were played', 'Falta -ing: were + playing.']], e: 'Pasado continuo: was / were + verbo-ing.' },
        { s: 'What ___ you doing at 8 o’clock last night?', a: 'were', w: [['was', 'Con you se usa were.'], ['did', 'Did se combina con el verbo base, no con -ing.'], ['are', 'Hablamos del pasado: were.']], e: 'Pregunta en pasado continuo: Wh- + was / were + sujeto + verbo-ing?' },
        { a: 'We weren’t sleeping when the alarm went off.', w: [['We weren’t sleep when the alarm went off.', 'Falta -ing.'], ['We didn’t sleeping when the alarm went off.', 'Did no se combina con -ing.'], ['We wasn’t sleeping when the alarm went off.', 'Con we se usa weren’t.']], e: 'Negativa: wasn’t / weren’t + verbo-ing.' },
        { s: '{N} ___ on the phone when I came into the room.', a: 'was talking', w: [['talked', 'La acción en progreso interrumpida por I came pide pasado continuo.'], ['were talking', '{N} es singular: was.'], ['is talking', 'Es una historia en pasado.']], e: 'Pasado continuo para la acción de fondo.' },
        { a: 'Were you studying when I called?', w: [['Was you studying when I called?', 'Con you se usa were.'], ['Did you studying when I called?', 'Did no se combina con -ing.'], ['Were you study when I called?', 'Falta -ing.']], e: 'Pregunta: Was / Were + sujeto + verbo-ing?' },
        { s: 'While I ___ the dishes, I broke a glass.', a: 'was washing', w: [['am washing', 'La historia está en pasado.'], ['washed', 'While + acción en progreso pide pasado continuo.'], ['were washing', 'Con I se usa was.']], e: 'While + pasado continuo para una acción en desarrollo.' },
        { s: 'It was a quiet night. The moon ___ and the dogs were sleeping.', a: 'was shining', w: [['shone yesterday', 'Para describir el ambiente de fondo se usa pasado continuo.'], ['were shining', 'Moon es singular: was.'], ['is shining', 'La escena está en pasado.']], e: 'El pasado continuo describe el escenario de una historia.' }
    ]
});

/* ---------- Comparativos y superlativos ---------- */
QG.register({
    id: 'a2-comparatives', level: 'A2', topic: 'a2-comparatives', kinds: ['ABCD'],
    build() {
        const T = [
            { adj: 'cheap', c: 'cheaper', s: 'cheapest', t: 'short', x: ['The bus', 'the taxi'], sup: 'This is the ___ hotel in town.' },
            { adj: 'big', c: 'bigger', s: 'biggest', t: 'short', x: ['Mexico City', 'Medellín'], sup: 'This is the ___ market in the country.' },
            { adj: 'easy', c: 'easier', s: 'easiest', t: 'short', x: ['This exercise', 'that exercise'], sup: 'This is the ___ exercise in the book.' },
            { adj: 'hot', c: 'hotter', s: 'hottest', t: 'short', x: ['Cartagena', 'Bogotá'], sup: 'July is the ___ month of the year here.' },
            { adj: 'happy', c: 'happier', s: 'happiest', t: 'short', x: ['My cousin', 'her brother'], sup: 'Today is the ___ day of my life.' },
            { adj: 'small', c: 'smaller', s: 'smallest', t: 'short', x: ['My room', 'your room'], sup: 'This is the ___ room in the house.' },
            { adj: 'fast', c: 'faster', s: 'fastest', t: 'short', x: ['A plane', 'a train'], sup: 'This is the ___ train in Europe.' },
            { adj: 'noisy', c: 'noisier', s: 'noisiest', t: 'short', x: ['This street', 'that street'], sup: 'This is the ___ street in the neighbourhood.' },
            { adj: 'expensive', c: 'more expensive', s: 'most expensive', t: 'long', x: ['This restaurant', 'that café'], sup: 'This is the ___ restaurant in town.' },
            { adj: 'interesting', c: 'more interesting', s: 'most interesting', t: 'long', x: ['The book', 'the film'], sup: 'This is the ___ book in the library.' },
            { adj: 'dangerous', c: 'more dangerous', s: 'most dangerous', t: 'long', x: ['Motorbikes', 'bicycles'], sup: 'This is the ___ road in the region.' },
            { adj: 'comfortable', c: 'more comfortable', s: 'most comfortable', t: 'long', x: ['This sofa', 'that chair'], sup: 'This is the ___ sofa in the shop.' },
            { adj: 'crowded', c: 'more crowded', s: 'most crowded', t: 'long', x: ['The metro', 'the bus'], sup: 'This is the ___ beach in the country.' },
            { adj: 'good', c: 'better', s: 'best', t: 'irr', x: ['This laptop', 'that laptop'], sup: 'This is the ___ pizza in town.' },
            { adj: 'bad', c: 'worse', s: 'worst', t: 'irr', x: ['The weather today', 'the weather yesterday'], sup: 'That was the ___ film of the year.' }
        ];
        const it = QG.rnd.pick(T);
        const ruleShort = 'Los adjetivos cortos (1 sílaba, o 2 terminados en -y) añaden -er / -est (y cambian y → i).';
        const ruleLong = 'Los adjetivos largos (2+ sílabas) usan more / most + adjetivo.';
        const ruleIrr = 'Good y bad tienen formas irregulares: good → better → best; bad → worse → worst.';
        const rule = it.t === 'short' ? ruleShort : (it.t === 'long' ? ruleLong : ruleIrr);
        const naiveComp = it.t === 'long' ? `${it.adj}er` : (it.t === 'irr' ? `${it.adj}er` : `more ${it.adj}`);
        const naiveSup = it.t === 'long' ? `${it.adj}est` : (it.t === 'irr' ? `${it.adj}est` : `most ${it.adj}`);
        if (QG.rnd.chance(0.55)) {
            return QG.mc({
                tag: 'Comparativos · A2',
                stem: `${it.x[0]} is ___ than ${it.x[1]}.`,
                correct: it.c,
                wrongs: [[naiveComp, `Forma incorrecta. ${rule}`], [it.adj, 'Falta la forma comparativa: con than se compara.'], [it.s, 'Es la forma superlativa; con than se usa el comparativo.'], [`more ${it.c}`, 'No se duplica el comparativo.']],
                why: `${it.adj} → ${it.c}. ${rule}`,
                sig: `a2-comp#${it.adj}`, topic: 'a2-comparatives'
            });
        }
        return QG.mc({
            tag: 'Superlativos · A2',
            stem: it.sup,
            correct: it.s,
            wrongs: [[it.c, 'Es el comparativo; con the + lugar/grupo se usa el superlativo.'], [it.adj, 'Falta la forma superlativa.'], [naiveSup, `Forma incorrecta. ${rule}`]],
            why: `${it.adj} → ${it.s}. ${rule}`,
            sig: `a2-sup#${it.adj}`, topic: 'a2-comparatives'
        });
    }
});

/* ---------- Formas de futuro ---------- */
QG.bank({
    id: 'a2-future-forms', level: 'A2', topic: 'a2-future-forms', tag: 'Will / Going to / Presente Continuo · A2', items: [
        { s: 'Look at those black clouds! It ___ rain.', a: 'is going to', w: [['will', 'Con evidencia presente (las nubes) se usa be going to.'], ['rains', 'El presente simple no expresa una predicción con evidencia.'], ['is go to', 'La forma es is going to.']], e: 'Predicción basada en evidencia: be going to.' },
        { s: 'A: The phone is ringing. B: I ___ answer it.', a: 'will', w: [['am going to', 'Una decisión espontánea, tomada en el momento, usa will.'], ['am answering', 'El presente continuo se usa para arreglos ya concertados.'], ['answer', 'El presente simple no expresa decisiones espontáneas.']], e: 'Decisión espontánea: will.' },
        { s: 'I ___ my dentist at 5 p.m. tomorrow. I made the appointment yesterday.', a: 'am seeing', w: [['will see', 'Un arreglo ya organizado se expresa con presente continuo.'], ['see', 'El presente simple se reserva para horarios oficiales.'], ['saw', 'Es pasado; hablamos de mañana.']], e: 'Arreglo ya concertado: presente continuo.' },
        { s: 'We’ve decided: we ___ move to a bigger flat next year.', a: 'are going to', w: [['will', 'Una decisión ya tomada se expresa con be going to.'], ['are go to', 'La forma correcta es are going to.'], ['go to', 'Falta el auxiliar y la forma going to.']], e: 'Plan o intención ya decidida: be going to.' },
        { s: 'Don’t worry about the bags. I ___ carry them for you.', a: 'will', w: [['am going to', 'Los ofrecimientos espontáneos usan will.'], ['carry', 'El presente simple no se usa para ofrecer ayuda.'], ['am carrying', 'El presente continuo expresa un arreglo ya hecho.']], e: 'Ofrecimientos y promesas: will.' },
        { s: 'Look! That boy ___ fall off his bike!', a: 'is going to', w: [['will', 'Hay evidencia inmediata: be going to.'], ['falls', 'No expresa una predicción inmediata.'], ['is fall', 'Falta going to.']], e: 'Algo inminente que vemos venir: be going to.' },
        { s: 'Don’t call me at seven. I ___ dinner with my parents.', a: 'am having', w: [['will have', 'Un arreglo ya organizado usa presente continuo.'], ['have', 'No expresa un plan concertado.'], ['had', 'Es pasado.']], e: 'Plan concertado con hora: presente continuo.' },
        { s: 'It’s so hot in here! I think I ___ open the window.', a: 'will', w: [['am opening', 'Es una decisión del momento, no un arreglo previo.'], ['open', 'El presente simple no expresa decisiones espontáneas.'], ['opened', 'Es pasado.']], e: 'Decisión del momento (I think I…): will.' }
    ]
});

/* ---------- Modales de obligación ---------- */
QG.bank({
    id: 'a2-modals-obligation', level: 'A2', topic: 'a2-modals-obligation', tag: 'Must / Mustn’t / Don’t have to / Should · A2', items: [
        { s: 'You ___ park here. It is forbidden.', a: 'mustn’t', w: [['don’t have to', 'Don’t have to = no es necesario; aquí está prohibido.'], ['should', 'Should es un consejo, no una prohibición.'], ['can', 'Can expresa permiso; hay una prohibición.']], e: 'Prohibición: mustn’t.' },
        { s: 'You ___ bring food. We have plenty for everyone.', a: 'don’t have to', w: [['mustn’t', 'Mustn’t = prohibido; aquí solo no es necesario.'], ['can’t', 'Can’t = no permitido.'], ['must', 'Must = obligación; aquí no hace falta.']], e: 'Ausencia de obligación: don’t have to.' },
        { s: 'You look very tired. You ___ go to bed early tonight.', a: 'should', w: [['mustn’t', 'Mustn’t = prohibido.'], ['don’t have to', 'No es lo que sugiere el consejo.'], ['can’t', 'Can’t = no permitido.']], e: 'Consejo: should.' },
        { s: 'Passengers ___ wear a seat belt. It’s the law.', a: 'must', w: [['don’t have to', 'Don’t have to = no obligatorio, pero es la ley.'], ['should', 'Should = consejo; la ley impone una obligación.'], ['might', 'Might = posibilidad.']], e: 'Obligación impuesta por una norma: must.' },
        { s: 'We ___ hurry. The film starts in two hours.', a: 'don’t have to', w: [['must', 'Must = obligación; hay tiempo de sobra.'], ['mustn’t', 'Mustn’t = prohibido.'], ['can’t', 'Can’t = imposible o no permitido.']], e: 'No hay necesidad: don’t have to.' },
        { s: 'Visitors ___ touch the paintings in the museum.', a: 'mustn’t', w: [['don’t have to', 'Don’t have to = no necesario, no prohibido.'], ['should', 'Should es solo un consejo.'], ['might', 'Might = posibilidad.']], e: 'Prohibición: mustn’t.' },
        { s: 'You ___ see a doctor if you feel dizzy.', a: 'should', w: [['mustn’t', 'Mustn’t = prohibido.'], ['don’t have to', 'No tiene sentido como consejo.'], ['can’t', 'Can’t = no permitido.']], e: 'Consejo médico: should.' },
        { a: 'Do I have to wear a tie to the interview?', w: [['Do I must wear a tie to the interview?', 'Must no usa do.'], ['Do I have wear a tie to the interview?', 'Falta to: have to.'], ['Am I have to wear a tie to the interview?', 'Have to no se combina con am.']], e: 'Pregunta de obligación: Do / Does + sujeto + have to + verbo.' }
    ]
});

/* ---------- Primer condicional (items construidos desde una tabla) ---------- */
(() => {
    const T = [
        ['it rains tomorrow', 'it will rain tomorrow', 'it rained tomorrow', 'we will stay at home', 'we would stay at home'],
        ['you study hard', 'you will study hard', 'you studied hard', 'you will pass the exam', 'you would pass the exam'],
        ['the bus is late', 'the bus will be late', 'the bus was late', 'I will take a taxi', 'I would take a taxi'],
        ['she calls me tonight', 'she will call me tonight', 'she called me tonight', 'I will tell her the news', 'I would tell her the news'],
        ['we miss the last train', 'we will miss the last train', 'we missed the last train', 'we will walk home', 'we would walk home'],
        ['he doesn’t hurry', 'he won’t hurry', 'he didn’t hurry', 'he will be late', 'he would be late'],
        ['you heat the milk', 'you will heat the milk', 'you heated the milk', 'it will taste better', 'it would taste better'],
        ['they win the match', 'they will win the match', 'they won the match', 'the whole city will celebrate', 'the whole city would celebrate']
    ];
    QG.bank({
        id: 'a2-first-conditional', level: 'A2', topic: 'a2-first-conditional', tag: 'Primer Condicional · A2',
        items: T.map(([c, cWill, cPast, r, rWould]) => ({
            a: `If ${c}, ${r}.`,
            w: [
                [`If ${cWill}, ${r}.`, 'Después de if no se usa will: la condición va en presente simple.'],
                [`If ${cPast}, ${r}.`, 'La condición real de futuro va en presente simple, no en pasado.'],
                [`If ${c}, ${rWould}.`, 'Would pertenece al segundo condicional (situaciones hipotéticas); aquí se usa will.']
            ],
            e: 'Primer condicional: If + presente simple, will + verbo base.'
        }))
    });
})();

/* ---------- Present Perfect (participios) ---------- */
QG.register({
    id: 'a2-pp-participle', level: 'A2', topic: 'a2-present-perfect', kinds: ['ABCD'],
    build(ctx) {
        const r = QG.rnd.pick(QG.pools.acts);
        const pp = QG.morph.pp(r.v);
        const past = QG.morph.past(r.v);
        const useEver = QG.rnd.chance(0.5);
        const stem = useEver ? `Have you ever ___ ${r.o}?` : `{N} has already ___ ${r.o}.`;
        return QG.mc({
            tag: 'Present Perfect · Participios · A2',
            stem: QG.fill(stem, ctx),
            correct: pp,
            wrongs: [
                [past, 'Es el pasado simple; después de have / has se necesita el participio pasado.'],
                [r.v, 'Después de have / has se usa el participio, no el verbo base.'],
                [QG.morph.ing(r.v), 'Con -ing se forma el presente perfecto continuo (has been + -ing), no el simple.'],
                [`to ${r.v}`, 'Después de have / has no se usa to + verbo.']
            ],
            why: `Present perfect: have / has + participio (${r.v} → ${past} → ${pp}).`,
            sig: `a2-pp#${r.v}`, topic: 'a2-present-perfect'
        });
    }
});

QG.register({
    id: 'a2-pp-cloze', level: 'A2', topic: 'a2-present-perfect', kinds: ['CLOZE'],
    build(ctx) {
        const [a, b] = QG.rnd.sample(QG.pools.acts, 2);
        return QG.cloze({
            tag: 'Completar · Present Perfect A2',
            instruction: 'Completa con el present perfect (already / yet):',
            template: QG.fill(`{N} ___ (${a.v}) ${a.o} already, but {he} ___ (not / ${b.v}) ${b.o} yet.`, ctx),
            blanks: [[`has ${QG.morph.pp(a.v)}`, 'have / has + participio'], [`hasn't ${QG.morph.pp(b.v)}|has not ${QG.morph.pp(b.v)}`, 'negativa + participio']],
            why: 'Already (afirmativa) y yet (negativa / preguntas) se usan con have / has + participio.',
            sig: `a2-pp-cloze#${a.v}-${b.v}`, topic: 'a2-present-perfect'
        });
    }
});
