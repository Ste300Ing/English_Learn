class SyntaxBuilderModule {
    constructor(app) {
        this.app = app;
        this.current = null;   // reto actual { hint, words }
        this.pool = [];
        this.chosen = [];
        this.feedback = '';
    }

    open() {
        this.loadChallenge();
    }

    /** Frase nueva del motor (sin repetir); si fallara, usa el banco estático del nivel. */
    pickChallenge() {
        const level = this.app.storage.state.level;
        const fromEngine = this.app.practice.engine.syntaxChallenge(level);
        if (fromEngine) return fromEngine;
        const list = SYNTAX_BUILDER_DATA[level] || SYNTAX_BUILDER_DATA.B1;
        return list[Math.floor(Math.random() * list.length)];
    }

    loadChallenge() {
        this.current = this.pickChallenge();
        this.pool = QG.rnd.shuffle(this.current.words);
        this.chosen = [];
        this.feedback = '';
        this.renderModal(this.current);
    }

    pickWord(poolIndex) {
        const word = this.pool.splice(poolIndex, 1)[0];
        if (word !== undefined) this.chosen.push(word);
        this.renderModal(this.current);
    }

    unpickWord(chosenIndex) {
        const word = this.chosen.splice(chosenIndex, 1)[0];
        if (word !== undefined) this.pool.push(word);
        this.renderModal(this.current);
    }

    verify() {
        const item = this.current;
        const built = this.chosen.join(' ');
        const target = item.words.join(' ');
        if (built === target) {
            this.feedback = `Correcto: "${target}" (+15 XP)`;
            this.app.awardXp(15, 'grammar');
            this.app.speech.speak(target);
        } else {
            this.feedback = 'Orden aún incorrecto. Revisa la posición del auxiliar, sujeto o adverbio.';
        }
        this.renderModal(item);
    }

    next() {
        this.loadChallenge();
    }

    renderModal(item) {
        const level = this.app.storage.state.level;
        this.app.openModal(`
            <div class="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                    <span class="text-xs font-mono font-bold text-brand-700 dark:text-brand-300">Constructor de Sintaxis · Nivel ${level}</span>
                    <h3 class="text-lg font-extrabold text-slate-900 dark:text-white">${DomHelper.escapeHtml(item.hint)}</h3>
                </div>
                <button data-action="close-modal" class="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>
            <div class="p-5 sm:p-6 space-y-5 overflow-y-auto">
                <div class="min-h-[64px] rounded-2xl p-4 bg-stone-50 dark:bg-slate-950 border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-wrap gap-2 items-center">
                    ${this.chosen.length === 0
                        ? `<span class="text-xs text-slate-400">Haz clic en las fichas inferiores para construir la oración en orden...</span>`
                        : this.chosen.map((w, i) => `
                            <button data-action="syntax-unpick" data-idx="${i}" class="px-3 py-1.5 rounded-xl bg-brand-600 text-white font-mono text-sm font-bold shadow-sm">
                                ${DomHelper.escapeHtml(w)}
                            </button>
                        `).join('')}
                </div>

                <div class="flex flex-wrap gap-2">
                    ${this.pool.map((w, i) => `
                        <button data-action="syntax-pick" data-idx="${i}" class="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-sm font-bold">
                            ${DomHelper.escapeHtml(w)}
                        </button>
                    `).join('')}
                </div>

                ${this.feedback ? `<p class="text-xs sm:text-sm font-bold text-brand-700 dark:text-brand-300">${DomHelper.escapeHtml(this.feedback)}</p>` : ''}

                <div class="flex flex-wrap items-center gap-2 pt-2">
                    <button data-action="syntax-verify" class="px-5 py-2 rounded-xl bg-brand-600 text-white text-xs font-extrabold">Verificar orden</button>
                    <button data-action="syntax-next" class="px-4 py-2 rounded-xl bg-stone-100 dark:bg-slate-800 text-xs font-bold">Siguiente reto</button>
                </div>
            </div>
        `);
    }
}

