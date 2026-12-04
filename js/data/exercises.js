const EXERCISES_BY_LEVEL = {
    A1: [
        {
            type: "ABCD",
            tag: "Verbo To Be · A1",
            passage: "My name is Daniel. I am 26 years old and I am a software tester. My parents are not in Colombia right now; they are in Spain.",
            question: "Which sentence is grammatically correct according to the text and A1 rules?",
            options: [
                "Daniel is 26 years old and his parents are in Spain.",
                "Daniel has 26 years old and his parents is in Spain.",
                "Daniel are 26 years old and her parents are in Spain.",
                "Daniel has 26 years and his parents have in Spain."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: Usa 'is' para la edad (26 years old) y 'are' para el sujeto plural 'his parents'.",
                "Error típico del español: la edad no usa 'has', y 'his parents' es plural ('are', no 'is').",
                "'Daniel' es singular ('is', no 'are') y para un hombre el posesivo es 'his', no 'her'.",
                "Ni la edad ni la ubicación usan el verbo 'have'; ambos requieren el verbo 'to be'."
            ],
            explanation: "En inglés la edad y la ubicación usan siempre el verbo 'to be' (is / are)."
        },
        {
            type: "ABCD",
            tag: "Presente Simple · A1",
            passage: "Clara works at a hospital in Medellín. She usually wakes up at 5:30 AM, but she doesn't work on Sundays.",
            question: "What does Clara do on Sundays?",
            options: [
                "She doesn't work on Sundays.",
                "She doesn't works on Sundays.",
                "She no work on Sundays.",
                "She isn't work on Sundays."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: Con el auxiliar negativo 'doesn't', el verbo principal vuelve a su forma base ('work').",
                "Error frecuente: al usar 'doesn't', no se añade '-s' al verbo principal.",
                "En inglés no se niega un verbo en presente con 'no'; se necesita 'don't' o 'doesn't'.",
                "'Isn't' se usa con adjetivos o gerundios (-ing), no delante de un verbo base."
            ],
            explanation: "En Presente Simple negativo en 3ª persona se usa 'doesn't + verbo base'."
        },
        {
            type: "ABCD",
            tag: "Artículos & Preposiciones · A1",
            passage: "Our English class starts at 8:00 AM on Tuesday in Room 12. Please bring a notebook and an umbrella.",
            question: "Why do we say 'an umbrella' and 'on Tuesday'?",
            options: [
                "'Umbrella' starts with a vowel sound, and days of the week take 'on'.",
                "'Umbrella' is plural, and days of the week take 'in'.",
                "'Umbrella' starts with a consonant, and hours take 'on'.",
                "'Umbrella' is uncountable, and days of the week take 'at'."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'An' precede a sonidos vocálicos (/ʌmˈbrelə/) y los días llevan siempre 'on'.",
                "'Umbrella' es singular contable, y los días nunca llevan 'in'.",
                "Aunque empieza por vocal, el sonido es /ʌ/ (vocal), y las horas exactas llevan 'at'.",
                "'Umbrella' sí es contable, y 'at' es para horas exactas, no días."
            ],
            explanation: "Usamos 'an' antes de sonido vocálico, 'on' con días y 'at' con horas exactas."
        },
        {
            type: "CLOZE",
            tag: "Completar · To Be y Presente A1",
            instruction: "Completa los espacios con la forma correcta en presente:",
            template: "Hello! My sister ___ (be) a nurse. She ___ (live) in Cali and she ___ (not / like) cold weather.",
            blanks: [
                { answer: "is", hint: "to be (she)" },
                { answer: "lives", hint: "live en 3ª persona" },
                { answer: "doesn't like|does not like", hint: "negación 3ª persona" }
            ],
            explanation: "Con 'she' usamos 'is', añadimos '-s' a 'lives' en afirmativa y usamos 'doesn't like' en negativa."
        },
        {
            type: "CLOZE",
            tag: "Completar · There is/are y Cuantificadores A1",
            instruction: "Completa con there is, there are, some o any:",
            template: "___ two supermarkets near my apartment, but ___ ___ ___ bank on my street.",
            blanks: [
                { answer: "There are", hint: "Hay (plural)" },
                { answer: "there", hint: "sujeto existencial" },
                { answer: "isn't|is not", hint: "verbo negativo singular" },
                { answer: "any|a", hint: "ningún / un" }
            ],
            explanation: "Usamos 'There are' para plural ('two supermarkets') y 'there isn't any/a' para singular negativo."
        },
        {
            type: "REWRITE",
            tag: "Producción Escrita · A1",
            promptEs: "Escribe en inglés: 'Tengo 30 años, soy profesor y me gusta leer libros en la noche.'",
            targetEnglish: "I am 30 years old, I am a teacher, and I like reading books at night.",
            keyPoints: ["am 30", "teacher", "like"],
            explanation: "Recuerda usar 'I am' para edad y profesión ('a teacher') y 'at night'."
        },
        {
            type: "DICTATION",
            tag: "Dictado Auditivo · A1",
            audioText: "There is an honest doctor waiting in the hospital lobby right now.",
            hintEs: "Escucha con atención el artículo antes de 'honest' y escríbelo completo.",
            explanation: "'An honest doctor' lleva 'an' porque la 'h' es muda."
        }
    ],
    A2: [
        {
            type: "ABCD",
            tag: "Pasado Simple vs. Continuo · A2",
            passage: "Yesterday evening, Mateo was cooking dinner when his phone rang. He didn't answer it immediately because his hands were wet.",
            question: "Which rule explains 'was cooking' and 'didn't answer'?",
            options: [
                "'Was cooking' is an ongoing background action interrupted by 'rang'; 'didn't' is followed by a base verb.",
                "'Was cooking' is a finished habit, and 'didn't' requires a past verb.",
                "'Rang' is present simple, and 'were' is used with singular subjects.",
                "Both verbs describe future plans arranged for yesterday."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: Pasado Continuo para la acción en curso y Pasado Simple ('rang' / 'didn't answer') para la interrupción.",
                "Tras 'didn't' el verbo nunca va en pasado; va en infinitivo base ('answer').",
                "'Rang' es el pasado irregular de 'ring', y 'hands' es plural ('were').",
                "Ambas acciones ocurrieron en el pasado ('Yesterday evening')."
            ],
            explanation: "Combinamos Past Continuous (acción larga) con Past Simple (interrupción)."
        },
        {
            type: "ABCD",
            tag: "Present Perfect Inicial · A2",
            passage: "Elena has already sent the invitations for the workshop, but she hasn't booked the conference room yet.",
            question: "Why is 'yet' placed at the end of the second clause?",
            options: [
                "Because 'yet' goes at the end of negative sentences and questions in Present Perfect.",
                "Because 'yet' is only used in affirmative past simple sentences.",
                "Because 'hasn't' requires 'yet' before the main verb.",
                "Because 'yet' means 'never' in affirmative clauses."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'Yet' (todavía / aún) va al final de oraciones negativas e interrogativas en Present Perfect.",
                "'Yet' no se usa en afirmativas (para eso se usa 'already').",
                "Quien va antes del participio es 'already' o 'just', no 'yet'.",
                "'Yet' no significa 'never' en afirmativas."
            ],
            explanation: "'Already' va antes del participio en afirmativa; 'yet' va al final en negativa e interrogativa."
        },
        {
            type: "ABCD",
            tag: "Obligación vs. Prohibición · A2",
            passage: "At our company, casual clothes are allowed on Fridays, so employees don't have to wear a tie, though they mustn't share confidential passwords.",
            question: "What is the exact meaning of 'don't have to' in this context?",
            options: [
                "Wearing a tie is optional; there is no obligation.",
                "Wearing a tie is strictly forbidden by company rules.",
                "Employees are unable to buy a tie.",
                "Employees must wear a tie every Friday."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'Don't have to' indica ausencia de obligación (es opcional).",
                "Prohibición estricta se expresa con 'mustn't', no con 'don't have to'.",
                "No expresa incapacidad física, sino falta de obligatoriedad.",
                "Significa exactamente lo contrario: no es obligatorio."
            ],
            explanation: "'Don't have to' = no es necesario / opcional; 'mustn't' = prohibido."
        },
        {
            type: "CLOZE",
            tag: "Completar · Comparativos y Enough A2",
            instruction: "Completa los espacios correctamente:",
            template: "Taking the train is ___ (fast) than driving, and our new office is ___ ___ (big / enough) for twenty people.",
            blanks: [
                { answer: "faster", hint: "comparativo de fast" },
                { answer: "big", hint: "adjetivo" },
                { answer: "enough", hint: "suficientemente" }
            ],
            explanation: "Adjetivos cortos añaden '-er' en comparativo, y 'enough' siempre se coloca después del adjetivo."
        },
        {
            type: "CLOZE",
            tag: "Completar · Primer Condicional A2",
            instruction: "Completa la condición real en futuro:",
            template: "If you ___ (finish) the report early today, we ___ (review) it together tomorrow morning.",
            blanks: [
                { answer: "finish", hint: "Presente Simple tras If" },
                { answer: "will review|'ll review", hint: "Futuro con will" }
            ],
            explanation: "En el Primer Condicional usamos Presente Simple después de 'If' y 'will + verbo' en la cláusula principal."
        },
        {
            type: "REWRITE",
            tag: "Producción Escrita · A2",
            promptEs: "Escribe en inglés: 'Estaba estudiando cuando mi amigo me llamó ayer por la noche.'",
            targetEnglish: "I was studying when my friend called me last night.",
            keyPoints: ["was studying", "when", "called"],
            explanation: "Usa 'was studying' para la acción en progreso y 'called' (Past Simple) para la interrupción."
        },
        {
            type: "DICTATION",
            tag: "Dictado Auditivo · A2",
            audioText: "You don't have to wear a tie on Fridays, but you mustn't forget your badge.",
            hintEs: "Escribe exactamente la norma de oficina que escuchas.",
            explanation: "Observa la diferencia entre 'don't have to' y 'mustn't'."
        }
    ],
    B1: [
        {
            type: "ABCD",
            tag: "Present Perfect vs. Past Simple · B1",
            passage: "Nadia has worked as a UX researcher since 2021. Before that, she spent two years in Lisbon, where she learned Portuguese.",
            question: "Why does the first sentence use 'has worked' while the second uses 'spent'?",
            options: [
                "Because her UX role started in 2021 and continues now, whereas her time in Lisbon is completely finished.",
                "Because 'since' is always followed by Past Simple.",
                "Because 'spent' describes an action still happening today.",
                "Because Present Perfect cannot be used with years."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'Since 2021' conecta pasado con presente (Present Perfect), mientras que su etapa en Lisboa ya terminó (Past Simple).",
                "'Since + punto de inicio' exige Present Perfect, no Past Simple.",
                "'Spent' indica un período pasado cerrado ('Before that').",
                "Present Perfect sí se usa con años cuando van precedidos de 'since'."
            ],
            explanation: "Present Perfect = conexión con el presente ('since 2021'); Past Simple = etapa cerrada."
        },
        {
            type: "ABCD",
            tag: "Segundo Condicional · B1",
            passage: "If our team had a larger budget, we would expand our solar microgrid project to rural schools across the region.",
            question: "What does this sentence express?",
            options: [
                "A hypothetical present situation and its imagined consequence.",
                "A real plan already approved for next month.",
                "A regret about an event that happened last year.",
                "A routine habit in the past."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'If + Past Simple, would + infinitivo' expresa una hipótesis en el presente.",
                "Para planes reales probables usaríamos Primer Condicional ('If we have..., we will...').",
                "Los arrepentimientos pasados usan Tercer Condicional ('If we had had..., we would have...').",
                "Los hábitos pasados usan 'used to' o Past Simple."
            ],
            explanation: "Segundo Condicional: If + Past Simple, would + verbo base."
        },
        {
            type: "ABCD",
            tag: "Used to vs. Be used to · B1",
            passage: "When Andrés moved to London, driving on the left felt strange, but after six months he is completely used to driving on that side.",
            question: "Why is 'driving' in the -ing form after 'used to'?",
            options: [
                "Because in 'be used to', 'to' is a preposition followed by a gerund (-ing) or noun.",
                "Because 'used to' always requires an -ing verb in every context.",
                "Because the action happened only once in the past.",
                "Because 'is' makes it a passive voice sentence."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: En 'be/get used to' (estar/acostumbrarse a), 'to' es preposición y rige gerundio (-ing).",
                "Cuando expresa hábito pasado ('I used to drive'), va seguido de infinitivo sin -ing.",
                "Al contrario, expresa una costumbre adquirida actualmente.",
                "No es voz pasiva; 'used' funciona como adjetivo ('acostumbrado')."
            ],
            explanation: "'Used to + infinitivo' = hábito pasado; 'be/get used to + -ing' = estar acostumbrado."
        },
        {
            type: "CLOZE",
            tag: "Completar · Reported Speech y Pasiva B1",
            instruction: "Completa los espacios con la estructura adecuada:",
            template: "She ___ (tell) me that the final report ___ already ___ (send) to the board.",
            blanks: [
                { answer: "told", hint: "pasado de tell (con objeto me)" },
                { answer: "had", hint: "auxiliar Past Perfect" },
                { answer: "been sent", hint: "pasiva en participio" }
            ],
            explanation: "Con objeto personal ('me') usamos 'told', y retrocedemos el tiempo a Past Perfect pasivo ('had already been sent')."
        },
        {
            type: "CLOZE",
            tag: "Completar · Conectores de Contraste B1",
            instruction: "Completa con although o despite:",
            template: "___ the heavy rain, the outdoor concert went ahead, ___ attendance was slightly lower than expected.",
            blanks: [
                { answer: "Despite", hint: "seguido de sustantivo (the heavy rain)" },
                { answer: "although", hint: "seguido de sujeto + verbo" }
            ],
            explanation: "'Despite' va seguido de sintagma nominal; 'although' introduce una oración con sujeto y verbo."
        },
        {
            type: "REWRITE",
            tag: "Producción Escrita · B1",
            promptEs: "Reescribe usando Segundo Condicional: 'Si yo fuera tú, aceptaría la oferta de trabajo.'",
            targetEnglish: "If I were you, I would accept the job offer.",
            keyPoints: ["if i were you", "would accept"],
            explanation: "En el Segundo Condicional formal usamos 'If I were you, I would + verbo base'."
        },
        {
            type: "DICTATION",
            tag: "Dictado Auditivo · B1",
            audioText: "By the time the rescue team arrived, the hikers had already lit a fire.",
            hintEs: "Presta atención al Past Perfect ('had already lit').",
            explanation: "'Lit' es el participio irregular de 'light' (encender)."
        }
    ],
    B2: [
        {
            type: "ABCD",
            tag: "Condicionales Mixtos · B2",
            passage: "If Valeria had accepted the research fellowship in Berlin two years ago, she would be leading the robotics lab there today.",
            question: "What time relationship does this mixed conditional express?",
            options: [
                "An unreal past condition with an imagined result in the present.",
                "An unreal present condition with an imagined result in the past.",
                "A real future possibility depending on past actions.",
                "A general scientific truth."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'If + had accepted' (pasado irreal) + 'would be leading today' (consecuencia presente).",
                "Es al revés: la condición es pasada ('two years ago') y el resultado es presente ('today').",
                "No es una posibilidad real futura, sino una hipótesis contrafactual.",
                "Las verdades generales usan Condicional Cero."
            ],
            explanation: "Condicional Mixto (3º + 2º): If + Past Perfect, would + infinitivo (ahora)."
        },
        {
            type: "ABCD",
            tag: "Modales Perfectos · B2",
            passage: "You needn't have brought printed copies of the contract; everyone is reviewing the digital version on their tablets.",
            question: "What does 'needn't have brought' imply?",
            options: [
                "You brought printed copies, even though it was unnecessary.",
                "You didn't bring printed copies because it was forbidden.",
                "You must bring printed copies to the next session.",
                "You forgot to bring the digital version."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'Needn't have + participio' indica que la acción se realizó pero no hacía falta.",
                "No expresa prohibición ('mustn't'), ni que dejara de hacerse.",
                "No es una obligación futura.",
                "El texto indica que trajo copias impresas innecesariamente."
            ],
            explanation: "'Needn't have + V3' = hiciste algo que no era necesario."
        },
        {
            type: "ABCD",
            tag: "Patrones Verbales · B2",
            passage: "I distinctly remember locking the server room before leaving, yet this morning the door was wide open.",
            question: "Why is 'locking' used instead of 'to lock' here?",
            options: [
                "Because 'remember + -ing' refers to recalling a past memory.",
                "Because 'remember + -ing' means not forgetting a future task.",
                "Because 'remember' can never be followed by 'to + verb'.",
                "Because 'distinctly' requires a continuous tense."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'Remember + -ing' evoca el recuerdo de una acción ya realizada en el pasado.",
                "No olvidar una tarea pendiente usa 'remember + to + verbo' ('Remember to lock the door').",
                "'Remember' sí admite 'to + verbo', pero cambia el significado.",
                "El adverbio 'distinctly' no determina el patrón verbal."
            ],
            explanation: "'Remember + -ing' = recordar haber hecho algo; 'remember + to V' = acordarse de hacer algo."
        },
        {
            type: "CLOZE",
            tag: "Completar · Pasiva Impersonal y Causativo B2",
            instruction: "Completa con la forma pasiva impersonal o causativa:",
            template: "The manuscript is believed ___ ___ ___ (write) in the 14th century, and the museum is having it ___ (restore) now.",
            blanks: [
                { answer: "to", hint: "partícula infinitivo" },
                { answer: "have", hint: "auxiliar perfecto" },
                { answer: "been written", hint: "participio pasivo" },
                { answer: "restored", hint: "causativo: have + obj + V3" }
            ],
            explanation: "Pasiva impersonal anterior ('is believed to have been written') + causativo ('having it restored')."
        },
        {
            type: "CLOZE",
            tag: "Completar · Phrasal Verbs de 3 Partículas B2",
            instruction: "Completa con la preposición y forma verbal correcta:",
            template: "We look forward ___ ___ (hear) from you once your team comes up ___ a revised proposal.",
            blanks: [
                { answer: "to", hint: "preposición" },
                { answer: "hearing", hint: "gerundio tras preposición" },
                { answer: "with", hint: "come up with = idear" }
            ],
            explanation: "'Look forward to' exige gerundio ('hearing') y 'come up with' significa proponer/idear."
        },
        {
            type: "REWRITE",
            tag: "Producción Escrita · B2",
            promptEs: "Reescribe usando 'wish': 'Lamento no haber estudiado estadística antes de empezar la maestría.'",
            targetEnglish: "I wish I had studied statistics before starting my master's degree.",
            keyPoints: ["wish i had studied", "statistics"],
            explanation: "Para arrepentimientos sobre el pasado usamos 'I wish + Past Perfect (had + participio)'."
        },
        {
            type: "DICTATION",
            tag: "Dictado Auditivo · B2",
            audioText: "Having reviewed all the evidence carefully, the jury reached a unanimous verdict.",
            hintEs: "Transcribe la cláusula participial perfecta inicial.",
            explanation: "'Having reviewed' indica una acción completada antes del verbo principal ('reached')."
        }
    ],
    C1: [
        {
            type: "ABCD",
            tag: "Inversión Negativa · C1",
            passage: "Seldom has a regulatory reform sparked such intense debate among economists and policymakers alike.",
            question: "Why is 'has' placed before 'a regulatory reform'?",
            options: [
                "Placing a restrictive adverbial ('Seldom') at the start triggers subject-auxiliary inversion for rhetorical emphasis.",
                "The sentence is a direct yes/no question asking whether a reform happened.",
                "'Seldom' always requires past perfect tense.",
                "It is a passive construction omitting the agent."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: Adverbios negativos/restrictivos al inicio ('Seldom', 'Not only', 'Rarely') exigen inversión sujeto-auxiliar.",
                "No es una pregunta, sino una afirmación enfática de registro formal.",
                "'Seldom' no exige Past Perfect; aquí está en Present Perfect ('has sparked').",
                "Es voz activa ('a regulatory reform has sparked...'), no pasiva."
            ],
            explanation: "Inversión formal: Adverbio restrictivo inicial + auxiliar + sujeto + verbo principal."
        },
        {
            type: "ABCD",
            tag: "Subjuntivo Mandativo · C1",
            passage: "The oversight board stipulated that every contractor submit an independent environmental audit prior to renewal.",
            question: "Why does 'submit' lack a final '-s' despite 'every contractor' being singular?",
            options: [
                "Verbs of stipulation or mandate trigger the mandative subjunctive, which uses the bare infinitive.",
                "'Contractor' is treated as a plural collective noun in American English.",
                "It is a typographical omission of 'will'.",
                "The verb is in the simple past tense."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: Tras 'stipulated that', el subjuntivo mandativo mantiene el verbo en infinitivo sin '-s'.",
                "'Every contractor' es gramaticalmente singular.",
                "No falta 'will'; es una estructura subjuntiva estándar en inglés formal.",
                "El pasado sería 'submitted', no 'submit'."
            ],
            explanation: "Subjuntivo mandativo: stipulate/insist/recommend + that + sujeto + verbo base invariable."
        },
        {
            type: "ABCD",
            tag: "Condicionales Invertidos · C1",
            passage: "Had the central bank intervened earlier, the currency depreciation might have been contained without depleting reserves.",
            question: "Which clause has the exact same meaning as 'Had the central bank intervened earlier'?",
            options: [
                "If the central bank had intervened earlier",
                "When the central bank intervened earlier",
                "Unless the central bank intervenes earlier",
                "Although the central bank had intervened earlier"
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'Had + sujeto + participio' equivale formalmente a 'If + sujeto + had + participio'.",
                "No es una cláusula temporal real, sino un contrafactual pasado.",
                "No expresa condición futura con 'unless'.",
                "Expresa condición hipotética, no concesión con 'although'."
            ],
            explanation: "La inversión con 'Had' sustituye a 'If' en el Tercer Condicional formal."
        },
        {
            type: "CLOZE",
            tag: "Completar · Inversión y Conectores Cultos C1",
            instruction: "Completa la estructura formal de nivel C1:",
            template: "No sooner ___ the merger been announced ___ shares surged, ___ boosting investor confidence.",
            blanks: [
                { answer: "had", hint: "inversión Past Perfect" },
                { answer: "than", hint: "correlativo de No sooner" },
                { answer: "thereby", hint: "conector + gerundio" }
            ],
            explanation: "'No sooner had + S + V3 + than' y 'thereby + -ing' para resultado inmediato."
        },
        {
            type: "CLOZE",
            tag: "Completar · Oración Escindida (Wh-Cleft) C1",
            instruction: "Completa la oración escindida enfática:",
            template: "___ distinguishes this framework from legacy models ___ its ability to adapt in real time.",
            blanks: [
                { answer: "What", hint: "Lo que..." },
                { answer: "is", hint: "verbo copulativo singular" }
            ],
            explanation: "Estructura Wh-Cleft: 'What + cláusula + is + foco'."
        },
        {
            type: "REWRITE",
            tag: "Producción Escrita · C1",
            promptEs: "Reescribe usando inversión con 'Not only': 'El estudio no solo confirmó la hipótesis, sino que también reveló nuevos patrones.'",
            targetEnglish: "Not only did the study confirm the hypothesis, but it also revealed new patterns.",
            keyPoints: ["not only did", "confirm", "but"],
            explanation: "Tras 'Not only did + sujeto', el verbo principal ('confirm') va en infinitivo sin '-ed'."
        },
        {
            type: "DICTATION",
            tag: "Dictado Auditivo · C1",
            audioText: "Not only did the algorithm outperform specialists, but it also halved diagnostic errors.",
            hintEs: "Transcribe con precisión la inversión con 'Not only did'.",
            explanation: "Observa la inversión 'Not only did the algorithm outperform'."
        }
    ],
    C2: [
        {
            type: "ABCD",
            tag: "Inversión Concesiva · C2",
            passage: "Compelling though the preliminary data undeniably appear, sweeping policy conclusions remain premature.",
            question: "What rhetorical function does 'Compelling though the preliminary data undeniably appear' serve?",
            options: [
                "An emphatic concessive inversion meaning 'Although the preliminary data undeniably appear compelling'.",
                "An interrogative clause questioning the validity of the data.",
                "A conditional clause expressing an unlikely future event.",
                "A causal clause explaining why policy conclusions are final."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'Adjetivo + though/as + sujeto + verbo' es una inversión concesiva culta.",
                "No formula una pregunta; concede un punto antes de matizarlo.",
                "No es condicional, sino concesiva.",
                "Al contrario, contrasta la fuerza de los datos con lo prematuro de sacar conclusiones."
            ],
            explanation: "Inversión concesiva C2: Adjective + though/as + Subject + Verb."
        },
        {
            type: "ABCD",
            tag: "Litotes y Refutación · C2",
            passage: "Far from mitigating systemic risk, the opaque derivatives market amplified fragility across the financial sector.",
            question: "Which grammatical rule governs 'Far from mitigating'?",
            options: [
                "'Far from' takes a gerund (-ing) to refute an expected outcome before stating the opposite.",
                "'Far from' must always be followed by a bare infinitive.",
                "'Mitigating' acts as a finite main verb of the sentence.",
                "'Far from' introduces a spatial distance between two banks."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'Far from + -ing' refuta una expectativa previa antes de presentar el efecto real opuesto.",
                "Tras la preposición 'from' siempre se exige gerundio (-ing), nunca infinitivo.",
                "El verbo principal finito es 'amplified'; 'mitigating' es el complemento gerundio de 'from'.",
                "Aquí 'far from' tiene valor retórico/argumentativo, no espacial."
            ],
            explanation: "'Far from + V-ing' = Lejos de hacer X, ocurrió lo contrario."
        },
        {
            type: "ABCD",
            tag: "Subjuntivo Fosilizado · C2",
            passage: "The non-disclosure covenant was drafted with surgical precision lest any ambiguity be exploited during litigation.",
            question: "Why is 'be' used instead of 'is' or 'was' after 'lest'?",
            options: [
                "'Lest' (meaning 'for fear that / so that ... not') governs the present subjunctive ('be') in formal prose.",
                "'Ambiguity' is a plural noun requiring 'be'.",
                "It is an informal ellipsis of 'will be'.",
                "'Lest' always requires the past continuous tense."
            ],
            correctIndex: 0,
            distractorReasons: [
                "Correcto: 'Lest' rige el subjuntivo base ('be exploited') en registros formales y jurídicos.",
                "'Ambiguity' es incontable singular.",
                "Es una construcción culta y formal, no informal.",
                "'Lest' nunca rige Pasado Continuo."
            ],
            explanation: "Tras 'lest' se emplea el subjuntivo invariable ('lest any ambiguity be exploited')."
        },
        {
            type: "CLOZE",
            tag: "Completar · Contrafactual Preposicional C2",
            instruction: "Completa el contrafactual formal invertido:",
            template: "Had it ___ ___ ___ the whistleblower's meticulous archive, the irregularities would never have come to light.",
            blanks: [
                { answer: "not", hint: "negación sin contracción" },
                { answer: "been", hint: "participio de be" },
                { answer: "for", hint: "preposición fija" }
            ],
            explanation: "'Had it not been for + sustantivo' = De no haber sido por..."
        },
        {
            type: "CLOZE",
            tag: "Completar · Cláusula Absoluta C2",
            instruction: "Completa la cláusula absoluta independiente:",
            template: "All diplomatic avenues ___ ___ exhausted, the council reluctantly authorized sanctions.",
            blanks: [
                { answer: "having", hint: "participio auxiliar" },
                { answer: "been", hint: "participio pasivo" }
            ],
            explanation: "Cláusula absoluta con sujeto propio ('All diplomatic avenues having been exhausted')."
        },
        {
            type: "REWRITE",
            tag: "Producción Escrita · C2",
            promptEs: "Reescribe con inversión concesiva: 'Por más brillante que sea la teoría, carece de respaldo empírico.'",
            targetEnglish: "Brilliant though the theory is, it lacks empirical support.",
            keyPoints: ["brilliant though", "theory is", "empirical"],
            explanation: "Antepón el adjetivo ('Brilliant though/as the theory is...') para lograr registro C2."
        },
        {
            type: "DICTATION",
            tag: "Dictado Auditivo · C2",
            audioText: "Ingenious though the hypothesis undoubtedly is, it falters under longitudinal scrutiny.",
            hintEs: "Escribe exactamente la oración con inversión concesiva y léxico culto.",
            explanation: "Observa el orden 'Ingenious though the hypothesis undoubtedly is'."
        }
    ]
};

