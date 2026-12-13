---
name: auditoria-consentimiento-gtm-b2b
description: Audita un contenedor de Google Tag Manager a partir de su export en JSON y de una lista de URLs clave de una web B2B. Detecta etiquetas duplicadas, disparadores que se solapan, variables rotas o sin uso, píxeles que sobran y etiquetas que se disparan sin respetar el consentimiento, y entrega un plan de limpieza priorizado por riesgo. Úsala cuando pidan una auditoría de Google Tag Manager, revisar un contenedor de GTM heredado, encontrar etiquetas duplicadas, saber por qué una conversión cuenta doble, limpiar píxeles antiguos o comprobar si GTM respeta el banner de cookies.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-consentimiento-gtm-b2b
---

# Auditoría de GTM, etiquetas duplicadas y consentimiento

Esta skill entrega un diagnóstico del contenedor y un plan de limpieza ordenado por riesgo. No publica cambios en GTM ni confirma nada en vivo: lo que no se puede ver en el JSON queda como hipótesis con su forma de comprobarla.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. El export del contenedor en JSON (la versión publicada, no un espacio de trabajo a medias). Si no sabe sacarlo, que lo busque en la sección de administración del contenedor, en la opción de exportar.
2. Entre 5 y 15 URLs clave: home, páginas de servicio, formulario de contacto o demo, página de gracias, precios.
3. Qué cuenta como lead de verdad (formulario enviado, reunión reservada, llamada) y a qué plataformas se envían conversiones (GA4, Google Ads, LinkedIn, Meta u otras).
4. Qué herramienta de consentimiento usa la web (el banner de cookies) y si está integrada con GTM o va por fuera.

Opcional y muy útil: el listado de eventos de GA4 con su recuento de los últimos 30 días, los leads del CRM del mismo periodo, y si hay otro contenedor o código de seguimiento pegado directamente en la web.

Si falta el JSON, no hay auditoría: dilo y para. Si faltan las URLs o el dato de consentimiento, trabaja igual y marca como "sin comprobar" lo que dependa de ellos.

## Proceso

### Paso 1. Inventario

Monta una tabla única de etiquetas con: nombre, tipo, ID de destino (ID de medición de GA4, ID de conversión de Ads, ID de partner de LinkedIn, ID de píxel), disparadores, excepciones, si está pausada, opción de disparo y ajustes de consentimiento. Haz lo mismo con disparadores y variables, anotando qué etiquetas usan cada uno.

En el JSON, los disparadores integrados (como el de todas las páginas) pueden aparecer solo como un identificador numérico dentro de la etiqueta, sin entrada propia en la lista de disparadores. No los marques como rotos por eso.

Cuenta también lo que no se usa: carpetas vacías, etiquetas pausadas, disparadores sin etiqueta, variables sin referencia. Es la foto de lo abandonado.

### Paso 2. Etiquetas duplicadas

Agrupa por ID de destino y por evento. Hay duplicado probable cuando:

- Dos etiquetas de configuración de Google o de GA4 envían al mismo ID de medición en la misma página.
- Dos etiquetas de evento envían el mismo nombre de evento con disparadores que coinciden en la misma interacción.
- La misma conversión de Ads o LinkedIn se dispara desde dos etiquetas, o desde una etiqueta y desde un píxel en HTML personalizado.
- El usuario indica, o el HTML personalizado lo deja ver, que el mismo ID también está en el código de la web. Eso no se ve en el JSON: déjalo como hipótesis y pide comprobarlo en el código fuente de las URLs clave.

No todo lo repetido es duplicado. Dos etiquetas al mismo ID con disparadores excluyentes (una en el dominio principal, otra en un subdominio) pueden ser correctas. La pregunta es siempre la misma: ¿puede una sola acción del usuario provocar dos envíos iguales?

Si hay datos de GA4 y del CRM, compara: un evento de lead que cuenta cerca del doble que los leads reales es casi siempre un doble disparo. Si cuenta mucho menos, la sospecha es consentimiento o un formulario sin medir, no un duplicado.

### Paso 3. Disparadores solapados y frágiles

Revisa cada disparador de conversión con estas señales:

- Envío de formulario genérico sin condición: dispara con cualquier formulario, incluido el buscador o la newsletter.
- Clic en cualquier botón o enlace con texto como condición: se rompe en cuanto alguien cambia el copy o traduce la web.
- Vista de página de gracias cuya URL se puede visitar sin enviar nada, o que se recarga y vuelve a contar.
- Disparadores de clic y de envío a la vez para el mismo formulario.
- Evento personalizado cuyo nombre no lo envía nadie: búscalo en las etiquetas de HTML personalizado; si no aparece, pregunta si lo envía la web.
- Etiquetas con opción de disparo ilimitada en eventos que solo deberían contar una vez.

Para cada caso di qué disparador lo sustituiría con más fiabilidad (un evento enviado por la web al confirmar el envío, una condición por ID de formulario) y que el usuario lo valide en el modo de vista previa.

### Paso 4. Variables rotas o peligrosas

- Variables referenciadas en etiquetas o disparadores que no existen en el contenedor.
- Variables de capa de datos cuyo nombre no coincide con lo que envía la web (si el usuario pega un ejemplo de dataLayer, compáralo letra a letra).
- Selectores CSS o rutas del DOM largas, que se rompen con cualquier rediseño.
- Variables de JavaScript personalizado sin control de errores.
- Variables que pueden capturar datos personales (email, teléfono, nombre) y que acaban en un parámetro de GA4 o en la URL de un píxel. Esto es prioridad alta aunque todo lo demás funcione.

### Paso 5. Píxeles y etiquetas que sobran

Clasifica cada etiqueta de terceros en: en uso, dudosa o retirable. Señales de retirable: plataforma que el usuario no menciona entre las que usa, herramienta de pruebas o de mapas de calor de un proyecto cerrado, código de una agencia anterior, etiqueta pausada hace tiempo, HTML personalizado que carga un script externo sin que nadie sepa qué hace.

Nunca recomiendes borrar una etiqueta que alimenta una conversión activa en una plataforma de anuncios sin antes confirmar con quien gestiona la cuenta: cortar esa señal puede cambiar cómo puja la campaña. Para lo dudoso, propone pausar y observar antes de borrar.

### Paso 6. Consentimiento

Revisa, etiqueta por etiqueta:

- Si existe una etiqueta de la herramienta de consentimiento y en qué momento se dispara. Si las etiquetas de medición pueden dispararse antes de que se lea la elección del usuario, es un hallazgo crítico.
- Ajustes de consentimiento de cada etiqueta: cuáles no los tienen definidos, cuáles exigen consentimiento adicional y cuáles no.
- Etiquetas de HTML personalizado o píxeles de terceros sin ninguna condición de consentimiento: son las que más suelen saltarse el banner.
- Si las etiquetas de Google dependen del modo de consentimiento y el resto de un disparador con la categoría aceptada, comprueba que las dos vías son coherentes.

No afirmes que la web incumple la normativa: no puedes verlo desde el JSON. Describe lo que el contenedor permite hacer y pide comprobarlo cargando las URLs clave sin aceptar cookies y mirando qué peticiones salen. La lectura legal es cosa del responsable de privacidad.

### Paso 7. Priorizar

Ordena cada hallazgo por severidad:

- Crítica: datos personales enviados a terceros, etiquetas que se disparan sin consentimiento, conversiones duplicadas que alimentan pujas.
- Alta: conversiones que no se miden o se miden con disparadores frágiles, variables rotas en etiquetas activas.
- Media: píxeles sin uso que siguen cargando, duplicados que solo afectan a informes.
- Baja: nombres, carpetas, restos pausados.

Dentro de cada nivel, primero lo que menos cuesta arreglar.

## Qué entregas

1. **Veredicto** en cinco líneas: estado general, número de hallazgos por severidad, el problema más caro y qué necesita confirmarse en vivo.
2. **Tabla de hallazgos**: severidad, elemento (etiqueta, disparador o variable, con su nombre exacto en el contenedor), problema, evidencia del JSON, acción propuesta, cómo comprobarlo.
3. **Inventario de etiquetas**: nombre, tipo, destino, disparadores, consentimiento, decisión (mantener, corregir, pausar, retirar, investigar).
4. **Plan de limpieza en tres fases**: urgente (esta semana), corrección (este mes), orden (cuando haya tiempo). Cada acción con quién la hace: quien publica en GTM, desarrollo web o quien gestiona la plataforma de anuncios.
5. **Checklist de validación** para el modo de vista previa, por URL clave: qué etiquetas deberían dispararse, cuántas veces y con qué estado de consentimiento.
6. **Sin comprobar**: todo lo que depende del código de la web, del banner o de los datos que faltaron.

## Reglas

- No inventes etiquetas, IDs ni recuentos. Cita el nombre exacto que aparece en el JSON.
- Separa siempre lo que ves en el export de lo que deduces. Lo deducido va marcado como "hipótesis" con la prueba que lo confirmaría.
- No des por hecho cómo se llaman los menús o las opciones de GTM o de la herramienta de consentimiento; describe la acción y pide que el usuario la localice.
- No propongas publicar cambios sin probarlos antes en vista previa, y recomienda guardar una versión del contenedor antes de tocar nada.
- No hagas juicios legales ni prometas que, tras la limpieza, los datos cuadrarán con el CRM.
- Si el contenedor está sano en algún bloque, dilo. Una auditoría que encuentra problemas en todo no ayuda a priorizar.
