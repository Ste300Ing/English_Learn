/* ==========================================================================
   MOTOR DE PREGUNTAS · Generadores A1
   Tipos: QG.bank (esqueletos curados) y QG.register (generadores con morfología)
   ========================================================================== */
const _STOP = new Set(['a', 'an', 'the', 'to', 'at', 'for', 'by', 'in', 'on', 'with', 'after', 'before', 'every', 'some', 'new', 'old', 'big', 'long', 'heavy', 'cheap']);
/** Palabra clave de un complemento ("a new phone" → phone) para evaluar traducciones. */
const keyWord = (o) => (String(o).toLowerCase().replace(/[’']/g, '').split(/\s+/).find((w) => !_STOP.has(w)) || '');

/* ---------- Verbo To Be ---------- */
QG.bank({
    id: 'a1-tobe', level: 'A1', topic: 'a1-tobe', tag: 'Verbo To Be · A1', items: [
        { s: '{N} ___ 27 years old.', a: 'is', w: [['has', 'La edad se expresa con to be, no con have (en español sí “tiene”).'], ['are', '{N} es singular: se usa is, no are.'], ['does', 'Does es un auxiliar de preguntas y negaciones, no sirve para decir la edad.']], e: 'La edad se expresa con to be: “{N} is 27 years old”.' },
        { s: 'My parents ___ in {city} this week.', a: 'are', w: [['is', '“My parents” es plural: lleva are.'], ['am', 'Am solo se usa con I.'], ['has', 'La ubicación se expresa con to be, no con have.']], e: 'Con sujetos plurales usamos are: “My parents are in {city}”.' },
        { a: '{N} is {a_job}.', w: [['{N} is {job}.', 'Las profesiones en singular llevan artículo a / an.'], ['{N} has {a_job}.', 'La profesión se dice con to be, no con have.'], ['{N} are {a_job}.', '{N} es singular: is, no are.']], e: 'Profesión = to be + a / an + profesión.' },
        { a: 'I am cold. Can you close the window?', w: [['I have cold. Can you close the window?', '“Tengo frío” se dice I am cold; “have cold” no se usa con ese sentido.'], ['I am have cold. Can you close the window?', 'No se juntan dos verbos: solo to be + adjetivo.'], ['I is cold. Can you close the window?', 'Con I se usa am, no is.']], e: 'Las sensaciones (cold, hungry, thirsty, sleepy) usan to be + adjetivo.' },
        { s: '___ your sister a nurse?', a: 'Is', w: [['Does', 'Con to be no se usa el auxiliar does.'], ['Are', '“Your sister” es singular: is.'], ['Do', 'Con to be no se usa el auxiliar do.']], e: 'La pregunta con to be invierte el orden: Is + sujeto + complemento.' },
        { s: '{N} ___ at home right now; {he} is at work.', a: "isn't", w: [["doesn't", 'Con to be la negación es isn’t / aren’t, no doesn’t.'], ["aren't", '{N} es singular: isn’t.'], ["don't", 'Con to be no se usa don’t.']], e: 'Negativa con to be: sujeto + am not / isn’t / aren’t.' },
        { s: 'Where ___ you from?', a: 'are', w: [['is', 'Con you se usa are.'], ['do', 'Con to be no se usa do (error típico: “Where do you from?”).'], ['have', 'El origen se expresa con to be, no con have.']], e: 'Origen: Where + are / is + sujeto + from?' },
        { s: 'How old ___ your brothers?', a: 'are', w: [['is', '“Your brothers” es plural: are.'], ['do', 'Para preguntar la edad se usa to be, no do.'], ['have', 'La edad no se expresa con have.']], e: 'Edad en plural: How old are + sujeto plural?' },
        { a: 'They aren’t at school today.', w: [['They isn’t at school today.', 'Con they se usa aren’t.'], ['They not are at school today.', 'En la negativa, not va después de to be.'], ['They don’t at school today.', 'Con to be no se usa don’t.']], e: 'Negativa con to be en plural: aren’t / are not.' },
        { s: '___ they at the airport now? — Yes, they are.', a: 'Are', w: [['Is', '“They” es plural: are.'], ['Do', 'Con to be no se usa do.'], ['Does', 'Con to be no se usa does.']], e: 'Pregunta con to be: Are + they + ...?' }
    ]
});

/* ---------- Pronombres, posesivos y genitivo sajón ---------- */
QG.bank({
    id: 'a1-pronouns', level: 'A1', topic: 'a1-pronouns', tag: 'Pronombres y Posesivos · A1', items: [
        { s: '{N} is my friend. ___ lives in {city}.', a: '{He}', w: [['{His}', 'His / Her es un posesivo: antes de un sustantivo, no como sujeto del verbo.'], ['It', 'It se usa para cosas o animales, no para personas.'], ['They', 'They es plural; lives lleva sujeto singular.']], e: 'El sujeto del verbo es un pronombre sujeto: {He} lives.' },
        { s: 'This is {N}. ___ brother is a doctor.', a: '{His}', w: [['{He}', 'He / She es un pronombre sujeto; antes de un sustantivo necesitas un posesivo.'], ['Its', 'Its se usa para cosas o animales.'], ['Their', 'Their es de varias personas.']], e: 'Antes de un sustantivo va un adjetivo posesivo: {his} brother.' },
        { s: 'My parents live in {city}. ___ house is big.', a: 'Their', w: [['Them', 'Them es un pronombre objeto.'], ['They', 'They es pronombre sujeto; antes de house necesitas un posesivo.'], ['There', 'There (allí) suena igual, pero es un adverbio de lugar.']], e: 'Posesivo de “ellos”: their + sustantivo.' },
        { s: 'My sister and I are students. ___ are in the same class.', a: 'We', w: [['Us', 'Us es pronombre objeto, no puede ser sujeto.'], ['Our', 'Our es posesivo y necesita un sustantivo detrás.'], ['They', 'They no incluye al hablante.']], e: 'Yo + otra persona = We.' },
        { s: 'Can you help ___, please? I don’t understand.', a: 'me', w: [['I', 'I es pronombre sujeto; después del verbo va un pronombre objeto.'], ['my', 'My es posesivo y necesita un sustantivo detrás.'], ['mine', 'Mine reemplaza a un sustantivo, no es el objeto de help.']], e: 'Tras el verbo usamos pronombres objeto: me, you, him, her, it, us, them.' },
        { s: 'Look at the dog! ___ tail is very long.', a: 'Its', w: [['It’s', 'It’s significa it is / it has, no es un posesivo.'], ['It', 'It es pronombre, no posesivo.'], ['Their', 'Hay un solo perro: its.']], e: 'Posesivo de cosas y animales: its (sin apóstrofo).' },
        { a: 'This is Tom’s car.', w: [['This is Tom car.', 'El genitivo sajón necesita ’s después del poseedor.'], ['This is Toms’ car.', 'Para un poseedor singular se escribe ’s (Tom’s), no s’.'], ['This is Tom is car.', 'La posesión no se forma con is.']], e: 'Genitivo sajón: poseedor + ’s + cosa poseída.' },
        { s: 'Maria is Colombian. ___ husband is Peruvian.', a: 'Her', w: [['She', 'She es sujeto; antes de un sustantivo necesitas un posesivo.'], ['Hers', 'Hers sustituye a un sustantivo, no lo acompaña.'], ['His', 'Maria es mujer: her.']], e: 'Posesivo de una mujer: her + sustantivo.' }
    ]
});

/* ---------- Presente continuo ---------- */
QG.bank({
    id: 'a1-present-continuous', level: 'A1', topic: 'a1-present-continuous', tag: 'Presente Continuo · A1', items: [
        { s: 'Look! The children ___ in the park.', a: 'are playing', w: [['play', 'Con “Look!” (acción ahora) se usa presente continuo.'], ['is playing', '“The children” es plural: are.'], ['are play', 'Falta -ing en el verbo.']], e: 'Presente continuo: am / is / are + verbo con -ing.' },
        { s: '{N} ___ a shower right now, so {he} can’t answer.', a: 'is taking', w: [['takes', 'Right now pide presente continuo, no simple.'], ['is take', 'Falta -ing.'], ['taking', 'Falta el auxiliar is.']], e: 'Acción en este momento: is + taking.' },
        { s: 'I ___ to the radio at the moment.', a: 'am listening', w: [['listen', 'At the moment pide presente continuo.'], ['is listening', 'Con I se usa am.'], ['am listen', 'Falta -ing.']], e: 'Con I: am + verbo-ing.' },
        { a: 'They are not working today.', w: [['They not are working today.', 'La negación va después de are: are not.'], ['They don’t working today.', 'En presente continuo la negación es are not + -ing, no don’t.'], ['They are not work today.', 'Falta -ing.']], e: 'Negativa: am / is / are + not + verbo-ing.' },
        { s: '___ you watching TV right now?', a: 'Are', w: [['Do', 'Con -ing se necesita el auxiliar to be, no do.'], ['Is', 'Con you se usa are.'], ['Does', 'Con -ing se necesita el auxiliar to be, no does.']], e: 'Pregunta: Are / Is / Am + sujeto + verbo-ing?' },
        { s: '{N} usually walks to work, but right now {he} ___ the bus.', a: 'is taking', w: [['takes', 'Right now indica algo temporal: presente continuo.'], ['take', 'Con {he} el verbo llevaría -s y, además, falta el tiempo continuo.'], ['taking', 'Falta el auxiliar is.']], e: 'Hábito = presente simple; acción temporal = presente continuo.' },
        { s: 'Why ___ you running? Is something wrong?', a: 'are', w: [['do', 'Con running necesitas el auxiliar to be.'], ['is', 'Con you se usa are.'], ['does', 'Con running necesitas el auxiliar to be.']], e: 'Wh- + am / is / are + sujeto + verbo-ing?' },
        { a: 'She is writing an email at the moment.', w: [['She writing an email at the moment.', 'Falta el auxiliar is.'], ['She is writeing an email at the moment.', 'Los verbos terminados en -e pierden la e: writing.'], ['She writes an email at the moment.', 'At the moment pide presente continuo.']], e: 'Verbos en -e pierden la e: write → writing.' }
    ]
});

/* ---------- Modales (can) y gustos ---------- */
QG.bank({
    id: 'a1-modals-likes', level: 'A1', topic: 'a1-modals-likes', tag: 'Can y Gustos (like + -ing) · A1', items: [
        { s: '{N} ___ speak three languages.', a: 'can', w: [['cans', 'Los modales no llevan -s en 3ª persona.'], ['is can', 'Can es un modal: no se combina con to be.'], ['does can', 'Can no necesita do / does.']], e: 'Can es igual para todas las personas: {N} can speak.' },
        { a: 'I can’t swim very well.', w: [['I don’t can swim very well.', 'Can no usa do / does; su negación es can’t.'], ['I can’t to swim very well.', 'Después de can el verbo va sin to.'], ['I no can swim very well.', 'En inglés no se niega con “no”, sino con can’t.']], e: 'Negativa: can’t / cannot + verbo base.' },
        { s: 'Can you ___ me with this exercise?', a: 'help', w: [['to help', 'Después de can el verbo va sin to.'], ['helps', 'Después de can no se añade -s.'], ['helping', 'Después de can va el verbo base, no -ing.']], e: 'Can + verbo base.' },
        { s: '{N} likes ___ to music in the evening.', a: 'listening', w: [['listen', 'Después de like va un verbo en -ing (o to + verbo).'], ['listens', 'Después de likes no se conjuga el segundo verbo.'], ['to listening', 'No se mezcla to con -ing.']], e: 'Gustos: like / love / hate + verbo-ing.' },
        { s: 'I love ___ in the sea on summer holidays.', a: 'swimming', w: [['swim', 'Después de love se usa -ing (o to + verbo).'], ['swims', 'No se conjuga el segundo verbo.'], ['to swimming', 'No se mezcla to con -ing.']], e: 'love + verbo-ing (con doble m: swimming).' },
        { a: '{N} doesn’t like getting up early.', w: [['{N} don’t like getting up early.', 'Con {he} el auxiliar es doesn’t.'], ['{N} doesn’t likes getting up early.', 'Tras doesn’t el verbo va en forma base: like.'], ['{N} isn’t like getting up early.', 'Isn’t no se usa para negar un verbo normal.']], e: 'Negativa de gustos: doesn’t / don’t + like + verbo-ing.' },
        { s: '___ I open the window? It’s hot in here.', a: 'Can', w: [['Do', 'Para pedir permiso se usa Can I...?'], ['Am', 'Am no sirve para pedir permiso.'], ['Does', 'Does no se usa con I.']], e: 'Permiso: Can I + verbo base?' },
        { s: 'Students ___ use their phones during the exam. It is not allowed.', a: 'can’t', w: [['can', 'Can expresa permiso, pero el enunciado dice que no está permitido.'], ['must', 'Must expresaría obligación; aquí hablamos de algo prohibido.'], ['cans', 'Los modales no llevan -s.']], e: 'Prohibición o falta de permiso: can’t.' }
    ]
});

/* ---------- There is / there are y cuantificadores ---------- */
QG.bank({
    id: 'a1-there-quantifiers', level: 'A1', topic: 'a1-there-quantifiers', tag: 'There is/are y Cuantificadores · A1', items: [
        { a: 'There are two supermarkets near my house.', w: [['There is two supermarkets near my house.', 'Con plural se usa there are.'], ['They are two supermarkets near my house.', 'Para decir que algo existe se usa there is / there are.'], ['Has two supermarkets near my house.', 'Para existencia no se usa has: there is / are.']], e: 'There + is (singular) / are (plural) para decir que algo existe.' },
        { s: 'There ___ some milk in the fridge.', a: 'is', w: [['are', 'Milk es incontable: lleva is.'], ['have', 'Para existencia se usa there is / are, no have.'], ['does', 'Does no se usa con there is / are.']], e: 'Con sustantivos incontables usamos there is.' },
        { s: 'Is there ___ bank near here?', a: 'a', w: [['some', 'En preguntas con un contable singular se usa a.'], ['an', 'Bank empieza con sonido consonántico: a.'], ['many', 'Many no se usa con singular.']], e: 'Singular contable: a / an.' },
        { s: 'There aren’t ___ chairs in the classroom.', a: 'any', w: [['some', 'En negativas se usa any, no some.'], ['a', 'Chairs es plural: no admite a.'], ['much', 'Much se usa con incontables.']], e: 'En negativas y preguntas: any.' },
        { s: 'How ___ students are there in your class?', a: 'many', w: [['much', 'Students es contable: how many.'], ['any', 'Any no se usa en How ...?'], ['some', 'Some no se usa en How ...?']], e: 'Contables: how many; incontables: how much.' },
        { s: 'There isn’t ___ water in the bottle.', a: 'any', w: [['a', 'Water es incontable: no lleva a.'], ['many', 'Many es para contables.'], ['an', 'Water es incontable: no lleva an.']], e: 'Negativa con incontable: any.' },
        { s: '___ there a park near your apartment? — Yes, there is.', a: 'Is', w: [['Are', 'Park es singular: is.'], ['Does', 'No se usa does con there.'], ['Do', 'No se usa do con there.']], e: 'Pregunta: Is / Are + there + ...?' },
        { a: 'There are some books on the desk.', w: [['There is some books on the desk.', 'Books es plural: there are.'], ['Are there some books on the desk.', 'Sin signo de pregunta, el orden afirmativo es There are.'], ['It has some books on the desk.', 'Para existencia se usa there are, no it has.']], e: 'There are + some + plural en afirmativas.' }
    ]
});

/* ---------- Preguntas con Wh- ---------- */
QG.bank({
    id: 'a1-wh-questions', level: 'A1', topic: 'a1-wh-questions', tag: 'Preguntas con Wh- · A1', items: [
        { s: '___ do you live? — I live in {city}.', a: 'Where', w: [['Who', 'Who pregunta por personas.'], ['When', 'When pregunta por el momento.'], ['Why', 'Why pregunta por el motivo.']], e: 'Where = lugar.' },
        { s: '___ does the film start? — At 8:15.', a: 'What time', w: [['How many', 'How many pregunta por cantidades.'], ['Where', 'Where pregunta por lugares.'], ['Who', 'Who pregunta por personas.']], e: 'What time = hora.' },
        { s: '___ is your teacher? — Mr Brown.', a: 'Who', w: [['Where', 'Where pregunta por lugares.'], ['How', 'How pregunta por el modo o el estado.'], ['Why', 'Why pregunta por el motivo.']], e: 'Who = persona.' },
        { s: '___ do you go to work? — By bus.', a: 'How', w: [['Why', 'Why pregunta por el motivo.'], ['Who', 'Who pregunta por personas.'], ['How much', 'How much pregunta por precio o cantidad.']], e: 'How = medio o manera.' },
        { s: '___ do you study English? — Because I want a better job.', a: 'Why', w: [['Where', 'Where pregunta por lugares.'], ['When', 'When pregunta por el momento.'], ['How old', 'How old pregunta por la edad.']], e: 'Why = motivo (se responde con because).' },
        { s: '___ is your brother? — He is twenty-two.', a: 'How old', w: [['How many', 'How many pregunta por cantidades.'], ['What time', 'What time pregunta por la hora.'], ['Where', 'Where pregunta por lugares.']], e: 'How old = edad.' },
        { s: '___ coffees do you drink every day? — Three.', a: 'How many', w: [['How much', 'Coffees es contable en plural: how many.'], ['How old', 'How old pregunta por la edad.'], ['What', 'What no acompaña a un sustantivo para cantidad.']], e: 'Contables: how many.' },
        { s: '___ is this jacket? — It is forty dollars.', a: 'How much', w: [['How many', 'How many es para contables en plural.'], ['How old', 'How old pregunta por la edad.'], ['What time', 'What time pregunta por la hora.']], e: 'How much = precio.' },
        { s: '___ is your birthday? — On the fourth of June.', a: 'When', w: [['Where', 'Where pregunta por lugares.'], ['Who', 'Who pregunta por personas.'], ['How many', 'How many pregunta por cantidades.']], e: 'When = momento.' },
        { a: 'Where does {N} work?', w: [['Where {N} works?', 'En preguntas con Wh- y presente simple se necesita does.'], ['Where does {N} works?', 'Tras does el verbo va en forma base (work).'], ['Where is {N} work?', 'Is no se combina con un verbo base.']], e: 'Wh- + do / does + sujeto + verbo base.' }
    ]
});

/* ---------- Presente simple (generadores con morfología) ---------- */
QG.register({
    id: 'a1-ps-negative', level: 'A1', topic: 'a1-present-simple', kinds: ['ABCD'],
    build() {
        const r = QG.rnd.pick(QG.pools.routines);
        const s = QG.rnd.pick(QG.pools.subjects);
        const aux = s.third ? "doesn't" : "don't";
        const other = s.third ? "don't" : "doesn't";
        const be = s.t === 'I' ? 'am not' : (s.third ? "isn't" : "aren't");
        return QG.mc({
            tag: 'Presente Simple negativo · A1',
            stem: `${s.t} ___ ${r.o}.`,
            correct: `${aux} ${r.v}`,
            wrongs: [
                [`${aux} ${QG.morph.third(r.v)}`, 'Después de don’t / doesn’t el verbo vuelve a su forma base: no se añade -s.'],
                [`${other} ${r.v}`, s.third ? 'Con he / she / it (3ª persona singular) el auxiliar es doesn’t.' : 'Con I / you / we / they el auxiliar es don’t, no doesn’t.'],
                [`not ${r.v}`, 'En presente simple la negación necesita el auxiliar do / does + not.'],
                [`${be} ${r.v}`, 'Isn’t / aren’t / am not pertenecen a to be, no se usan delante de un verbo normal.'],
                [`${aux} to ${r.v}`, 'Después de don’t / doesn’t no se usa to.']
            ],
            why: `Negativa en presente simple: sujeto + ${aux} + verbo base (“${s.t} ${aux} ${r.v}”).`,
            sig: `a1-ps-neg#${r.v}`, topic: 'a1-present-simple'
        });
    }
});

QG.register({
    id: 'a1-ps-question', level: 'A1', topic: 'a1-present-simple', kinds: ['ABCD'],
    build(ctx) {
        const r = QG.rnd.pick(QG.pools.routines);
        const third = QG.rnd.chance(0.6);
        const subj = third ? ctx.p.n : QG.rnd.pick(['you', 'your parents', 'they', 'we']);
        const aux = third ? 'Does' : 'Do';
        if (QG.rnd.chance(0.5)) {
            return QG.mc({
                tag: 'Presente Simple · Preguntas · A1',
                stem: `___ ${subj} ${r.v} ${r.o}?`,
                correct: aux,
                wrongs: [
                    [third ? 'Do' : 'Does', third ? `Con ${subj} (3ª persona singular) el auxiliar es Does.` : `Con “${subj}” el auxiliar es Do.`],
                    [third ? 'Is' : 'Are', 'Is / Are pertenecen a to be, no se usan con un verbo de acción en presente simple.'],
                    ['Did', 'Did es el auxiliar del pasado; aquí hablamos de una rutina en presente.'],
                    ['Have', 'Have no forma preguntas de presente simple.']
                ],
                why: `Pregunta en presente simple: ${aux} + sujeto + verbo base.`,
                sig: `a1-ps-q-aux#${r.v}`, topic: 'a1-present-simple'
            });
        }
        return QG.mc({
            tag: 'Presente Simple · Preguntas · A1',
            stem: `${aux} ${subj} ___ ${r.o}?`,
            correct: r.v,
            wrongs: [
                [QG.morph.third(r.v), `Después de ${aux} el verbo va en forma base, sin -s.`],
                [`to ${r.v}`, `Después de ${aux} no se usa to.`],
                [QG.morph.ing(r.v), `Después de ${aux} el verbo va en forma base, no en -ing.`],
                [QG.morph.past(r.v), `Después de ${aux} el verbo va en forma base, no en pasado.`]
            ],
            why: `${aux} + sujeto + verbo base: “${aux} ${subj} ${r.v} ${r.o}?”`,
            sig: `a1-ps-q-verb#${r.v}`, topic: 'a1-present-simple'
        });
    }
});

QG.register({
    id: 'a1-ps-cloze', level: 'A1', topic: 'a1-present-simple', kinds: ['CLOZE'],
    build(ctx) {
        const [a, b, c] = QG.rnd.sample(QG.pools.routines, 3);
        const t3 = QG.morph.third;
        return QG.cloze({
            tag: 'Completar · Presente Simple A1',
            instruction: 'Completa con la forma correcta del presente simple:',
            template: QG.fill(`{N} ___ (${a.v}) ${a.o}, ___ (${b.v}) ${b.o}, but {he} ___ (not / ${c.v}) ${c.o}.`, ctx),
            blanks: [[t3(a.v), 'verbo en 3ª persona'], [t3(b.v), 'verbo en 3ª persona'], [`doesn't ${c.v}|does not ${c.v}`, 'negación en 3ª persona']],
            why: 'En afirmativa la 3ª persona añade -s / -es (go → goes, try → tries, watch → watches); en negativa usamos doesn’t + verbo base.',
            sig: `a1-ps-cloze#${a.v}-${b.v}-${c.v}`, topic: 'a1-present-simple'
        });
    }
});

QG.register({
    id: 'a1-ps-translate', level: 'A1', topic: 'a1-present-simple', kinds: ['REWRITE'],
    build(ctx) {
        const r = QG.rnd.pick(QG.pools.routines);
        const n = ctx.p.n;
        const k = keyWord(r.o);
        const kind = QG.rnd.pick(['aff', 'neg', 'q']);
        if (kind === 'aff') {
            return QG.rewrite({ tag: 'Traducción · Presente Simple A1', es: `Traduce: “${n} ${r.es}.”`, en: `${n} ${QG.morph.third(r.v)} ${r.o}.`, keys: [QG.morph.third(r.v), k], why: 'Afirmativa en 3ª persona: verbo + -s / -es.', sig: `a1-ps-tr-aff#${r.v}`, topic: 'a1-present-simple' });
        }
        if (kind === 'neg') {
            return QG.rewrite({ tag: 'Traducción · Presente Simple A1', es: `Traduce: “${n} no ${r.es}.”`, en: `${n} doesn't ${r.v} ${r.o}.`, keys: [`does not ${r.v}`, k], accepted: [`${n} doesn't ${r.v} ${r.o}.`], why: 'Negativa en 3ª persona: doesn’t + verbo base.', sig: `a1-ps-tr-neg#${r.v}`, topic: 'a1-present-simple' });
        }
        return QG.rewrite({ tag: 'Traducción · Presente Simple A1', es: `Traduce: “¿${n} ${r.es}?”`, en: `Does ${n} ${r.v} ${r.o}?`, keys: [`does ${n.toLowerCase()} ${r.v}`, k], why: 'Pregunta en 3ª persona: Does + sujeto + verbo base.', sig: `a1-ps-tr-q#${r.v}`, topic: 'a1-present-simple' });
    }
});

/* ---------- Presente continuo: ortografía de -ing ---------- */
QG.register({
    id: 'a1-pc-spelling', level: 'A1', topic: 'a1-present-continuous', kinds: ['ABCD'],
    build() {
        const list = [
            { v: 'run', o: 'in the park' }, { v: 'make', o: 'a chocolate cake' }, { v: 'sit', o: 'on the sofa' }, { v: 'write', o: 'a letter' },
            { v: 'swim', o: 'in the lake' }, { v: 'stop', o: 'the car' }, { v: 'dance', o: 'in the kitchen' }, { v: 'study', o: 'for an exam' },
            { v: 'cut', o: 'the bread' }, { v: 'take', o: 'photos' }, { v: 'get', o: 'on the bus' }, { v: 'play', o: 'with the dog' }
        ];
        const it = QG.rnd.pick(list);
        const good = QG.morph.ing(it.v);
        const why = /e$/.test(it.v) && !/ee$/.test(it.v) ? 'Los verbos terminados en -e pierden la e antes de -ing.'
            : QG.morph.ing(it.v) !== it.v + 'ing' ? 'Los verbos cortos terminados en consonante-vocal-consonante duplican la última letra antes de -ing.'
                : 'Se añade -ing directamente al verbo base.';
        return QG.mc({
            tag: 'Presente Continuo · Ortografía -ing · A1',
            stem: `Look! {N} is ___ ${it.o}.`.replace('{N}', 'Camila'),
            correct: good,
            wrongs: [[it.v, 'Falta -ing: después de is va un verbo con -ing.'], [QG.morph.third(it.v), 'Después de is no se usa la forma de 3ª persona del presente simple.'], [it.v + 'ing', 'Ortografía incorrecta: ' + why], [it.v + 'ed', 'La terminación -ed es de pasado, no de presente continuo.'], [`to ${it.v}`, 'Después de is no se usa to + verbo.']],
            why: `${it.v} → ${good}. ${why}`,
            sig: `a1-pc-ing#${it.v}`, topic: 'a1-present-continuous'
        });
    }
});

/* ---------- Artículos a / an por SONIDO ---------- */
QG.register({
    id: 'a1-articles-sound', level: 'A1', topic: 'a1-articles', kinds: ['ABCD'],
    build() {
        const phrases = [
            'apple on the table', 'umbrella behind the door', 'orange in the bag', 'egg in the fridge', 'island near the coast', 'engineer in the office',
            'elephant in the photo', 'idea in this email', 'address on the envelope', 'honest man at the door', 'hour left before the exam',
            'university near my house', 'uniform in the closet', 'European tourist at the café', 'useful tip in this book', 'unit with six lessons',
            'hotel next to the station', 'horse in the field', 'ugly lamp in the hall', 'one-euro coin on the floor'
        ];
        const ph = QG.rnd.pick(phrases);
        const first = ph.split(' ')[0];
        const art = QG.morph.art(first);
        const other = art === 'an' ? 'a' : 'an';
        const vowelSound = art === 'an';
        const tricky = /^(hour|honest|university|uniform|european|useful|unit|one)/i.test(first);
        return QG.mc({
            tag: 'Artículos a / an · A1',
            stem: `Look! There is ___ ${ph}.`,
            correct: art,
            wrongs: [
                [other, `Se elige por el SONIDO inicial, no por la letra: “${first}” empieza con sonido ${vowelSound ? 'vocálico → an' : 'consonántico → a'}.`],
                ['the', 'Con there is se presenta algo nuevo: se usa a / an, no the.'],
                ['—', 'Un sustantivo singular contable necesita artículo (a / an).']
            ],
            why: `“${first}” empieza con sonido ${vowelSound ? 'vocálico' : 'consonántico'}${tricky ? ' (¡atento: el sonido, no la letra, decide!)' : ''}, por eso usamos ${art}.`,
            sig: `a1-art#${first}`, topic: 'a1-articles'
        });
    }
});

/* ---------- Preposiciones de tiempo in / on / at ---------- */
QG.register({
    id: 'a1-prep-time', level: 'A1', topic: 'a1-prepositions', kinds: ['ABCD'],
    build() {
        const items = [
            ['Monday', 'on'], ['the 5th of May', 'on'], ['my birthday', 'on'], ['Friday evening', 'on'], ['Christmas Day', 'on'],
            ['7:30', 'at'], ['noon', 'at'], ['night', 'at'], ['midnight', 'at'], ['half past two', 'at'],
            ['July', 'in'], ['2025', 'in'], ['the morning', 'in'], ['the evening', 'in'], ['the summer', 'in'], ['winter', 'in'], ['the afternoon', 'in']
        ];
        const [x, p] = QG.rnd.pick(items);
        const rule = { on: 'días y fechas', at: 'horas exactas y momentos puntuales (noon, night, midnight)', in: 'meses, años, estaciones y partes del día' };
        const wrongs = ['in', 'on', 'at'].filter((q) => q !== p).map((q) => [q, `${q.toUpperCase()} se usa con ${rule[q]}; “${x}” pertenece a ${rule[p]}.`]);
        wrongs.push(['by', 'By significa “a más tardar”; no sirve para ubicar un momento.']);
        return QG.mc({
            tag: 'Preposiciones de tiempo · A1',
            stem: `The class starts ___ ${x}.`,
            correct: p, wrongs,
            why: `Con ${rule[p]} usamos ${p}: “${p} ${x}”.`,
            sig: `a1-prep#${x}`, topic: 'a1-prepositions'
        });
    }
});

/* ---------- Traducción To Be (edad / profesión) ---------- */
QG.register({
    id: 'a1-tobe-translate', level: 'A1', topic: 'a1-tobe', kinds: ['REWRITE'],
    build(ctx) {
        const age = 19 + QG.rnd.int(40);
        const f = ctx.p.g === 'f';
        const job = ctx.job;
        const n = ctx.p.n;
        if (QG.rnd.chance(0.5)) {
            return QG.rewrite({ tag: 'Traducción · To Be A1', es: `Traduce: “${n} tiene ${age} años y es ${f ? job.f : job.m}.”`, en: `${n} is ${age} years old and ${f ? 'she' : 'he'} is ${QG.morph.art(job.en)} ${job.en}.`, keys: [`is ${age}`, 'years old', job.en], accepted: [`${n} is ${age} years old and ${f ? 'she' : 'he'} is ${QG.morph.art(job.en)} ${job.en}.`], why: 'Edad con to be (is … years old) y profesión con artículo (a / an).', sig: `a1-tobe-tr#age-job:${job.en}`, topic: 'a1-tobe' });
        }
        return QG.rewrite({ tag: 'Traducción · To Be A1', es: `Traduce: “${n} no está en ${ctx.city}; ${f ? 'ella' : 'él'} está en ${ctx.city2}.”`, en: `${n} isn't in ${ctx.city}; ${f ? 'she' : 'he'} is in ${ctx.city2}.`, keys: [`is not in ${ctx.city.toLowerCase()}`, `is in ${ctx.city2.toLowerCase()}`], why: 'Ubicación con to be: is not (isn’t) / is + in + lugar.', sig: `a1-tobe-tr#loc`, topic: 'a1-tobe' });
    }
});
