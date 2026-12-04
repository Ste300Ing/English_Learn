class SpeechService {
    constructor() {
        this.synth = window.speechSynthesis || null;
        this.voices = [];
        this.recognition = null;
        this.isListening = false;
        this.manualStop = false;
        this.accumulatedText = '';
        this.silenceTimer = null;

        if (this.synth) {
            const loadVoices = () => {
                this.voices = this.synth.getVoices() || [];
            };
            loadVoices();
            this.synth.onvoiceschanged = loadVoices;
        }
    }

    speak(text, rate = 1.0, onEnd = null) {
        if (!this.synth || !text) {
            if (onEnd) onEnd();
            return;
        }
        try {
            this.synth.cancel();
            const utter = new SpeechSynthesisUtterance(text);
            utter.lang = 'en-US';
            utter.rate = rate;
            const preferred = this.voices.find((v) => /en[-_]US/i.test(v.lang) && /(Google|Natural|Samantha|Jenny|Aria|Guy)/i.test(v.name))
                || this.voices.find((v) => /en[-_](US|GB)/i.test(v.lang));
            if (preferred) utter.voice = preferred;
            utter.onend = () => { if (onEnd) onEnd(); };
            utter.onerror = () => { if (onEnd) onEnd(); };
            this.synth.speak(utter);
        } catch (err) {
            if (onEnd) onEnd();
        }
    }

    stopSpeaking() {
        if (this.synth) {
            try { this.synth.cancel(); } catch (_) {}
        }
    }

    startListening({ onInterim, onFinalSubmit, onStateChange, onError }) {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) {
            if (onError) onError('Tu navegador no soporta reconocimiento de voz. Usa el campo de texto inferior.');
            return false;
        }
        this.stopListening(true);

        try {
            const rec = new SpeechRec();
            rec.lang = 'en-US';
            rec.continuous = true;
            rec.interimResults = true;
            this.recognition = rec;
            this.isListening = true;
            this.manualStop = false;
            this.accumulatedText = '';

            if (onStateChange) onStateChange(true);

            const resetSilenceTimer = () => {
                if (this.silenceTimer) clearTimeout(this.silenceTimer);
                this.silenceTimer = setTimeout(() => {
                    const finalStr = this.accumulatedText.trim();
                    if (finalStr && this.isListening) {
                        this.stopListening(true);
                        if (onFinalSubmit) onFinalSubmit(finalStr);
                    }
                }, 2800);
            };

            rec.onresult = (event) => {
                let finalChunk = '';
                let interimChunk = '';
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const t = event.results[i][0].transcript;
                    if (event.results[i].isFinal) {
                        finalChunk += t + ' ';
                    } else {
                        interimChunk += t;
                    }
                }
                if (finalChunk) {
                    this.accumulatedText = (this.accumulatedText + ' ' + finalChunk).trim();
                }
                const display = (this.accumulatedText + ' ' + interimChunk).trim();
                if (onInterim) onInterim(display);
                if (display) resetSilenceTimer();
            };

            rec.onerror = (event) => {
                if (event.error === 'no-speech' && !this.manualStop) return;
                this.isListening = false;
                if (this.silenceTimer) clearTimeout(this.silenceTimer);
                if (onStateChange) onStateChange(false);
                if (event.error !== 'aborted' && onError) {
                    onError(`Micrófono: ${event.error}. Verifica permisos del navegador.`);
                }
            };

            rec.onend = () => {
                if (this.isListening && !this.manualStop) {
                    try { rec.start(); } catch (_) {}
                    return;
                }
                this.isListening = false;
                if (onStateChange) onStateChange(false);
            };

            rec.start();
            return true;
        } catch (err) {
            this.isListening = false;
            if (onStateChange) onStateChange(false);
            if (onError) onError('No se pudo activar el micrófono.');
            return false;
        }
    }

    stopListening(silent = false) {
        this.manualStop = true;
        this.isListening = false;
        if (this.silenceTimer) {
            clearTimeout(this.silenceTimer);
            this.silenceTimer = null;
        }
        const pending = this.accumulatedText.trim();
        this.accumulatedText = '';
        if (this.recognition) {
            try { this.recognition.stop(); } catch (_) {}
            this.recognition = null;
        }
        return silent ? '' : pending;
    }
}

