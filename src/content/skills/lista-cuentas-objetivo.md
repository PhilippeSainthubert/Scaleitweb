---
title: "Skill para hacer una lista de empresas para prospección en frío"
description: "Cómo hacer una lista de empresas para prospección en frío: una skill que convierte tu ICP en segmentos priorizados, filtros de búsqueda y un cupo semanal."
nombre: "Construir lista de cuentas objetivo"
tema: outbound
pubDate: 2026-12-01
necesita:
  - "El ICP con sus criterios y sus señales de descarte"
  - "Clientes actuales y operaciones ganadas y perdidas de los últimos 12 a 24 meses"
  - "Países, idiomas y territorios por comercial"
  - "Qué herramienta vas a usar y qué filtros tiene tu plan"
  - "Capacidad real: personas, toques diarios y duración de la secuencia"
  - "Exclusiones: clientes, oportunidades abiertas, perdidas recientes, partners y competidores"
entrega: "Un mapa de 6 a 12 segmentos priorizados en tres tramos, la ficha de filtros de cada segmento con su cadena booleana y sus exclusiones, la prueba de muestra con los falsos positivos corregidos, el cupo semanal calculado desde la capacidad del equipo y la estructura de la lista con sus reglas de deduplicación."
herramientas: ["LinkedIn Sales Navigator", "Bases de datos de empresas", "Export del CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántas cuentas debería tener la lista?"
    r: "Las que quepan en entre 8 y 12 semanas de trabajo real. La skill calcula el cupo semanal a partir de las personas que prospectan, los toques que sostienen al día y los toques que consume una cuenta en la secuencia. Una lista más larga que eso caduca antes de que la toques."
  - p: "¿Sirve si no tengo el ICP escrito?"
    r: "Sí, pero el resultado hereda la incertidumbre. La skill reconstruye un ICP mínimo con tus clientes actuales y lo marca como provisional en todo el documento. Si quieres una base sólida, primero conviene pasar por la skill de ICP."
  - p: "¿La skill busca las empresas por mí?"
    r: "No. Entrega los filtros, la cadena booleana y el procedimiento para que los apliques en tu herramienta con tu licencia. Nunca devuelve nombres de empresas inventados, y marca como sin verificar todo dato que venga del perfil autodeclarado de una compañía."
  - p: "¿Por qué hay que probar una muestra antes de extraer la lista entera?"
    r: "Porque el filtro casi nunca sale bien a la primera. Revisando 10 o 15 cuentas por segmento se ve si el criterio aproximado indica lo que creías. Si encajan menos de 7 de cada 10, el problema es el filtro, y corregirlo antes ahorra semanas de prospección a cuentas que no eran."
---

Esta skill convierte tu ICP en una lista de empresas lista para prospectar en frío: segmentos por vertical, tamaño y geografía, priorizados en tres tramos, con los filtros de búsqueda escritos para aplicarlos en Sales Navigator o en una base de datos de empresas y un cupo semanal ajustado a la capacidad real del equipo.

Compensa cuando el equipo prospecta a lo que sale en una búsqueda rápida, cuando la lista de 3.000 cuentas lleva meses sin tocarse, o cuando cada comercial trabaja un perfil distinto y nadie sabe qué segmento está funcionando.

## Para qué sirve

La lista es la mitad del resultado del outbound y es la parte a la que menos tiempo se dedica. Se abre la herramienta, se marcan tres filtros, se exportan todas las cuentas que salen y se empieza a escribir. A las seis semanas no hay forma de saber por qué no responde nadie, porque no hay segmentos: hay un montón de empresas mezcladas.

Hecho a mano se rompe por cuatro sitios. El primero es dar por filtrable un criterio que la herramienta clasifica mal, como el tamaño o el sector, que los declara la propia empresa y suelen estar desactualizados. El segundo es no probar: se extraen miles de cuentas sin revisar quince, y el ruido del filtro se descubre cuando ya se ha escrito a todas. El tercero es el volumen sin capacidad, una lista que cubre dos años de trabajo y caduca en tres meses. El cuarto es la ausencia de tramos: si todo tiene la misma prioridad, el orden lo decide el azar de la hoja.

Con un prompt suelto pasa algo peor: el asistente devuelve una lista de nombres de empresas que suenan plausibles y no se ha comprobado ninguna. El problema de fondo está explicado en [tus secuencias de outbound no fallan por el copy](/blog/outbound-no-falla-por-el-copy).

## Cómo trabaja

El orden existe por un motivo: cada paso evita un trabajo caro más adelante.

Primero traduce cada criterio del ICP a un filtro que exista de verdad, separando los directos, los que solo tienen un indicio aproximado y los que no se filtran y van al cuestionario de calificación. Si quedan menos de dos o tres filtros directos, la lista no se construye con filtros sino por fuentes, y lo dice.

Después corta el mercado en entre 6 y 12 segmentos y los prioriza en tres tramos puntuando evidencia de cierre, encaje, accesibilidad y valor. Un segmento sin ningún cliente ganado no entra en el tramo alto, por bien que suene.

Con los segmentos ya ordenados escribe los filtros: condiciones agnósticas de herramienta, cadena booleana con sinónimos del sector y exclusiones, y la comprobación manual de lo que no se puede filtrar. Y antes de extraer nada en volumen, prueba una muestra de 10 a 15 cuentas por segmento. Si encajan menos de 7 de cada 10, se corrige el filtro y se repite.

Solo entonces calcula el cupo y recorta la lista a lo que caben entre 8 y 12 semanas, la deduplica por dominio, marca los grupos empresariales y ordena cada tramo poniendo delante las cuentas con una señal reciente.

## Un ejemplo

```text
Usa la skill de construir lista de cuentas objetivo.

Te paso el ICP que tenemos escrito, el listado de nuestros 28
clientes con sector, empleados e importe anual, y las operaciones
cerradas de los últimos 18 meses con el motivo de pérdida.
Vendemos software de mantenimiento a plantas industriales en
España y Portugal. Prospectan dos personas, unos 40 toques al día
cada una, y la secuencia dura cinco semanas. Usamos Sales
Navigator y una base de datos de empresas. Adjunto el export del
CRM con las cuentas ya tocadas y su fecha de último contacto.
```

Lo que devuelve es el mapa de segmentos con su puntuación y su tramo, la ficha de filtros de cada uno con la cadena booleana y las exclusiones, el plan de la prueba de muestra, la cuenta completa del cupo semanal con el reparto entre tramos, la estructura de la lista columna a columna y las reglas de exclusión y deduplicación para poder repetir el corte el mes siguiente. Con eso ya se puede añadir el disparador de entrada siguiendo [cómo construir una lista de prospección con señales](/blog/lista-prospeccion-con-senales).

## Cuándo no usarla

Si no tienes el ICP claro, empieza por la [skill de definir el ICP B2B](/skills/definir-icp-b2b): esta trabaja con los criterios ya decididos y solo puede reconstruir un ICP provisional. Si el problema no es a quién escribes sino qué le dices o cuántas veces, la lista no lo va a arreglar. Y si vendes a un mercado de cincuenta empresas conocidas, no hace falta segmentar ni filtrar: hace falta un plan cuenta a cuenta, que es otro ejercicio.

La skill tampoco busca las empresas por ti ni extrae datos de ninguna plataforma. Entrega el método y los filtros; la extracción la haces tú con tu licencia.
