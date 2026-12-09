---
title: "Plantilla de landing page por sector: skill de variantes"
description: "Skill que adapta tu landing base a cada sector, tamaño de empresa o rol: decide qué segmentos merecen variante, qué cambia en cada una y qué se mantiene."
nombre: "Variantes de landing por sector o cuenta"
tema: cro
pubDate: 2026-12-09
necesita:
  - "La landing base completa, con su URL y todos sus bloques"
  - "La lista de segmentos: sectores, tamaños, roles o cuentas"
  - "Qué vendes, a quién y quién decide"
  - "De dónde llega el tráfico a cada variante"
  - "Quién mantiene las páginas y en qué gestor de contenidos"
entrega: "La tabla de decisión de qué segmentos merecen variante, el despiece de la base en bloques fijos y variables, las variantes escritas bloque a bloque, la tabla de qué cambia en cada una, el mapa de URLs e indexación y el plan de medición y mantenimiento."
herramientas: ["landing base", "lista de segmentos", "CRM", "gestor de contenidos"]
preguntas:
  - p: "¿Cuántas variantes de una landing conviene tener?"
    r: "Las que el equipo pueda mantener actualizadas cuando cambie el precio, la oferta o la prueba. La skill descarta primero los segmentos cuyo mensaje no cambia de verdad y luego ordena el resto por prioridad, en vez de generar una página por cada entrada de la lista."
  - p: "¿Las landings por sector perjudican al SEO?"
    r: "Pueden hacerlo si quedan varias páginas casi idénticas e indexables compitiendo por lo mismo. La skill separa las variantes de campaña, que llevan canónica a la base o no se indexan, de las páginas de sector, que solo se publican si hay búsqueda real y contenido propio."
  - p: "¿Qué hago si no tengo ningún cliente de ese sector?"
    r: "Se escribe la variante igual, pero con la prueba general de la página base y el hueco marcado. La skill no inventa casos ni logos: ordena las alternativas, desde el cliente del mismo sector hasta el caso de un sector parecido, y dice qué pedir y a quién."
  - p: "¿Sirve para páginas de cuenta única en una campaña ABM?"
    r: "Sí, con límites. Solo recomienda página por cuenta cuando ya hay conversación o campaña dedicada, y obliga a usar información pública o lo ya hablado con esa cuenta, nunca datos internos del CRM."
---

Esta skill convierte una landing que ya tienes en versiones adaptadas a cada sector, tamaño de empresa, rol o cuenta, usando tu lista de segmentos. Una plantilla de landing page por sector no es cambiar el titular y poner el nombre del sector: lo que cambia de verdad es el bloque de problema, el vocabulario y la objeción, y lo que tiene que quedarse igual es el precio, el funcionamiento y la prueba que ya tienes.

Devuelve la decisión de qué segmentos merecen variante y cuáles no, el despiece de la página base en bloques fijos y bloques intercambiables, cada variante escrita, la tabla de qué cambia en cada una y el mapa de URLs, medición y mantenimiento.

## Para qué sirve

El caso típico: ventas pide una landing para industria, otra para servicios profesionales y otra para retail, porque "el mensaje no les llega igual". Tiene razón a medias. En algunos segmentos cambia el disparador, las palabras y lo que les frena, y ahí la página genérica pierde a la gente en los primeros diez segundos. En otros no cambia nada relevante y la variante solo añade trabajo.

Hecho a mano se rompe por tres sitios. El primero, la variante cosmética: se mete "para empresas de logística" en el titular y se cambia el logo de la cabecera, y la página sigue hablando de lo mismo con las mismas palabras. El segundo, el banco de páginas finas: quince URLs casi iguales, indexadas, compitiendo entre ellas en el buscador. El tercero, el mantenimiento: cambia el precio en la base y cuatro variantes se quedan con el anterior durante meses.

Con un prompt suelto aparece un cuarto problema, el peor: el modelo rellena los huecos. Inventa el caso de un cliente del sector, una normativa que suena plausible y una cifra de ahorro que nadie puede sostener en la primera llamada.

## Cómo trabaja

El orden va de descartar a escribir, no al revés.

Primero decide qué segmentos merecen variante, con tres comprobaciones: si el disparador es distinto, si el vocabulario es distinto y si la objeción es distinta. Con dos o tres, variante completa. Con una, un bloque variable dentro de la página base. Con ninguna, una sola página. Así no escribes diez versiones de lo mismo.

Después despieza la base en bloques fijos, variables y bloqueados, para que el precio, las condiciones y los textos legales no se muevan entre versiones. Solo entonces rellena la ficha de cada segmento y escribe, manteniendo la misma estructura en todas: cambia el contenido, nunca el orden, porque si el orden cambia ya no se puede reutilizar la maqueta ni comparar nada.

Al final vienen las decisiones que suelen olvidarse: si cada variante es de campaña o página de sector, con lo que eso implica para la indexación, cómo se identifica el segmento en el CRM y qué bloques hay que propagar cuando algo cambie en la base.

## Un ejemplo

```text
Usa la skill de variantes de landing por sector.

Te pego la landing base entera con su URL. Vendemos
software de gestión de mantenimiento a empresas de 50 a
500 empleados en España.

Los segmentos son: industria alimentaria, instalaciones
deportivas, gestión de edificios y cadenas de retail.
Además queremos una versión para director financiero
frente a jefe de mantenimiento.

El tráfico viene de LinkedIn Ads con listas de empresas
y de una secuencia de outbound. Te paso el export de
operaciones ganadas del CRM con el sector de cada una.
La web la mantiene una persona de marketing en WordPress.
```

Devuelve el veredicto, la tabla de decisión por segmento, el despiece de la base, las fichas, los bloques reescritos de cada variante, la tabla de cambios y el mapa de URLs y mantenimiento. Si todavía no tienes definidos los mensajes por segmento, antes encaja la [propuesta de valor por segmento y rol](/skills/propuesta-valor-por-segmento); y si la lista de cuentas es la que va a alimentar las campañas, se prepara con las [listas de empresas para campañas ABM](/skills/listas-abm-para-paid-social).

## Cuándo no usarla

No escribe la landing original. Si la página base no existe o es un borrador, no hay nada que adaptar: primero se escribe esa.

No sustituye a un diagnóstico. Si la base lleva meses en marcha y convierte mal, multiplicar sus versiones multiplica el problema. Antes conviene la [auditoría heurística de landing B2B](/skills/auditoria-landing-b2b).

Y no resuelve un posicionamiento que no está decidido. Si no sabes todavía qué segmentos son tu cliente ideal, las variantes solo reparten el mismo mensaje confuso en más páginas.
