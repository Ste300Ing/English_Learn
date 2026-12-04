/* ==========================================================================
   MOTOR DE PREGUNTAS · 8. Orquestador
   - Elige generadores por nivel / tema, evitando firmas ya vistas (historial)
   - Compone bloques variados: ABCD, CLOZE, REWRITE, DICTATION
   - Deriva dictados y "corrige el error" a partir de cualquier pregunta ABCD
   - Rellena con ejercicios curados (EXERCISES_BY_LEVEL) sin repetirlos
   ========================================================================== */
class QuestionEngine {
    constructor(storage) {
        this.history = new QuestionHistory(storage);
    }

    /* ---------- utilidades públicas ---------- */
    signatureOf(ex) {
        return ex.sig || `ext:${QG.hash(ex.question || ex.template || ex.promptEs || ex.audioText || JSON.stringify(ex))}`;
    }

    /** Baraja las opciones de un ABCD externo (curado o de IA) conservando motivos y respuesta. */
    shuffleAbcd(ex) {
        if (!ex || ex.type !== 'ABCD' || !Array.isArray(ex.options) || ex.pre) return ex;
        const items = ex.options.map((opt, i) => ({
            opt, reason: (ex.distractorReasons && ex.distractorReasons[i]) || '', ok: i === ex.correctIndex
        }));
        const sh = QG.rnd.shuffle(items);
        return { ...ex, options: sh.map((x) => x.opt), distractorReasons: sh.map((x) => x.reason), correctIndex: sh.findIndex((x) => x.ok), pre: true };
    }

    /** Registra en el historial los ejercicios mostrados (también los de IA). */
    remember(list) {
        (list || []).forEach((ex) => this.history.mark(this.signatureOf(ex)));
        this.history.persist();
    }

    /** Cuántos "esqueletos" curados existen en un nivel / tema (informativo). */
    poolSize({ level, topicId } = {}) {
        return QG.generators
            .filter((g) => (topicId ? g.topic === topicId : g.level === level))
            .reduce((n, g) => n + (g.size || 25), 0);
    }

    /* ---------- selección de generadores ---------- */
    _curatedGen(level) {
        const raw = (typeof EXERCISES_BY_LEVEL !== 'undefined' && EXERCISES_BY_LEVEL[level]) || [];
        return {
            id: `curated-${level}`, level, topic: null, kinds: ['ABCD', 'CLOZE', 'REWRITE', 'DICTATION'], size: raw.length, curated: true,
            build: (ctx, hist, kind) => {
                const sigOf = (ex) => `cur:${QG.hash(ex.question || ex.template || ex.promptEs || ex.audioText)}`;
                const pool = raw.filter((ex) => ex.type === kind && !hist.has(sigOf(ex)));
                if (!pool.length) return null;
                const ex = { ...QG.rnd.pick(pool) };
                ex.sig = sigOf(ex);
                return this.shuffleAbcd(ex);
            }
        };
    }

    _candidates({ level, topicId, topicIds }) {
        let list = [];
        const all = QG.generators;
        if (topicIds && topicIds.length) list = all.filter((g) => topicIds.includes(g.topic)).map((g) => ({ g, w: 1 }));
        else if (topicId) list = all.filter((g) => g.topic === topicId).map((g) => ({ g, w: 1 }));
        if (!list.length) {
            list = all.filter((g) => g.level === level).map((g) => ({ g, w: 1 }));
            const i = LEVEL_ORDER.indexOf(level);
            if (i > 0) all.filter((g) => g.level === LEVEL_ORDER[i - 1]).forEach((g) => list.push({ g, w: 0.2 }));  // repaso del nivel anterior
            list.push({ g: this._curatedGen(level), w: 0.8 });
        }
        return list;
    }

    _canMake(g, kind) {
        if (g.kinds.includes(kind)) return 1;
        if (kind === 'DICTATION' && (g.kinds.includes('ABCD') || g.kinds.includes('CLOZE'))) return 0.6;
        if (kind === 'REWRITE' && g.kinds.includes('ABCD')) return 0.6;
        return 0;
    }

    _dictable(text) {
        if (typeof text !== 'string') return false;
        const n = text.trim().split(/\s+/).length;
        return n >= 4 && n <= 26 && !/___|—|→|[“”‘]|(^|\s)[AB]:/.test(text);
    }

    _derive(ex, kind) {
        if (ex.type === kind) return ex;
        if (kind === 'DICTATION' && this._dictable(ex.full)) {
            return { type: 'DICTATION', tag: `Dictado · ${ex.tag}`, audioText: ex.full, hintEs: 'Escucha con atención y escribe la oración completa.', explanation: ex.explanation, pre: true, sig: `${ex.sig}|dict`, topic: ex.topic };
        }
        if (kind === 'REWRITE' && ex.type === 'ABCD' && this._dictable(ex.full) && this._dictable(ex.wrongFull) && QG.check.expand(ex.full) !== QG.check.expand(ex.wrongFull)) {
            return { type: 'REWRITE', tag: `Corrige el error · ${ex.tag}`, promptEs: `Corrige el error y escribe la oración correcta: “${ex.wrongFull}”`, targetEnglish: ex.full, keyPoints: [], accepted: [ex.full], strict: true, explanation: ex.explanation, pre: true, sig: `${ex.sig}|fix`, topic: ex.topic };
        }
        return null;
    }

    _pickWeighted(items) {
        const total = items.reduce((s, x) => s + x.w, 0);
        let r = Math.random() * total;
        for (const x of items) { r -= x.w; if (r <= 0) return x; }
        return items[items.length - 1];
    }

    _buildOne(kind, cands, used, inSet, ctxFactory) {
        let stalest = null;
        for (let attempt = 0; attempt < 60; attempt++) {
            const pool = cands
                .map(({ g, w }) => ({ g, w: w * this._canMake(g, kind) / (1 + 2 * (used[g.id] || 0)) }))
                .filter((x) => x.w > 0);
            if (!pool.length) return null;
            const { g } = this._pickWeighted(pool);
            let ex = null;
            try { ex = g.build(ctxFactory(), this.history, kind); } catch (err) { console.warn('Generador falló:', g.id, err); }
            if (!ex) continue;
            ex = this._derive(ex, kind);
            if (!ex || QG.validate(ex).length) continue;
            const sig = this.signatureOf(ex);
            if (inSet.has(sig)) continue;
            ex.genId = g.id;
            if (!this.history.has(sig)) { used[g.id] = (used[g.id] || 0) + 1; return ex; }
            if (!stalest || this.history.when(sig) < this.history.when(this.signatureOf(stalest))) stalest = ex;
        }
        if (stalest) used[stalest.genId] = (used[stalest.genId] || 0) + 1;
        return stalest;
    }

    /**
     * Construye un bloque de ejercicios.
     * @param {object} o  { level, size=8, type='ALL'|'ABCD'|'CLOZE'|'REWRITE'|'DICTATION', topicId, topicIds }
     */
    buildSet(o) {
        const level = LEVEL_ORDER.includes(o.level) ? o.level : 'B1';
        const size = o.size || 8;
        const base = ['ABCD', 'CLOZE', 'ABCD', 'REWRITE', 'ABCD', 'DICTATION', 'CLOZE', 'ABCD'];
        const kinds = (!o.type || o.type === 'ALL' || o.type === 'MISTAKES' || o.type === 'READING')
            ? Array.from({ length: size }, (_, i) => base[i % base.length])
            : Array.from({ length: size }, () => o.type);
        const cands = this._candidates({ level, topicId: o.topicId, topicIds: o.topicIds });
        const used = {};
        const inSet = new Set();
        const out = [];
        kinds.forEach((kind) => {
            let ex = this._buildOne(kind, cands, used, inSet, () => QG.ctx());
            if (!ex && kind !== 'ABCD') ex = this._buildOne('ABCD', cands, used, inSet, () => QG.ctx());
            if (ex) { inSet.add(this.signatureOf(ex)); out.push(ex); }
        });
        // Si el tema tiene pocos esqueletos, completa con refuerzo del nivel (nunca repite dentro del bloque)
        if (out.length < size && (o.topicId || (o.topicIds && o.topicIds.length))) {
            const wide = this._candidates({ level });
            const fill = kinds.slice(out.length);
            fill.forEach((kind) => {
                const ex = this._buildOne(kind, wide, used, inSet, () => QG.ctx()) || this._buildOne('ABCD', wide, used, inSet, () => QG.ctx());
                if (ex) { inSet.add(this.signatureOf(ex)); out.push(ex); }
            });
        }
        this.remember(out);
        return out;
    }

    /** Reto de ordenar palabras (Constructor de Sintaxis) sin repetir frases. */
    syntaxChallenge(level) {
        const cands = this._candidates({ level }).filter((x) => !x.g.curated);
        for (let i = 0; i < 40; i++) {
            const { g } = this._pickWeighted(cands.map((x) => ({ g: x.g, w: x.w * this._canMake(x.g, 'ABCD') })).filter((x) => x.w > 0));
            let ex = null;
            try { ex = g.build(QG.ctx(), this.history, 'ABCD'); } catch (_) { /* siguiente */ }
            if (!ex || ex.type !== 'ABCD' || !this._dictable(ex.full) || ex.full.split(/\s+/).length > 12) continue;
            const sig = `syn|${ex.sig}`;
            if (this.history.has(sig) && i < 35) continue;
            const words = ex.full.split(/\s+/).flatMap((w) => (/^[^.?!]+[.?!]$/.test(w) && w.length > 1 ? [w.slice(0, -1), w.slice(-1)] : [w]));
            this.history.mark(sig);
            this.history.persist();
            return { hint: ex.tag.replace(/ · [A-C][12]$/, ''), words };
        }
        return null;
    }
}
