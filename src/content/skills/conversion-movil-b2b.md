---
title: "Cómo mejorar la conversión en móvil en B2B: skill de revisión"
description: "Skill que compara móvil y escritorio con tus datos de GA4, audita capturas móviles y prioriza qué arreglar en tamaños, formulario, elementos fijos y peso."
nombre: "Revisión de conversión en móvil"
tema: cro
pubDate: 2026-12-10
necesita:
  - "La URL y la acción objetivo de la página"
  - "Datos del embudo por dispositivo del mismo periodo"
  - "Capturas móviles de arriba abajo, con el teclado abierto"
  - "De dónde llega el tráfico móvil"
  - "Opcional: el informe de PageSpeed Insights en móvil"
entrega: "Un veredicto sobre si el móvil es un problema real y en qué paso se cae, los hallazgos localizados en captura con su corrección y prioridad, la revisión del formulario campo a campo y un plan en tres tandas."
herramientas: ["GA4 por dispositivo", "Capturas en móvil", "PageSpeed Insights"]
preguntas:
  - p: "¿Es normal que una web B2B convierta peor en móvil?"
    r: "Sí, en parte. Mucha gente descubre en el teléfono y vuelve a pedir la demo desde el ordenador. Por eso la skill compara dentro del mismo canal y busca en qué paso se separan móvil y escritorio antes de dar la diferencia por un problema."
  - p: "¿Basta con la puntuación de PageSpeed Insights?"
    r: "No. La puntuación de laboratorio sirve para encontrar causas, pero mandan los datos de usuarios reales si el informe los tiene. Y una página rápida puede convertir mal por un formulario que abre el teclado equivocado o un chat que tapa el botón."
  - p: "¿Por qué pide capturas si ya tiene la URL?"
    r: "Porque no describe pantallas que no ha visto. Las capturas de un teléfono real, sobre todo con el teclado abierto y tras pulsar enviar, enseñan lo que ningún informe de analítica muestra."
---

Para mejorar la conversión en móvil de una web B2B primero hay que saber si el móvil es de verdad el problema y en qué paso se cae, y después corregir lo que se ve en pantalla: tamaños, orden de bloques, teclados del formulario, elementos fijos y peso de la página. Esta skill hace las dos cosas: compara el embudo por dispositivo con los datos que pegas y audita tus capturas móviles una a una, con la corrección concreta de cada fallo.

Compensa cuando más de la mitad de tus visitas llegan desde el teléfono y casi todas las demos vienen del ordenador, cuando lanzas campañas en LinkedIn o Meta (que se consumen sobre todo en móvil) o cuando nadie ha mirado la landing en un teléfono desde que se diseñó en una pantalla de 27 pulgadas.

## Para qué sirve

El fallo habitual es saltar a conclusiones. Alguien ve que el móvil rebota más, pasa la URL por PageSpeed Insights, sale una puntuación en rojo y se decide que el problema es la velocidad. A veces lo es. Muchas otras veces la página carga bien y lo que pasa es que el formulario, que en escritorio estaba en la columna derecha, en móvil queda al final de todo; o que el campo de teléfono abre el teclado de letras; o que el banner de cookies, la cabecera fija y el widget de chat juntos tapan el botón de enviar.

Con un prompt suelto suele salir una lista de buenas prácticas de diseño móvil que vale para cualquier web. No dice cuál de esos problemas tiene tu página ni cuál pesa más, porque no cruza lo que pasa en los datos con lo que se ve en pantalla.

También se olvida a menudo que en B2B el móvil convierte menos por naturaleza. Comparar el móvil de paid social con el escritorio de búsqueda es comparar intenciones distintas, no interfaces.

## Cómo trabaja

Primero decide si merece la pena: cuánto pesa el móvil en el tráfico, si hay conversiones suficientes para comparar y si la diferencia se mantiene dentro del mismo canal. Si no se mantiene, lo dice y no sigue.

Después localiza el escalón: si el móvil se cae antes de ver el formulario, al empezarlo o al enviarlo. Ese dato decide por dónde empezar la revisión visual. Un móvil que no llega al formulario apunta al primer pantallazo, al orden o a la carga; uno que lo empieza y no lo envía apunta a teclados, validación y errores fuera de la vista. Y si el envío no aparece en los datos, sospecha de la medición antes que del diseño.

Con eso revisa las capturas: lo que se ve sin scroll, cómo se apilan los bloques al pasar a una columna, qué ocupan los elementos fijos, cómo se comporta cada campo con el teclado abierto. El informe de PageSpeed Insights entra al final, para separar el peso de página del resto y no culparlo por defecto.

Cierra con los hallazgos priorizados por impacto, esfuerzo y confianza, separando los errores que se arreglan sin más de los cambios que conviene probar. Para dimensionar esa prueba con tu tráfico tienes el [cálculo de muestra de un test A/B](/skills/calculo-muestra-test-ab).

## Un ejemplo

```text
Usa la skill de revisión de conversión en móvil.

Página: nuestra landing de "solicitar demo". Vendemos un software
de prevención de riesgos laborales a empresas industriales.

Te pego el export de GA4 de los últimos 90 días con la categoría
de dispositivo: sesiones, vista del formulario, inicio y envío.

Adjunto 7 capturas de un iPhone: la página de arriba abajo, el
formulario con el teclado abierto y el mensaje tras enviar.

El móvil viene casi todo de LinkedIn Ads; el escritorio, de
Google y del email. También te pego el informe de PageSpeed
Insights en móvil.
```

Lo que devuelve es un veredicto de cuatro líneas, la tabla del embudo por dispositivo con un aviso sobre el tamaño de la muestra, entre 8 y 20 hallazgos con la captura donde se ve cada uno y su corrección, la tabla del formulario campo a campo con el teclado que abre y el que debería abrir, las causas de peso de página que respalda el informe, un plan en tres tandas y la lista de lo que hay que comprobar en un teléfono real o dentro del navegador de LinkedIn.

## Cuándo no usarla

No revisa el mensaje ni la oferta. Si la página falla también en escritorio, el problema no es el móvil: empieza por una [auditoría de la landing](/skills/auditoria-landing-b2b) completa.

Tampoco decide cuántos campos debe tener el formulario ni reescribe sus etiquetas; solo señala lo que en móvil cuesta más que en escritorio. Para eso está la [optimización del formulario de captación](/skills/optimizar-formulario-captacion).

Si no tienes los eventos del embudo medidos por dispositivo, la skill solo puede auditar capturas y la prioridad queda como criterio, no como evidencia. Y no promete cuánto va a subir la conversión: dice qué está roto y en qué orden arreglarlo.
