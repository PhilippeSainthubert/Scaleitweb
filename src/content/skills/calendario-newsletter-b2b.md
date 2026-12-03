---
title: "Calendario editorial de newsletter: plantilla y skill B2B"
description: "Cómo montar un calendario editorial de newsletter B2B para un trimestre: una skill que fija frecuencia, tema, ángulo y una sola CTA por envío."
nombre: "Calendario editorial de newsletter"
tema: email
pubDate: 2026-12-03
necesita:
  - "De qué va la newsletter y a quién llega"
  - "Qué quieres conseguir este trimestre"
  - "Frecuencia actual, quién escribe y horas reales por semana"
  - "Lista de contenidos y temas de interés"
  - "Fecha del primer envío y fechas marcadas del trimestre"
  - "Resultados de envíos anteriores, si los tienes"
entrega: "Un calendario de un trimestre con el tema, el ángulo, el asunto provisional y una sola llamada a la acción de cada envío, listo para pegar en Google Sheets o Notion, con las fechas de borrador y revisión y qué mirar cada mes."
herramientas: ["Google Sheets", "Notion", "Export de tu plataforma de email", "Contenido ya publicado", "Preguntas de llamadas de ventas"]
preguntas:
  - p: "¿Cada cuánto hay que enviar una newsletter B2B?"
    r: "Con la frecuencia que aguanten tus horas y tu material, no la que digan los promedios. La skill calcula las dos cosas y se queda con la menor: quincenal durante todo el trimestre pesa más que semanal durante tres semanas."
  - p: "¿En qué se diferencia de una plantilla de calendario editorial en Sheets?"
    r: "La plantilla te da las columnas vacías, que es la parte fácil. Lo difícil es decidir el tema de cada envío, desde qué ángulo se cuenta y qué pides al final, y eso es lo que resuelve la skill."
  - p: "¿Puede escribir también los emails?"
    r: "No por defecto. Entrega el calendario con el ángulo, el asunto provisional y la estructura de cada envío. Si le pides redactar uno concreto, lo hace, pero su trabajo es la planificación del trimestre."
  - p: "¿Sirve si todavía no tengo lista de suscriptores?"
    r: "Sirve para dejar el plan montado, pero el calendario no capta suscriptores. Si la lista es muy pequeña, primero conviene resolver de dónde salen los contactos y luego planificar el trimestre."
---

Esta skill convierte el tema de tu newsletter, la frecuencia que puedes sostener y tu lista de contenidos en un calendario editorial para un trimestre completo, con el ángulo y la llamada a la acción de cada envío ya decididos. No es una plantilla vacía: es la tabla con todos los envíos, su tema concreto, de qué material sale y qué le pides al lector en cada uno.

Compensa cuando la newsletter sale a rachas, cuando cada semana se decide el tema sobre la marcha, o cuando escribe más de una persona y nadie sabe qué toca después.

## Para qué sirve

El cuello de botella de una newsletter casi nunca es escribir. Es llegar al lunes sin saber de qué va el envío de esta semana, y resolverlo con lo primero que aparece: tres enlaces del sector, una nota de producto y un "contacta con nosotros" al final. Repites eso cuatro veces y la lista deja de abrir, aunque cada email estuviera bien escrito.

Hecho a mano pasan dos cosas. La primera es el calendario ambicioso: semanal sobre el papel, dos envíos cumpliendo y silencio en la tercera semana, porque nadie contó las horas ni comprobó si había material para trece temas distintos. La segunda es el calendario de etiquetas, una tabla con casillas que ponen "novedades", "tendencias" o "caso de éxito" y que el día de escribir no te dicen nada.

Con un prompt suelto sale un tercer problema: 20 temas genéricos que valdrían para cualquier empresa del sector, sin una sola prueba detrás y sin saber qué pedir al final de cada email.

## Cómo trabaja

Primero fija la promesa en una frase, porque una newsletter es un contrato de qué recibe el lector y para qué le sirve, y sin eso el calendario deriva hacia la recopilación de enlaces. Después calcula la frecuencia por dos vías, horas disponibles y temas que de verdad existen, y se queda con la menor. Ese orden es lo que evita planificar un trimestre que muere en la semana tres.

Con la frecuencia cerrada, criba el inventario: cada tema pasa por cuatro preguntas (si responde algo que el comprador se pregunta, si cambia una decisión, si hay material detrás y si se puede contar), y los que no las pasan se fusionan o caen. A cada tema superviviente le asigna un ángulo, que es la parte que la mayoría se salta: el tema es "precios", el ángulo es "por qué quitamos el precio de la web y qué pasó".

Luego asigna una sola CTA por envío, con un reparto entre blanda, media y dura según el objetivo del trimestre, y ordena los envíos alternando esfuerzo, encadenando series y colocando las fechas marcadas antes que nada. Cierra con el calendario de producción (fecha de borrador, de revisión y de salida, más un banco de reserva) y con la revisión mensual. Los asuntos quedan como provisionales a propósito: para afinarlos y probarlos está la skill de [asuntos de email y test A/B](/skills/asuntos-email-ab-test), y si los envíos salen de contenido ya publicado, la de [repurposing de un artículo a varios canales](/skills/repurposing-articulo-a-multicanal).

## Un ejemplo

```text
Usa la skill de calendario editorial de newsletter.

Newsletter quincenal para responsables de mantenimiento
industrial en España. Vendemos software de gestión de
mantenimiento a plantas de 50 a 300 empleados. Objetivo del
trimestre: que respondan y se abran conversaciones. Escribo yo,
tengo unas 3 horas cada dos semanas.

Material: ocho artículos del blog, un webinar de septiembre,
dos implantaciones con permiso para contarlas y las preguntas
que salen siempre en las demos. Primer envío el 12 de enero.
En marzo tenemos una feria.
```

Lo que devuelve es la ficha con la promesa y la frecuencia que sale de esas horas, la tabla de envíos del trimestre con tema, ángulo, asunto provisional y CTA de cada uno, las semanas construidas alrededor de la feria, los huecos de material que hay que capturar y las fechas de borrador y revisión de cada email.

## Cuándo no usarla

Si lo que necesitas es una secuencia automática que se dispara cuando alguien descarga algo o entra en una etapa, esto no es: eso es un [flujo de nurturing](/skills/flujo-nurturing-b2b), que se ordena por comportamiento y no por fechas. La newsletter sale el mismo día para todos.

Tampoco si todavía no sabes qué tema sostienes ni a quién le hablas. El calendario amplifica el criterio que ya tienes; si no hay criterio, amplifica el vacío. Y si no llegas ni a un envío al mes, es mejor escribir uno bueno cuando haya algo que contar que planificar un trimestre que no vas a cumplir.
