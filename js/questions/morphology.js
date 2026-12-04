/* ==========================================================================
   MOTOR DE PREGUNTAS · 2. Morfología del inglés (tercera persona, pasado,
   participio, gerundio, artículos). Tablas curadas = respuestas siempre correctas.
   ========================================================================== */
QG.morph = (() => {
    // base: [pasado, participio]
    const IRR = {
        be: ['was', 'been'], begin: ['began', 'begun'], break: ['broke', 'broken'], bring: ['brought', 'brought'],
        build: ['built', 'built'], buy: ['bought', 'bought'], catch: ['caught', 'caught'], choose: ['chose', 'chosen'],
        come: ['came', 'come'], cut: ['cut', 'cut'], do: ['did', 'done'], draw: ['drew', 'drawn'], drink: ['drank', 'drunk'],
        drive: ['drove', 'driven'], eat: ['ate', 'eaten'], fall: ['fell', 'fallen'], feel: ['felt', 'felt'], find: ['found', 'found'],
        fly: ['flew', 'flown'], forget: ['forgot', 'forgotten'], get: ['got', 'got'], give: ['gave', 'given'], go: ['went', 'gone'],
        grow: ['grew', 'grown'], have: ['had', 'had'], hear: ['heard', 'heard'], hide: ['hid', 'hidden'], hold: ['held', 'held'],
        keep: ['kept', 'kept'], know: ['knew', 'known'], leave: ['left', 'left'], lose: ['lost', 'lost'], make: ['made', 'made'],
        meet: ['met', 'met'], pay: ['paid', 'paid'], put: ['put', 'put'], read: ['read', 'read'], ride: ['rode', 'ridden'],
        run: ['ran', 'run'], say: ['said', 'said'], see: ['saw', 'seen'], sell: ['sold', 'sold'], send: ['sent', 'sent'],
        sing: ['sang', 'sung'], sit: ['sat', 'sat'], sleep: ['slept', 'slept'], speak: ['spoke', 'spoken'], spend: ['spent', 'spent'],
        stand: ['stood', 'stood'], steal: ['stole', 'stolen'], swim: ['swam', 'swum'], take: ['took', 'taken'], teach: ['taught', 'taught'],
        tell: ['told', 'told'], think: ['thought', 'thought'], throw: ['threw', 'thrown'], understand: ['understood', 'understood'],
        wake: ['woke', 'woken'], wear: ['wore', 'worn'], win: ['won', 'won'], write: ['wrote', 'written']
    };
    const DOUBLE = new Set(['stop', 'plan', 'drop', 'shop', 'admit', 'prefer', 'permit', 'commit', 'submit', 'refer', 'regret', 'occur', 'rob', 'chat', 'jog', 'skip', 'trip']);
    const DOUBLE_ING = new Set([...DOUBLE, 'run', 'sit', 'swim', 'get', 'put', 'begin', 'cut', 'win', 'set', 'hit', 'forget', 'beg']);
    const VOWELS = /^[aeiou]/i;
    const AN_EXCEPT = /^(hour|honest|honou?r|heir)/i;           // sonido vocálico
    const A_EXCEPT = /^(uni([^n]|$)|use|usu|eu|one|once|ubiq|uro)/i; // sonido /j/ o /w/

    const isCons = (c) => /[bcdfghjklmnpqrstvwxz]/i.test(c || '');

    function third(v) {
        if (v === 'have') return 'has';
        if (v === 'be') return 'is';
        if (/(s|x|z|ch|sh|o)$/.test(v)) return v + 'es';
        if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ies';
        return v + 's';
    }
    function past(v) {
        if (IRR[v]) return IRR[v][0];
        if (/e$/.test(v)) return v + 'd';
        if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ied';
        if (DOUBLE.has(v)) return v + v.slice(-1) + 'ed';
        return v + 'ed';
    }
    function pp(v) { return IRR[v] ? IRR[v][1] : past(v); }
    function ing(v) {
        if (v === 'be') return 'being';
        if (/ie$/.test(v)) return v.slice(0, -2) + 'ying';
        if (DOUBLE_ING.has(v)) return v + v.slice(-1) + 'ing';
        if (/[^e]e$/.test(v)) return v.slice(0, -1) + 'ing';
        return v + 'ing';
    }
    function art(word) {
        const w = String(word || '').trim();
        if (AN_EXCEPT.test(w)) return 'an';
        if (A_EXCEPT.test(w)) return 'a';
        return VOWELS.test(w) ? 'an' : 'a';
    }
    const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
    return { IRR, third, past, pp, ing, art, cap, isCons };
})();
