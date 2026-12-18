---
title: "Qué canales de captación funcionan en B2B: skill para elegirlos"
description: "Skill que evalúa qué canales de captación encajan con tu ticket, ciclo de venta, equipo y presupuesto B2B, cuáles descartar y en qué orden probarlos."
nombre: "Elección de canales de adquisición B2B"
tema: estrategia
pubDate: 2026-12-18
necesita:
  - "Qué vendes y a quién"
  - "Ticket medio del primer año"
  - "Duración del ciclo de venta"
  - "Presupuesto mensual de captación"
  - "Equipo disponible y sus horas"
  - "Datos de pipeline por origen, si los hay"
entrega: "Un mapa de canales con veredicto (ola 1, ola 2, base o descartar) y su motivo, la economía unitaria que lo justifica y un plan de pruebas con hipótesis, métrica, umbral, presupuesto y criterio de parada."
herramientas: ["Datos de pipeline del CRM", "Costes por canal", "Google Analytics 4", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué canales de captación funcionan mejor en B2B?"
    r: "No hay una lista que sirva a todos: depende de cuánto puedes pagar por un cliente, de si tu comprador ya busca lo que vendes y de cuántas empresas forman tu mercado. Un canal que rinde con un ticket alto y cientos de cuentas puede ser ruinoso con un ticket bajo y miles de clientes posibles."
  - p: "¿Cuántos canales conviene probar a la vez?"
    r: "Con un equipo pequeño, uno o dos. Tres canales a medias no dan datos suficientes en ninguno, y al final no sabes si falló el canal o la ejecución."
  - p: "¿Sirve si todavía no tengo datos de pipeline?"
    r: "Sí, pero todas las conclusiones salen marcadas como hipótesis y el plan pone por delante montar la medición. Lo que no puede faltar es el ticket medio y el ciclo de venta: sin esos dos números la skill no recomienda canales."
---

Esta skill responde a qué canales de captación funcionan en B2B para tu caso concreto: a partir de tu ticket medio, tu ciclo de venta, tu equipo y tu presupuesto, decide qué canales encajan, cuáles descartar y en qué orden probarlos. No parte de una lista de canales de moda, sino de lo que tu empresa puede pagar por un cliente y de los datos de pipeline que ya tengas.

Compensa cuando vas a empezar a captar de forma ordenada, cuando has probado varias cosas a la vez sin sacar conclusiones claras, o cuando alguien en dirección pregunta "¿por qué no hacemos LinkedIn Ads?" y la respuesta honesta es que nadie ha hecho las cuentas.

## Para qué sirve

La elección de canales suele hacerse por imitación: lo que hace el competidor, lo que recomienda un post, lo que conoce la persona que acaba de entrar. El problema no es que esos canales sean malos, es que nadie ha comprobado si cuadran con tus números.

Hecho a mano se repiten tres fallos. El primero es elegir canal antes de calcular el coste de adquisición asumible, y descubrir a los seis meses que cada oportunidad cuesta más de lo que deja un cliente. El segundo es juzgar por leads o clics en lugar de por oportunidades, con lo que gana el canal que más formularios genera aunque ninguno llegue a reunión; es el mismo error por el que el [coste por lead engaña en ciclos largos](/blog/cpl-enganoso-ciclos-largos). El tercero es abrir demasiados frentes con un presupuesto que no llega para leer la señal de ninguno, algo que se ve bien al revisar [cuánto presupuesto hace falta para que paid funcione en B2B](/blog/presupuesto-minimo-paid-b2b).

Un prompt suelto tiende a devolver la lista genérica de siempre (SEO, LinkedIn, outbound, eventos) con ventajas e inconvenientes, sin decirte cuál descartar ni por qué.

## Cómo trabaja

El orden va de lo que filtra a lo que prioriza.

Primero calcula la economía unitaria: cuánto puedes pagar por cliente, por oportunidad y por lead con tu ticket, tu margen y tus tasas de conversión. Esas cifras son el listón con el que se mide cada canal, y por eso van antes que nada.

Después mira el mercado: si tu comprador ya busca la solución (canales de intención) o hay que crear la demanda, y cuántas empresas forman tu universo. Un mercado de pocos cientos de cuentas pide canales dirigidos; uno de miles admite canales escalables.

Luego separa lo probado de lo supuesto con tus datos de pipeline, descarta los canales que no pasan los filtros de economía, tiempo, capacidad del equipo, presupuesto y tamaño de mercado, y puntúa los que quedan. Cada descarte lleva la condición que lo reabriría.

Al final ordena en olas: uno o dos canales para empezar, los siguientes condicionados al resultado, y los canales lentos como base a largo plazo. Cada prueba sale con su hipótesis, la métrica de señal, el umbral de éxito y cuándo pararla. Antes de lanzar, la skill comprueba que el CRM pueda atribuir cada oportunidad a su canal; si no, la primera tarea es esa.

## Un ejemplo

```text
Usa la skill de elección de canales de adquisición.

Vendemos un software de planificación de turnos a empresas
de logística de más de 100 empleados en España. Decide el
director de operaciones.

Ticket: unos 9.000 euros al año, contrato anual.
Ciclo: de 3 a 5 meses. Margen bruto: alrededor del 75%.
Presupuesto: 4.000 euros al mes en medios.
Equipo: una persona de marketing a media jornada y el
fundador, que hace las demos.

Hasta ahora casi todo viene de referidos. Probamos Google
Ads un mes y lo paramos. Te pego el export del CRM con el
origen de cada oportunidad del último año.
```

Con algo así, la skill devolvería la tabla de economía unitaria con lo que viene del usuario y lo que es supuesto, el mapa de canales con su veredicto y su motivo, los descartes con la condición para reabrirlos, el plan de la primera ola con su umbral calculado a partir del coste por oportunidad asumible y la lista de supuestos. Sobre la prueba de Google Ads, preguntaría cómo se midió antes de darla por fallida.

## Cuándo no usarla

Si ya tienes varios canales funcionando con datos de cierre y lo que quieres es mover presupuesto entre ellos, encaja mejor el [reparto de presupuesto según datos](/skills/presupuesto-por-canal-datos). Si lo que necesitas es saber cuánto te cuesta hoy cada cliente, eso es un cálculo de CAC, no una elección de canales.

Tampoco sustituye conocer a tu comprador. Si no sabes quién decide la compra ni dónde se informa, el mapa saldrá lleno de hipótesis, y lo primero será hablar con clientes. Y si los números dicen que ningún canal cuadra con tu ticket, la skill lo dirá: en ese caso el problema suele estar en el precio o en el segmento, y ningún canal lo arregla.
