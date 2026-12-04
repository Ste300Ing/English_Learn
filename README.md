# FluentLab — estructura del proyecto

Abre `index.html` con doble clic (no necesita servidor: todos los scripts son clásicos, no módulos ES).
Tailwind y Lucide se cargan por CDN, así que hace falta internet la primera vez.

```
index.html                 → solo el marco HTML y el orden de carga de los scripts
css/styles.css             → estilos propios
js/config/                 → configuración de Tailwind
js/data/                   → datos puros: temario, ejercicios curados, verbos, test de nivel
js/core/                   → AppStorage, GeminiService, SpeechService, DomHelper, LexiconInspector
js/questions/              → MOTOR DE PREGUNTAS (nuevo, ver abajo)
js/modules/                → un archivo por clase: Syllabus, Practice, VoiceTutor, Notebook, ...
js/app.js                  → FluentLabApp (orquestador)   ·   js/main.js → arranque
tests/                     → pruebas del motor (npm test) y de humo con jsdom (npm run test:smoke)
```

## Cómo funciona el nuevo sistema de preguntas

Antes: 7 ejercicios fijos por nivel; "nuevo bloque" solo barajaba opciones o devolvía el mismo set.
Ahora:

* **Generadores** (`generators-a1.js` … `generators-c.js`): cada uno fabrica preguntas con *esqueletos gramaticales distintos*
  (otro verbo, otro error típico, otra estructura). Los distractores son errores reales de hispanohablantes, cada uno con su explicación.
  La morfología (3.ª persona, pasado, participio, -ing, a/an por sonido) se calcula con tablas verificadas (`morphology.js`).
* **Historial persistente** (`question-history.js`): guarda en `localStorage` la firma de cada pregunta mostrada.
  Cambiar el nombre del personaje NO cuenta como pregunta nueva. Hasta agotar un tema no se repite ninguna; después reutiliza la más antigua.
* **Tipos derivados**: de cada pregunta ABCD salen también un *dictado* y un *corrige el error*.
* **Validador** (`question-validator.js`): rechaza opciones repetidas, `correctIndex` fuera de rango, blanks que no coinciden, etc.
  También filtra lo que devuelve la IA.
* **Corrección tolerante** (`answer-checker.js`): ’ = ', mayúsculas/puntuación ignoradas, `doesn't` = `does not`.
* **Sin API key** el bloque nuevo es instantáneo (antes esperaba ~18 s a un error de red seguro). **Con API key** la IA aporta
  ejercicios validados y el motor local completa el bloque.

## Tamaño actual de los bancos

| Nivel | Esqueletos curados | Generadores con léxico variable |
|---|---|---|
| A1 | 98 | 8 |
| A2 | 54 | 7 |
| B1 | 86 | 1 (pasiva, 16 verbos) |
| B2 | 53 | 2 |
| C1 | 57 | 7 (inversión ×3 formatos, mandativo ×2, nominalización, escindidas) |
| C2 | 39 | 4 (concesiva ×2, participios colgantes, contrafactuales formales) |

Cada esqueleto rinde hasta 3 ejercicios (ABCD, dictado y «corrige el error»). `npm test` valida cada esqueleto
(≥3 distractores con explicación, un único `___`, sin opciones repetidas).

## Añadir preguntas (una línea por esqueleto)

En `js/questions/banks-extra-*.js`, con `QG.extendBank('id-del-banco', [ ... ])` (o directamente en el `QG.bank` del tema):

```js
{ s: 'She ___ to school by bus.', a: 'goes',
  w: [['go', 'Con she el verbo lleva -es.'], ['going', 'Falta el auxiliar.'], ['gos', 'Ortografía: go → goes.']],
  e: 'Presente simple, 3.ª persona: go → goes.' }
```
`s` = enunciado con `___`, `a` = respuesta correcta, `w` = distractores `[texto, por qué falla]`, `e` = regla.
Sin `s` el item es de "elige la frase correcta". Se pueden usar `{N}` `{he}` `{His}` `{city}` `{a_job}` para decorar.

## Errores corregidos respecto a la versión original

* Preguntas repetidas / solo cambiaba el orden → motor con historial (arriba).
* El respaldo sin IA devolvía siempre el mismo bloque (`scenarios[0]`) y solo el tema *To Be* tenía contenido propio.
* Sin API key, cada acción esperaba hasta ~18 s (dos intentos de 9 s) antes de usar el respaldo.
* Cambiar el filtro de tipo dejaba las respuestas del bloque anterior (estado asociado por posición).
* Traducciones: `keyPoints` fallaba con ’ (apóstrofo tipográfico) y con contracciones; el dictado y los huecos tampoco normalizaban.
* Mezcla aleatoria sesgada (`sort(() => Math.random() - 0.5)`) en el test de nivel → Fisher-Yates.
* El Constructor de Sintaxis solo tenía 2 frases por nivel (`idx % 2`, con índices incoherentes entre métodos) → frases nuevas del motor.
* `class StorageManager` pisaba una API nativa del navegador → renombrada a `AppStorage`.
* El test de nivel tenía 6 preguntas por nivel (casi el mismo examen siempre) → 3 curadas + 2 generadas.
