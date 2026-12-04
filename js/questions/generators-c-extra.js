/* ==========================================================================
   MOTOR DE PREGUNTAS · Generadores con léxico variable para C1 y C2
   Cada combinación (marco gramatical × verbo / adjetivo) es un esqueleto distinto.
   ========================================================================== */
const _CSUBJ = [
    { t: 'the chairman', pl: false }, { t: 'our engineers', pl: true }, { t: 'the director', pl: false }, { t: 'the auditors', pl: true },
    { t: 'the minister', pl: false }, { t: 'the researchers', pl: true }, { t: 'the professor', pl: false }, { t: 'local officials', pl: true }
];
const _CBIZ = [
    { v: 'submit', o: 'the report' }, { v: 'sign', o: 'the contract' }, { v: 'approve', o: 'the budget' }, { v: 'inform', o: 'the clients' },
    { v: 'postpone', o: 'the launch' }, { v: 'accept', o: 'the offer' }, { v: 'announce', o: 'the results' }, { v: 'reject', o: 'the proposal' },
    { v: 'complete', o: 'the audit' }, { v: 'publish', o: 'the findings' }, { v: 'repair', o: 'the damaged pipeline' }, { v: 'send', o: 'the invoice' }
];
const _cap = QG.morph.cap;

/* ---------- C1 · Inversión negativa (7 marcos × 12 verbos × 8 sujetos) ---------- */
QG.register({
    id: 'c1-inversion-gen', level: 'C1', topic: 'c1-inversion-negative', kinds: ['ABCD'],
    build() {
        const M = QG.morph;
        const s = QG.rnd.pick(_CSUBJ), b = QG.rnd.pick(_CBIZ);
        const frame = QG.rnd.pick(['never', 'notonly', 'hardly', 'nosooner', 'nocircs', 'rarely', 'onlyafter']);
        const have = s.pl ? 'have' : 'has', doA = s.pl ? 'do' : 'does', notDo = s.pl ? 'does' : 'do';
        const S = s.t, o = b.o, v = b.v, v3 = M.third(v), pp = M.pp(v), past = M.past(v);
        const ppBad = past === pp ? v : past;
        const T = {
            never: [`Never ${have} ${S} ${pp} ${o} so quickly.`, [
                [`Never ${S} ${have} ${pp} ${o} so quickly.`, 'Never al inicio exige invertir auxiliar y sujeto.'],
                [`Never ${have} ${S} ${ppBad} ${o} so quickly.`, `Tras have / has va el participio (${pp}).`],
                [`Never did ${S} ${pp} ${o} so quickly.`, 'Did se combina con el verbo base, no con el participio.'],
                [`Never ${doA} ${S} ${pp} ${o} so quickly.`, 'Do / does se combinan con el verbo base.']],
                'Never + have / has + sujeto + participio.'],
            notonly: [`Not only did ${S} ${v} ${o}, but the work was also finished ahead of schedule.`, [
                [`Not only ${S} ${past} ${o}, but the work was also finished ahead of schedule.`, 'Not only al inicio exige inversión: did + sujeto + verbo base.'],
                [`Not only did ${S} ${past} ${o}, but the work was also finished ahead of schedule.`, 'Tras did el verbo va en forma base.'],
                [`Not only ${S} did ${v} ${o}, but the work was also finished ahead of schedule.`, 'El auxiliar va antes del sujeto.'],
                [`Not only ${doA} ${S} ${v} ${o}, but the work was also finished ahead of schedule.`, 'La frase está en pasado: did.']],
                'Not only + did + sujeto + verbo base, but … also.'],
            hardly: [`Hardly had ${S} ${pp} ${o} when the phone rang.`, [
                [`Hardly ${S} had ${pp} ${o} when the phone rang.`, 'Hardly al inicio exige inversión: had + sujeto.'],
                [`Hardly had ${S} ${pp} ${o} than the phone rang.`, 'Hardly … when; no sooner … than.'],
                [`Hardly did ${S} ${v} ${o} when the phone rang.`, 'Hardly pide past perfect: had + participio.'],
                [`Hardly had ${S} ${ppBad} ${o} when the phone rang.`, `Tras had va el participio (${pp}).`]],
                'Hardly + had + sujeto + participio … when.'],
            nosooner: [`No sooner had ${S} ${pp} ${o} than the lights went out.`, [
                [`No sooner had ${S} ${pp} ${o} when the lights went out.`, 'No sooner se combina con than.'],
                [`No sooner ${S} had ${pp} ${o} than the lights went out.`, 'No sooner al inicio exige inversión.'],
                [`No sooner did ${S} ${v} ${o} than the lights went out.`, 'No sooner pide past perfect: had + participio.'],
                [`No sooner had ${S} ${ppBad} ${o} than the lights went out.`, `Tras had va el participio (${pp}).`]],
                'No sooner + had + sujeto + participio … than.'],
            nocircs: [`Under no circumstances should ${S} ${v} ${o} without approval.`, [
                [`Under no circumstances ${S} should ${v} ${o} without approval.`, 'Under no circumstances exige invertir auxiliar y sujeto.'],
                [`Under no circumstances should ${S} to ${v} ${o} without approval.`, 'Tras should va el verbo base, sin to.'],
                [`Under no circumstances should ${S} ${v3} ${o} without approval.`, 'Tras should va el verbo base, sin -s.'],
                [`Under no circumstances ${S} ${s.pl ? v : v3} ${o} without approval.`, 'Falta la inversión con el auxiliar.']],
                'Under no circumstances + should + sujeto + verbo base.'],
            rarely: [`Rarely ${doA} ${S} ${v} ${o} without a second review.`, [
                [`Rarely ${S} ${s.pl ? v : v3} ${o} without a second review.`, 'Rarely al inicio exige inversión con do / does.'],
                [`Rarely ${doA} ${S} ${v3} ${o} without a second review.`, 'Tras do / does el verbo va en forma base.'],
                [`Rarely ${notDo} ${S} ${v} ${o} without a second review.`, `Con ${S} el auxiliar es ${doA}.`],
                [`Rarely ${have} ${S} ${v} ${o} without a second review.`, 'Have / has se combinan con participio, y aquí hablamos de un hábito.']],
                'Rarely + do / does + sujeto + verbo base.'],
            onlyafter: [`Only after the audit did ${S} ${v} ${o}.`, [
                [`Only after the audit ${S} ${past} ${o}.`, 'Only + expresión temporal al inicio exige inversión.'],
                [`Only after the audit did ${S} ${past} ${o}.`, 'Tras did el verbo va en forma base.'],
                [`Only after the audit ${S} did ${v} ${o}.`, 'El auxiliar va antes del sujeto.'],
                [`Only after the audit ${doA} ${S} ${v} ${o}.`, 'La frase está en pasado: did.']],
                'Only after + expresión + did + sujeto + verbo base.']
        };
        const [correct, wrongs, why] = T[frame];
        return QG.mc({ tag: 'Inversión Negativa · C1', correct, wrongs, why, sig: `c1-invg#${frame}-${v}`, topic: 'c1-inversion-negative' });
    }
});

QG.register({
    id: 'c1-inversion-cloze', level: 'C1', topic: 'c1-inversion-negative', kinds: ['CLOZE'],
    build() {
        const M = QG.morph;
        const s = QG.rnd.pick(_CSUBJ), b = QG.rnd.pick(_CBIZ);
        const have = s.pl ? 'have' : 'has', doA = s.pl ? 'do' : 'does';
        const S = s.t, o = b.o, v = b.v, pp = M.pp(v);
        const F = {
            never: [`Never ___ (${S} / ${v}) ${o} so carefully.`, `${have} ${S} ${pp}`],
            rarely: [`Rarely ___ (${S} / ${v}) ${o} without checking it twice.`, `${doA} ${S} ${v}`],
            hardly: [`Hardly ___ (${S} / ${v}) ${o} when the problems began.`, `had ${S} ${pp}`],
            only: [`Only after the review ___ (${S} / ${v}) ${o}.`, `did ${S} ${v}`]
        };
        const k = QG.rnd.pick(Object.keys(F));
        return QG.cloze({
            tag: 'Completar · Inversión Negativa C1', instruction: 'Invierte auxiliar y sujeto tras la expresión negativa o restrictiva:',
            template: F[k][0], blanks: [[F[k][1], 'auxiliar + sujeto + verbo']],
            why: 'Tras Never / Rarely / Hardly / Only after… al inicio se invierte: auxiliar + sujeto + verbo.', sig: `c1-invc#${k}-${v}`, topic: 'c1-inversion-negative'
        });
    }
});

QG.register({
    id: 'c1-inversion-rewrite', level: 'C1', topic: 'c1-inversion-negative', kinds: ['REWRITE'],
    build() {
        const M = QG.morph;
        const s = QG.rnd.pick(_CSUBJ), b = QG.rnd.pick(_CBIZ);
        const have = s.pl ? 'have' : 'has', doA = s.pl ? 'do' : 'does';
        const S = s.t, o = b.o, v = b.v, pp = M.pp(v);
        const k = QG.rnd.pick(['never', 'rarely', 'hardly']);
        const R = {
            never: [`${_cap(S)} ${have} never ${pp} ${o} so quickly.`, `Never ${have} ${S} ${pp} ${o} so quickly.`, 'Never'],
            rarely: [`${_cap(S)} rarely ${s.pl ? v : M.third(v)} ${o} without a second review.`, `Rarely ${doA} ${S} ${v} ${o} without a second review.`, 'Rarely'],
            hardly: [`${_cap(S)} had barely ${pp} ${o} when the phone rang.`, `Hardly had ${S} ${pp} ${o} when the phone rang.`, 'Hardly']
        }[k];
        return QG.rewrite({
            tag: 'Reescribir · Inversión C1', es: `Reescribe empezando por “${R[2]}”: “${R[0]}”`, en: R[1], accepted: [R[1]], strict: true,
            why: 'Con un adverbio negativo o restrictivo al inicio, el auxiliar va antes del sujeto.', sig: `c1-invr#${k}-${v}`, topic: 'c1-inversion-negative'
        });
    }
});

/* ---------- C1 · Subjuntivo mandativo (10 introductores × 8 predicados) ---------- */
const _CINTRO = ['The committee recommended that', 'The judge insisted that', 'The manager demanded that', 'The doctor advised that', 'The council proposed that',
    'The union requested that', 'It is essential that', 'It is vital that', 'It is imperative that', 'The regulations require that'];
const _CPRED = [
    { s: 'the applicant', b: 'submit', r: 'the form by Friday' }, { s: 'every driver', b: 'wear', r: 'a seat belt' }, { s: 'the patient', b: 'rest', r: 'for two weeks' },
    { s: 'she', b: 'attend', r: 'the hearing' }, { s: 'the tenant', b: 'pay', r: 'the deposit in advance' }, { s: 'each witness', b: 'be', r: 'present on the first day' },
    { s: 'he', b: 'return', r: 'the documents immediately' }, { s: 'the contractor', b: 'complete', r: 'the work before March' }
];
QG.register({
    id: 'c1-mandative-gen', level: 'C1', topic: 'c1-mandative-subjunctive', kinds: ['ABCD'],
    build() {
        const M = QG.morph;
        const intro = QG.rnd.pick(_CINTRO), p = QG.rnd.pick(_CPRED);
        return QG.mc({
            tag: 'Subjuntivo Mandativo · C1',
            stem: `${intro} ${p.s} ___ ${p.r}.`, correct: p.b,
            wrongs: [
                [M.third(p.b), 'En el subjuntivo mandativo el verbo va en forma base, sin -s ni conjugación.'],
                [M.past(p.b), 'Se usa la forma base, no el pasado.'],
                [`will ${p.b}`, 'Tras este tipo de expresión no se usa will: forma base.'],
                [`to ${p.b}`, 'No se usa to: that + sujeto + verbo base.']
            ],
            why: 'Verbos / expresiones de recomendación, exigencia o necesidad + that + sujeto + verbo base (sin -s).',
            sig: `c1-mandg#${intro}|${p.b}`, topic: 'c1-mandative-subjunctive'
        });
    }
});
QG.register({
    id: 'c1-mandative-cloze', level: 'C1', topic: 'c1-mandative-subjunctive', kinds: ['CLOZE'],
    build() {
        const [a, b] = QG.rnd.sample(_CPRED, 2);
        const [i1, i2] = QG.rnd.sample(_CINTRO, 2);
        return QG.cloze({
            tag: 'Completar · Subjuntivo Mandativo C1', instruction: 'Completa con la forma base del verbo (subjuntivo mandativo):',
            template: `${i1} ${a.s} ___ (${a.b}) ${a.r}. ${i2} ${b.s} ___ (${b.b}) ${b.r}.`,
            blanks: [[a.b, 'forma base'], [b.b, 'forma base']],
            why: 'Tras recommend / insist / demand / essential / vital… that: sujeto + verbo base (be, submit, attend…).',
            sig: `c1-mandc#${a.b}-${b.b}-${i1.length}`, topic: 'c1-mandative-subjunctive'
        });
    }
});

/* ---------- C1 · Nominalización ---------- */
QG.register({
    id: 'c1-nominalization', level: 'C1', topic: 'c1-perfect-gerunds-nominalization', kinds: ['ABCD'],
    build() {
        const M = QG.morph;
        const N = [['decide', 'decision'], ['fail', 'failure'], ['arrive', 'arrival'], ['refuse', 'refusal'], ['discover', 'discovery'], ['propose', 'proposal'],
            ['approve', 'approval'], ['announce', 'announcement'], ['develop', 'development'], ['grow', 'growth'], ['choose', 'choice'], ['argue', 'argument'],
            ['survive', 'survival'], ['perform', 'performance'], ['deny', 'denial'], ['resign', 'resignation']];
        const [v, n] = QG.rnd.pick(N);
        const s = QG.rnd.pick(['the board', 'the minister', 'the committee', 'the company', 'the director']);
        return QG.mc({
            tag: 'Nominalización · C1',
            stem: `In academic style, “${s} ${M.past(v)}” becomes “the ___ of ${s}”.`, correct: n,
            wrongs: [[v, 'Se necesita un sustantivo, no el verbo.'], [M.ing(v), 'Con the + ___ + of se necesita un sustantivo, no el gerundio.'], [M.past(v), 'Se necesita un sustantivo, no el pasado.'], [`${v.replace(/e$/, '')}ation`, 'Derivación errónea: el sustantivo correcto es ' + n + '.']],
            why: `La nominalización convierte el verbo en sustantivo: ${v} → ${n}.`,
            sig: `c1-nom#${v}`, topic: 'c1-perfect-gerunds-nominalization'
        });
    }
});

/* ---------- C1 · Oraciones escindidas ---------- */
QG.register({
    id: 'c1-cleft-gen', level: 'C1', topic: 'c1-cleft-sentences', kinds: ['ABCD'],
    build() {
        const M = QG.morph;
        const F = [['Maria', 'solved', 'the problem', 'solve', false], ['the engineers', 'designed', 'the bridge', 'design', true], ['my uncle', 'built', 'this house', 'build', false],
            ['the students', 'organised', 'the protest', 'organise', true], ['Dr Patel', 'discovered', 'the error', 'discover', false], ['the mayor', 'announced', 'the plan', 'announce', false],
            ['our team', 'won', 'the final', 'win', false], ['the board', 'rejected', 'the offer', 'reject', false]];
        const [S, past, obj, v] = QG.rnd.pick(F);
        const type = QG.rnd.pick(['obj', 'subj', 'what']);
        const R = {
            obj: [`It was ${obj} that ${S} ${past}.`, [[`It was ${obj} who ${S} ${past}.`, 'Who se usa para personas; con cosas se usa that.'], [`It was ${obj} what ${S} ${past}.`, 'What no se usa en esta oración escindida: that.'], [`It ${S} ${past} was ${obj}.`, 'Falta la estructura It was + elemento + that.']], 'It was + elemento enfatizado + that + resto.'],
            subj: [`It was ${S} who ${past} ${obj}.`, [[`It were ${S} who ${past} ${obj}.`, 'It was (no it were) aunque el elemento sea plural.'], [`It was ${S} what ${past} ${obj}.`, 'Con personas se usa who / that, no what.'], [`It was who ${S} ${past} ${obj}.`, 'El elemento enfatizado va antes de who.']], 'It was + persona + who / that + verbo.'],
            what: [`What ${S} ${past} was ${obj}.`, [[`What did ${S} ${v} was ${obj}.`, 'En la cláusula con What no hay inversión ni did.'], [`That ${S} ${past} was ${obj}.`, 'La oración pseudo-escindida empieza con What.'], [`What ${S} ${past} it was ${obj}.`, 'Sobra it: What + cláusula + was + elemento.']], 'What + cláusula + was / is + elemento enfatizado.']
        }[type];
        return QG.mc({ tag: 'Oraciones Escindidas · C1', correct: R[0], wrongs: R[1], why: R[2], sig: `c1-cleftg#${type}-${v}`, topic: 'c1-cleft-sentences' });
    }
});

/* ---------- C2 · Inversión concesiva ---------- */
const _CCONC = [
    { adj: 'tired', S: 'she', be: 'was', main: 'she kept working' }, { adj: 'rich', S: 'he', be: 'was', main: 'he lived very simply' },
    { adj: 'young', S: 'the players', be: 'were', main: 'they showed great maturity' }, { adj: 'cautious', S: 'the investors', be: 'were', main: 'they lost a fortune' },
    { adj: 'talented', S: 'the writer', be: 'was', main: 'she remained unknown' }, { adj: 'sceptical', S: 'I', be: 'was', main: 'I had to admit the data was convincing' },
    { adj: 'strange', S: 'it', be: 'may seem', main: 'the theory is widely accepted' }, { adj: 'harsh', S: 'the critics', be: 'were', main: 'they praised her courage' },
    { adj: 'complex', S: 'the issue', be: 'is', main: 'a clear solution exists' }, { adj: 'distant', S: 'the goal', be: 'seemed', main: 'the team never gave up' }
];
QG.register({
    id: 'c2-concessive-gen', level: 'C2', topic: 'c2-concessive-inversion', kinds: ['ABCD'],
    build() {
        const c = QG.rnd.pick(_CCONC);
        const conj = QG.rnd.pick(['though', 'as']);
        const A = _cap(c.adj);
        return QG.mc({
            tag: 'Inversión Concesiva · C2',
            correct: `${A} ${conj} ${c.S} ${c.be}, ${c.main}.`,
            wrongs: [
                [`${A} although ${c.S} ${c.be}, ${c.main}.`, 'Although no se usa con el adjetivo adelantado: solo though / as.'],
                [`${A} ${conj} ${c.be} ${c.S}, ${c.main}.`, 'Tras though / as el orden es sujeto + verbo (no se invierte).'],
                [`${A} ${conj} ${c.S} ${c.be}, but ${c.main}.`, 'La estructura concesiva ya contrasta: no se añade but.'],
                [`Despite ${c.adj} ${c.S} ${c.be}, ${c.main}.`, 'Despite necesita sustantivo o -ing, no una cláusula con sujeto y verbo.']
            ],
            why: `Adjetivo + ${conj} + sujeto + verbo = “aunque…”: ${A} ${conj} ${c.S} ${c.be}…`,
            sig: `c2-concg#${c.adj}-${conj}`, topic: 'c2-concessive-inversion'
        });
    }
});
QG.register({
    id: 'c2-concessive-rewrite', level: 'C2', topic: 'c2-concessive-inversion', kinds: ['REWRITE'],
    build() {
        const c = QG.rnd.pick(_CCONC.filter((x) => !/may seem/.test(x.be)));
        const A = _cap(c.adj);
        const orig = `Although ${c.S} ${c.be === 'were' || c.be === 'was' || c.be === 'is' ? c.be : c.be} ${c.adj}, ${c.main}.`;
        return QG.rewrite({
            tag: 'Reescribir · Inversión Concesiva C2', es: `Reescribe con adjetivo adelantado y “though”: “${orig}”`,
            en: `${A} though ${c.S} ${c.be}, ${c.main}.`, accepted: [`${A} though ${c.S} ${c.be}, ${c.main}.`, `${A} as ${c.S} ${c.be}, ${c.main}.`], strict: true,
            why: 'Adjetivo + though / as + sujeto + verbo: fórmula concesiva culta.', sig: `c2-concr#${c.adj}`, topic: 'c2-concessive-inversion'
        });
    }
});

/* ---------- C2 · Participios colgantes / cláusulas absolutas ---------- */
QG.register({
    id: 'c2-dangling-gen', level: 'C2', topic: 'c2-absolute-clauses', kinds: ['ABCD'],
    build() {
        const M = QG.morph;
        const P = [
            ['finish', 'the report', 'the manager', 'went home', 'the phone rang'], ['read', 'the contract', 'the lawyer', 'advised against signing', 'the clauses seemed unclear'],
            ['complete', 'the survey', 'the researchers', 'analysed the data', 'the results were surprising'], ['lose', 'the match', 'the coach', 'resigned', 'the stadium emptied quickly'],
            ['study', 'the proposal', 'the committee', 'rejected it', 'the decision was announced'], ['see', 'the accident', 'the witness', 'called the police', 'the road was closed'],
            ['write', 'the letter', 'she', 'posted it at once', 'the envelope was sealed'], ['hear', 'the news', 'everyone', 'cheered', 'the celebrations began'],
            ['sign', 'the treaty', 'both leaders', 'shook hands', 'the ceremony ended'], ['pass', 'the exam', 'the student', 'felt relieved', 'the results were posted online']
        ];
        const [v, o, S, main, dang] = QG.rnd.pick(P);
        const pp = M.pp(v), past = M.past(v);
        const wrongs = [
            [`Having ${pp} ${o}, ${dang}.`, `Participio colgante: el sujeto de la principal (“${dang.split(' ').slice(0, 2).join(' ')}…”) no puede ser quien realizó la acción.`],
            [`Having been ${pp} ${o}, ${S} ${main}.`, 'Having been + participio es pasivo; aquí el sujeto realiza la acción (Having + participio).'],
            [`To have ${pp} ${o}, ${S} ${main}.`, 'La cláusula participial de acción anterior usa Having + participio, no To have.']
        ];
        if (past !== pp) wrongs.push([`Having ${past} ${o}, ${S} ${main}.`, `Se necesita el participio (${pp}), no el pasado simple.`]);
        return QG.mc({
            tag: 'Cláusulas Participiales · C2', question: 'Which sentence is correct, with no dangling participle?',
            correct: `Having ${pp} ${o}, ${S} ${main}.`, wrongs,
            why: 'El sujeto de la cláusula participial debe coincidir con el de la principal; la acción anterior usa Having + participio.',
            sig: `c2-dang#${v}`, topic: 'c2-absolute-clauses'
        });
    }
});

/* ---------- C2 · Contrafactuales formales ---------- */
QG.register({
    id: 'c2-counterfactual-gen', level: 'C2', topic: 'c2-counterfactuals-ellipsis', kinds: ['ABCD'],
    build() {
        const PAST = [['her intervention', 'the talks would have collapsed'], ['the generous donation', 'the museum would have closed'], ['their timely warning', 'many lives would have been lost'],
            ['his experience', 'the mission would have failed'], ['the early frost', 'the harvest would have been excellent'], ['that single error', 'the team would have won the title'],
            ['the lawyer’s advice', 'she would have signed the deal'], ['the outdated software', 'the data would have been safe']];
        const PRES = [['the subsidy', 'the farm would be bankrupt'], ['their loyalty', 'the company would be in serious trouble'], ['modern vaccines', 'millions would still be at risk'],
            ['her patience', 'the project would be in chaos'], ['the translator', 'we would not understand a word']];
        const type = QG.rnd.pick(['butfor', 'hadnot', 'werenot']);
        let n, r, correct, wrongs, why;
        if (type === 'werenot') {
            [n, r] = QG.rnd.pick(PRES);
            correct = `Were it not for ${n}, ${r}.`;
            wrongs = [[`Was it not for ${n}, ${r}.`, 'En la inversión condicional se usa Were, incluso con it.'], [`Were it not ${n}, ${r}.`, 'Falta for: Were it not for + sustantivo.'], [`Were not it for ${n}, ${r}.`, 'La negación va después del sujeto: Were it not for.'], [`Had it not been for ${n}, ${r}.`, 'Had it not been for se refiere al pasado; el resultado aquí es presente.']];
            why = 'Were it not for + sustantivo = si no fuera por (presente irreal).';
        } else if (type === 'hadnot') {
            [n, r] = QG.rnd.pick(PAST);
            correct = `Had it not been for ${n}, ${r}.`;
            wrongs = [[`Had not it been for ${n}, ${r}.`, 'La negación va después del sujeto: Had it not been for.'], [`Had it not for ${n}, ${r}.`, 'Falta been: Had it not been for.'], [`Hadn’t it been for ${n}, ${r}.`, 'En la inversión formal se usa Had it not been for.'], [`Were it not for ${n}, ${r}.`, 'Were it not for es presente; el resultado (would have + participio) es pasado.']];
            why = 'Had it not been for + sustantivo = si no hubiera sido por (pasado irreal).';
        } else {
            [n, r] = QG.rnd.pick(PAST);
            correct = `But for ${n}, ${r}.`;
            wrongs = [[`But ${n}, ${r}.`, 'Falta for: But for + sustantivo.'], [`Unless ${n}, ${r}.`, 'Unless introduce una cláusula con verbo, no un sustantivo.'], [`Except ${n}, ${r}.`, 'Except no expresa el contrafactual.'], [`Not for ${n}, ${r}.`, 'La fórmula fija es But for + sustantivo.']];
            why = 'But for + sustantivo = de no ser por (contrafactual formal).';
        }
        const q = type === 'werenot' ? `Which sentence correctly expresses “if it were not for ${n}”?` : `Which sentence correctly expresses “if it had not been for ${n}”?`;
        return QG.mc({ tag: 'Contrafactuales Formales · C2', question: q, correct, wrongs, why, sig: `c2-cfg#${type}-${n}`, topic: 'c2-counterfactuals-ellipsis' });
    }
});
