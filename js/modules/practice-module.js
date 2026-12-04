class PracticeModule {
    constructor(app) {
        this.app = app;
        this.filterType = 'ALL';
        this.focusedTopic = null;
        this.exercises = [];
        this.currentIndex = 0;
        this.answers = {};
        this.hintsShown = {};
        this.isLoading = false;
        this.timedMode = false;
        this.timeLeft = 30;
        this.timerInterval = null;
        this.engine = new QuestionEngine(app.storage);
        this.focusedTopicId = null;
        this.readingArticle = null;
        this.readingAnswers = {};
        this.loadDefaultSet(false);
    }

    findTopicMetadata(topicTitle, level) {
        const list = SYLLABUS_DATA[level] || [];
        const exact = list.find((t) => t.title.toLowerCase() === String(topicTitle || '').toLowerCase());
        if (exact) return exact;
        const partial = list.find((t) => t.title.toLowerCase().includes(String(topicTitle || '').toLowerCase().slice(0, 18)));
        return partial || null;
    }

    /** Baraja ejercicios externos (IA / curados). Los del motor ya vienen barajados. */
    shuffleExerciseOptions(ex) {
        return this.engine.shuffleAbcd(ex);
    }

    loadDefaultSet(shouldRender = true) {
        const level = this.app.storage.state.level;
        this.exercises = this.engine.buildSet({ level, size: 8 });
        this.currentIndex = 0;
        this.answers = {};
        this.hintsShown = {};
        this.focusedTopic = null;
        this.focusedTopicId = null;
        this.resetTimer();
        if (shouldRender) {
            this.render();
            if (window.lucide) lucide.createIcons();
        }
    }

    setFilter(type) {
        this.filterType = type;
        this.currentIndex = 0;
        this.answers = {};       // las respuestas se guardan por posición: al cambiar de lista hay que limpiarlas
        this.hintsShown = {};
        if (type === 'READING') {
            this.loadReadingArticle();
            return;
        }
        if (type === 'MISTAKES') {
            this.generateMistakesSet();
            return;
        }
        // El motor construye un bloque nuevo del tipo pedido (instantáneo, sin repetir)
        const level = this.app.storage.state.level;
        this.exercises = this.engine.buildSet({ level, size: 8, type, topicId: this.focusedTopicId });
        this.resetTimer();
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    toggleTimedMode() {
        this.timedMode = !this.timedMode;
        this.resetTimer();
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    resetTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        if (!this.timedMode || this.filterType === 'READING') return;
        this.timeLeft = 30;
        this.timerInterval = setInterval(() => {
            const list = this.getFilteredExercises();
            const current = list[this.currentIndex];
            if (!current || this.answers[this.currentIndex]?.submitted) {
                clearInterval(this.timerInterval);
                return;
            }
            this.timeLeft -= 1;
            const badge = document.getElementById('practice-timer-badge');
            if (badge) badge.textContent = `${this.timeLeft}s`;
            if (this.timeLeft <= 0) {
                clearInterval(this.timerInterval);
                this.submitCurrent(true);
            }
        }, 1000);
    }

    getFilteredExercises() {
        if (this.filterType === 'ALL' || this.filterType === 'MISTAKES' || this.filterType === 'READING') {
            return this.exercises;
        }
        const list = this.exercises.filter((e) => e.type === this.filterType);
        return list.length ? list : this.exercises;
    }

    async focusOnTopic(topicTitle, level = null) {
        if (level && LEVEL_ORDER.includes(level)) {
            this.app.storage.state.level = level;
            this.app.storage.save();
            this.app.updateHeaderUI();
        }
        this.focusedTopic = topicTitle;
        const meta = this.findTopicMetadata(topicTitle, this.app.storage.state.level);
        this.focusedTopicId = meta ? meta.id : null;
        this.filterType = 'ALL';
        await this.generateNewSet(topicTitle);
    }

    async generateMistakesSet() {
        const nb = this.app.storage.state.notebook || [];
        if (nb.length === 0) {
            this.app.showToast('Aún no tienes fallos guardados en tu Cuaderno SRS.');
            this.filterType = 'ALL';
            this.render();
            return;
        }
        const sampleTopics = nb.slice(0, 5).map((item) => `${item.topic}: "${item.prompt}" -> "${item.correction}"`).join('; ');
        await this.generateNewSet(`Repaso específico de mis errores previos (${sampleTopics})`);
    }

    /** IDs de temas de los errores guardados en el cuaderno (para repasar justo lo que fallas). */
    mistakeTopicIds() {
        const nb = this.app.storage.state.notebook || [];
        return [...new Set(nb.map((c) => c.topicId).filter(Boolean))];
    }

    /**
     * Genera un bloque nuevo.
     * - Sin API key: usa el motor local (instantáneo, sin repetir preguntas).
     * - Con API key: pide un bloque a la IA, lo VALIDA y lo completa con el motor si faltan ejercicios.
     */
    async generateNewSet(customTopic = null) {
        const level = this.app.storage.state.level;
        const topic = customTopic || this.focusedTopic;
        const meta = topic ? this.findTopicMetadata(topic, level) : null;
        const topicId = meta ? meta.id : (this.focusedTopicId || null);
        const type = ['ABCD', 'CLOZE', 'REWRITE', 'DICTATION'].includes(this.filterType) ? this.filterType : 'ALL';
        const mistakeIds = this.filterType === 'MISTAKES' ? this.mistakeTopicIds() : [];
        const size = 8;

        let aiList = [];
        if (this.app.gemini.hasKey()) {
            this.isLoading = true;
            this.render();
            if (window.lucide) lucide.createIcons();
            aiList = await this.requestAiExercises({ level, topic, meta, type });
            this.isLoading = false;
        }

        const local = this.engine.buildSet({
            level, size: Math.max(0, size - aiList.length), type, topicId,
            topicIds: mistakeIds.length ? mistakeIds : undefined
        });
        this.engine.remember(aiList);
        this.exercises = [...aiList, ...local];
        this.currentIndex = 0;
        this.answers = {};
        this.hintsShown = {};
        this.resetTimer();
        this.render();
        if (window.lucide) lucide.createIcons();
        this.app.showToast(aiList.length
            ? `Bloque nuevo: ${aiList.length} ejercicios de IA + ${local.length} del motor local.`
            : 'Bloque nuevo generado (sin repetir tus preguntas anteriores).');
    }

    /** Pide ejercicios a Gemini y devuelve solo los que pasan la validación y no se han visto. */
    async requestAiExercises({ level, topic, meta, type }) {
        const themes = [
            'hospital y medicina moderna', 'arquitectura sostenible y urbanismo', 'exploración espacial y astronomía',
            'gastronomía internacional y cultura', 'ingeniería de software e inteligencia artificial', 'arte contemporáneo y museos',
            'finanzas personales y emprendimiento', 'biología marina y conservación', 'viajes y transporte', 'deporte y salud'
        ];
        const chosenTheme = QG.rnd.pick(themes);
        const st = this.app.storage.state;
        const recent = (st.aiRecent = Array.isArray(st.aiRecent) ? st.aiRecent : []);
        const avoidList = recent.slice(-24).join(' | ');
        const scope = meta
            ? `TEMA ESTRICTO OBLIGATORIO: "${meta.title}". Fórmula: "${meta.formulaEn}". Regla: "${meta.explanation}". PROHIBIDO usar estructuras de niveles superiores a ${level}.`
            : (topic ? `Enfoque: ${topic}. Nivel CEFR ${level}.` : `Nivel CEFR ${level}. Ambientación temática: ${chosenTheme}.`);
        const mix = type === 'ALL'
            ? `- 2 preguntas tipo "ABCD" (con passage corto, question, 4 options, correctIndex 0, distractorReasons con 4 explicaciones en español y explanation).
- 2 preguntas tipo "CLOZE" (con instruction en español, template usando ___ para cada hueco, blanks con {answer, hint} y explanation).
- 1 pregunta tipo "REWRITE" (con promptEs en español, targetEnglish, keyPoints en minúsculas y explanation).`
            : `- 5 preguntas, todas de tipo "${type}", con el esquema habitual de ese tipo.`;
        const prompt = `Genera un bloque de 5 ejercicios inéditos de inglés calibrados estrictamente al nivel ${level}.
${scope}
REGLAS DE VARIEDAD: cada ejercicio debe trabajar una situación gramatical DISTINTA, con contexto y vocabulario distintos. Los distractores deben ser errores reales y plausibles de hispanohablantes (no simples cambios de orden ni de nombres). Ninguna opción repetida.
NO repitas ni parafrasees estos enunciados previos: [${avoidList}].
Incluye exactamente:
${mix}
Devuelve únicamente un JSON array válido con esos 5 objetos. Cada objeto lleva "type", "tag" y "explanation".`;

        const schema = {
            type: 'ARRAY',
            items: {
                type: 'OBJECT',
                properties: {
                    type: { type: 'STRING' }, tag: { type: 'STRING' }, passage: { type: 'STRING' }, question: { type: 'STRING' },
                    options: { type: 'ARRAY', items: { type: 'STRING' } }, correctIndex: { type: 'INTEGER' },
                    distractorReasons: { type: 'ARRAY', items: { type: 'STRING' } },
                    instruction: { type: 'STRING' }, template: { type: 'STRING' },
                    blanks: { type: 'ARRAY', items: { type: 'OBJECT', properties: { answer: { type: 'STRING' }, hint: { type: 'STRING' } } } },
                    promptEs: { type: 'STRING' }, targetEnglish: { type: 'STRING' },
                    keyPoints: { type: 'ARRAY', items: { type: 'STRING' } }, explanation: { type: 'STRING' }
                },
                required: ['type', 'tag', 'explanation']
            }
        };

        const raw = await this.app.gemini.generateJson(prompt, schema);
        if (!Array.isArray(raw)) return [];
        const ok = [];
        raw.forEach((ex) => {
            if (!ex || QG.validate(ex).length) return;                       // estructura inválida / opciones repetidas
            const norm = this.engine.shuffleAbcd(ex);
            const sig = this.engine.signatureOf(norm);
            if (this.engine.history.has(sig) || ok.some((o) => this.engine.signatureOf(o) === sig)) return;  // ya visto
            ok.push({ ...norm, sig });
            recent.push(String(norm.question || norm.template || norm.promptEs || '').slice(0, 70));
        });
        st.aiRecent = recent.slice(-40);
        this.app.storage.save();
        return ok.length >= 2 ? ok : [];
    }

    selectOption(optIdx) {
        if (this.answers[this.currentIndex]?.submitted) return;
        this.answers[this.currentIndex] = { selected: optIdx, submitted: false };
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    revealHint() {
        const cur = this.hintsShown[this.currentIndex] || 0;
        if (cur < 2) {
            this.hintsShown[this.currentIndex] = cur + 1;
            this.render();
            if (window.lucide) lucide.createIcons();
        }
    }

    async submitCurrent(timedOut = false) {
        const list = this.getFilteredExercises();
        const ex = list[this.currentIndex];
        if (!ex || this.answers[this.currentIndex]?.submitted) return;

        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }

        let isCorrect = false;
        let feedbackMsg = ex.explanation || '';
        let userResponseSummary = '';
        let expectedSummary = '';

        if (ex.type === 'ABCD') {
            const sel = this.answers[this.currentIndex]?.selected;
            if (!timedOut && (sel === undefined || sel === null)) {
                this.app.showToast('Selecciona una opción (A, B, C o D) antes de comprobar.');
                return;
            }
            isCorrect = !timedOut && sel === ex.correctIndex;
            userResponseSummary = timedOut ? '(Tiempo agotado)' : (ex.options[sel] || '');
            expectedSummary = ex.options[ex.correctIndex] || '';
            if (!isCorrect && !timedOut && ex.distractorReasons && ex.distractorReasons[sel]) {
                feedbackMsg = `${ex.distractorReasons[sel]} ${ex.explanation}`;
            } else if (isCorrect && ex.distractorReasons && ex.distractorReasons[sel]) {
                feedbackMsg = ex.distractorReasons[sel];
            }
        } else if (ex.type === 'CLOZE') {
            const inputs = Array.from(document.querySelectorAll('.cloze-input'));
            const userVals = inputs.map((inp) => inp.value.trim());
            if (!timedOut && userVals.some((v) => !v)) {
                this.app.showToast('Completa todos los espacios en blanco antes de comprobar.');
                return;
            }
            let allMatch = !timedOut;
            ex.blanks.forEach((b, idx) => {
                if (!QG.check.matchesAny(userVals[idx] || '', b.answer)) allMatch = false;
            });
            isCorrect = allMatch;
            userResponseSummary = userVals.join(' / ') || '(Sin respuesta)';
            expectedSummary = ex.blanks.map((b) => b.answer.split('|')[0]).join(' / ');
            this.answers[this.currentIndex] = { values: userVals };
        } else if (ex.type === 'REWRITE') {
            const ta = document.getElementById('rewrite-input');
            const val = (ta ? ta.value : '').trim();
            if (!timedOut && !val) {
                this.app.showToast('Escribe tu oración en inglés antes de verificar.');
                return;
            }
            userResponseSummary = val || '(Sin respuesta)';
            expectedSummary = ex.targetEnglish;
            this.answers[this.currentIndex] = { text: val };

            if (!timedOut && val) {
                // 1) Coincidencia exacta con el modelo o alternativas (tolera ’ / ', mayúsculas y contracciones)
                const exact = QG.check.equal(val, ex.targetEnglish) || (ex.accepted || []).some((x) => QG.check.equal(val, x));
                // 2) Palabras clave (solo en traducciones libres, no en "corrige el error")
                const hitKeys = !ex.strict && QG.check.containsAll(val, ex.keyPoints);
                if (exact || hitKeys) {
                    isCorrect = true;
                } else if (this.app.gemini.hasKey()) {
                    // 3) Evaluación semántica con IA para aceptar paráfrasis válidas
                    const evalPrompt = `Evaluate this English student translation/rewrite for CEFR ${this.app.storage.state.level}.
Spanish prompt: "${ex.promptEs}"
Reference answer: "${ex.targetEnglish}"
Student answer: "${val}"
Return JSON: {"isCorrect": boolean, "feedbackEs": "concise explanation in Spanish"}.`;
                    const aiEval = await this.app.gemini.generateJson(evalPrompt, {
                        type: 'OBJECT',
                        properties: { isCorrect: { type: 'BOOLEAN' }, feedbackEs: { type: 'STRING' } },
                        required: ['isCorrect', 'feedbackEs']
                    });
                    if (aiEval && typeof aiEval.isCorrect === 'boolean') {
                        isCorrect = aiEval.isCorrect;
                        feedbackMsg = `${aiEval.feedbackEs} (Modelo: "${ex.targetEnglish}")`;
                    }
                } else {
                    feedbackMsg = `Respuesta modelo: "${ex.targetEnglish}". ${ex.explanation || ''}`.trim();
                }
            }
        } else if (ex.type === 'DICTATION') {
            const inp = document.getElementById('dictation-input');
            const val = (inp ? inp.value : '').trim();
            if (!timedOut && !val) {
                this.app.showToast('Escribe lo que escuchaste antes de comprobar.');
                return;
            }
            isCorrect = !timedOut && QG.check.equal(val, ex.audioText);
            userResponseSummary = val || '(Sin respuesta)';
            expectedSummary = ex.audioText;
            this.answers[this.currentIndex] = { text: val };
        }

        this.answers[this.currentIndex] = {
            ...(this.answers[this.currentIndex] || {}),
            submitted: true,
            isCorrect,
            feedbackMsg,
            userResponseSummary,
            expectedSummary
        };

        if (isCorrect) {
            const skillKey = ex.type === 'DICTATION' ? 'listening' : (ex.type === 'REWRITE' ? 'speaking' : 'grammar');
            this.app.awardXp(20, skillKey);
        } else {
            this.app.addNotebookEntry({
                topic: ex.tag || this.focusedTopic || `Práctica ${this.app.storage.state.level}`,
                prompt: ex.question || ex.template || ex.promptEs || ex.audioText || 'Ejercicio',
                userAttempt: userResponseSummary,
                correction: expectedSummary,
                explanation: feedbackMsg || ex.explanation || '',
                topicId: ex.topic || null
            });
        }

        this.render();
        if (window.lucide) lucide.createIcons();
    }

    prevQuestion() {
        if (this.currentIndex > 0) {
            this.currentIndex -= 1;
            this.resetTimer();
            this.render();
            if (window.lucide) lucide.createIcons();
        }
    }

    nextQuestion() {
        const list = this.getFilteredExercises();
        if (this.currentIndex < list.length - 1) {
            this.currentIndex += 1;
            this.resetTimer();
            this.render();
            if (window.lucide) lucide.createIcons();
        } else {
            this.generateNewSet();
        }
    }

    async loadReadingArticle() {
        const level = this.app.storage.state.level;
        this.isLoading = true;
        this.render();
        if (window.lucide) lucide.createIcons();

        const prompt = `Create a short, engaging English reading comprehension article calibrated to CEFR level ${level} (110-150 words).
Return JSON with: title, text, glossary (array of 3 {term, es}), and questions (array of 3 {q, options (4 strings), correct (0-3), explanationEs}).`;

        const schema = {
            type: 'OBJECT',
            properties: {
                title: { type: 'STRING' },
                text: { type: 'STRING' },
                glossary: {
                    type: 'ARRAY',
                    items: {
                        type: 'OBJECT',
                        properties: { term: { type: 'STRING' }, es: { type: 'STRING' } }
                    }
                },
                questions: {
                    type: 'ARRAY',
                    items: {
                        type: 'OBJECT',
                        properties: {
                            q: { type: 'STRING' },
                            options: { type: 'ARRAY', items: { type: 'STRING' } },
                            correct: { type: 'INTEGER' },
                            explanationEs: { type: 'STRING' }
                        }
                    }
                }
            },
            required: ['title', 'text', 'glossary', 'questions']
        };

        const aiArt = await this.app.gemini.generateJson(prompt, schema);
        this.isLoading = false;
        this.readingAnswers = {};

        if (aiArt && aiArt.title && Array.isArray(aiArt.questions)) {
            this.readingArticle = aiArt;
        } else {
            this.readingArticle = {
                title: `Urban Micro-Libraries and Community Reading (${level})`,
                text: 'In several cities across Latin America and Europe, small wooden book-exchange cabinets have appeared in neighborhood parks and transit plazas. Unlike traditional libraries that require membership cards and strict return schedules, these micro-libraries operate entirely on mutual trust: residents leave a book they have already finished and borrow another title that sparks their curiosity. Urban sociologists note that such initiatives not only promote sustainable reuse of printed literature, but also foster spontaneous conversations among neighbors who might otherwise never interact.',
                glossary: [
                    { term: 'mutual trust', es: 'confianza mutua' },
                    { term: 'sparks their curiosity', es: 'despierta su curiosidad' },
                    { term: 'foster', es: 'fomentar / promover' }
                ],
                questions: [
                    {
                        q: 'How do urban micro-libraries differ from traditional libraries?',
                        options: [
                            'They rely on mutual trust without membership cards or return deadlines.',
                            'They charge a monthly fee for every borrowed book.',
                            'They only distribute digital audiobooks.',
                            'They are exclusively located inside university campuses.'
                        ],
                        correct: 0,
                        explanationEs: 'El texto señala que funcionan por confianza mutua sin carnés ni plazos estrictos.'
                    },
                    {
                        q: 'What social benefit do urban sociologists highlight?',
                        options: [
                            'They encourage spontaneous conversations between neighbors.',
                            'They replace all public schools in the area.',
                            'They reduce subway ticket prices.',
                            'They eliminate the need for printed books.'
                        ],
                        correct: 0,
                        explanationEs: 'Fomentan conversaciones espontáneas entre vecinos que de otro modo no interactuarían.'
                    }
                ]
            };
        }
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    answerReadingQuestion(qIdx, optIdx) {
        if (this.readingAnswers[qIdx] !== undefined) return;
        this.readingAnswers[qIdx] = optIdx;
        const q = this.readingArticle?.questions?.[qIdx];
        if (q && optIdx === q.correct) {
            this.app.awardXp(20, 'reading');
        }
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    render() {
        const container = document.getElementById('view-practice');
        if (!container) return;

        const level = this.app.storage.state.level;
        const mistakesCount = (this.app.storage.state.notebook || []).length;
        const modalities = [
            { id: 'ALL', label: 'Mixto (Todos)' },
            { id: 'ABCD', label: 'ABCD Lectura' },
            { id: 'CLOZE', label: 'Cloze (Huecos)' },
            { id: 'REWRITE', label: 'Reescritura' },
            { id: 'DICTATION', label: 'Dictado' },
            { id: 'READING', label: 'Lectura IA' },
            { id: 'MISTAKES', label: `Mis Fallos (${mistakesCount})` }
        ];

        if (this.isLoading) {
            container.innerHTML = `
                <div class="glass-panel rounded-2xl p-10 text-center space-y-3">
                    <div class="w-10 h-10 mx-auto rounded-full border-4 border-brand-500 border-t-transparent animate-spin"></div>
                    <h3 class="text-base font-extrabold text-slate-900 dark:text-white">Generando ejercicios inéditos calibrados a nivel ${level}...</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400">Aplicando coherencia gramatical estricta sin repetir enunciados previos.</p>
                </div>
            `;
            return;
        }

        // Vista de Lectura Inmersiva IA
        if (this.filterType === 'READING' && this.readingArticle) {
            const art = this.readingArticle;
            container.innerHTML = `
                <div class="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex flex-wrap items-center gap-1.5">
                            ${modalities.map((m) => `
                                <button data-action="practice-filter" data-type="${m.id}"
                                    class="min-h-[34px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${this.filterType === m.id
                                        ? 'bg-brand-600 text-white dark:bg-brand-500 dark:text-slate-950'
                                        : 'bg-stone-100 hover:bg-stone-200 text-slate-700 dark:bg-slate-900 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}">
                                    ${DomHelper.escapeHtml(m.label)}
                                </button>
                            `).join('')}
                        </div>
                        <button data-action="practice-new-reading" class="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white text-xs font-extrabold">
                            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                            <span>Nuevo artículo ${level}</span>
                        </button>
                    </div>
                </div>

                <div class="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                        <div>
                            <span class="text-xs font-mono font-bold text-brand-700 dark:text-brand-300">Comprensión Lectora & Audio · Nivel ${level}</span>
                            <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">${DomHelper.escapeHtml(art.title)}</h3>
                        </div>
                        <button data-action="speak-text" data-text="${DomHelper.escapeHtml(art.text)}"
                            class="min-h-[38px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 dark:bg-brand-500/20 text-brand-800 dark:text-brand-200 border border-brand-200 dark:border-brand-500/35 text-xs font-extrabold shrink-0">
                            <i data-lucide="volume-2" class="w-4 h-4"></i>
                            <span>Escuchar narración completa</span>
                        </button>
                    </div>

                    <p class="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">${DomHelper.makeClickableText(art.text)}</p>

                    ${Array.isArray(art.glossary) && art.glossary.length ? `
                        <div class="flex flex-wrap items-center gap-2 pt-2">
                            <span class="text-xs font-bold text-slate-500">Vocabulario clave:</span>
                            ${art.glossary.map((g) => `
                                <span class="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-slate-800 text-xs">
                                    <strong class="text-slate-900 dark:text-white">${DomHelper.escapeHtml(g.term)}</strong>:
                                    <span class="text-slate-600 dark:text-slate-300">${DomHelper.escapeHtml(g.es)}</span>
                                </span>
                            `).join('')}
                        </div>
                    ` : ''}

                    <div class="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">Preguntas de comprensión</h4>
                        ${art.questions.map((q, qIdx) => {
                            const chosen = this.readingAnswers[qIdx];
                            const answered = chosen !== undefined;
                            return `
                                <div class="rounded-xl p-4 bg-stone-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-2.5">
                                    <p class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">${qIdx + 1}. ${DomHelper.escapeHtml(q.q)}</p>
                                    <div class="grid grid-cols-1 gap-2">
                                        ${q.options.map((opt, oIdx) => {
                                            let cls = 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-brand-400';
                                            if (answered) {
                                                if (oIdx === q.correct) cls = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                                                else if (oIdx === chosen) cls = 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                                            }
                                            return `
                                                <button data-action="reading-answer" data-q="${qIdx}" data-opt="${oIdx}"
                                                    class="w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all ${cls}">
                                                    ${DomHelper.escapeHtml(opt)}
                                                </button>
                                            `;
                                        }).join('')}
                                    </div>
                                    ${answered ? `<p class="text-xs text-slate-600 dark:text-slate-300 pt-1">${DomHelper.escapeHtml(q.explanationEs || '')}</p>` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
            return;
        }

        const list = this.getFilteredExercises();
        if (this.currentIndex >= list.length) this.currentIndex = 0;
        const ex = list[this.currentIndex];
        const state = this.answers[this.currentIndex] || {};
        const hintLevel = this.hintsShown[this.currentIndex] || 0;

        // Renderizado dinámico de huecos Cloze con etiqueta numerada debajo
        let clozeHtml = '';
        if (ex && ex.type === 'CLOZE') {
            let blankCursor = 0;
            clozeHtml = DomHelper.escapeHtml(ex.template).replace(/___/g, () => {
                const idx = blankCursor++;
                const blankMeta = ex.blanks[idx] || { answer: '', hint: '' };
                const savedVal = (state.values && state.values[idx]) ? state.values[idx] : '';
                const charWidth = Math.max(10, Math.min(26, (blankMeta.answer.split('|')[0].length + 4)));
                return `
                    <span class="inline-flex flex-col items-center align-middle mx-1 my-1">
                        <input type="text" class="cloze-input" style="width: ${charWidth}ch;"
                            value="${DomHelper.escapeHtml(savedVal)}"
                            ${state.submitted ? 'disabled' : ''}
                            aria-label="Espacio ${idx + 1}" />
                        <span class="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">#${idx + 1}${hintLevel >= 1 && blankMeta.hint ? ` · ${DomHelper.escapeHtml(blankMeta.hint)}` : ''}</span>
                    </span>
                `;
            });
        }

        container.innerHTML = `
            <!-- Barra Superior de Modalidades y Controles -->
            <div class="glass-panel rounded-2xl p-4 sm:p-5 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-1.5">
                        ${modalities.map((m) => `
                            <button data-action="practice-filter" data-type="${m.id}"
                                class="min-h-[34px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${this.filterType === m.id
                                    ? 'bg-brand-600 text-white dark:bg-brand-500 dark:text-slate-950 shadow-sm'
                                    : 'bg-stone-100 hover:bg-stone-200 text-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}">
                                ${DomHelper.escapeHtml(m.label)}
                            </button>
                        `).join('')}
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <button data-action="practice-toggle-timer"
                            class="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${this.timedMode
                                ? 'bg-amber-100 border-amber-300 text-amber-900 dark:bg-amber-500/20 dark:border-amber-500/40 dark:text-amber-200'
                                : 'bg-stone-100 border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'}">
                            <i data-lucide="timer" class="w-3.5 h-3.5"></i>
                            <span>Modo 30s: ${this.timedMode ? 'ON' : 'OFF'}</span>
                        </button>

                        <button data-action="practice-new-set"
                            class="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-400 text-white dark:text-slate-950 text-xs font-extrabold shadow-sm transition-all">
                            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                            <span>Nuevo bloque</span>
                        </button>
                    </div>
                </div>

                ${this.focusedTopic ? `
                    <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-accent-50 dark:bg-accent-500/15 border border-accent-200 dark:border-accent-500/30 text-xs">
                        <span class="font-bold text-accent-800 dark:text-accent-200">Enfoque activo: ${DomHelper.escapeHtml(this.focusedTopic)}</span>
                        <button data-action="practice-clear-focus" class="text-accent-700 dark:text-accent-300 underline font-bold">Volver a práctica general</button>
                    </div>
                ` : ''}
            </div>

            <!-- Tarjeta del Ejercicio Activo -->
            ${ex ? `
                <div class="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
                    <!-- Cabecera de Progreso -->
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-brand-50 text-brand-800 dark:bg-brand-500/15 dark:text-brand-300 border border-brand-200/80 dark:border-brand-500/30">
                            ${DomHelper.escapeHtml(ex.tag || `${ex.type} · ${level}`)}
                        </span>
                        <div class="flex items-center gap-2">
                            ${this.timedMode && !state.submitted ? `
                                <span id="practice-timer-badge" class="px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200">${this.timeLeft}s</span>
                            ` : ''}
                            <span class="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">Pregunta ${this.currentIndex + 1} de ${list.length}</span>
                        </div>
                    </div>

                    <!-- Contenido según tipo de ejercicio -->
                    ${ex.type === 'ABCD' ? `
                        ${ex.passage ? `
                            <div class="rounded-xl p-4 bg-stone-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
                                <p class="text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-200 leading-relaxed">${DomHelper.makeClickableText(ex.passage)}</p>
                                <button data-action="speak-text" data-text="${DomHelper.escapeHtml(ex.passage)}" title="Escuchar texto"
                                    class="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-brand-700 dark:text-brand-300 shrink-0">
                                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                                </button>
                            </div>
                        ` : ''}

                        <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">${DomHelper.escapeHtml(ex.question)}</h3>

                        <div class="space-y-2.5">
                            ${ex.options.map((opt, idx) => {
                                const letters = ['A', 'B', 'C', 'D'];
                                const isSelected = state.selected === idx;
                                let cardStyle = 'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 hover:border-brand-400';
                                if (state.submitted) {
                                    if (idx === ex.correctIndex) {
                                        cardStyle = 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-100';
                                    } else if (isSelected) {
                                        cardStyle = 'bg-rose-50/90 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-100';
                                    }
                                } else if (isSelected) {
                                    cardStyle = 'bg-brand-50/80 dark:bg-brand-500/15 border-brand-500 ring-1 ring-brand-500';
                                }
                                return `
                                    <button data-action="practice-select-opt" data-idx="${idx}"
                                        class="w-full text-left p-3.5 rounded-xl border transition-all flex items-center gap-3 ${cardStyle}">
                                        <span class="w-7 h-7 rounded-lg font-mono text-xs font-extrabold flex items-center justify-center shrink-0 ${isSelected || (state.submitted && idx === ex.correctIndex)
                                            ? 'bg-brand-600 text-white dark:bg-brand-500 dark:text-slate-950'
                                            : 'bg-stone-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}">${letters[idx]}</span>
                                        <span class="text-xs sm:text-sm font-medium">${DomHelper.escapeHtml(opt)}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                        <p class="text-[11px] font-mono text-slate-500 dark:text-slate-400">Atajo: teclas A–D (o 1–4) para elegir y Enter para comprobar/avanzar.</p>
                    ` : ''}

                    ${ex.type === 'CLOZE' ? `
                        <div class="space-y-3">
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">${DomHelper.escapeHtml(ex.instruction)}</h3>
                                ${!state.submitted ? `
                                    <button data-action="practice-hint" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-500/35 text-xs font-bold">
                                        <i data-lucide="lightbulb" class="w-3.5 h-3.5"></i>
                                        <span>Pista (${hintLevel}/2)</span>
                                    </button>
                                ` : ''}
                            </div>
                            <div class="rounded-xl p-4 sm:p-5 bg-stone-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-sm sm:text-base leading-loose text-slate-900 dark:text-slate-100">
                                ${clozeHtml}
                            </div>
                            ${hintLevel >= 2 ? `
                                <p class="text-xs text-amber-800 dark:text-amber-200 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/30 rounded-xl p-3">
                                    Pista estructural: ${DomHelper.escapeHtml(ex.explanation)}
                                </p>
                            ` : ''}
                        </div>
                    ` : ''}

                    ${ex.type === 'REWRITE' ? `
                        <div class="space-y-3">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Producción escrita en inglés</span>
                                ${!state.submitted ? `
                                    <button data-action="practice-hint" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-500/35 text-xs font-bold">
                                        <i data-lucide="lightbulb" class="w-3.5 h-3.5"></i>
                                        <span>Pista (${hintLevel}/2)</span>
                                    </button>
                                ` : ''}
                            </div>
                            <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">${DomHelper.escapeHtml(ex.promptEs)}</h3>

                            ${hintLevel >= 1 ? `
                                <div class="rounded-xl p-3 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                                    <div><strong>Palabras clave sugeridas:</strong> ${(ex.keyPoints || []).map((k) => DomHelper.escapeHtml(k)).join(' · ')}</div>
                                    ${hintLevel >= 2 ? `<div><strong>Inicio guía:</strong> "${DomHelper.escapeHtml(ex.targetEnglish.split(' ').slice(0, 3).join(' '))}..."</div>` : ''}
                                </div>
                            ` : ''}

                            <textarea id="rewrite-input" rows="3" ${state.submitted ? 'disabled' : ''}
                                placeholder="Escribe aquí tu oración completa en inglés..."
                                class="w-full p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-500">${DomHelper.escapeHtml(state.text || '')}</textarea>
                        </div>
                    ` : ''}

                    ${ex.type === 'DICTATION' ? `
                        <div class="space-y-4">
                            <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">Dictado Auditivo: escucha la frase y transcríbela con exactitud</h3>
                            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">${DomHelper.escapeHtml(ex.hintEs || 'Pulsa el botón para escuchar la locución.')}</p>
                            <div class="flex flex-wrap items-center gap-2.5">
                                <button data-action="speak-text" data-text="${DomHelper.escapeHtml(ex.audioText)}" data-rate="1.0"
                                    class="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold">
                                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                                    <span>Escuchar (1.0x Normal)</span>
                                </button>
                                <button data-action="speak-text" data-text="${DomHelper.escapeHtml(ex.audioText)}" data-rate="0.72"
                                    class="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold">
                                    <i data-lucide="snail" class="w-4 h-4 text-amber-500"></i>
                                    <span>Escuchar lento (0.72x)</span>
                                </button>
                            </div>
                            <input type="text" id="dictation-input" ${state.submitted ? 'disabled' : ''}
                                value="${DomHelper.escapeHtml(state.text || '')}"
                                placeholder="Escribe exactamente lo que escuchas..."
                                class="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-500" />
                        </div>
                    ` : ''}

                    <!-- Retroalimentación tras comprobar -->
                    ${state.submitted ? `
                        <div class="rounded-xl p-4 border ${state.isCorrect
                            ? 'bg-emerald-50/90 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-500/40 text-emerald-950 dark:text-emerald-100'
                            : 'bg-rose-50/90 dark:bg-rose-950/35 border-rose-300 dark:border-rose-500/40 text-rose-950 dark:text-rose-100'} space-y-2">
                            <div class="flex items-center justify-between gap-2">
                                <span class="inline-flex items-center gap-1.5 text-sm font-extrabold">
                                    <i data-lucide="${state.isCorrect ? 'check-circle-2' : 'alert-circle'}" class="w-4 h-4"></i>
                                    <span>${state.isCorrect ? 'Excelente (+20 XP)' : 'Revisión necesaria (Guardado en Cuaderno SRS)'}</span>
                                </span>
                                <button data-action="speak-text" data-text="${DomHelper.escapeHtml(state.expectedSummary)}"
                                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-900 text-xs font-bold border border-slate-200 dark:border-slate-700">
                                    <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                                    <span>Oír respuesta</span>
                                </button>
                            </div>
                            ${!state.isCorrect ? `
                                <p class="text-xs font-mono"><strong>Respuesta esperada:</strong> ${DomHelper.escapeHtml(state.expectedSummary)}</p>
                            ` : ''}
                            <p class="text-xs sm:text-sm leading-relaxed">${DomHelper.escapeHtml(state.feedbackMsg)}</p>
                        </div>
                    ` : ''}

                    <!-- Botonera de Navegación -->
                    <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <button data-action="practice-prev" ${this.currentIndex === 0 ? 'disabled' : ''}
                            class="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold disabled:opacity-40">
                            <i data-lucide="arrow-left" class="w-4 h-4"></i>
                            <span>Anterior</span>
                        </button>

                        ${!state.submitted ? `
                            <button data-action="practice-submit"
                                class="min-h-[42px] inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold shadow-sm">
                                <i data-lucide="check" class="w-4 h-4"></i>
                                <span>Comprobar respuesta</span>
                            </button>
                        ` : `
                            <button data-action="practice-next"
                                class="min-h-[42px] inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-accent-600 hover:bg-accent-700 text-white text-xs sm:text-sm font-extrabold shadow-sm">
                                <span>${this.currentIndex < list.length - 1 ? 'Siguiente ejercicio' : 'Generar siguiente bloque'}</span>
                                <i data-lucide="arrow-right" class="w-4 h-4"></i>
                            </button>
                        `}
                    </div>
                </div>
            ` : ''}
        `;
    }
}

