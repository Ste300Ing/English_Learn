class AiSettingsModule {
    constructor(app) {
        this.app = app;
    }

    open() {
        const currentKey = this.app.storage.state.customApiKey || '';
        this.app.openModal(`
            <div class="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                    <h3 class="text-lg font-extrabold text-slate-900 dark:text-white">Configuración del Motor IA (Gemini)</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400">Opcional: si usas la app fuera de este entorno, puedes guardar aquí tu propia clave API de Google AI Studio.</p>
                </div>
                <button data-action="close-modal" class="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>
            <form id="ai-settings-form" class="p-5 sm:p-6 space-y-4">
                <div class="space-y-1.5">
                    <label class="text-xs font-bold text-slate-700 dark:text-slate-300">Gemini API Key (almacenada únicamente en tu navegador)</label>
                    <input type="password" id="ai-custom-key-input" value="${DomHelper.escapeHtml(currentKey)}"
                        placeholder="AIzaSy... (dejar vacío para usar clave integrada)"
                        class="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 font-mono text-xs" />
                </div>
                <div class="flex justify-end gap-2">
                    <button type="button" data-action="close-modal" class="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400">Cancelar</button>
                    <button type="submit" class="px-5 py-2 rounded-xl bg-brand-600 text-white text-xs font-extrabold">Guardar configuración</button>
                </div>
            </form>
        `);
    }
}

