class GeminiService {
    constructor(storage) {
        this.storage = storage;
    }

    getApiKey() {
        try {
            const custom = (this.storage?.state?.customApiKey || '').trim();
            if (custom) return custom;
        } catch (_) {}
        return '';
    }

    /** Sin clave no hay llamadas de red (antes cada intento esperaba ~18 s a un error seguro). */
    hasKey() {
        return this.getApiKey().length > 0;
    }

    async fetchWithBackoff(url, body, maxRetries = 1) {
        let lastError = null;
        for (let attempt = 0; attempt <= maxRetries; attempt++) {
            const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
            const timeoutId = controller ? setTimeout(() => controller.abort(), 9000) : null;
            try {
                const res = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(body),
                    signal: controller ? controller.signal : undefined
                });
                if (timeoutId) clearTimeout(timeoutId);
                if (!res.ok) {
                    throw new Error(`HTTP ${res.status}`);
                }
                return await res.json();
            } catch (err) {
                if (timeoutId) clearTimeout(timeoutId);
                lastError = err;
                if (attempt < maxRetries) {
                    await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
                }
            }
        }
        throw lastError || new Error('Error de red con Gemini');
    }

    async generateJson(prompt, schema) {
        if (!this.hasKey()) return null;
        const apiKey = this.getApiKey();
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey ? encodeURIComponent(apiKey) : ''}`;
        try {
            const payload = {
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.85,
                    responseMimeType: 'application/json'
                }
            };
            if (schema) {
                payload.generationConfig.responseSchema = schema;
            }
            const data = await this.fetchWithBackoff(url, payload, 1);
            const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            if (!rawText) return null;
            return JSON.parse(rawText);
        } catch (err) {
            return null;
        }
    }

    async generateText(prompt) {
        if (!this.hasKey()) return null;
        const apiKey = this.getApiKey();
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey ? encodeURIComponent(apiKey) : ''}`;
        try {
            const payload = {
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.75
                }
            };
            const data = await this.fetchWithBackoff(url, payload, 1);
            const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            return rawText.trim() || null;
        } catch (err) {
            return null;
        }
    }
}

