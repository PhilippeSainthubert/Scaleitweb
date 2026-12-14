---
title: "Agente de IA para monitorizar la competencia: la skill"
description: "Skill que define un agente de IA que vigila a tus competidores en RSS, newsletters y precios, filtra el ruido y avisa en Slack solo de lo que importa."
nombre: "Agente de vigilancia de la competencia"
tema: agentes
pubDate: 2026-12-14
necesita:
  - "Qué vendes, a quién y por qué te eligen"
  - "De tres a ocho competidores con su web"
  - "Quién leerá los avisos y qué decide cada uno"
  - "Dónde y cada cuánto quieres el resumen"
  - "Cambios de la competencia que ya conozcas, para la prueba"
entrega: "La especificación del agente: decisiones que alimenta, inventario de fuentes, reglas antirruido, matriz de impacto, plantillas de aviso y resumen, prompt de sistema y plan de prueba."
herramientas: ["RSS", "Newsletters", "Páginas de precios", "Slack"]
preguntas:
  - p: "¿La skill monta la automatización por mí?"
    r: "No. Entrega la especificación y el prompt de sistema para que lo montes en la herramienta que uses. Describe qué hace cada paso, no los menús de una plataforma concreta."
  - p: "¿Cómo evita que el canal se llene de avisos inútiles?"
    r: "Con tres filtros: una línea base que no avisa, una normalización que ignora cambios de plantilla y una matriz de impacto ligada a decisiones reales. Solo lo de impacto alto y confirmado llega al momento; el resto va al resumen o al registro."
  - p: "¿Puede vigilar contenido que requiere iniciar sesión?"
    r: "No. La skill excluye fuentes con login, datos personales y webs cuyas condiciones prohíban el acceso automatizado, y te pide que lo compruebes antes de conectar nada."
---

Un agente de IA para monitorizar la competencia revisa de forma continua las fuentes públicas de tus competidores (blogs y notas de prensa por RSS, sus newsletters, sus páginas de precios y de producto, sus ofertas de empleo) y te avisa cuando algo cambia de verdad. Esta skill no lo construye: escribe su especificación completa, desde qué decisiones alimenta hasta el prompt de sistema, para que lo montes sin acabar con un canal de Slack que nadie lee.

Compensa cuando tienes varios competidores que aparecen a menudo en tus operaciones y alguien del equipo pierde horas cada semana revisando sus webs a mano, o cuando ya tienes alertas montadas y el problema es que avisan de todo.

## Para qué sirve

La vigilancia de competencia hecha a mano falla por constancia: se revisa con cuidado el primer mes y luego solo cuando alguien se acuerda. Un cambio de precios se descubre porque un prospecto lo menciona en una llamada.

Automatizada sin criterio, falla al revés. Las herramientas de cambios en páginas avisan cuando se mueve un banner de cookies o rota un testimonio, la newsletter del competidor se reenvía entera al canal y en tres semanas el equipo silencia las notificaciones. Con un prompt suelto, el asistente resume bien cada novedad pero no distingue una subida de precio en tu segmento de un artículo de blog, no deduplica la misma noticia que llega por tres sitios y trata una oferta de empleo como si fuera un lanzamiento.

## Cómo trabaja

Empieza por las decisiones, no por las fuentes. Pregunta qué podría disparar un cambio de la competencia en tu empresa (revisar precios, actualizar el argumentario de ventas, tocar el mensaje de la home) y quién toma cada una. Todo lo que el agente vigila tiene que conectar con alguna; lo que no conecta, no se vigila.

Después hace el inventario de fuentes por competidor, con el método y la frecuencia de cada una, y excluye lo que pide iniciar sesión o lo que las condiciones del sitio no permiten.

El tercer paso es el que más ruido quita: una primera ejecución que solo guarda la línea base y unas reglas de normalización que ignoran fechas, contadores, rotaciones y cambios de diseño. Una página que no carga se registra como incidencia técnica, no como un movimiento del competidor.

Con los cambios reales, clasifica cada uno por tipo, impacto y confianza. Lo confirmado por el propio competidor no pesa igual que un indicio, y un indicio solo nunca llega como alerta urgente. Solo el impacto alto y confirmado va al canal al momento; lo demás entra en el resumen periódico o se queda en el registro.

Cierra con el prompt de sistema y una prueba en dos partes: contra cambios que ya conoces del último año y unas semanas en sombra en un canal privado antes de abrirlo al equipo. Si quieres profundizar en por qué esa fase de prueba evita sustos, está explicado en [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia).

## Un ejemplo

```text
Usa la skill del agente de vigilancia de la competencia.

Vendemos software de gestión de mantenimiento a plantas
industriales medianas en España. Nos eligen por la app móvil
para técnicos y la implantación en pocas semanas.

Competidores: cinco, con su web. Te paso las URLs que ya miramos
a mano y dos newsletters a las que estamos suscritos.
Lectores: dirección (precios), producto (roadmap) y ventas
(argumentario). Queremos alertas urgentes en un canal de Slack
y un resumen los lunes.

Cambios que conocemos del último año: uno lanzó app móvil en
marzo y otro quitó su plan de entrada en septiembre.
```

Devuelve la tabla de decisiones con su responsable, el inventario de fuentes por competidor con su frecuencia y si se pudo verificar, las reglas de normalización, la matriz de impacto con ejemplos para ese negocio, la plantilla de aviso con el antes y el después literal, la del resumen de los lunes, el prompt de sistema y la comprobación de si los dos cambios conocidos se habrían detectado con esas fuentes. Lo que no pudo comprobar queda en pendientes.

## Cuándo no usarla

Si lo que necesitas es un análisis de un periodo cerrado, con hipótesis sobre hacia dónde va cada competidor, usa el [seguimiento de movimientos de la competencia](/skills/seguimiento-movimientos-competencia). Este agente alimenta ese análisis, no lo sustituye.

Tampoco prepara a ventas frente a un rival. Para eso está la [battlecard frente a un competidor](/skills/battlecard-competidor), que puede actualizarse con lo que detecte el agente.

Con uno o dos competidores que cambian poco, un agente es excesivo: una revisión mensual a mano con una lista de URLs sale más barata. Y el agente solo ve las fuentes públicas que le das. Lo que se cuenta en reuniones, en eventos o a tus clientes no le llega, y lo dirá en cada resumen.
