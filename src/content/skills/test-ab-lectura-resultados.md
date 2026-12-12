---
title: "Cómo saber si un test A/B es significativo: skill landing y email"
description: "Skill que revisa si el ganador de tu test A/B de landing o email aguanta: fuentes, montaje, aperturas, calidad del lead y bajas, con decisión."
nombre: "Lectura de resultados de test A/B de landing y email"
tema: analitica
pubDate: 2026-12-12
necesita:
  - "Qué se testeó y cuál es el control"
  - "Visitantes o emails entregados por variante"
  - "Conversiones de la métrica principal por variante"
  - "Fechas del test, reparto previsto y cómo se partió la lista"
  - "Valor p e intervalo que ya da tu herramienta o la skill de dimensionado"
  - "Opcional: leads cualificados, oportunidades, bajas o datos por semana"
entrega: "Un veredicto de una página: comprobaciones de montaje, la lectura estadística recibida y si cuadra, embudo de calidad por variante y una decisión entre implementar, descartar, seguir o repetir."
herramientas: ["Herramienta de test A/B", "GA4", "Plataforma de email marketing", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué valor p hace falta para que un test A/B sea significativo?"
    r: "La convención es 0,05 en una prueba bilateral con una sola variante frente al control. Esta skill no lo calcula: toma el valor p de tu herramienta o de la skill de dimensionado, y si el test se miró a diario para pararlo pronto, pide un margen mayor."
  - p: "¿Puedo leer un test de asunto de email por las aperturas?"
    r: "Solo como indicio. Algunos clientes de correo registran aperturas que nadie hizo por su protección de privacidad, así que la skill prioriza clics, respuestas o conversiones y avisa cuando solo hay aperturas."
  - p: "¿Qué hago si el test no es significativo?"
    r: "Depende del intervalo. Si es estrecho y está centrado en cero, las variantes rinden parecido y puedes elegir por criterio. Si es ancho, falta muestra: sigues hasta la prevista o, si el tráfico no da, decides por criterio y lo documentas."
  - p: "¿En qué se diferencia de la skill de dimensionado y lectura de test A/B?"
    r: "Esa skill calcula muestra y días antes de lanzar y, al terminar, lee reparto, significancia e intervalo. Esta no calcula la significancia: la recibe de esa skill o de tu herramienta y revisa lo que el valor p no ve, como fuentes que no cuadran, cómo se partió la lista y a qué hora salió cada email, aperturas, y la calidad del lead y las bajas de cada variante. Si solo necesitas saber si el resultado es significativo, usa la otra."
---

Para saber si un test A/B es significativo necesitas los recuentos de cada variante, no los porcentajes, y para saber si su ganador es fiable necesitas mirar además cómo se montó y qué trae cada variante detrás de la conversión. La significancia la calcula el [dimensionado y lectura de test A/B](/skills/calculo-muestra-test-ab) o tu herramienta de test; esta skill parte de ese resultado y revisa un test de landing o de email terminado, o a punto de terminar: comprueba fuentes y montaje, las particularidades del email y la calidad del lead o las bajas por variante, y te dice qué decisión se sostiene. Compensa cuando la herramienta ya marca un ganador y alguien va a implementarlo.

## Para qué sirve

La pregunta "¿ha ganado la B?" suele responderse mirando el panel de la herramienta y el porcentaje en verde. Ahí empiezan los problemas, y la mayoría no son de estadística.

El primero es el montaje. Si una variante recibió bastante menos tráfico del previsto, casi siempre hay un fallo de implementación detrás. En email pasa algo parecido cuando la lista se parte por orden en vez de al azar, o cuando cada variante sale a una hora distinta: el test acaba comparando listas u horas, no asuntos.

El segundo es la fuente. Las visitas salen de la herramienta de test, los leads del CRM y los clics de la plataforma de email, y no siempre cuadran. Si cada una da un ganador distinto, elegir la que conviene es la forma más rápida de engañarse.

El tercero es no mirar detrás de la conversión. Un formulario más corto trae más leads, pero puede traer peores. Un asunto más llamativo sube los clics y también las bajas. Cambiar la métrica principal a la que mejor salió, una vez vistos los datos, es otra forma de declarar un ganador que no lo es.

## Cómo trabaja

La skill sigue un orden fijo, de lo que invalida el test a lo que lo matiza:

1. **Unidad y fuente.** Confirma que el denominador es lo que se repartió (usuarios en landing, entregados en email) y que cada métrica sale de una sola fuente.
2. **Montaje según el canal.** En email: aperturas fuera como métrica principal, partición aleatoria de la lista, misma hora de envío y tiempo suficiente desde el envío. En landing: cambios a mitad de test y redirecciones.
3. **Lectura estadística recibida.** No la rehace: comprueba que el valor p y el intervalo que le pasas se calcularon con los mismos recuentos y la misma métrica, y si marcan desequilibrio de muestra, se para ahí.
4. **Embudo de calidad.** Leads cualificados, oportunidades, bajas o quejas por variante, calculados sobre el denominador original para ver si hay más leads buenos o solo más leads.
5. **Estabilidad.** Efecto novedad por semana, miradas repetidas y métrica cambiada a posteriori.
6. **Decisión.** Implementar, descartar, seguir o repetir, partiendo de la lectura estadística y diciendo si se sostiene, se rebaja o se anula.

El orden importa porque cada paso puede anular los siguientes: no tiene sentido discutir un valor p sobre una lista mal partida o fuentes que no cuadran, ni implementar una mejora de conversión que empeora la calidad del lead.

## Un ejemplo

```text
Lee este test A/B y dime si es concluyente.

Canal: landing de solicitud de demo.
Cambio: formulario de 7 campos (control) frente a 4 campos (variante B).
Reparto previsto: 50/50 por usuario. Métrica principal: solicitud de demo.
Fechas: del 3 al 30 de noviembre, cuatro semanas completas.
Control: [visitantes] y [solicitudes].
Variante B: [visitantes] y [solicitudes].
Del CRM: solicitudes que pasaron a oportunidad en cada variante.
Fuente: visitas de la herramienta de test, solicitudes del CRM.
Lectura de la herramienta: [valor p] e [intervalo de la diferencia].
```

Te devuelve un veredicto de tres líneas, las comprobaciones de montaje, la lectura estadística que le pasaste y si cuadra con los recuentos, el embudo de oportunidades por cada mil visitantes en cada variante y una decisión concreta. Si las dos fuentes no cuadran o el reparto se desvió, te lo dice antes de dar ningún ganador.

## Cuándo no usarla

Si todavía no has lanzado el test, llegas pronto: calcula primero la muestra y los días con el dimensionado y lectura de test A/B. Esa misma skill te basta si solo quieres saber si el resultado de un test de web es significativo y no tienes datos de calidad ni de email que revisar. Si no tienes claro qué testear, empieza por el [banco de hipótesis para test A/B](/skills/hipotesis-test-ab).

No sirve para tests de anuncios, donde la plataforma reparte el tráfico con su propio criterio: para eso está la [lectura de resultados de un test A/B de anuncios](/skills/lectura-resultados-test-ab-ads). Tampoco para métricas continuas como ingresos por visitante o tiempo en página: está pensada para conversión binaria, convierte o no convierte.

Y no arregla un test mal montado. Si el reparto está roto, la lista se partió por orden o la página cambió a mitad, la skill te lo dirá, pero la única salida es repetirlo.
