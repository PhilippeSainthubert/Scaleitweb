---
title: "Skill para limpiar los términos de búsqueda de Google Ads con IA"
description: "Cómo limpiar el informe de términos de búsqueda de Google Ads con IA: una skill que clasifica cada término y devuelve las negativas con su nivel."
nombre: "Limpieza de términos de búsqueda B2B"
tema: google-ads
pubDate: 2026-12-01
necesita:
  - "Export del informe de términos de búsqueda con clics, coste y conversiones"
  - "Un periodo de 30 a 90 días"
  - "Qué vende la empresa, a quién y qué cuenta como conversión buena"
  - "Lo que no vendéis aunque se parezca"
  - "Nombres de marca y de competidores, y las negativas que ya existen"
entrega: "El export clasificado en comercial, informacional, empleo, académico, competencia y fuera de tema, con el reparto del coste por categoría y las fichas de negativas con su texto, su concordancia y el nivel al que se aplican."
herramientas: ["Informe de términos de búsqueda", "Hoja de cálculo"]
preguntas:
  - p: "¿Cada cuánto hay que limpiar los términos de búsqueda?"
    r: "Semanal mientras una campaña es nueva y está aprendiendo, y mensual cuando ya es estable. Lo que no funciona es hacerlo una vez al año: los términos nuevos aparecen todas las semanas y el gasto irrelevante se acumula sin que nadie lo vea."
  - p: "¿Puedo poner las negativas en concordancia amplia y ahorrarme trabajo?"
    r: "Es la forma más rápida de matar tráfico que funcionaba. La skill solo propone una negativa de frase o amplia cuando puede listar, contra tu propio export, qué términos dejarían de servirse y cuántas conversiones caen con ellos. Si cae alguna, baja a exacta."
  - p: "¿Y si un término que parece informacional ha convertido?"
    r: "No se excluye. Se marca y se pregunta. En B2B hay consultas de aprendizaje que acaban en demo porque el comprador empieza buscando cómo se hace algo antes de buscar a quién contratarlo."
  - p: "¿Sirve para campañas Performance Max o de anuncios dinámicos?"
    r: "La clasificación sirve igual, pero ahí no eliges keywords: solo puedes excluir términos, y las opciones de exclusión funcionan distinto según el tipo de campaña. La skill lo marca y pide que se compruebe en la documentación oficial antes de aplicar nada."
---

Esta skill limpia el informe de términos de búsqueda de Google Ads clasificando cada consulta en comercial, informacional, empleo, académico, competencia o fuera de tema, y devuelve la lista de palabras clave negativas con su texto exacto, su concordancia y el nivel al que se aplica. No se queda en marcar lo malo: separa lo que es irrelevante de lo que es relevante pero no rinde, y dice qué conviene añadir como keyword en vez de excluir.

Compensa cuando la cuenta lleva meses funcionando con concordancia amplia, el presupuesto se agota antes de fin de mes y nadie ha vuelto a mirar el informe de términos desde que se lanzó.

## Para qué sirve

En B2B, buena parte del gasto se va en consultas que nunca iban a comprar nada. Alguien busca trabajo en tu sector, un estudiante busca apuntes, un particular busca la versión doméstica de lo que tú vendes a empresas. Son clics que se pagan igual y que, además, enseñan a la puja automática que ese tipo de tráfico es válido.

Hecho a mano, la revisión falla por dos sitios. El primero es el volumen: el informe trae miles de filas, se revisan las cincuenta primeras, se añaden cuatro negativas y se abandona. El segundo es el criterio: se clasifica por la keyword que activó el término y no por lo que escribió la persona, que es lo que de verdad estás pagando.

Con un prompt suelto suele salir algo peor todavía: una lista de negativas en amplia, sin nivel de aplicación y sin comprobar qué más bloquean. Un "gratis" en amplia se lleva por delante "prueba gratis" y "demo gratis", que es justo lo que querías. Y si el porcentaje de términos irrelevantes es alto, el problema tiene efecto en más sitios de los que parece: la relevancia también entra en [el nivel de calidad de la cuenta](/blog/mejorar-nivel-calidad-google-ads).

## Cómo trabaja

El orden es lo que hace que la lista sea aplicable y no un destrozo.

Primero normaliza y ordena por coste, y clasifica uno a uno los términos que acumulan el 80% del gasto. La cola es larguísima en cualquier cuenta B2B, pero el dinero está arriba.

Después clasifica por categorías, con señales concretas para cada una y un cubo de ambiguos que nunca se convierte en negativa. Y decide por categoría, no término a término: empleo y académico salen casi siempre, lo informacional depende de si hay campañas de captación temprana, y lo de competencia lo decide el usuario, no la skill.

Solo entonces confirma con los datos: nada que haya convertido entra en la lista, y lo que ha gastado sin convertir se prioriza contra el CPA objetivo. Luego convierte los términos en patrones, pero probando cada patrón contra el propio export para ver cuántas conversiones se llevaría por delante. Y al final asigna el nivel: lista compartida para lo que es falso en toda la cuenta, campaña para lo que solo molesta ahí, grupo solo para enrutar.

## Un ejemplo

```text
Usa la skill de limpieza de términos de búsqueda B2B.

Adjunto el export de términos de los últimos 60 días con
campaña, grupo, keyword, concordancia, clics, coste y
conversiones. Vendemos software de mantenimiento industrial
a fábricas de más de 50 empleados. Conversión buena: demo
solicitada. No vendemos formación ni versión para
particulares. Competidores: los tres que listo abajo.
```

Lo que devuelve es el reparto del coste por categoría (lo primero que suele sorprender), la tabla con cada término clasificado y su decisión, las fichas de negativas listas para aplicar con lo que bloquea cada una, las consultas comerciales que convendría añadir como keyword exacta, los ambiguos con la pregunta que hay que responder para decidirlos y las consultas informacionales que tienen más sentido fuera de paid.

## Cuándo no usarla

Si la cuenta tiene poco gasto acumulado, el informe no dará para decidir por rendimiento: se podrá clasificar por relevancia, y poco más. Si lo que ves es que un mismo término se lo reparten dos campañas, el problema no es que sea irrelevante sino a quién pertenece, y eso lo resuelve la [skill de canibalización de keywords entre campañas](/skills/canibalizacion-palabras-google-ads). Y si lo que buscas es el plan completo de mejora, esto es una pieza dentro de [un orden más amplio para optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b): limpiar términos no arregla una oferta que no interesa ni una landing que no convierte.
