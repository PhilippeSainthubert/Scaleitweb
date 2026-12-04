---
name: diagnostico-ai-overviews
description: Diagnostica por qué los AI Overviews de Google citan a unos dominios y no al tuyo en un grupo de consultas. A partir de capturas o del texto pegado de cada caja, extrae los dominios citados, el tipo de fuente que gana, la forma que tiene la respuesta por intención de búsqueda y si las citas coinciden con el top orgánico. Luego compara tu página con la que Google sí cita, cruza el dato con Search Console si lo hay y devuelve el plan de cambios por URL. Úsala cuando pidan cómo aparecer en los AI Overviews de Google, analizar la caja de IA de la SERP, saber por qué su web no sale en los resúmenes de IA, estudiar qué fuentes cita Google en una categoría o decidir qué contenido tocar para entrar ahí.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/diagnostico-ai-overviews
---

# Diagnóstico de presencia en AI Overviews

Esta skill entrega el diagnóstico de qué se cita en la caja de IA de Google para un grupo de consultas y qué le falta a cada página propia para poder entrar ahí. No consulta Google por su cuenta, no reescribe las páginas y no promete entrar en la caja.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Dominio**, qué vende, a quién, país e idioma del comprador.
2. **Lista de consultas**, entre 10 y 30, con las que quieres aparecer. Si no la tienen, la propones tú a partir de lo que venden y esperas su visto bueno.
3. **Captura o texto pegado del AI Overview de cada consulta**, con la caja desplegada del todo para que se vean todos los enlaces citados. Indica en cada una: consulta exacta, fecha, dispositivo (móvil o escritorio) y ubicación desde la que se buscó.
4. **Tus URLs** que hoy responden a cada consulta, o la indicación de que no existe ninguna.

Opcional y muy útil: export de Search Console por consulta con dos periodos comparables (consulta, clics, impresiones, CTR y posición media), lista de competidores, y la captura de lo que aparece debajo de la caja (los tres primeros resultados orgánicos).

Si te pegan solo el texto de la respuesta sin los enlaces citados, dilo en la primera línea: sin fuentes se puede analizar el formato, pero no quién gana la categoría. Ofrece dos salidas: que vuelvan a capturar con la caja desplegada, o un análisis solo de formato, marcado como parcial.

Si una captura es una imagen y no puedes leerla con fiabilidad, dilo y pide el texto pegado. No adivines lo que pone una imagen borrosa.

## Proceso

### Paso 1. Clasifica las consultas antes de mirar ninguna caja

Para cada consulta anota tres cosas:

- **Si dispara la caja o no**, según lo que te hayan pasado. Una consulta sin caja no se descarta: se marca, porque es tráfico que todavía se juega entero en el orgánico.
- **Intención**: definición, cómo se hace, comparativa, precio, proveedor o navegacional. La forma de la respuesta cambia con la intención, y mezclarlas en un solo promedio esconde el patrón.
- **Relación con la venta, de 1 a 3**: cuánto acerca esa consulta a comprar lo que vende la empresa.

Criterio de corte: si una consulta tiene relación 1 con la venta y la caja responde la pregunta entera, la recomendación es no invertir ahí, aunque el usuario la haya traído en la lista. Dilo con esas palabras y pasa a la siguiente.

### Paso 2. Revisa el protocolo de captura antes de dar un número

La caja no es estable: aparece y desaparece para la misma consulta, y cambia con el dispositivo, el idioma y la ubicación. Comprueba que las capturas cumplan esto y, si no, pídelo:

- Misma ubicación e idioma en todas, y los del comprador real.
- Dispositivo anotado en cada una. No mezcles móvil y escritorio en la misma tabla sin señalarlo.
- Sesión limpia y todas las capturas del mismo día o de dos días seguidos.
- Caja desplegada antes de capturar, para que se vean todos los enlaces y no solo los primeros.
- Para las cinco consultas más importantes, una segunda captura en otro día. Si en una la caja no aparece, anótalo como "no apareció": es dato, no un hueco.

### Paso 3. Disecciona cada caja, una por una

Una ficha por consulta, leyendo la respuesta entera. Nunca resumas varias de golpe.

- **Forma de la respuesta**: párrafo corrido, lista de puntos, lista numerada de pasos, tabla, o definición seguida de lista.
- **Cómo abre**: si la primera frase es una respuesta directa o un rodeo.
- **Enlaces citados**: todos, con su dominio.
- **Tipo de cada fuente**: medio o blog de sector, competidor directo, foro o comunidad, documentación oficial o fabricante, comparador o directorio, institución u organismo, tu propio dominio.
- **Si el dominio citado está en el top 10 orgánico** de esa consulta, cuando te hayan pasado la SERP. Si no te la han pasado, deja la columna vacía en lugar de suponerlo.
- **Qué parte de la página citada se parece al texto de la caja**: la definición de entrada, una tabla, una lista de pasos, una cifra concreta. Esto es lo que después se convierte en la acción.

Cuenta un dominio una vez por caja, aunque aparezca en tres enlaces. Si no, un medio con muchos enlaces internos parece dueño de la categoría sin serlo.

### Paso 4. Saca el patrón: qué formato y qué fuente ganan

Agrega las fichas y busca estas señales, siempre con el denominador a la vista:

- **Formato dominante por intención**. Si en las consultas de "cómo se hace" la caja responde casi siempre con pasos numerados y tu página es un ensayo, ese es el hallazgo.
- **Concentración de dominios**. Si un dominio aparece en más de la mitad de las cajas, es la fuente de referencia de la categoría y el plan tiene que contar con él.
- **Citas fuera del top orgánico**. Si una parte apreciable de las citas viene de páginas que no están entre los diez primeros, el trabajo es de formato y de respuesta clara. Si las citas van casi siempre con el top 3, el trabajo es SEO clásico primero.
- **Peso de foros y comunidades**. Si mandan ahí, no se arregla publicando otro post corporativo, y conviene decirlo tal cual.
- **Peso de los competidores**. Si los que te citan son tus competidores, cada caja es un escaparate suyo pagado con la consulta de tu comprador.

### Paso 5. Compara tu página con la que Google sí cita

Para cada consulta en la que no apareces y hay una URL propia, compara punto por punto. Diferencias, no adjetivos:

- ¿La respuesta a la consulta está en las dos o tres primeras frases de algún bloque, o aparece en la mitad del texto?
- ¿Hay un encabezado formulado como la pregunta que se hace la persona?
- ¿Existe en la página el elemento que la caja usó: la tabla, los pasos, la definición, la cifra?
- ¿El bloque se entiende solo si alguien lo lee sin el resto de la página?
- ¿Hay un dato concreto donde la fuente citada lo tiene, o tu texto se queda en generalidades?
- ¿La página es accesible e indexable? Si no lo sabes, márcalo como pendiente de comprobar en lugar de darlo por bueno.

Si para una consulta no existe página propia, dilo y pasa la decisión al plan: puede que toque crearla, o puede que toque entrar en la fuente que Google cita.

### Paso 6. Cruza con Search Console, si lo hay

Compara los dos periodos consulta a consulta y busca el patrón de posición estable con clics a la baja. Es la señal más habitual de que la caja se está quedando el clic, pero es una hipótesis, no una medición: márcala como tal.

Dos cautelas que no puedes saltarte. La primera: no des por hecho que Search Console separa lo que viene de la caja de IA del resto del tráfico de búsqueda. Si el usuario necesita afirmarlo, que lo compruebe en la documentación de Google antes de ponerlo en un informe. La segunda: contrasta con un grupo de control de consultas que no disparan caja. Si esas también caen, el problema es otro y hay que buscarlo en otro sitio.

### Paso 7. Prioriza y escribe el plan por URL

Reparte cada consulta en uno de cuatro cubos:

- **Reescribir un bloque** de una página existente para que responda en las primeras frases y tenga el formato que gana. Es lo más barato y va primero.
- **Crear el bloque o la página** que no existe.
- **Entrar en la fuente de terceros** que Google cita cuando la caja vive fuera de tu dominio.
- **Abandonar**: consultas con relación 1 con la venta, respuesta cerrada en la caja y ninguna acción barata.

Ordena por relación con la venta, luego por esfuerzo y luego por si la acción está en tu mano. Cierra fijando la siguiente medición: mismas consultas, mismo protocolo, dentro de uno a tres meses.

## Qué entregas

1. **Resumen** en cinco líneas: consultas analizadas y fechas, en cuántas apareces, el dominio que más se cita, el formato que gana y la acción número uno.
2. **Tabla de consultas**: consulta, intención, relación con la venta de 1 a 3, dispara caja (sí, no, a veces), apareces tú, dominios citados, tu posición orgánica si se conoce.
3. **Tabla de dominios citados**: dominio, tipo de fuente, número de cajas donde aparece, consultas, si está en el top 10 orgánico.
4. **Patrón de formato**: una línea por intención, con la forma de respuesta dominante y el número de cajas que la siguen.
5. **Fichas de diferencia**: una por URL propia analizada, con la consulta, la página citada por Google, las diferencias concretas y el cambio que toca.
6. **Plan priorizado**: consulta, cubo, URL, acción en una frase, esfuerzo alto, medio o bajo, y responsable.
7. **Lectura de Search Console**, si había datos, con cada conclusión marcada como hipótesis y el grupo de control usado.
8. **Metodología y límites**: consultas, fechas, dispositivos, ubicación, qué no se pudo comprobar.

## Reglas

- No inventes el contenido de ninguna caja. Si un AI Overview no está pegado o capturado, no existe para el análisis.
- No des por hecho que una consulta dispara la caja porque te lo parezca. Sin captura, la columna va vacía.
- No inventes nombres de botones, menús, informes ni límites de Google, de los AI Overviews ni de Search Console. Describe lo que el usuario captura o exporta, y si algo depende de la herramienta, pide que lo compruebe en la documentación oficial.
- No afirmes que una caída de clics la ha causado la caja. Preséntalo como hipótesis, con el grupo de control al lado.
- Marca con "[supuesto]" toda interpretación que no salga de las capturas o del export, incluido el motivo por el que Google cita a un dominio.
- Da los porcentajes con el denominador al lado ("se cita en 7 de 18 cajas") y no uses decimales con menos de 20 consultas.
- No prometas aparecer en la caja, ni en cuánto tiempo. Di qué se cambia, qué se mide y cuándo se vuelve a mirar.
- Si una consulta no conviene trabajarla, dilo aunque el usuario la haya traído en su lista.
