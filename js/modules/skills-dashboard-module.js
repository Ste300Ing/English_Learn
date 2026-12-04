class SkillsDashboardModule {
    constructor(app) {
        this.app = app;
    }

    open() {
        const s = this.app.storage.state;
        const skills = [
            { label: 'Gramática & Sintaxis', val: s.skills.grammar || 0, color: 'bg-brand-600' },
            { label: 'Comprensión Lectora', val: s.skills.reading || 0, color: 'bg-accent-600' },
            { label: 'Comprensión Auditiva', val: s.skills.listening || 0, color: 'bg-amber-500' },
            { label: 'Producción Escrita & Oral', val: s.skills.speaking || 0, color: 'bg-emerald-600' }
        ];
        const maxVal = Math.max(100, ...skills.map((x) => x.val));

        this.app.openModal(`
            <div class="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                    <h3 class="text-lg font-extrabold text-slate-900 dark:text-white">Mapa de Competencias & Progreso</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400">XP Acumulado: ${s.xp} XP · Racha: ${s.streak} días · Nivel activo: ${s.level}</p>
                </div>
                <button data-action="close-modal" class="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>
            <div class="p-5 sm:p-6 space-y-4 overflow-y-auto">
                ${skills.map((sk) => {
                    const pct = Math.min(100, Math.round((sk.val / maxVal) * 100));
                    return `
                        <div class="space-y-1.5">
                            <div class="flex justify-between text-xs font-bold">
                                <span>${sk.label}</span>
                                <span class="font-mono">${sk.val} pts</span>
                            </div>
                            <div class="w-full h-2.5 rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
                                <div class="h-full ${sk.color}" style="width: ${pct}%"></div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `);
    }
}

