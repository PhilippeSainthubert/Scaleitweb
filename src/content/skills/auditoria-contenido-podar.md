---
title: "Skill para hacer una auditoría de contenido y eliminar páginas"
description: "Cómo hacer una auditoría de contenido para eliminar páginas: una skill que clasifica cada URL en mantener, actualizar, fusionar o eliminar con tus datos."
nombre: "Auditoría de contenido para podar o fusionar"
tema: seo
pubDate: 2026-12-12
necesita:
  - "Export de crawl con todas las URLs del sitio"
  - "Search Console por página, últimos 12 meses"
  - "GA4 por página de destino, con eventos clave"
  - "Qué vende la empresa y qué secciones son comerciales"
  - "El periodo anterior y los enlaces externos, si los tienes"
entrega: "Una tabla con la decisión de cada URL (mantener, actualizar, fusionar o eliminar), el motivo y su confianza, los grupos de fusión, el mapa de redirecciones y un plan de ejecución por lotes con qué medir."
herramientas: ["Google Search Console", "GA4", "Export de crawl", "Hoja de cálculo"]
preguntas:
  - p: "¿Hay que eliminar las páginas que no tienen tráfico?"
    r: "No siempre. Una página sin clics puede traer conversiones, recibir enlaces de otras webs o tratar un tema que tu cliente busca aunque aún no posicione. La skill solo propone eliminar cuando no hay tráfico, ni conversiones, ni enlaces externos, ni relación con lo que vendes."
  - p: "¿Es mejor eliminar, redirigir o poner noindex?"
    r: "Si la página tiene enlaces externos o algo de tráfico y existe otra equivalente, redirige con 301 a esa. Si no hay equivalente, deja que devuelva 410 o 404. El noindex no sirve para podar: la página sigue ahí, sigue consumiendo enlazado interno y no traslada nada a otra URL."
  - p: "¿Qué periodo de datos hace falta?"
    r: "Doce meses como mínimo, para que la estacionalidad no te haga borrar algo que solo tiene tráfico en una época del año. Con los doce meses anteriores, además, la skill puede distinguir una página que cae de una que siempre fue floja."
  - p: "¿En qué se diferencia de la skill de canibalización?"
    r: "La de canibalización estudia a fondo pares de URLs que compiten por la misma consulta. Esta recorre todo el contenido del sitio y decide el destino de cada página; cuando encuentra un conflicto grave entre dos URLs, lo señala para analizarlo con la otra."
---

Una auditoría de contenido para eliminar páginas consiste en decidir, URL por URL, cuáles se mantienen, cuáles se actualizan, cuáles se fusionan con otra y cuáles se borran, con datos de tráfico, conversiones y solapamiento. Esta skill hace ese trabajo con el export de tu crawler, Search Console y GA4 de los últimos doce meses, y devuelve la decisión de cada página con su motivo y el plan para ejecutarla sin romper nada.

Compensa cuando el blog tiene años de artículos acumulados, nadie sabe cuántos siguen sirviendo y hay temas tratados tres veces por tres personas distintas.

## Para qué sirve

El problema no es encontrar páginas con poco tráfico: eso lo da cualquier informe. El problema es decidir qué hacer con ellas sin borrar lo que no se ve en ese informe. Un artículo con veinte clics al año puede ser la página por la que entran los leads que acaban firmando, o la que recibe el único enlace de un medio del sector.

Hecho a mano, la auditoría suele fallar de tres formas. Se ordena por clics y se corta por abajo, sin mirar conversiones ni enlaces externos. Se juzga con un mes de datos, y se borra contenido estacional. Y se redirige todo lo eliminado a la home, que para el buscador es casi lo mismo que borrarlo.

Con un prompt suelto, el asistente recibe tres CSV que no casan entre sí (GA4 da rutas, Search Console URLs completas), cruza mal, inventa umbrales y propone eliminar la mitad del blog por "contenido escaso". Sin reglas fijas y sin marcar lo que es hipótesis, el resultado parece riguroso y no lo es.

## Cómo trabaja

Primero arma el inventario: normaliza las URLs para que las tres fuentes casen y saca del análisis lo que no se poda con esta lógica, como páginas de servicio, legales, URLs no indexables o artículos de menos de seis meses. Lo técnico va a una [auditoría técnica desde el export de crawl](/skills/auditoria-tecnica-crawl), no aquí.

Después construye una ficha por URL: clics, tendencia frente al año anterior, posición, eventos clave, dominios de referencia, enlaces internos y relación del tema con lo que vende la empresa. Los umbrales salen de la distribución del propio sitio, no de una cifra universal, y quedan escritos en la entrega.

Luego busca solapamientos: grupos de páginas que responden a la misma intención, no que comparten palabras. Con el export de consulta y página lo mide; sin él, lo marca como hipótesis. Si un par compite de forma seria, lo deriva al análisis de [canibalización con Search Console](/skills/canibalizacion-search-console).

Solo entonces decide, aplicando reglas en un orden fijo: lo que convierte nunca se elimina, lo que solapa se fusiona en la URL más fuerte, lo que va bien se mantiene, lo que cae o tiene datos caducados se actualiza, y solo lo que no aporta nada por ningún lado se elimina. Ese orden protege primero lo que tiene valor y deja la decisión irreversible para el final.

Cierra con un control de cordura (si sale más de un 40% de eliminaciones, algo está mal calibrado) y un plan por lotes con fecha, para poder medir el efecto de cada uno.

## Un ejemplo

```text
Usa la skill de auditoría de contenido para podar o fusionar.

Adjunto el crawl del sitio, Search Console por página de los
últimos 12 meses y de los 12 anteriores, y GA4 por página de
destino con eventos clave. Vendemos software de nóminas a
asesorías y pymes. Lo comercial está en /producto, /precios y
/asesorias. El blog tiene unos 300 artículos desde 2018.
```

Devuelve un resumen con el reparto de decisiones y los umbrales usados, la tabla completa de URLs con decisión, motivo y confianza (en CSV si son muchas), los grupos de fusión con qué sección aporta cada artículo, el mapa de redirecciones con origen, destino y tipo, y el plan por lotes con qué medir a las 4 y 12 semanas. Termina con lo que quedó fuera de alcance y lo pendiente de verificar, como los solapamientos detectados solo por títulos.

Las páginas marcadas como "actualizar" se trabajan una a una después, por ejemplo con la skill de [actualización de un artículo antiguo](/skills/actualizar-articulo-antiguo).

## Cuándo no usarla

Si el sitio tiene pocas decenas de páginas o muy poco tráfico orgánico, los datos no dan para decidir y es más rápido revisarlas a mano. Si el tráfico ha caído de golpe, primero hay que entender por qué: podar en mitad de un problema técnico o de indexación lo empeora. Tampoco sirve para páginas de servicio o de producto, que se deciden por negocio y no por clics. Y la skill no ejecuta nada: las redirecciones, los cambios de enlaces internos y la reescritura los tiene que hacer alguien con acceso al sitio.
