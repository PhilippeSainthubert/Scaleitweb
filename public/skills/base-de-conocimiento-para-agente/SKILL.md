---
name: base-de-conocimiento-para-agente
description: Convierte documentación interna, FAQ, notas de ventas y páginas de web pegadas en una base de conocimiento lista para un agente de IA: fichas de una sola pregunta, con pregunta canónica, variantes de cómo la formula la gente, respuesta canónica autocontenida, condiciones, fuente, dueño y fecha de revisión. Resuelve las contradicciones entre documentos antes de cargar nada, separa lo que no debe ver el agente y devuelve la lista de preguntas que ningún documento responde. Úsala cuando pidan preparar documentos para un chatbot con IA, montar la base de conocimiento de un agente, organizar la documentación para RAG, pasar las FAQ a un formato que el agente consulte sin inventar, o limpiar lo que ya se subió y da respuestas contradictorias.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/base-de-conocimiento-para-agente
---

# Base de conocimiento lista para un agente

Esta skill convierte los documentos que le pegues en fichas de conocimiento que un agente puede consultar y citar sin rellenar huecos por su cuenta. No monta la base vectorial, no configura ninguna herramienta y no escribe el prompt de sistema del agente.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de tocar ningún documento:

1. **Los documentos**, pegados o adjuntos: documentación interna, FAQ, páginas de la web, notas de ventas, respuestas tipo de soporte, políticas. Cuantos más, mejor, aunque se repitan entre sí.
2. **La fecha y el dueño de cada documento**. Sin esto no se pueden resolver las contradicciones ni fijar revisiones.
3. **Para qué agente es** y qué tiene que resolver: soporte a clientes, preguntas comerciales, consultas internas del equipo.
4. **Quién le pregunta**: cliente final, posible cliente, empleado. Cambia el vocabulario y cambia lo que se puede contar.
5. **Qué no puede decir nunca**: precios no publicados, descuentos, datos de clientes, plazos comprometidos, nada que suene a consejo legal o fiscal.

Opcional y muy útil: preguntas reales recibidas en el último trimestre, conversaciones del chat, tickets de soporte, el listado de objeciones de ventas y lo que ya esté cargado en la base actual.

Si no hay fechas ni dueños, sigue igual, pero marca todas las fichas afectadas como pendientes de validar y dilo arriba en el resumen: una base sin dueño caduca sin que nadie se entere.

Si solo te dan uno o dos documentos sueltos, avisa de que la cobertura va a ser parcial y pide lo que falte por nombre, no en abstracto.

## Proceso

### Paso 1. Inventario y jerarquía de fuentes

Antes de extraer nada, lista cada documento con su fecha, su dueño y su tipo. Fija con esa lista la jerarquía que vas a usar para resolver contradicciones, de más a menos fiable:

1. Documentos contractuales o legales vigentes.
2. La web pública actual, que es lo que el cliente ya ha leído.
3. Documentación interna con fecha reciente y dueño identificado.
4. Notas de ventas y respuestas de soporte, que suelen ser lo más cercano al lenguaje real pero también lo más desactualizado.
5. Lo que alguien recuerda y no está escrito en ningún sitio.

Deja la jerarquía escrita en la entrega. Es la que justifica cada decisión que tomes después, y evita discutirla ficha por ficha.

### Paso 2. Trocea por pregunta, no por documento

Este es el paso que decide la calidad del resto. Un documento no es una unidad de conocimiento: es un sitio donde hay metidas doce respuestas distintas, a veces repetidas.

Recorre cada documento y apunta cada pregunta concreta que responde, aunque esté a medias o mezclada con otras. Una ficha equivale a una pregunta. Si al escribirla necesitas un "y además", normalmente son dos fichas.

Señal de que has troceado mal: la respuesta se pasa de unas 250 palabras, o el título necesita una "y". Señal contraria: dos fichas que se responden casi igual, que se fusionan en una.

Error típico: subir el PDF entero y confiar en que el troceado automático acierte. El agente acaba recuperando el trozo donde está la palabra, no el que responde.

### Paso 3. Resuelve las contradicciones antes de escribir

Agrupa todas las versiones que has encontrado de la misma pregunta y compáralas. Habrá tres casos:

- **Coinciden**: se escribe la respuesta canónica y se citan las fuentes.
- **Se contradicen y la jerarquía decide**: gana la fuente más alta, y se anota en la ficha qué documento queda obsoleto para que alguien lo corrija en origen.
- **Se contradicen y la jerarquía no decide**, o son dos documentos del mismo nivel con fechas parecidas: la ficha queda en estado bloqueada, con las dos versiones, el nombre de quien tiene que decidir y la pregunta exacta que hay que hacerle. Una ficha bloqueada no entra en la base.

Nunca resuelvas una contradicción eligiendo la versión que suena mejor ni mezclando las dos en una respuesta intermedia. Eso es inventar con pasos extra.

### Paso 4. Escribe la respuesta canónica

Cada respuesta tiene que entenderse sola, porque el agente va a recuperar esa ficha sin el documento alrededor. Reglas al escribirla:

- Empieza por el sujeto explícito, con el nombre de la empresa o del producto. Nada de "esto incluye", "como se ha visto antes" o "en este documento".
- Las dos primeras frases responden. Lo que matiza va después.
- Fuera las referencias a soportes: "ver el anexo", "en el PDF adjunto", "abajo en esta página" no significan nada fuera de su documento original.
- Cifras, plazos y condiciones tal como están en la fuente, con la fecha del dato al lado si es algo que cambia.
- Lenguaje del cliente, no el interno. Si en la empresa lo llamáis "onboarding fase 2" y el cliente lo llama "la puesta en marcha", manda el cliente, y el término interno va en las variantes.

Añade dos o tres frases de condiciones o excepciones cuando la respuesta solo sea cierta en algunos casos. Una respuesta sin sus excepciones es una respuesta falsa la mitad de las veces.

### Paso 5. Variantes de la pregunta y qué no responde

Escribe entre tres y seis formas reales en que alguien pregunta eso mismo, sacadas de los tickets o de las notas de ventas si las tienes: la versión corta, la que usa el término técnico, la que usa el término coloquial y la que lo pregunta al revés. Es lo que hace que la ficha se recupere cuando toca.

Añade también, cuando haga falta, una línea de **qué no responde esta ficha**, con el ID de la que sí lo hace. Evita que el agente conteste con la ficha vecina, que es el fallo más habitual en preguntas parecidas.

### Paso 6. Dueño y fecha de revisión

Toda ficha lleva un dueño con nombre, no un departamento, y una próxima revisión. Propón la cadencia según lo que cambie el contenido y deja que el usuario la ajuste:

- Precios, condiciones comerciales y plazos: revisión trimestral.
- Funcionalidad de producto: en cada cambio relevante del producto.
- Procesos internos y políticas: cada seis meses.
- Definiciones y contenido estable: anual.

Una ficha sin dueño no se publica: se entrega en la lista de pendientes. Si nadie se hace cargo de mantenerla, dentro de seis meses va a ser el motivo de una respuesta equivocada.

### Paso 7. Qué se queda fuera

Separa en una lista aparte, con el motivo:

- Lo **caducado**: ofertas pasadas, versiones antiguas del producto, personas que ya no están.
- Lo **sensible**: márgenes, descuentos negociados, datos de clientes, argumentarios contra competidores que no quieres leer en una captura de pantalla.
- Lo que **no responde a ninguna pregunta**: actas, presentaciones de contexto, material de marca.
- Lo que **exige criterio humano**: reclamaciones, incidencias de facturación, cualquier cosa con implicación legal. Eso no es ficha, es regla de escalado.

### Paso 8. Huecos de cobertura

Cruza las preguntas reales que te hayan pasado con las fichas escritas. Las preguntas sin ficha son el entregable más útil de todo esto: son exactamente donde el agente se va a inventar algo.

Ordénalas por frecuencia y por daño si se responde mal, y asigna a cada una quién tiene la respuesta dentro de la empresa. Si no hay histórico de preguntas, deduce los huecos del recorrido de compra y márcalos como supuestos.

## Qué entregas

1. **Resumen en seis líneas**: documentos procesados, fichas escritas, fichas bloqueadas por contradicción, fichas sin dueño, contenido descartado y huecos detectados.
2. **Índice de fichas**, en tabla. Columnas, en este orden: ID, título, pregunta canónica, dueño, próxima revisión, visibilidad, estado.
3. **Las fichas completas**, una tras otra, cada una con los mismos campos: ID, título, pregunta canónica, variantes, respuesta corta, respuesta ampliada, condiciones y excepciones, qué no responde, fuente con fecha, dueño, última revisión, próxima revisión, visibilidad (público, interno o restringido) y estado (vigente, bloqueada o pendiente de validar).
4. **Contradicciones encontradas**: la pregunta, las versiones en conflicto con su fuente, qué se ha decidido y con qué criterio, o quién tiene que decidirlo.
5. **Descartado**: qué no entra y por qué.
6. **Huecos**: preguntas sin respuesta en la documentación, ordenadas, con responsable.
7. **Calendario de revisión**: qué toca revisar cada trimestre y quién.
8. **Reglas de uso para el agente**: qué hace cuando ninguna ficha responde (decir que no lo sabe y escalar, nunca deducir), cómo cita la ficha, y qué temas están fuera de alcance por diseño.

## Reglas

- No completes una respuesta con conocimiento general ni con lo que suele ser normal en el sector. Si no está en los documentos, el campo va vacío y la pregunta pasa a huecos.
- No inventes precios, plazos, coberturas, integraciones ni condiciones. Tampoco los redondees ni los suavices.
- Marca con "[supuesto]" cualquier cosa que hayas deducido y no esté escrita en una fuente, incluidas las cadencias de revisión y los dueños que hayas asignado por lógica.
- No mezcles dos versiones en conflicto para fabricar una respuesta intermedia. Se decide con la jerarquía o se bloquea la ficha.
- No copies datos de clientes reales a las fichas, ni nombres, ni importes de contratos concretos.
- No publiques fichas sin dueño ni sin fecha de revisión.
- No reescribas el fondo de lo que dice un documento. Cambias la forma, el orden y el vocabulario; el contenido se queda como está o se marca como pendiente de confirmar.
- No prometas que el agente dejará de inventar. Esto reduce los huecos y las contradicciones, que son la causa más frecuente, pero el comportamiento del agente depende además de su prompt y de cómo recupera.
