class NotebookModule {
    constructor(app) {
        this.app = app;
        this.filter = 'DUE'; // 'DUE' | 'ALL' | 'MASTERED'
        this.search = '';
        this.recallOpenId = null;
        this.showCreateForm = false;
    }

    setFilter(f) {
        this.filter = f;
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    setSearch(q) {
        this.search = q;
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    toggleCreateForm() {
        this.showCreateForm = !this.showCreateForm;
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    createManualCard(topic, correction, explanation) {
        if (!correction.trim()) {
            this.app.showToast('Escribe la frase o regla correcta en inglés.');
            return;
        }
        this.app.addNotebookEntry({
            topic: topic.trim() || `Nota personal (${this.app.storage.state.level})`,
            prompt: 'Tarjeta creada manualmente',
            userAttempt: '—',
            correction: correction.trim(),
            explanation: explanation.trim() || 'Expresión guardada para repaso espaciado.'
        });
        this.showCreateForm = false;
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    openRecall(id) {
        this.recallOpenId = this.recallOpenId === id ? null : id;
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    verifyRecall(id, userAttempt) {
        const nb = this.app.storage.state.notebook || [];
        const card = nb.find((c) => c.id === id);
        if (!card) return;
        const clean = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9\s']/g, '').replace(/\s+/g, ' ').trim();
        const isMatch = clean(userAttempt) === clean(card.correction) || clean(userAttempt).includes(clean(card.correction).slice(0, 18));

        if (isMatch) {
            const nextStage = Math.min(3, (card.stage || 0) + 1);
            const daysMap = [0, 1, 3, 7];
            card.stage = nextStage;
            card.nextReview = Date.now() + daysMap[nextStage] * 86400000;
            this.recallOpenId = null;
            this.app.storage.save();
            this.app.awardXp(15, 'grammar');
            this.app.showToast(`Tarjeta promovida a Etapa ${nextStage} (+15 XP).`);
        } else {
            card.stage = 0;
            card.nextReview = Date.now();
            this.app.storage.save();
            this.app.showToast('Aún hay diferencias; revisa la forma modelo y vuelve a intentarlo.');
        }
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    deleteCard(id) {
        this.app.storage.state.notebook = (this.app.storage.state.notebook || []).filter((c) => c.id !== id);
        this.app.storage.save();
        this.app.updateHeaderUI();
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    exportBackup() {
        const json = JSON.stringify(this.app.storage.state, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `fluentlab-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        this.app.showToast('Respaldo JSON descargado correctamente.');
    }

    importBackup(file) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const parsed = JSON.parse(e.target.result);
                if (parsed && typeof parsed === 'object') {
                    this.app.storage.state = {
                        ...this.app.storage.getDefaultState(),
                        ...parsed
                    };
                    this.app.storage.save();
                    this.app.updateHeaderUI();
                    this.render();
                    if (window.lucide) lucide.createIcons();
                    this.app.showToast('Progreso y tarjetas restaurados con éxito.');
                }
            } catch (_) {
                this.app.showToast('El archivo JSON no tiene un formato válido.');
            }
        };
        reader.readAsText(file);
    }

    render() {
        const container = document.getElementById('view-notebook');
        if (!container) return;

        const allCards = this.app.storage.state.notebook || [];
        const now = Date.now();
        const dueCount = allCards.filter((c) => (c.nextReview || 0) <= now && (c.stage || 0) < 3).length;
        const masteredCount = allCards.filter((c) => (c.stage || 0) >= 3).length;

        const filtered = allCards.filter((c) => {
            if (this.filter === 'DUE' && ((c.nextReview || 0) > now || (c.stage || 0) >= 3)) return false;
            if (this.filter === 'MASTERED' && (c.stage || 0) < 3) return false;
            const q = this.search.trim().toLowerCase();
            if (!q) return true;
            return (c.topic || '').toLowerCase().includes(q)
                || (c.correction || '').toLowerCase().includes(q)
                || (c.explanation || '').toLowerCase().includes(q);
        });

        const stageNames = ['Nueva', 'Etapa 1 (+1d)', 'Etapa 2 (+3d)', 'Dominada (+7d)'];

        container.innerHTML = `
            <!-- Cabecera y Controles SRS -->
            <div class="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                        <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">Cuaderno SRS & Repaso Espaciado (Active Recall)</h2>
                        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Cada error en práctica o tutoría se convierte aquí en una tarjeta de memoria activa.</p>
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        <button data-action="srs-toggle-create"
                            class="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold">
                            <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                            <span>Nueva tarjeta</span>
                        </button>
                        <button data-action="srs-export"
                            class="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                            <i data-lucide="download" class="w-3.5 h-3.5"></i>
                            <span>Exportar JSON</span>
                        </button>
                        <label class="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer">
                            <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                            <span>Importar</span>
                            <input type="file" accept=".json" data-action="srs-import" class="hidden" />
                        </label>
                    </div>
                </div>

                ${this.showCreateForm ? `
                    <form id="srs-create-form" class="rounded-xl p-4 bg-stone-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                        <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">Crear tarjeta de repaso personalizada</h4>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                            <input type="text" id="srs-new-topic" placeholder="Tema (ej. Phrasal Verbs B2)" class="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs" />
                            <input type="text" id="srs-new-correction" placeholder="Frase correcta en inglés *" required class="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-mono" />
                            <input type="text" id="srs-new-explanation" placeholder="Traducción o nota gramatical" class="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs" />
                        </div>
                        <div class="flex justify-end gap-2">
                            <button type="button" data-action="srs-toggle-create" class="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400">Cancelar</button>
                            <button type="submit" class="px-4 py-1.5 rounded-xl bg-brand-600 text-white text-xs font-extrabold">Guardar tarjeta</button>
                        </div>
                    </form>
                ` : ''}

                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <button data-action="srs-filter" data-filter="DUE" class="min-h-[34px] px-3 py-1.5 rounded-xl text-xs font-bold ${this.filter === 'DUE' ? 'bg-amber-500 text-slate-950' : 'bg-stone-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}">
                            Pendientes hoy (${dueCount})
                        </button>
                        <button data-action="srs-filter" data-filter="ALL" class="min-h-[34px] px-3 py-1.5 rounded-xl text-xs font-bold ${this.filter === 'ALL' ? 'bg-brand-600 text-white' : 'bg-stone-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}">
                            Todas (${allCards.length})
                        </button>
                        <button data-action="srs-filter" data-filter="MASTERED" class="min-h-[34px] px-3 py-1.5 rounded-xl text-xs font-bold ${this.filter === 'MASTERED' ? 'bg-emerald-600 text-white' : 'bg-stone-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}">
                            Dominadas (${masteredCount})
                        </button>
                    </div>
                    <input type="text" data-action="srs-search" value="${DomHelper.escapeHtml(this.search)}"
                        placeholder="Filtrar tarjetas..."
                        class="w-full sm:w-64 min-h-[36px] px-3 py-1.5 rounded-xl bg-stone-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs" />
                </div>
            </div>

            <!-- Listado de Tarjetas -->
            <div class="space-y-3">
                ${filtered.length === 0 ? `
                    <div class="glass-panel rounded-2xl p-8 text-center space-y-2">
                        <h3 class="text-sm font-extrabold text-slate-800 dark:text-slate-100">No hay tarjetas en esta vista</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Practica ejercicios o guarda ejemplos del Temario con el botón de marcador para llenar tu cuaderno.</p>
                    </div>
                ` : filtered.map((card) => {
                    const stage = card.stage || 0;
                    const isRecall = this.recallOpenId === card.id;
                    return `
                        <div class="glass-panel rounded-2xl p-4 sm:p-5 space-y-3">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <div class="flex items-center gap-2">
                                    <span class="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-accent-50 text-accent-700 dark:bg-accent-500/15 dark:text-accent-300">${DomHelper.escapeHtml(card.topic || 'Repaso')}</span>
                                    <span class="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-stone-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${stageNames[stage] || 'Nueva'}</span>
                                </div>
                                <div class="flex items-center gap-1.5">
                                    <button data-action="speak-text" data-text="${DomHelper.escapeHtml(card.correction)}" class="p-1.5 rounded-lg bg-stone-100 dark:bg-slate-800 text-brand-700 dark:text-brand-300">
                                        <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                                    </button>
                                    <button data-action="srs-open-recall" data-id="${card.id}" class="px-3 py-1 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold">
                                        ${isRecall ? 'Cerrar repaso' : 'Repasar (Active Recall)'}
                                    </button>
                                    <button data-action="srs-delete" data-id="${card.id}" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-500">
                                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                                    </button>
                                </div>
                            </div>

                            ${isRecall ? `
                                <div class="rounded-xl p-4 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/35 space-y-2.5">
                                    <p class="text-xs font-bold text-amber-900 dark:text-amber-200">Escribe de memoria la expresión correcta en inglés:</p>
                                    <p class="text-xs text-slate-700 dark:text-slate-300"><strong>Pista / Contexto:</strong> ${DomHelper.escapeHtml(card.explanation)}</p>
                                    <div class="flex flex-col sm:flex-row gap-2">
                                        <input type="text" id="recall-input-${card.id}" placeholder="Escribe la oración correcta..."
                                            class="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 font-mono text-xs" />
                                        <button data-action="srs-verify-recall" data-id="${card.id}" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">
                                            Verificar (+15 XP)
                                        </button>
                                    </div>
                                </div>
                            ` : `
                                <div class="space-y-1.5">
                                    ${card.userAttempt && card.userAttempt !== '—' ? `
                                        <p class="text-xs text-rose-700 dark:text-rose-300 line-through font-mono">${DomHelper.escapeHtml(card.userAttempt)}</p>
                                    ` : ''}
                                    <p class="text-sm font-mono font-bold text-emerald-800 dark:text-emerald-300">${DomHelper.makeClickableText(card.correction)}</p>
                                    <p class="text-xs text-slate-600 dark:text-slate-400">${DomHelper.escapeHtml(card.explanation)}</p>
                                </div>
                            `}
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
}

