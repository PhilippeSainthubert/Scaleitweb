---
title: "Cómo analizar las métricas de LinkedIn: skill de rendimiento"
description: "Cómo analizar las métricas de tus posts de LinkedIn: una skill que cruza formato, tema y gancho con impresiones e interacción y dice qué repetir el mes siguiente."
nombre: "Analizar rendimiento de posts de LinkedIn"
tema: linkedin
pubDate: 2026-12-03
necesita:
  - "Export de analítica de publicaciones"
  - "Texto de los posts, o sus dos primeras líneas"
  - "Periodo que cubre el export"
  - "Objetivo del periodo: alcance, autoridad o demanda"
  - "Opcional: export del periodo anterior y qué pasó esas semanas"
entrega: "Un diagnóstico con tu línea base, las tablas por formato, tema y tipo de gancho, los casos extremos explicados y entre 4 y 7 hallazgos con su nivel de confianza, más el plan de qué repetir, qué probar y qué dejar de publicar el mes siguiente."
herramientas: ["Export de analítica de publicaciones de LinkedIn", "Texto de los posts", "Objetivo del periodo", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántos posts hacen falta para que el análisis sirva?"
    r: "Por debajo de 10 publicaciones maduras la skill no agrupa por formato ni por tema: hace la lectura post a post y lo dice. Para concluir sobre una dimensión concreta pide al menos 3 publicaciones de ese tipo, y marca como provisional todo lo que se sostenga con 3 a 5."
  - p: "¿Por qué no usa la tasa de interacción que ya viene en el export?"
    r: "Porque la definición cambia según de dónde salga el dato y no siempre sabes qué cuenta como interacción ni sobre qué base se calcula. La skill recalcula todo con la misma fórmula para que los posts sean comparables entre sí."
  - p: "¿Sirve para un perfil personal o solo para una página de empresa?"
    r: "Para los dos. Lo que cambia son las columnas disponibles, y el primer paso de la skill es mapear qué mide cada una antes de calcular nada."
  - p: "¿Puede decirme cuántos leads me han traído los posts?"
    r: "No con el export de publicaciones. Ahí hay impresiones, interacciones y clics, no oportunidades. Si hubo feria, outbound o campañas de pago en el mismo periodo, la skill lo nombra como factor y baja la confianza de la conclusión."
---

Esta skill analiza las métricas de tus posts de LinkedIn a partir del export de analítica y del texto de las publicaciones, y te dice qué formatos, temas y ganchos están rindiendo de verdad. El resultado no es un resumen de impresiones: son hallazgos con su nivel de confianza y un plan concreto de qué repetir, qué probar y qué dejar de publicar el mes siguiente.

Compensa cuando llevas dos o tres meses publicando con cierta constancia y no sabes qué está tirando, cuando publican varias personas y cada una tiene su teoría, o cuando toca justificar el tiempo que se va en el canal.

## Para qué sirve

El export de LinkedIn te da filas con impresiones e interacciones. Lo que no te da es la variable que explica el resultado: el formato, el tema, la primera línea. Sin eso puedes ordenar por impresiones, ver qué post quedó arriba y poco más, que es exactamente donde se queda casi todo el mundo.

Hecho a mano salen tres errores que se repiten. El primero es mirar la media: un post que se disparó arrastra el promedio y acabas recomendando un formato que funcionó una vez. El segundo es concluir con dos datos: dos vídeos por encima de la base no son una tendencia, son una casualidad con forma de frase. El tercero es la variable cruzada: si los cuatro carruseles eran casos de cliente, no sabes si funcionó el carrusel o el caso, y vas a repetir lo que no era.

Con un prompt suelto aparece otro problema. El asistente te compara con "la media del sector", que se inventa, y explica cualquier cosa rara con el algoritmo. Las dos salidas suenan bien y no sirven para decidir nada.

## Cómo trabaja

Primero normaliza: mapea qué mide cada columna, aparta las publicaciones de los últimos días porque todavía no han madurado y saca a una tabla propia las que llevaron dinero detrás. Mezclar alcance pagado con orgánico contamina el resto del análisis, así que esa separación va antes de calcular nada.

Después etiqueta cada post a mano con formato, tema, tipo de gancho, longitud, enlace y llamada a la acción. Es el paso que casi nadie hace y el que permite todo lo demás: sin etiquetas solo puedes rankear, no explicar. Luego recalcula las métricas con una fórmula única y separa alcance de interacción, además de contar aparte los comentarios por mil impresiones, porque una reacción cuesta un segundo y un comentario cuesta escribirlo.

Solo entonces agrupa, y lo hace contra la mediana del periodo, nunca contra la media, con dos filtros: mínimo tres publicaciones por grupo y una diferencia superior al 30% sobre la línea base para que cuente. Lo que no llega se escribe como "muestra insuficiente" y se convierte en el test del mes siguiente. Al final juzga todo contra el objetivo declarado (alcance, autoridad o demanda) y cierra con hallazgos marcados como confianza alta, media o baja. Los de confianza baja no entran en el plan como decisión, entran como prueba.

Encaja bien después de tener [pilares de contenido definidos](/skills/pilares-contenido-linkedin), porque las etiquetas de tema salen solas, y lo que devuelve alimenta directamente la revisión del [calendario editorial de LinkedIn](/skills/calendario-editorial-linkedin).

## Un ejemplo

```text
Usa la skill de análisis de rendimiento de posts de LinkedIn.

Te paso el export de publicaciones de septiembre a noviembre
(38 posts) y un documento con el texto de cada uno. Publican
dos personas: el fundador desde su perfil y la página de
empresa. Vendemos software de gestión documental a despachos
profesionales.

El objetivo del trimestre era demanda: que nos escriban socios
y responsables de operaciones. Dos posts de octubre los
promocionamos con 200 euros cada uno. En noviembre estuvimos
en un congreso del sector.
```

Lo que devuelve es la ficha del periodo con lo que se analiza y lo que se descarta, la línea base de impresiones e interacción, la tabla de los posts ordenada por tasa con su gancho y sus etiquetas, las tablas por formato, tema, tipo de gancho y autor, los dos mejores y los dos peores con hipótesis, los hallazgos con su confianza y el plan del mes siguiente con un único test.

## Cuándo no usarla

Si llevas menos de 10 publicaciones maduras, el análisis por dimensiones no se sostiene: la skill lo dirá, pero mejor esperar a tener un trimestre. Si no tienes el texto de los posts, se queda en formatos y fechas, que es la mitad del valor.

Tampoco la uses para medir leads. El export de publicaciones no sabe nada de pipeline, y atribuir oportunidades a un post concreto pide otra conversación, la de [por qué el último clic miente](/blog/atribucion-ultimo-clic-miente). Y si lo que buscas es un veredicto sobre campañas de pago en LinkedIn, eso es otra cosa: aquí solo se analiza lo orgánico.
