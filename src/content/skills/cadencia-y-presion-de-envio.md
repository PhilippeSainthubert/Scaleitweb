---
title: "Cada cuánto enviar emails a una base B2B: skill de frecuencia"
description: "Skill que calcula cuántos emails recibe cada segmento de tu base B2B y fija topes, prioridad entre envíos y ventanas de silencio."
nombre: "Reglas de frecuencia y presión de envío"
tema: email
pubDate: 2026-12-18
necesita:
  - "Calendario de envíos de las últimas semanas y las próximas"
  - "Lista de flujos automáticos activos con su espaciado"
  - "Segmentos que usáis y su tamaño"
  - "Qué vendes, a quién y cuánto dura el ciclo"
  - "Opcional: bajas, quejas y clics por envío"
entrega: "La presión actual por segmento con sus solapamientos, y un reglamento con tope semanal, jerarquía de prioridad y ventanas de silencio, con el antes y el después."
herramientas: ["Calendario de envíos", "Lista de flujos activos", "Plataforma de email"]
preguntas:
  - p: "¿Cuántos emails a la semana se pueden enviar a una base B2B?"
    r: "No hay una cifra válida para todos. Depende de la intención reciente del contacto, de su etapa y de lo que te dicen tus bajas y tus clics por segmento. La skill propone un tope por segmento con su razón y la forma de comprobarlo."
  - p: "¿Los emails transaccionales cuentan para el límite de frecuencia?"
    r: "No. Confirmaciones, facturas, accesos y recordatorios de algo que el contacto ya reservó quedan fuera del tope y nunca se silencian. Mezclarlos con los comerciales es uno de los errores más habituales al contar envíos."
  - p: "¿Qué hago si un contacto está en un flujo y le toca una campaña?"
    r: "Decide antes qué tipo de envío manda. La skill fija una jerarquía y una regla de desempate, por ejemplo pausar el nurturing unos días cuando llega una invitación a evento y retomarlo después."
---

Cada cuánto enviar emails a una base B2B no se decide con un número de un estudio, sino contando lo que recibe de verdad cada segmento cuando se suman newsletter, campañas y flujos automáticos. Esta skill hace esa cuenta, detecta dónde se pisan los envíos y fija reglas por segmento: un tope en 7 días, qué envío tiene prioridad cuando dos coinciden y cuándo un contacto no debe recibir nada comercial.

Compensa cuando tienes varios flujos montados por distintas personas, una newsletter fija y campañas que se lanzan sobre la marcha, y empiezas a ver más bajas, quejas o algún cliente que se queja de recibir tres correos el mismo día.

## Para qué sirve

El problema casi nunca es un envío concreto. Es la suma. Cada persona del equipo mira su campaña o su flujo y le parece razonable; nadie mira lo que llega a un mismo buzón en la peor semana. Lo que suele salir mal cuando se hace a mano o con un prompt suelto:

- Se calcula una media de envíos por semana y parece baja, pero quien acaba de descargar una guía y está en la newsletter recibe el triple.
- Se cuentan juntos los emails transaccionales y los comerciales, y se acaba silenciando una confirmación.
- Las oportunidades abiertas siguen recibiendo nurturing mientras el comercial negocia con ellas.
- Se fija un tope copiado de algún sitio, sin mirar si los datos de esa base lo justifican.
- Se culpa a la frecuencia de una subida de bajas que vino de una lista importada.

Un asistente sin método te dará una frecuencia genérica. La skill trabaja con tu calendario y tus flujos reales, y marca como supuesto lo que no sabe.

## Cómo trabaja

Primero une todo en una sola tabla: campañas puntuales y cada email de cada flujo, con el segmento que lo recibe y su propósito. Separa lo transaccional desde el principio, porque no cuenta para el tope.

Después calcula la presión por segmento en tres escenarios: semana normal, peor semana plausible y peores 7 días seguidos. Lo hace con contactos concretos, no con promedios, porque el problema siempre está en quien coincide en varios sitios.

Con eso delante, cruza los envíos de dos en dos para encontrar dobles entradas, envíos el mismo día, mensajes que se contradicen y choques con ventas. Si le pasas métricas, busca relación entre carga y deterioro: bajas y quejas por envío, y clics por contacto en el tiempo. Las aperturas solo cuentan como tendencia, porque la protección de privacidad de algunos clientes de correo las distorsiona.

Solo entonces fija reglas: tope y separación mínima por segmento, una jerarquía de prioridad con su regla de desempate y ventanas de silencio. El orden importa: si pones el tope antes de medir la presión, acabas con una regla que no cambia nada o que corta envíos que funcionaban. Termina recalculando la peor semana con las reglas nuevas para comprobar que se cumplen.

Si antes necesitas ordenar qué flujos tener, empieza por el [mapa de flujos de automatización](/skills/mapa-flujos-automatizacion). Y para los contactos que ya no responden, la ventana de silencio enlaza con una [campaña de reactivación de inactivos](/skills/reactivacion-contactos-inactivos).

## Un ejemplo

```text
Somos una consultora de ciberseguridad para pymes industriales,
ciclo de unos tres meses. Te paso el calendario de envíos de las
últimas 10 semanas y de las 4 próximas (newsletter quincenal,
campañas de webinar y dos promocionales al mes) y la lista de
flujos activos: bienvenida, nurturing por guía descargada,
seguimiento de demo y onboarding de cliente. Segmentos: leads,
oportunidades abiertas, clientes y suscriptores antiguos.
Adjunto export con bajas y clics por envío. Las bajas han subido
en el último mes y queremos saber si enviamos demasiado.
```

La skill devolvería un veredicto corto con el segmento más presionado y la primera regla que aplicar, una tabla con la presión actual de cada segmento en semana normal y en la peor, y la lista de solapamientos con su solución, por ejemplo oportunidades abiertas que seguían en nurturing. Después, el reglamento por segmento, la jerarquía de prioridad y el antes y el después de la peor semana. Si la subida de bajas coincidiera con otro cambio, como un envío a un segmento nuevo, lo señalaría antes de culpar a la frecuencia. Al final, lo que hay que configurar en la plataforma y lo pendiente de verificar.

## Cuándo no usarla

- Si lo que falla es que tus emails llegan a spam, el problema es de entregabilidad y conviene revisarlo antes.
- Si quieres que el contacto elija qué recibe y con qué frecuencia, eso es un [centro de preferencias](/skills/preferencias-y-bajas-email); esta skill define las reglas internas, no la página que ve el usuario.
- No escribe ni mejora el contenido de los emails. Un correo que nadie quiere leer sobra aunque esté dentro del tope.
- No configura tu herramienta ni sabe qué opciones tiene tu plan: describe la lógica y tú compruebas cómo se monta.
- Con una base muy pequeña, las métricas de bajas por envío son ruido. Las reglas siguen sirviendo, pero como hipótesis a vigilar.
