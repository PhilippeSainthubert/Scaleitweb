---
name: hipotesis-test-ab
description: Convierte hallazgos de analítica, grabaciones de sesión, encuestas o un informe de auditoría en un banco de hipótesis de test A/B bien formuladas. Cada hipótesis sale con su evidencia y su fuerza, la causa que explica el comportamiento, la variante descrita al detalle, la métrica primaria y las de guardia, una comprobación de si hay volumen suficiente para concluir y una puntuación de prioridad. Úsala cuando pidan cómo formular hipótesis para un test A/B, montar un backlog o roadmap de experimentos de CRO, priorizar ideas de test, convertir los hallazgos de una auditoría en experimentos o decidir qué testear primero en una web B2B.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/hipotesis-test-ab
---

# Banco de hipótesis para test A/B

Esta skill convierte una lista de hallazgos en hipótesis de test que se pueden ejecutar y priorizar, cada una con su métrica primaria, su variante descrita y su puntuación. No ejecuta el test, no maqueta la variante y no analiza resultados.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Los hallazgos de partida**, pegados tal cual: el informe de auditoría, las notas de las grabaciones, los números de GA4, las respuestas de una encuesta o la lista de ideas del equipo.
2. **La página o el flujo afectado**: URL, texto pegado o capturas, para poder describir la variante contra algo real.
3. **Los números del embudo**: sesiones y conversiones al mes de cada paso, reparto por dispositivo y por fuente, y el periodo al que corresponden.
4. **Qué vende la empresa y a quién**, en una frase, con el cargo que decide y lo que cuenta como lead bueno.
5. **Con qué herramienta se testea** y qué sabe hacer: repartir tráfico, segmentar por origen o dispositivo, medir eventos propios. Si no lo saben, que lo comprueben antes de diseñar nada.

Opcional y muy útil: resultados de tests anteriores (lo más valioso que hay), mapas de calor y scroll, objeciones que escuchan los comerciales, calendario de campañas y restricciones técnicas o legales.

Si solo te dan ideas sueltas sin evidencia, trabájalas igual, pero cada una sale marcada con evidencia baja y se prioriza por debajo de las que vienen de un dato. Si no hay volúmenes, haz todo menos el paso 6, dilo en la primera línea y deja la viabilidad pendiente.

## Proceso

### Paso 1. Separa hallazgos de ideas y mide la evidencia

Para cada entrada escribe qué se observó, dónde, con qué fuente, en qué periodo y sobre cuántos casos. Luego clasifica la fuerza:

- **A**: dato cuantitativo con denominador y periodo claros. "El 78% abandona el paso 2, sobre 1.200 sesiones del último mes."
- **B**: patrón cualitativo repetido. "En 12 de 20 grabaciones el usuario hace scroll arriba y abajo en la tabla de precios antes de salir."
- **C**: heurística, buena práctica u opinión del equipo, sin observación detrás.

Errores típicos: confundir la solución con el hallazgo ("hay que poner un vídeo" no es un hallazgo), aceptar un porcentaje sin denominador, y mezclar periodos con campañas distintas, que es la forma más rápida de explicar un cambio de tráfico como si fuera un cambio de comportamiento.

Si el dato viene de GA4, comprueba que el evento mide de verdad lo que el nombre promete. Un hallazgo construido sobre un evento mal implementado produce una hipótesis falsa con pinta de sólida.

### Paso 2. Decide qué merece un test

No todo hallazgo es un experimento. Reparte en tres destinos:

- **Arreglo directo**: algo roto o que miente (un enlace caído, un campo que falla en móvil, un precio desactualizado, un formulario que no envía). Se corrige hoy. Testear si funcionar es mejor que no funcionar es tirar tráfico.
- **Falta información**: el hallazgo apunta a algo que no se está midiendo. Antes del test va la medición.
- **Candidato a test**: hay una decisión real con dos opciones defendibles.

Fuera quedan también los cambios ya cerrados por marca, legal o producto. Dilo y no los conviertas en hipótesis.

### Paso 3. Explica el porqué antes de proponer el cambio

Entre el hallazgo y la solución hay una causa, y ahí es donde se gana o se pierde el test. Escribe dos o tres causas posibles del comportamiento observado, elige la más probable y di qué dato la confirmaría.

Ejemplo del salto que hay que evitar: el hallazgo es "abandono alto en el formulario" y la idea automática es "reducir campos". Pero la causa puede ser otra: no saben qué va a pasar después de enviar, el precio no aparece por ninguna parte y temen una llamada comercial, o el formulario pide el teléfono cuando el visitante solo quería un documento. Cada causa lleva a una variante distinta y a un aprendizaje distinto.

Una hipótesis sin causa escrita gana o pierde sin enseñar nada.

### Paso 4. Escribe la hipótesis con la plantilla

Usa siempre esta estructura:

> Porque observamos **[evidencia, con fuente y número]**, creemos que **[cambio concreto]** en **[página o paso, para este segmento y dispositivo]** hará que **[métrica primaria]** suba o baje **[dirección]**, porque **[causa del paso 3]**. Lo sabremos si la métrica se mueve en esa dirección sin empeorar **[métricas de guardia]**.

Dos filtros antes de darla por buena:

- Tiene que poder salir falsa. Si no existe un resultado que la tumbe, no es una hipótesis.
- Nada de "mejorar la experiencia", "optimizar el embudo" o "modernizar la página". Si el cambio no se puede describir en una frase que un diseñador ejecute sin preguntar, todavía no está.

### Paso 5. Métrica primaria y métricas de guardia

Una sola métrica primaria por hipótesis, elegida antes de lanzar. Regla: la métrica más cercana al cambio que siga significando algo para el negocio.

En B2B esto importa más de lo normal. El envío de formulario no es el final: un test que sube los envíos un tercio y llena el CRM de correos genéricos no ha ganado nada. Añade siempre una métrica de negocio como secundaria (leads que pasan el filtro, reuniones celebradas, oportunidades creadas), aunque tarde semanas en poder leerse y no decida el test por sí sola.

Define dos o tres métricas de guardia: lo que no puede empeorar aunque suba la primaria. Las típicas son la calidad del lead, el avance al paso siguiente, el ticket medio y las bajas de la lista.

Para cada métrica anota con qué evento se mide y si ese evento existe hoy. Si no existe, implementarlo es un requisito previo del test, no un detalle.

### Paso 6. Comprueba si el test puede concluir

Con las conversiones mensuales del paso que mide la métrica primaria, estima si el test llegará a algo. El cálculo exacto lo hace una calculadora de tamaño muestral, con la tasa base actual, el efecto mínimo que quieres detectar y el reparto de tráfico: pide al usuario que la pase, o déjalo escrito como paso previo. Lo que sí puedes decirle es la mecánica: cuanto más baja es la tasa base y más pequeño el efecto que buscas, más muestra hace falta, y en B2B la tasa base suele ser baja y el tráfico corto.

Si no da, hay cuatro salidas y conviene decir cuál eliges:

- Subir la métrica a un paso anterior del embudo, con más volumen, asumiendo que mide menos cosa.
- Agrupar varios cambios coherentes en una sola variante: aprendes menos sobre cada pieza, pero decides.
- Decidir por criterio, aplicar el cambio al cien por cien y medir antes y después dejando escritas las limitaciones. Es honesto y a menudo es lo correcto.
- Llevar el test a una página o flujo con más tráfico, si la pregunta es la misma.

Fija la duración en semanas completas para que entren todos los días de la semana, y no mires para decidir antes de llegar. Si el cálculo pide muchos meses, el test no es viable: márcalo así en vez de lanzarlo igualmente.

Etiqueta cada hipótesis como testeable, testeable solo agrupada o no testeable con este volumen.

### Paso 7. Puntúa con cuatro ejes

Cada eje de 1 a 5, con el porqué en media línea:

- **Evidencia**: 5 si es nivel A, 3 si es B, 1 si es C.
- **Alcance**: qué parte del tráfico o de los usuarios del embudo ve el cambio. El primer pantallazo lo ve todo el mundo; el paso tres del checkout, una minoría.
- **Impacto esperado**: cuánto bloquea hoy la decisión del comprador eso que vas a cambiar, según la causa del paso 3.
- **Esfuerzo**: 1 si es cambiar un texto, 3 si es un bloque nuevo, 5 si toca desarrollo, integración o datos de terceros.

Prioridad = (evidencia + alcance + impacto) ÷ esfuerzo. Es una convención para ordenar la lista, no una ley: sirve para que la discusión sea sobre los ejes y no sobre gustos. En empates, gana la hipótesis cuyo resultado sirva para más tests futuros.

Nunca pongas un porcentaje de mejora esperado. El impacto se puntúa, no se predice.

### Paso 8. Ordena la cola

- Dos tests sobre la misma página o el mismo paso no corren a la vez, salvo que la herramienta los aísle de verdad.
- Lo que depende de medición nueva va después de la medición, aunque puntúe alto.
- Mira el calendario: una campaña grande, un cambio de precios o un periodo de vacaciones ensucian la lectura.
- Agrupa por familias de aprendizaje (claridad de la promesa, fricción del formulario, prueba y confianza, precio) y alterna, para no apostarlo todo a una familia.

Propón una cola para las seis u ocho semanas siguientes y deja el resto en espera, ordenado.

## Qué entregas

1. **Resumen en cinco líneas**: cuántos hallazgos entran, cuántos salen como hipótesis, cuántos se van a arreglo directo, cuántas son testeables con el volumen actual y cuál es la primera.
2. **Tabla del banco**: ID, hipótesis en una línea, página o paso, métrica primaria, evidencia (A, B o C), alcance, impacto, esfuerzo, prioridad y estado (testeable, agrupada, no testeable).
3. **Ficha de las cinco a ocho primeras**: hallazgo y fuente, causa elegida, hipótesis con la plantilla completa, qué cambia exactamente y qué no se toca, cómo queda el control, segmento y dispositivo, métrica primaria y de guardia con su evento, qué hay que implementar antes, duración estimada y qué se hace si gana, si pierde y si sale plano.
4. **Hallazgos que no van a test**, con su destino y el motivo en una línea.
5. **Cola propuesta** por semanas, con los conflictos señalados.
6. **Qué falta medir** para que el banco funcione.
7. **Supuestos y pendiente de verificar**.

## Reglas

- No inventes datos, tasas base, volúmenes de tráfico ni referencias de sector. Si falta un número, di cuál es y de dónde sale.
- No estimes el porcentaje de mejora que dará un test. Se puntúa el impacto, no se predice el resultado.
- No des por cierta una causa que no esté en los datos. Marca con "[supuesto]" toda interpretación del comportamiento que no venga de una fuente.
- No conviertas en hipótesis lo que es un error que arreglar.
- No propongas un test sin comprobar antes si hay volumen para concluir, y di claramente cuándo no lo hay.
- No pongas dos métricas primarias, ni cambies la métrica después de ver los resultados.
- No describas variantes vagas. Si no se puede ejecutar sin preguntar, no está terminada.
- No recomiendes parar un test antes de tiempo porque una variante va ganando.
- No priorices por quién propuso la idea.
