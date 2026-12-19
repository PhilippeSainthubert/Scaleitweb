---
title: "Cómo presentar resultados de LinkedIn a dirección: skill de informe"
description: "Skill que convierte los exports de LinkedIn, web y CRM en un informe mensual de una página para dirección, con aprendizajes y tres decisiones."
nombre: "Informe mensual de LinkedIn para dirección"
tema: linkedin
pubDate: 2026-12-19
necesita:
  - "Mes que se informa y quién lo lee"
  - "Export de métricas de los posts del mes"
  - "Métricas de la página de empresa"
  - "Métricas de los perfiles personales que publican"
  - "Objetivo del mes o del trimestre"
  - "Sesiones web y leads del CRM con origen LinkedIn, si los hay"
entrega: "Un informe de una página: el mes en dos frases, cifras clave contra la mediana de los meses anteriores y el objetivo, causas etiquetadas, aprendizajes con su evidencia y tres decisiones con opciones, recomendación y fecha. Incluye un anexo con el detalle para el equipo."
herramientas: ["Export de analíticas de LinkedIn", "Métricas de página de empresa", "Analítica web", "CRM o hoja de pipeline"]
preguntas:
  - p: "¿Qué métricas de LinkedIn hay que enseñar a dirección?"
    r: "Las que conectan con negocio primero: visitas a la web, conversaciones con cuentas objetivo, reuniones y oportunidades. Después las de atención, como comentarios y clics. Las impresiones solo entran si explican un cambio en las anteriores, y las reacciones van al anexo."
  - p: "¿Cómo se mide si LinkedIn orgánico trae clientes si casi nadie hace clic?"
    r: "Combinando el origen del lead en el CRM con la respuesta a una pregunta de cómo nos conociste en el formulario o en la primera llamada. La skill muestra las dos fuentes lado a lado sin sumarlas, porque miden cosas distintas."
  - p: "¿Qué pasa si solo tengo las métricas de LinkedIn, sin CRM?"
    r: "La skill hace el informe igualmente, pero avisa en la primera línea de que mide alcance y atención, no negocio, y propone qué preparar este mes para poder medirlo el siguiente."
  - p: "¿Sirve para LinkedIn Ads?"
    r: "No. Está pensada para la actividad orgánica de la página y de los perfiles del equipo. Si hubo promoción de pago de algún post, la separa o avisa de que infla el total."
---

Para presentar los resultados de LinkedIn a dirección, esta skill toma los exports de métricas de posts, de la página de empresa y de los perfiles que publican, junto con lo que tengas de web y CRM, y devuelve un informe de una página con lectura de negocio, aprendizajes y las tres decisiones del mes siguiente. Está escrito para quien decide cuánto tiempo y presupuesto dedicar a LinkedIn, no para quien publica.

Compensa cuando cada mes alguien prepara capturas de impresiones y seguidores, el comité asiente y nadie sabe si LinkedIn está aportando algo, o cuando te preguntan "¿esto para qué sirve?" y la respuesta es un número de reacciones.

## Para qué sirve

LinkedIn orgánico es el canal más difícil de defender ante dirección. Las métricas que da la plataforma son de alcance, el clic es escaso y buena parte de su efecto aparece en conversaciones o en el "te vi en LinkedIn" de una primera llamada, que no queda en ningún informe.

Hecho a mano se repiten los mismos errores. Un post que se dispara hace que el mes parezca bueno, aunque el resto rindiera menos que nunca. Se compara solo contra el mes anterior. Se presentan más impresiones como éxito cuando se publicó el doble y cada post rindió menos. Se celebra crecer en seguidores sin mirar si son compradores. Y se dan porcentajes sobre bases mínimas: pasar de dos reuniones a cuatro no es duplicar nada.

Con un prompt suelto sale una descripción de la tabla en prosa, causas que nadie ha comprobado ("el algoritmo cambió") y recomendaciones del tipo "publicar con más constancia".

## Cómo trabaja

Va de lo que puede invalidar el informe a lo que decide quien lo lee.

Primero revisa los datos: que los periodos cuadren, que no haya posts contados dos veces, si hubo promoción de pago mezclada con lo orgánico y si los enlaces a la web llevaban UTM. Si algo de eso invalida una cifra, el informe lo dice antes de enseñarla.

Después ordena las métricas en tres capas, alcance, atención y negocio, y las presenta al revés: negocio arriba. Separa los posts atípicos, con la mediana del mes como referencia, para que un solo post no cuente la historia de todo el mes, y mira cuánto depende el canal de una sola persona. Compara cada cifra contra la mediana de los tres meses anteriores, contra el objetivo y por post publicado, y trata como ruido lo que cabe en la oscilación habitual.

Luego conecta con el negocio: separa lo generado en el mes de lo cerrado en el mes y pone lado a lado el origen del CRM y lo que dicen los propios leads, porque la [atribución por último clic](/blog/atribucion-ultimo-clic-miente) infravalora casi siempre a LinkedIn. Los aprendizajes solo entran si cambian algo y llevan el número de posts que los sostienen. Cierra con tres decisiones que solo puede tomar dirección, cada una con opciones, recomendación, coste, consecuencia de no decidir y fecha.

## Un ejemplo

```text
Usa la skill de informe mensual de LinkedIn para dirección.

Mes: noviembre. Lo lee el CEO y la directora comercial.
Objetivo del trimestre: 15 reuniones con origen LinkedIn.

Adjunto: export de posts de la página y de los perfiles del CEO y
de dos comerciales de agosto a noviembre, métricas de la página
(seguidores y visitantes con su desglose por sector), sesiones web
con origen LinkedIn y la hoja de leads del CRM con origen y la
respuesta a "cómo nos conociste".

Cambios del mes: empezó a publicar uno de los comerciales y
promocionamos un post de la página con anuncios durante una semana.
Quedó pendiente decidir si contratamos un ghostwriter para el CEO.
```

Devuelve el mes en dos frases, la tabla de cifras clave empezando por reuniones y leads, el aviso de que el post promocionado se ha separado de lo orgánico, el reparto de impresiones por autor y, si un post se disparó, su lectura aparte. Siguen dos o tres aprendizajes con su evidencia y la tabla de decisiones, empezando por la del ghostwriter pendiente. El detalle post a post queda en el anexo.

## Cuándo no usarla

Si lo que quieres es entender qué formatos, temas y ganchos funcionan, el [análisis de rendimiento de posts de LinkedIn](/skills/analisis-rendimiento-posts-linkedin) va más al detalle. Si necesitas montar la medición de LinkedIn hasta el pipeline desde cero, empieza por la skill para [medir la aportación de LinkedIn al pipeline](/skills/linkedin-a-pipeline) y usa este informe cuando ya tengas los datos.

Tampoco sirve para campañas de LinkedIn Ads ni para explicar una caída brusca de alcance, que pide un diagnóstico y no un informe. Y con muy pocos posts al mes, el informe será honesto pero corto: casi todo quedará como hipótesis.
