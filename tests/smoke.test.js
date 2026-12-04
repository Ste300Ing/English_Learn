const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', (e) => errors.push('jsdomError: ' + (e.detail && e.detail.stack || e.message)));
vc.on('error', (m) => errors.push('console.error: ' + m));
const dom = new JSDOM(html.replace(/<script[^>]*src="https?:[^"]*"[^>]*><\/script>/g, '').replace(/<script src="js\/[^"]*"><\/script>/g, ''), { runScripts: 'outside-only', url: 'http://localhost/', pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window;
w.matchMedia = () => ({ matches: false });
w.tailwind = {};
w.speechSynthesis = { cancel() {}, speak() {}, getVoices: () => [], onvoiceschanged: null };
w.SpeechSynthesisUtterance = function () {};
w.lucide = { createIcons() {} };
w.fetch = () => Promise.reject(new Error('offline'));
const scripts = [...html.matchAll(/<script src="(js\/[^"]+)"><\/script>/g)].map((m) => m[1]);
// En un navegador cada <script> comparte el ámbito global léxico; aquí los concatenamos en ese mismo orden
const bundle = scripts.map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n;\n');
w.eval(bundle.replace(/window\.addEventListener\('DOMContentLoaded'[\s\S]*$/, '') + '\n;window.FluentLabApp = FluentLabApp; window.QG = QG;');
(async () => {
  const log = (...a) => console.log(...a);
  const app = new w.FluentLabApp();
  w.fluentLab = app;
  app.switchTab('practice');
  const P = app.practice;
  log('1) set inicial:', P.exercises.map((e) => e.type[0]).join(''), '| únicos:', new Set(P.exercises.map((e) => e.sig)).size);
  // Responder cada ejercicio de forma correcta e incorrecta y comprobar feedback
  const container = w.document.getElementById('view-practice');
  let rightCount = 0;
  for (let i = 0; i < P.exercises.length; i++) {
    P.currentIndex = i;
    const ex = P.exercises[i];
    P.render();
    if (ex.type === 'ABCD') { P.selectOption(ex.correctIndex); await P.submitCurrent(false); }
    else if (ex.type === 'CLOZE') { P.render(); const ins = w.document.querySelectorAll('.cloze-input'); ex.blanks.forEach((b, k) => { ins[k].value = b.answer.split('|')[0].replace(/'/g, '’'); }); await P.submitCurrent(false); }
    else if (ex.type === 'REWRITE') { P.render(); w.document.getElementById('rewrite-input').value = ex.targetEnglish.replace(/'/g, '’').toLowerCase(); await P.submitCurrent(false); }
    else if (ex.type === 'DICTATION') { P.render(); w.document.getElementById('dictation-input').value = ex.audioText.toUpperCase(); await P.submitCurrent(false); }
    const st = P.answers[i];
    if (st && st.isCorrect) rightCount++; else log('   ✗ no se aceptó una respuesta correcta:', ex.type, ex.sig, JSON.stringify(st));
  }
  log('2) respuestas correctas aceptadas:', rightCount, '/', P.exercises.length);
  // Filtros por tipo
  for (const t of ['CLOZE', 'REWRITE', 'DICTATION', 'ABCD', 'ALL']) { P.setFilter(t); log('3) filtro', t.padEnd(9), P.exercises.map((e) => e.type[0]).join(''), 'answers reset:', Object.keys(P.answers).length === 0); }
  // Nuevo bloque y navegación al final
  for (let i = 0; i < 3; i++) { await P.generateNewSet(); }
  log('4) nuevo bloque x3 OK:', P.exercises.length, 'ejercicios; seen sigs:', Object.keys(app.storage.state.questionHistory.seen).length);
  // Enfocar tema del temario
  await P.focusOnTopic('Verbo To Be (Identidad, Edad, Profesión, Estados y Ubicación)', 'A1');
  log('5) foco A1 To Be:', P.exercises.map((e) => e.tag).slice(0, 4).join(' | '));
  // Fallos -> cuaderno -> repaso de errores
  P.currentIndex = 0; P.render(); const e0 = P.exercises[0];
  if (e0.type === 'ABCD') { P.selectOption((e0.correctIndex + 1) % e0.options.length); await P.submitCurrent(false); }
  log('6) cuaderno:', app.storage.state.notebook.length, 'entrada(s); topicId:', app.storage.state.notebook[0] && app.storage.state.notebook[0].topicId);
  P.setFilter('MISTAKES'); await new Promise((r) => setTimeout(r, 50));
  log('   repaso de errores:', P.exercises.length, P.exercises.slice(0,3).map((e)=>e.tag).join(' | '));
  P.setFilter('READING'); await new Promise((r) => setTimeout(r, 80)); log('6b) lectura sin API key:', P.readingArticle ? 'artículo cargado: ' + String(P.readingArticle.title).slice(0,40) : 'SIN ARTÍCULO', '| cargando:', P.isLoading);
  // Constructor de sintaxis
  app.setLevel('B2'); app.syntax.open();
  const c1 = app.syntax.current.words.join(' '); app.syntax.chosen = [...app.syntax.current.words]; app.syntax.pool = []; app.syntax.verify();
  log('7) sintaxis:', c1, '=>', app.syntax.feedback);
  const seen = new Set(); for (let i = 0; i < 20; i++) { app.syntax.next(); seen.add(app.syntax.current.words.join(' ')); } log('   20 retos, únicos:', seen.size);
  // Test de nivel
  app.placement.start(); log('8) test de nivel:', app.placement.questions.length, 'preguntas; ejemplo:', JSON.stringify(app.placement.questions[20].q).slice(0, 70));
  // Cambiar de nivel y render de todas las pestañas
  for (const lv of ['A1','A2','B1','B2','C1','C2']) { app.setLevel(lv); }
  for (const tab of ['syllabus','practice','voice','notebook']) { app.switchTab(tab); }
  log('9) errores de ejecución:', errors.length); errors.slice(0, 10).forEach((e) => log('  -', e));
})().catch((e) => { console.error('FALLO', e); process.exit(1); });
