/* ==========================================================================
   MOTOR DE PREGUNTAS · 7. Registro de generadores y constructores de ejercicios
   - QG.mc / QG.cloze / QG.rewrite  → fabrican ejercicios con el esquema de la app
   - QG.bank                         → banco de "esqueletos" curados con {N}, {he}...
   - QG.register                     → añade un generador al motor
   Para ampliar contenido basta con añadir items a un QG.bank (una línea cada uno).
   ========================================================================== */
QG.ctx = () => {
    const P = QG.pools;
    const p = QG.rnd.pick(P.people);
    const q = QG.rnd.pick(P.people.filter((x) => x.n !== p.n));
    const city = QG.rnd.pick(P.cities);
    return { p, q, city, city2: QG.rnd.pick(P.cities.filter((c) => c !== city)), job: QG.rnd.pick(P.jobs) };
};

/** Sustituye {N} {N2} {he} {He} {his} {His} {him} {city} {city2} {job} {a_job} {Job} */
QG.fill = (str, c) => {
    if (typeof str !== 'string' || str.indexOf('{') === -1) return str;
    const f = c.p.g === 'f';
    const map = {
        N: c.p.n, N2: c.q.n, city: c.city, city2: c.city2, job: c.job.en, Job: QG.morph.cap(c.job.en),
        a_job: `${QG.morph.art(c.job.en)} ${c.job.en}`,
        he: f ? 'she' : 'he', He: f ? 'She' : 'He', his: f ? 'her' : 'his', His: f ? 'Her' : 'His', him: f ? 'her' : 'him'
    };
    return str.replace(/\{(\w+)\}/g, (m, k) => (k in map ? map[k] : m));
};

const _fillIn = (stem, text) => {
    const t = text === '—' ? '' : text;
    return stem.replace('___', t).replace(/\s{2,}/g, ' ').replace(/\s+([,.?!])/g, '$1').trim();
};

QG.mc = (s) => {
    const keyOf = (t) => QG.check.expand(t);
    const seen = new Set([keyOf(s.correct)]);
    const pool = [];
    (s.wrongs || []).forEach((w) => {
        const [t, r] = Array.isArray(w) ? w : [w, ''];
        const k = keyOf(t);
        if (!seen.has(k) && String(t).trim()) { seen.add(k); pool.push([t, r]); }
    });
    if (pool.length < 2) return null;
    const wrongs = QG.rnd.sample(pool, 3);
    const pos = QG.rnd.int(wrongs.length + 1);
    const options = [];
    const reasons = [];
    let wi = 0;
    for (let i = 0; i <= wrongs.length; i++) {
        if (i === pos) { options.push(s.correct); reasons.push(`Correcto: ${s.why}`); }
        else { options.push(wrongs[wi][0]); reasons.push(wrongs[wi][1] || 'Esta opción no respeta la regla de este tema.'); wi++; }
    }
    const fillMode = typeof s.stem === 'string';
    return {
        type: 'ABCD',
        tag: s.tag,
        passage: fillMode ? s.stem : (s.passage || ''),
        question: s.question || (fillMode ? 'Choose the option that best completes the sentence:' : 'Which sentence is grammatically correct?'),
        options, correctIndex: pos, distractorReasons: reasons,
        explanation: s.why,
        pre: true, sig: s.sig, topic: s.topic,
        full: fillMode ? _fillIn(s.stem, s.correct) : s.correct,
        wrongFull: fillMode ? _fillIn(s.stem, wrongs[0][0]) : wrongs[0][0]
    };
};

QG.cloze = (s) => ({
    type: 'CLOZE',
    tag: s.tag,
    instruction: s.instruction,
    template: s.template,
    blanks: s.blanks.map(([answer, hint]) => ({ answer, hint })),
    explanation: s.why,
    pre: true, sig: s.sig, topic: s.topic,
    full: (() => { let i = 0; return s.template.replace(/___/g, () => s.blanks[i++][0].split('|')[0]); })()
});

QG.rewrite = (s) => ({
    type: 'REWRITE',
    tag: s.tag,
    promptEs: s.es,
    targetEnglish: s.en,
    keyPoints: s.keys || [],
    accepted: s.accepted || [s.en],
    explanation: s.why,
    pre: true, sig: s.sig, topic: s.topic
});

QG.register = (gen) => {
    if (!gen.id || !gen.level || typeof gen.build !== 'function') throw new Error('Generador inválido: ' + JSON.stringify(gen.id));
    gen.kinds = gen.kinds || ['ABCD'];
    QG.generators.push(gen);
    return gen;
};

/**
 * Banco curado. Cada item:
 *   { s:'stem con ___', a:'correcta', w:[['mala','por qué'],…], e:'regla', p?:'texto de apoyo', q?:'enunciado' }
 *   { a:'frase correcta completa', w:[['frase errónea','por qué'],…], e:'regla' }   (sin "s" = modo frase)
 */
QG.bank = (def) => {
    const gen = {
        id: def.id, level: def.level, topic: def.topic, kinds: ['ABCD'], size: def.items.length, bank: true, def,
        build(ctx, hist) {
            const all = def.items.map((_, i) => i);
            const sigOf = (i) => `${def.id}#${i}`;
            let pool = hist ? all.filter((i) => !hist.has(sigOf(i))) : all;
            if (!pool.length) pool = all.slice().sort((a, b) => hist.when(sigOf(a)) - hist.when(sigOf(b))).slice(0, Math.max(1, Math.ceil(all.length / 3)));
            return QG.bankItem(def, QG.rnd.pick(pool), ctx);
        }
    };
    return QG.register(gen);
};

QG.bankItem = (def, i, ctx) => {
    const it = def.items[i];
    const F = (x) => QG.fill(x, ctx);
    return QG.mc({
        tag: def.tag,
        stem: it.s !== undefined ? F(it.s) : undefined,
        passage: it.p ? F(it.p) : '',
        question: it.q ? F(it.q) : (it.s === undefined ? (def.q || undefined) : undefined),
        correct: F(it.a),
        wrongs: it.w.map(([t, r]) => [F(t), F(r)]),
        why: F(it.e),
        sig: `${def.id}#${i}`,
        topic: def.topic
    });
};

/** Añade esqueletos a un banco ya registrado (para ampliar contenido en archivos aparte). */
QG.extendBank = (id, items) => {
    const g = QG.generators.find((x) => x.id === id && x.bank);
    if (!g) throw new Error('Banco no encontrado: ' + id);
    g.def.items.push(...items);
    g.size = g.def.items.length;
};
