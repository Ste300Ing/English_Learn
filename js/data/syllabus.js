const SYLLABUS_DATA = {
    A1: [
        {
            id: 'a1-tobe',
            module: 'Verbo To Be & Fundamentos',
            title: 'Verbo To Be (Identidad, Edad, Profesión, Estados y Ubicación)',
            formulaEn: 'Affirmative: Subject + am / is / are + Complement | Negative: Subject + am not / isn’t / aren’t | Question: Am / Is / Are + Subject + ...?',
            formulaEs: 'Afirmativa: Sujeto + am / is / are + Complemento | Negativa: Sujeto + am not / isn’t / aren’t | Pregunta: Am / Is / Are + Sujeto + ...?',
            explanation: 'En español tenemos dos verbos distintos ("ser" y "estar"), pero en inglés ambos se expresan con un único verbo: To Be. Es el verbo más importante del idioma porque funciona sin auxiliares (no usa do/does ni did) para negar o hacer preguntas: basta con añadir "not" después del verbo o invertir su posición delante del sujeto.',
            usages: [
                'Identidad, nacionalidad y origen: I am Colombian; she is a software developer (siempre usamos artículo a/an antes de profesiones en singular).',
                'Edad y medidas: En inglés la edad se considera un estado del ser, por lo que siempre decimos "I am 28 years old" (nunca con "have").',
                'Sensaciones físicas y estados emocionales: Hambre (hungry), sed (thirsty), frío (cold), calor (hot), sueño (sleepy) y miedo (afraid) se construyen con To Be + adjetivo.',
                'Ubicación física y precios: The keys are on the table; How much is this jacket?'
            ],
            examples: [
                { en: 'I am 28 years old and I am an industrial engineer.', es: 'Tengo 28 años y soy ingeniero industrial.' },
                { en: 'My parents are not at home right now; they are at work.', es: 'Mis padres no están en casa ahora mismo; están en el trabajo.' },
                { en: 'Are you hungry or cold? Let’s get some hot tea.', es: '¿Tienes hambre o frío? Tomemos un poco de té caliente.' },
                { en: 'Is your sister from Bogotá? No, she isn’t; she’s from Medellín.', es: '¿Tu hermana es de Bogotá? No, no lo es; es de Medellín.' }
            ],
            warning: 'Incorrecto: "I have 28 years" / "I have hungry" / "She is doctor". | Correcto: "I am 28 years old" / "I am hungry" / "She is a doctor".'
        },
        {
            id: 'a1-pronouns',
            module: 'Verbo To Be & Fundamentos',
            title: 'Pronombres Personales, Adjetivos Posesivos y Genitivo Sajón (’s)',
            formulaEn: 'Subject Pronoun (I/you/he/she/it/we/they) + Verb | Possessive Adjective (my/your/his/her/its/our/their) + Noun | Owner’s + Possession',
            formulaEs: 'Pronombre Sujeto + Verbo | Adjetivo Posesivo + Sustantivo | Poseedor + ’s + Posesión',
            explanation: 'A diferencia del español, donde el verbo nos permite omitir el sujeto ("Trabaja aquí"), en inglés toda oración necesita un sujeto explícito ("He works here" o "It is raining"). Además, los adjetivos posesivos concuerdan con el género del poseedor y no con el objeto poseído, y no llevan plural.',
            usages: [
                'Pronombre neutro "it" y plural "they": "It" sustituye a un objeto, animal, clima o idea en singular; "they" sirve tanto para personas como para cosas en plural.',
                'Concordancia del posesivo con el poseedor: Si el dueño es hombre usamos "his" (his car / his sisters); si es mujer usamos "her" (her brother / her books).',
                'Genitivo sajón (’s): Para expresar pertenencia o parentesco con personas o animales escribimos primero al dueño + ’s y después lo poseído (Maria’s phone).',
                'Plurales regulares en genitivo: Si el poseedor plural ya termina en -s, solo añadimos el apóstrofo al final (my parents’ house).'
            ],
            examples: [
                { en: 'Laura is my colleague. Her office is on the second floor.', es: 'Laura es mi colega. Su oficina (de ella) está en el segundo piso.' },
                { en: 'Carlos is talking to his clients in the meeting room.', es: 'Carlos está hablando con sus clientes (de él) en la sala de reuniones.' },
                { en: 'That is my brother’s laptop, and those are my parents’ keys.', es: 'Esa es la laptop de mi hermano, y esas son las llaves de mis padres.' }
            ],
            warning: 'Incorrecto: "It’s color is blue" / "The car of John". | Correcto: "Its color is blue" (its = posesivo; it’s = it is) / "John’s car".'
        },
        {
            id: 'a1-present-simple',
            module: 'Presente Simple & Continuo',
            title: 'Presente Simple: Rutinas, Hábitos y Verdades Generales',
            formulaEn: 'Affirmative: Subject + Base Verb (+ -s/-es/-ies for he/she/it) | Negative: Subject + don’t / doesn’t + Base Verb | Question: Do / Does + Subject + Base Verb?',
            formulaEs: 'Afirmativa: Sujeto + Verbo Base (+ -s/-es/-ies en 3ª persona) | Negativa: Sujeto + don’t / doesn’t + Verbo Base | Pregunta: Do / Does + Sujeto + Verbo Base?',
            explanation: 'El Presente Simple no se usa para lo que pasa en este instante, sino para acciones repetidas, rutinas diarias, hechos científicos y horarios fijos de transporte o eventos. En afirmativa, la tercera persona singular (he, she, it) recibe una marca (-s/-es), pero al introducir los auxiliares does o doesn’t esa marca pasa al auxiliar y el verbo principal recupera su forma base.',
            usages: [
                'Ortografía de la 3ª persona singular: Añadimos -es tras -s, -sh, -ch, -x, -o (watches, goes); cambiamos consonante + y por -ies (studies, flies); "have" cambia a "has".',
                'Adverbios de frecuencia (always, usually, often, sometimes, rarely, never): Se colocan ANTES del verbo principal ("She usually arrives early"), pero DESPUÉS del verbo To Be ("She is always punctual").',
                'Horarios programados (timetables): Trenes, vuelos, clases y películas usan Presente Simple incluso con sentido futuro ("The flight leaves at 7:15 AM").'
            ],
            examples: [
                { en: 'She usually starts work at eight and finishes at five.', es: 'Ella usualmente empieza a trabajar a las ocho y termina a las cinco.' },
                { en: 'Does your brother live near the university? No, he doesn’t.', es: '¿Tu hermano vive cerca de la universidad? No, no vive cerca.' },
                { en: 'Water boils at 100 degrees Celsius at sea level.', es: 'El agua hierve a 100 grados Celsius al nivel del mar.' }
            ],
            warning: 'Incorrecto: "She doesn’t works here" / "Does he has a car?". | Correcto: "She doesn’t work here" / "Does he have a car?".'
        },
        {
            id: 'a1-present-continuous',
            module: 'Presente Simple & Continuo',
            title: 'Presente Continuo (Acciones en Progreso y Verbos de Estado)',
            formulaEn: 'Subject + am / is / are + Verb-ing (now, right now, at the moment, currently, this week)',
            formulaEs: 'Sujeto + am / is / are + Verbo con -ing (ahora, en este momento, actualmente, esta semana)',
            explanation: 'Mientras el Presente Simple describe hábitos permanentes, el Presente Continuo enfoca una acción dinámica que está sucediendo justo ahora o durante un período temporal limitado (esta semana, este mes). Requiere siempre dos piezas: el verbo To Be conjugado + el gerundio (-ing).',
            usages: [
                'Acciones simultáneas al habla: Look! It is raining outside right now.',
                'Situaciones temporales o proyectos actuales: I am living with my aunt this month while my apartment is painted.',
                'Reglas de ortografía del -ing: Verbos terminados en -e muda la pierden (make → making); verbos cortos CVC duplican la última consonante (run → running, sit → sitting).',
                'Verbos de estado (Stative Verbs): Verbos de mente, emoción o posesión (know, understand, want, need, like, love, believe, belong) NO se usan en -ing ("I understand now", nunca "I am understanding").'
            ],
            examples: [
                { en: 'Listen! Someone is playing the piano upstairs.', es: '¡Escucha! Alguien está tocando el piano arriba.' },
                { en: 'We are studying English online this semester.', es: 'Estamos estudiando inglés en línea este semestre.' },
                { en: 'Why are you wearing a coat? Because it’s freezing today!', es: '¿Por qué llevas puesto un abrigo? ¡Porque está helando hoy!' }
            ],
            warning: 'Incorrecto: "She working now" / "I am knowing the answer". | Correcto: "She is working now" / "I know the answer".'
        },
        {
            id: 'a1-articles',
            module: 'Sustantivos, Artículos & Cantidad',
            title: 'Artículos (a / an / the / Ø) y Sustantivos Contables vs. Incontables',
            formulaEn: 'a + consonant sound | an + vowel sound | the + specific/unique noun | Ø + plural/uncountable in general',
            formulaEs: 'a + sonido consonante | an + sonido vocal | the + sustantivo específico | sin artículo + plural/incontable en general',
            explanation: 'En inglés los artículos no tienen género ni plural ("the" sirve para el, la, los, las). La elección entre "a" y "an" depende exclusivamente de cómo SUENA la primera letra de la palabra siguiente, no de cómo se escribe. Además, cuando hablamos de categorías en general, omitimos por completo el artículo.',
            usages: [
                'Sonido inicial vs. ortografía: Decimos "an hour" y "an honest person" (la h es muda y empieza por sonido vocal), pero "a university" y "a European city" (empiezan por sonido consonántico /juː/).',
                'Sustantivos incontables clave: Words like information, advice, luggage, furniture, equipment, news, money y homework son siempre singulares en inglés; para contarlos usamos "a piece of advice / two pieces of luggage".',
                'Cuándo usar "the": Cuando ambos hablantes saben a qué objeto específico se refieren ("Close the door, please") o con elementos únicos ("the sun, the internet, the police").'
            ],
            examples: [
                { en: 'I need an umbrella because it is raining outside.', es: 'Necesito un paraguas porque está lloviendo afuera.' },
                { en: 'She works at a university and is an honest researcher.', es: 'Ella trabaja en una universidad y es una investigadora honesta.' },
                { en: 'Coffee is very popular in Colombia, especially the coffee from Huila.', es: 'El café es muy popular en Colombia, especialmente el café del Huila.' }
            ],
            warning: 'Incorrecto: "The dogs are loyal animals" / "She gave me good advices". | Correcto: "Dogs are loyal animals" / "She gave me good advice".'
        },
        {
            id: 'a1-there-quantifiers',
            module: 'Sustantivos, Artículos & Cantidad',
            title: 'There is / There are y Cuantificadores (some / any / much / many / a lot of)',
            formulaEn: 'There is + singular/uncountable | There are + plural | some (affirmative) / any (negative & questions)',
            formulaEs: 'There is + singular/incontable | There are + plural | some (afirmativas) / any (negativas y preguntas)',
            explanation: 'En español usamos un solo verbo ("hay") tanto para singular como para plural. En inglés es obligatorio distinguir si lo que existe es singular/incontable (There is) o plural (There are). Los cuantificadores acompañan esta estructura según el tipo de oración y si el sustantivo se puede contar.',
            usages: [
                'Some vs. Any: Usamos "some" en afirmativas y en ofrecimientos o peticiones corteses ("Would you like some water?"); usamos "any" en negativas y preguntas abiertas ("Are there any questions?").',
                'Many vs. Much vs. A lot of: "Many" acompaña sustantivos contables plurales (many books); "much" acompaña incontables (much time, much sugar); "a lot of" funciona con ambos en afirmativa.',
                'Preguntas de cantidad: "How many + plural?" (How many siblings do you have?) vs. "How much + incontable?" (How much does it cost?).'
            ],
            examples: [
                { en: 'There are two pharmacies on this street, but there isn’t any bank.', es: 'Hay dos farmacias en esta calle, pero no hay ningún banco.' },
                { en: 'How much time do we have before the meeting starts?', es: '¿Cuánto tiempo tenemos antes de que empiece la reunión?' },
                { en: 'Would you like some coffee? Yes, please, just a little.', es: '¿Te gustaría un poco de café? Sí, por favor, solo un poco.' }
            ],
            warning: 'Incorrecto: "Have many people in the room" / "There is three chairs". | Correcto: "There are many people in the room" / "There are three chairs".'
        },
        {
            id: 'a1-prepositions',
            module: 'Preposiciones & Ubicación',
            title: 'Preposiciones de Tiempo y Lugar (in / on / at) y Demostrativos',
            formulaEn: 'in (months, years, seasons, cities, enclosed spaces) | on (days, dates, surfaces) | at (exact hours, specific points)',
            formulaEs: 'in (meses, años, estaciones, ciudades, espacios cerrados) | on (días, fechas, superficies) | at (horas exactas, puntos concretos)',
            explanation: 'Para dominar in, on y at visualiza una pirámide invertida: arriba va lo más amplio y general (IN), en el medio lo intermedio como días y superficies (ON), y en la punta lo más exacto y puntual (AT). Los demostrativos también distinguen distancia y número.',
            usages: [
                'Tiempo con in / on / at: IN + partes del día, meses, años y siglos (in the morning, in July, in 2026); ON + días y fechas exactas (on Monday, on May 15th); AT + horas exactas y festividades sin "day" (at 6:30 PM, at night, at Christmas).',
                'Lugar con in / on / at: IN + interiores, barrios, ciudades y países (in a box, in Bogotá); ON + superficies y calles sin número (on the wall, on Main Street); AT + direcciones exactas y puntos de encuentro (at 42 Oak Street, at the bus stop).',
                'Demostrativos: "This" (este/a, cerca) y "These" (estos/as, cerca plural); "That" (ese/aquel, lejos) y "Those" (esos/aquellos, lejos plural).'
            ],
            examples: [
                { en: 'Our class starts at 9:00 AM on Monday in Room 204.', es: 'Nuestra clase empieza a las 9:00 AM el lunes en el salón 204.' },
                { en: 'I was born in October, on the twelfth, at midnight.', es: 'Nací en octubre, el día doce, a medianoche.' },
                { en: 'These keys on the table are mine; those over there are yours.', es: 'Estas llaves sobre la mesa son mías; aquellas de allá son tuyas.' }
            ],
            warning: 'Incorrecto: "See you the Friday" / "In the night". | Correcto: "See you on Friday" / "At night" (pero sí decimos "in the morning / afternoon / evening").'
        },
        {
            id: 'a1-modals-likes',
            module: 'Modales Básicos & Preferencias',
            title: 'Habilidad y Permiso con Can / Can’t + Verbos de Preferencia (-ing)',
            formulaEn: 'Subject + can / can’t + Base Verb | like / love / enjoy / don’t mind / hate + Verb-ing',
            formulaEs: 'Sujeto + can / can’t + Verbo Base | like / love / enjoy / hate + Verbo con -ing',
            explanation: 'El verbo modal "can" expresa capacidad física o mental ("saber hacer algo"), posibilidad y permiso. Como todo verbo modal puro, es invariable en todas las personas, nunca usa "to" antes del verbo siguiente y se niega directamente como "cannot / can’t". Por otro lado, cuando expresamos gustos sobre actividades, el segundo verbo adopta la forma nominal en -ing.',
            usages: [
                'Habilidad aprendida o natural: She can speak three languages fluently, but she can’t swim.',
                'Peticiones y permisos cotidianos: Can you open the window, please? / You can park here after 6 PM.',
                'Escala de preferencias con gerundio (-ing): love → really like → enjoy → don’t mind (no me molesta) → dislike → can’t stand / hate + verbo-ing.'
            ],
            examples: [
                { en: 'My sister can play the violin, but she can’t read music very fast.', es: 'Mi hermana sabe tocar el violín, pero no puede leer partituras muy rápido.' },
                { en: 'I love cooking dinner while listening to jazz.', es: 'Me encanta cocinar la cena mientras escucho jazz.' },
                { en: 'He doesn’t mind working on Saturdays, but he hates waking up early.', es: 'A él no le molesta trabajar los sábados, pero odia madrugar.' }
            ],
            warning: 'Incorrecto: "She cans drive" / "Can you to help me?". | Correcto: "She can drive" / "Can you help me?".'
        },
        {
            id: 'a1-wh-questions',
            module: 'Preguntas Wh- & Conectores',
            title: 'Preguntas Abiertas con Wh- y Conectores Básicos (and, but, because, so)',
            formulaEn: 'Wh-word (What/Where/When/Who/Why/Which/How) + Auxiliary (do/does/am/is/are/can) + Subject + Verb?',
            formulaEs: 'Palabra Wh- + Auxiliar (do/does/am/is/are/can) + Sujeto + Verbo?',
            explanation: 'En inglés las preguntas siguen una arquitectura fija conocida como QuASI: Question word + Auxiliary + Subject + Infinitive. Si la pregunta lleva verbo To Be o Can, ese mismo verbo ocupa el lugar del auxiliar; con cualquier otro verbo en presente necesitamos "do" o "does".',
            usages: [
                'Matices de Wh-: "What" es abierto (What color...?); "Which" se usa cuando hay opciones limitadas (Which bus goes downtown, the 14 or the 22?); "How often" pregunta frecuencia y "How long" duración.',
                'Preguntas sobre el sujeto: Cuando "Who" o "What" es quien realiza la acción, NO usamos do/does ("Who lives here?" en lugar de "Who does live here?").',
                'Conectores lógicos básicos: "and" suma ideas, "but" introduce contraste, "because" explica la causa y "so" introduce la consecuencia.'
            ],
            examples: [
                { en: 'Why does he wake up so early? Because his shift starts at 6:00 AM.', es: '¿Por qué se despierta él tan temprano? Porque su turno empieza a las 6:00 AM.' },
                { en: 'How often do you practice English? I practice every evening, so I’m improving fast.', es: '¿Con qué frecuencia practicas inglés? Practico cada noche, así que estoy mejorando rápido.' },
                { en: 'Who teaches the morning class? Professor Gómez does.', es: '¿Quién dicta la clase de la mañana? La dicta el profesor Gómez.' }
            ],
            warning: 'Incorrecto: "Where you live?" / "Why she is crying?". | Correcto: "Where do you live?" / "Why is she crying?".'
        }
    ],
    A2: [
        {
            id: 'a2-past-simple',
            module: 'Pasado Simple & Continuo',
            title: 'Pasado Simple: Verbos Regulares (-ed), Irregulares y Auxiliar Did',
            formulaEn: 'Affirmative: Subject + V2 (Past) | Negative: Subject + didn’t + Base Verb | Question: Did + Subject + Base Verb?',
            formulaEs: 'Afirmativa: Sujeto + Verbo en Pasado (V2) | Negativa: Sujeto + didn’t + Verbo Base | Pregunta: Did + Sujeto + Verbo Base?',
            explanation: 'El Pasado Simple se utiliza para narrar acciones que empezaron y terminaron por completo en un momento definido del pasado. La forma afirmativa es igual para todas las personas (I went, she went, they went), y al negar o preguntar introducimos el auxiliar "did / didn’t", devolviendo el verbo principal a su forma infinitiva.',
            usages: [
                'Marcadores temporales cerrados: yesterday, last night/week/year, two days ago, in 2019, when I was a child.',
                'Pronunciación de -ed en regulares: Suena /t/ tras consonantes sordas (worked, watched), /d/ tras sonidos sonoros (played, lived) y /ɪd/ únicamente tras sonidos /t/ o /d/ (wanted, decided).',
                'Excepción del verbo To Be en pasado: To Be no usa "did"; tiene sus propias formas "was" (I/he/she/it) y "were" (you/we/they) y se niega con "wasn’t / weren’t".'
            ],
            examples: [
                { en: 'We bought the tickets yesterday and flew to Lima this morning.', es: 'Compramos los boletos ayer y volamos a Lima esta mañana.' },
                { en: 'Did you enjoy the conference last Friday? Yes, it was inspiring.', es: '¿Disfrutaste la conferencia el viernes pasado? Sí, fue inspiradora.' },
                { en: 'She didn’t send the email because her internet connection failed.', es: 'Ella no envió el correo porque su conexión a internet falló.' }
            ],
            warning: 'Incorrecto: "I didn’t went to class" / "Did you saw him?". | Correcto: "I didn’t go to class" / "Did you see him?".'
        },
        {
            id: 'a2-past-continuous',
            module: 'Pasado Simple & Continuo',
            title: 'Pasado Continuo e Interrupciones (while / when)',
            formulaEn: 'Past Continuous (was/were + V-ing) + when + Past Simple | while + Past Continuous',
            formulaEs: 'Pasado Continuo (was/were + V-ing) + when + Pasado Simple | while + Pasado Continuo',
            explanation: 'En una narración en pasado, el Pasado Continuo pinta el escenario o la acción prolongada que estaba en curso en un momento dado, mientras que el Pasado Simple introduce los eventos puntuales que hicieron avanzar la historia o interrumpieron esa acción.',
            usages: [
                'Acción en progreso interrumpida: "I was taking a shower when the doorbell rang" (ducharse era la acción en curso; sonar el timbre fue la interrupción puntual).',
                'Dos acciones paralelas simultáneas: "While Mateo was cooking dinner, Sofia was setting the table" (ambas ocurrían al mismo tiempo).',
                'Uso de "while" vs. "when": "While" (mientras) introduce casi siempre una acción larga en Pasado Continuo; "when" (cuando) suele introducir el evento breve en Pasado Simple.'
            ],
            examples: [
                { en: 'I was walking home when it suddenly started to rain.', es: 'Estaba caminando a casa cuando de repente empezó a llover.' },
                { en: 'While she was preparing the slides, her team reviewed the financial data.', es: 'Mientras ella preparaba las diapositivas, su equipo revisó los datos financieros.' },
                { en: 'What were you doing at 8:00 PM last night when I called?', es: '¿Qué estabas haciendo anoche a las 8:00 PM cuando llamé?' }
            ],
            warning: 'Incorrecto: "We was studying when he arrived". | Correcto: "We were studying when he arrived" (was para I/he/she/it; were para you/we/they).'
        },
        {
            id: 'a2-present-perfect',
            module: 'Experiencias & Present Perfect',
            title: 'Present Perfect Inicial: Experiencias y Acciones Recientes (ever / never / just / already / yet)',
            formulaEn: 'Subject + have / has + Past Participle (V3) | Have/Has + Subject + ever + V3?',
            formulaEs: 'Sujeto + have / has + Participio Pasado (V3) | ¿Have/Has + Sujeto + alguna vez + V3?',
            explanation: 'El Present Perfect es un puente entre el pasado y el presente. Se usa cuando una acción ocurrió en un momento no especificado del pasado pero tiene relevancia o resultado visible hoy. Si mencionamos exactamente cuándo ocurrió (ayer, en 2021), debemos abandonar el Present Perfect y usar Past Simple.',
            usages: [
                'Experiencias de vida sin fecha: "Have you ever visited Japan?" / "I have never ridden a motorcycle."',
                'Acciones recién ocurridas con "just": Se coloca entre have/has y el participio ("The plane has just landed" = El avión acaba de aterrizar).',
                '"Already" vs. "Yet": "Already" (ya) se usa en afirmativas antes del participio ("I’ve already paid"); "yet" (todavía / ya) va al FINAL de negativas y preguntas ("Have you finished yet?").'
            ],
            examples: [
                { en: 'Have you ever tried Japanese ramen? Yes, I have already tried it twice.', es: '¿Alguna vez has probado el ramen japonés? Sí, ya lo he probado dos veces.' },
                { en: 'She hasn’t finished her presentation yet, so she is still editing the charts.', es: 'Ella todavía no ha terminado su presentación, así que sigue editando los gráficos.' },
                { en: 'Look! Someone has just spilled coffee on the keyboard.', es: '¡Mira! Alguien acaba de derramar café sobre el teclado.' }
            ],
            warning: 'Incorrecto: "I have visited Paris in 2022" / "I already didn’t finish". | Correcto: "I visited Paris in 2022" / "I haven’t finished yet".'
        },
        {
            id: 'a2-future-forms',
            module: 'Formas de Futuro',
            title: 'Futuro con Going to, Will y Presente Continuo para Planes',
            formulaEn: 'Plans/Evidence: be going to + V | Instant decisions/Promises: will + V | Fixed arrangements: be + V-ing',
            formulaEs: 'Planes/Evidencia: be going to + V | Decisiones espontáneas/Promesas: will + V | Citas agendadas: be + V-ing',
            explanation: 'En inglés no existe un único tiempo futuro; elegimos la forma verbal según nuestro grado de planificación previa o evidencia. Usar "will" para planes que ya decidiste ayer suena poco natural para un hablante nativo.',
            usages: [
                'Be going to + infinitivo: Úsalo para intenciones ya meditadas ("I’m going to study medicine next year") y para predicciones basadas en evidencia visible presente ("Look at the traffic! We’re going to be late").',
                'Will / ’ll + infinitivo: Úsalo para decisiones espontáneas tomadas en el instante de hablar ("The phone is ringing—I’ll answer it"), promesas ("I won’t tell anyone") y ofrecimientos.',
                'Presente Continuo con valor futuro: Úsalo para citas confirmadas con fecha, hora o reserva ("I’m meeting Dr. Ruiz tomorrow at 10 AM").'
            ],
            examples: [
                { en: 'Look at those dark clouds! It is going to storm soon.', es: '¡Mira esas nubes oscuras! Va a haber tormenta pronto.' },
                { en: 'Don’t worry about the heavy boxes, I will help you carry them.', es: 'No te preocupes por las cajas pesadas, te ayudaré a cargarlas.' },
                { en: 'We are flying to Madrid next Tuesday; we already have the boarding passes.', es: 'Volamos a Madrid el próximo martes; ya tenemos los pases de abordar.' }
            ],
            warning: 'Incorrecto: "Tomorrow I will visit my dentist at 9" (cita previa). | Correcto: "Tomorrow I’m visiting / going to visit my dentist at 9".'
        },
        {
            id: 'a2-comparatives',
            module: 'Comparación & Cuantificadores',
            title: 'Comparativos, Superlativos y Estructuras de Igualdad (as ... as / too / enough)',
            formulaEn: 'Short adj: -er than / the -est | Long adj: more ... than / the most ... | as + adj + as | too + adj | adj + enough',
            formulaEs: 'Adj corto: -er than / the -est | Adj largo: more ... than / the most ... | tan ... como | demasiado | suficientemente',
            explanation: 'Para comparar dos elementos dividimos los adjetivos según su extensión: los cortos (1 sílaba, o 2 terminados en -y) cambian su terminación (-er / -est), mientras que los largos (2 o más sílabas) conservan su forma y llevan "more / the most" delante.',
            usages: [
                'Irregulares imprescindibles: good → better → the best; bad → worse → the worst; far → farther/further → the farthest/furthest.',
                'Igualdad con "as ... as": "This laptop is as fast as my desktop" / "The exam wasn’t as difficult as I expected".',
                'Posición exacta de "too" y "enough": "Too" va ANTES del adjetivo e indica exceso negativo ("too expensive"); "enough" va DESPUÉS del adjetivo ("warm enough") pero ANTES de sustantivos ("enough money").'
            ],
            examples: [
                { en: 'The subway is faster and cheaper than taking a taxi during rush hour.', es: 'El metro es más rápido y barato que tomar un taxi en hora pico.' },
                { en: 'This apartment isn’t big enough for five people, and the rent is too high.', es: 'Este apartamento no es lo suficientemente grande para cinco personas y el alquiler es demasiado alto.' },
                { en: 'That was the best presentation of the entire conference.', es: 'Esa fue la mejor presentación de toda la conferencia.' }
            ],
            warning: 'Incorrecto: "More faster" / "Enough tall". | Correcto: "Faster" (nunca combines more + -er) / "Tall enough".'
        },
        {
            id: 'a2-modals-obligation',
            module: 'Modales de Obligación & Consejo',
            title: 'Obligación y Prohibición (must / have to / mustn’t / don’t have to / should)',
            formulaEn: 'must / have to (obligation) | mustn’t (prohibition) | don’t have to (no obligation) | should / shouldn’t (advice)',
            formulaEs: 'must / have to (obligación) | mustn’t (prohibición) | don’t have to (no es necesario) | should (consejo)',
            explanation: 'En afirmativa, "must" y "have to" expresan obligación (must suele indicar obligación interna o regla escrita formal; have to indica obligación externa o rutina). Sin embargo, en forma NEGATIVA sus significados se separan radicalmente.',
            usages: [
                'Prohibición estricta con "mustn’t": Significa que algo está terminantemente prohibido o es peligroso ("Passengers mustn’t open the door while the train is moving").',
                'Ausencia de obligación con "don’t / doesn’t have to": Significa que algo es opcional y no es necesario hacerlo ("Entry is free, so you don’t have to buy a ticket").',
                'Consejos y recomendaciones con "should / shouldn’t": Expresa lo que es conveniente o sensato ("You should back up your thesis every day").'
            ],
            examples: [
                { en: 'You don’t have to wear a suit on Fridays, but you mustn’t be late for client calls.', es: 'No tienes que usar traje los viernes, pero está prohibido llegar tarde a las llamadas con clientes.' },
                { en: 'In Colombia, drivers have to renew their license every ten years.', es: 'En Colombia, los conductores tienen que renovar su licencia cada diez años.' },
                { en: 'You look exhausted; you shouldn’t drink more coffee tonight.', es: 'Te ves agotado; no deberías tomar más café esta noche.' }
            ],
            warning: 'Incorrecto: "You mustn’t come if you are busy" (queriendo decir que no hace falta). | Correcto: "You don’t have to come if you are busy".'
        },
        {
            id: 'a2-first-conditional',
            module: 'Condicionales & Phrasal Verbs',
            title: 'Primer Condicional (Condiciones Reales) y Phrasal Verbs Esenciales',
            formulaEn: 'If + Present Simple, Subject + will / can / may / might + Base Verb (also: unless = if not)',
            formulaEs: 'If + Presente Simple, Sujeto + will / can / may / might + Verbo Base (unless = a menos que)',
            explanation: 'El Primer Condicional conecta una causa realista en el presente o futuro con su consecuencia probable. Aunque ambas partes se refieren al futuro en nuestra mente, la cláusula encabezada por "If", "when", "as soon as" o "unless" utiliza siempre Presente Simple.',
            usages: [
                'Orden reversible de cláusulas: Si empiezas por "If", pones coma en el medio ("If it rains, we’ll stay in"); si empiezas por el resultado, no hay coma ("We’ll stay in if it rains").',
                'Uso de "unless" (a menos que / si no): Equivale a "if ... not" y va seguido de verbo afirmativo ("We’ll miss the flight unless we leave now").',
                'Phrasal verbs cotidianos: Verbos compuestos por verbo + partícula cuyo sentido cambia (turn on/off, look for, pick up, give up, find out).'
            ],
            examples: [
                { en: 'If we leave before seven, we will avoid the heavy traffic.', es: 'Si salimos antes de las siete, evitaremos el tráfico pesado.' },
                { en: 'I will call you as soon as I find out the exam results.', es: 'Te llamaré tan pronto como averigüe los resultados del examen.' },
                { en: 'Please turn off the lights before you lock the office.', es: 'Por favor apaga las luces antes de cerrar la oficina con llave.' }
            ],
            warning: 'Incorrecto: "If you will study hard, you will pass". | Correcto: "If you study hard, you will pass".'
        }
    ],
    B1: [
        {
            id: 'b1-perfect-vs-past',
            module: 'Tiempos Perfectos & Hábitos',
            title: 'Present Perfect vs. Past Simple (for / since / ago) y Present Perfect Continuous',
            formulaEn: 'have/has + V3 (for + duration / since + point) | have/has been + V-ing (continuous duration) | Past Simple + ago',
            formulaEs: 'have/has + Participio (for + duración / since + inicio) | have/has been + V-ing (acción continua) | Past Simple + ago',
            explanation: 'Uno de los saltos más importantes hacia el nivel B1 es dominar cómo el inglés mide el tiempo abierto frente al tiempo cerrado. En español decimos "Vivo aquí desde 2020", usando presente; en inglés, toda acción que comenzó en el pasado y sigue vigente hoy exige Present Perfect Simple o Continuous.',
            usages: [
                '"For" vs. "Since" vs. "Ago": "For" mide bloques de tiempo (for three months, for ten years); "since" señala el momento exacto de inicio (since 2021, since Monday); "ago" va al final de frases en Past Simple (two years ago).',
                'Present Perfect Simple vs. Continuous: Usa Continuous ("I’ve been coding all morning") para enfatizar la actividad continua y su duración; usa Simple ("I’ve written 400 lines of code") para destacar el resultado cuantificable.',
                'Verbos de estado con duración: Con know, have, be, believe usamos Present Perfect Simple ("I have known her for ages", nunca "I have been knowing").'
            ],
            examples: [
                { en: 'I have lived in Bogotá for six years, and I have been studying English since January.', es: 'He vivido en Bogotá durante seis años y llevo estudiando inglés desde enero.' },
                { en: 'She joined the engineering team three months ago and has already led two sprints.', es: 'Ella se unió al equipo de ingeniería hace tres meses y ya ha liderado dos sprints.' },
                { en: 'How long have you been waiting for the technician?', es: '¿Cuánto tiempo llevas esperando al técnico?' }
            ],
            warning: 'Incorrecto: "I live in Colombia since 2019" / "I’ve known him since five years". | Correcto: "I have lived in Colombia since 2019" / "I’ve known him for five years".'
        },
        {
            id: 'b1-past-perfect',
            module: 'Tiempos Perfectos & Hábitos',
            title: 'Past Perfect Simple (El Pasado del Pasado) y Used to vs. Be/Get Used to',
            formulaEn: 'had + Past Participle (earlier past action) | used to + Base Verb | be/get used to + V-ing / Noun',
            formulaEs: 'had + Participio (acción anterior a otra pasada) | used to + Infinitivo (solía) | be/get used to + -ing (estar/acostumbrarse a)',
            explanation: 'Cuando contamos una historia en pasado y necesitamos retroceder aún más atrás para explicar qué ocurrió primero, usamos el Past Perfect (had + participio). En este mismo nivel conviene distinguir "used to" (hábito pasado ya terminado) de "be/get used to" (proceso de adaptación actual).',
            usages: [
                'Secuencia temporal clara con Past Perfect: "When we arrived at the theater (pasado 2), the play had already started (pasado 1)".',
                'Used to + infinitivo (sin -d en negativa/pregunta): Describe estados o rutinas del pasado que ya no existen ("I used to play soccer every weekend" / "Did you use to live here?").',
                'Be used to vs. Get used to + sustantivo / -ing: "Be used to" describe una costumbre ya adquirida; "get used to" describe el proceso de acostumbrarse ("I’m getting used to waking up at 5 AM").'
            ],
            examples: [
                { en: 'When we arrived at the station, the train had already departed.', es: 'Cuando llegamos a la estación, el tren ya había partido.' },
                { en: 'I used to drink five coffees a day, so I’m used to working late without getting sleepy.', es: 'Solía tomar cinco cafés al día, así que estoy acostumbrado a trabajar tarde sin que me dé sueño.' },
                { en: 'It took her a few weeks to get used to driving on the left side of the road.', es: 'Le tomó unas semanas acostumbrarse a conducir por el lado izquierdo de la carretera.' }
            ],
            warning: 'Incorrecto: "I’m used to wake up early" / "Did you used to smoke?". | Correcto: "I’m used to waking up early" / "Did you use to smoke?".'
        },
        {
            id: 'b1-second-conditional',
            module: 'Condicionales & Hipótesis',
            title: 'Segundo Condicional (Situaciones Hipotéticas o Improbables)',
            formulaEn: 'If + Past Simple (were for all subjects), Subject + would / could / might + Base Verb',
            formulaEs: 'If + Pasado Simple (were para todos los sujetos), Sujeto + would / could / might + Verbo Base',
            explanation: 'El Segundo Condicional utiliza el tiempo pasado no para hablar del ayer, sino para crear distancia psicológica con la realidad presente: imaginamos escenarios irreales, sueños o situaciones poco probables hoy en día y proyectamos sus consecuencias.',
            usages: [
                'Subjuntivo "were" en todas las personas: En inglés estándar y formal usamos "were" incluso con I, he, she, it ("If I were you", "If she were the director").',
                'Variación de certeza en el resultado: Usa "would" para consecuencia segura en la hipótesis, "could" para capacidad hipotética ("we could travel") y "might" para posibilidad remota ("it might work").',
                'Dar consejos con empatía: "If I were in your shoes, I would ask for written confirmation."'
            ],
            examples: [
                { en: 'If I had more free time, I would learn to play the cello.', es: 'Si tuviera más tiempo libre, aprendería a tocar el violonchelo.' },
                { en: 'If I were you, I would negotiate a higher salary before signing.', es: 'Si yo fuera tú, negociaría un salario más alto antes de firmar.' },
                { en: 'What would you do if your company offered you a transfer to Tokyo?', es: '¿Qué harías si tu empresa te ofreciera un traslado a Tokio?' }
            ],
            warning: 'Incorrecto: "If I would have more money, I would buy a house". | Correcto: "If I had more money, I would buy a house".'
        },
        {
            id: 'b1-passive-voice',
            module: 'Voz Pasiva & Estilo Indirecto',
            title: 'Voz Pasiva en Presente, Pasado y Present Perfect',
            formulaEn: 'Subject (Receiver) + be (am/is/are/was/were/has been/will be) + Past Participle (+ by Agent)',
            formulaEs: 'Sujeto Paciente + verbo be conjugado + Participio Pasado (+ by Agente)',
            explanation: 'En inglés la voz pasiva es muchísimo más frecuente que en español (donde solemos usar "se venden casas" o "construyeron el puente"). Se elige cuando el protagonista es quien recibe la acción, cuando no sabemos quién la hizo, o en textos científicos, periodísticos y corporativos para mantener objetividad.',
            usages: [
                'Transformación activa → pasiva: El objeto directo de la activa pasa a ser el sujeto de la pasiva ("Engineers tested the prototype" → "The prototype was tested by engineers").',
                'Conservación del tiempo verbal en "be": Presente ("is tested"), Pasado ("was tested"), Present Perfect ("has been tested"), Futuro ("will be tested"), Modales ("must be tested").',
                'Omisión de "by": Omitimos "by people / by someone / by workers" cuando el agente es obvio o irrelevante ("Coffee is grown in the Andes").'
            ],
            examples: [
                { en: 'Thousands of electric vehicles are manufactured in this plant every year.', es: 'Miles de vehículos eléctricos son fabricados en esta planta cada año.' },
                { en: 'The critical security patch was deployed last night without any downtime.', es: 'El parche crítico de seguridad fue desplegado anoche sin ningún tiempo de inactividad.' },
                { en: 'All flights have been delayed due to dense fog.', es: 'Todos los vuelos han sido retrasados debido a la niebla densa.' }
            ],
            warning: 'Incorrecto: "The bridge built in 1995" / "English is spoke here". | Correcto: "The bridge was built in 1995" / "English is spoken here".'
        },
        {
            id: 'b1-reported-speech',
            module: 'Voz Pasiva & Estilo Indirecto',
            title: 'Reported Speech (Estilo Indirecto): Backshift y Say vs. Tell',
            formulaEn: 'say + (that) + Clause | tell + Person + (that) + Clause | ask + Person + if/Wh- + S + V (affirmative order)',
            formulaEs: 'say + (that) + Oración | tell + Persona + (that) + Oración | ask + Persona + if/Wh- + Sujeto + Verbo',
            explanation: 'Cuando transmitimos lo que otra persona dijo anteriormente, el verbo introductorio en pasado ("said", "told", "asked") empuja los tiempos verbales un paso hacia atrás (backshift) y ajusta pronombres y referencias de tiempo o lugar.',
            usages: [
                'Regla de oro Say vs. Tell: "Tell" exige obligatoriamente mencionar a quién se le habla ("She told me/us/Carlos"); "say" nunca lleva objeto personal directo ("She said that..." o "She said to me").',
                'Tabla de retroceso verbal (Backshift): Present Simple → Past Simple; Present Continuous → Past Continuous; Past Simple / Present Perfect → Past Perfect; will → would; can → could.',
                'Preguntas indirectas (Reported Questions): Pierden el signo de interrogación y el orden de pregunta; vuelven al orden afirmativo Sujeto + Verbo ("He asked where I lived", nunca "where did I live").'
            ],
            examples: [
                { en: 'She told me that she was working on a new prototype.', es: 'Ella me dijo que estaba trabajando en un nuevo prototipo.' },
                { en: 'He asked me where I had studied and whether I could start in May.', es: 'Él me preguntó dónde había estudiado y si podía empezar en mayo.' },
                { en: 'The doctor advised him to get more sleep and reduce caffeine.', es: 'El médico le aconsejó que durmiera más y redujera la cafeína.' }
            ],
            warning: 'Incorrecto: "He said me that he was tired" / "She asked me where did I work". | Correcto: "He told me that he was tired" / "She asked me where I worked".'
        },
        {
            id: 'b1-modals-deduction',
            module: 'Modales & Cláusulas Relativas',
            title: 'Modales de Deducción Presente (must / might / could / can’t) y Cláusulas Relativas',
            formulaEn: 'must + V (95% true) | may/might/could + V (50% possible) | can’t + V (95% impossible) | who / which / that / whose / where',
            formulaEs: 'must + V (certeza positiva) | may/might/could + V (posibilidad) | can’t + V (certeza negativa) | pronombres relativos',
            explanation: 'Además de obligación, los modales permiten hacer deducciones lógicas basadas en pistas del presente. En paralelo, las cláusulas relativas definitorias (Defining Relative Clauses) nos permiten unir dos ideas especificando de qué persona, cosa o lugar hablamos sin repetir pronombres.',
            usages: [
                'Escala de deducción presente: "He’s wearing a white coat and a stethoscope—he must be a doctor" (deducción lógica); "He can’t be asleep—his bedroom light is on" (imposibilidad lógica).',
                'Pronombres relativos: "who/that" para personas, "which/that" para cosas, "where" para lugares y "whose" (cuyo/a) para posesión ("The artist whose painting won...").',
                'Omisión del relativo: Cuando el pronombre relativo actúa como objeto (y no como sujeto) de la cláusula definitoria, se puede omitir ("The book [that] I bought yesterday").'
            ],
            examples: [
                { en: 'The lights are off and the door is locked; they must be out.', es: 'Las luces están apagadas y la puerta con llave; deben estar afuera.' },
                { en: 'The engineer who designed this bridge won an international prize.', es: 'La ingeniera que diseñó este puente ganó un premio internacional.' },
                { en: 'That’s the startup whose algorithm reduced server energy use by 40%.', es: 'Esa es la startup cuyo algoritmo redujo el consumo energético de servidores en un 40%.' }
            ],
            warning: 'Incorrecto: "He mustn’t be at home" (deducción) / "The man who he called". | Correcto: "He can’t be at home" / "The man who called".'
        },
        {
            id: 'b1-gerunds-connectors',
            module: 'Gerundios, Phrasal Verbs & Conectores',
            title: 'Gerundio vs. Infinitivo, Phrasal Verbs Separables y Conectores de Contraste',
            formulaEn: 'enjoy/avoid/suggest/mind + V-ing | decide/agree/manage/afford + to V | although + Clause | despite/in spite of + Noun/V-ing',
            formulaEs: 'enjoy/avoid/suggest + -ing | decide/agree/manage + to V | although + Oración | despite/in spite of + Sustantivo/-ing',
            explanation: 'Cuando dos verbos van seguidos en inglés, el primero dicta la forma del segundo (gerundio o infinitivo con to). Asimismo, dominar la estructura gramatical que exige cada conector de contraste evita uno de los errores más penalizados en exámenes oficiales B1–B2.',
            usages: [
                'Verbos seguidos de -ing: enjoy, avoid, suggest, recommend, finish, keep, consider, admit, deny, y cualquier verbo después de preposición ("interested in learning").',
                'Verbos seguidos de to + infinitivo: decide, agree, promise, refuse, manage, hope, plan, expect, afford, y después de adjetivos ("It is easy to understand").',
                'Phrasal verbs separables con pronombre: Si el objeto es un sustantivo puede ir en medio o al final ("turn the radio down" / "turn down the radio"), pero si es pronombre va OBLIGATORIAMENTE en el medio ("turn it down").'
            ],
            examples: [
                { en: 'Despite feeling exhausted, she managed to finish the audit on time.', es: 'A pesar de sentirse agotada, logró terminar la auditoría a tiempo.' },
                { en: 'Although the budget was tight, the team avoided cutting core features.', es: 'Aunque el presupuesto era ajustado, el equipo evitó recortar funciones esenciales.' },
                { en: 'Here are the contracts—please look them over and send them back.', es: 'Aquí están los contratos; por favor revísalos y envíalos de vuelta.' }
            ],
            warning: 'Incorrecto: "Despite of the rain" / "I suggest to go" / "Turn off it". | Correcto: "Despite the rain" / "I suggest going" / "Turn it off".'
        }
    ],
    B2: [
        {
            id: 'b2-future-perfect',
            module: 'Tiempos Avanzados & Futuros',
            title: 'Future Continuous y Future Perfect (by + momento futuro)',
            formulaEn: 'Future Continuous: will be + V-ing | Future Perfect: will have + Past Participle (by tomorrow / by the time + Present Simple)',
            formulaEs: 'Futuro Continuo: will be + V-ing | Futuro Perfecto: will have + Participio (para mañana / para cuando + Presente)',
            explanation: 'El nivel B2 exige precisión al proyectar eventos en el futuro. Mientras el Future Continuous nos sitúa dentro de una acción en pleno desarrollo en un instante futuro, el Future Perfect mira hacia atrás desde un punto futuro para confirmar que una meta ya estará terminada.',
            usages: [
                'Future Continuous (will be + -ing): Describe acciones en curso a una hora concreta del futuro ("At 9 PM tonight, I’ll be flying over the Atlantic") o preguntas corteses sobre planes ajenos ("Will you be using the projector later?").',
                'Future Perfect Simple (will have + V3): Siempre va acompañado de marcadores límite como "by Friday", "by 2030", "within two years" o "by the time you arrive".',
                'Future Perfect Continuous (will have been + -ing): Enfatiza la duración acumulada hasta un punto futuro ("By December, I will have been working here for ten years").'
            ],
            examples: [
                { en: 'By this time next year, we will have launched our platform in twelve countries.', es: 'Para estas fechas el próximo año, habremos lanzado nuestra plataforma en doce países.' },
                { en: 'At 10 AM tomorrow, I will be presenting the quarterly roadmap to investors.', es: 'Mañana a las 10 AM estaré presentando la hoja de ruta trimestral a los inversionistas.' },
                { en: 'By the time the technician gets here, the system will have rebooted twice.', es: 'Para cuando el técnico llegue aquí, el sistema se habrá reiniciado dos veces.' }
            ],
            warning: 'Incorrecto: "By the time you will arrive, I will finish". | Correcto: "By the time you arrive, I will have finished".'
        },
        {
            id: 'b2-third-mixed-conditionals',
            module: 'Condicionales Complejos & Wish',
            title: 'Tercer Condicional, Condicionales Mixtos y Wish / If only',
            formulaEn: '3rd Cond: If + had + V3, would have + V3 | Mixed: If + had + V3, would + V (now) | wish + Past / had + V3 / would',
            formulaEs: '3er Cond: If + had + V3, would have + V3 | Mixto: If + had + V3, would + V (ahora) | wish + Pasado / had + V3 / would',
            explanation: 'El Tercer Condicional imagina cómo habría cambiado el pasado si se hubiera dado otra condición (irreversible). Los Condicionales Mixtos cruzan dos líneas temporales distintas, mientras que "wish / if only" expresa deseos de cambio en el presente o arrepentimientos sobre el pasado.',
            usages: [
                'Condicional Mixto Pasado → Presente (el más común): Condición irreal en el pasado ("If I had studied medicine") + consecuencia presente ("I would be a doctor now").',
                'Condicional Mixto Presente → Pasado: Rasgo permanente irreal ("If she weren’t so afraid of flying") + consecuencia pasada ("she would have joined us in Rome").',
                'Tres usos de Wish / If only: 1) Deseo presente irreal: "I wish I spoke Japanese"; 2) Arrepentimiento pasado: "I wish I hadn’t said that"; 3) Queja sobre hábito ajeno: "I wish you wouldn’t interrupt me".'
            ],
            examples: [
                { en: 'If I had accepted that job in Zurich, I would be living in Switzerland now.', es: 'Si hubiera aceptado ese trabajo en Zúrich, estaría viviendo en Suiza ahora.' },
                { en: 'If we had double-checked the coordinates, the drone wouldn’t have crashed.', es: 'Si hubiéramos verificado dos veces las coordenadas, el dron no se habría estrellado.' },
                { en: 'I wish I had backed up the database before running the migration script.', es: 'Ojalá hubiera respaldado la base de datos antes de ejecutar el script de migración.' }
            ],
            warning: 'Incorrecto: "If I would have known, I would have helped" / "I wish I have more time". | Correcto: "If I had known, I would have helped" / "I wish I had more time".'
        },
        {
            id: 'b2-perfect-modals',
            module: 'Modales Perfectos (Pasado)',
            title: 'Modales Perfectos: Deducción, Crítica y Necesidad en el Pasado',
            formulaEn: 'must have + V3 | can’t/couldn’t have + V3 | might/could have + V3 | should have + V3 | needn’t have + V3',
            formulaEs: 'must have + V3 (debió haber) | can’t have + V3 (no pudo haber) | should have + V3 (debería haber) | needn’t have + V3 (no hacía falta)',
            explanation: 'Combinar un verbo modal con "have + participio pasado" traslada la especulación, el reproche o la evaluación al pasado. Es fundamental distinguir entre deducir lo que ocurrió y criticar lo que alguien hizo o dejó de hacer.',
            usages: [
                'Deducción pasada: "must have + V3" (certeza de que pasó: "The ground is wet—it must have rained"); "can’t/couldn’t have + V3" (imposibilidad: "He couldn’t have stolen it; he was with me"); "might/could have + V3" (posibilidad: "She might have missed the train").',
                'Reproche o arrepentimiento: "should / ought to have + V3" ("You should have told me earlier" = Deberías habérmelo dicho antes).',
                'Needn’t have + V3 vs. Didn’t need to + V: "You needn’t have watered the plants" significa que sí las regaste pero fue un esfuerzo inútil; "You didn’t need to water them" indica simplemente que no era necesario.'
            ],
            examples: [
                { en: 'You needn’t have printed all those pages; the board meeting is completely paperless.', es: 'No hacía falta que imprimieras todas esas páginas; la reunión de junta es totalmente sin papel.' },
                { en: 'She must have left her keys at the office because her car is still in the garage.', es: 'Ella debió haber dejado sus llaves en la oficina porque su auto sigue en el garaje.' },
                { en: 'We should have booked the hotel months ago; prices have doubled.', es: 'Deberíamos haber reservado el hotel hace meses; los precios se han duplicado.' }
            ],
            warning: 'Incorrecto: "She must left her keys" / "He can’t has done it". | Correcto: "She must have left her keys" / "He can’t have done it".'
        },
        {
            id: 'b2-impersonal-causative',
            module: 'Pasiva Impersonal & Causativo',
            title: 'Pasiva Impersonal (It is believed / He is said to) y Causativo (Have/Get Something Done)',
            formulaEn: 'It is said/believed/alleged that + Clause | Subject + is said/believed + to V / to have V3 | have/get + Object + V3',
            formulaEs: 'Se dice/cree/alega que + Oración | Sujeto + is said/believed + to V / to have V3 | encargar un servicio a alguien',
            explanation: 'En periodismo, informes académicos y escritura formal evitamos expresiones vagas como "People say..." mediante la pasiva impersonal. Por su parte, el causativo "have/get + objeto + participio" expresa que contratamos o encargamos a un profesional que realice una tarea por nosotros.',
            usages: [
                'Dos estructuras de Pasiva Impersonal: 1) Impersonal con It: "It is estimated that 40% of jobs will evolve"; 2) Con sujeto adelantado: "40% of jobs are estimated to evolve" (usa "to have + V3" si la acción fue anterior: "He is believed to have fled").',
                'Causativo Have/Get Something Done: El sujeto NO hace la acción manualmente, sino que la encarga ("I had my laptop repaired" = Mandé reparar mi laptop).',
                'Variante de experiencia negativa: "Have + objeto + V3" también se usa cuando sufrimos un robo o accidente ("She had her passport stolen at the airport").'
            ],
            examples: [
                { en: 'The ancient manuscript is believed to have been written in the 12th century.', es: 'Se cree que el antiguo manuscrito fue escrito en el siglo XII.' },
                { en: 'We are having our office renovated next week, so everyone will work remotely.', es: 'Nos van a renovar la oficina la próxima semana, así que todos trabajarán de forma remota.' },
                { en: 'It is widely acknowledged that sleep deprivation impairs memory consolidation.', es: 'Es ampliamente reconocido que la privación del sueño perjudica la consolidación de la memoria.' }
            ],
            warning: 'Incorrecto: "I cut my hair yesterday" (si fuiste a la peluquería) / "He is said that he lives here". | Correcto: "I had my hair cut yesterday" / "It is said that he lives here" o "He is said to live here".'
        },
        {
            id: 'b2-verb-patterns-participles',
            module: 'Patrones Verbales & Cláusulas',
            title: 'Verbos con Cambio de Sentido (remember / regret / stop / try) y Cláusulas Participiales',
            formulaEn: 'remember/forget/stop + V-ing (past/quit) vs. + to V (duty/purpose) | Having + V3 / V-ing, Main Clause',
            formulaEs: 'remember/stop + -ing (recuerdo/dejar hábito) vs. + to V (tarea/propósito) | Having + V3, Oración Principal',
            explanation: 'Un grupo selecto de verbos cambia radicalmente de significado según vayan seguidos de gerundio (-ing) o de infinitivo (to + V). Además, en nivel B2 aprendemos a sintetizar oraciones subordinadas largas mediante cláusulas participiales elegantes.',
            usages: [
                'Remember / Forget: "+ -ing" mira hacia el pasado ("I’ll never forget seeing the Northern Lights"); "+ to V" mira hacia una responsabilidad pendiente ("Don’t forget to lock the lab").',
                'Stop / Try / Regret: "Stop smoking" = abandonar el hábito vs. "Stop to smoke" = detenerse para fumar; "Try restarting" = experimentar una solución vs. "Try to lift" = hacer un esfuerzo físico; "Regret to inform" = lamentar dar una mala noticia formal.',
                'Cláusulas participiales: Reducen cláusulas de tiempo o causa cuando ambos verbos comparten el mismo sujeto ("Having finished the report, she went home").'
            ],
            examples: [
                { en: 'I regret to inform you that your application was unsuccessful this round.', es: 'Lamento informarle que su solicitud no tuvo éxito en esta ronda.' },
                { en: 'Having reviewed all the evidence carefully, the jury reached a unanimous verdict.', es: 'Habiendo revisado toda la evidencia cuidadosamente, el jurado llegó a un veredicto unánime.' },
                { en: 'If the app freezes, try clearing the cache before reinstalling it.', es: 'Si la aplicación se congela, prueba borrar la caché antes de reinstalarla.' }
            ],
            warning: 'Incorrecto: "Having finished the exam, the bell rang" (dangling participle: el timbre no hizo el examen). | Correcto: "Having finished the exam, the students left the hall".'
        },
        {
            id: 'b2-phrasal-three-part',
            module: 'Phrasal Verbs & Colocaciones',
            title: 'Phrasal Verbs de Tres Partículas y Conectores de Propósito y Resultado',
            formulaEn: 'look forward to / put up with / come up with / run out of / get away with + Noun/V-ing | so as (not) to / in order that',
            formulaEs: 'look forward to / put up with / come up with + Sustantivo/-ing | con el fin de (no) / para que',
            explanation: 'Los phrasal verbs compuestos por verbo + adverbio + preposición (three-part phrasal verbs) son siempre inseparables y, como terminan en preposición, exigen que cualquier verbo posterior vaya en gerundio (-ing).',
            usages: [
                'Phrasal verbs de 3 palabras de alto rendimiento: "come up with" (idear una solución), "put up with" (tolerar una molestia), "look up to" (admirar a alguien), "look down on" (menospreciar), "cut down on" (reducir el consumo de).',
                'Propósito formal con "so as (not) to" e "in order (not) to": Son más formales que "to" solo y permiten negar fácilmente el propósito ("He spoke quietly so as not to wake the baby").',
                'Propósito con sujetos distintos: Cuando quien realiza la acción y quien se beneficia son distintos usamos "so that / in order that + sujeto + can/could/will/would".'
            ],
            examples: [
                { en: 'I look forward to hearing from you regarding our upcoming partnership.', es: 'Espero con interés tener noticias tuyas respecto a nuestra próxima alianza.' },
                { en: 'The engineering team came up with an innovative way to cut energy costs.', es: 'El equipo de ingeniería ideó una forma innovadora de reducir los costos energéticos.' },
                { en: 'We encrypted all backup drives so as not to expose sensitive user records.', es: 'Ciframos todas las unidades de respaldo con el fin de no exponer registros sensibles de usuarios.' }
            ],
            warning: 'Incorrecto: "I look forward to hear from you" / "So as to not fail". | Correcto: "I look forward to hearing from you" / "So as not to fail".'
        }
    ],
    C1: [
        {
            id: 'c1-inversion-negative',
            module: 'Inversión Enfática & Cleft Sentences',
            title: 'Inversión Negativa y Restrictiva (Not only / Seldom / Rarely / No sooner... than / Hardly... when)',
            formulaEn: 'Negative/Restrictive Adverbial + Auxiliary/Modal + Subject + Main Verb',
            formulaEs: 'Adverbio Negativo/Restrictivo + Auxiliar/Modal + Sujeto + Verbo Principal',
            explanation: 'En inglés avanzado, cuando desplazamos un adverbio negativo o restrictivo al principio de la oración para lograr impacto retórico, academicismo o dramatismo narrativo, el verbo auxiliar debe invertirse delante del sujeto exactamente como si formuláramos una pregunta.',
            usages: [
                'Adverbios de frecuencia mínima: Seldom, Rarely, Scarcely ever, Never before ("Rarely have we witnessed such rapid adoption").',
                'Expresiones con Only y Not until: La inversión ocurre en la cláusula PRINCIPAL, no dentro de la cláusula temporal ("Only after reviewing the logs did they detect the breach").',
                'Inmediatez temporal correlativa: "No sooner had + S + V3 + than + Past Simple" y "Hardly / Scarcely had + S + V3 + when + Past Simple" (Apenas había ocurrido X cuando ocurrió Y).'
            ],
            examples: [
                { en: 'Not only did the algorithm outperform specialists, but it also halved diagnostic errors.', es: 'El algoritmo no solo superó a los especialistas, sino que también redujo a la mitad los errores diagnósticos.' },
                { en: 'No sooner had the treaty been signed than border tensions began to subside.', es: 'Apenas se había firmado el tratado, las tensiones fronterizas comenzaron a disminuir.' },
                { en: 'Under no circumstances should confidential credentials be stored in plain text.', es: 'Bajo ninguna circunstancia deben almacenarse credenciales confidenciales en texto plano.' }
            ],
            warning: 'Incorrecto: "No sooner had he arrived when it rained" / "Not only he won". | Correcto: "No sooner had he arrived than it rained" / "Not only did he win".'
        },
        {
            id: 'c1-conditional-inversion',
            module: 'Condicionales Invertidos sin If',
            title: 'Condicionales Formales Invertidos (Had / Were / Should)',
            formulaEn: 'Had + S + V3, S + would have + V3 | Were + S + to V / Adj, S + would + V | Should + S + V, S + will/may + V',
            formulaEs: 'Had + Sujeto + V3 (3er cond.) | Were + Sujeto + to V (2do cond.) | Should + Sujeto + V (1er cond. formal)',
            explanation: 'En registros jurídicos, diplomáticos, corporativos y ensayos académicos de nivel C1, la conjunción "if" puede suprimirse invirtiendo únicamente tres auxiliares específicos: "Had" (para el 3er condicional), "Were" (para el 2do condicional) y "Should" (para el 1er condicional de contingencia).',
            usages: [
                '1er Condicional Formal (Should): Expresa cortesía o contingencia remota ("Should you require further assistance, please contact our desk").',
                '2do Condicional Formal (Were + S + to + infinitivo): Eleva el tono de una hipótesis presente o futura ("Were the government to raise interest rates, borrowing would slow down").',
                '3er Condicional Formal (Had + S + participio): Sustituye a "If + Past Perfect" ("Had the warning been heeded, the outage could have been averted").'
            ],
            examples: [
                { en: 'Had the board foreseen the liquidity crunch, they would have hedged their exposure.', es: 'De haber previsto la junta la crisis de liquidez, habrían cubierto su exposición.' },
                { en: 'Were this methodology to be replicated globally, diagnostic costs would plummet.', es: 'Si esta metodología llegara a replicarse globalmente, los costos diagnósticos se desplomarían.' },
                { en: 'Should you require any further clarification, please do not hesitate to reach out.', es: 'En caso de que requiera alguna aclaración adicional, no dude en contactarnos.' }
            ],
            warning: 'Incorrecto: "Hadn’t it been for your help..." / "Would you require assistance...". | Correcto: "Had it not been for your help..." (sin contracción) / "Should you require assistance...".'
        },
        {
            id: 'c1-mandative-subjunctive',
            module: 'Subjuntivo & Modalidad Avanzada',
            title: 'Subjuntivo Mandativo y Expresiones de Urgencia / Necesidad',
            formulaEn: 'insist / recommend / stipulate / demand / essential / imperative + that + Subject + (not) + Bare Infinitive',
            formulaEs: 'insist / recommend / stipulate / essential + that + Sujeto + (not) + Infinitivo sin "to" ni "-s"',
            explanation: 'Aunque el modo subjuntivo casi desapareció del inglés cotidiano, sigue plenamente vivo en la estructura mandativa formal. Después de verbos, sustantivos o adjetivos que expresan mandato, exigencia, recomendación o urgencia moral, el verbo subordinado se mantiene invariable en infinitivo base sin "-s" ni marcas de pasado.',
            usages: [
                'Desencadenantes verbales y nominales: demand, insist, propose, recommend, request, stipulate, urge; y sustantivos como recommendation, requirement, stipulation.',
                'Desencadenantes adjetivales: It is vital / essential / imperative / crucial / advisable that...',
                'Negación y pasiva en subjuntivo: La negación se construye anteponiendo simplemente "not" al infinitivo ("that she not be disturbed"); la pasiva usa siempre "be + participio" ("that the report be submitted").'
            ],
            examples: [
                { en: 'The ethics committee insisted that every participant sign an informed consent form.', es: 'El comité de ética insistió en que cada participante firmara un formulario de consentimiento informado.' },
                { en: 'It is imperative that the system not be rebooted during the live database migration.', es: 'Es imperativo que el sistema no sea reiniciado durante la migración en vivo de la base de datos.' },
                { en: 'The contract stipulates that payment be settled within thirty calendar days.', es: 'El contrato estipula que el pago se liquide dentro de los treinta días calendario.' }
            ],
            warning: 'Incorrecto: "It is essential that he arrives on time" / "that she doesn’t attend". | Correcto: "It is essential that he arrive on time" / "that she not attend".'
        },
        {
            id: 'c1-cleft-sentences',
            module: 'Inversión Enfática & Cleft Sentences',
            title: 'Oraciones Escindidas (It-Cleft, Wh-Cleft y All-Cleft) para Énfasis Focal',
            formulaEn: 'It is/was + Focus + that/who + Clause | What + S + V + is/was + Focus | All + S + V + is/was + Focus',
            formulaEs: 'Es/Fue + Foco + quien/que + Oración | Lo que + Sujeto + Verbo + es + Foco | Todo lo que + S + V + es + Foco',
            explanation: 'Las oraciones escindidas (Cleft Sentences) dividen una idea simple en dos cláusulas para poner un reflector sobre el dato exacto que queremos destacar, corregir un malentendido previo o estructurar un argumento persuasivo en ensayos y presentaciones.',
            usages: [
                'It-Cleft (It is/was + foco + that/who): Sirve para destacar un sujeto, objeto o circunstancia de tiempo/lugar ("It was in 2018 that the breakthrough occurred").',
                'Wh-Cleft / Pseudo-Cleft (What + S + V + is/was): Muy usada en debates y ponencias para resumir una postura ("What matters most is empirical reproducibility").',
                'Variantes con "The reason why...", "The place where..." y "All (that)...": "All we need is a reliable baseline dataset".'
            ],
            examples: [
                { en: 'What undermines public trust is not the policy itself, but the lack of transparency.', es: 'Lo que socava la confianza pública no es la política en sí, sino la falta de transparencia.' },
                { en: 'It was only after reviewing the raw telemetry that the engineers isolated the fault.', es: 'Fue solo después de revisar la telemetría bruta cuando los ingenieros aislaron el fallo.' },
                { en: 'All the board requested was a realistic breakdown of operational expenses.', es: 'Todo lo que la junta solicitó fue un desglose realista de los gastos operativos.' }
            ],
            warning: 'Incorrecto: "That which we need is time" / "It was yesterday when he called". | Correcto: "What we need is time" / "It was yesterday that he called".'
        },
        {
            id: 'c1-perfect-gerunds-nominalization',
            module: 'Gerundios Perfectos & Nominalización',
            title: 'Gerundios Perfectos, Pasivos y Nominalización Académica',
            formulaEn: 'having + V3 | being + V3 | having been + V3 | for + Object + to-infinitive',
            formulaEs: 'haber hecho (having + V3) | ser hecho (being + V3) | haber sido hecho (having been + V3)',
            explanation: 'La prosa académica y profesional en C1 evita encadenar múltiples cláusulas con "that" o "because" transformando verbos y adjetivos en sustantivos abstractos (nominalización) y utilizando gerundios perfectos o pasivos después de preposiciones.',
            usages: [
                'Gerundio Perfecto (having + V3): Marca anterioridad tras verbos como admit, deny, regret, recall o preposiciones ("He denied having leaked the memo").',
                'Gerundio Pasivo y Perfecto Pasivo: "being + V3" para pasividad simultánea ("She dislikes being interrupted"); "having been + V3" para pasividad anterior ("Having been warned twice, he complied").',
                'Nominalización para densidad académica: En lugar de "Because the population grew rapidly, cities became crowded", escribimos "Rapid population growth led to urban overcrowding".'
            ],
            examples: [
                { en: 'She resented having been excluded from the strategic briefing.', es: 'A ella le molestó haber sido excluida de la sesión informativa estratégica.' },
                { en: 'For a durable consensus to emerge, all stakeholders must compromise.', es: 'Para que surja un consenso duradero, todas las partes interesadas deben ceder.' },
                { en: 'Widespread adoption of renewable grids depends on storage affordability.', es: 'La adopción generalizada de redes renovables depende de la asequibilidad del almacenamiento.' }
            ],
            warning: 'Incorrecto: "Without to be noticed" / "He admitted to have made an error". | Correcto: "Without being noticed" / "He admitted having made an error".'
        },
        {
            id: 'c1-discourse-hedging',
            module: 'Conectores Cultos & Precisión Léxica',
            title: 'Conectores Cultos (notwithstanding / thereby / whereby / inasmuch as) y Hedging Académico',
            formulaEn: 'Clause + thereby + V-ing | Noun + whereby + Clause | Notwithstanding + Noun | may/might well + V | appear/tend to',
            formulaEs: 'Oración + con lo cual / de ese modo + -ing | mediante el cual | no obstante / a pesar de | bien podría + V',
            explanation: 'En la escritura ensayística y científica C1, la precisión argumentativa exige dos herramientas: conectores cohesivos de alta precisión lógica y "hedging" (lenguaje cauteloso que evita afirmaciones absolutas indemostrables).',
            usages: [
                '"Thereby" vs. "Whereby": "Thereby" introduce el resultado inmediato de una acción y va seguido de gerundio ("cutting costs, thereby boosting margins"); "whereby" equivale a "by which" y define un sistema, acuerdo o proceso ("a mechanism whereby disputes are settled").',
                '"Notwithstanding" e "Inasmuch as": "Notwithstanding" funciona como preposición o adverbio cultísimo equivalente a "despite / nevertheless"; "inasmuch as" significa "en la medida en que / puesto que".',
                'Hedging académico: Sustituye "This proves..." por "These findings suggest / indicate...", "It is plausible that..." o "This may well account for...".'
            ],
            examples: [
                { en: 'The central bank tightened liquidity, thereby curbing inflationary pressures.', es: 'El banco central restringió la liquidez, frenando así las presiones inflacionarias.' },
                { en: 'They established a framework whereby independent auditors verify emissions annually.', es: 'Establecieron un marco mediante el cual auditores independientes verifican las emisiones anualmente.' },
                { en: 'Notwithstanding minor logistical setbacks, the clinical trial yielded robust results.', es: 'No obstante pequeños contratiempos logísticos, el ensayo clínico arrojó resultados sólidos.' }
            ],
            warning: 'Incorrecto: "Thereby it reduces costs" (como conjunción con sujeto nuevo). | Correcto: "Thereby reducing costs".'
        }
    ],
    C2: [
        {
            id: 'c2-concessive-inversion',
            module: 'Inversiones Literarias & Concesivas',
            title: 'Inversiones Concesivas de Alta Retórica (Adjective/Adverb + though/as + S + V; Try as S might)',
            formulaEn: 'Adjective / Adverb / Bare Verb + as / though + Subject + Verb | Try as + Subject + might / would / could',
            formulaEs: 'Por más [adjetivo/adverbio] que sea + Sujeto | Por mucho que lo intentara + Sujeto',
            explanation: 'En el nivel C2 de maestría estilística, las concesiones no se limitan a "although". Anteponer el adjetivo, adverbio o verbo principal delante de "though" o "as" crea un contraste elegante, compacto y altamente persuasivo propio de editoriales, ensayos críticos y oratoria avanzada.',
            usages: [
                'Adjetivo o Adverbio + though/as + Sujeto + Verbo: "Brilliantly though she argued her case, the panel remained unconvinced".',
                'Sustantivo singular sin artículo en inversión concesiva: Cuando se antepone un sustantivo contable singular, pierde obligatoriamente el artículo a/an ("Skeptic though he is, he conceded the point").',
                'Fórmula verbal "Try as S might / Much as S + verb": "Try as they might, researchers could not replicate the anomaly" / "Much as I admire her prose, I dispute her premise".'
            ],
            examples: [
                { en: 'Ingenious though the hypothesis undoubtedly is, it falters under longitudinal scrutiny.', es: 'Por más ingeniosa que sea sin duda la hipótesis, flaquea bajo un escrutinio longitudinal.' },
                { en: 'Try as they might, the negotiators could not bridge the ideological divide.', es: 'Por mucho que lo intentaron, los negociadores no pudieron salvar la brecha ideológica.' },
                { en: 'Pragmatist though she is, she refused to compromise on core ethical principles.', es: 'Por más pragmática que sea, se negó a transigir en principios éticos fundamentales.' }
            ],
            warning: 'Incorrecto: "An expert though he is..." / "Although ingenious the hypothesis is...". | Correcto: "Expert though he is..." / "Ingenious though the hypothesis is...".'
        },
        {
            id: 'c2-absolute-clauses',
            module: 'Cláusulas Absolutas & Sintaxis Compacta',
            title: 'Cláusulas Absolutas Independientes y Sujetos Disjuntos',
            formulaEn: 'Noun Phrase + Participle (-ing / V3) / Adjective / Prepositional Phrase, Main Clause',
            formulaEs: 'Sintagma Nominal propio + Participio / Adjetivo / Frase Preposicional, Oración Principal',
            explanation: 'Mientras las cláusulas participiales de nivel B2 comparten sujeto con la oración principal, las cláusulas absolutas (Nominative Absolutes) poseen su propio sujeto gramatical independiente y funcionan sin conjunción ni verbo finito, aportando máxima economía y fluidez literaria o jurídica.',
            usages: [
                'Cláusula absoluta con participio: "Weather permitting, the telescope array will be calibrated tonight" / "All regulatory hurdles having been cleared, construction began".',
                'Cláusula absoluta sin participio (verbo "being" elidido): Se construye con Sintagma Nominal + Adjetivo o Frase Preposicional ("The treaty signed, both delegations adjourned"; "Her gaze fixed on the horizon, she spoke softly").',
                'Cláusula absoluta introducida por "With / Without": "With inflation hovering near multi-decade highs, policymakers faced a stark dilemma".'
            ],
            examples: [
                { en: 'All regulatory hurdles having been cleared, construction commenced ahead of schedule.', es: 'Habiéndose superado todos los obstáculos regulatorios, la construcción comenzó antes de lo previsto.' },
                { en: 'His voice steady despite the hostility in the room, the witness delivered his testimony.', es: 'Con la voz firme a pesar de la hostilidad en la sala, el testigo rindió su testimonio.' },
                { en: 'All things considered, the transition proved remarkably seamless.', es: 'Considerándolo todo, la transición resultó notablemente fluida.' }
            ],
            warning: 'Incorrecto: "All hurdles were cleared, construction began" (comma splice con verbo finito). | Correcto: "All hurdles having been cleared, construction began".'
        },
        {
            id: 'c2-counterfactuals-ellipsis',
            module: 'Contrafactuales & Elipsis Culta',
            title: 'Contrafactuales Preposicionales (Were it not for / Had it not been for) y Elipsis con Do So',
            formulaEn: 'Were it not for + Noun, S + would + V | Had it not been for + Noun, S + would have + V3 | do so / in so doing',
            formulaEs: 'De no ser por + Sustantivo | De no haber sido por + Sustantivo | hacerlo / al hacerlo',
            explanation: 'Para expresar que un único factor evitó un desenlace distinto en el presente o el pasado, el inglés culto sustituye cláusulas condicionales completas por estructuras nominales invertidas con "for". En paralelo, "do so" y "so doing" permiten referirse a acciones complejas ya mencionadas sin redundancia.',
            usages: [
                'Contrafactual presente: "Were it not for + sustantivo" (= If it weren’t for / But for): "Were it not for philanthropic endowments, many archival collections would perish".',
                'Contrafactual pasado: "Had it not been for + sustantivo" (= If it hadn’t been for): "Had it not been for her timely intervention, the merger would have collapsed".',
                'Elipsis verbal con "do so" / "does so" / "did so": Sustituye un sintagma verbal completo en registro formal ("Those wishing to contest the ruling must do so within fourteen days").'
            ],
            examples: [
                { en: 'Had it not been for her timely intervention, the merger would have collapsed.', es: 'De no haber sido por su oportuna intervención, la fusión habría colapsado.' },
                { en: 'Were it not for rigorous peer review, methodological flaws might go undetected.', es: 'De no ser por una rigurosa revisión por pares, los fallos metodológicos podrían pasar inadvertidos.' },
                { en: 'Scholars wishing to access the restricted archive may do so upon accreditation.', es: 'Los investigadores que deseen acceder al archivo restringido pueden hacerlo previa acreditación.' }
            ],
            warning: 'Incorrecto: "Hadn’t it been for..." / "They promised to reform the code, and they made so". | Correcto: "Had it not been for..." / "and they did so".'
        },
        {
            id: 'c2-rhetoric-litotes',
            module: 'Retórica Nativa, Hedging & Litotes',
            title: 'Refutación con Far from + -ing, All the more + Adj y Litotes Atenuante',
            formulaEn: 'Far from + V-ing / Adjective, Main Clause | all the more + Comparative | not inconsiderable / no mean feat',
            formulaEs: 'Lejos de + infinitivo/adjetivo | tanto más + comparativo | nada despreciable / no poca hazaña',
            explanation: 'El dominio nativo culto se manifiesta en la sutileza retórica: refutar una expectativa errónea antes de afirmar lo opuesto ("Far from..."), intensificar una cualidad por contraste ("all the more") y emplear la litotes (doble negación estratégica que transmite elegancia y mesura crítica).',
            usages: [
                '"Far from + -ing / adjetivo": Desmonta de entrada una suposición ("Far from being obsolete, analog synthesis is experiencing a renaissance").',
                '"All the more + adjetivo/comparativo": Significa "tanto más... precisamente por eso" ("Her composure under pressure was all the more remarkable given her lack of prior experience").',
                'Litotes idiomática C2: Expresiones como "no mean feat" (un logro considerable), "not without merit" (valioso), "by no means negligible" (nada despreciable) y "not altogether unexpected".'
            ],
            examples: [
                { en: 'Far from alleviating the bottleneck, the deregulation exacerbated market volatility.', es: 'Lejos de aliviar el cuello de botella, la desregulación exacerbó la volatilidad del mercado.' },
                { en: 'Securing bipartisan consensus in such a polarized climate was no mean feat.', es: 'Lograr un consenso bipartidista en un clima tan polarizado no fue poca hazaña.' },
                { en: 'The omission is all the more glaring in light of the author’s stated aims.', es: 'La omisión resulta tanto más evidente a la luz de los objetivos declarados por el autor.' }
            ],
            warning: 'Incorrecto: "Far from to solve the issue..." / "All the more worse". | Correcto: "Far from solving the issue..." / "All the worse" (no combines more con comparativo irregular).'
        },
        {
            id: 'c2-fossilized-subjunctive',
            module: 'Subjuntivo Fosilizado & Léxico Jurídico',
            title: 'Fórmulas Subjuntivas Fosilizadas y Colocaciones Jurídico-Filosóficas',
            formulaEn: 'Suffice it to say | Be that as it may | Come what may | Far be it from me to + V | Lest + S + (should) + V',
            formulaEs: 'Baste decir | Sea como fuere | Pase lo que pase | Lejos de mí + infinitivo | No sea que + Subjuntivo',
            explanation: 'El inglés culto conserva cláusulas subjuntivas cristalizadas que funcionan como marcadores discursivos de transición, concesión o advertencia preventiva en tratados, sentencias judiciales y ensayos filosóficos.',
            usages: [
                'Marcadores discursivos fijos: "Suffice it to say (that)..." (Baste decir que...), "Be that as it may" (Sea como fuere / Aun así), "Far be it from me to question..." (Lejos de mí cuestionar...).',
                'Conjunción preventiva "Lest": Significa "para evitar que / por temor a que" y exige verbo en subjuntivo invariable sin "-s" ("lest any ambiguity arise", "lest it be forgotten").',
                'Binomios jurídicos y filosóficos: "null and void" (nulo y sin efecto), "aid and abet" (instigar y asistir), "by and large" (en términos generales), "insofar as" (en tanto que).'
            ],
            examples: [
                { en: 'Be that as it may, the empirical findings warrant a thorough reassessment.', es: 'Sea como fuere, los hallazgos empíricos justifican una reevaluación exhaustiva.' },
                { en: 'The clause was drafted in unambiguous terms lest any loophole be exploited.', es: 'La cláusula se redactó en términos inequívocos no sea que se explotara algún vacío legal.' },
                { en: 'Suffice it to say that the preliminary audit uncovered systemic discrepancies.', es: 'Baste decir que la auditoría preliminar descubrió discrepancias sistémicas.' }
            ],
            warning: 'Incorrecto: "Lest he forgets" / "Be that as it is". | Correcto: "Lest he forget" / "Be that as it may".'
        }
    ]
};

