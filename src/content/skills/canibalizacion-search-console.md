---
title: "Skill para detectar canibalización de keywords en Search Console"
description: "Cómo detectar canibalización de keywords con un export de Search Console: una skill que encuentra pares de URLs que compiten y decide qué hacer con cada uno."
nombre: "Canibalización de keywords con Search Console"
tema: seo
pubDate: 2026-12-01
necesita:
  - "Export de Search Console con consulta y página en la misma fila"
  - "Un periodo de tres a seis meses"
  - "El mismo export de un periodo anterior, si lo tienes"
  - "Qué URLs son comerciales y qué URLs son de blog"
entrega: "La tabla de pares de URLs que compiten por la misma consulta, con una decisión por par (consolidar, redirigir, reenfocar, cambiar el enlazado interno o no tocar), el mapa de redirecciones y qué medir después."
herramientas: ["Google Search Console", "Export CSV de consultas y páginas", "Hoja de cálculo"]
preguntas:
  - p: "¿Se puede detectar canibalización solo con el informe de consultas de Search Console?"
    r: "No. Con el export de consultas por un lado y el de páginas por otro no sabes qué consulta trae cada página, que es justo el dato que hace falta. Necesitas las dos dimensiones en la misma fila, vía API o conector de Looker Studio, o revisar consulta a consulta filtrando en el informe de rendimiento."
  - p: "¿Cuántas impresiones hacen falta para que un par merezca la pena?"
    r: "La skill descarta por defecto las consultas con menos de 100 impresiones en el periodo y las URLs con menos del 5% de las impresiones de su consulta. En sitios pequeños baja el umbral, pero lo deja escrito en la entrega para que sepas con qué criterio se filtró."
  - p: "¿Siempre hay que fusionar y redirigir?"
    r: "No, y es el error más caro. La skill recorre las opciones de la más barata a la más irreversible: primero el enlazado interno, luego reenfocar una de las dos páginas, y solo después consolidar con un 301. Si cada URL trae clics por consultas principales distintas, recomienda no tocarlas."
  - p: "¿Cada cuánto conviene pasarla?"
    r: "Dos veces al año y después de publicar un bloque de contenido nuevo. Guarda el export de cada pasada: el periodo anterior es lo que permite confirmar la canibalización por alternancia en la siguiente revisión."
---

Esta skill detecta canibalización de keywords a partir de un export de Google Search Console con consulta y página en la misma fila, y devuelve qué hacer con cada par de URLs que compite. No se queda en la lista de sospechosos: descarta los falsos positivos, confirma los casos reales y decide cuál consolidar, cuál redirigir, cuál reenfocar y cuál dejar en paz.

Compensa cuando tienes un blog con años de contenido, varias personas han escrito sobre lo mismo y notas que hay consultas en las que el sitio no acaba de despegar sin saber por qué.

## Para qué sirve

El problema de la canibalización es que casi todo lo que parece canibalización no lo es. Dos páginas que mencionan la misma palabra no compiten. Lo que compite son dos páginas que responden a la misma intención, y eso solo se ve cruzando consultas con páginas.

Hecho a mano, la revisión se cae por dos sitios. El primero es el dato: la gente exporta las consultas y las páginas por separado, con lo que nunca sabe qué consulta trae cada URL y acaba decidiendo por intuición. El segundo es el sesgo de acción: al encontrar dos artículos parecidos, el reflejo es fusionarlos y redirigir, que es la operación más cara y la única irreversible de la lista.

Con un prompt suelto pasa algo peor: el asistente recibe un CSV grande, mira títulos, dice que seis páginas se canibalizan y propone borrar cuatro. Sin umbrales, sin reparto de impresiones y sin distinguir intención, eso es una lista de destrozos. Si quieres el contexto completo del problema, está en [canibalización de keywords: cómo detectarla y arreglarla](/blog/canibalizacion-de-keywords).

## Cómo trabaja

El orden es lo que evita los errores caros.

Primero limpia: normaliza URLs, separa idiomas y aparta las consultas de marca. Después filtra por volumen, porque trabajar con el export entero genera cientos de falsos positivos.

Luego mide el reparto de impresiones de cada par. Si una URL se lleva el 80% o más de la consulta, no hay canibalización, hay una página del tema y otra que lo roza. Lo que importa son los repartos parejos.

Solo entonces entra el criterio: compara la consulta principal de cada URL para separar misma consulta de misma intención, y compara dos periodos para ver si Google alterna entre las dos, que es la prueba más fuerte que existe.

Y al final decide, de lo más barato a lo irreversible: enlazado interno, reenfocar, consolidar con 301, canonical o no tocar nada. Así, cuando llegas a la redirección, ya sabes que hace falta.

## Un ejemplo

```text
Usa la skill de canibalización con Search Console.

Adjunto el export de Search Console de los últimos 6 meses con
consulta y página, y el de los 6 meses anteriores. El dominio es
ejemplo.com, vendemos software de gestión de almacén a empresas
industriales. Las URLs comerciales son /producto y /precios, el
resto es blog.
```

Lo que devuelve es una tabla de pares confirmados con sus cifras y la cuota de la URL dominante, una tabla de decisiones con la acción y el dato que la justifica, las fichas de reenfoque con el nuevo title y los H2 a cambiar, el mapa de redirecciones, la lista de enlaces internos a corregir y, muy importante, los pares descartados con el motivo. Esa última sección es la que evita que dentro de tres meses alguien vuelva a proponer borrar lo mismo.

## Cuándo no usarla

Si el sitio tiene poco tráfico orgánico, no hay datos con los que decidir: la skill lo va a decir y tendrás que trabajar por intención, abriendo las páginas. Si el solape viene de parámetros, paginación o hreflang, el problema es técnico y se resuelve en [una auditoría SEO técnica](/blog/auditoria-seo-tecnica), no consolidando contenido. Y si lo que quieres es decidir qué escribir a partir de ahora, lo que necesitas es un brief que compruebe el solape antes de publicar, no una limpieza a posteriori: para eso está el [brief SEO B2B](/blog/skill-seo-para-ia).
