const SYNTAX_BUILDER_DATA = {
    A1: [
        { hint: 'Orden básico de pregunta con Wh- y Presente Simple', words: ['Where', 'does', 'your', 'sister', 'work', '?'] },
        { hint: 'Verbo To Be con edad y profesión', words: ['My', 'brother', 'is', 'twenty-five', 'years', 'old', '.'] }
    ],
    A2: [
        { hint: 'Pasado Continuo interrumpido por Pasado Simple', words: ['I', 'was', 'cooking', 'when', 'you', 'called', 'me', '.'] },
        { hint: 'Orden correcto de adjetivo + enough', words: ['This', 'room', 'is', 'not', 'big', 'enough', '.'] }
    ],
    B1: [
        { hint: 'Segundo Condicional para consejo', words: ['If', 'I', 'were', 'you,', 'I', 'would', 'accept', 'it', '.'] },
        { hint: 'Present Perfect con duración (for)', words: ['She', 'has', 'lived', 'here', 'for', 'five', 'years', '.'] }
    ],
    B2: [
        { hint: 'Condicional Mixto (condición pasada + resultado presente)', words: ['If', 'I', 'had', 'studied,', 'I', 'would', 'know', 'now', '.'] },
        { hint: 'Causativo: encargar un servicio', words: ['We', 'are', 'having', 'our', 'office', 'painted', 'tomorrow', '.'] }
    ],
    C1: [
        { hint: 'Inversión enfática con Not only', words: ['Not', 'only', 'did', 'she', 'win,', 'but', 'she', 'also', 'broke', 'records', '.'] },
        { hint: 'Oración escindida (Wh-Cleft)', words: ['What', 'we', 'need', 'most', 'is', 'clear', 'evidence', '.'] }
    ],
    C2: [
        { hint: 'Inversión concesiva culta', words: ['Ingenious', 'though', 'the', 'theory', 'is,', 'it', 'lacks', 'proof', '.'] },
        { hint: 'Contrafactual preposicional invertido', words: ['Had', 'it', 'not', 'been', 'for', 'her,', 'we', 'would', 'have', 'failed', '.'] }
    ]
};

const SCAFFOLDING_BY_LEVEL = {
    A1: [
        "Hello! My name is... and I live in...",
        "I usually wake up at... and I work/study...",
        "In my free time, I like reading and..."
    ],
    A2: [
        "Yesterday I went to... because I wanted to...",
        "Next weekend I am going to visit...",
        "I think learning English is important because..."
    ],
    B1: [
        "I have been working on... for the last two years.",
        "If I had more free time, I would definitely...",
        "Although it can be challenging, I really enjoy..."
    ],
    B2: [
        "Looking back, I wish I had started practicing earlier.",
        "By the end of this year, I will have achieved...",
        "On the one hand..., yet on the other hand..."
    ],
    C1: [
        "What strikes me most about this topic is...",
        "Not only does this approach save time, but it also...",
        "Had we anticipated that issue, we might have..."
    ],
    C2: [
        "Compelling though that argument appears, one must consider...",
        "Far from resolving the dilemma, it raises further questions.",
        "Be that as it may, the long-term implications remain significant."
    ]
};

/* Banco de 36 preguntas diagnósticas (A1–C2) sin etiquetas ni pistas previas durante el examen */
