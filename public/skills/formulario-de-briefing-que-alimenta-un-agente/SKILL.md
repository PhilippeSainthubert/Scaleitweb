---
name: formulario-de-briefing-que-alimenta-un-agente
description: Diseña el formulario de briefing mínimo que recoge todo lo que un agente de IA necesita para hacer su tarea sin volver a preguntar. Parte del prompt o de la tarea del agente, convierte cada dato necesario en un campo o lo descarta, fija tipo, validación y texto de ayuda de cada pregunta, y entrega el mapeo de cada campo a su variable dentro del prompt, con qué hacer si llega vacía. Sirve para Typeform, Google Forms, Tally o un formulario conectado a n8n. Úsala cuando pidan una plantilla de briefing para automatizar con IA, un formulario que alimente a un agente, qué preguntar antes de que la IA trabaje, cómo evitar que el agente repregunte o cómo conectar un formulario a un prompt.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/formulario-de-briefing-que-alimenta-un-agente
---

# Formulario de briefing que alimenta a un agente

Esta skill entrega el diseño de un formulario corto, campo a campo, y el mapeo exacto de cada respuesta al prompt del agente que la va a usar. No monta el formulario en la herramienta ni escribe el prompt del agente desde cero: si el prompt no existe, trabaja con la descripción de la tarea y deja marcadas las variables.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Qué hace el agente y qué entrega al final, en dos o tres frases.
2. El prompt del agente, si existe, o la descripción de los pasos que sigue.
3. Quién rellena el formulario: un cliente, un compañero de otro equipo, un lead desde la web. Y si lo hace con prisa o con calma.
4. Entre tres y cinco encargos reales del pasado, con lo que se pidió y lo que hubo que preguntar después. Es el material más valioso.

Opcional: la herramienta de formularios que se va a usar, si hay algo en medio (n8n, Make, una hoja de cálculo) y qué datos se pueden obtener sin preguntar (CRM, web de la empresa, enriquecimiento).

Si no hay encargos reales, trabaja con la descripción de la tarea y avisa al principio de que la lista de campos es una hipótesis que hay que probar con los primeros cinco envíos. Si no hay ni descripción clara de la tarea, para: un formulario no arregla una tarea mal definida.

## Proceso

### Paso 1. Inventario de lo que el agente necesita

Recorre el prompt o la tarea paso a paso y apunta cada dato que el agente usa para decidir o para escribir. Para cada uno pregúntate: si este dato cambia, ¿cambia la salida? Si la respuesta es no, fuera.

Clasifica cada dato en una de cuatro cajas:

- **Constante**: es igual en todos los encargos (tono de marca, formato de salida, reglas). Va fijo en el prompt, nunca en el formulario.
- **Obtenible**: se puede sacar sin preguntar, de la web, del CRM, del email de quien envía. Va en el flujo, no en el formulario.
- **Inferible**: el agente lo puede deducir de otro campo con fiabilidad razonable. Pregúntalo solo si equivocarse sale caro.
- **Hay que preguntarlo**: solo lo sabe quien rellena. Esto es el formulario.

El error típico es meter en el formulario las constantes y lo obtenible. Cada campo de más baja la calidad de los demás, porque la gente rellena rápido lo que le parece burocracia.

### Paso 2. Prueba contra los encargos reales

Coge los encargos del pasado y repasa cada repregunta que hubo que hacer. Cada repregunta es un campo que falta o un campo mal formulado. Anota cuál de las dos.

Busca también lo contrario: datos que se pedían y luego nadie usó. Son candidatos a desaparecer.

Al terminar, cada encargo real tendría que poder resolverse solo con los campos de la lista. Si alguno no se resuelve, falta un campo o la tarea tiene variantes que piden formularios distintos. Cuando las variantes cambian más de la mitad de los campos, propone dos formularios o una pregunta inicial que abra ramas.

### Paso 3. Recorte al mínimo

Ordena los campos por cuánto cambian la salida y por cuánto cuesta equivocarse si faltan. Como criterio de la casa, más de diez campos obligatorios es señal de que algo sobra o de que el formulario mezcla dos tareas: revísalo antes de seguir.

Para cada campo dudoso, elige una de estas salidas: quitarlo, hacerlo opcional, moverlo a una rama condicional que solo aparece cuando aplica, o sustituirlo por un valor por defecto que el agente usa y declara en su respuesta.

### Paso 4. Tipo, validación y ayuda de cada campo

Decide el tipo según cómo lo usa el agente:

- Si el agente toma un camino u otro según la respuesta, el campo es cerrado (opción única o múltiple). Texto libre en un campo que decide una rama produce respuestas que el agente interpreta mal.
- Incluye siempre una opción "No lo sé" o "Otro" cuando sea realista que no se sepa. Si no existe, la gente marca cualquier cosa y el agente trabaja con un dato falso.
- Texto libre solo donde hace falta matiz: contexto, objetivo, qué salió mal la otra vez. Pon un ejemplo en el texto de ayuda y una longitud mínima si la herramienta lo permite; una respuesta de tres palabras en un campo de contexto es una repregunta segura.
- Formatos estrictos para lo que se puede comprobar: URL, email, fecha, número. Comprueba en tu herramienta qué validaciones admite; si no admite alguna, que la haga el paso intermedio antes de llamar al agente.
- Ficheros adjuntos solo si el flujo puede leerlos. Si no, pide un enlace o el texto pegado.

Escribe cada pregunta en el idioma de quien rellena, no en el del prompt. "¿Qué tiene que pasar para que esto haya salido bien?" funciona mejor que "Objetivo".

### Paso 5. Mapeo de cada campo al prompt

Para cada campo define:

- **Variable**: nombre corto, sin espacios ni tildes, igual en el formulario, en el flujo y en el prompt.
- **Dónde entra en el prompt**: en un bloque de datos del encargo, separado de las instrucciones y con cada dato etiquetado. El texto libre del usuario va siempre delimitado como dato, nunca pegado entre instrucciones: así el agente no lo confunde con órdenes.
- **Transformación**: si hay que limpiarlo antes (quitar espacios, pasar la opción elegida a un valor interno, extraer el dominio de una URL).
- **Si llega vacío**: valor por defecto, instrucción al agente para trabajar sin él y decirlo, o parar el flujo y devolver el formulario. Lo último solo para los campos sin los que la salida es inútil.

Añade al prompt una instrucción explícita: si un dato es contradictorio o claramente insuficiente, el agente no inventa, trabaja con lo que hay y lo señala en una sección de dudas al final. La repregunta se sustituye por una nota, no por una suposición callada.

### Paso 6. Plan de prueba

Define al menos cuatro envíos de prueba: dos encargos reales bien rellenados, uno con el mínimo obligatorio y uno mal rellenado a propósito (texto absurdo en un campo libre, opción "No lo sé" en todo lo posible). El formulario está listo cuando los tres primeros producen una salida usable sin preguntar nada y el cuarto produce un aviso claro, no una salida inventada.

## Qué entregas

1. **Resumen**, en tres líneas: tarea del agente, quién rellena y número de campos obligatorios y opcionales.
2. **Tabla de campos**, en el orden en que aparecen: n.º, pregunta tal como la ve el usuario, tipo, obligatorio sí o no, opciones o validación, texto de ayuda, condición de aparición si la tiene.
3. **Tabla de mapeo**: variable, campo de origen, transformación, lugar en el prompt, qué hacer si llega vacío.
4. **Bloque de datos para el prompt**, listo para pegar, con cada variable entre llaves y su etiqueta.
5. **Lo que no se pregunta**: constantes, datos obtenibles e inferibles, con de dónde sale cada uno.
6. **Campos descartados**, con el motivo en una línea.
7. **Envíos de prueba** y qué se espera de cada uno.
8. **Pendiente de verificar**: validaciones o funciones que dependen de la herramienta concreta y supuestos que hay que confirmar con los primeros envíos.

## Reglas

- No inventes funciones de Typeform, Google Forms, Tally, n8n ni de ninguna herramienta. Si una validación o lógica condicional depende de la herramienta, descríbela por lo que tiene que hacer y márcala como "comprobar en la herramienta".
- No añadas campos "por si acaso". Cada campo justifica qué cambia en la salida.
- No conviertas en campo lo que se puede obtener o deducir sin molestar a quien rellena.
- No metas datos personales que el agente no necesita. Si un campo pide datos sensibles, señálalo y pregunta si es imprescindible.
- Marca como "(supuesto)" todo campo que salga de tu criterio y no de un encargo real o del prompt.
- No prometas que el agente no vaya a fallar nunca: el formulario reduce las repreguntas, no sustituye a la revisión de la salida.
