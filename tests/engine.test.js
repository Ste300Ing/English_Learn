const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = vm.createContext({ console, Math, JSON, Date, setTimeout, window: {}, localStorage: { getItem(){return null;}, setItem(){} } });
const files = ['data/levels.js','data/syllabus.js','data/exercises.js',
 'questions/random.js','questions/morphology.js','questions/pools.js','questions/answer-checker.js','questions/question-validator.js','questions/question-history.js','questions/generator-registry.js',
 'questions/generators-a1.js','questions/generators-a2.js','questions/generators-b1.js','questions/generators-b2.js','questions/generators-c.js','questions/banks-extra-a.js','questions/banks-extra-b.js','questions/banks-extra-c.js','questions/generators-c-extra.js','questions/question-engine.js'];
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root,'js',f),'utf8'), ctx, { filename: f });
const run = (code) => vm.runInContext(code, ctx);
module.exports = { run };
if (require.main === module) {
  const res = run(`
  (() => {
    const out = { problems: [], stats: {} };
    const topics = new Set(Object.values(SYLLABUS_DATA).flat().map(t => t.id));
    const covered = new Set(QG.generators.map(g => g.topic).filter(Boolean));
    out.uncovered = [...topics].filter(t => !covered.has(t));
    out.unknownTopics = [...covered].filter(t => !topics.has(t));
    // 0) lint de bancos: forma de cada esqueleto
    for (const g of QG.generators.filter(x => x.bank)) {
      g.def.items.forEach((it, i) => {
        const id = g.id + '#' + i;
        if (!it.a || !it.e || !Array.isArray(it.w) || it.w.length < 3) out.problems.push(id + ' necesita a, e y 3+ distractores');
        if (it.s !== undefined && (it.s.match(/___/g) || []).length !== 1) out.problems.push(id + ' el enunciado debe tener un único ___');
        const keys = [it.a, ...(it.w || []).map(x => x[0])].map(t => QG.check.expand(t));
        if (new Set(keys).size !== keys.length) out.problems.push(id + ' opciones repetidas');
        (it.w || []).forEach(x => { if (!x[1]) out.problems.push(id + ' distractor sin explicación: ' + x[0]); });
      });
    }
    // 1) cada generador: 150 builds válidos
    for (const g of QG.generators) {
      let ok = 0, nulls = 0;
      for (let i = 0; i < 150; i++) {
        let ex; try { ex = g.build(QG.ctx(), null, 'ABCD'); } catch (e) { out.problems.push(g.id + ' THROW ' + e.message); break; }
        if (!ex) { nulls++; continue; }
        const bad = QG.validate(ex);
        if (bad.length) { out.problems.push(g.id + ': ' + bad.join(',') + ' :: ' + JSON.stringify(ex).slice(0,160)); break; }
        if (ex.sig === undefined) out.problems.push(g.id + ' sin sig');
        ok++;
      }
      out.stats[g.id] = ok + (nulls ? ' (nulls ' + nulls + ')' : '');
    }
    // 2) sets completos por nivel
    const store = { state: {} };
    const eng = new QuestionEngine(store);
    for (const lv of LEVEL_ORDER) {
      const seenSigs = new Set(); let dupAcross = 0, total = 0, short = 0;
      for (let s = 0; s < 12; s++) {
        const set = eng.buildSet({ level: lv, size: 8 });
        if (set.length < 8) short++;
        const types = set.map(e => e.type).join(',');
        const sigs = set.map(e => eng.signatureOf(e));
        if (new Set(sigs).size !== sigs.length) out.problems.push(lv + ' dup en set');
        sigs.forEach(x => { total++; if (seenSigs.has(x)) dupAcross++; seenSigs.add(x); });
        set.forEach(e => { const b = QG.validate(e); if (b.length) out.problems.push(lv + ' set invalid ' + b.join(',')); });
      }
      out.stats['SETS ' + lv] = 'total ' + total + ', únicas ' + seenSigs.size + ', repetidas entre 12 bloques ' + dupAcross + (short ? ', bloques cortos ' + short : '');
    }
    // 3) por tema
    for (const t of topics) {
      const lv = Object.entries(SYLLABUS_DATA).find(([k, v]) => v.some(x => x.id === t))[0];
      const set = eng.buildSet({ level: lv, topicId: t, size: 8 });
      if (set.length < 8) out.problems.push('tema ' + t + ' solo ' + set.length);
      const kinds = set.map(e => e.type[0]).join('');
      out.stats['TOPIC ' + t] = kinds + ' únicas ' + new Set(set.map(e=>eng.signatureOf(e))).size;
    }
    out.pool = Object.fromEntries(['A1','A2','B1','B2','C1','C2'].map(l => [l, QG.generators.filter(g => g.level === l).reduce((n, g) => n + (g.bank ? g.size : 0), 0) + ' esqueletos curados + ' + QG.generators.filter(g => g.level === l && !g.bank).length + ' generadores']));
    return JSON.stringify(out, null, 1);
  })()`);
  const o = JSON.parse(res);
  console.log('Temas sin generador:', o.uncovered, '| temas desconocidos:', o.unknownTopics);
  console.log('PROBLEMAS:', o.problems.length); o.problems.slice(0, 25).forEach(p => console.log(' -', p));
  console.log('POOL', o.pool);
  Object.entries(o.stats).forEach(([k, v]) => console.log(k.padEnd(34), v));
}
