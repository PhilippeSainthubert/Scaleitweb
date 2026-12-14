---
title: "Cómo saber qué oportunidades están en riesgo: skill de semáforo"
description: "Skill que puntúa cada oportunidad abierta en verde, ámbar o rojo con señales de riesgo de tu CRM y da la acción para rescatar cada deal."
nombre: "Semáforo de salud de cada oportunidad"
tema: crm
pubDate: 2026-12-14
necesita:
  - "Export de oportunidades abiertas"
  - "Registro de actividad con fecha, tipo y sentido"
  - "Contactos asociados a cada oportunidad"
  - "Orden de etapas y fecha de corte"
  - "Opcional: histórico de ganadas y perdidas de 12 meses"
  - "Opcional: notas del comercial y cambios de fecha de cierre"
entrega: "Un semáforo por oportunidad con las señales que lo justifican y la lista de rojos y ámbares ordenada por importe en juego, cada uno con su acción de rescate, responsable y fecha límite."
herramientas: ["Export de deals", "Registro de actividad", "HubSpot", "Salesforce"]
preguntas:
  - p: "¿En qué se diferencia de una revisión de higiene del pipeline?"
    r: "La higiene busca registros mal mantenidos: fechas vencidas, importes por defecto, operaciones muertas que siguen abiertas. El semáforo mira los tratos vivos y busca señales de que se están enfriando, como un solo interlocutor o un cliente que ha dejado de contestar."
  - p: "¿El color es una probabilidad de cierre?"
    r: "No. Mide riesgo observable en los datos, no lo que va a pasar. Si necesitas una previsión, eso es otro trabajo y conviene hacerlo con tus tasas reales por etapa."
  - p: "¿Funciona si mi equipo registra poca actividad en el CRM?"
    r: "Funciona peor, y la skill lo dice. Las oportunidades sin actividad registrada van a una categoría aparte, sin datos suficientes, en vez de pintarse en rojo, porque la falta de registro no demuestra que el trato esté muerto."
---

Para saber qué oportunidades están en riesgo no basta con mirar cuánto tiempo llevan abiertas: hay que ver si el cliente sigue participando, con cuántas personas hablas y si el trato avanza al ritmo de los que sí cerraste. Esta skill aplica esas señales a cada oportunidad de tu export, la pinta en verde, ámbar o rojo y te devuelve la lista priorizada con la acción concreta para rescatar cada una.

Compensa sobre todo a mitad de trimestre, cuando todavía hay margen para actuar, y antes de la reunión semanal de pipeline, para que el director comercial sepa en qué tratos meterse en lugar de repasarlos todos. Trabaja con lo que exportas de HubSpot, Salesforce o cualquier CRM: no se conecta a nada ni cambia ningún registro.

## Para qué sirve

Los tratos rara vez se pierden de golpe. Se enfrían: el contacto tarda más en contestar, la reunión siguiente no se agenda, la fecha de cierre se mueve una vez y luego otra. Todas esas señales están en el CRM, pero repartidas entre el registro de actividad, los contactos asociados y el historial de fechas, y nadie las cruza hasta que el trato ya está perdido.

Cuando se hace a mano, la revisión depende de lo que cuenta cada comercial, y cada comercial ve su pipeline con optimismo. Un deal grande con buen ambiente en la última llamada se da por seguro aunque lleve tres semanas sin respuesta. Con un prompt suelto el fallo es otro: el modelo devuelve una lista genérica de "señales de alerta" o inventa una puntuación sin decirte de dónde sale cada número.

La skill hace lo contrario: un criterio fijo, el mismo para todas las oportunidades, con el dato concreto detrás de cada color. Y separa lo que no puede medir, porque una oportunidad sin actividad registrada no es lo mismo que una oportunidad muerta.

## Cómo trabaja

Primero comprueba qué señales se pueden medir con tu export. Si falta el sentido de la actividad (enviado o recibido), no hay forma de distinguir una conversación de un comercial insistiendo solo, y la skill lo dice antes de puntuar.

Después fija las referencias con tus propios datos: cuánto suelen durar las ganadas en cada etapa, cuánto tarda normalmente el cliente en responder y con cuántos contactos llegaban a propuesta. Si tienes suficientes ganadas y perdidas, comprueba qué señales aparecían de verdad más en las perdidas y descarta las que no discriminan. Este orden importa: un umbral que no sale de tu histórico es una suposición, y la skill lo marca como tal.

Solo entonces pasa cada oportunidad por ocho señales (un solo interlocutor, actividad solo saliente, silencio del cliente, ritmo lento, fecha que se desliza, sin próxima reunión, alertas en las notas e importe a la baja), asigna el color y ordena rojos y ámbares por importe y cercanía al cierre. Cada uno sale con una acción ligada a su señal más grave. Si el riesgo es que solo hablas con una persona, el paso natural es [mapear el comité de compra de la cuenta](/skills/mapa-comite-compra); si la fecha no deja de moverse, un [plan mutuo de cierre](/skills/plan-mutuo-de-cierre) con el cliente.

También propone no rescatar los tratos que acumulan demasiadas señales. Dedicar la semana a operaciones muertas es justo lo que deja enfriarse a las que aún se pueden salvar.

## Un ejemplo

```text
Usa la skill del semáforo de salud. Te paso tres ficheros: las
oportunidades abiertas (id, empresa, comercial, etapa, importe, fecha de
creación, fecha de cierre prevista, fecha de entrada en la etapa), el
registro de actividad de los últimos 90 días con una columna que indica
si es enviado o recibido, y los contactos asociados con su cargo. Las
etapas son Discovery, Demo, Propuesta y Negociación. Fecha de corte: hoy.
Adjunto también las ganadas y perdidas del último año para calibrar.
```

Lo que recibes: un resumen con el número de oportunidades y el importe en cada color, los umbrales usados y si salen de tus datos o son supuestos, la tabla de rojos y ámbares ordenada por prioridad con las señales, la acción de rescate, el responsable y la fecha, la lista de tratos que propone dejar de perseguir, los verdes en una lista corta y los patrones que se repiten por comercial o por etapa.

## Cuándo no usarla

No la uses si tu equipo apenas registra actividad en el CRM: la mayoría de oportunidades acabarán en "sin datos suficientes" y el resultado no servirá para decidir. Antes conviene arreglar el registro.

Tampoco es la herramienta si lo que tienes es un pipeline lleno de operaciones abandonadas que nadie cierra: eso es un problema de mantenimiento y lo resuelve mejor una [revisión de higiene del pipeline](/skills/higiene-pipeline-oportunidades). Y no sustituye a una previsión de ventas: el color dice dónde hay riesgo, no cuánto vas a facturar. Con menos de diez oportunidades abiertas, una conversación con cada comercial te dará lo mismo.
