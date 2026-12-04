const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const LEXICON_DICT = {
    am: { ipa: '/æm/', pos: 'verb (to be)', es: 'soy / estoy (1ª persona singular)', ex: 'I am ready to learn English.' },
    is: { ipa: '/ɪz/', pos: 'verb (to be)', es: 'es / está (3ª persona singular)', ex: 'She is an architect in Madrid.' },
    are: { ipa: '/ɑːr/', pos: 'verb (to be)', es: 'eres / somos / son / están', ex: 'They are very friendly neighbors.' },
    architect: { ipa: '/ˈɑːrkɪtekt/', pos: 'noun', es: 'arquitecto / arquitecta', ex: 'My brother is an architect.' },
    usually: { ipa: '/ˈjuːʒuəli/', pos: 'adverb', es: 'usualmente / normalmente', ex: 'I usually wake up at seven.' },
    commute: { ipa: '/kəˈmjuːt/', pos: 'verb / noun', es: 'desplazarse al trabajo / trayecto diario', ex: 'She commutes by train every morning.' },
    luggage: { ipa: '/ˈlʌɡɪdʒ/', pos: 'uncountable noun', es: 'equipaje (incontable en inglés)', ex: 'How much luggage are you carrying?' },
    advice: { ipa: '/ədˈvaɪs/', pos: 'uncountable noun', es: 'consejo / consejos (incontable)', ex: 'Can you give me a piece of advice?' },
    honest: { ipa: '/ˈɒnɪst/', pos: 'adjective', es: 'honesto / sincero (h muda: an honest)', ex: 'He is an honest colleague.' },
    although: { ipa: '/ɔːlˈðəʊ/', pos: 'conjunction', es: 'aunque / a pesar de que', ex: 'Although it rained, we went hiking.' },
    despite: { ipa: '/dɪˈspaɪt/', pos: 'preposition', es: 'a pesar de (+ sustantivo / -ing)', ex: 'Despite the traffic, we arrived early.' },
    schedule: { ipa: '/ˈʃedjuːl/', pos: 'noun / verb', es: 'horario / cronograma / programar', ex: 'Let us check tomorrow’s schedule.' },
    deadline: { ipa: '/ˈdedlaɪn/', pos: 'noun', es: 'fecha límite / plazo de entrega', ex: 'The deadline for the report is Friday.' },
    milestone: { ipa: '/ˈmaɪlstəʊn/', pos: 'noun', es: 'hito / logro clave', ex: 'Launching the beta was a major milestone.' },
    reliable: { ipa: '/rɪˈlaɪəbl/', pos: 'adjective', es: 'fiable / de confianza', ex: 'This train line is remarkably reliable.' },
    seldom: { ipa: '/ˈseldəm/', pos: 'adverb', es: 'rara vez / pocas veces', ex: 'Seldom have I seen such dedication.' },
    notwithstanding: { ipa: '/ˌnɒtwɪθˈstændɪŋ/', pos: 'preposition / adverb', es: 'no obstante / a pesar de', ex: 'Notwithstanding minor delays, the launch succeeded.' },
    unanimous: { ipa: '/juːˈnænɪməs/', pos: 'adjective', es: 'unánime', ex: 'The jury reached a unanimous verdict.' },
    scrutiny: { ipa: '/ˈskruːtəni/', pos: 'noun', es: 'escrutinio / examen minucioso', ex: 'The proposal is under close scrutiny.' },
    ubiquitous: { ipa: '/juːˈbɪkwɪtəs/', pos: 'adjective', es: 'ubicuo / omnipresente', ex: 'Smartphones have become ubiquitous.' },
    ephemeral: { ipa: '/ɪˈfemərəl/', pos: 'adjective', es: 'efímero / pasajero', ex: 'Fame on social media is often ephemeral.' },
    alleviate: { ipa: '/əˈliːvieɪt/', pos: 'verb', es: 'aliviar / mitigar', ex: 'New policies aim to alleviate congestion.' },
    coherent: { ipa: '/kəʊˈhɪərənt/', pos: 'adjective', es: 'coherente / lógico', ex: 'She presented a clear and coherent argument.' },
    outcome: { ipa: '/ˈaʊtkʌm/', pos: 'noun', es: 'resultado / desenlace', ex: 'We are optimistic about the final outcome.' }
};

