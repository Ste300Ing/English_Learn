class LexiconInspector {
    constructor(storage, gemini, speech) {
        this.storage = storage;
        this.gemini = gemini;
        this.speech = speech;
        this.popover = document.getElementById('lexicon-popover');
        this.currentWord = '';
    }

    async inspect(word, anchorEl) {
        const clean = String(word || '').replace(/[^a-zA-Z'-]/g, '').trim();
        if (!clean) return;
        this.currentWord = clean;

        const lower = clean.toLowerCase();
        const cached = LEXICON_DICT[lower] || this.storage.state.lexiconCache[lower];

        document.getElementById('lex-word').textContent = clean;
        document.getElementById('lex-ipa').textContent = cached?.ipa || '/.../';
        document.getElementById('lex-pos').textContent = cached?.pos || 'lexicon';
        document.getElementById('lex-es').textContent = cached?.es || 'Consultando significado contextual...';
        document.getElementById('lex-ex').textContent = cached?.ex || `Click audio icon to hear "${clean}".`;

        this.positionPopover(anchorEl);
        this.popover.classList.remove('hidden');

        if (!cached) {
            const prompt = `Provide a concise Spanish dictionary entry for the English word "${clean}". Return JSON with keys: ipa (phonetic transcription in slashes), pos (part of speech in English), es (accurate Spanish translation), ex (one short natural English example sentence).`;
            const schema = {
                type: 'OBJECT',
                properties: {
                    ipa: { type: 'STRING' },
                    pos: { type: 'STRING' },
                    es: { type: 'STRING' },
                    ex: { type: 'STRING' }
                },
                required: ['ipa', 'pos', 'es', 'ex']
            };
            const res = await this.gemini.generateJson(prompt, schema);
            if (res && res.es) {
                this.storage.state.lexiconCache[lower] = res;
                this.storage.save();
                if (this.currentWord.toLowerCase() === lower) {
                    document.getElementById('lex-ipa').textContent = res.ipa || '/.../';
                    document.getElementById('lex-pos').textContent = res.pos || 'word';
                    document.getElementById('lex-es').textContent = res.es;
                    document.getElementById('lex-ex').textContent = res.ex || '';
                }
            } else if (this.currentWord.toLowerCase() === lower) {
                document.getElementById('lex-ipa').textContent = `/${lower}/`;
                document.getElementById('lex-pos').textContent = 'English term';
                document.getElementById('lex-es').textContent = `Término en inglés: "${clean}" (pulsa el icono de audio para escuchar su pronunciación).`;
                document.getElementById('lex-ex').textContent = 'Guarda esta expresión en tu Cuaderno SRS si deseas practicarla luego.';
            }
        }
    }

    positionPopover(anchorEl) {
        if (!anchorEl) return;
        const rect = anchorEl.getBoundingClientRect();
        const popW = 300;
        const left = Math.min(Math.max(12, rect.left), window.innerWidth - popW - 12);
        const top = rect.bottom + 180 > window.innerHeight
            ? Math.max(12, rect.top - 175)
            : rect.bottom + 8;
        this.popover.style.left = `${left}px`;
        this.popover.style.top = `${top}px`;
    }

    speakCurrent() {
        if (this.currentWord) {
            this.speech.speak(this.currentWord, 0.92);
        }
    }

    close() {
        this.popover.classList.add('hidden');
    }
}

