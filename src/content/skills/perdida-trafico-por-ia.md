---
title: "Skill para saber si tu tráfico baja por los AI Overviews"
description: "Cómo saber si pierdes clics por las respuestas de IA en Google: una skill que aísla las consultas con impresiones estables y CTR a la baja y acota la pérdida."
nombre: "Análisis de caída de clics por IA"
tema: geo
pubDate: 2026-12-04
necesita:
  - "Export de Search Console por consulta de dos periodos comparables"
  - "Los filtros con los que se exportó: país, dispositivo, tipo de búsqueda y fechas"
  - "Lista de términos de marca y sus variantes"
  - "Dominio, qué vende la empresa, a quién, país e idioma"
  - "Opcional: export por página, GA4, el año anterior y capturas de la SERP"
entrega: "La lista de consultas que pierden clics manteniendo impresiones y posición, la caída descompuesta en efecto impresiones y efecto CTR, un rango estimado de lo atribuible a respuestas generadas en la SERP y el plan por consulta en cinco cubos."
herramientas: ["Google Search Console", "GA4", "Hoja de cálculo", "Capturas de la SERP"]
preguntas:
  - p: "¿Puede decirme exactamente cuánto tráfico me quitan los AI Overviews?"
    r: "No, y cualquier herramienta que te dé una cifra exacta se la está inventando. La skill estima por descarte y entrega un rango entre dos cotas, con el grupo de control al lado y marcado como estimación."
  - p: "¿Qué patrón busca en el export?"
    r: "Consultas donde las impresiones se mantienen, la posición media no empeora y el CTR cae con fuerza. Ese es el perfil de aparecer igual y que ya no te hagan clic, que es distinto de perder ranking o de que te busquen menos."
  - p: "¿Por qué construye la curva de CTR con mis datos y no con un estudio publicado?"
    r: "Porque el CTR por posición depende de tu sector, tu marca, tu mix de dispositivo y el aspecto de tus resultados. Una curva genérica te daría una desviación que no significa nada en tu cuenta."
  - p: "¿Hace falta capturar las SERP?"
    r: "Se puede trabajar sin ellas, pero la atribución queda como supuesto. Con una muestra de las 10 a 15 consultas que más clics pierden ya se confirma o se cae la hipótesis."
---

Esta skill analiza un export de Search Console de dos periodos y separa las consultas que pierden clics manteniendo las impresiones y la posición, que es el patrón típico de una respuesta generada encima del resultado. Luego acota, con un rango y no con una cifra, qué parte de la caída total se explica por ahí.

Compensa cuando el tráfico orgánico baja, nadie ha tocado la web y la respuesta de la reunión es "será la IA". Lo que devuelve es esa frase convertida en consultas con nombre, clics perdidos y una comprobación que la confirma o la tumba.

## Para qué sirve

El problema no es que no haya datos, es que el agregado los esconde. Un total de clics a la baja puede ser que te busquen menos, que hayas perdido posiciones, que una campaña de marca se haya apagado, que GA4 haya dejado de medir o que la SERP responda la pregunta antes de que nadie llegue a tu enlace. Son cinco problemas distintos con soluciones opuestas, y en el panel se ven todos igual.

Hecho a mano, la cosa falla por sitios conocidos. Se mira el CTR medio del sitio, que mezcla marca y no marca y no significa nada. Se comparan dos periodos con filtros distintos. Se incluyen consultas de treinta impresiones, donde el CTR salta de un 0 a un 15% por un clic. Y se atribuye a la IA la primera caída que aparece, sin comprobar si las consultas que no disparan ninguna caja están cayendo igual, que es la prueba que lo descarta en diez minutos.

Con un prompt suelto sale algo peor: un porcentaje redondo, sin denominador y sin método, que alguien repite en un comité y se convierte en presupuesto.

## Cómo trabaja

El orden está pensado para no atribuir nada hasta haber descartado lo barato.

Primero valida la comparación: misma longitud, mismos filtros, días incompletos fuera y, si lo hay, el mismo tramo del año anterior. Después separa marca de no marca y aparta las consultas sin volumen suficiente, porque son las que producen los hallazgos falsos.

Luego descompone la pérdida de clics en dos efectos, el de impresiones y el de CTR, con una fórmula que suma la diferencia total. Eso ya separa "te buscan menos" de "apareces igual y no te clican". Sobre esa base aísla las candidatas con umbrales explícitos y compara su CTR con una curva de CTR esperado construida con los datos del propio sitio, tramo de posición a tramo de posición.

Antes de atribuir, monta un grupo de control y pasa la lista de explicaciones alternativas: cambios de title, más anuncios, pérdida de sitelinks, canibalización, cambio de mix de dispositivo o país, estacionalidad y medición. Solo entonces da un rango entre dos cotas, y propone verificar una muestra de consultas capturando la SERP, que es el paso que conecta con el [diagnóstico de presencia en AI Overviews](/skills/diagnostico-ai-overviews).

## Un ejemplo

```text
Usa la skill de análisis de caída de clics por IA.

Adjunto dos exports de Search Console por consulta: 1 de septiembre
a 30 de noviembre y el mismo tramo anterior, los dos filtrados por
España, web y todos los dispositivos. Adjunto también el export por
página de los dos periodos y el mismo tramo del año pasado.

Dominio ejemplo.com, España y español. Vendemos software de gestión
documental a despachos profesionales. Marca: "ejemplo", "ejemplo
software", "egemplo". No hemos tocado titles ni plantillas este año.
```

Lo que devuelve es el veredicto con la caída repartida entre efecto impresiones, efecto posición y efecto CTR, la tabla de consultas candidatas con su CTR esperado, la curva de CTR del sitio por tramo de posición, el grupo de control, la lista de explicaciones alternativas con su estado, el rango estimado atribuible a respuestas en la SERP y el plan por consulta repartido en proteger, reformular, pivotar, aceptar y abandonar.

## Cuándo no usarla

Si la caída es de hace tres o cuatro días, espera: los datos aún no están consolidados. Si el sitio tiene pocas consultas con volumen real, no hay señal que separar del ruido y la skill lo dirá en lugar de darte una tabla. Si lo que ha pasado es que pierdes posiciones o impresiones, esto no es lo tuyo: el diagnóstico general está en la skill de [caída de tráfico orgánico](/skills/caida-trafico-organico). Y si lo que quieres saber no es cuánto pierdes sino si los asistentes te nombran, eso se mide de otra forma, como explica la [guía honesta de medir si la IA te cita](/blog/medir-si-la-ia-te-cita).
