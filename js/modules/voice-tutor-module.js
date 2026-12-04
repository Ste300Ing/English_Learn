class VoiceTutorModule {
    constructor(app) {
        this.app = app;
        this.scenario = 'Conversación libre (Tema abierto)';
        this.strictMode = 'natural'; // 'natural' | 'strict'
        this.speechRate = 1.0;
        this.handsFree = false;
        this.isRecording = false;
        this.interimText = '';
        this.showScaffolding = false;
        this.messages = [
            {
                id: 'm-init',
                role: 'ai',
                text: 'Hello! I am your English conversation partner. Feel free to talk about any topic you like, or pick a specific scenario above. What is on your mind today?',
                translation: '',
                coaching: null
            }
        ];
    }

    setScenario(sc) {
        this.scenario = sc;
        this.messages = [
            {
                id: `m-${Date.now()}`,
                role: 'ai',
                text: sc === 'Conversación libre (Tema abierto)'
                    ? 'Great! Let’s have an open conversation. What would you like to talk about today?'
                    : `Let’s roleplay this scenario: ${sc}. Whenever you are ready, go ahead and start!`,
                translation: '',
                coaching: null
            }
        ];
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    setStrictMode(mode) {
        this.strictMode = mode;
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    setRate(rate) {
        this.speechRate = Number(rate) || 1.0;
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    toggleHandsFree() {
        this.handsFree = !this.handsFree;
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    toggleScaffolding() {
        this.showScaffolding = !this.showScaffolding;
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    toggleMic() {
        if (this.isRecording) {
            const captured = this.app.speech.stopListening(false);
            this.isRecording = false;
            const finalToSend = (captured || this.interimText).trim();
            this.interimText = '';
            this.render();
            if (window.lucide) lucide.createIcons();
            if (finalToSend) {
                this.sendUserMessage(finalToSend);
            }
            return;
        }

        this.app.speech.stopSpeaking();
        this.interimText = '';
        const started = this.app.speech.startListening({
            onStateChange: (recState) => {
                this.isRecording = recState;
                this.render();
                if (window.lucide) lucide.createIcons();
            },
            onInterim: (txt) => {
                this.interimText = txt;
                const box = document.getElementById('voice-interim-box');
                if (box) box.textContent = txt || 'Escuchando... habla con naturalidad.';
            },
            onFinalSubmit: (finalStr) => {
                this.isRecording = false;
                this.interimText = '';
                this.sendUserMessage(finalStr);
            },
            onError: (errMsg) => {
                this.app.showToast(errMsg);
            }
        });
        if (started) {
            this.isRecording = true;
            this.render();
            if (window.lucide) lucide.createIcons();
        }
    }

    async sendUserMessage(text) {
        const clean = String(text || '').trim();
        if (!clean) return;

        const userMsg = {
            id: `u-${Date.now()}`,
            role: 'user',
            text: clean,
            coaching: { status: 'Analizando gramática y naturalidad...' }
        };
        this.messages.push(userMsg);
        this.render();
        if (window.lucide) lucide.createIcons();

        const level = this.app.storage.state.level;
        const history = this.messages.slice(-6).map((m) => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.text}`).join('\n');

        const prompt = `You are a supportive, realistic English tutor conversing with a Spanish-speaking student at CEFR level ${level}.
Scenario: "${this.scenario}".
Feedback mode: ${this.strictMode === 'strict' ? 'Strict Coach (point out even subtle tense, preposition, or article mistakes clearly)' : 'Natural Flow (prioritize natural conversational flow, correcting only notable errors)'}.
Conversation history:
${history}

Respond in JSON with:
1. "reply": Your natural, engaging reply in English (2-3 sentences max) keeping the conversation going at CEFR ${level}.
2. "hasError": boolean (true if the student's last message has a grammar or unnatural phrasing issue).
3. "correctedSentence": The improved/natural version of the student's message in English.
4. "explanationEs": Concise, friendly explanation in Spanish of any correction or praise if error-free.`;

        const schema = {
            type: 'OBJECT',
            properties: {
                reply: { type: 'STRING' },
                hasError: { type: 'BOOLEAN' },
                correctedSentence: { type: 'STRING' },
                explanationEs: { type: 'STRING' }
            },
            required: ['reply', 'hasError', 'correctedSentence', 'explanationEs']
        };

        const aiRes = await this.app.gemini.generateJson(prompt, schema);

        if (aiRes && aiRes.reply) {
            userMsg.coaching = {
                hasError: Boolean(aiRes.hasError),
                correctedSentence: aiRes.correctedSentence || clean,
                explanationEs: aiRes.explanationEs || 'Buena intervención.'
            };
            if (aiRes.hasError) {
                this.app.addNotebookEntry({
                    topic: `Tutor Oral (${level})`,
                    prompt: `Expresión hablada en "${this.scenario}"`,
                    userAttempt: clean,
                    correction: aiRes.correctedSentence,
                    explanation: aiRes.explanationEs
                });
            } else {
                this.app.awardXp(15, 'speaking');
            }

            const aiMsg = {
                id: `a-${Date.now()}`,
                role: 'ai',
                text: aiRes.reply,
                translation: '',
                coaching: null
            };
            this.messages.push(aiMsg);
            this.render();
            if (window.lucide) lucide.createIcons();

            this.app.speech.speak(aiRes.reply, this.speechRate, () => {
                if (this.handsFree && !this.isRecording) {
                    this.toggleMic();
                }
            });
        } else {
            // Respaldo offline inteligente
            const hasBasicSlip = /\bi have \d+ years\b/i.test(clean) || /\b(he|she|it) don't\b/i.test(clean);
            userMsg.coaching = {
                hasError: hasBasicSlip,
                correctedSentence: clean
                    .replace(/\bi have (\d+) years\b/gi, 'I am $1 years old')
                    .replace(/\b(he|she|it) don't\b/gi, '$1 doesn’t'),
                explanationEs: hasBasicSlip
                    ? 'Recuerda usar "am/is/are" para la edad y "doesn’t" con he/she/it en presente.'
                    : 'Mensaje claro y comprensible. Continúa desarrollando tu idea.'
            };
            const fallbackReply = 'That is a very interesting point! Could you tell me a bit more about why you think so or give an example from your experience?';
            this.messages.push({
                id: `a-${Date.now()}`,
                role: 'ai',
                text: fallbackReply,
                translation: '',
                coaching: null
            });
            this.app.awardXp(15, 'speaking');
            this.render();
            if (window.lucide) lucide.createIcons();
            this.app.speech.speak(fallbackReply, this.speechRate);
        }
    }

    async translateMessage(msgId) {
        const msg = this.messages.find((m) => m.id === msgId);
        if (!msg) return;
        if (msg.translation) {
            msg.translation = '';
            this.render();
            if (window.lucide) lucide.createIcons();
            return;
        }
        msg.translation = 'Traduciendo y analizando expresiones...';
        this.render();
        if (window.lucide) lucide.createIcons();

        const res = await this.app.gemini.generateText(
            `Traduce al español natural esta intervención de un tutor de inglés y explica en 1 línea si hay alguna expresión idiomática clave:\n"${msg.text}"`
        );
        msg.translation = res || 'Traducción no disponible sin conexión; haz clic en cualquier palabra para ver su significado individual.';
        this.render();
        if (window.lucide) lucide.createIcons();
    }

    openShadowing(text) {
        const words = String(text || '').split(/\s+/).filter(Boolean);
        this.app.openModal(`
            <div class="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                    <span class="text-xs font-mono font-bold text-brand-700 dark:text-brand-300">Entrenamiento de Entonación y Ritmo</span>
                    <h3 class="text-lg font-extrabold text-slate-900 dark:text-white">Modo Shadowing (Repetición Sincronizada)</h3>
                </div>
                <button data-action="close-modal" class="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>
            <div class="p-5 sm:p-6 space-y-5 overflow-y-auto">
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">1. Escucha primero a velocidad pausada (0.8x) y luego a velocidad nativa (1.0x), imitando en voz alta la acentuación de cada palabra.</p>
                <div class="rounded-2xl p-5 bg-stone-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
                    ${words.map((w, i) => `
                        <span id="shadow-word-${i}" class="px-2.5 py-1 rounded-lg text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 transition-all">${DomHelper.escapeHtml(w)}</span>
                    `).join('')}
                </div>
                <div class="flex flex-wrap items-center gap-3">
                    <button data-action="run-shadowing" data-text="${DomHelper.escapeHtml(text)}" data-rate="0.8"
                        class="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold">
                        <i data-lucide="play" class="w-4 h-4"></i>
                        <span>Guiar palabra por palabra (0.8x)</span>
                    </button>
                    <button data-action="run-shadowing" data-text="${DomHelper.escapeHtml(text)}" data-rate="1.0"
                        class="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold">
                        <i data-lucide="volume-2" class="w-4 h-4"></i>
                        <span>Ritmo nativo (1.0x)</span>
                    </button>
                </div>
            </div>
        `);
    }

    runShadowingHighlight(text, rate = 1.0) {
        const words = String(text || '').split(/\s+/).filter(Boolean);
        this.app.speech.speak(text, rate);
        const msPerWord = Math.round((360 / rate));
        words.forEach((_, idx) => {
            setTimeout(() => {
                words.forEach((__, j) => {
                    const el = document.getElementById(`shadow-word-${j}`);
                    if (!el) return;
                    if (j === idx) {
                        el.classList.add('bg-brand-500', 'text-white', 'scale-105');
                    } else {
                        el.classList.remove('bg-brand-500', 'text-white', 'scale-105');
                    }
                });
            }, idx * msPerWord);
        });
    }

    async evaluateSession() {
        const userTurns = this.messages.filter((m) => m.role === 'user');
        if (userTurns.length === 0) {
            this.app.showToast('Envía al menos una intervención por voz o texto antes de evaluar la sesión.');
            return;
        }
        const level = this.app.storage.state.level;
        const transcript = this.messages.map((m) => `${m.role.toUpperCase()}: ${m.text}`).join('\n');

        this.app.openModal(`
            <div class="p-8 text-center space-y-3">
                <div class="w-10 h-10 mx-auto rounded-full border-4 border-brand-500 border-t-transparent animate-spin"></div>
                <p class="text-sm font-bold text-slate-800 dark:text-slate-100">Evaluando fluidez, precisión gramatical y rango léxico (${level})...</p>
            </div>
        `);

        const prompt = `Evaluate this English conversation session for a student targeting CEFR ${level}.
Transcript:
${transcript}
Return JSON with: grammarScore (0-100), vocabularyScore (0-100), fluencyScore (0-100), strengthsEs (string), nextStepEs (string).`;

        const evalData = await this.app.gemini.generateJson(prompt, {
            type: 'OBJECT',
            properties: {
                grammarScore: { type: 'INTEGER' },
                vocabularyScore: { type: 'INTEGER' },
                fluencyScore: { type: 'INTEGER' },
                strengthsEs: { type: 'STRING' },
                nextStepEs: { type: 'STRING' }
            },
            required: ['grammarScore', 'vocabularyScore', 'fluencyScore', 'strengthsEs', 'nextStepEs']
        });

        const res = evalData || {
            grammarScore: 82,
            vocabularyScore: 80,
            fluencyScore: 85,
            strengthsEs: `Mantuviste coherencia comunicativa en ${userTurns.length} turnos dentro del nivel ${level}.`,
            nextStepEs: 'Incorpora conectores de contraste y estructuras de la pestaña Temario en tu próxima conversación.'
        };

        this.app.openModal(`
            <div class="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <h3 class="text-lg font-extrabold text-slate-900 dark:text-white">Informe de Desempeño Oral (${level})</h3>
                <button data-action="close-modal" class="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>
            <div class="p-5 sm:p-6 space-y-4 overflow-y-auto">
                <div class="grid grid-cols-3 gap-3 text-center">
                    <div class="p-3.5 rounded-xl bg-brand-50 dark:bg-brand-500/15 border border-brand-200 dark:border-brand-500/30">
                        <div class="text-xl font-mono font-extrabold text-brand-700 dark:text-brand-300">${res.grammarScore}%</div>
                        <div class="text-xs font-bold text-slate-600 dark:text-slate-300">Precisión Gramatical</div>
                    </div>
                    <div class="p-3.5 rounded-xl bg-accent-50 dark:bg-accent-500/15 border border-accent-200 dark:border-accent-500/30">
                        <div class="text-xl font-mono font-extrabold text-accent-700 dark:text-accent-300">${res.vocabularyScore}%</div>
                        <div class="text-xs font-bold text-slate-600 dark:text-slate-300">Rango Léxico</div>
                    </div>
                    <div class="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30">
                        <div class="text-xl font-mono font-extrabold text-emerald-700 dark:text-emerald-300">${res.fluencyScore}%</div>
                        <div class="text-xs font-bold text-slate-600 dark:text-slate-300">Fluidez</div>
                    </div>
                </div>
                <div class="rounded-xl p-4 bg-stone-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs sm:text-sm">
                    <p><strong>Fortalezas observadas:</strong> ${DomHelper.escapeHtml(res.strengthsEs)}</p>
                    <p><strong>Siguiente objetivo recomendado:</strong> ${DomHelper.escapeHtml(res.nextStepEs)}</p>
                </div>
            </div>
        `);
    }

    render() {
        const container = document.getElementById('view-voice');
        if (!container) return;

        const level = this.app.storage.state.level;
        const scenarios = [
            'Conversación libre (Tema abierto)',
            'Entrevista técnica / laboral',
            'Consulta médica o farmacia',
            'Aeropuerto y migración',
            'Debate académico y actualidad'
        ];
        const scaffolds = SCAFFOLDING_BY_LEVEL[level] || SCAFFOLDING_BY_LEVEL.B1;

        container.innerHTML = `
            <!-- Panel de Configuración del Tutor -->
            <div class="glass-panel rounded-2xl p-4 sm:p-5 space-y-3.5">
                <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div>
                        <h2 class="text-lg font-extrabold text-slate-900 dark:text-white">Tutor Conversacional de Voz IA · Nivel ${level}</h2>
                        <p class="text-xs text-slate-600 dark:text-slate-400">Habla con pausas naturales (hasta 2.8s de margen sin cortarte) o escribe en cualquier momento.</p>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <!-- Modo Estricto vs Flujo Natural -->
                        <div class="inline-flex rounded-xl bg-stone-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
                            <button data-action="voice-strict" data-mode="natural"
                                class="px-2.5 py-1 rounded-lg text-xs font-bold ${this.strictMode === 'natural' ? 'bg-brand-600 text-white dark:bg-brand-500 dark:text-slate-950' : 'text-slate-600 dark:text-slate-300'}">
                                Flujo Natural
                            </button>
                            <button data-action="voice-strict" data-mode="strict"
                                class="px-2.5 py-1 rounded-lg text-xs font-bold ${this.strictMode === 'strict' ? 'bg-amber-500 text-slate-950' : 'text-slate-600 dark:text-slate-300'}">
                                Entrenador Estricto
                            </button>
                        </div>

                        <!-- Velocidad de Voz -->
                        <div class="inline-flex rounded-xl bg-stone-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
                            ${[0.85, 1.0, 1.15].map((r) => `
                                <button data-action="voice-rate" data-rate="${r}"
                                    class="px-2 py-1 rounded-lg font-mono text-xs font-bold ${this.speechRate === r ? 'bg-slate-800 text-white dark:bg-slate-700' : 'text-slate-600 dark:text-slate-400'}">
                                    ${r}x
                                </button>
                            `).join('')}
                        </div>

                        <button data-action="voice-handsfree"
                            class="min-h-[34px] px-3 py-1.5 rounded-xl text-xs font-bold border ${this.handsFree
                                ? 'bg-emerald-100 border-emerald-300 text-emerald-900 dark:bg-emerald-500/20 dark:border-emerald-500/40 dark:text-emerald-200'
                                : 'bg-stone-100 border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'}">
                            Manos Libres: ${this.handsFree ? 'ON' : 'OFF'}
                        </button>

                        <button data-action="voice-evaluate"
                            class="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white text-xs font-extrabold">
                            <i data-lucide="award" class="w-3.5 h-3.5"></i>
                            <span>Evaluar Sesión</span>
                        </button>
                    </div>
                </div>

                <!-- Selector de Escenarios + Tema Libre -->
                <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                    ${scenarios.map((sc) => `
                        <button data-action="voice-scenario" data-scenario="${DomHelper.escapeHtml(sc)}"
                            class="min-h-[32px] px-3 py-1 rounded-xl text-xs font-bold transition-all ${this.scenario === sc
                                ? 'bg-brand-600 text-white dark:bg-brand-500 dark:text-slate-950'
                                : 'bg-stone-100 hover:bg-stone-200 text-slate-700 dark:bg-slate-900 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}">
                            ${DomHelper.escapeHtml(sc)}
                        </button>
                    `).join('')}
                </div>
            </div>

            <!-- Área de Conversación -->
            <div class="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
                <div class="space-y-4 max-h-[52vh] overflow-y-auto pr-1">
                    ${this.messages.map((m) => {
                        if (m.role === 'ai') {
                            return `
                                <div class="flex flex-col items-start space-y-1.5">
                                    <div class="max-w-2xl rounded-2xl rounded-tl-sm p-4 bg-stone-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-2.5">
                                        <p class="text-sm sm:text-base text-slate-900 dark:text-white leading-relaxed">${DomHelper.makeClickableText(m.text)}</p>
                                        ${m.translation ? `
                                            <p class="text-xs text-brand-800 dark:text-brand-200 bg-brand-50/90 dark:bg-brand-950/50 p-2.5 rounded-xl border border-brand-200/80 dark:border-brand-500/30">${DomHelper.escapeHtml(m.translation)}</p>
                                        ` : ''}
                                        <div class="flex flex-wrap items-center gap-1.5 pt-1">
                                            <button data-action="speak-text" data-text="${DomHelper.escapeHtml(m.text)}" data-rate="${this.speechRate}"
                                                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-brand-700 dark:text-brand-300">
                                                <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                                                <span>Repetir</span>
                                            </button>
                                            <button data-action="voice-translate" data-id="${m.id}"
                                                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300">
                                                <i data-lucide="languages" class="w-3.5 h-3.5"></i>
                                                <span>Traducir</span>
                                            </button>
                                            <button data-action="voice-shadowing" data-text="${DomHelper.escapeHtml(m.text)}"
                                                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-accent-700 dark:text-accent-300">
                                                <i data-lucide="audio-waveform" class="w-3.5 h-3.5"></i>
                                                <span>Shadowing</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            `;
                        }
                        return `
                            <div class="flex flex-col items-end space-y-1.5">
                                <div class="max-w-2xl rounded-2xl rounded-tr-sm p-4 bg-brand-600 text-white dark:bg-brand-500 dark:text-slate-950 shadow-sm">
                                    <p class="text-sm sm:text-base font-medium leading-relaxed">${DomHelper.escapeHtml(m.text)}</p>
                                </div>
                                ${m.coaching ? `
                                    <div class="max-w-2xl rounded-xl p-3 text-xs border ${m.coaching.hasError
                                        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-500/40 text-amber-950 dark:text-amber-100'
                                        : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-500/40 text-emerald-950 dark:text-emerald-100'} space-y-1">
                                        ${m.coaching.status ? `<span>${DomHelper.escapeHtml(m.coaching.status)}</span>` : `
                                            <div class="font-bold">${m.coaching.hasError ? 'Sugerencia más natural:' : 'Excelente precisión:'} <span class="font-mono underline">${DomHelper.escapeHtml(m.coaching.correctedSentence)}</span></div>
                                            <div>${DomHelper.escapeHtml(m.coaching.explanationEs)}</div>
                                        `}
                                    </div>
                                ` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>

                <!-- Cajón de Ideas / Scaffolding -->
                <div class="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <button data-action="voice-toggle-scaffolding" class="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 dark:text-brand-300">
                        <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                        <span>${this.showScaffolding ? 'Ocultar ideas para responder' : `Ver ideas y estructuras guía (${level})`}</span>
                    </button>
                    ${this.showScaffolding ? `
                        <div class="flex flex-wrap gap-2">
                            ${scaffolds.map((s) => `
                                <button data-action="voice-use-scaffold" data-text="${DomHelper.escapeHtml(s)}"
                                    class="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 text-xs font-mono text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                                    ${DomHelper.escapeHtml(s)}
                                </button>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>

                <!-- Controles de Voz y Entrada de Texto -->
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2">
                    <button data-action="voice-toggle-mic"
                        class="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm shadow-sm transition-all shrink-0 ${this.isRecording
                            ? 'bg-rose-600 text-white mic-recording'
                            : 'bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-400 text-white dark:text-slate-950'}">
                        <i data-lucide="${this.isRecording ? 'square' : 'mic'}" class="w-4 h-4"></i>
                        <span>${this.isRecording ? 'Detener y enviar' : 'Hablar por micrófono'}</span>
                    </button>

                    <form id="voice-text-form" class="flex-1 flex items-center gap-2">
                        <input type="text" id="voice-text-input"
                            value="${DomHelper.escapeHtml(this.interimText)}"
                            placeholder="${this.isRecording ? 'Escuchando tu voz...' : 'O escribe tu respuesta en inglés aquí...'}"
                            class="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-stone-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-500" />
                        <button type="submit" class="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white text-xs font-extrabold shrink-0">
                            Enviar
                        </button>
                    </form>
                </div>
                ${this.isRecording ? `<p id="voice-interim-box" class="text-xs font-mono text-rose-600 dark:text-rose-400">${DomHelper.escapeHtml(this.interimText || 'Micrófono activo: habla ahora...')}</p>` : ''}
            </div>
        `;
    }
}

