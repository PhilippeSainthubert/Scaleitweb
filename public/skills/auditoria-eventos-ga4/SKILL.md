---
name: auditoria-eventos-ga4
description: Audita el listado de eventos, parámetros y eventos clave de una propiedad de GA4 a partir de lo que el usuario exporta o pega. Detecta eventos duplicados y dobles disparos, nombres inconsistentes o en varios idiomas, eventos que nadie usa, parámetros que no se ven en los informes, datos personales donde no deberían estar y conversiones mal marcadas que inflan los números. Devuelve una tabla de hallazgos priorizados, qué hacer con cada evento (se queda, se renombra, se retira, se investiga) y un plan de limpieza en fases con responsable. Úsala cuando pidan una auditoría de GA4, revisar los eventos de GA4, cómo hacer una auditoría de analítica, limpiar una propiedad heredada, por qué no cuadran las conversiones de GA4 con el CRM o qué eventos sobran.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-eventos-ga4
---

# Auditoría de eventos de GA4

Esta skill entrega el diagnóstico de una propiedad de GA4 ya montada y el plan para dejarla limpia. No configura GA4 ni Google Tag Manager, no publica contenedores y no diseña la medición desde cero.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El listado de eventos con su recuento**, de los últimos 30 y, si se puede, 90 días. Pegado o en CSV. Con el recuento de eventos y, si está, el de usuarios.
2. **Cuáles están marcados como evento clave** (la interfaz puede llamarlo conversión) y cuáles se importan a plataformas de anuncios.
3. **El listado de parámetros y de dimensiones personalizadas registradas**, con el evento al que pertenecen.
4. **Qué vende la empresa y cuál es la acción que genera un lead de verdad**, en dos frases.

Opcional y muy útil: el listado de etiquetas y activadores de Google Tag Manager, el número de leads del CRM en el mismo periodo, qué informes o exploraciones mira alguien de verdad cada mes, las audiencias creadas, quién montó lo que hay y si existe un documento de medición previo.

Si solo tienen la lista de eventos, se puede auditar nomenclatura, duplicados y uso, pero no la unión con el CRM. Dilo al principio y marca esa parte como no auditada. Si no te dan nada exportado, no inventes la propiedad: explica en un mensaje corto qué pantallas tiene que copiar y espera.

## Proceso

### Paso 1. Monta una tabla única antes de opinar

Vuelca todo a una sola tabla: evento, recuento 30 días, recuento 90 días, origen, evento clave sí o no, parámetros que recibe, etiqueta de Google Tag Manager asociada si la hay.

Clasifica el origen de cada evento en recogido de forma automática, procedente de la medición mejorada o implementado a propósito. Si no puedes distinguirlo con lo que te han dado, márcalo como origen desconocido y no lo trates como personalizado: proponer retirar un evento que GA4 recoge solo hace perder el tiempo a quien lo implemente.

### Paso 2. Duplicados y dobles disparos

Busca tres cosas distintas, porque se arreglan de forma distinta:

- **Dos nombres para lo mismo**: `contacto_ok` y `form_submit` midiendo el mismo formulario. Señal típica: recuentos del mismo orden de magnitud que suben y bajan a la vez. Elige el evento maestro (el mejor nombrado y el que más histórico útil tenga), y el otro se retira.
- **Un nombre para dos cosas**: `click` o `submit` disparándose en sitios distintos sin parámetro que los separe. Se arregla añadiendo parámetro, no creando eventos nuevos.
- **Doble disparo**: el mismo envío contado dos veces, normalmente porque hay una etiqueta en Google Tag Manager y además la medición mejorada o el propio sitio lo envían. Señal: el recuento es casi exactamente el doble de los leads reales del CRM, o de otro evento que debería ir uno a uno con él.

Para cada caso di cuál es la hipótesis y cómo se confirma: revisar los activadores del contenedor, mirar el detalle del evento en la propiedad o comparar con el CRM. No des el doble disparo por probado solo porque el número parezca alto.

### Paso 3. Nomenclatura

Puntúa la consistencia de 1 a 5 y justifica con ejemplos del propio listado. Mira idioma mezclado, mayúsculas y minúsculas conviviendo, separadores distintos (guion bajo, guion, camelCase), orden del nombre que cambia (`form_submit` junto a `submit_demo`) e información variable metida en el nombre (`form_contacto_home`, `form_contacto_precios`), que es lo que hace crecer la lista sin aportar nada.

Propón una convención única y la tabla de renombrados. Y aplica el freno: renombrar un evento no cambia el histórico, así que los datos quedan partidos en dos. Renombra solo si el nombre es ambiguo, está en otro idioma que el resto o impide juntar lo que debería ir junto. Si el nombre es feo pero se entiende y lleva dos años recogiendo, déjalo y dilo. Cuando el renombrado valga la pena, indica el periodo de solape en el que conviven ambos nombres y la fecha de corte la pone el usuario.

### Paso 4. Eventos que nadie usa

Cruza volumen con uso real y clasifica cada evento:

- **Cero o casi cero en 90 días**: o está roto (debería dispararse y no lo hace) o mide algo que ya no existe. Distingue los dos casos preguntando si esa acción sigue en la web. Un evento clave con recuento cero es un hallazgo crítico, no una curiosidad.
- **Con volumen pero sin uso**: no aparece en ningún informe, exploración, audiencia ni importación a anuncios, y nadie sabe qué decisión cambia. Candidato a retirada.
- **Con volumen y uso**: se queda, y se anota en qué informe vive.

Cuando no te hayan dicho qué informes se miran, no declares un evento inútil: márcalo como pendiente de confirmar con el equipo. Retirar un evento es barato de proponer y caro de revertir.

### Paso 5. Parámetros y dimensiones

Revisa cuatro cosas, en este orden:

1. **Datos personales**. Emails, teléfonos, nombres o identificadores de cliente visibles en parámetros o en las URLs recogidas. Es el hallazgo de máxima prioridad, va el primero del informe y la acción es dejar de enviarlos, no esconderlos en un informe.
2. **Parámetros que no se ven**. Un parámetro personalizado no aparece en los informes mientras no esté registrado como dimensión personalizada. Lista los que están enviándose sin registrar y los que están registrados sin recibir ningún dato, que ocupan sitio para nada. El número de dimensiones disponibles está limitado: pide que comprueben cuántas quedan libres antes de registrar más.
3. **Valores sucios**: mismo valor escrito de varias formas, vacíos, "(not set)" o cardinalidad altísima porque alguien metió un identificador único como valor.
4. **Parámetros ausentes**: eventos que responderían una pregunta de negocio si llevaran un parámetro que hoy no mandan.

### Paso 6. Eventos clave mal marcados

Aplica un filtro único a cada evento clave: si alguien hace esa acción, ¿entra en el CRM o la toca un comercial? Si la respuesta es no, está inflando el número. Los sospechosos habituales son descargas de PDF, vistas de la página de precios, clics en el teléfono sin confirmación de llamada, scroll y envíos contabilizados aunque el formulario devuelva error.

Si tienes el dato del CRM, compara el recuento del evento con los leads reales del mismo periodo. Una desviación por debajo del 10 por ciento suele ser ruido de consentimiento y bloqueadores. Por encima de un 30 por ciento hay algo que explicar: doble disparo si GA4 va muy por encima, pérdida de medición o rechazo de cookies si va muy por debajo. Escribe la hipótesis, no la conclusión.

Cierra con la lista de eventos clave recomendada, normalmente dos o tres, y qué pasa con las campañas que hoy optimizan contra una conversión que vas a desmarcar: avisa de que el cambio afecta al aprendizaje y a las comparaciones con periodos anteriores.

### Paso 7. Prioriza y reparte

Ordena los hallazgos por lo que cuesta no arreglarlos: primero lo que es un riesgo (datos personales), después lo que lleva a decidir mal (conversiones infladas, dobles disparos), después lo que ensucia (nombres, parámetros sucios) y por último lo cosmético.

Reparte las acciones entre lo que se resuelve en la interfaz de GA4, lo que se resuelve en Google Tag Manager y lo que necesita tocar el sitio. Di siempre quién publica el contenedor. Ordena en tres fases: parar lo que está mal, limpiar lo que sobra y completar lo que falta.

## Qué entregas

1. **Veredicto en cinco líneas**: cuántos eventos hay, cuántos se quedan, cuántos se retiran, cuántos se renombran, cuántos eventos clave hay y cuántos deberían quedar, y si se puede confiar en los datos de los últimos meses.
2. **Tabla de hallazgos**: hallazgo, evidencia concreta del export, severidad (crítico, alto, medio, bajo), acción recomendada, dónde se arregla (GA4, Google Tag Manager, web, CRM) y esfuerzo alto, medio o bajo.
3. **Tabla de inventario**: evento, recuento, origen, evento clave, parámetros, decisión (se queda, renombrar, retirar, investigar) y motivo en una línea.
4. **Tabla de renombrados**: nombre actual, nombre propuesto, motivo y si merece la pena romper el histórico.
5. **Parámetros y dimensiones**: los que faltan por registrar, los registrados sin uso y los que tienen valores sucios.
6. **Eventos clave antes y después**, con lo que se gana y lo que se pierde al cambiarlos.
7. **Plan de limpieza en tres fases**, con responsable por bloque y quién publica.
8. **No auditado, supuestos y pendiente de confirmar**, cada línea con su motivo.

## Reglas

- No inventes eventos, recuentos, parámetros ni dimensiones que no estén en lo que te han dado. Si falta un dato, pídelo o márcalo como no auditado.
- No inventes nombres de menús, informes ni límites de GA4 o de Google Tag Manager. Habla de lo que el usuario exporta, ve o pega, y pide que lo compruebe en su cuenta.
- Marca con "[supuesto]" toda conclusión que salga de deducir y no del export, y con "[hipótesis]" las causas que no has podido confirmar.
- No afirmes que un evento está duplicado, roto o sin uso basándote solo en su nombre. Hace falta volumen, comportamiento o confirmación del equipo.
- No propongas borrar datos históricos ni cambiar la zona horaria o la moneda de la propiedad de pasada: son cambios que no se deshacen y van avisados aparte.
- No prometas que al limpiar subirán las conversiones. Bajarán, y en la mayoría de casos ese es el resultado correcto.
- Si detectas datos personales, ponlo el primero y dilo claro, aunque el usuario haya preguntado por otra cosa.
- Si no hay dato del CRM, no cierres si GA4 mide de más o de menos. Deja las dos hipótesis con su forma de comprobarlas.
