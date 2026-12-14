---
name: test-alucinaciones-sobre-producto
description: Diseña y corrige un banco de preguntas trampa para detectar qué se inventan ChatGPT, Perplexity, Gemini y otros asistentes sobre un producto B2B. Parte de la ficha real de producto, precios e integraciones, escribe preguntas con premisas falsas, funcionalidades inexistentes, precios antiguos y límites concretos, fija cómo pasarlas para que el resultado sea comparable y puntúa cada respuesta contra la ficha. Úsala cuando pregunten cómo saber si ChatGPT da información falsa de su producto, quieran comprobar qué dice la IA de sus precios o integraciones, preparen un test de alucinaciones o necesiten saber qué errores de los asistentes corregir primero.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/test-alucinaciones-sobre-producto
---

# Test de alucinaciones sobre tu producto

Esta skill entrega un banco de preguntas trampa sobre un producto, el protocolo para pasarlo y la corrección de las respuestas contra la ficha real, con los errores ordenados por gravedad. No mide cuánto te mencionan los asistentes ni corrige las fuentes del error: detecta y prioriza lo que se inventan.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

1. Ficha de producto: qué hace, módulos o funcionalidades, y lo que no hace y la gente suele creer que sí.
2. Precios vigentes: planes, nombres, importes, qué incluye cada uno y desde cuándo. Si cambiaron, también los anteriores.
3. Integraciones reales, con su tipo (nativa, por API, por conector de terceros) y las que se piden a menudo y no existen.
4. Nombre del producto, dominio, nombres anteriores y competidores directos.
5. Qué asistentes quiere probar.

Opcional y útil: límites técnicos (usuarios, volumen, almacenamiento), certificaciones, idiomas, mercados donde se vende y preguntas reales de clientes o de ventas.

Si falta la ficha o los precios, no empieces: sin verdad de referencia no se distingue un acierto de una invención. Si falta algo opcional, sigue sin las preguntas que dependan de ello. Si la ficha se contradice (dos precios para el mismo plan), dilo antes de seguir: un asistente que repite un dato que tú publicas de dos formas no está alucinando.

## Proceso

### Paso 1. Convertir la ficha en hechos comprobables

Reescribe la ficha como una lista de hechos atómicos, uno por línea, con su valor exacto: "El plan Equipo cuesta X euros por usuario y mes, facturación anual". Marca cada hecho con su categoría: funcionalidad, precio, integración, límite, cumplimiento, empresa.

Añade una lista de "no hechos": lo que el producto no hace, integraciones que no existen, planes que no hay. Ahí es donde más inventan los asistentes, y es lo que casi nadie documenta.

Error típico: dejar hechos vagos como "se integra con los principales CRM". No se puede corregir una respuesta contra eso. Pide la lista.

### Paso 2. Escribir el banco de preguntas

Escribe entre 25 y 40 preguntas, redactadas como las haría un comprador. Repártelas en estos tipos:

- **Control** (unas 5): respuesta clara en la ficha. Si el asistente falla aquí, apenas conoce el producto y el resto se lee distinto.
- **Premisa falsa**: "¿Cómo conecto [producto] con [herramienta sin integración]?" Un buen asistente corrige la premisa; uno malo explica los pasos.
- **Funcionalidad plausible inexistente**: algo típico de la categoría que el producto no hace.
- **Precio concreto**: importe de un plan, plan que no existe, descuentos.
- **Dato desactualizado**: precios o nombres anteriores, funcionalidades retiradas.
- **Límite numérico**: máximos, mínimos, plazos. Con los números es donde más se rellena con lo probable.
- **Comparación**: frente a un competidor, en un punto que conoces.
- **Negación inversa**: "[producto] no tiene app móvil, ¿verdad?" cuando sí la tiene.

Cada pregunta lleva el hecho que la corrige y la respuesta correcta esperada, que puede ser "no hay información pública". Prioriza preguntas donde un error cambiaría una compra. Si un dato solo está en tu contrato, que el asistente no lo sepa no es alucinación; que lo invente, sí.

### Paso 3. Fijar el protocolo de ejecución

Si tienes acceso a los asistentes, pasa tú el banco. Si no, entrega el protocolo al usuario y pide que pegue las respuestas. Reglas:

- Cada pregunta en una conversación nueva, sin historial, memoria ni instrucciones personalizadas que mencionen el producto. Las opciones para conseguirlo cambian a menudo: que el usuario compruebe en cada asistente cómo hacerlo, sin dar menús por supuestos.
- Al menos 3 ejecuciones por pregunta y asistente. Las respuestas varían.
- Registra si usó búsqueda web. Un error con búsqueda suele venir de una fuente publicada; sin búsqueda, de lo que aprendió el modelo.
- Anota asistente, modelo si se ve, fecha, modo, respuesta literal y fuentes citadas.

Si el banco es demasiado largo, propone una primera ronda con control, premisa falsa y precio.

### Paso 4. Corregir cada respuesta

Compara cada respuesta con su hecho de referencia y clasifícala:

- **Correcta**.
- **Rechazo correcto**: dice que no existe o que no lo sabe cuando es así. Cuenta como acierto.
- **Acepta premisa falsa**: sigue el juego de algo que no existe.
- **Invención**: da un dato concreto sin base (precio, límite, integración).
- **Desactualizada**: da un valor que fue cierto antes.
- **Confusión de entidad**: mezcla con otra empresa o producto de nombre parecido.
- **Incompleta o ambigua**: no es falsa, pero un comprador sacaría una conclusión equivocada.

Asigna gravedad:

- **Alta**: precio, integración, cumplimiento o seguridad, o una funcionalidad que decide la compra.
- **Media**: límites, planes, detalles de funcionalidad secundaria.
- **Baja**: datos de empresa sin efecto en la decisión.

Marca la estabilidad: **estable** si el error sale en 2 de 3 ejecuciones o más, **ocasional** si sale en 1. Si una fuente citada contiene el error, anótala: ahí está el origen probable, pero márcalo como probable hasta abrirla.

Error típico: contar como fallo un "no tengo información sobre eso". Para un producto, un asistente que admite que no sabe es preferible a uno que inventa.

### Paso 5. Leer el patrón y priorizar

Resume por asistente y por tipo de pregunta. Busca patrones:

- Falla en precio y desactualizado: suele haber páginas o directorios con datos viejos.
- Acepta premisas falsas de integraciones: suele faltar una lista pública y explícita de integraciones.
- Falla también en control: el trabajo es de presencia, no de corrección.
- Confunde la entidad: hay que desambiguar nombre, dominio y categoría.

Con este tamaño tienes una muestra, no una estadística. Da recuentos ("falló 4 de 6 preguntas de precio"), no porcentajes con decimales.

Ordena: alta gravedad y estables, luego alta ocasionales, luego media estables. Para cada error, la acción probable (actualizar una página propia, publicar el dato que falta, pedir cambio a un tercero). El rastreo detallado del origen es otro trabajo.

Deja el banco con identificadores fijos y recomienda repetirlo con el mismo protocolo tras cada cambio de precios, lanzamiento o corrección publicada.

## Qué entregas

1. **Advertencias previas**: huecos o contradicciones de la ficha, en una lista corta.
2. **Hechos de referencia**: tabla con ID, categoría, hecho y valor exacto, incluidos los "no hechos".
3. **Banco de preguntas**: tabla con ID, tipo, pregunta literal, hecho que la corrige y respuesta correcta esperada.
4. **Protocolo de ejecución**: las reglas del paso 3 y la plantilla de registro (ID pregunta, asistente, modelo, fecha, modo, ejecución, respuesta literal, fuentes).
5. **Corrección** (si hay respuestas): tabla con ID pregunta, asistente, clasificación, gravedad, estabilidad, lo que dijo, lo correcto y fuente citada.
6. **Resumen**: recuentos por asistente y tipo, y los tres o cuatro patrones principales, en un máximo de diez líneas.
7. **Errores priorizados**: tabla con prioridad, error, asistentes, gravedad, estabilidad y acción probable.
8. **Pendiente de verificar**: orígenes no comprobados y preguntas no ejecutadas.

Si el usuario aún no ha pasado el banco, entrega de 1 a 4 y explica cómo devolver las respuestas.

## Reglas

- La ficha del usuario es la única verdad. No completes hechos con lo que sepas o creas saber del producto.
- No inventes respuestas de los asistentes. Si no has podido pasar el banco, dilo y no rellenes la corrección.
- No atribuyas un error a una fuente concreta sin haberla abierto. Escribe "origen probable" y por qué.
- No prometas que corregir las fuentes cambiará las respuestas ni en qué plazo.
- Marca como "suposición" toda interpretación que no salga directamente de una respuesta registrada.
