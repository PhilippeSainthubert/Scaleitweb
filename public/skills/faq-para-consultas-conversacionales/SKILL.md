---
name: faq-para-consultas-conversacionales
description: Revisa las preguntas frecuentes que una empresa ya tiene publicadas en toda su web (páginas de producto, centro de ayuda, FAQ general) contra las preguntas reales de ventas, soporte y chats, y devuelve una matriz de cobertura: qué dudas están bien respondidas, cuáles a medias, cuáles contradicen los datos actuales y cuáles faltan, más qué entradas sobran. Reescribe las que fallan con el fraseo largo y en primera persona que usa la gente al preguntar a ChatGPT, Perplexity o Gemini, y con respuestas que se entienden solas. Úsala cuando pidan revisar o auditar las FAQ de la web, una FAQ optimizada para IA a partir de la que ya existe, comprobar si las preguntas frecuentes responden lo que de verdad pregunta la gente o limpiar FAQ repetidas entre páginas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/faq-para-consultas-conversacionales
---

# Revisión de FAQ con preguntas conversacionales

Esta skill entrega una matriz que cruza todas las preguntas frecuentes publicadas en la web con las dudas reales de los clientes, la decisión sobre cada entrada (mantener, reescribir, fusionar o eliminar) y el texto nuevo de las que fallan. No crea desde cero el bloque de FAQ de una página, no genera el marcado schema y no publica nada.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Las FAQ publicadas**: todas las entradas de pregunta y respuesta de la web, con la URL donde está cada una. Vale el texto copiado de cada página o un export del CMS.
2. **Preguntas en bruto**: tickets de soporte, transcripciones o notas de llamadas comerciales, conversaciones del chat de la web, emails de prospectos. Cuanto más literales, mejor. Pide que quiten nombres, emails y datos de clientes antes de pegarlas.
3. **Qué vende la empresa, a quién y en qué país**, en dos frases, con el nombre exacto de la marca y de los productos.
4. **Los datos vigentes con los que se responde**: precios o rangos si son públicos, plazos, requisitos, integraciones, qué incluye y qué no, condiciones de contrato y soporte.

Opcional y útil: la fecha de última edición de cada entrada y un recuento aproximado de cuántas veces sale cada duda.

Si no hay FAQ publicadas, dilo y para: esta skill revisa lo que existe, y crear un bloque desde cero es otra tarea. Si no hay preguntas reales, para también: sin ellas no hay contra qué medir la cobertura. Si faltan los datos del punto 4, trabaja igual pero marca cada hueco como `[DATO PENDIENTE: qué falta]` en lugar de rellenarlo.

## Proceso

### Paso 1. Inventario de lo publicado

Lista cada entrada publicada con un ID, su URL, la pregunta tal como está y un resumen de la respuesta en una línea. Marca ya aquí las entradas que repiten la misma pregunta en varias URLs, aunque estén formuladas distinto.

### Paso 2. Extrae las preguntas reales con su contexto

Recorre el material y saca cada duda tal como la formuló el cliente, con la situación que la rodea: tamaño de empresa, herramienta que usa, sector, urgencia, rol de quien pregunta.

Cuenta también las preguntas implícitas. "No encuentro cómo exportar las facturas" es una pregunta aunque no lleve interrogación. Descarta lo que es una incidencia puntual de un cliente (un fallo concreto ya resuelto, una factura mal emitida) y no una duda que pueda tener otro.

Error típico: limpiar demasiado. Si conviertes "somos una asesoría de ocho personas y usamos A3, ¿esto nos sirve o es para empresas grandes?" en "¿Para quién es el producto?", ya no puedes saber si la FAQ publicada responde.

### Paso 3. Desmonta y agrupa sin aplanar

Para cada duda, separa la situación (quién pregunta y en qué contexto), la restricción (lo que condiciona la respuesta: presupuesto, herramienta, plazo, normativa, tamaño), la duda de fondo y la decisión que desbloquea (comprar, descartar, pedir demo, migrar, no abrir otro ticket).

Junta las dudas con la misma duda de fondo. La regla: **si el contexto cambia la respuesta, es otra pregunta; si solo cambia el fraseo, es una variante**. "¿Funciona con HubSpot?" y "¿Funciona con Salesforce?" son dos preguntas si la respuesta es distinta para cada uno, y una sola si ambas integraciones funcionan igual.

Prioriza los grupos así: primero las dudas que aparecen en ventas y en soporte a la vez; después las que bloquean una compra (precio, permanencia, migración, implantación, seguridad); después las que generan tickets repetidos; el resto al final. Si no tienes recuento, usa la frecuencia que observas en el material y dilo.

### Paso 4. Cruza: matriz de cobertura

Para cada grupo de preguntas reales, busca la entrada publicada que lo responde y asigna un estado:

- **Cubierta**: hay una entrada que responde la duda de fondo y la situación que la acompaña.
- **Parcial**: responde la duda de fondo pero no la restricción que cambia la respuesta. Por ejemplo, "¿Se integra con otros programas?" respondido con una lista, cuando lo que preguntan es qué pasa con el suyo.
- **Contradicha**: la entrada da un dato distinto de los datos vigentes del punto 4.
- **No cubierta**: no hay ninguna entrada que la responda.

Luego mira al revés: cada entrada publicada que no corresponde a ninguna pregunta real es **huérfana**. Puede ser necesaria por motivos legales o de confianza, así que solo propón eliminarla o fusionarla si nadie da un motivo para mantenerla.

### Paso 5. Diagnostica cada entrada publicada

Pasa cada entrada que tenga una pregunta real detrás por estos cinco criterios, cada uno con sí o no:

1. **Situación en la pregunta**: la pregunta incluye el contexto de quien pregunta, como lo diría a un asistente, y no es una keyword.
2. **La primera frase responde**: sí, no, o "depende de" seguido del criterio exacto. "Depende" sin criterio no vale.
3. **Sujeto explícito**: el nombre de la marca o del producto, nunca "nosotros", "esto" o "la herramienta".
4. **Límites a la vista**: dice en qué casos sí, en cuáles no y qué hace falta. Una respuesta que solo dice lo bueno no es fiable, y por eso no es citable.
5. **Lectura aislada**: tapando todo lo demás de la página, se sabe de qué empresa habla y qué responde.

Decide la acción: con los cinco en sí, mantener; con algún no y la duda bien elegida, reescribir; si dos entradas responden lo mismo, fusionar en la que esté en la URL más adecuada; si es huérfana y nadie da motivo para conservarla, eliminar.

### Paso 6. Reescribe las que fallan y cubre los huecos

Para cada entrada a reescribir y cada grupo no cubierto:

- **Pregunta** en primera persona, con la situación y la restricción dentro: "Tengo una empresa de 20 personas que factura con Holded, ¿puedo conectar [producto] sin cambiar de programa de facturación?". Entre 12 y 35 palabras como orientación, con el vocabulario del cliente y una sola duda por pregunta.
- **Respuesta** que cumpla los criterios 2 a 5, entre 50 y 150 palabras, con datos concretos solo si vienen del usuario. Si un dato puede cambiar, añade "a fecha de [mes y año]". Cierra con el siguiente paso si existe. Si necesita más de 150 palabras, es una sección de página o un artículo: dilo.

Debajo de cada pregunta nueva, apunta dos o tres variantes reales del material. No se publican: sirven para comprobar que la respuesta cubre todas las formulaciones.

### Paso 7. Coherencia y ubicación

Compara todas las respuestas finales entre sí. Dos respuestas con plazos o precios distintos para lo mismo son el fallo más grave: un asistente puede citar cualquiera de las dos. Señala la contradicción y no la resuelvas tú.

Cada pregunta queda en un solo sitio: dudas de compra en la página de producto o servicio, dudas de uso en el centro de ayuda, dudas de empresa y contrato en la FAQ general. Si debe aparecer en dos, una lleva la respuesta completa y la otra un resumen que enlaza. Recuerda al usuario que el texto debe estar en el HTML de la página y no solo dentro de un widget que se carga después; que lo compruebe en su CMS.

## Qué entregas

1. **Resumen** en cuatro líneas: entradas publicadas revisadas, grupos de preguntas reales, cuántos en cada estado (cubierta, parcial, contradicha, no cubierta) y cuántas huérfanas.
2. **Matriz de cobertura**, en tabla con columnas: grupo de preguntas reales, origen (ventas, soporte, chat), frecuencia observada, entrada publicada que lo cubre (ID y URL), estado, acción.
3. **Diagnóstico de lo publicado**, en tabla con columnas: ID, URL, pregunta actual, los cinco criterios (sí o no), acción (mantener, reescribir, fusionar, eliminar).
4. **Reescrituras**: para cada entrada, versión actual y versión nueva, con la URL donde va.
5. **Entradas nuevas** para los huecos, agrupadas por URL de destino y con sus variantes reales.
6. **Eliminar o fusionar**, con el motivo en una línea y la entrada que absorbe el contenido si se fusiona.
7. **Datos pendientes**: cada `[DATO PENDIENTE]` con la entrada afectada y quién debería aportarlo.
8. **Contradicciones detectadas**, con las dos versiones y dónde está cada una.

## Reglas

- No inventes preguntas que no estén en el material. Si propones alguna por deducción, márcala como `[SUPOSICIÓN]` y sepárala del resto.
- No inventes precios, plazos, integraciones, certificaciones ni límites del producto. Si una entrada publicada da un dato que no puedes contrastar con los datos vigentes, márcalo como pendiente de confirmar, no como erróneo.
- No copies datos personales ni nombres de clientes del material a las preguntas o respuestas.
- No elimines nada por tu cuenta: propón y deja la decisión al usuario.
- No prometas que las respuestas vayan a aparecer en ningún asistente de IA ni en buscadores.
- No escondas los límites del producto: una respuesta que dice cuándo no sirve es más útil y más creíble.
- No respondas con "contacta con nosotros" cuando la respuesta existe. Ese cierre solo vale como siguiente paso tras haber respondido.
