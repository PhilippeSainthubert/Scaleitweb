---
name: agente-redactor-con-tono-de-marca
description: Convierte textos publicados que gustan al equipo (artículos, newsletters, emails, posts) y la guía de estilo si existe en un agente redactor listo para pegar en ChatGPT, Claude, Gemini o cualquier asistente: prompt de sistema con reglas de voz comprobables, pares de ejemplos buenos y malos sacados del propio material, lista de verificación de tono y tres encargos de prueba para validarlo antes de usarlo. Úsala cuando pidan un prompt para escribir con el tono de su marca, un GPT o proyecto que redacte como la empresa, que la IA deje de sonar genérica, convertir la guía de estilo en instrucciones para un modelo o montar un agente redactor de contenido B2B.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/agente-redactor-con-tono-de-marca
---

# Agente redactor con el tono de la marca

Esta skill entrega un agente redactor completo: prompt de sistema, ejemplos buenos y malos, lista de verificación de tono y prueba de validación. No escribe las piezas de la empresa ni decide qué mensaje dar, solo cómo se dice.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Entre 5 y 15 textos publicados que al equipo le gusten cómo suenan, pegados enteros. Mejor de canales distintos (blog, newsletter, email, web, LinkedIn).
2. De 2 a 5 textos que no gusten, o fragmentos, con una línea de por qué. Son la fuente de los ejemplos malos.
3. Qué vende la empresa y a quién, en una frase, y quién lee normalmente.
4. Qué va a redactar el agente: tipos de pieza y canales.
5. Dónde se va a usar: asistente concreto y si admite instrucciones de proyecto o solo un mensaje inicial.

Opcional y muy útil: guía de estilo existente, glosario de términos y nombres de producto, y frases que la dirección no quiere ver nunca.

Si no hay textos que no gusten, fabrica los ejemplos malos reescribiendo fragmentos buenos con los fallos habituales de la IA y márcalos como "ejemplo construido". Si hay menos de 5 textos buenos, trabaja igual pero avisa al principio de que las reglas son una hipótesis y que el agente debe revisarse tras las primeras 10 piezas. Si todos los textos son de una sola persona en un solo canal, dilo: el agente imitará a esa persona, no a la marca.

## Proceso

### Paso 1. Separar lo que es voz de lo que es contenido

Lee cada texto bueno y separa dos capas: lo que dice (tema, datos, oferta) y cómo lo dice (frase, persona, ritmo, vocabulario, aperturas, cierres). Solo la segunda capa entra en el agente. El error típico es copiar temas o datos de los ejemplos al prompt: el modelo los repetirá en piezas donde no pintan nada.

Aplica la prueba del logo tapado a cada párrafo: si podría estar en la web de un competidor, no aporta voz. Descártalo como referencia aunque esté en un texto que gusta.

Si existe guía de estilo, contrástala con los textos. Cuando la guía dice una cosa y los textos que gustan hacen otra, gana lo que hacen los textos, y anota la contradicción para el usuario.

### Paso 2. Medir rasgos observables

Para los textos de referencia, anota con números aproximados:

- Longitud media de frase y si alterna frases cortas y largas.
- Persona: tú, usted, nosotros, impersonal.
- Cómo empiezan las piezas (dato, escena, afirmación, pregunta) y cómo acaban.
- Densidad de cifras y ejemplos concretos frente a afirmaciones generales.
- Jerga y anglicismos: cuáles se usan, cuáles se evitan.
- Recursos que se repiten: listas, negritas, preguntas retóricas, humor.

Un rasgo entra si aparece en al menos la mitad de los textos de referencia. Si aparece en uno solo, es estilo de ese autor y no se convierte en regla.

### Paso 3. Escribir las reglas de voz

Convierte los rasgos en entre 8 y 12 reglas, en imperativo y comprobables leyendo un texto. "Frases de menos de 20 palabras de media, y ninguna de más de 35" sirve. "Tono cercano y profesional" no sirve: si no sabes cómo se comprueba, no entra.

Cada regla lleva una cita corta del corpus que la demuestra. Añade:

- Vocabulario propio: términos que la marca usa y con qué significado.
- Lista negra con sustituto: cada palabra prohibida con lo que se dice en su lugar. Sin sustituto, el modelo cambia una muletilla por otra.
- Variaciones por canal, solo si los textos las muestran de verdad.

### Paso 4. Construir los pares de ejemplos

Prepara entre 4 y 6 pares de antes y después. El "antes" sale de los textos que no gustan o de un fragmento construido con fallos típicos (aperturas vacías, triples de adjetivos, cierres que resumen lo dicho, promesas sin prueba). El "después" es ese mismo contenido con la voz de la marca. Cada par indica qué reglas incumple el malo.

Los pares deben cubrir tipos de pieza distintos de los que redactará el agente. Error típico: poner solo ejemplos de blog cuando el agente también escribirá emails; el modelo arrastrará el registro del blog.

### Paso 5. Escribir el prompt de sistema

Estructura fija, en este orden:

1. Rol y lectores: quién escribe, para quién y qué decide ese lector.
2. Reglas de voz numeradas.
3. Vocabulario propio y lista negra con sustitutos.
4. Pares de ejemplos, presentados como referencia de estilo y con la advertencia explícita de no reutilizar su contenido.
5. Qué pide antes de escribir: si el encargo no trae objetivo, lector o datos de apoyo, el agente pregunta en un solo mensaje en vez de rellenar.
6. Qué no hace nunca: inventar cifras, clientes, testimonios o funcionalidades; los huecos se marcan como [DATO PENDIENTE: qué falta].
7. Autocomprobación: antes de entregar, repasa la lista de verificación y corrige lo que falle.

Mantén el prompt por debajo de unas 1.500 palabras. Si el asistente solo admite un mensaje inicial, entrega una versión condensada con reglas y dos pares de ejemplos, y avisa de que rinde menos.

### Paso 6. Lista de verificación de tono

Entre 7 y 10 comprobaciones de sí o no, sacadas de las reglas, que sirvan al agente para revisarse y a una persona para revisar al agente. Ejemplo de formato: "¿La primera frase contiene un dato, un hecho o una afirmación concreta?" Nada que dependa de gusto personal.

### Paso 7. Prueba antes de entregar

Diseña tres encargos de prueba que reflejen el uso real: uno fácil, uno en un canal distinto al dominante en el corpus y uno con datos incompletos, para ver si el agente pregunta o inventa. Si puedes ejecutarlos, hazlo, pasa la lista de verificación a cada salida y ajusta las reglas que fallen. Si no puedes, entrega los encargos con lo que debería pasar en cada uno para que el usuario lo compruebe.

## Qué entregas

En este orden:

1. **Diagnóstico del corpus**, en cinco líneas como máximo: cuántos textos de referencia, cuántos descartados y por qué, contradicciones con la guía de estilo y nivel de confianza (alto, medio o hipótesis).
2. **Tabla de rasgos medidos**: rasgo, valor observado, cita de ejemplo.
3. **Prompt de sistema completo**, en un bloque de código, listo para pegar. Si aplica, también la versión condensada.
4. **Pares de ejemplos**: tabla con tipo de pieza, texto malo, texto bueno, reglas que incumple el malo, y si es real o construido.
5. **Lista de verificación de tono**: 7 a 10 preguntas de sí o no.
6. **Encargos de prueba**: los tres, con resultado esperado y, si se ejecutaron, qué falló y qué se ajustó.
7. **Decisiones pendientes**: lo que los textos no resuelven (tú o usted en un canal concreto, mayúsculas del producto, uso de anglicismos), con la pregunta exacta para la empresa.
8. **Mantenimiento**: cuándo revisar el agente (tras las primeras 10 piezas y cuando cambie el posicionamiento) y cómo añadir un par nuevo cuando una salida no guste.

## Reglas

- No inventes rasgos de voz que no estén en los textos. Toda regla lleva su cita; si no la tiene, va a "Decisiones pendientes".
- No metas en el prompt datos, cifras ni nombres de clientes de los textos de ejemplo.
- Marca como "ejemplo construido" todo fragmento que no sea del usuario.
- No describas menús, límites ni funciones de un asistente concreto como hechos. Si la forma de cargar instrucciones depende de la herramienta, di al usuario que lo compruebe en su documentación.
- No prometas que el agente sonará idéntico a un redactor humano ni que mejore resultados. Lo que entregas es una base que se afina con uso.
- Si los textos que gustan no tienen una voz distinguible tras la prueba del logo tapado, dilo y entrega el agente como propuesta a validar, separando lo deducido de lo propuesto.
