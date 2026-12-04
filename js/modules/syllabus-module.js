class SyllabusModule {
    constructor(app) {
        this.app = app;
        this.selectedModule = 'ALL';
        this.searchQuery = '';
    }

    setModuleFilter(mod) {
        this.selectedModule = mod;
        this.render();
    }

    setSearch(q) {
        this.searchQuery = q;
        this.render();
    }

    focusLessonById(lessonId) {
        this.selectedModule = 'ALL';
        this.searchQuery = '';
        this.render();
        setTimeout(() => {
            const card = document.getElementById(`lesson-${lessonId}`);
            if (card) {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                card.classList.add('ring-2', 'ring-brand-500');
                setTimeout(() => card.classList.remove('ring-2', 'ring-brand-500'), 2200);
            }
        }, 80);
    }

    parseWarningLines(warningText) {
        const raw = String(warningText || '');
        const parts = raw.split('|').map((s) => s.trim()).filter(Boolean);
        let incorrectLines = [];
        let correctLines = [];
        parts.forEach((part) => {
            if (/^Incorrecto:/i.test(part)) {
                const clean = part.replace(/^Incorrecto:\s*/i, '');
                incorrectLines = clean.split('/').map((x) => x.trim()).filter(Boolean);
            } else if (/^Correcto:/i.test(part)) {
                const clean = part.replace(/^Correcto:\s*/i, '');
                correctLines = clean.split('/').map((x) => x.trim()).filter(Boolean);
            }
        });
        return { incorrectLines, correctLines, fallback: raw };
    }

    render() {
        const container = document.getElementById('view-syllabus');
        if (!container) return;

        const level = this.app.storage.state.level;
        const items = SYLLABUS_DATA[level] || [];
        const modules = ['ALL', ...new Set(items.map((i) => i.module))];

        const studiedSet = new Set(this.app.storage.state.studiedTopics || []);
        const levelCompleted = items.filter((i) => studiedSet.has(i.id)).length;
        const progressPct = items.length ? Math.round((levelCompleted / items.length) * 100) : 0;

        const filtered = items.filter((item) => {
            const matchMod = this.selectedModule === 'ALL' || item.module === this.selectedModule;
            const q = this.searchQuery.trim().toLowerCase();
            const matchSearch = !q
                || item.title.toLowerCase().includes(q)
                || item.explanation.toLowerCase().includes(q)
                || item.formulaEn.toLowerCase().includes(q);
            return matchMod && matchSearch;
        });

        container.innerHTML = `
            <!-- Cabecera y Barra de Progreso del Nivel -->
            <div class="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="px-2.5 py-0.5 rounded-lg text-xs font-mono font-extrabold bg-brand-100 text-brand-800 dark:bg-brand-500/20 dark:text-brand-300">Nivel ${level}</span>
                            <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">Temario Estructurado & Gramática Comparada</h2>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">Haz clic sobre cualquier palabra en inglés para consultar su fonética IPA y traducción contextual.</p>
                    </div>
                    <div class="w-full md:w-64 space-y-1.5">
                        <div class="flex items-center justify-between text-xs font-bold">
                            <span class="text-slate-600 dark:text-slate-400">Progreso Nivel ${level}</span>
                            <span class="font-mono text-brand-700 dark:text-brand-300">${levelCompleted}/${items.length} (${progressPct}%)</span>
                        </div>
                        <div class="w-full h-2 rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
                            <div class="h-full bg-brand-600 dark:bg-brand-400 transition-all duration-300" style="width: ${progressPct}%"></div>
                        </div>
                    </div>
                </div>

                <!-- Filtros por Módulo y Buscador -->
                <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div class="flex flex-wrap items-center gap-1.5">
                        ${modules.map((mod) => {
                            const active = this.selectedModule === mod;
                            const label = mod === 'ALL' ? `Todos los módulos (${items.length})` : mod;
                            return `
                                <button data-action="syllabus-module" data-module="${DomHelper.escapeHtml(mod)}"
                                    class="min-h-[34px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${active
                                        ? 'bg-brand-600 text-white dark:bg-brand-500 dark:text-slate-950 shadow-sm'
                                        : 'bg-stone-100 hover:bg-stone-200 text-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}">
                                    ${DomHelper.escapeHtml(label)}
                                </button>
                            `;
                        }).join('')}
                    </div>
                    <div class="relative w-full lg:w-72">
                        <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
                        <input type="text" data-action="syllabus-search" value="${DomHelper.escapeHtml(this.searchQuery)}"
                            placeholder="Buscar regla, tiempo o conector..."
                            class="w-full min-h-[38px] pl-9 pr-3 py-1.5 rounded-xl bg-stone-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-brand-500" />
                    </div>
                </div>
            </div>

            <!-- Fichas Detalladas del Temario -->
            <div class="space-y-5">
                ${filtered.length === 0 ? `
                    <div class="glass-panel rounded-2xl p-8 text-center space-y-2">
                        <p class="text-sm font-bold text-slate-700 dark:text-slate-200">No se encontraron temas con ese filtro.</p>
                        <button data-action="syllabus-module" data-module="ALL" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold">Mostrar todos</button>
                    </div>
                ` : filtered.map((item) => {
                    const isStudied = studiedSet.has(item.id);
                    const parsedWarn = this.parseWarningLines(item.warning);
                    return `
                        <article id="lesson-${item.id}" class="glass-panel rounded-2xl p-5 sm:p-6 space-y-4 transition-all">
                            <!-- Encabezado de Ficha -->
                            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                                <div class="space-y-1">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-accent-50 text-accent-700 dark:bg-accent-500/15 dark:text-accent-300 border border-accent-200/70 dark:border-accent-500/30">${DomHelper.escapeHtml(item.module)}</span>
                                        ${isStudied ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"><i data-lucide="check" class="w-3 h-3"></i> Revisado</span>` : ''}
                                    </div>
                                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">${DomHelper.escapeHtml(item.title)}</h3>
                                </div>
                                <div class="flex flex-wrap items-center gap-2 shrink-0">
                                    <button data-action="mark-studied" data-id="${item.id}"
                                        class="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${isStudied
                                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300'
                                            : 'bg-stone-100 hover:bg-stone-200 border-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:border-slate-700 dark:text-slate-200'}">
                                        <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>
                                        <span>${isStudied ? 'Completado' : 'Marcar leído'}</span>
                                    </button>
                                    <button data-action="practice-topic" data-topic="${DomHelper.escapeHtml(item.title)}" data-level="${level}"
                                        class="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-400 text-white dark:text-slate-950 text-xs font-extrabold shadow-sm transition-all">
                                        <i data-lucide="pen-tool" class="w-3.5 h-3.5"></i>
                                        <span>Practicar este tema</span>
                                    </button>
                                </div>
                            </div>

                            <!-- Bloque de Estructura / Fórmula Clave (Alto Contraste) -->
                            <div class="rounded-xl p-4 bg-brand-50/95 dark:bg-slate-800/95 border border-brand-200 dark:border-brand-500/40 space-y-1.5">
                                <div class="flex items-center justify-between">
                                    <span class="text-[11px] font-mono font-extrabold uppercase tracking-wider text-brand-800 dark:text-brand-300">Estructura / Fórmula clave</span>
                                </div>
                                <p class="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-brand-200 leading-relaxed">${DomHelper.escapeHtml(item.formulaEn)}</p>
                                <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pt-1 border-t border-brand-200/70 dark:border-slate-700">${DomHelper.escapeHtml(item.formulaEs)}</p>
                            </div>

                            <!-- Explicación Detallada -->
                            <div class="space-y-2.5">
                                <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${DomHelper.escapeHtml(item.explanation)}</p>
                                ${Array.isArray(item.usages) && item.usages.length ? `
                                    <div class="rounded-xl p-3.5 bg-stone-50 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 space-y-2">
                                        <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">Reglas paso a paso y usos clave</h4>
                                        <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                                            ${item.usages.map((u) => `<li class="leading-relaxed">${DomHelper.escapeHtml(u)}</li>`).join('')}
                                        </ul>
                                    </div>
                                ` : ''}
                            </div>

                            <!-- Ejemplos en Contexto -->
                            <div class="space-y-2">
                                <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">Ejemplos en contexto</h4>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                    ${item.examples.map((ex) => `
                                        <div class="rounded-xl p-3.5 bg-slate-100/90 dark:bg-slate-800/75 border border-slate-200/90 dark:border-slate-700/80 flex items-start justify-between gap-2.5">
                                            <div class="space-y-1">
                                                <p class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">${DomHelper.makeClickableText(ex.en)}</p>
                                                <p class="text-xs text-slate-600 dark:text-slate-300 leading-snug">${DomHelper.escapeHtml(ex.es)}</p>
                                            </div>
                                            <div class="flex items-center gap-1 shrink-0">
                                                <button data-action="speak-text" data-text="${DomHelper.escapeHtml(ex.en)}" title="Escuchar ejemplo"
                                                    class="p-1.5 rounded-lg bg-white hover:bg-brand-50 dark:bg-slate-900 dark:hover:bg-brand-500/20 text-brand-700 dark:text-brand-300 border border-slate-200 dark:border-slate-700">
                                                    <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                                                </button>
                                                <button data-action="save-example-srs" data-en="${DomHelper.escapeHtml(ex.en)}" data-es="${DomHelper.escapeHtml(ex.es)}" data-topic="${DomHelper.escapeHtml(item.title)}" title="Guardar en Cuaderno SRS"
                                                    class="p-1.5 rounded-lg bg-white hover:bg-amber-50 dark:bg-slate-900 dark:hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-slate-200 dark:border-slate-700">
                                                    <i data-lucide="bookmark-plus" class="w-3.5 h-3.5"></i>
                                                </button>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>

                            <!-- Comparación por Renglones: Forma Incorrecta vs. Forma Correcta -->
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                                ${parsedWarn.incorrectLines.length ? `
                                    <div class="rounded-xl p-3.5 bg-rose-50/90 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-500/35 space-y-1.5">
                                        <span class="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-800 dark:text-rose-300">
                                            <i data-lucide="x-circle" class="w-3.5 h-3.5"></i>
                                            <span>Evita (Forma incorrecta)</span>
                                        </span>
                                        <div class="space-y-1 font-mono text-xs text-rose-900 dark:text-rose-200">
                                            ${parsedWarn.incorrectLines.map((line) => `<div class="pl-2 border-l-2 border-rose-400/70">${DomHelper.escapeHtml(line)}</div>`).join('')}
                                        </div>
                                    </div>
                                    <div class="rounded-xl p-3.5 bg-emerald-50/90 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-500/35 space-y-1.5">
                                        <span class="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                                            <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>
                                            <span>Usa (Forma correcta)</span>
                                        </span>
                                        <div class="space-y-1 font-mono text-xs text-emerald-900 dark:text-emerald-200">
                                            ${parsedWarn.correctLines.map((line) => `<div class="pl-2 border-l-2 border-emerald-500/70">${DomHelper.escapeHtml(line)}</div>`).join('')}
                                        </div>
                                    </div>
                                ` : `
                                    <div class="md:col-span-2 rounded-xl p-3.5 bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/35 text-xs text-amber-900 dark:text-amber-200">
                                        ${DomHelper.escapeHtml(parsedWarn.fallback)}
                                    </div>
                                `}
                            </div>
                        </article>
                    `;
                }).join('')}
            </div>
        `;
    }
}

