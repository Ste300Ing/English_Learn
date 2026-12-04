class VerbsExplorerModule {
    constructor(app) {
        this.app = app;
        this.tab = 'irregular'; // 'irregular' | 'phrasal' | 'quiz'
        this.search = '';
        this.quizItem = null;
        this.quizFeedback = '';
    }

    open() {
        this.tab = 'irregular';
        this.search = '';
        this.renderModal();
    }

    setTab(t) {
        this.tab = t;
        if (t === 'quiz') this.nextQuiz();
        else this.renderModal();
    }

    nextQuiz() {
        const pool = IRREGULAR_VERBS_DATA;
        this.quizItem = pool[Math.floor(Math.random() * pool.length)];
        this.quizFeedback = '';
        this.renderModal();
    }

    checkQuiz(pastVal, partVal) {
        if (!this.quizItem) return;
        const clean = (s) => String(s || '').toLowerCase().trim();
        const validPasts = this.quizItem.past.split('/').map((x) => clean(x));
        const okPast = validPasts.includes(clean(pastVal)) || clean(pastVal) === clean(this.quizItem.past);
        const okPart = clean(partVal) === clean(this.quizItem.participle);

        if (okPast && okPart) {
            this.quizFeedback = `Correcto: ${this.quizItem.base} → ${this.quizItem.past} → ${this.quizItem.participle} (+10 XP)`;
            this.app.awardXp(10, 'grammar');
        } else {
            this.quizFeedback = `Revisa: la forma correcta es "${this.quizItem.past}" (Past) y "${this.quizItem.participle}" (Participle).`;
        }
        this.renderModal();
    }

    renderModal() {
        const q = this.search.trim().toLowerCase();
        const irreg = IRREGULAR_VERBS_DATA.filter((v) => !q || v.base.includes(q) || v.past.includes(q) || v.participle.includes(q) || v.es.includes(q));
        const phrasals = PHRASAL_VERBS_DATA.filter((p) => !q || p.verb.includes(q) || p.es.includes(q));

        this.app.openModal(`
            <div class="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                    <h3 class="text-lg font-extrabold text-slate-900 dark:text-white">Explorador de Verbos Irregulares & Phrasal Verbs</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400">Consulta formas verbales, escucha su pronunciación o practica con el quiz rápido.</p>
                </div>
                <button data-action="close-modal" class="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>
            <div class="p-5 sm:p-6 space-y-4 overflow-y-auto">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5">
                        <button data-action="verbs-tab" data-tab="irregular" class="px-3 py-1.5 rounded-xl text-xs font-bold ${this.tab === 'irregular' ? 'bg-amber-500 text-slate-950' : 'bg-stone-100 dark:bg-slate-800'}">Verbos Irregulares</button>
                        <button data-action="verbs-tab" data-tab="phrasal" class="px-3 py-1.5 rounded-xl text-xs font-bold ${this.tab === 'phrasal' ? 'bg-amber-500 text-slate-950' : 'bg-stone-100 dark:bg-slate-800'}">Phrasal Verbs</button>
                        <button data-action="verbs-tab" data-tab="quiz" class="px-3 py-1.5 rounded-xl text-xs font-bold ${this.tab === 'quiz' ? 'bg-brand-600 text-white' : 'bg-stone-100 dark:bg-slate-800'}">Quiz Relámpago</button>
                    </div>
                    ${this.tab !== 'quiz' ? `
                        <input type="text" id="verbs-search-input" value="${DomHelper.escapeHtml(this.search)}" placeholder="Buscar verbo..."
                            class="px-3 py-1.5 rounded-xl bg-stone-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs" />
                    ` : ''}
                </div>

                ${this.tab === 'irregular' ? `
                    <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                        <table class="w-full text-left text-xs">
                            <thead class="bg-stone-100 dark:bg-slate-800 font-mono uppercase text-[11px]">
                                <tr>
                                    <th class="p-3">Nivel</th>
                                    <th class="p-3">Base</th>
                                    <th class="p-3">Past Simple</th>
                                    <th class="p-3">Past Participle</th>
                                    <th class="p-3">Significado</th>
                                    <th class="p-3">Audio</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                                ${irreg.map((v) => `
                                    <tr>
                                        <td class="p-3 font-mono font-bold">${v.level}</td>
                                        <td class="p-3 font-mono font-extrabold text-brand-700 dark:text-brand-300">${v.base}</td>
                                        <td class="p-3 font-mono">${v.past}</td>
                                        <td class="p-3 font-mono">${v.participle}</td>
                                        <td class="p-3">${v.es}</td>
                                        <td class="p-3">
                                            <button data-action="speak-text" data-text="${v.base}, ${v.past}, ${v.participle}" class="p-1.5 rounded-lg bg-stone-100 dark:bg-slate-800 text-brand-600 dark:text-brand-300">
                                                <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : ''}

                ${this.tab === 'phrasal' ? `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        ${phrasals.map((p) => `
                            <div class="rounded-xl p-3.5 bg-stone-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                                <div class="flex items-center justify-between">
                                    <span class="font-mono font-extrabold text-sm text-brand-700 dark:text-brand-300">${p.verb} <span class="text-[10px] text-slate-400">(${p.level})</span></span>
                                    <button data-action="speak-text" data-text="${DomHelper.escapeHtml(p.ex)}" class="p-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                                        <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                                    </button>
                                </div>
                                <p class="text-xs font-bold">${DomHelper.escapeHtml(p.es)}</p>
                                <p class="text-xs text-slate-500 italic">${DomHelper.escapeHtml(p.ex)}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                ${this.tab === 'quiz' && this.quizItem ? `
                    <form id="verbs-quiz-form" class="rounded-2xl p-5 bg-stone-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
                        <div class="text-xs font-mono text-slate-500">Escribe el Past Simple y el Past Participle del verbo:</div>
                        <div class="text-2xl font-mono font-extrabold text-brand-700 dark:text-brand-300">${this.quizItem.base} <span class="text-sm font-sans font-normal text-slate-500">(${this.quizItem.es})</span></div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input type="text" id="vq-past" required placeholder="Past Simple (V2)" class="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-sm" />
                            <input type="text" id="vq-part" required placeholder="Past Participle (V3)" class="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-sm" />
                        </div>
                        ${this.quizFeedback ? `<p class="text-xs font-bold text-brand-700 dark:text-brand-300">${DomHelper.escapeHtml(this.quizFeedback)}</p>` : ''}
                        <div class="flex items-center gap-2">
                            <button type="submit" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-extrabold">Comprobar</button>
                            <button type="button" data-action="verbs-next-quiz" class="px-4 py-2 rounded-xl bg-stone-200 dark:bg-slate-800 text-xs font-bold">Siguiente verbo</button>
                        </div>
                    </form>
                ` : ''}
            </div>
        `);
    }
}

