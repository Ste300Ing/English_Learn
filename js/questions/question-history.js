/* ==========================================================================
   MOTOR DE PREGUNTAS · 6. Historial persistente anti-repetición
   Guarda en localStorage la "firma" (esqueleto gramatical + léxico) de cada
   pregunta mostrada. Cambiar el nombre del personaje NO crea una firma nueva.
   ========================================================================== */
class QuestionHistory {
    constructor(storage, limit = 1500) {
        this.storage = storage;
        this.limit = limit;
    }
    get store() {
        const st = this.storage && this.storage.state ? this.storage.state : (this.storage = { state: {} }).state;
        if (!st.questionHistory || typeof st.questionHistory !== 'object') st.questionHistory = { seen: {}, tick: 0 };
        if (!st.questionHistory.seen) st.questionHistory.seen = {};
        return st.questionHistory;
    }
    has(sig) { return Object.prototype.hasOwnProperty.call(this.store.seen, sig); }
    when(sig) { return this.has(sig) ? this.store.seen[sig] : 0; }
    mark(sig) {
        const s = this.store;
        s.seen[sig] = ++s.tick;
        const keys = Object.keys(s.seen);
        if (keys.length > this.limit) {
            keys.sort((a, b) => s.seen[a] - s.seen[b]).slice(0, keys.length - this.limit).forEach((k) => delete s.seen[k]);
        }
    }
    persist() { if (this.storage && typeof this.storage.save === 'function') this.storage.save(); }
    count(prefix = '') { return Object.keys(this.store.seen).filter((k) => k.startsWith(prefix)).length; }
    clear() { this.store.seen = {}; this.persist(); }
}
