/* ==========================================================================
   MOTOR DE PREGUNTAS · Generadores C1 y C2
   ========================================================================== */

QG.bank({
    id: 'c1-inversion-negative', level: 'C1', topic: 'c1-inversion-negative', tag: 'Inversión Negativa · C1', items: [
        { s: 'Not only ___ the targets, but it also reduced costs by 18%.', a: 'did the firm exceed', w: [['the firm exceeded', 'Tras Not only al inicio hay que invertir sujeto y auxiliar.'], ['exceeded the firm', 'Falta el auxiliar did y el orden es incorrecto.'], ['the firm did exceed', 'El auxiliar debe ir antes del sujeto.']], e: 'Not only + auxiliar + sujeto + verbo base.' },
        { s: 'Hardly ___ the building when the alarm went off.', a: 'had we entered', w: [['we had entered', 'Tras Hardly se invierte: had + sujeto.'], ['did we enter', 'Hardly … when pide past perfect: had we entered.'], ['we entered', 'Falta la inversión y el past perfect.']], e: 'Hardly + had + sujeto + participio … when.' },
        { s: 'Never ___ such a beautiful sunset.', a: 'have I seen', w: [['I have seen', 'Never al inicio exige inversión.'], ['I saw', 'Never al inicio exige inversión.'], ['did I seen', 'Después de did va el verbo base.']], e: 'Never + have / has + sujeto + participio.' },
        { s: 'Rarely ___ such honest feedback from a client.', a: 'do we receive', w: [['we receive', 'Rarely al inicio exige inversión.'], ['we do receive', 'El auxiliar va antes del sujeto.'], ['receive we', 'Con presente simple la inversión usa do / does.']], e: 'Rarely + do / does + sujeto + verbo base.' },
        { s: 'Under no circumstances ___ the emergency exit.', a: 'should you block', w: [['you should block', 'Under no circumstances exige inversión.'], ['you block', 'Under no circumstances exige inversión.'], ['block you', 'Falta el auxiliar should.']], e: 'Under no circumstances + auxiliar + sujeto + verbo.' },
        { s: 'No sooner had the lecture begun ___ the fire alarm sounded.', a: 'than', w: [['when', 'No sooner se combina con than.'], ['that', 'No sooner se combina con than.'], ['then', 'No sooner se combina con than.']], e: 'No sooner … than; hardly … when.' },
        { s: 'Only after the meeting ___ the full details.', a: 'did she learn', w: [['she learned', 'Only after + inversión.'], ['she did learn', 'El auxiliar va antes del sujeto.'], ['learned she', 'Falta el auxiliar did.']], e: 'Only + expresión temporal + inversión.' },
        { s: 'Little ___ that the deal would change his life.', a: 'did he know', w: [['he knew', 'Little al inicio exige inversión.'], ['he did know', 'El auxiliar va antes del sujeto.'], ['knew he', 'Falta el auxiliar did.']], e: 'Little + did + sujeto + verbo base.' }
    ]
});

QG.bank({
    id: 'c1-conditional-inversion', level: 'C1', topic: 'c1-conditional-inversion', tag: 'Condicionales Invertidos · C1', items: [
        { s: '___ you require further documentation, please contact our office.', a: 'Should', w: [['Would', 'Would no sustituye a if en esta estructura.'], ['Shall', 'Shall no se usa en la inversión condicional.'], ['If should', 'Con la inversión se elimina if.']], e: 'Should + sujeto + verbo = If you should …' },
        { s: '___ I known about the delay, I would have left earlier.', a: 'Had', w: [['Have', 'En el tercer condicional invertido se usa Had.'], ['Would', 'Would no abre la inversión.'], ['If had', 'Con la inversión se elimina if.']], e: 'Had + sujeto + participio = If I had known …' },
        { s: '___ the weather to improve, we would hold the event outdoors.', a: 'Were', w: [['Was', 'En la inversión se usa Were, incluso con singular.'], ['Would', 'Would no abre la inversión.'], ['Had', 'Had es para el tercer condicional.']], e: 'Were + sujeto + to + verbo = If the weather improved …' },
        { s: '___ it not been for your help, we would have failed.', a: 'Had', w: [['Has', 'Había que usar Had (past perfect).'], ['Were', 'Were no se combina con been en este tercer condicional.'], ['Should', 'Should no sirve para el tercer condicional.']], e: 'Had it not been for = If it hadn’t been for.' },
        { s: 'Should you need any help, ___ free to call me.', a: 'feel', w: [['you feel', 'Con should invertido, la principal va en imperativo.'], ['felt', 'La principal va en imperativo.'], ['feeling', 'La principal va en imperativo.']], e: 'Should you …, + imperativo.' },
        { s: '___ he to resign, the board would have to act quickly.', a: 'Were', w: [['Was', 'En la inversión se usa Were.'], ['Is', 'En la inversión se usa Were.'], ['Would', 'Would no abre la inversión.']], e: 'Were + sujeto + to + verbo: hipótesis poco probable.' }
    ]
});

QG.bank({
    id: 'c1-mandative-subjunctive', level: 'C1', topic: 'c1-mandative-subjunctive', tag: 'Subjuntivo Mandativo · C1', items: [
        { s: 'The board recommended that the auditor ___ present at every briefing.', a: 'be', w: [['is', 'Después de recommend that se usa la forma base: be.'], ['was', 'Después de recommend that se usa la forma base: be.'], ['being', 'Se usa la forma base: be.']], e: 'Verbo de recomendación + that + sujeto + verbo base.' },
        { s: 'It is essential that every employee ___ the safety rules.', a: 'follow', w: [['follows', 'En el subjuntivo mandativo no se añade -s.'], ['followed', 'Se usa la forma base.'], ['will follow', 'Se usa la forma base, sin will.']], e: 'It is essential that + sujeto + verbo base.' },
        { s: 'The judge insisted that she ___ the truth.', a: 'tell', w: [['tells', 'Sin -s en el subjuntivo mandativo.'], ['told', 'Se usa la forma base.'], ['would tell', 'Se usa la forma base.']], e: 'Insist that + sujeto + verbo base.' },
        { s: 'I suggest that he ___ a doctor as soon as possible.', a: 'see', w: [['sees', 'Sin -s tras suggest that.'], ['saw', 'Se usa la forma base.'], ['seeing', 'Se usa la forma base.']], e: 'Suggest that + sujeto + verbo base.' },
        { s: 'It is vital that the report ___ submitted on time.', a: 'be', w: [['is', 'Se usa la forma base: be.'], ['was', 'Se usa la forma base: be.'], ['will be', 'Se usa la forma base, sin will.']], e: 'It is vital that + sujeto + be + participio.' },
        { s: 'The committee demanded that the minister ___ immediately.', a: 'resign', w: [['resigns', 'Sin -s tras demand that.'], ['resigned', 'Se usa la forma base.'], ['to resign', 'No se usa to tras demand that.']], e: 'Demand that + sujeto + verbo base.' }
    ]
});

QG.bank({
    id: 'c1-cleft-sentences', level: 'C1', topic: 'c1-cleft-sentences', tag: 'Oraciones Escindidas · C1', items: [
        { s: 'What I need most ___ a long holiday.', a: 'is', w: [['are', 'El sujeto es la cláusula What I need most, singular.'], ['does', 'Falta el verbo to be.'], ['has', 'Falta el verbo to be.']], e: 'What + cláusula + is + elemento enfatizado.' },
        { s: 'It was Maria ___ solved the problem.', a: 'who', w: [['what', 'Para personas se usa who / that.'], ['which', 'Which no se usa para personas aquí.'], ['whom', 'El sujeto de solved pide who.']], e: 'It was + persona + who / that + verbo.' },
        { s: 'It is the lack of sleep ___ makes me irritable.', a: 'that', w: [['what', 'What no se usa en esta oración escindida.'], ['who', 'Who es para personas.'], ['whose', 'Whose indica posesión.']], e: 'It is + elemento + that + verbo.' },
        { s: 'What surprised everyone ___ his calm reaction.', a: 'was', w: [['were', 'El sujeto es singular y el tiempo es pasado.'], ['is', 'Surprised está en pasado: was.'], ['did', 'Falta el verbo to be.']], e: 'What + verbo en pasado + was + elemento.' },
        { s: 'All I want ___ to sleep.', a: 'is', w: [['are', 'All I want es singular.'], ['does', 'Falta el verbo to be.'], ['want', 'Falta el verbo to be.']], e: 'All + sujeto + verbo + is + (to) verbo.' },
        { s: 'The reason ___ I called is to apologise.', a: 'why', w: [['what', 'The reason va con why.'], ['how', 'The reason va con why.'], ['when', 'The reason va con why.']], e: 'The reason why … is …' }
    ]
});

QG.bank({
    id: 'c1-perfect-gerunds', level: 'C1', topic: 'c1-perfect-gerunds-nominalization', tag: 'Gerundios Perfectos y Nominalización · C1', items: [
        { s: 'She deeply resented ___ from the decision-making process.', a: 'having been excluded', w: [['to have excluded', 'Resent va con gerundio; además la forma es pasiva.'], ['having excluded', 'Ella fue excluida: se necesita la pasiva.'], ['to be excluding', 'Resent va con gerundio.']], e: 'Gerundio perfecto pasivo: having been + participio.' },
        { s: 'He denied ___ the money.', a: 'having taken', w: [['to have taken', 'Deny va seguido de gerundio.'], ['to take', 'Deny va seguido de gerundio.'], ['took', 'Deny va seguido de gerundio.']], e: 'Deny + having + participio (acción anterior).' },
        { s: '___ the report, she sent it to the manager.', a: 'Having finished', w: [['To finish', 'La acción es anterior: gerundio perfecto.'], ['Finishing', 'No marca que la acción terminó antes.'], ['Finished having', 'Orden incorrecto.']], e: 'Having + participio, + acción posterior.' },
        { s: 'The company’s expansion into Asia was ___ by new regulations.', a: 'hindered', w: [['hinder', 'Se necesita el participio.'], ['hindering', 'La expansión es la afectada: pasiva.'], ['to hinder', 'Se necesita el participio.']], e: 'Nominalización + pasiva: was + participio.' },
        { s: 'Instead of ‘they decided to invest’, an academic text may say ‘their ___ to invest’.', a: 'decision', w: [['decided', 'Se necesita un sustantivo.'], ['deciding', 'Se necesita un sustantivo.'], ['decisive', 'Es un adjetivo.']], e: 'Nominalización: verbo → sustantivo (decide → decision).' },
        { s: 'He apologised for ___ the meeting.', a: 'having missed', w: [['to have missed', 'Apologise for va con gerundio.'], ['to miss', 'Apologise for va con gerundio.'], ['miss', 'Apologise for va con gerundio.']], e: 'for + having + participio.' }
    ]
});

QG.bank({
    id: 'c1-discourse-hedging', level: 'C1', topic: 'c1-discourse-hedging', tag: 'Discurso y Atenuación (Hedging) · C1', items: [
        { q: 'Which sentence is most appropriately hedged for an academic report?', a: 'The results would appear to suggest a link between the two variables.', w: [['The results prove that there is a link between the two variables.', 'Demasiado categórico para un informe académico.'], ['The results clearly show a link between the two variables.', 'Demasiado categórico.'], ['The results are totally a link between the two variables.', 'Estructura incorrecta y poco académica.']], e: 'Hedging: would appear to suggest, tend to, may, arguably.' },
        { q: 'Which option softens the claim best?', a: 'This policy may well have contributed to the decline.', w: [['This policy definitely caused the decline.', 'Demasiado categórico.'], ['This policy is the only reason for the decline.', 'Demasiado categórico.'], ['This policy must contribute the decline.', 'Estructura incorrecta.']], e: 'Modales y adverbios atenúan la certeza.' },
        { s: 'Young people ___ to spend more time online than older generations.', a: 'tend', w: [['must', 'Must es demasiado absoluto.'], ['are', 'Falta la estructura tend to.'], ['will', 'Will expresa certeza o futuro.']], e: 'Tend to + verbo: generalización atenuada.' },
        { s: 'The new method is ___ more efficient than the previous one.', a: 'arguably', w: [['arguable', 'Se necesita el adverbio.'], ['argument', 'Es un sustantivo.'], ['argued', 'No funciona como adverbio de atenuación.']], e: 'Arguably = se puede argumentar que.' },
        { s: 'It ___ that the effect is temporary, although more data is needed.', a: 'seems', w: [['is certain', 'Contradice although more data is needed.'], ['proves', 'Demasiado categórico.'], ['has shown', 'Demasiado categórico.']], e: 'It seems / appears that … atenúa la afirmación.' },
        { s: 'The findings are ___ limited by the small sample size.', a: 'somewhat', w: [['totally', 'Es absoluto, no atenuado.'], ['absolutely', 'Es absoluto.'], ['never', 'No es un modificador adecuado.']], e: 'Somewhat / slightly / to some extent atenúan.' }
    ]
});

/* ---------- C2 ---------- */
QG.bank({
    id: 'c2-concessive-inversion', level: 'C2', topic: 'c2-concessive-inversion', tag: 'Inversión Concesiva · C2', items: [
        { s: '___ the methodology undoubtedly is, its sample size remains too narrow.', a: 'Rigorous though', w: [['Though rigorous', 'En la inversión concesiva el adjetivo precede a though.'], ['However rigorous is', 'However rigorous va seguido del sujeto, no de is.'], ['Despite rigorous', 'Despite no se combina así.']], e: 'Adjetivo + though / as + sujeto + verbo.' },
        { s: '___ it may seem, the plan is entirely feasible.', a: 'Strange as', w: [['As strange', 'El adjetivo va antes de as.'], ['Strange that', 'No es concesiva.'], ['Although strange as', 'Redundante.']], e: 'Adjetivo + as + sujeto + verbo: concesiva culta.' },
        { s: '___ hard she tried, she could not open the lock.', a: 'However', w: [['Although', 'Although no se combina con adjetivo + sujeto así.'], ['Despite', 'Despite no introduce esta estructura.'], ['Whatever', 'Whatever va con sustantivo.']], e: 'However + adjetivo / adverbio + sujeto + verbo.' },
        { a: 'Much as I admire her work, I cannot endorse the conclusion.', w: [['Much as I admire her work, but I cannot endorse the conclusion.', 'Con much as no se usa but.'], ['Much I admire as her work, I cannot endorse the conclusion.', 'Orden incorrecto.'], ['Much as I admiring her work, I cannot endorse the conclusion.', 'Admire va en presente simple.']], e: 'Much as + sujeto + verbo = aunque admiro mucho…' }
    ]
});

QG.bank({
    id: 'c2-absolute-clauses', level: 'C2', topic: 'c2-absolute-clauses', tag: 'Cláusulas Absolutas · C2', items: [
        { s: 'All preconditions ___ been met, the accord entered into force.', a: 'having', w: [['had', 'La cláusula absoluta usa having + participio.'], ['have', 'La cláusula absoluta usa having + participio.'], ['to have', 'La cláusula absoluta usa having + participio.']], e: 'Having + participio con sujeto propio: cláusula absoluta.' },
        { s: 'The meeting ___ over, the delegates left the hall.', a: 'being', w: [['was', 'La cláusula absoluta usa being.'], ['been', 'Falta having.'], ['to be', 'La cláusula absoluta usa being.']], e: 'Sujeto + being + participio / adjetivo.' },
        { s: 'Weather ___, the match will take place on Saturday.', a: 'permitting', w: [['permitted', 'Se usa el participio de presente.'], ['permits', 'Se usa el participio de presente.'], ['to permit', 'Se usa el participio de presente.']], e: 'Weather permitting: cláusula absoluta fija.' },
        { s: 'The funds ___ exhausted, the project was abandoned.', a: 'having been', w: [['were', 'La cláusula absoluta no lleva verbo conjugado.'], ['had', 'Falta been.'], ['being', 'Falta la acción anterior: having been.']], e: 'Having been + participio.' },
        { s: 'Her objections ___ aside, the board approved the merger.', a: 'set', w: [['setting', 'Las objeciones fueron apartadas: participio pasado.'], ['to set', 'Se necesita el participio.'], ['sets', 'Se necesita el participio.']], e: 'Sujeto + participio pasado: cláusula absoluta pasiva.' }
    ]
});

QG.bank({
    id: 'c2-counterfactuals-ellipsis', level: 'C2', topic: 'c2-counterfactuals-ellipsis', tag: 'Contrafactuales y Elipsis · C2', items: [
        { s: '___ for her incisive rebuttal, the motion would have passed unchallenged.', a: 'But', w: [['Had', 'Had no se combina con for aquí.'], ['If', 'If necesita sujeto y verbo.'], ['Unless', 'Unless no es contrafactual.']], e: 'But for + sustantivo = de no ser por.' },
        { s: '___ it not been for her, we would have failed.', a: 'Had', w: [['Were', 'Were no se combina con been.'], ['Should', 'Should no es tercer condicional.'], ['Did', 'Did no abre esta inversión.']], e: 'Had it not been for = if it hadn’t been for.' },
        { s: '___ it not for the funding, the lab would have closed.', a: 'Were', w: [['Had', 'Sin been se usa Were.'], ['If', 'Con inversión se elimina if.'], ['Would', 'Would no abre la inversión.']], e: 'Were it not for = if it weren’t for.' },
        { s: 'Scholars wishing to replicate the study may ___ upon signing a data-use agreement.', a: 'do so', w: [['do it', 'En elipsis culta se usa do so.'], ['make so', 'No es la forma correcta.'], ['so do', 'Orden incorrecto.']], e: 'Do so sustituye a un verbo ya mencionado.' },
        { s: 'He wanted to leave early, but his boss wouldn’t let him ___.', a: 'do so', w: [['do it so', 'Forma incorrecta.'], ['so do', 'Orden incorrecto.'], ['to', 'Falta el verbo do.']], e: 'Elipsis: let him do so / let him.' },
        { s: 'Supposing the deal ___ collapsed, what would we have done?', a: 'had', w: [['has', 'Contrafactual de pasado: had.'], ['would', 'Would no sigue a supposing aquí.'], ['is', 'Es un contrafactual pasado.']], e: 'Supposing / suppose + past perfect.' }
    ]
});

QG.bank({
    id: 'c2-rhetoric-litotes', level: 'C2', topic: 'c2-rhetoric-litotes', tag: 'Retórica y Litotes · C2', items: [
        { q: 'Which sentence uses litotes (understatement by negation) to say the result was impressive?', a: 'The result was not unimpressive.', w: [['The result was extremely impressive.', 'Es una afirmación directa, no litotes.'], ['The result was unimpressive.', 'Dice lo contrario.'], ['The result was so impressive.', 'No es una negación.']], e: 'Litotes: negación del opuesto (not unimpressive = bastante impresionante).' },
        { q: 'Which sentence says the task was very difficult using litotes?', a: 'It was no mean feat.', w: [['It was a mean feat.', 'No emplea la negación.'], ['It was a feat.', 'No tiene intensificación.'], ['It was easy.', 'Es lo contrario.']], e: 'No mean feat = no es poca hazaña.' },
        { s: 'The proposal met with ___ little enthusiasm.', a: 'not a', w: [['no', 'Con little se usa not a little en esta litotes.'], ['any', 'Forma incorrecta.'], ['quite', 'No produce litotes.']], e: 'Not a little = bastante.' },
        { q: 'Which phrase is an example of litotes?', a: 'not infrequently', w: [['very frequently', 'Es afirmación directa.'], ['frequently not', 'Orden incorrecto.'], ['infrequent often', 'No es una expresión inglesa.']], e: 'Not infrequently = a menudo.' },
        { s: 'Far ___ settling the dispute, the ruling intensified it.', a: 'from', w: [['of', 'La expresión es far from.'], ['to', 'La expresión es far from.'], ['by', 'La expresión es far from.']], e: 'Far from + -ing: refutación enfática.' }
    ]
});

QG.bank({
    id: 'c2-fossilized-subjunctive', level: 'C2', topic: 'c2-fossilized-subjunctive', tag: 'Subjuntivo Fosilizado · C2', items: [
        { s: 'The treaty was drafted with care lest any party ___ a pretext for noncompliance.', a: 'find', w: [['finds', 'Lest va con el subjuntivo: verbo base.'], ['found', 'Lest va con el subjuntivo: verbo base.'], ['will find', 'Lest va con should / forma base.']], e: 'Lest + sujeto + verbo base (o should + verbo).' },
        { s: '___ be it ever so humble, there’s no place like home.', a: 'Be', w: [['Is', 'Es una fórmula fija con be.'], ['Being', 'Es una fórmula fija con be.'], ['Was', 'Es una fórmula fija con be.']], e: 'Be it … = aunque sea.' },
        { s: 'Come what ___, we will not change our decision.', a: 'may', w: [['will', 'La expresión fija es come what may.'], ['can', 'La expresión fija es come what may.'], ['does', 'La expresión fija es come what may.']], e: 'Come what may = pase lo que pase.' },
        { s: 'Long ___ the Queen!', a: 'live', w: [['lives', 'Fórmula fija con verbo base.'], ['living', 'Fórmula fija con verbo base.'], ['lived', 'Fórmula fija con verbo base.']], e: 'Long live… subjuntivo fosilizado.' },
        { s: 'If need ___, we can extend the deadline.', a: 'be', w: [['is', 'Expresión fija: if need be.'], ['was', 'Expresión fija: if need be.'], ['being', 'Expresión fija: if need be.']], e: 'If need be = si fuera necesario.' },
        { s: 'God ___ you!', a: 'bless', w: [['blesses', 'Fórmula fija con verbo base.'], ['blessed', 'Fórmula fija con verbo base.'], ['blessing', 'Fórmula fija con verbo base.']], e: 'God bless you: subjuntivo optativo.' }
    ]
});
