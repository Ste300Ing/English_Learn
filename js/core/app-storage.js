class AppStorage {
    constructor() {
        this.KEY = 'fluentlab_state_v3';
        this.state = this.load();
    }

    getDefaultState() {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        return {
            level: 'B1',
            theme: prefersDark ? 'dark' : 'light',
            xp: 0,
            dailyXp: 0,
            lastActiveDate: new Date().toDateString(),
            streak: 1,
            skills: { grammar: 0, reading: 0, listening: 0, speaking: 0 },
            studiedTopics: [],
            notebook: [],
            customApiKey: '',
            lexiconCache: {},
            questionHistory: { seen: {}, tick: 0 },
            aiRecent: []
        };
    }

    load() {
        try {
            const raw = localStorage.getItem(this.KEY);
            if (!raw) return this.getDefaultState();
            const parsed = JSON.parse(raw);
            const def = this.getDefaultState();
            const merged = {
                ...def,
                ...parsed,
                skills: { ...def.skills, ...(parsed.skills || {}) },
                studiedTopics: Array.isArray(parsed.studiedTopics) ? parsed.studiedTopics : [],
                notebook: Array.isArray(parsed.notebook) ? parsed.notebook : [],
                lexiconCache: parsed.lexiconCache || {},
            questionHistory: (parsed.questionHistory && parsed.questionHistory.seen) ? parsed.questionHistory : def.questionHistory,
            aiRecent: Array.isArray(parsed.aiRecent) ? parsed.aiRecent : []
            };
            const today = new Date().toDateString();
            if (merged.lastActiveDate !== today) {
                merged.dailyXp = 0;
                merged.lastActiveDate = today;
            }
            return merged;
        } catch (err) {
            console.warn('Error leyendo localStorage:', err);
            return this.getDefaultState();
        }
    }

    save() {
        try {
            localStorage.setItem(this.KEY, JSON.stringify(this.state));
        } catch (err) {
            console.warn('Error guardando en localStorage:', err);
        }
    }
}

