class PlacementTestModule {
    constructor(app) {
        this.app = app;
        this.questions = [];
        this.currentIdx = 0;
        this.records = [];
        this.finished = false;
    }

    /** Convierte un ABCD del motor al formato del test de nivel. */
    fromEngine(ex, lvl, i) {
        return {
            id: `gen-${lvl}-${i}-${Date.now()}`, level: lvl, skill: 'grammar', topic: ex.tag.replace(/ · [A-C][12]$/, ''),
            q: ex.passage || ex.question, options: ex.options, correct: ex.correctIndex
        };
    }

    start() {
        // 5 preguntas por nivel (A1..C2): 3 del banco curado + 2 NUEVAS del motor, para que cada intento sea distinto
        const picked = [];
        const engine = this.app.practice.engine;
        LEVEL_ORDER.forEach((lvl) => {
            const pool = PLACEMENT_POOL.filter((q) => q.level === lvl);
            const fixed = QG.rnd.shuffle(pool).slice(0, 3);
            const generated = engine.buildSet({ level: lvl, size: 6, type: 'ABCD' })
                .filter((ex) => ex.type === 'ABCD' && ex.genId && !/^curated/.test(ex.genId))
                .slice(0, 2).map((ex, i) => this.fromEngine(ex, lvl, i));
            const items = QG.rnd.shuffle([...fixed, ...generated]);
            items.forEach((item) => {
                if (item.options && !item.pre && !String(item.id).startsWith('gen-')) {
                    const indexed = QG.rnd.shuffle(item.options.map((o, idx) => ({ o, isCorrect: idx === item.correct })));
                    picked.push({ ...item, options: indexed.map((x) => x.o), correct: indexed.findIndex((x) => x.isCorrect) });
                } else {
                    picked.push({ ...item });
                }
            });
        });
        this.questions = picked;
        this.currentIdx = 0;
        this.records = [];
        this.finished = false;
        this.renderModal();
    }

    answerQuestion(userResponse) {
        const q = this.questions[this.currentIdx];
        if (!q) return;
        let isCorrect = false;
        if (q.type === 'cloze') {
            isCorrect = QG.check.matchesAny(userResponse || '', q.answer || '');
        } else {
            isCorrect = Number(userResponse) === q.correct;
        }

        this.records.push({
            level: q.level,
            skill: q.skill,
            topic: q.topic,
            prompt: q.q || q.prompt,
            isCorrect,
            expected: q.type === 'cloze' ? q.answer.split('|')[0] : q.options[q.correct]
        });

        if (this.currentIdx < this.questions.length - 1) {
            this.currentIdx += 1;
        } else {
            this.finished = true;
        }
        this.renderModal();
    }

    computeDiagnosis() {
        const byLevel = {};
        LEVEL_ORDER.forEach((l) => { byLevel[l] = { total: 0, correct: 0 }; });
        this.records.forEach((r) => {
            if (byLevel[r.level]) {
                byLevel[r.level].total += 1;
                if (r.isCorrect) byLevel[r.level].correct += 1;
            }
        });

        let assignedLevel = 'A1';
        for (const lvl of LEVEL_ORDER) {
            const stats = byLevel[lvl];
            if (stats.total > 0 && (stats.correct / stats.total) >= 0.6) {
                assignedLevel = lvl;
            } else {
                break;
            }
        }

        const masteredTopics = [...new Set(this.records.filter((r) => r.isCorrect).map((r) => `${r.topic} (${r.level})`))];
        const weakTopics = [...new Set(this.records.filter((r) => !r.isCorrect).map((r) => `${r.topic} (${r.level})`))];
        const totalCorrect = this.records.filter((r) => r.isCorrect).length;

        return { assignedLevel, byLevel, masteredTopics, weakTopics, totalCorrect };
    }

    applyResult(assignedLevel) {
        this.app.storage.state.level = assignedLevel;
        // Guarda automáticamente los temas fallados en el Cuaderno SRS
        this.records.filter((r) => !r.isCorrect).slice(0, 6).forEach((fail) => {
            this.app.addNotebookEntry({
                topic: `${fail.topic} (${fail.level})`,
                prompt: fail.prompt,
                userAttempt: 'Fallo en Test Diagnóstico',
                correction: fail.expected,
                explanation: `Refuerza "${fail.topic}" en el nivel ${fail.level}.`
            }, true);
        });
        this.app.storage.save();
        this.app.updateHeaderUI();
        this.app.closeModal();
        this.app.switchTab('syllabus');
        this.app.showToast(`Nivel ajustado a ${assignedLevel} y temas a reforzar guardados.`);
    }

    renderModal() {
        if (this.finished) {
            const diag = this.computeDiagnosis();
            this.app.openModal(`
                <div class="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                        <span class="text-xs font-mono font-bold text-accent-600 dark:text-accent-300">Diagnóstico CEFR Completado (${diag.totalCorrect}/${this.questions.length} aciertos)</span>
                        <h3 class="text-xl font-extrabold text-slate-900 dark:text-white">Nivel Recomendado: <span class="text-brand-600 dark:text-brand-400 font-mono">${diag.assignedLevel}</span></h3>
                    </div>
                    <button data-action="close-modal" class="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>
                </div>
                <div class="p-5 sm:p-6 space-y-5 overflow-y-auto">
                    <!-- Desglose por Banda CEFR -->
                    <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
                        ${LEVEL_ORDER.map((l) => {
                            const s = diag.byLevel[l];
                            const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
                            return `
                                <div class="p-3 rounded-xl border ${l === diag.assignedLevel ? 'bg-brand-50 dark:bg-brand-500/20 border-brand-500' : 'bg-stone-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'}">
                                    <div class="text-xs font-mono font-extrabold">${l}</div>
                                    <div class="text-base font-mono font-bold text-slate-900 dark:text-white">${pct}%</div>
                                    <div class="text-[10px] text-slate-500">${s.correct}/${s.total}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <!-- Mapa de Fortalezas vs Temas a Reforzar -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="rounded-xl p-4 bg-emerald-50/90 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-500/35 space-y-2">
                            <h4 class="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">Temas que dominas bien</h4>
                            <ul class="text-xs text-emerald-950 dark:text-emerald-100 space-y-1 list-disc pl-4 max-h-40 overflow-y-auto">
                                ${diag.masteredTopics.length ? diag.masteredTopics.map((t) => `<li>${DomHelper.escapeHtml(t)}</li>`).join('') : '<li>Comenzaremos desde las bases de A1.</li>'}
                            </ul>
                        </div>
                        <div class="rounded-xl p-4 bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/35 space-y-2">
                            <h4 class="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">Temas que debes reforzar</h4>
                            <ul class="text-xs text-amber-950 dark:text-amber-100 space-y-1 list-disc pl-4 max-h-40 overflow-y-auto">
                                ${diag.weakTopics.length ? diag.weakTopics.map((t) => `<li>${DomHelper.escapeHtml(t)}</li>`).join('') : '<li>Dominio sobresaliente en todas las bandas evaluadas.</li>'}
                            </ul>
                        </div>
                    </div>

                    <div class="flex flex-wrap justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <button data-action="placement-apply" data-level="${diag.assignedLevel}"
                            class="min-h-[42px] px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-extrabold">
                            Aplicar nivel ${diag.assignedLevel} y guardar plan de estudio
                        </button>
                    </div>
                </div>
            `);
            return;
        }

        const q = this.questions[this.currentIdx];
        const pct = Math.round(((this.currentIdx + 1) / this.questions.length) * 100);

        // IMPORTANTE: Sin etiquetas de nivel ni pistas gramaticales durante el examen
        this.app.openModal(`
            <div class="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">Evaluación Diagnóstica CEFR · Ítem ${this.currentIdx + 1} de ${this.questions.length}</span>
                    <button data-action="close-modal" class="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>
                </div>
                <div class="w-full h-2 rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
                    <div class="h-full bg-accent-600 transition-all duration-200" style="width: ${pct}%"></div>
                </div>
            </div>
            <div class="p-5 sm:p-6 space-y-4 overflow-y-auto">
                ${q.passage ? `
                    <div class="rounded-xl p-4 bg-stone-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200">
                        ${DomHelper.escapeHtml(q.passage)}
                    </div>
                ` : ''}

                ${q.audio ? `
                    <div class="flex items-center gap-3 p-4 rounded-xl bg-brand-50/70 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-500/30">
                        <button data-action="speak-text" data-text="${DomHelper.escapeHtml(q.audio)}" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-extrabold inline-flex items-center gap-2">
                            <i data-lucide="volume-2" class="w-4 h-4"></i>
                            <span>Escuchar audio</span>
                        </button>
                        <span class="text-xs text-slate-600 dark:text-slate-300">Escucha la locución y selecciona la transcripción exacta.</span>
                    </div>
                ` : ''}

                <h4 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">${DomHelper.escapeHtml(q.q || q.prompt)}</h4>

                ${q.type === 'cloze' ? `
                    <form id="placement-cloze-form" class="flex flex-col sm:flex-row gap-2.5">
                        <input type="text" id="placement-cloze-input" required placeholder="Escribe tu respuesta..."
                            class="flex-1 min-h-[42px] px-4 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 font-mono text-sm" />
                        <button type="submit" class="min-h-[42px] px-5 py-2 rounded-xl bg-accent-600 text-white text-xs font-extrabold">
                            Continuar
                        </button>
                    </form>
                ` : `
                    <div class="space-y-2">
                        ${q.options.map((opt, idx) => `
                            <button data-action="placement-opt" data-idx="${idx}"
                                class="w-full text-left p-3.5 rounded-xl bg-white dark:bg-slate-950 hover:border-accent-500 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-medium transition-all">
                                ${DomHelper.escapeHtml(opt)}
                            </button>
                        `).join('')}
                    </div>
                `}
            </div>
        `);
    }
}

