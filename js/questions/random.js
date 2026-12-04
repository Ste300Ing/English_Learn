/* ==========================================================================
   MOTOR DE PREGUNTAS · 1. Espacio de nombres y utilidades de azar
   ========================================================================== */
const QG = {
    generators: [],   // generadores registrados (ver generator-registry.js)
    rnd: {
        int(n) { return Math.floor(Math.random() * n); },
        pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
        chance(p = 0.5) { return Math.random() < p; },
        shuffle(arr) {
            const a = arr.slice();
            for (let i = a.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [a[i], a[j]] = [a[j], a[i]];
            }
            return a;
        },
        sample(arr, n) { return QG.rnd.shuffle(arr).slice(0, n); }
    },
    /** Hash corto y estable para firmar preguntas externas (IA / estáticas). */
    hash(str) {
        let h = 5381;
        const s = String(str || '').toLowerCase().replace(/\s+/g, ' ').trim();
        for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
        return (h >>> 0).toString(36);
    }
};
