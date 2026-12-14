---
title: "Leads de Google Ads y CRM no coinciden: skill para cuadrarlos"
description: "Skill que cruza las conversiones de Google Ads con los leads del CRM, explica cada diferencia y da la cifra real de leads por campaña."
nombre: "Cuadre de leads entre Google Ads y CRM"
tema: google-ads
pubDate: 2026-12-14
necesita:
  - "Periodo cerrado a comparar"
  - "Export de conversiones de Google Ads por campaña y día"
  - "Export de leads del CRM con fecha, correo, origen y campaña"
  - "Zona horaria de Google Ads y del CRM"
  - "Configuración de las acciones de conversión de lead"
  - "Opcional: gclid en el CRM y export de formularios"
entrega: "Un puente de cifras que va del total de Google Ads a los leads verificables del CRM causa por causa, y una tabla con la cifra real de leads por campaña y su nivel de confianza."
herramientas: ["Google Ads", "CRM", "Hoja de cálculo", "Parámetros de URL"]
preguntas:
  - p: "¿Por qué Google Ads dice más leads que el CRM?"
    r: "Las causas más habituales son acciones de conversión que cuentan el mismo envío dos veces, recuentos de todas las conversiones en lugar de una por clic, conversiones asignadas al día del clic y no al del envío, y leads que llegan al CRM sin la campaña. También puede haber formularios nativos o llamadas que no se sincronizan, o conversiones estimadas por la plataforma."
  - p: "¿Y si el CRM tiene más leads de Google Ads que la plataforma?"
    r: "Suele pasar cuando la etiqueta de conversión no se dispara en algún formulario, cuando hay duplicados en el CRM o cuando el campo de origen se rellena con reglas demasiado amplias. La skill lo separa cruzando registro a registro por gclid o por correo."
  - p: "¿Qué cifra uso para decidir presupuesto, la de Google Ads o la del CRM?"
    r: "Para comparar campañas, la de leads únicos del CRM con origen verificable, con el rango que añaden los de origen dudoso. La de Google Ads sigue siendo la que usa la puja, así que conviene que se acerque a la real, no sustituirla."
  - p: "¿Necesito guardar el gclid en el CRM?"
    r: "No es imprescindible, pero sin gclid ni correo solo se pueden comparar conteos por campaña y día, y la confianza baja. Si no lo guardas, la skill lo incluye entre los arreglos."
---

Cuando los leads de Google Ads y los del CRM no coinciden, la causa casi nunca es una sola: se mezclan fechas distintas, acciones de conversión que cuentan dos veces, duplicados y leads que llegan al CRM sin su campaña. Esta skill cruza los dos exports por fecha, campaña y correo o gclid, explica la diferencia causa por causa y te devuelve cuántos leads ha traído de verdad cada campaña.

Compensa antes de mover presupuesto entre campañas, antes de presentar un informe en el que marketing y ventas van a comparar cifras, o cuando el coste por lead de Google Ads te parece demasiado bueno para lo que ve el equipo comercial.

## Para qué sirve

El escenario típico: Google Ads dice que una campaña ha generado 80 conversiones en el mes y en el CRM hay 50 leads con esa campaña, o ninguna campaña identificable. Cada equipo defiende su número y la conversación se atasca.

Hecho a mano, se suele fallar en tres sitios. Se compara el total de conversiones con el total de leads sin mirar qué acciones de conversión entran en la columna, y si dos acciones cuentan el mismo envío la diferencia parece medio problema de medición. Se compara por mes natural sin tener en cuenta que Google Ads suele asignar la conversión al día del clic y el CRM al día de creación, así que los extremos del mes nunca cuadran. Y se reparten los leads sin origen entre campañas en proporción a las conversiones, que es la forma más rápida de que todo cuadre y de que la cifra no signifique nada.

Un prompt suelto te da la lista de causas posibles. Lo útil es saber cuántos leads explica cada una en tu cuenta, cuáles están probadas y cuáles son suposición.

## Cómo trabaja

Primero fija qué cuenta cada lado: qué acciones de conversión forman el número de Google Ads, si cuentan una o todas las conversiones por clic, si el modelo de atribución reparte crédito con decimales y qué vista del CRM se compara. Si esto no está alineado, el resto no sirve.

Después pone las dos fuentes en el mismo reloj: misma zona horaria y, si existe, la columna de conversiones por fecha de conversión. Con eso cruza registro a registro, por gclid si el CRM lo guarda o por correo normalizado si no, y clasifica cada lead en origen verificable, origen dudoso, sin origen u otra vía.

Luego descuenta duplicados en cada lado, spam y pruebas internas, y revisa lo que Google Ads cuenta y el CRM no ve: formularios nativos, llamadas, conversiones estimadas o formularios que no crean registro. Lo que no se explica queda como residuo, a la vista.

El orden importa porque cada paso reduce la diferencia con evidencia. Si se empieza por las causas que no se pueden comprobar, cualquier hueco acaba explicado con ellas. Si el cuadre destapa acciones de conversión duplicadas o mal elegidas, la [auditoría de acciones de conversión](/skills/auditoria-acciones-conversion) es el siguiente paso; si lo que falla es que el formulario no guarda la campaña, revisa los [campos ocultos y la atribución en formularios](/skills/campos-ocultos-atribucion-formulario).

## Un ejemplo

```text
Usa la skill de cuadre de leads entre Google Ads y CRM.

Periodo: octubre completo.
Te adjunto el export de Google Ads por campaña y día con la
acción "Lead formulario" (conversiones y todas las conv.) y el
export de leads de nuestro CRM con fecha de creación, email,
fuente original, utm_campaign y gclid (solo lo tenemos desde
el día 12).

Google Ads está en hora de Madrid, el CRM en UTC.
La acción cuenta "todas" y usa atribución basada en datos.
También importamos la conversión de GA4, no sé si está
como principal.
```

Lo que devuelve es un veredicto corto con la diferencia total, la causa principal y la confianza; las definiciones que ha usado; el puente de cifras desde el total de Google Ads hasta los leads verificables del CRM, con la evidencia de cada línea; una tabla por campaña con conversiones, leads verificables, leads dudosos y la cifra real en rango; los días con descuadres raros y los arreglos ordenados por el volumen que explican. En un caso como este, lo pendiente de verificar incluiría si la conversión importada de GA4 está sumando en la misma columna.

## Cuándo no usarla

No mide la calidad de los leads ni el coste por oportunidad. Una vez tienes la cifra real por campaña, eso lo hace [calidad de leads por campaña](/skills/calidad-leads-por-campana), que cruza esos leads con las etapas del CRM.

Tampoco es la herramienta para comparar GA4 con el CRM, que tiene sus propias causas, ni para un día en que las conversiones han caído de golpe y hay que saber rápido si se ha roto algo.

Con pocos leads en el periodo, las diferencias por campaña son ruido. Amplía el rango antes de sacar conclusiones. Y aunque arregles todo lo que salga, Google Ads y el CRM seguirán sin coincidir al cien por cien: cuentan cosas distintas, y el objetivo es que la diferencia esté explicada y sea estable.
