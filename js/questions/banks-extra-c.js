/* ==========================================================================
   MOTOR DE PREGUNTAS · Ampliación de bancos C1–C2
   ========================================================================== */

QG.extendBank('c1-inversion-negative', [
    { s: 'Seldom ___ such a talented young player.', a: 'have we seen', w: [['we have seen', 'Seldom al inicio exige inversión.'], ['we saw', 'Seldom al inicio exige inversión.'], ['did we seen', 'Después de did va el verbo base.']], e: 'Seldom + auxiliar + sujeto + participio.' },
    { s: 'Not until the results were published ___ the scale of the problem.', a: 'did they realise', w: [['they realised', 'Not until al inicio exige inversión en la principal.'], ['they did realise', 'El auxiliar va antes del sujeto.'], ['realised they', 'Falta el auxiliar did.']], e: 'Not until + cláusula + auxiliar + sujeto + verbo base.' },
    { s: 'At no time ___ the employees informed about the changes.', a: 'were', w: [['did', 'Did no forma la pasiva.'], ['do', 'Do no forma la pasiva.'], ['have', 'Falta been para formar la pasiva.']], e: 'At no time + were + sujeto + participio (inversión con pasiva).' },
    { s: 'Hardly had she sat down ___ the phone rang.', a: 'when', w: [['than', 'Hardly … when; no sooner … than.'], ['that', 'Hardly se combina con when.'], ['then', 'Hardly se combina con when.']], e: 'Hardly had + sujeto + participio … when.' }
]);

QG.extendBank('c1-conditional-inversion', [
    { s: '___ you need further help, don’t hesitate to ask.', a: 'Should', w: [['Would', 'Would no sustituye a if en esta estructura.'], ['Did', 'Did no abre la inversión condicional.'], ['Do', 'Do no abre la inversión condicional.']], e: 'Should + sujeto + verbo base.' },
    { s: '___ I been aware of the risks, I wouldn’t have signed.', a: 'Had', w: [['Have', 'En el tercer condicional invertido se usa Had.'], ['Were', 'Were no se combina con been aquí.'], ['Should', 'Should no sirve para el tercer condicional.']], e: 'Had + sujeto + participio.' },
    { s: 'Were the company ___, thousands would lose their jobs.', a: 'to collapse', w: [['collapse', 'Tras Were + sujeto va to + verbo.'], ['collapsing', 'Tras Were + sujeto va to + verbo.'], ['collapsed', 'Tras Were + sujeto va to + verbo.']], e: 'Were + sujeto + to + verbo.' }
]);

QG.extendBank('c1-mandative-subjunctive', [
    { s: 'The doctor advised that he ___ more rest.', a: 'get', w: [['gets', 'Sin -s en el subjuntivo mandativo.'], ['got', 'Se usa la forma base.'], ['getting', 'Se usa la forma base.']], e: 'Advise that + sujeto + verbo base.' },
    { s: 'It is important that she ___ late for the interview.', a: 'not be', w: [['isn’t', 'En el subjuntivo, la negación es not + verbo base.'], ['won’t be', 'Se usa la forma base: not be.'], ['doesn’t be', 'Se usa not + verbo base.']], e: 'That + sujeto + not + verbo base.' },
    { s: 'We requested that the meeting ___ postponed.', a: 'be', w: [['is', 'Se usa la forma base: be.'], ['was', 'Se usa la forma base: be.'], ['being', 'Se usa la forma base: be.']], e: 'Request that + sujeto + be + participio.' }
]);

QG.extendBank('c1-cleft-sentences', [
    { s: 'What really annoys me ___ the constant noise.', a: 'is', w: [['are', 'El sujeto es la cláusula What really annoys me: singular.'], ['does', 'Falta el verbo to be.'], ['has', 'Falta el verbo to be.']], e: 'What + cláusula + is + elemento enfatizado.' },
    { s: 'It was in 1969 ___ humans first walked on the Moon.', a: 'that', w: [['who', 'Who es para personas.'], ['whose', 'Whose indica posesión.'], ['what', 'What no se usa en esta oración escindida.']], e: 'It was + elemento + that + verbo.' },
    { s: 'What I’d like to know is ___ you did it.', a: 'why', w: [['what', 'What duplicaría el objeto: no encaja.'], ['which', 'Which no encaja en esta estructura.'], ['who', 'Who no encaja con el sentido.']], e: 'What I’d like to know is + palabra interrogativa + cláusula.' }
]);

QG.extendBank('c1-perfect-gerunds', [
    { s: 'She was accused of ___ the documents.', a: 'having forged', w: [['to have forged', 'Accused of va seguido de gerundio.'], ['forge', 'Accused of va seguido de gerundio.'], ['to forge', 'Accused of va seguido de gerundio.']], e: 'Accused of + having + participio.' },
    { s: '___ the exam, he felt relieved.', a: 'Having passed', w: [['To have passed', 'La cláusula participial usa having + participio.'], ['Passed having', 'Orden incorrecto.'], ['Having been pass', 'Falta el participio: Having passed.']], e: 'Having + participio: acción anterior.' },
    { s: 'The ___ of the new law led to protests.', a: 'introduction', w: [['introduce', 'Se necesita un sustantivo.'], ['introducing', 'Se necesita un sustantivo.'], ['introduced', 'Se necesita un sustantivo.']], e: 'Nominalización: introduce → introduction.' }
]);

QG.extendBank('c1-discourse-hedging', [
    { s: 'It could be ___ that the policy has had an impact, although evidence is limited.', a: 'argued', w: [['proven', 'Proven es demasiado categórico.'], ['certain', 'Certain contradice la cautela.'], ['obvious', 'Obvious contradice la cautela.']], e: 'It could be argued that … atenúa la afirmación.' },
    { s: 'This ___ to indicate a shift in public opinion.', a: 'appears', w: [['proves', 'Proves es demasiado categórico.'], ['is', 'Falta la estructura appears to.'], ['will', 'Will no encaja.']], e: 'Appears to + verbo: atenuación.' },
    { q: 'Which sentence is more tentative?', a: 'The data suggest that the drug may be effective.', w: [['The data prove that the drug is effective.', 'Demasiado categórico.'], ['The drug is definitely effective.', 'Demasiado categórico.'], ['The drug always works.', 'Demasiado absoluto.']], e: 'Suggest + may atenúan la afirmación.' }
]);

QG.extendBank('c2-concessive-inversion', [
    { s: '___ as it may seem, the idea works.', a: 'Odd', w: [['Oddly', 'La estructura exige el adjetivo antes de as.'], ['Although odd', 'No se combina así con as it may seem.'], ['Odd that', 'No es una estructura concesiva.']], e: 'Adjetivo + as + sujeto + verbo.' },
    { s: 'Talented ___ she was, she never won a major prize.', a: 'though', w: [['despite', 'Despite no se usa en esta inversión.'], ['because', 'Because expresa causa, no concesión.'], ['however', 'However no se combina así.']], e: 'Adjetivo + though + sujeto + verbo.' },
    { s: '___ as he might, he couldn’t convince them.', a: 'Try', w: [['Trying', 'La estructura usa el verbo base.'], ['Tried', 'La estructura usa el verbo base.'], ['To try', 'La estructura usa el verbo base.']], e: 'Verbo base + as + sujeto + might.' }
]);

QG.extendBank('c2-absolute-clauses', [
    { s: 'All things ___, the project was a success.', a: 'considered', w: [['considering', 'En esta expresión fija se usa el participio pasado.'], ['consider', 'Se usa el participio pasado.'], ['to consider', 'Se usa el participio pasado.']], e: 'All things considered: cláusula absoluta fija.' },
    { s: 'Her voice ___ with emotion, she thanked the audience.', a: 'trembling', w: [['trembled', 'La cláusula absoluta usa el participio de presente.'], ['to tremble', 'La cláusula absoluta usa el participio de presente.'], ['trembles', 'La cláusula absoluta usa el participio de presente.']], e: 'Sujeto + participio de presente: cláusula absoluta.' }
]);

QG.extendBank('c2-counterfactuals-ellipsis', [
    { s: '___ the storm, the match would have gone ahead.', a: 'But for', w: [['Except', 'Except no expresa el contrafactual.'], ['Unless', 'Unless introduce una cláusula.'], ['Despite', 'Despite no es contrafactual.']], e: 'But for + sustantivo = de no ser por.' },
    { s: 'Had it ___ for the delay, we would have arrived on time.', a: 'not been', w: [['not be', 'Se necesita el participio: been.'], ['been not', 'Orden incorrecto.'], ['no been', 'La negación es not.']], e: 'Had it not been for…' },
    { s: 'He promised to help, and he did ___.', a: 'so', w: [['too', 'No es la forma de elipsis.'], ['thus', 'No es la forma de elipsis.'], ['such', 'No es la forma de elipsis.']], e: 'Did so sustituye al verbo ya mencionado.' }
]);

QG.extendBank('c2-rhetoric-litotes', [
    { q: 'Which sentence uses litotes to say the food was very good?', a: 'The food was not bad at all.', w: [['The food was extremely good.', 'Es afirmación directa, no litotes.'], ['The food was bad.', 'Dice lo contrario.'], ['The food was not good at all.', 'Significa que era malo.']], e: 'Litotes: negación del opuesto (not bad = bastante bueno).' },
    { q: 'Which phrase is closest in meaning to “not a few”?', a: 'quite a lot', w: [['hardly any', 'Significa muy pocos.'], ['none', 'Significa ninguno.'], ['very few', 'Significa pocos.']], e: 'Not a few = bastantes (litotes).' }
]);

QG.extendBank('c2-fossilized-subjunctive', [
    { s: 'Suffice it ___ say that we were disappointed.', a: 'to', w: [['for', 'La expresión fija es suffice it to say.'], ['will', 'La expresión fija es suffice it to say.'], ['must', 'La expresión fija es suffice it to say.']], e: 'Suffice it to say = basta decir.' },
    { s: 'Heaven ___ that nothing goes wrong!', a: 'forbid', w: [['forbids', 'Fórmula fija con verbo base.'], ['forbade', 'Fórmula fija con verbo base.'], ['forbidding', 'Fórmula fija con verbo base.']], e: 'Heaven forbid = Dios no lo quiera.' },
    { s: 'Be that ___ it may, we must continue.', a: 'as', w: [['so', 'La expresión fija es be that as it may.'], ['how', 'La expresión fija es be that as it may.'], ['what', 'La expresión fija es be that as it may.']], e: 'Be that as it may = sea como sea.' }
]);
