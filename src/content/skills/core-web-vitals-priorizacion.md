---
title: "Cómo mejorar Core Web Vitals paso a paso: skill por plantilla"
description: "Skill que agrupa por plantilla los fallos de Core Web Vitals de Search Console y PageSpeed, estima el tráfico en juego y prioriza los arreglos para desarrollo."
nombre: "Priorización de Core Web Vitals por plantilla"
tema: seo
pubDate: 2026-12-14
necesita:
  - "Informe de Core Web Vitals de Search Console o datos de CrUX"
  - "Resultados de PageSpeed Insights por URL"
  - "Clics orgánicos por URL de los últimos tres meses"
  - "CMS o framework y tipos de página de la web"
  - "Opcional: páginas que convierten y scripts de terceros"
entrega: "Un mapa de plantillas con el tráfico orgánico en juego y una lista de arreglos priorizada, con los cinco primeros redactados como tickets para desarrollo y un plan para validar cada cambio."
herramientas: ["Search Console Core Web Vitals", "PageSpeed Insights", "CrUX"]
preguntas:
  - p: "¿Por dónde empiezo a mejorar las Core Web Vitals?"
    r: "Por los datos de usuarios reales, no por la nota de PageSpeed. Mira qué plantillas fallan en campo, cuánto tráfico orgánico reciben y si la causa está en un componente compartido, porque ese arreglo suele resolver varias plantillas a la vez."
  - p: "¿Por qué Search Console dice que mis URLs están mal si PageSpeed me da buena nota?"
    r: "Porque miden cosas distintas. Search Console usa datos de visitas reales y la nota de PageSpeed sale de una carga simulada. Si no coinciden, manda el dato de campo, y la causa puede estar en interacciones o scripts que la prueba de laboratorio no reproduce."
  - p: "¿Subiré posiciones si arreglo las Core Web Vitals?"
    r: "No se puede prometer. La experiencia en la página es una señal entre muchas. La skill te dice cuánto tráfico llega hoy a páginas con mala experiencia, no cuánto vas a ganar."
  - p: "¿Cuánto tarda en verse la mejora en Search Console?"
    r: "Los datos de campo se acumulan durante semanas, así que la mejora no aparece al día siguiente. En laboratorio sí puedes comprobar el arreglo enseguida; la skill separa las dos validaciones."
---

Para mejorar las Core Web Vitals paso a paso, primero hay que saber qué plantilla falla con visitas reales y cuánto tráfico orgánico pasa por ella, y solo después mirar las recomendaciones de PageSpeed. Esta skill hace ese trabajo: lee el informe de Core Web Vitals de Search Console o los datos de CrUX, los cruza con PageSpeed Insights y tus clics orgánicos, agrupa las URLs por plantilla y te devuelve una lista de arreglos ordenada para que desarrollo sepa qué hacer primero.

Compensa cuando Search Console muestra cientos de URLs en rojo y no sabes si es un problema o cien, cuando el equipo técnico pide prioridades concretas antes de tocar nada, o cuando ya has arreglado cosas sueltas y el informe no se mueve.

## Para qué sirve

El informe de Core Web Vitals de Search Console te dice cuántas URLs fallan, no cuál es el arreglo que más tráfico salva. Y PageSpeed te da una lista larga de auditorías por URL, sin decir cuáles se repiten en toda la web.

A mano se suele fallar de cuatro maneras. Se persigue la puntuación de laboratorio en vez de los datos de usuarios reales. Se trabaja URL por URL cuando la causa está en la plantilla o en un componente que comparten todas, como la cabecera o el banner de cookies. Se empieza por la página con peor nota aunque no reciba visitas desde Google. Y se mezclan móvil y escritorio, que suelen tener problemas distintos.

Con un prompt suelto obtienes una explicación correcta de LCP, INP y CLS y una lista de buenas prácticas, pero sin tus plantillas, sin tu tráfico y sin dueño para cada tarea.

## Cómo trabaja

La skill sigue seis pasos y el orden importa:

1. Separa los datos de campo de los de laboratorio y el dato de URL del dato de origen. Es lo que decide si hay un problema real.
2. Asigna cada URL a una plantilla con reglas escritas, y comprueba si el fallo es de toda la plantilla o de unas pocas páginas con algo en común.
3. Busca la causa de cada métrica en las auditorías de laboratorio de URLs representativas. Si campo y laboratorio no cuadran, lo marca como causa sin confirmar en vez de inventarla.
4. Calcula el tráfico orgánico en juego por plantilla y le añade el peso de negocio: no vale lo mismo una página de servicio que un artículo antiguo.
5. Traduce cada causa en un arreglo concreto con esfuerzo y con quién lo decide, porque quitar un píxel o retrasar el chat lo ejecuta desarrollo pero lo decide marketing.
6. Ordena primero los componentes compartidos, luego las plantillas con más tráfico y valor, y define cómo validar cada cambio.

Si lo que te preocupa es la conversión más que el tráfico orgánico, la skill de [impacto de la velocidad en la conversión](/skills/velocidad-y-conversion) cruza PageSpeed con GA4 en lugar de con Search Console.

## Un ejemplo

```text
Usa la skill de priorización de Core Web Vitals por plantilla.

Te pego el export del informe de Core Web Vitals de Search
Console en móvil y escritorio, los resultados de PageSpeed
de 12 URLs (home, tres de servicios, cinco del blog, dos
casos y la página de contacto) y el export de páginas de
Search Console de los últimos tres meses por dispositivo.

La web está en WordPress con un tema a medida. Cargamos
chat, el píxel de LinkedIn, un mapa de calor y el banner
de cookies. Las páginas de servicio y contacto son las que
generan leads.
```

Devuelve un veredicto corto sobre si hay un problema real y en qué dispositivo, un mapa de plantillas con la métrica que falla y el tráfico en juego, y una tabla de arreglos priorizada con esfuerzo, confianza y criterio de hecho. Los cinco primeros arreglos vienen redactados como tickets para desarrollo, con URLs de prueba. Al final, lo que se deja fuera a propósito, cómo validar cada cambio y lo que queda pendiente de comprobar, como si un plugin concreto permite retrasar un script.

## Cuándo no usarla

Si tus URLs ya están en buen estado con datos reales, no hay nada que priorizar aquí: la skill lo dirá y no rellenará una lista para aparentar trabajo.

Con muy poco tráfico, Search Console y CrUX no tendrán datos de campo por URL y solo quedará el laboratorio. La skill sigue siendo útil para encontrar causas, pero no para saber a cuánta gente afectan.

No es una auditoría técnica completa: no revisa indexación, rastreo ni enlaces rotos. Para eso tienes la guía de [auditoría SEO técnica](/blog/auditoria-seo-tecnica) y la skill de [auditoría técnica desde export de crawl](/skills/auditoria-tecnica-crawl). Y no sustituye a quien mantiene la web: dice qué arreglar y en qué orden, pero cómo se hace en tu CMS hay que comprobarlo ahí.
