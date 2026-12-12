---
title: "Cuántos emails enviar para conseguir una reunión: skill"
description: "Skill que calcula contactos, envíos diarios, buzones y dominios para tu objetivo de reuniones en frío con tus tasas reales, y avisa si no es viable."
nombre: "Calcular volumen y buzones para llegar al objetivo"
tema: outbound
pubDate: 2026-12-12
necesita:
  - "Objetivo de reuniones celebradas y periodo"
  - "Números absolutos de campañas anteriores por etapa"
  - "Emails por secuencia y contactos por cuenta"
  - "Cuentas del ICP disponibles y ya contactadas"
  - "Tu límite diario por buzón y buzones por dominio"
  - "Semanas de calentamiento y buzones ya operativos"
  - "Reuniones que puede atender cada comercial"
entrega: "El embudo invertido desde el objetivo hasta contactos y cuentas, los envíos diarios, los buzones y dominios a crear con su rampa de calentamiento, y un veredicto de viabilidad con las palancas que harían cuadrar el plan."
herramientas: ["Hoja de cálculo", "Datos históricos de campañas"]
preguntas:
  - p: "¿Cuántos emails hay que enviar para conseguir una reunión?"
    r: "Depende de tus propias tasas. Se divide una reunión celebrada entre asistencia, paso de positiva a reunión, respuesta positiva y entrega, y eso da los contactos por reunión; multiplicado por los emails de la secuencia salen los emails. Cualquier cifra genérica sin tus datos es una suposición."
  - p: "¿Qué pasa si no tengo datos de campañas anteriores?"
    r: "La skill no rellena el hueco con medias de internet. Calcula con supuestos que fijas tú, marcados en cada tabla, o te propone un piloto pequeño para medir tus tasas antes de comprar dominios y buzones."
  - p: "¿Por qué la respuesta se mide por contacto y no por email enviado?"
    r: "Porque cada contacto recibe varios emails. Si divides respuestas entre emails enviados, la tasa baja al añadir seguimientos aunque responda la misma gente, y el cálculo de volumen sale torcido."
  - p: "¿La skill decide cuántos emails puede enviar cada buzón?"
    r: "No. Ese tope lo pones tú, a partir de la documentación de tu herramienta y de tu proveedor de buzón o de tu propio criterio. La skill lo usa y nunca lo sube para que el plan cuadre."
---

Para saber cuántos emails hay que enviar para conseguir una reunión, se parte de la reunión y se va hacia atrás con tus tasas reales: asistencia, paso de respuesta positiva a reunión, respuesta positiva y entrega dan los contactos por reunión, y la secuencia los convierte en emails. Esta skill hace esa cuenta para un objetivo completo y la lleva hasta lo que hay que montar: cuentas, contactos, envíos diarios, buzones y dominios, con el calentamiento y la capacidad del equipo dentro del cálculo.

Compensa justo antes de comprometer un objetivo de reuniones de outbound o de comprar infraestructura. Su trabajo más útil es decir que no cuando no cuadra, y explicar qué tendría que cambiar.

## Para qué sirve

El objetivo llega en reuniones al mes y alguien tiene que traducirlo en dominios, buzones y listas. Hecho a mano, salen siempre los mismos fallos.

Se usan tasas por email enviado en lugar de por contacto, y el número de contactos sale inflado o corto según cómo se cuente. Se dimensionan los buzones pensando en primeros toques y, cuando la secuencia está llena, los seguimientos multiplican el volumen real. Se olvida que un buzón nuevo no envía a pleno ritmo hasta que termina el calentamiento, así que el primer mes se pierde. Y casi nadie compara las cuentas que pide el plan con las que existen de verdad en su ICP: hay planes que agotan el mercado en un trimestre.

Con un prompt suelto aparece otro problema: el modelo rellena con tasas y límites de envío que suenan razonables y devuelve un plan exacto construido sobre números que nadie ha medido. Esta skill solo calcula con lo que le das y marca cada supuesto.

## Cómo trabaja

Primero fija el objetivo en reuniones celebradas y en días laborables reales. Después revisa tus tasas desde los números absolutos: comprueba la muestra de cada etapa, separa segmentos que se mezclan y detecta datos mal contados, como más reuniones celebradas que agendadas.

Con las tasas validadas invierte el embudo, redondeando hacia arriba en cada escalón, hasta llegar a contactos y cuentas. Ahí hace la primera prueba de realidad: si el plan consume tu universo de cuentas. Luego pasa a envíos diarios con la secuencia completa, a buzones con tu límite por buzón y una reserva, y a dominios con tu reparto por dominio, aplicando la rampa de calentamiento semana a semana. La última prueba es humana: respuestas que gestionar y reuniones por comercial.

El orden importa porque cada límite puede tumbar el plan por un motivo distinto, y conviene saber cuál manda antes de gastar en infraestructura. Si las tasas que usas están en duda, antes conviene [analizar las métricas de tu campaña en frío](/skills/metricas-campana-outbound) por paso y segmento.

## Un ejemplo

```text
Usa la skill de cálculo de volumen de outbound. Objetivo: 40 reuniones
celebradas al mes de febrero a junio. Te pego los números de las tres
últimas campañas: contactos cargados, rebotes, respondieron, positivas,
agendadas y celebradas, separadas por segmento (agencias y SaaS).
Secuencia de 4 emails en 14 días, 2 contactos por cuenta. Tenemos unas
3.000 cuentas en el ICP y ya hemos escrito a 900 este año; no volvemos
a escribir a una cuenta antes de 6 meses. El tope diario por buzón lo
sacamos de la documentación de nuestra herramienta: [tope]. Usamos
3 buzones por dominio. Calentamos 3 semanas. Hoy hay 6 buzones activos.
Dos comerciales, cada uno puede llevar 12 reuniones a la semana.
```

Lo que recibes: un veredicto en la primera línea, la tabla de tasas con su muestra y su origen, el embudo invertido por semana, cuántas cuentas consume el plan frente a las disponibles, los envíos diarios, los buzones y dominios a crear con la rampa de las primeras semanas, la carga por comercial y, si no cuadra, qué tasa, plazo o número de cuentas haría falta y si alguna vez lo has conseguido. Cada fórmula va con sus números para pasarla a tu hoja de cálculo.

## Cuándo no usarla

No sirve para saber por qué tus emails caen en spam ni para revisar la configuración de los dominios: eso es una [auditoría de entregabilidad del dominio de envío](/skills/auditoria-deliverability-frio). Tampoco calcula cuántas reuniones necesitas para un objetivo de ingresos: si partes de facturación, empieza por el [modelo de crecimiento de pipeline](/skills/modelo-crecimiento-pipeline) y trae aquí la cifra de reuniones.

Si nunca has hecho outbound y no quieres fijar supuestos, el resultado útil será el tamaño de un piloto, no un plan anual. Y si tu operación es sobre todo de LinkedIn o teléfono, la parte de buzones y dominios no aplica: el embudo invertido sí, pero la capacidad se mide con otros topes.
