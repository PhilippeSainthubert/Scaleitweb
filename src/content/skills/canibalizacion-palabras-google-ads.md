---
title: "Skill para detectar canibalización de palabras clave en Google Ads"
description: "Cómo detectar qué campañas y grupos de Google Ads compiten por la misma consulta: una skill que decide a quién asignarla y qué negativas poner."
nombre: "Canibalización de keywords entre campañas"
tema: google-ads
pubDate: 2026-12-01
necesita:
  - "Export del informe de términos de búsqueda con campaña y grupo en la fila"
  - "Export del informe de palabras clave"
  - "Un periodo de 30 a 90 días"
  - "Con qué criterio están separadas las campañas"
  - "Las landings y las negativas que ya existen, si las tienes"
entrega: "La tabla de términos de búsqueda que se reparten entre varias campañas, con el coste en juego, a qué campaña y grupo debe ir cada consulta y las fichas de negativas con su nivel, su concordancia y qué más bloquearían."
herramientas: ["Google Ads informe de palabras clave", "Informe de términos de búsqueda", "Hoja de cálculo"]
preguntas:
  - p: "¿La canibalización en Google Ads me sube el CPC por pujar contra mí mismo?"
    r: "No es ahí donde está el daño. Normalmente solo entra un anuncio tuyo en la subasta de una consulta. Lo que pierdes es otra cosa: se muestra el anuncio y la landing que no toca, lo paga el presupuesto que no toca y las conversiones de esa consulta se parten entre campañas, con lo que la puja automática aprende con menos datos."
  - p: "¿Basta con el informe de palabras clave para detectarlo?"
    r: "No. Con las keywords ves duplicados y solapes posibles, pero no sabes qué campaña se quedó cada consulta. Eso solo está en el informe de términos de búsqueda con la campaña y el grupo de anuncios en la misma fila."
  - p: "¿Qué negativa hay que poner, exacta o amplia?"
    r: "Para enrutar un término concreto, exacta. La skill solo propone negativas de frase o amplia cuando puede listar, contra tu propio export, qué términos dejarían de servirse, y esa lista va en la ficha."
  - p: "¿Y si el solape es con una campaña Performance Max o de anuncios dinámicos?"
    r: "La decisión se toma igual, por intención y por datos, pero ahí no eliges la keyword: solo puedes excluir el término en esa campaña. Las opciones de exclusión y la prioridad entre tipos de campaña han cambiado con el tiempo, así que conviene comprobarlas en la documentación oficial antes de ejecutar."
---

Esta skill detecta canibalización de palabras clave en Google Ads cruzando el informe de palabras clave con el de términos de búsqueda, y devuelve a qué campaña y grupo de anuncios debe ir cada consulta y qué negativas lo ejecutan. No se queda en la lista de keywords duplicadas: confirma con los términos de búsqueda qué campaña se está quedando cada consulta de verdad y cuánto cuesta el reparto.

Compensa cuando la cuenta ha crecido por capas, hay campañas que se lanzaron para probar y nadie sabe por qué un término aparece unas veces con un anuncio y otras con otro.

## Para qué sirve

El solape entre campañas no se nota en ninguna métrica del panel. No hay una alerta que diga "esta consulta la están sirviendo tres grupos". Lo que ves es un CPA que no mejora, una campaña que se come presupuesto que no era para ella y conversiones repartidas en trozos demasiado pequeños para que la puja automática aprenda.

Hecho a mano, la revisión se cae por dos sitios. El primero es el dato: se mira el listado de keywords, se detectan duplicados y se da por hecho que ahí está el problema, cuando muchos de esos duplicados no reciben ni una impresión y el solape real lo está provocando una keyword amplia de otra campaña. El segundo es la ejecución: se añade la negativa en los dos lados a la vez, el término desaparece de la cuenta y tres semanas después nadie relaciona la caída con aquel cambio.

Con un prompt suelto sale algo peor: una lista de negativas en concordancia amplia, sin nivel, sin comprobar qué más bloquean y sin mirar si chocan con keywords activas. Si lo que tienes delante es una cuenta que acabas de heredar, antes de esto conviene saber [dónde mirar en una cuenta de Google Ads heredada](/blog/auditar-cuenta-google-ads-heredada).

## Cómo trabaja

El orden es lo que evita el destrozo.

Primero normaliza y separa lo que no se discute: idiomas, países y consultas de marca, que van a su propio bloque.

Después mira el papel (keywords duplicadas y solapes por tipo de concordancia) pero lo trata como hipótesis, no como hallazgo. Lo que confirma es el informe de términos de búsqueda: cuántas campañas y grupos distintos sirvieron ese término, con qué reparto de impresiones y con qué coste cada uno. De ahí sale el dato que ordena todo lo demás, el coste en juego.

Luego aparta los solapes legítimos, que son más de los que parece: separación por región, por audiencia, por fase, o un test que está en marcha.

Y solo entonces decide, en este orden: intención y landing, marca contra genéricas, datos de conversión si hay volumen suficiente, y estructura. Al final escribe las negativas con nivel, concordancia y qué más bloquearían, dejando escrito en qué campaña no se toca nada.

## Un ejemplo

```text
Usa la skill de canibalización de keywords entre campañas.

Adjunto el export de términos de búsqueda de los últimos 90 días
con campaña, grupo, keyword y concordancia, y el export de
palabras clave. Vendemos software de gestión de almacén a
empresas industriales. Tenemos campaña de marca, dos de
genéricas por línea de producto, una de competencia y una
Performance Max. Conversión buena: solicitud de demo.
```

Lo que devuelve es la tabla de términos repartidos con el reparto y el coste de cada lado, la tabla de decisiones con un motivo por línea, las fichas de negativas listas para aplicar, las keywords duplicadas a pausar, las consultas que convendría añadir como exactas en el grupo que se las queda y la lista de descartados con su motivo. Esa última sección es la que evita que dentro de tres meses alguien vuelva a proponer excluir lo mismo.

## Cuándo no usarla

Si la cuenta tiene poco volumen, no hay reparto que medir: la skill lo va a decir y tocará trabajar por estructura, abriendo campañas y landings. Si lo que buscas es el plan completo de mejora de la cuenta, esto es solo una pieza: el orden en el que conviene tocar las cosas está en [cómo optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b). Y si el solape que te preocupa es entre páginas de tu web en resultados orgánicos, el problema y el método son otros: para eso está la [skill de canibalización con Search Console](/skills/canibalizacion-search-console).
