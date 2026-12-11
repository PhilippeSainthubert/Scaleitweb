---
title: "Cómo crear páginas por sector sin contenido duplicado: skill"
description: "Skill que decide qué páginas por sector y caso de uso crear en tu web B2B, con su keyword y el contenido único de cada una, sin páginas duplicadas."
nombre: "Plan de páginas por sector y caso de uso"
tema: seo
pubDate: 2026-12-11
necesita:
  - "Qué vendes y a quién"
  - "Listado de sectores con número de clientes"
  - "Casos de uso que resuelve el producto o servicio"
  - "Export de keywords o consultas de Search Console"
  - "Sitemap XML o lista de URLs"
entrega: "La tabla de candidatos con su decisión (crear, sección en hub, ampliar, esperar o descartar), una ficha por página con keyword, bloques únicos y prueba, el mapa de arquitectura y enlazado y lo que queda pendiente de verificar."
herramientas: ["listado de sectores y clientes", "export de keywords", "Search Console", "sitemap XML"]
preguntas:
  - p: "¿Cuántas páginas sectoriales debería tener una web B2B?"
    r: "Tantas como sectores tengan algo propio que decir y una búsqueda que las justifique, que suelen ser bastantes menos que los sectores de la lista. La skill descarta primero y solo propone página donde hay contenido que no cabe en la página general."
  - p: "¿Las páginas por sector se consideran contenido duplicado?"
    r: "Lo son cuando el texto es el mismo con el nombre del sector cambiado. Si cada página tiene un problema, un proceso, unos requisitos y una prueba propios, ya no es la misma página, y por eso la skill aplica la prueba del cambio de nombre a cada candidato."
  - p: "¿Qué hago si un sector tiene búsquedas pero no tengo clientes en él?"
    r: "La skill lo marca como 'esperar': hay demanda, pero sin prueba propia la página acaba siendo genérica. Se crea cuando haya un caso o, mientras tanto, el sector va como sección dentro de la página hub."
---

Para crear páginas por sector sin contenido duplicado, cada página tiene que decir algo que la página general no dice: el problema de ese sector en sus palabras, su forma de trabajar, sus requisitos y un cliente que lo demuestre. Esta skill parte de tu listado de sectores, tu export de keywords y tu sitemap, y decide qué páginas sectoriales y por caso de uso merece la pena crear, con qué keyword y con qué contenido único cada una.

Compensa cuando tienes una lista larga de sectores atendidos, alguien ha propuesto "una página por industria" y nadie ha mirado si hay búsqueda o algo diferente que contar en cada una.

## Para qué sirve

El encargo típico llega así: la empresa trabaja con clientes de diez sectores y quiere diez páginas. Se escribe una, se duplica nueve veces y se cambia el nombre del sector en el titular, en dos párrafos y en la meta description. El resultado es un bloque de páginas finas que compiten entre sí, no aportan nada al comprador y que, en el mejor de los casos, el buscador ignora.

Hecho a mano, los fallos se repiten. Se crea una página por cada fila de la lista de sectores, sin mirar si alguien busca ese sector junto al servicio. Se cruzan sectores con casos de uso y salen combinaciones que nadie va a mantener. Y se pisan páginas que ya existen: la página de "gestión de inventario para retail" termina compitiendo con la de servicio de gestión de inventario.

Con un prompt suelto sale algo peor: el modelo rellena cada página con retos del sector genéricos, una normativa que suena verosímil y una cifra de mejora sin fuente. Todo parece específico y nada lo es.

## Cómo trabaja

El orden va de descartar a escribir.

Primero junta los candidatos, fusiona sinónimos y separa sectores (quién es el cliente) de casos de uso (qué trabajo resuelve). Después busca demanda en tu export y en Search Console, sin inventar volúmenes, y comprueba en los resultados de búsqueda si el buscador trata el sector como una intención distinta o enseña las mismas páginas genéricas.

El paso que más decide es la prueba del contenido único: cuenta si el candidato tiene un problema propio, un proceso distinto, requisitos propios, prueba propia y objeciones distintas. Con tres o más, y al menos uno de ellos difícil de copiar, va página. Con menos, va como sección de una página hub o se descarta. Encima, la prueba del cambio de nombre: si cambias el sector por otro y el texto sigue sirviendo, la página no es única.

Luego cruza cada candidato con el sitemap para no canibalizar páginas existentes, prioriza por peso del sector en el negocio, prueba disponible y demanda, y define los hubs, las URLs y el enlazado. Si quieres el detalle de cómo se resuelven los solapes, está en [canibalización de keywords: cómo detectarla y arreglarla](/blog/canibalizacion-de-keywords).

Ese orden existe porque el volumen engaña: un sector con búsquedas y ningún cliente produce una página que no convence a nadie, y uno con muchos clientes y un caso publicable puede ser la mejor página del sitio aunque la herramienta marque poca demanda.

## Un ejemplo

```text
Usa la skill de plan de páginas por sector y caso de uso.

Somos una consultora de ciberseguridad para empresas de 50 a
1.000 empleados en España. Te paso:
- La lista de sectores con número de clientes: industria,
  sanidad privada, despachos profesionales, retail, educación,
  logística y administración pública.
- Los casos de uso: auditoría de cumplimiento, respuesta a
  incidentes, formación de empleados y pentesting.
- El export de keywords de nuestra herramienta SEO.
- El sitemap del sitio.
Tenemos casos publicables en industria y despachos.
```

Devuelve el veredicto con cuántas páginas crear y cuántos candidatos descartar, la tabla de candidatos con demanda, puntuación de contenido único y decisión, una ficha por página con keyword, title, bloques únicos y prueba, el mapa de hubs y enlaces, y la lista de lo pendiente de verificar, como la normativa de cada sector que el equipo tiene que confirmar. Es un resultado ilustrativo: los números salen de tus datos, no de la skill.

Una vez decidido el plan, cada página se escribe a partir de su ficha; si además necesitas versiones de una landing para campañas de pago por sector, eso lo cubre la skill de [variantes de landing por sector o cuenta](/skills/landing-por-sector-abm).

## Cuándo no usarla

No sirve para diseñar toda la arquitectura del sitio: trabaja sobre la capa de sectores y casos de uso. Si la web aún no tiene clara su estructura de servicios, empieza por la [arquitectura y silos de una web B2B](/skills/arquitectura-web-b2b).

No redacta las páginas. Entrega las fichas para que alguien las escriba con la información del equipo.

Y no sustituye a la información que solo tiene tu empresa. Si no hay clientes, casos ni conocimiento real de ningún sector, la skill lo dirá: la recomendación honesta será una sola página general bien hecha.
