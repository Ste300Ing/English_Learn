/* ==========================================================================
   MOTOR DE PREGUNTAS · 5. Validador estructural (propias, estáticas y de IA)
   Devuelve una lista de problemas; vacía = ejercicio válido.
   ========================================================================== */
QG.validate = (ex) => {
    const bad = [];
    const str = (v) => typeof v === 'string' && v.trim().length > 0;
    if (!ex || typeof ex !== 'object') return ['no es un objeto'];
    if (!['ABCD', 'CLOZE', 'REWRITE', 'DICTATION'].includes(ex.type)) bad.push('tipo desconocido: ' + ex.type);
    if (!str(ex.tag)) bad.push('sin tag');
    if (!str(ex.explanation)) bad.push('sin explicación');

    if (ex.type === 'ABCD') {
        const opts = ex.options;
        if (!Array.isArray(opts) || opts.length < 3 || opts.length > 4) bad.push('ABCD necesita 3-4 opciones');
        else {
            if (!opts.every(str)) bad.push('hay opciones vacías');
            const keys = opts.map((o) => QG.check.norm(o));
            if (new Set(keys).size !== keys.length) bad.push('opciones repetidas');
            if (!Number.isInteger(ex.correctIndex) || ex.correctIndex < 0 || ex.correctIndex >= opts.length) bad.push('correctIndex fuera de rango');
            if (ex.distractorReasons && ex.distractorReasons.length !== opts.length) bad.push('distractorReasons no coincide con las opciones');
        }
        if (!str(ex.question) && !str(ex.passage)) bad.push('ABCD sin enunciado');
    } else if (ex.type === 'CLOZE') {
        const n = (String(ex.template || '').match(/___/g) || []).length;
        if (n === 0) bad.push('CLOZE sin huecos ___');
        if (!Array.isArray(ex.blanks) || ex.blanks.length !== n) bad.push('número de blanks ≠ huecos');
        else if (!ex.blanks.every((b) => b && str(b.answer))) bad.push('blank sin respuesta');
        if (!str(ex.instruction)) bad.push('CLOZE sin instrucción');
    } else if (ex.type === 'REWRITE') {
        if (!str(ex.promptEs)) bad.push('REWRITE sin promptEs');
        if (!str(ex.targetEnglish)) bad.push('REWRITE sin targetEnglish');
    } else if (ex.type === 'DICTATION') {
        if (!str(ex.audioText)) bad.push('DICTATION sin audioText');
    }
    return bad;
};
