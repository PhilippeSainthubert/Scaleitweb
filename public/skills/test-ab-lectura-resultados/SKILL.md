---
name: test-ab-lectura-resultados
description: Revisa si el ganador de un test A/B de landing o de email aguanta antes de implementarlo. No recalcula la significancia: parte del valor p y el intervalo que ya dan la herramienta de test o la skill calculo-muestra-test-ab, y se centra en lo que el valor p no ve. Comprueba si las fuentes cuadran entre herramienta de test, GA4, CRM y plataforma de email, cómo se partió la lista, las aperturas infladas por la privacidad, las horas desde el envío, la calidad del lead y las bajas detrás de la conversión, el efecto novedad y la métrica cambiada a posteriori. Cierra con una decisión: implementar, descartar, seguir o repetir. Úsala cuando pregunten si el ganador que marca la herramienta es real, si un test A/B de landing o de email es fiable, si la variante ganadora trae leads peores o cómo leer un test de asunto.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/test-ab-lectura-resultados
---

# Lectura de resultados de test A/B de landing y email

Esta skill entrega un veredicto sobre si la conclusión de un test A/B de landing o de email ya lanzado se sostiene más allá de la significancia: fuentes, montaje, particularidades del email y calidad de lo que convierte. No calcula la significancia ni la muestra (para eso está calculo-muestra-test-ab o la propia herramienta de test), no diseña el test y no propone qué testear después, salvo como nota final.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje, antes de revisar nada:

**Obligatorio**

1. Qué se testeó: canal (landing o email), qué cambia entre variantes y cuál es el control.
2. Por variante: visitantes únicos o emails entregados, y conversiones de la métrica principal.
3. La métrica principal que se fijó antes de lanzar (solicitud de demo, clic en el email, formulario enviado).
4. Fechas de inicio y fin, o días que lleva activo. En email, fecha y hora de envío de cada variante.
5. El reparto previsto (50/50, 33/33/33...) y, en email, cómo se partió la lista.
6. La lectura estadística ya hecha: comprobación del reparto, valor p e intervalo de la diferencia, de la herramienta de test o de la skill calculo-muestra-test-ab.

**Opcional y muy útil**

- Métricas de calidad o de control por variante: leads cualificados, oportunidades, rebote, bajas, quejas de spam, rebotes de email.
- Datos por día o por semana.
- El efecto mínimo y la regla de parada si se escribieron antes de lanzar.
- De qué fuente sale cada número: herramienta de test, GA4, CRM o plataforma de email.

Si falta la lectura estadística, no la calcules aquí: pide que la saquen con su herramienta de test o con calculo-muestra-test-ab, haz igualmente los pasos que no dependen de ella y marca la decisión como provisional. Si falta la métrica principal decidida de antemano, pregunta cuál era. Si nadie la fijó, dilo en el veredicto: elegirla ahora, mirando qué métrica sale mejor, invalida la lectura. Si solo te dan porcentajes sin los números absolutos, pide los recuentos. Un 4% sobre 50 visitas y un 4% sobre 5.000 no se leen igual.

## Proceso

### Paso 1. Comprueba la unidad y la fuente

Confirma que el denominador es la unidad que se repartió. Si la herramienta asigna por usuario, el denominador son usuarios, no sesiones ni páginas vistas. En email, el denominador son los entregados, no los enviados.

Si los números vienen de dos fuentes distintas (la herramienta de test para las visitas y el CRM para los leads), avisa de que pueden no cuadrar por cookies, bloqueadores o formularios sin atribuir, y trabaja con una sola fuente por métrica. Si la herramienta y el CRM dan ganadores distintos, no elijas la que conviene: entrégalo como discrepancia a resolver.

### Paso 2. Revisa cómo se montó en ese canal

**En email:**

- Descarta las aperturas como métrica principal: la protección de privacidad de varios clientes de correo registra aperturas que nadie hizo, y eso contamina la comparación. Usa clics, respuestas o conversiones. Si el test era de asunto y solo hay aperturas, lee el resultado como indicio y dilo.
- Pregunta cómo se partió la lista. Si fue por orden (alfabético, fecha de alta, los primeros mil), las mitades no son comparables. Tiene que ser aleatorio.
- Comprueba que las dos variantes salieron a la misma hora. Si una salió el martes por la mañana y otra por la tarde, el test compara horas de envío, no asuntos.
- Un envío es un único momento: el test se cierra cuando la mayoría de clics ya ha llegado. Pregunta cuántas horas o días han pasado desde el envío si no lo dicen.

**En landing:**

- Pregunta si la página, el formulario o las campañas que llevan tráfico cambiaron a mitad de test. Si cambiaron, el test mezcla dos periodos.
- Si la variante va en otra URL con redirección, pregunta si tarda más en cargar: esa diferencia entra en el resultado.

### Paso 3. Recoge la lectura estadística, no la rehagas

Comprueba que la lectura que te pasan usa los mismos recuentos, la misma unidad y la misma métrica principal que has fijado en el paso 1. Si no coinciden, dilo: la significancia se calculó sobre otra cosa y hay que repetirla con los datos buenos.

Anota tres cosas, tal como vienen: si el reparto se dio por correcto, el valor p y el intervalo de la diferencia. Si la lectura marca desequilibrio de muestra, para aquí y entrega solo ese diagnóstico junto con lo que hayas visto en el paso 2. Si el intervalo cruza el cero, no hay ganador que defender, y los pasos siguientes solo sirven para saber si merece la pena seguir o repetir.

### Paso 4. Mira lo que hay detrás de la conversión

Este es el paso que más cambia decisiones. Un formulario más corto suele traer más leads y peores. Un asunto más agresivo puede subir los clics y las bajas.

Monta el embudo por variante con lo que te den:

- Landing: visitantes, conversiones, leads cualificados, oportunidades.
- Email: entregados, clics, conversiones, bajas, quejas de spam, rebotes.

Calcula la calidad sobre el denominador original, no sobre las conversiones: leads cualificados por cada mil visitantes, no por cada lead. Así se ve si la variante trae más leads buenos en total o solo más leads.

Con pocos leads cualificados u oportunidades, la diferencia no va a ser significativa. Léela como dirección, dilo y no la uses para tumbar ni para rescatar el resultado principal. Si la principal gana y una métrica de control empeora de forma clara (más bajas, menos oportunidades por visitante), el veredicto no es "implementar" sin más. Si no hay datos de calidad, di que la decisión se toma sin saber si los leads extra valen lo mismo.

### Paso 5. Estabilidad y forma de mirar

- **Efecto novedad.** Con datos por semana, una variante que gana solo la primera semana y luego se iguala suele ser novedad. Dilo.
- **Miradas repetidas.** Si alguien miró el test cada día con intención de parar en cuanto saliera significativo, el valor p ya no vale lo que parece. Exige un valor p bastante por debajo de 0,05 y que el resultado se mantenga estable en las últimas semanas.
- **Métrica cambiada.** Si la principal no gana y otra sí, el test no ha ganado. Anota la otra como hipótesis.
- **Segmentos.** No uses móvil, sector o fuente para rescatar un test que no ganó en total. Si un segmento destaca, anótalo como hipótesis para otro test.

### Paso 6. Decisión

Parte de lo que dice la lectura estadística y decide si se sostiene, se rebaja o se anula. Elige una sola:

- **Implementar:** la lectura estadística da ganador, el montaje está limpio, las fuentes cuadran y no hay daño en las métricas de calidad o de control.
- **Descartar la variante:** la lectura estadística la da por peor o por empate claro, o gana en la principal con daño claro en la calidad.
- **Seguir:** el montaje está limpio pero la lectura estadística dice que falta muestra, o en email aún no ha pasado el tiempo suficiente desde el envío.
- **Repetir:** desequilibrio de muestra, lista partida por orden, envíos a horas distintas, cambios a mitad de test o fuentes que no cuadran.

## Qué entregas

1. **Veredicto** en tres líneas: decisión, si la lectura estadística se sostiene (sí, con matices o no) y el motivo principal.
2. **Comprobaciones de montaje:** fuente de cada métrica, cómo se partió la lista y hora de envío (email) o cambios a mitad (landing), tiempo desde el envío.
3. **Lectura estadística recibida:** de dónde sale, si cuadra con los recuentos, reparto, valor p e intervalo, copiados sin recalcular.
4. **Embudo de calidad:** tabla con cada métrica de calidad o de control por variante, sobre el denominador original, y una línea de lectura.
5. **Riesgos de la lectura:** miradas repetidas, efecto novedad, métrica cambiada, fuentes mezcladas.
6. **Supuestos y pendiente de verificar.**

Extensión: una página. Sin introducciones.

## Reglas

- No inventes datos. Si falta un recuento, no lo estimes: pídelo o deja la celda vacía y explica por qué.
- No recalcules ni sustituyas la significancia. Si no te la dan, la decisión es provisional.
- No declares ganador si la lectura estadística no lo da, con desequilibrio de muestra o con una lista partida por orden.
- No uses aperturas como métrica principal de un test de email.
- No presentes la mejora relativa sin su intervalo.
- No proyectes la ganancia a un año ni a ingresos salvo que lo pidan, y en ese caso usa el extremo bajo del intervalo y marca cada supuesto.
- No cambies la métrica principal a posteriori. Si la que se fijó no gana y otra sí, dilo así.
- Marca como "Supuesto:" todo lo que no venga en los datos (reparto previsto, unidad de asignación, fecha de corte) y como "Pendiente de verificar:" lo que el usuario debe comprobar en su herramienta.
- No prometas que el resultado se mantendrá al implementarlo: el test mide un periodo y un tráfico concretos.
