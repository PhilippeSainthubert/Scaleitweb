---
title: "GA4 y CRM no coinciden los leads: skill para cuadrarlos"
description: "Skill que explica por qué GA4 y tu CRM no dan los mismos leads: separa zona horaria, duplicados, spam, formularios sin medir y pérdida real."
nombre: "Cuadre de leads entre GA4 y CRM"
tema: analitica
pubDate: 2026-12-11
necesita:
  - "Periodo cerrado a comparar"
  - "Conteo diario del evento de lead en GA4"
  - "Export de leads del CRM con fecha, hora y origen"
  - "Zona horaria de GA4 y del CRM"
  - "Opcional: export de la herramienta de formularios"
entrega: "Un puente de cifras que va del total del CRM al número de GA4 causa por causa, con evidencia y nivel de confianza, una tabla diaria y la lista de arreglos priorizada por volumen."
herramientas: ["GA4", "CRM", "Exports de formularios"]
preguntas:
  - p: "¿Por qué GA4 y el CRM no coinciden en el número de leads?"
    r: "Porque cuentan cosas distintas y con reglas distintas: GA4 cuenta disparos de un evento en el navegador y el CRM cuenta registros creados, que pueden venir de otros orígenes, estar deduplicados o incluir spam. A eso se suman la zona horaria, los formularios que no llevan el evento y los visitantes que rechazan la analítica."
  - p: "¿Cuál de los dos números es el bueno?"
    r: "Ninguno por defecto. El CRM suele estar más cerca de las personas reales, pero también recoge spam, importaciones y altas manuales. La skill usa el export de formularios como tercera fuente para decidir causa por causa."
  - p: "¿Qué diferencia entre GA4 y CRM es normal?"
    r: "No hay una cifra universal: depende del banner de cookies, del público y de cómo esté montado cada formulario. Lo que importa es que la diferencia que queda sin explicar sea estable en el tiempo; si salta un día o crece, hay un fallo."
  - p: "¿La skill necesita acceso a GA4 o al CRM?"
    r: "No. Trabaja con los exports y conteos que pegas o subes. Los arreglos los hace después alguien con permisos en la web, las etiquetas o el CRM."
---

Cuando GA4 y el CRM no coinciden en los leads, casi nunca hay una sola causa: se mezclan definiciones distintas, cortes horarios, duplicados, spam y formularios que nadie etiquetó. Esta skill compara los dos conteos en el mismo periodo, usa el export de formularios como árbitro y te devuelve un puente de cifras que explica la diferencia causa por causa, con lo que queda sin explicar a la vista.

Compensa cuando vas a decidir presupuesto de campañas con datos de GA4, cuando dirección pregunta por qué el informe de marketing y el de ventas no dicen lo mismo, o cuando acabas de cambiar la web, el banner de cookies o la integración del CRM y quieres saber si se ha roto algo.

## Para qué sirve

El problema típico es un número que no cuadra y una conversación que no avanza. Marketing dice que GA4 registra 140 envíos, ventas dice que en el CRM entraron 190, y cada uno defiende el suyo. Lo normal es que los dos tengan parte de razón y que nadie haya separado las causas.

Hecho a mano, se suele fallar en tres sitios. Se compara el total del CRM con GA4 sin quitar los leads que nunca pasaron por la web (formularios de LinkedIn, importaciones de un evento, altas que mete un comercial), y la diferencia parece una pérdida enorme de medición. Se mira solo el total del mes y se pierde la pista de días concretos en que la etiqueta dejó de funcionar. Y se atribuye todo lo que falta al consentimiento de cookies, que es la explicación cómoda porque no se puede comprobar.

Con un prompt suelto sale una lista de causas posibles, correcta y genérica, que no dice cuánto pesa cada una en tu caso. Lo útil es lo contrario: saber que 30 de los 50 leads de diferencia vienen de un formulario incrustado sin evento, porque eso se arregla en una tarde.

## Cómo trabaja

Empieza por fijar qué es un lead en cada herramienta, porque si GA4 mide un evento de cualquier formulario y el CRM una vista filtrada por estado, la comparación no tiene sentido hasta que se alinea. Después pasa las fuentes a la misma zona horaria y al mismo periodo cerrado, para que los envíos cercanos a medianoche no se lean como pérdidas.

Con eso monta una tabla diaria y busca patrones: días con GA4 a cero, diferencias proporcionales todos los días o picos en una sola fuente. Cada patrón apunta a un tipo de causa distinto.

Luego descuenta en orden lo que no es comparable y lo que es ruido: orígenes del CRM que no son la web, duplicados en cada fuente (envíos frente a personas), spam y bots, y formularios que no llevan el evento. Lo que queda al final es el residuo, y solo ahí entra la pérdida por consentimiento o bloqueadores, sin asignarle una cifra que no esté en los datos.

El orden importa porque cada paso reduce la diferencia con evidencia. Si empiezas por el residuo, cualquier hueco acaba explicado con la causa que no se puede verificar. Si en tu caso aparece un doble disparo o un evento clave mal elegido, la skill de [auditoría de eventos de GA4](/skills/auditoria-eventos-ga4) es el siguiente paso.

## Un ejemplo

```text
Usa la skill de cuadre de leads entre GA4 y CRM.

Periodo: del 3 al 30 de noviembre.
Te pego el conteo diario del evento generate_lead en GA4
(eventos y usuarios) y el export de HubSpot con los leads
creados en esas fechas, con hora, email y fuente original.
También te adjunto el export de envíos de la herramienta
de formularios.

GA4 está en hora de Madrid. El CRM no sé en qué zona
está, lo miro. En octubre cambiamos el banner de cookies
y añadimos un formulario nuevo en la página de precios.
```

Lo que devuelve es un veredicto corto con la diferencia total y la causa principal, las definiciones y la zona horaria usadas, la tabla diaria con las tres fuentes, el puente de cifras desde el total del CRM hasta GA4 con la evidencia y el nivel de confianza de cada línea, y la lista de arreglos ordenada por cuánto volumen explica cada uno. Al final, lo pendiente de verificar, que en este caso incluiría confirmar la zona horaria del CRM.

## Cuándo no usarla

Si las conversiones han caído de golpe y lo que quieres saber es si se ha roto la medición o han bajado los leads de verdad, empieza por el [diagnóstico de caída de conversiones](/skills/checklist-caida-conversiones): está pensado para ese momento de urgencia. Esta skill es para cuadrar un periodo con calma y dejar documentado por qué los números difieren.

Tampoco diseña la medición desde cero ni arregla nada. Si la conclusión es que GA4 va a perder siempre una parte de los leads y necesitas que las plataformas de anuncios reciban el dato bueno, el camino suele ser enviar las conversiones desde el CRM o el servidor, como se explica en [conversiones desde servidor en B2B](/blog/conversiones-desde-servidor-b2b).

Con pocos leads en el periodo, las proporciones no significan mucho. Amplía el rango antes de sacar conclusiones.
