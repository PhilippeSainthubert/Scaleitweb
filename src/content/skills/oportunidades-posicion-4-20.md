---
title: "Skill para mejorar keywords de la segunda página de Google"
description: "Cómo mejorar las keywords que están en la segunda página de Google: una skill que prioriza consultas de Search Console y da la acción concreta por URL."
nombre: "Oportunidades en posiciones 4 a 20"
tema: seo
pubDate: 2026-12-02
necesita:
  - "Export de Search Console con consulta y página en la misma fila"
  - "Un periodo de tres meses o más"
  - "Qué vende la empresa y a quién"
  - "Qué URLs son comerciales y cuáles son de blog"
  - "Titles y metas actuales, si los tienes"
entrega: "La lista priorizada de consultas con impresiones y posición media entre 4 y 20, agrupadas por URL, con el diagnóstico de por qué no se llevan el clic, la acción concreta para cada página y qué medir después."
herramientas: ["Google Search Console", "Export CSV de consultas y páginas", "Hoja de cálculo"]
preguntas:
  - p: "¿Por qué el rango de 4 a 20 y no otro?"
    r: "Porque es donde el sitio ya está cerca y la mejora no depende de publicar contenido nuevo. Por encima del puesto 20 hace falta autoridad o una página distinta, y por debajo del 4 lo que queda por ganar suele estar en el snippet, no en la posición."
  - p: "¿La skill usa curvas de CTR por posición de estudios del sector?"
    r: "No. Calcula la mediana de CTR de cada posición con tu propio export, porque la curva cambia mucho según el sector y según cómo sea la página de resultados. Si un tramo tiene pocas consultas, lo marca como sin referencia en vez de rellenarlo."
  - p: "¿Me va a decir cuántos clics voy a ganar?"
    r: "Te da una estimación en rango, etiquetada como estimación, que sirve para ordenar la lista. Parte de dos supuestos que pueden fallar: que las impresiones se mantienen y que la página de resultados no cambia. No es una previsión de tráfico."
  - p: "¿Hace falta el informe con consulta y página juntas?"
    r: "Para asignar acciones por URL, sí. Con el informe de consultas a secas puedes priorizar qué consultas tienen potencial, pero no saber qué página hay que tocar, que es la mitad del trabajo."
---

Esta skill coge un export de Google Search Console y saca las consultas en las que ya estás cerca: las que tienen impresiones reales y una posición media entre 4 y 20. Para cada una calcula cuántos clics hay en juego, las agrupa por URL y dice qué hacer en esa página, que casi nunca es lo mismo en una consulta que está en el puesto 5 que en una que está en el 16.

Compensa cuando llevas tiempo publicando, el sitio tiene tráfico orgánico y la sensación es que hay mucho contenido rondando la segunda página sin acabar de entrar.

## Para qué sirve

Las posiciones 4 a 20 son el sitio donde más barato sale ganar clics, y donde peor se prioriza. El contenido ya existe, Google ya lo considera relevante y la distancia hasta los primeros puestos suele ser cuestión de un snippet, de una pregunta sin responder o de tres enlaces internos.

Hecho a mano, la revisión falla por dos sitios. El primero es ordenar el CSV por impresiones y atacar las consultas más grandes, que son justo las más difíciles de mover. El segundo es confundir el problema: si una consulta está en el puesto 6 y nadie la clica, reescribir el artículo entero no arregla nada, porque el problema está en el resultado que se ve, no en la página.

Con un prompt suelto pasa algo peor. El asistente recibe el export, se inventa una curva de CTR por posición sacada de cualquier estudio, promete una subida de tráfico con dos decimales y devuelve una lista de cuarenta tareas sueltas por consulta. Ninguna de las tres cosas se sostiene: la curva depende de tu sector, la previsión depende de que la página de resultados no cambie, y las tareas se ejecutan por página, no por keyword.

## Cómo trabaja

El orden es el que evita decidir con números inventados.

Primero limpia: normaliza URLs, aparta la marca y separa idiomas. Las consultas de marca fuera es más importante de lo que parece, porque son las que deforman la referencia de CTR del paso siguiente.

Después monta la curva de CTR de tu propio sitio: la mediana de clics por impresión en cada posición, con tus datos. Esa es la vara de medir. Con ella calcula el hueco entre lo que una consulta consigue y lo que consigue el resto de tus consultas en esa misma posición.

Luego agrupa por URL, porque una página con doce consultas en el rango es una sola tarea y vale mucho más que doce tareas sueltas. Y ahí entra el criterio: separa si el problema es de snippet, de cobertura, de intención, de autoridad o de que tienes dos páginas peleando por lo mismo. Cada diagnóstico lleva a una acción distinta y a un plazo distinto.

Al final prioriza por esfuerzo, no solo por clics estimados, y fija qué mirar y cuándo. Para que el mapa completo de qué keyword le toca a cada página siga cuadrando, encaja bien con el [mapa de keywords a URLs](/skills/mapa-keyword-url).

## Un ejemplo

```text
Usa la skill de oportunidades en posiciones 4 a 20.

Adjunto el export de Search Console de los últimos 6 meses con
consulta y página, clics, impresiones, CTR y posición media. El
dominio es ejemplo.com, España y español. Vendemos software de
gestión de almacén a empresas industriales. Las URLs comerciales
son /producto y /precios, el resto es blog. Adjunto también los
titles y metas actuales de las páginas del blog.
```

Lo que devuelve es la curva de CTR de tu sitio por posición, la tabla de consultas que pasan el filtro con su hueco de CTR y los clics estimados en juego, la tabla de acciones agrupada por URL con su diagnóstico y su esfuerzo, las fichas con el title y la meta reescritos para los casos de snippet, los H2 que faltan en los casos de cobertura, los enlaces internos propuestos y la lista de lo que se sale de la lista rápida porque pide contenido nuevo o enlaces.

## Cuándo no usarla

Si el sitio tiene poco tráfico orgánico, no hay con qué construir la curva de CTR ni con qué decidir: la skill lo va a decir y tendrás que trabajar por intención, no por datos. Si lo que ves es que dos URLs tuyas aparecen a la vez para la misma consulta, el problema es otro y se resuelve con la [skill de canibalización con Search Console](/skills/canibalizacion-search-console). Y si la consulta la están ganando páginas de un tipo que tú no tienes, no hay ajuste rápido que valga: ahí hace falta una pieza nueva, y conviene empezar por el [brief SEO B2B](/blog/skill-seo-para-ia).
