---
title: "Control de calidad de datos de marketing: skill de panel semanal"
description: "Skill que revisa cada semana tus volúmenes de GA4, fuentes, formularios y CRM, marca lo que está fuera de rango y dice qué informes puedes usar."
nombre: "Panel semanal de salud del dato"
tema: analitica
pubDate: 2026-12-14
necesita:
  - "Eventos de GA4 por semana"
  - "Sesiones por fuente y medio por semana"
  - "Leads del CRM por origen y formulario"
  - "Envíos por formulario, si los tienes"
  - "Zona horaria y día de inicio de semana"
  - "Opcional: cambios, campañas y festivos del periodo"
entrega: "Un panel con el estado de cada métrica frente a su rango esperado, el cruce por formulario, qué informes se pueden usar esa semana y la lista priorizada de lo que hay que revisar."
herramientas: ["GA4", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cada cuánto conviene revisar la calidad de los datos de marketing?"
    r: "Una vez por semana, con la semana cerrada y antes de que salga cualquier informe. Es lo bastante frecuente para pillar una etiqueta rota antes de que contamine un mes entero y lo bastante espaciado para que el volumen sea legible."
  - p: "¿Cuántas semanas de histórico necesita?"
    r: "Lo ideal son 8 a 12 semanas cerradas. Con menos de 4, la skill no calcula rangos y se limita a las reglas fijas, como eventos a cero o formularios que no llegan al CRM."
  - p: "¿Qué diferencia hay con detectar anomalías de tráfico?"
    r: "La detección de anomalías busca la causa de un pico o una caída concreta en la serie diaria. Este panel es una revisión rutinaria de la medición completa, con el cruce entre fuentes y la decisión de qué informes son fiables esa semana."
  - p: "¿Necesita acceso a GA4 o al CRM?"
    r: "No. Trabaja con los exports que pegas o subes, en CSV o en una tabla. Las correcciones las hace después quien tenga permisos sobre las etiquetas, la web o el CRM."
---

El control de calidad de datos de marketing consiste en comprobar, antes de leer cualquier informe, que las cifras que lo alimentan siguen midiendo lo mismo que la semana anterior. Esta skill lo convierte en un panel semanal: toma tus volúmenes por evento de GA4, por fuente de tráfico, por formulario y por origen de lead en el CRM, calcula el rango normal de cada métrica con tu histórico y marca en verde, ámbar o rojo lo que se sale.

Compensa cuando varias personas usan los mismos datos para decidir presupuesto, cuando la web cambia a menudo o cuando ya te ha pasado que un formulario estuvo semanas sin registrar leads y nadie se dio cuenta hasta el informe mensual.

## Para qué sirve

El fallo de medición más caro no es el que se ve, sino el que pasa desapercibido. Alguien publica una plantilla nueva y el evento de envío deja de dispararse en una página. Una integración cambia y los leads entran en el CRM sin origen. Una campaña sale con UTM escritas a mano y el tráfico se reparte entre "LinkedIn", "linkedin" y "lnkd". Los informes siguen saliendo, con conclusiones que parecen razonables, sobre datos rotos.

Revisarlo a mano cada semana suele fallar en tres puntos. Se mira el total y no el detalle por formulario, así que un formulario a cero se esconde detrás de otro que sube. Se compara solo con la semana anterior, que puede haber sido rara por un festivo o una campaña. Y se confunde un cambio real de demanda con un fallo de tracking, o al revés.

Con un prompt suelto obtienes una lista genérica de cosas que pueden fallar en GA4. Lo que hace falta es un criterio fijo, repetible cada semana, que diga qué está fuera de lo normal en tus datos y qué informe queda afectado.

## Cómo trabaja

La primera vez define el panel: entre 10 y 20 métricas de volumen, de proporción y de integridad, con su fuente, el informe que depende de cada una y quién la arregla. Si ya tienes un [diccionario de métricas](/skills/diccionario-de-metricas), lo usa tal cual.

Después normaliza: solo semanas cerradas, misma zona horaria y mismo día de inicio en todas las fuentes, y nombres de fuente y formulario unificados, dejando constancia de las variantes que encuentra.

Con eso calcula el rango esperado de cada métrica a partir de la mediana de las últimas semanas, excluyendo las que estén anotadas como anómalas, y aplica reglas fijas que no dependen del histórico: un evento clave a cero, un formulario que recibe envíos pero no crea leads, un valor de fuente que no existía.

Luego cruza las fuentes formulario a formulario. Si los envíos, el evento de GA4 y los leads del CRM se mueven juntos, es demanda real. Si solo se mueve uno, es medición. Si cambia la proporción entre dos de ellos y se mantiene, algo ha cambiado en la integración. Cuando ese cruce destapa una diferencia grande entre GA4 y el CRM, el siguiente paso es el [cuadre de leads entre GA4 y CRM](/skills/cuadre-ga4-vs-crm).

Termina decidiendo qué informes se pueden usar, cuáles llevan una nota y cuáles esperan a la revisión. El orden importa: sin normalizar, cualquier desfase horario parece una caída; sin rangos propios, todo se juzga contra una semana que puede no ser representativa.

## Un ejemplo

```text
Usa la skill de panel semanal de salud del dato.

Te pego tres exports de las últimas 10 semanas cerradas:
- GA4: eventos por semana (generate_lead, form_start,
  click_demo, page_view).
- GA4: sesiones por fuente / medio por semana.
- CRM: leads creados por semana, con fuente original y
  formulario de entrada.

Las dos herramientas están en hora de Madrid y la semana
empieza en lunes. La semana del 30 de noviembre lanzamos
un webinar. El informe de campañas sale los martes y el
de dirección, a final de mes.
```

La respuesta empieza con un veredicto de tres líneas y sigue con la tabla del panel, métrica por métrica, con su base, su rango y su estado. Después vienen las reglas fijas que no se cumplen, el cruce por formulario, la lista de informes con su estado y la nota que debe llevar cada uno, y las comprobaciones ordenadas por cuántos informes bloquea cada problema. En este caso marcaría la semana del webinar como anotada, para que no entre en la base de las semanas siguientes.

## Cuándo no usarla

Si ya sabes que algo se ha caído de golpe y necesitas encontrar la causa hoy, la [detección de anomalías en tráfico y leads](/skills/deteccion-anomalias-trafico) va más directa a ese caso. Este panel es una rutina, no una investigación.

Tampoco audita cómo está montada la medición ni propone eventos nuevos: si el problema es que los eventos están mal definidos desde el principio, el panel solo te dirá que son estables, no que sean correctos.

Con muy poco volumen, por ejemplo unos pocos leads por semana, los rangos no dicen gran cosa. La skill lo avisa y juzga por diferencias absolutas, pero en ese caso conviene revisar cada formulario con un envío de prueba en lugar de fiarse de las estadísticas.
