---
title: "Cómo presentar resultados de marketing a dirección: skill para IA"
description: "Skill que convierte las cifras y gráficos del mes en cinco a siete puntos para el comité, con hipótesis, evidencia, riesgo, decisión y objeciones."
nombre: "Narrativa de datos para comité de dirección"
tema: analitica
pubDate: 2026-12-19
necesita:
  - "Cifras y gráficos del periodo"
  - "Objetivo o plan de esas métricas"
  - "Decisión que quieres pedir, o ninguna"
  - "Cargos del comité y tiempo para presentar"
  - "Opcional: histórico, cambios del mes y preguntas pasadas"
entrega: "Un documento de dos páginas con el mensaje central, cinco a siete puntos con hipótesis, evidencia, riesgo y relación con la decisión, la ficha de la decisión, el guion de gráficos y las respuestas preparadas a las objeciones probables."
herramientas: ["Hoja de cálculo", "Informes de marketing", "Diapositivas o capturas de gráficos"]
preguntas:
  - p: "¿Cuántos puntos debe tener una presentación de resultados para dirección?"
    r: "La skill trabaja con cinco a siete. Menos suele dejar fuera alguna causa importante y más convierte la reunión en un repaso de métricas. Si los datos no dan para cinco puntos con evidencia, entrega menos y lo dice."
  - p: "¿En qué se diferencia del informe mensual de marketing?"
    r: "El informe mensual calcula las cifras desde los exports de GA4, CRM y anuncios. Esta skill parte de cifras ya calculadas y las ordena en un relato que lleva a una decisión, con las objeciones del comité respondidas de antemano."
  - p: "¿Qué hago si no tengo ninguna decisión que pedir?"
    r: "La skill propone dos o tres decisiones posibles a partir de tus datos y te pide que elijas. Si de verdad no hay ninguna, el relato se presenta como informativo y lo dice abiertamente, sin inventar una petición."
  - p: "¿Puede leer los datos de un gráfico en imagen?"
    r: "Sí, pero transcribe los valores en una tabla y te pide que los confirmes antes de usarlos. Hasta entonces, cada valor leído de una imagen va marcado como supuesto."
---

Para presentar resultados de marketing a dirección no basta con enseñar los gráficos del mes: hay que contar en cinco a siete puntos dónde estás frente al objetivo, por qué y qué necesitas que decida el comité. Esta skill coge las cifras y gráficos que ya tienes y los convierte en ese relato, con la hipótesis, la evidencia, el riesgo y la decisión de cada punto, y con respuestas preparadas para las objeciones más probables. Compensa cuando el informe ya está hecho pero la reunión siempre acaba en preguntas que nadie esperaba y sin decisión.

## Para qué sirve

El problema de casi todas las presentaciones de marketing al comité no son los datos, sino el orden. Se enseñan veinte gráficos con títulos como "Evolución de leads" y el comité tiene que adivinar qué significan. Lo malo aparece al final, cuando ya no queda tiempo. Una hipótesis se presenta como hecho y alguien de finanzas la desmonta con otra cifra. La reunión termina sin que se haya pedido nada concreto.

Con un prompt suelto ("resume estos datos para dirección") pasa algo parecido: el asistente describe cada gráfico, mezcla métricas que no se relacionan con ingresos con las que sí y rellena causas que los datos no sostienen. El resultado suena bien y no aguanta la primera pregunta.

La skill obliga a otra disciplina: cada punto afirma algo con cifra, dice cuánto de lo que afirma está comprobado y qué riesgo tiene, y todo apunta a la decisión que se pide.

## Cómo trabaja

El método sigue siete pasos, y el orden importa:

1. **Inventario de cifras**: periodo, fuente y definición de cada número, y comprobación de que las sumas cuadran y de que "lead" significa lo mismo en todo el material. Lo que no cuadra va a una lista de dudosas.
2. **Señal y ruido**: cada métrica se compara con el objetivo, con el mes anterior, con el año anterior y con el rango de los últimos meses. Solo entra en el relato lo que sale de lo normal, mueve la distancia al objetivo o afecta a la decisión.
3. **La decisión primero**: aprobar, reasignar, parar, aceptar un riesgo o solo informar. Como máximo dos, con opciones, recomendación y coste de no decidir.
4. **Los puntos**: titular con cifra, hipótesis, evidencia etiquetada como comprobada, indicio o suposición, riesgo y relación con la decisión. Lo que más pesa va arriba, aunque sea malo.
5. **Gráficos**: uno por punto como máximo, con el titular como título. El resto, al anexo.
6. **Objeciones**: entre cinco y ocho, sacadas de las preguntas pasadas del comité, de los puntos con evidencia débil y de la lógica de cada cargo.
7. **Prueba de lectura**: el relato completo en 30 segundos.

La decisión se fija antes de escribir los puntos porque el relato se construye hacia atrás desde ella. Si se escribe primero el relato, acaba siendo un recorrido por los datos con una petición pegada al final.

Si todavía no tienes las cifras del mes calculadas, empieza por el [informe mensual de marketing](/skills/informe-mensual-marketing) y usa esta skill después. Si lo que necesitas es decidir qué métricas debe ver dirección cada mes, eso es el [dashboard de una página para dirección](/skills/dashboard-direccion-una-pagina).

## Un ejemplo

```text
Te adjunto el informe de marketing de noviembre: tabla de leads,
oportunidades y gasto por canal, y cuatro capturas de gráficos.
Objetivo del trimestre: 120 oportunidades. El comité son la CEO,
el director financiero y la directora comercial; tengo 15 minutos.
Quiero pedir que se mueva parte del presupuesto de eventos a
LinkedIn Ads. En octubre preguntaron por qué subía el coste por lead.
```

La skill primero transcribe los valores de las capturas y te pide que los confirmes. Luego devuelve el mensaje central en una frase, una tabla de cinco o seis puntos (por ejemplo, uno que explique qué canal concentra la variación del mes, otro sobre si los leads nuevos llegan a oportunidad y otro con el riesgo de mover presupuesto antes de que acabe el ciclo de venta), la ficha de la decisión con la opción de no hacer nada, el guion de gráficos y una tabla de objeciones. En esa tabla estaría, por ejemplo, la pregunta previsible del director financiero sobre el plazo de retorno, con la respuesta y el dato de apoyo, o con la frase honesta si ese dato todavía no existe.

## Cuándo no usarla

- Si las cifras todavía no están calculadas ni cuadradas: la skill detecta incoherencias, pero no reconstruye el informe desde los exports.
- Si la discusión de fondo es qué canal merece el mérito de cada venta. Ese debate es de atribución, y conviene tenerlo antes ([por qué el último clic te miente](/blog/atribucion-ultimo-clic-miente)).
- Si buscas un diseño de diapositivas. La skill entrega el contenido, el orden y el título de cada gráfico, no la maquetación.
- Si quieres que los datos digan algo que no dicen. La skill marca lo que es suposición y no suaviza lo malo: ese es precisamente su valor ante un comité.
