---
name: encuesta-en-pagina
description: Diseña una encuesta en la web para descubrir por qué los visitantes B2B no piden demo, no rellenan el formulario o se van de la página de precios. Elige las páginas donde ponerla, escribe de una a tres preguntas sin sesgo, fija el momento de aparición, la salida de la página y las reglas de frecuencia, y después codifica las respuestas exportadas en temas con su peso y una acción por tema. Úsala cuando pidan preguntas para una encuesta en la web, una encuesta de salida, una encuesta en página, saber qué frena la compra o la conversión, analizar las respuestas de Hotjar, Typeform u otra herramienta, o convertir respuestas abiertas en temas accionables.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/encuesta-en-pagina
---

# Encuestas en página y de salida

Esta skill entrega dos cosas: el diseño completo de una encuesta en la web (dónde, qué preguntar, cuándo y a quién) y, cuando hay respuestas, su codificación en temas con peso y acción. No configura la herramienta de encuestas ni rediseña la página: dice qué cambiar y con qué evidencia.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Qué vende la empresa, a quién y cuál es la conversión que importa en la web (demo, contacto, prueba, descarga).
2. La página o páginas candidatas, con URL o descripción de lo que contienen.
3. Visitas mensuales y conversiones de esas páginas en GA4, de los últimos 90 días si es posible.
4. La herramienta de encuestas que usan o pueden usar.
5. Si ya hay respuestas: el export completo (texto, fecha, URL, dispositivo si lo trae), no un resumen.

Opcional y útil: lo que ventas oye como objeción, grabaciones o mapas de calor ya revisados, y cambios recientes en la página.

Si no hay datos de GA4, diseña igual, pero marca como "pendiente de verificar" la elección de página y la estimación de cuánto tardará en llegar a un volumen útil. Si el usuario solo trae respuestas, salta al paso 5 y deja constancia de cómo se recogieron, porque condiciona lo que se puede concluir.

## Proceso

### Paso 1. Elegir dónde preguntar

Ordena las páginas candidatas por tráfico con intención y por cuánto se pierde en ellas. Las mejores suelen ser precios, demo o contacto, las páginas de solución que más reciben de anuncios y el propio formulario.

- Descarta páginas que no reunirían unas decenas de respuestas en un mes. Como orientación, por debajo de 40 o 50 respuestas por página los temas se apoyan en muy pocas personas.
- No uses el blog para descubrir frenos de compra: quien lee un artículo casi nunca está decidiendo.
- Una encuesta por página y objetivo, con preguntas adaptadas a cada una.

### Paso 2. Escribir las preguntas

Máximo tres preguntas, y la primera tiene que funcionar sola, porque muchos solo contestan esa.

Elige el tipo según lo que ya se sabe:

- Si no hay hipótesis, pregunta abierta. Ejemplos: "¿Qué te falta para pedir una demo hoy?", "¿Qué te ha hecho dudar en esta página?", "Si no vas a seguir, ¿qué te lo impide?".
- Si ventas ya tiene objeciones recurrentes, una pregunta cerrada con esas opciones, más "Otro (cuéntanos)" con campo abierto. Las opciones salen de objeciones reales, nunca de las que la empresa sabe responder bien.
- Segunda pregunta, opcional: quién es ("¿Cuál es tu papel en la decisión?") o en qué punto está ("¿Estás comparando opciones o solo mirando?"). Sirve para segmentar los frenos.
- Tercera, solo si compensa: pedir email para una conversación de 15 minutos, siempre opcional.

Corrige siempre: preguntas dirigidas ("¿Qué te ha gustado?"), dobles ("¿Es claro y convincente?"), hipotéticas ("¿Comprarías si...?", la gente responde lo que no hará), jerga interna y escalas de satisfacción sin pregunta abierta detrás, que dan un número sin decir qué arreglar.

### Paso 3. Momento de aparición

La regla es preguntar cuando la persona ya ha visto lo bastante para tener una opinión, y antes de que se vaya.

- Nunca al cargar la página: responde gente que aún no ha leído nada.
- En página: tras un tiempo mínimo o tras un scroll que suponga haber visto la oferta, por ejemplo la tabla de precios. Propón un valor según la longitud de la página y que el usuario lo ajuste con su tiempo medio.
- De salida: cuando el visitante va a abandonar. En escritorio suele detectarse por el cursor saliendo de la ventana; en móvil no hay cursor, así que el usuario debe comprobar qué alternativa ofrece su herramienta o quedarse con la versión en página.
- En formularios: tras empezar a rellenarlo y abandonarlo, si la herramienta lo permite. Es la señal de freno más clara.

### Paso 4. Reglas de exposición

Define y escribe cada regla:

- Excluir a quien ya convirtió, a clientes identificados si se puede y al tráfico interno.
- Mostrar una sola vez por persona en un periodo (propón uno, por ejemplo 30 días) y no volver a mostrarla a quien la cerró.
- Formato discreto: widget en esquina mejor que ventana que tapa la página.
- Duración: hasta el volumen objetivo o hasta que las últimas 20 o 30 respuestas no traigan ningún tema nuevo, lo que llegue antes.
- Anotar la fecha de publicación y cualquier cambio en la página mientras está activa, porque altera las respuestas.

La encuesta puede restar conversión: recomienda comparar la conversión de la página en GA4 antes y durante, o mostrarla solo a parte del tráfico si la herramienta lo permite.

### Paso 5. Limpiar las respuestas

Antes de codificar:

- Quita vacías, sin sentido, spam y pruebas internas, y cuenta cuántas quitas.
- Separa por página y por dispositivo si el export lo trae.
- El total válido es la base de todos los porcentajes. Una respuesta con varios frenos se codifica en varios temas.

### Paso 6. Codificar en temas

Lee primero unas 30 respuestas sin etiquetar y propón un libro de códigos inicial: nombre del tema, definición de una línea y un ejemplo literal. Familias habituales en B2B: precio, no entiende qué hace, duda de que sirva para su caso, falta de prueba, necesita aprobación de otros, momento, fricción del formulario, requisito técnico y "solo mirando".

Reglas de codificación:

- Codifica por lo que dice la respuesta, no por lo que supones. "Caro" es precio; "no veo el precio" es transparencia.
- Si un tema supera un tercio de las respuestas, divídelo: es demasiado amplio para dar una acción.
- Un tema con una o dos respuestas va a "Otros", salvo que sea grave (error técnico, problema legal).
- Al terminar, revisa el libro de códigos y recodifica lo que haya cambiado.

### Paso 7. Pesar y convertir en acción

Para cada tema calcula número de menciones y porcentaje sobre respuestas válidas, y sepáralo por segmento si hay pregunta de rol o etapa. Después asigna una acción concreta en la página: qué bloque añadir, qué texto cambiar, qué dato mostrar, qué paso quitar. Indica la cita literal que la justifica.

Prioriza por peso y por cercanía a la conversión: un freno del 15% en el formulario puede pesar más que uno del 25% entre quienes "solo miran". Lo que la web no puede resolver (presupuesto congelado, sin necesidad) se reporta, pero sin acción de página.

## Qué entregas

**Si es diseño:**

1. **Páginas elegidas**: tabla con página, visitas mensuales, conversión, motivo y estimación de respuestas al mes (marcada como suposición hasta medir la primera semana).
2. **Preguntas**: texto exacto de cada una, tipo, opciones si es cerrada y por qué está.
3. **Disparador y reglas**: momento de aparición, segmentación, exclusiones, frecuencia, formato y criterio de parada.
4. **Riesgos y comprobaciones**: lo que el usuario debe verificar en su herramienta.

**Si es análisis:**

1. **Base**: respuestas totales, descartadas y válidas, periodo y páginas.
2. **Libro de códigos**: tema, definición, ejemplo literal.
3. **Tabla de temas**: tema, menciones, % sobre válidas, segmento donde pesa más, dos citas literales, acción propuesta, prioridad (alta, media, baja).
4. **Tres cambios prioritarios** en la página, cada uno en dos líneas.
5. **Pendiente de verificar**: lo que no se puede concluir con estos datos.

Longitud orientativa: una o dos páginas.

## Reglas

- No inventes respuestas, citas ni porcentajes. Toda cita es literal y viene del export.
- No presentes los porcentajes como representativos de todos los visitantes: quien contesta una encuesta no es una muestra aleatoria. Dilo en el entregable.
- Con menos de 40 o 50 respuestas válidas por página, entrega los temas como indicios, no como conclusiones.
- No afirmes cómo funciona una herramienta concreta: di qué hay que configurar y que el usuario lo compruebe.
- No prometas subidas de conversión. Cada cambio es una hipótesis para probar.
- Marca con "(suposición)" todo lo que no salga de los datos aportados.
- Si se pide email, que sea opcional y diga para qué se usa.
