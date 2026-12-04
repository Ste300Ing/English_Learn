/* ==========================================================================
   MOTOR DE PREGUNTAS · 4. Comprobador de respuestas tolerante
   - ’ y ' se tratan igual; mayúsculas, puntuación y espacios no cuentan
   - doesn't = does not, I'm = I am, etc. (contracciones sin ambigüedad)
   ========================================================================== */
QG.check = (() => {
    const CONTR = [
        [/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'],
        [/\bain't\b/g, 'is not'],
        [/(\w)n't\b/g, '$1 not'],
        [/\bi'm\b/g, 'i am'],
        [/\b(you|we|they)'re\b/g, '$1 are'],
        [/\b(i|you|we|they)'ve\b/g, '$1 have'],
        [/\b(i|you|he|she|it|we|they|that|there)'ll\b/g, '$1 will']
    ];
    function norm(s) {
        let t = String(s == null ? '' : s).toLowerCase()
            .replace(/[‘’`´]/g, "'").replace(/[“”]/g, '"')
            .replace(/[^a-z0-9\s'\-áéíóúüñ]/g, ' ');
        t = t.replace(/\s+/g, ' ').trim();
        return t;
    }
    function expand(s) {
        let t = norm(s);
        CONTR.forEach(([re, rep]) => { t = t.replace(re, rep); });
        return t.replace(/\s+/g, ' ').trim();
    }
    const equal = (a, b) => expand(a) === expand(b);
    /** `answer` admite alternativas separadas por | (p. ej. "is|'s"). */
    const matchesAny = (user, answer) => String(answer).split('|').some((alt) => equal(user, alt));
    /** keyPoints admite alternativas con |; todas las claves deben aparecer. */
    const containsAll = (user, keys) => {
        const u = ' ' + expand(user) + ' ';
        return Array.isArray(keys) && keys.length > 0 &&
            keys.every((k) => String(k).split('|').some((alt) => u.includes(' ' + expand(alt) + ' ')));
    };
    return { norm, expand, equal, matchesAny, containsAll };
})();
