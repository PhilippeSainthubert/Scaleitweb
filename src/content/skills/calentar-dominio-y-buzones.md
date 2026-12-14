---
title: "Cómo calentar un dominio para email en frío: skill de calendario"
description: "Skill que monta el calendario de calentamiento de tus dominios y buzones nuevos: volumen por semana, mezcla de envíos y señales para lanzar en frío."
nombre: "Plan de calentamiento de dominio y buzones nuevos"
tema: outbound
pubDate: 2026-12-14
necesita:
  - "Número de dominios y buzones nuevos"
  - "Fecha de creación de los buzones y fecha de lanzamiento"
  - "Volumen diario objetivo por buzón"
  - "Estado de SPF, DKIM y DMARC"
  - "Tamaño, origen y verificación de la lista"
  - "Herramienta de calentamiento y panel de reputación, si los hay"
entrega: "Un calendario semana a semana con envíos máximos por buzón, reparto entre conversaciones reales, calentamiento automático y frío, las señales que deciden si subir, mantener o retroceder, y la fecha realista de lanzamiento."
herramientas: ["Proveedor de correo", "Herramienta de envío", "Panel de reputación"]
preguntas:
  - p: "¿Cuánto tiempo hay que calentar un dominio antes de enviar emails en frío?"
    r: "No hay una cifra oficial que sirva para todos. La skill usa como criterio propio un mínimo de cinco semanas hasta llegar al volumen objetivo, y lo alarga si las señales no acompañan. Lo que decide es la evolución de rebotes, quejas y colocación, no el calendario."
  - p: "¿Basta con una herramienta de calentamiento automático?"
    r: "Ayuda, pero la skill no se apoya solo en ella. Recomienda mezclar conversaciones reales con personas que conocen al remitente y vigilar las señales propias del dominio, porque el calentamiento automático no arregla una lista sin verificar ni una autenticación mal configurada."
  - p: "¿Cuántos emails puede enviar cada buzón cuando ya está calentado?"
    r: "Ese tope lo pones tú, a partir de la documentación de tu proveedor de correo y de tu herramienta de envío. La skill construye la rampa hasta ese número y nunca lo sube para llegar antes a la fecha de lanzamiento."
  - p: "¿Puedo calentar el dominio principal de la empresa para hacer outbound?"
    r: "Se puede, pero la skill lo marca como riesgo alto: si la reputación cae, afecta también al correo con clientes y al del equipo. Lo habitual es enviar el frío desde dominios separados."
---

Para calentar un dominio para email en frío se empieza con poco volumen y conversaciones reales, se sube semana a semana solo cuando rebotes, quejas y colocación lo permiten, y el frío entra poco a poco con la parte más segura de la lista. Esta skill convierte eso en un calendario concreto para tus buzones: cuántos envíos por día en cada semana, cómo se reparten y qué señal decide si se avanza.

Compensa cuando acabas de comprar dominios o crear buzones para outbound y tienes una fecha de campaña encima. Te dice si esa fecha es realista antes de que la descubras con los emails en spam.

## Para qué sirve

El calentamiento suele hacerse con prisa. Se activa una herramienta automática, se esperan unos días y se lanza la secuencia entera con la lista completa. Al principio parece que funciona; a las dos semanas las respuestas caen y nadie sabe por qué.

Los fallos se repiten. Se calienta sin haber comprobado SPF, DKIM y DMARC. Se cuentan solo los primeros emails y se olvida que los seguimientos de los días siguientes multiplican el volumen. Se envía a una lista sin verificar y los rebotes deshacen lo construido. Y cuando algo va mal, se paran todos los buzones a la vez, o ninguno, sin saber cuál falla.

Con un prompt suelto el problema es otro: el modelo te da una tabla con límites diarios y plazos que suenan oficiales y no lo son. Esta skill trabaja con el volumen objetivo que tú fijas, marca sus propios umbrales como criterio y te pide que contrastes lo que dependa de tu proveedor.

Si tus emails ya están cayendo en spam, conviene leer antes [por qué tus emails fríos acaban en spam](/blog/entregabilidad-email-frio).

## Cómo trabaja

Empieza por los bloqueos: autenticación del dominio, si se usa el dominio principal para el frío y si la lista está verificada. Si algo está abierto, va como tarea de la semana 0 y el calentamiento no cuenta hasta resolverlo.

Después calcula si el plazo da. Cuenta las semanas hasta la fecha de lanzamiento y compara la capacidad total de los buzones con los envíos diarios que pide la campaña, seguimientos incluidos. Si no cabe, propone más buzones, más plazo o menos volumen, nunca acortar la rampa.

Con eso monta la rampa: una primera semana sin frío y con poco volumen y, a partir de ahí, cada semana sube como máximo el doble de la anterior, y solo con señales en verde. Para cada semana reparte el volumen entre conversaciones reales, calentamiento automático y frío, que empieza por el segmento más seguro y gana peso poco a poco.

Por último fija las señales: rebote duro, quejas, colocación en bandeja, respuestas de contactos conocidos y reputación en el panel del proveedor, con qué hacer en verde, ámbar y rojo, buzón a buzón.

El orden tiene sentido: si los bloqueos siguen abiertos, el calendario no vale; si el plazo no da, la rampa tiene que cambiar antes de dibujarse.

Si todavía no sabes cuántos buzones necesitas, empieza por [calcular volumen y buzones para llegar al objetivo](/skills/calculo-volumen-outbound) y trae aquí el resultado.

## Un ejemplo

```text
Usa la skill de calentamiento de dominio y buzones. Hemos comprado
2 dominios nuevos con 3 buzones cada uno, creados el 12 de enero.
Queremos lanzar la campaña el 23 de febrero. El volumen objetivo por
buzón cuando esté caliente lo sacamos de la documentación de nuestra
herramienta: [volumen]. SPF y DKIM configurados, DMARC no lo sabemos.
Lista de 2.400 contactos de un export de LinkedIn, sin verificar.
Tenemos una herramienta de calentamiento y acceso al panel de
reputación del proveedor. Secuencia de 4 emails en 12 días.
```

Lo que recibes: un veredicto arriba, que en un caso así diría probablemente que hay dos bloqueos (DMARC sin comprobar y lista sin verificar) y si las seis semanas hasta el 23 de febrero dejan margen para la rampa o se quedan justas si alguna semana no se puede subir; la lista de tareas previas; el calendario semana a semana con envíos por buzón, mezcla y contactos nuevos al día; la tabla de señales con umbrales y acción; el escalonado de los seis buzones; y qué vigilar cuando la campaña ya esté en marcha. Los umbrales propios de la skill van marcados para que los ajustes.

## Cuándo no usarla

No diagnostica un dominio que ya está quemado ni revisa la configuración técnica a fondo: para eso está la [auditoría de entregabilidad del dominio de envío](/skills/auditoria-deliverability-frio). Tampoco escribe los emails ni la secuencia.

Si tus buzones llevan meses enviando con buenos resultados, no necesitas un calentamiento, sino vigilar las mismas señales. Y si no tienes ni herramienta de envío con métricas ni panel de reputación, el plan se apoyará solo en rebotes y respuestas: sigue siendo útil, pero la decisión de subir volumen será menos fiable, y la skill te lo dirá.
