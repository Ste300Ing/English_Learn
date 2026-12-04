class FluentLabApp {
    constructor() {
        this.storage = new AppStorage();
        this.gemini = new GeminiService(this.storage);
        this.speech = new SpeechService();
        this.lexicon = new LexiconInspector(this.storage, this.gemini, this.speech);

        this.activeTab = 'syllabus';
        this.syllabus = new SyllabusModule(this);
        this.practice = new PracticeModule(this);
        this.voice = new VoiceTutorModule(this);
        this.notebook = new NotebookModule(this);
        this.placement = new PlacementTestModule(this);
        this.verbs = new VerbsExplorerModule(this);
        this.syntax = new SyntaxBuilderModule(this);
        this.skills = new SkillsDashboardModule(this);
        this.aiSettings = new AiSettingsModule(this);

        this.applyTheme();
        this.updateHeaderUI();
        this.switchTab('syllabus');
        this.bindGlobalEvents();
    }

    applyTheme() {
        const isDark = this.storage.state.theme === 'dark';
        document.documentElement.classList.toggle('dark', isDark);
        const btn = document.getElementById('theme-toggle-btn');
        if (btn) {
            btn.innerHTML = isDark
                ? `<i data-lucide="sun" class="w-3.5 h-3.5 text-amber-400"></i><span class="hidden md:inline">Modo Claro</span>`
                : `<i data-lucide="moon" class="w-3.5 h-3.5 text-slate-700"></i><span class="hidden md:inline">Modo Oscuro</span>`;
        }
    }

    toggleTheme() {
        this.storage.state.theme = this.storage.state.theme === 'dark' ? 'light' : 'dark';
        this.storage.save();
        this.applyTheme();
        if (window.lucide) lucide.createIcons();
    }

    setLevel(level) {
        if (!LEVEL_ORDER.includes(level)) return;
        this.storage.state.level = level;
        this.storage.save();
        this.updateHeaderUI();
        this.syllabus.selectedModule = 'ALL';
        this.practice.loadDefaultSet(false);
        this.renderActiveView();
        this.showToast(`Nivel CEFR cambiado a ${level}.`);
    }

    updateHeaderUI() {
        const s = this.storage.state;
        const pill = document.getElementById('header-level-pill');
        if (pill) pill.textContent = s.level;

        const streakEl = document.getElementById('header-streak');
        if (streakEl) streakEl.textContent = `${s.streak}d`;

        const xpEl = document.getElementById('header-xp');
        if (xpEl) xpEl.textContent = `${s.dailyXp}/150 XP`;

        const nbBadge = document.getElementById('notebook-badge');
        if (nbBadge) {
            const due = (s.notebook || []).filter((c) => (c.nextReview || 0) <= Date.now() && (c.stage || 0) < 3).length;
            nbBadge.textContent = String(due);
        }

        document.querySelectorAll('.level-btn').forEach((btn) => {
            const active = btn.dataset.level === s.level;
            btn.className = `level-btn min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-mono font-extrabold transition-all ${active
                ? 'bg-brand-600 text-white dark:bg-brand-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`;
        });
    }

    switchTab(tab) {
        this.activeTab = tab;
        const views = ['syllabus', 'practice', 'voice', 'notebook'];
        views.forEach((v) => {
            const el = document.getElementById(`view-${v}`);
            if (el) el.classList.toggle('hidden', v !== tab);
        });

        document.querySelectorAll('.tab-btn').forEach((btn) => {
            const active = btn.dataset.tab === tab;
            btn.className = `tab-btn min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${active
                ? 'bg-brand-600 text-white dark:bg-brand-500 dark:text-slate-950 shadow-sm'
                : 'bg-stone-100 hover:bg-stone-200 text-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}`;
        });

        this.renderActiveView();
    }

    renderActiveView() {
        if (this.activeTab === 'syllabus') this.syllabus.render();
        else if (this.activeTab === 'practice') this.practice.render();
        else if (this.activeTab === 'voice') this.voice.render();
        else if (this.activeTab === 'notebook') this.notebook.render();
        if (window.lucide) lucide.createIcons();
    }

    awardXp(amount, skillKey = 'grammar') {
        const s = this.storage.state;
        s.xp = (s.xp || 0) + amount;
        s.dailyXp = (s.dailyXp || 0) + amount;
        if (s.skills && typeof s.skills[skillKey] === 'number') {
            s.skills[skillKey] += amount;
        }
        this.storage.save();
        this.updateHeaderUI();
    }

    addNotebookEntry(entry, silent = false) {
        const list = this.storage.state.notebook || [];
        const exists = list.some((c) => c.correction.toLowerCase() === String(entry.correction || '').toLowerCase());
        if (!exists) {
            list.unshift({
                id: `card-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                topic: entry.topic || 'General',
                topicId: entry.topicId || null,
                prompt: entry.prompt || '',
                userAttempt: entry.userAttempt || '',
                correction: entry.correction || '',
                explanation: entry.explanation || '',
                stage: 0,
                nextReview: Date.now()
            });
            this.storage.state.notebook = list;
            this.storage.save();
            this.updateHeaderUI();
            if (!silent) this.showToast('Guardado en tu Cuaderno SRS.');
        } else if (!silent) {
            this.showToast('Esta tarjeta ya está en tu Cuaderno SRS.');
        }
    }

    openModal(innerHtml) {
        const modal = document.getElementById('shared-modal');
        const dialog = document.getElementById('shared-modal-dialog');
        if (!modal || !dialog) return;
        dialog.innerHTML = innerHtml;
        modal.classList.remove('hidden');
        if (window.lucide) lucide.createIcons();
    }

    closeModal() {
        const modal = document.getElementById('shared-modal');
        if (modal) modal.classList.add('hidden');
    }

    showToast(msg) {
        const banner = document.getElementById('toast-banner');
        const textEl = document.getElementById('toast-message');
        if (!banner || !textEl) return;
        textEl.textContent = msg;
        banner.classList.remove('hidden');
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
            banner.classList.add('hidden');
        }, 3200);
    }

    bindGlobalEvents() {
        // Delegación de clics en toda la aplicación
        document.addEventListener('click', (e) => {
            // Inspector Léxico al hacer clic en cualquier palabra interactiva
            const wordEl = e.target.closest('.clickable-word');
            if (wordEl) {
                e.stopPropagation();
                this.lexicon.inspect(wordEl.dataset.word, wordEl);
                return;
            }

            // Cerrar popover léxico si se hace clic fuera
            if (!e.target.closest('#lexicon-popover')) {
                this.lexicon.close();
            }

            // Cerrar modal al hacer clic en el fondo oscuro
            if (e.target.id === 'shared-modal') {
                this.closeModal();
                return;
            }

            const btn = e.target.closest('[data-action]');
            if (!btn) return;
            const action = btn.dataset.action;

            switch (action) {
                case 'toggle-theme':
                    this.toggleTheme();
                    break;
                case 'set-level':
                    this.setLevel(btn.dataset.level);
                    break;
                case 'switch-tab':
                    this.switchTab(btn.dataset.tab);
                    break;
                case 'lex-speak':
                    this.lexicon.speakCurrent();
                    break;
                case 'lex-close':
                    this.lexicon.close();
                    break;
                case 'speak-text':
                    this.speech.speak(btn.dataset.text, Number(btn.dataset.rate) || 1.0);
                    break;
                case 'close-modal':
                    this.closeModal();
                    break;
                // Temario
                case 'syllabus-module':
                    this.syllabus.setModuleFilter(btn.dataset.module);
                    if (window.lucide) lucide.createIcons();
                    break;
                case 'mark-studied': {
                    const id = btn.dataset.id;
                    const arr = this.storage.state.studiedTopics || [];
                    const idx = arr.indexOf(id);
                    if (idx >= 0) arr.splice(idx, 1);
                    else {
                        arr.push(id);
                        this.awardXp(15, 'grammar');
                    }
                    this.storage.state.studiedTopics = arr;
                    this.storage.save();
                    this.syllabus.render();
                    if (window.lucide) lucide.createIcons();
                    break;
                }
                case 'practice-topic':
                    this.switchTab('practice');
                    this.practice.focusOnTopic(btn.dataset.topic, btn.dataset.level);
                    break;
                case 'save-example-srs':
                    this.addNotebookEntry({
                        topic: btn.dataset.topic,
                        prompt: 'Ejemplo del Temario',
                        userAttempt: '—',
                        correction: btn.dataset.en,
                        explanation: btn.dataset.es
                    });
                    break;
                // Práctica
                case 'practice-filter':
                    this.practice.setFilter(btn.dataset.type);
                    break;
                case 'practice-toggle-timer':
                    this.practice.toggleTimedMode();
                    break;
                case 'practice-new-set':
                    this.practice.generateNewSet();
                    break;
                case 'practice-clear-focus':
                    this.practice.loadDefaultSet(true);
                    break;
                case 'practice-select-opt':
                    this.practice.selectOption(Number(btn.dataset.idx));
                    break;
                case 'practice-hint':
                    this.practice.revealHint();
                    break;
                case 'practice-submit':
                    this.practice.submitCurrent(false);
                    break;
                case 'practice-prev':
                    this.practice.prevQuestion();
                    break;
                case 'practice-next':
                    this.practice.nextQuestion();
                    break;
                case 'practice-new-reading':
                    this.practice.loadReadingArticle();
                    break;
                case 'reading-answer':
                    this.practice.answerReadingQuestion(Number(btn.dataset.q), Number(btn.dataset.opt));
                    break;
                // Tutor de Voz
                case 'voice-strict':
                    this.voice.setStrictMode(btn.dataset.mode);
                    break;
                case 'voice-rate':
                    this.voice.setRate(btn.dataset.rate);
                    break;
                case 'voice-handsfree':
                    this.voice.toggleHandsFree();
                    break;
                case 'voice-scenario':
                    this.voice.setScenario(btn.dataset.scenario);
                    break;
                case 'voice-toggle-mic':
                    this.voice.toggleMic();
                    break;
                case 'voice-translate':
                    this.voice.translateMessage(btn.dataset.id);
                    break;
                case 'voice-shadowing':
                    this.voice.openShadowing(btn.dataset.text);
                    break;
                case 'run-shadowing':
                    this.voice.runShadowingHighlight(btn.dataset.text, Number(btn.dataset.rate) || 1.0);
                    break;
                case 'voice-evaluate':
                    this.voice.evaluateSession();
                    break;
                case 'voice-toggle-scaffolding':
                    this.voice.toggleScaffolding();
                    break;
                case 'voice-use-scaffold': {
                    const inp = document.getElementById('voice-text-input');
                    if (inp) {
                        inp.value = btn.dataset.text;
                        inp.focus();
                    }
                    break;
                }
                // Cuaderno SRS
                case 'srs-filter':
                    this.notebook.setFilter(btn.dataset.filter);
                    break;
                case 'srs-toggle-create':
                    this.notebook.toggleCreateForm();
                    break;
                case 'srs-export':
                    this.notebook.exportBackup();
                    break;
                case 'srs-open-recall':
                    this.notebook.openRecall(btn.dataset.id);
                    break;
                case 'srs-verify-recall': {
                    const inp = document.getElementById(`recall-input-${btn.dataset.id}`);
                    this.notebook.verifyRecall(btn.dataset.id, inp ? inp.value : '');
                    break;
                }
                case 'srs-delete':
                    this.notebook.deleteCard(btn.dataset.id);
                    break;
                // Modales Globales
                case 'open-placement':
                    this.placement.start();
                    break;
                case 'placement-opt':
                    this.placement.answerQuestion(Number(btn.dataset.idx));
                    break;
                case 'placement-apply':
                    this.placement.applyResult(btn.dataset.level);
                    break;
                case 'open-verbs':
                    this.verbs.open();
                    break;
                case 'verbs-tab':
                    this.verbs.setTab(btn.dataset.tab);
                    break;
                case 'verbs-next-quiz':
                    this.verbs.nextQuiz();
                    break;
                case 'open-syntax':
                    this.syntax.open();
                    break;
                case 'syntax-pick':
                    this.syntax.pickWord(Number(btn.dataset.idx));
                    break;
                case 'syntax-unpick':
                    this.syntax.unpickWord(Number(btn.dataset.idx));
                    break;
                case 'syntax-verify':
                    this.syntax.verify();
                    break;
                case 'syntax-next':
                    this.syntax.next();
                    break;
                case 'open-skills':
                    this.skills.open();
                    break;
                case 'open-ai-settings':
                    this.aiSettings.open();
                    break;
            }
        });

        // Inputs dinámicos (búsquedas y archivos)
        document.addEventListener('input', (e) => {
            if (e.target.dataset.action === 'syllabus-search') {
                this.syllabus.setSearch(e.target.value);
                if (window.lucide) lucide.createIcons();
            } else if (e.target.dataset.action === 'srs-search') {
                this.notebook.setSearch(e.target.value);
            } else if (e.target.id === 'verbs-search-input') {
                this.verbs.search = e.target.value;
                this.verbs.renderModal();
            }
        });

        document.addEventListener('change', (e) => {
            if (e.target.dataset.action === 'srs-import') {
                this.notebook.importBackup(e.target.files?.[0]);
            }
        });

        // Formularios (Tutor de voz, Test de nivel, Verbos, SRS, Ajustes IA)
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'voice-text-form') {
                e.preventDefault();
                const inp = document.getElementById('voice-text-input');
                if (inp && inp.value.trim()) {
                    const val = inp.value.trim();
                    inp.value = '';
                    this.voice.sendUserMessage(val);
                }
            } else if (e.target.id === 'placement-cloze-form') {
                e.preventDefault();
                const inp = document.getElementById('placement-cloze-input');
                if (inp) this.placement.answerQuestion(inp.value);
            } else if (e.target.id === 'verbs-quiz-form') {
                e.preventDefault();
                const p = document.getElementById('vq-past')?.value || '';
                const pp = document.getElementById('vq-part')?.value || '';
                this.verbs.checkQuiz(p, pp);
            } else if (e.target.id === 'srs-create-form') {
                e.preventDefault();
                const t = document.getElementById('srs-new-topic')?.value || '';
                const c = document.getElementById('srs-new-correction')?.value || '';
                const ex = document.getElementById('srs-new-explanation')?.value || '';
                this.notebook.createManualCard(t, c, ex);
            } else if (e.target.id === 'ai-settings-form') {
                e.preventDefault();
                const k = document.getElementById('ai-custom-key-input')?.value || '';
                this.storage.state.customApiKey = k.trim();
                this.storage.save();
                this.closeModal();
                this.showToast('Configuración de IA guardada.');
            }
        });

        // Atajos de teclado en Práctica Intensiva (A-D / 1-4 / Enter)
        document.addEventListener('keydown', (e) => {
            if (this.activeTab !== 'practice') return;
            const tag = (e.target.tagName || '').toLowerCase();
            if (tag === 'input' || tag === 'textarea') return;

            const list = this.practice.getFilteredExercises();
            const ex = list[this.practice.currentIndex];
            if (!ex) return;

            if (ex.type === 'ABCD') {
                const map = { a: 0, '1': 0, b: 1, '2': 1, c: 2, '3': 2, d: 3, '4': 3 };
                const k = e.key.toLowerCase();
                if (k in map && map[k] < ex.options.length) {
                    this.practice.selectOption(map[k]);
                }
            }
            if (e.key === 'Enter') {
                e.preventDefault();
                const st = this.practice.answers[this.practice.currentIndex];
                if (st?.submitted) this.practice.nextQuestion();
                else this.practice.submitCurrent(false);
            }
        });
    }
}
