class DomHelper {
    static escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    static makeClickableText(sentence) {
        const raw = String(sentence ?? '');
        return raw.split(/(\s+)/).map((token) => {
            if (/^\s+$/.test(token)) return token;
            const clean = token.replace(/^[^a-zA-Z’']+|[^a-zA-Z’']+$/g, '');
            if (!clean || clean.length < 2) return this.escapeHtml(token);
            return `<span class="clickable-word" data-word="${this.escapeHtml(clean)}">${this.escapeHtml(token)}</span>`;
        }).join('');
    }
}

