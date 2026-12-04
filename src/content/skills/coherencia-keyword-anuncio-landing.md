---
title: "Relevancia entre anuncio y landing en Google Ads: skill"
description: "Cómo mejorar la relevancia entre anuncio y landing en Google Ads: una skill que compara keyword, anuncio y página y dice qué cambiar en cada pieza."
nombre: "Coherencia entre keyword, anuncio y landing"
tema: google-ads
pubDate: 2026-12-04
necesita:
  - "Export de palabras clave con concordancia, clics, coste y conversiones"
  - "Texto de los anuncios de esos grupos y su URL final"
  - "Contenido de la página de destino: titular, primer bloque, botones y formulario"
  - "El periodo del export, con fecha de inicio y de fin"
  - "Qué cuenta como conversión y qué vende la empresa, a quién y dónde"
entrega: "Un mapa de la cadena keyword, anuncio y página de destino con el eslabón donde se rompe el mensaje en cada caso, clasificado por tipo de rotura y ponderado por coste, y el cambio concreto de cada pieza con el texto ya escrito."
herramientas: ["Export de palabras clave y anuncios", "Texto de la landing", "Google Ads", "Informe de términos de búsqueda"]
preguntas:
  - p: "¿Qué es la relevancia entre anuncio y landing en Google Ads?"
    r: "Es que lo que busca la persona, lo que promete el anuncio y lo que encuentra al llegar sean la misma cosa. No es repetir la keyword en todas partes: es que reconozca en tres segundos lo que acaba de buscar y que la acción que se le pide sea la que el anuncio le anunció."
  - p: "¿Hace falta cambiar la landing o basta con el anuncio?"
    r: "Depende de dónde se parta la cadena. La skill lo clasifica: a veces solo hay que cambiar la URL de destino a una página que ya existe, que es lo más barato; a veces la página es correcta y solo falla su primer bloque; y a veces la keyword no debería estar ahí."
  - p: "¿Sirve si todas mis campañas van a la home?"
    r: "Sirve, y además ese suele ser el hallazgo principal. La skill cuenta cuántos grupos comparten destino y ordena qué páginas crear o qué URLs reasignar primero según el coste que mueve cada una."
  - p: "¿En qué se diferencia de una auditoría de landing?"
    r: "Una auditoría de landing juzga la página por sí sola. Esta skill la juzga contra la consulta que paga el clic y contra el anuncio que la trajo, así que la misma página puede estar bien para un grupo y romper la cadena para otro."
---

Esta skill compara tres cosas que casi nunca se miran juntas: la palabra clave por la que pagas, el texto del anuncio que la sirve y lo que de verdad pone la página de destino. Para mejorar la relevancia entre el anuncio y la landing en Google Ads no basta con revisar cada pieza por separado, porque el problema casi siempre está en el salto de una a otra: la cadena se rompe en un punto concreto y hay que saber en cuál antes de tocar nada.

Compensa cuando una campaña trae clics a buen precio y no convierte, cuando heredas una cuenta donde todo apunta a la home, o cuando hay que decidir si el arreglo es reescribir anuncios, reasignar URLs o pedirle una página nueva a otro equipo.

## Para qué sirve

Lo que suele pasar cuando se hace a mano es que cada pieza se revisa en su propia pestaña. El responsable de paid mira el anuncio, ve que el titular lleva la keyword y da el eslabón por bueno. El de web mira la landing, ve que está bien escrita y da el suyo por bueno. Las dos revisiones pueden salir limpias y la cadena seguir rota, porque nadie ha hecho la única comprobación que importa: lo que busca la persona, lo que le prometes y lo que se encuentra al llegar.

El fallo más caro en B2B no es el de vocabulario obvio, sino el de nombre. La empresa llama a su producto con una categoría propia, el mercado lo busca de otra forma, y la página entera está escrita en el idioma de dentro. Nadie lo detecta porque dentro todo el mundo lo entiende.

Los otros dos que más dinero queman son la promesa inflada, un anuncio que ofrece una condición que la página no repite ni cumple, y la acción incoherente, un anuncio que ofrece ver precios y una página cuyo único camino es un formulario largo. En los dos casos la página habla del mismo tema, así que a simple vista parece relevante. Con un prompt suelto sale lo de siempre: mete la keyword en el H1 y alinea el mensaje. Eso no dice qué pieza se toca ni cuál se deja quieta.

## Cómo trabaja

El orden evita gastar esfuerzo donde no hay dinero. Primero monta la cadena y cuenta: cuántas URLs hay por grupo, cuántos grupos caen en la misma página y cuántos temas distintos conviven en un grupo. Esa foto ya ordena el trabajo, y prioriza por coste, no por número de keywords.

Después escribe qué pide cada consulta y clasifica su intención. Es el paso que separa un problema de relevancia de uno que no lo es: si la consulta es de empleo, de plantillas gratis o de un particular cuando vendes a empresas, no hay copy que lo arregle y la acción es una negativa.

Solo entonces compara, y compara en tres planos separados: las palabras, la promesa con sus condiciones, y la acción que se pide con lo que cuesta. Mantenerlos separados es lo que permite nombrar el eslabón exacto y asignarlo a una pieza, en lugar de concluir que todo mejora un poco. El cierre reparte por esfuerzo, entrega el texto propuesto de cada cambio y deja escrita la foto de partida, porque sin ese antes no se puede leer el resultado.

## Un ejemplo

```text
Usa la skill de coherencia entre keyword, anuncio y landing.

Adjunto el export de palabras clave de las dos campañas de
búsqueda del 1 de septiembre al 30 de noviembre, con clics,
coste y conversiones, y el export de anuncios con los
titulares, las descripciones y la URL final de cada grupo.
Te pego debajo el texto de las tres landings que usamos:
titular, primer bloque, botones y los campos del formulario.
La conversión es pedir una demo. Vendemos software de
gestión a constructoras de España.
```

Lo que devuelve es el mapa de la cadena por grupo, la tabla de tríos con las tres comprobaciones y el tipo de rotura de cada uno, la ficha de las roturas prioritarias con el cambio ya redactado, el plan ordenado por coste y esfuerzo, las negativas propuestas y lo que queda pendiente de comprobar.

## Cuándo no usarla

No la uses sin el texto de la landing delante: sin eso solo revisas media cadena y el resto son hipótesis. Tampoco con exports de pocos días o con tríos de dos clics, porque no hay nada que leer.

Si el problema es que las consultas que entran no son las tuyas, el arreglo empieza por [limpiar los términos de búsqueda](/skills/limpieza-terminos-busqueda-b2b) antes de tocar anuncios ni páginas. Si la conclusión es que hay que reescribir el juego entero de titulares y descripciones de un grupo, eso lo cubre [la skill de variantes de RSA](/skills/variantes-rsa-b2b). Y si lo que buscas es el diagnóstico completo de los componentes de puntuación de la cuenta, está en [mejorar el nivel de calidad en Google Ads](/blog/mejorar-nivel-calidad-google-ads).
