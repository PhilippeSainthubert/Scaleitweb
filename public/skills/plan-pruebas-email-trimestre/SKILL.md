---
name: plan-pruebas-email-trimestre
description: Convierte los resultados recientes de email marketing y los puntos débiles detectados en un plan de pruebas para el trimestre. Fija la línea base por segmento, calcula cuánta muestra da la lista en trece semanas, transforma cada punto débil en una hipótesis con métrica principal y métricas de guarda, y ordena las pruebas con calendario, tamaño de muestra por variante y regla de decisión. Descarta lo que el volumen no puede leer. Úsala cuando pidan un plan de tests para email marketing, qué probar en la newsletter o en los flujos este trimestre, priorizar tests A/B de email, un roadmap de experimentos de email o cuánta lista hace falta para un test.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-pruebas-email-trimestre
---

# Plan de pruebas de email por trimestre

Esta skill entrega una cola de pruebas de email ordenada y dimensionada para un trimestre, lista para cargar en la hoja de seguimiento. No escribe las variantes ni lee los resultados de un test ya terminado, salvo que lo pidan de forma explícita.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de campañas de los últimos 3 a 6 meses, una fila por envío: fecha, segmento, enviados, entregados, aperturas, clics únicos, bajas, quejas, rebotes y, si existe, conversiones (respuesta, lead, reunión).
2. Flujos automáticos activos, con contactos que entran al mes y resultados por email del flujo.
3. Tamaño de cada segmento y envíos previstos para el trimestre.
4. Los puntos débiles que ya han detectado, aunque sea una intuición.
5. Qué cuenta como éxito: clic, lead, reunión u otra acción concreta.

Opcional y muy útil: hoja de tests anteriores con su resultado, datos del CRM sobre qué contactos de email acabaron en oportunidad, y si la plataforma permite dividir al azar campañas y flujos.

Si falta el export por envío, no hay plan: sin línea base no se puede calcular muestra. Si faltan los flujos o las conversiones, trabaja con lo que haya y marca como "pendiente de datos" cada prueba que dependa de ellos.

## Proceso

### Paso 1. Comprueba que los datos se pueden medir

Antes de proponer nada, revisa tres cosas:

- **Entregabilidad.** Si los rebotes o las quejas de los últimos envíos han subido frente al histórico de la propia cuenta, o hay segmentos con caída brusca de aperturas y clics a la vez, el primer trabajo es la entrega, no un test. Un test de contenido con problemas de entrega mide la bandeja, no el mensaje. Pon la revisión de entregabilidad como paso cero del plan.
- **Aperturas.** Algunos clientes de correo cargan las imágenes de forma automática o por privacidad, y eso infla o distorsiona la apertura. Trátala como señal orientativa, nunca como métrica para decidir. Pide al usuario que compruebe en su plataforma si separa aperturas automáticas.
- **Clics de robots.** Los filtros de seguridad corporativos pulsan enlaces. Señales: clics en todos los enlaces del email a la vez, clics pocos segundos después de la entrega, tasas de clic muy altas en dominios de una sola empresa. Si aparecen, pide filtrarlos o usa una métrica posterior al clic.

### Paso 2. Fija la línea base y el ruido

Por cada segmento y tipo de envío (newsletter, campaña comercial, cada email de cada flujo) calcula la mediana de la métrica principal y el rango entre envíos parecidos. Ese rango es el ruido normal: si dos newsletters iguales en formato varían del 1,8 % al 3 % de clic, una diferencia menor que eso entre dos semanas no prueba nada. Por eso todas las pruebas se hacen con división al azar en el mismo envío, nunca comparando semanas.

Si un segmento tiene menos de cuatro envíos comparables, su línea base es débil: dilo y úsala con cautela.

### Paso 3. Calcula la capacidad del trimestre

Cuenta cuántos contactos pasarán por cada punto de prueba en trece semanas:

- Campañas: entregados por envío × envíos previstos al mismo segmento.
- Flujos: entradas al mes × 3, menos los que salen antes de llegar al email que se prueba.

Para el tamaño de muestra por variante, con dos variantes, confianza del 95 % y potencia del 80 %, usa la aproximación n ≈ 16 × p × (1 − p) / d², donde p es la tasa base y d la diferencia absoluta que se quiere detectar. Ejemplo de cálculo: con un 2 % de clic, detectar un paso al 2,5 % pide unos 12.500 contactos por variante; detectar un paso al 3 % pide unos 3.100. Si la herramienta del usuario usa otro método, dilo y quédate con su cálculo.

Con eso, para cada punto de prueba escribe la diferencia mínima detectable en el trimestre. Esa cifra decide qué entra: si solo se pueden ver saltos grandes, solo se prueban cambios grandes (oferta, formato, frecuencia), no dos palabras del asunto.

### Paso 4. Convierte cada punto débil en una hipótesis

Lee el síntoma y elige la palanca:

- Aperturas normales y clic bajo: contenido, oferta o llamada a la acción.
- Aperturas bajas en un segmento concreto: remitente, asunto u hora, pero medido por clic o conversión.
- Bajas o quejas altas tras ciertos envíos: frecuencia o relevancia para ese segmento.
- Caída fuerte en el email N de un flujo: espera entre emails o contenido de ese paso.
- Clic alto y conversión baja: el problema está en la página de destino. No es un test de email; anótalo para otro equipo.

Escribe cada hipótesis así: "Si cambiamos X en el envío Y para el segmento Z, la métrica M sube, porque [evidencia de los datos]". Sin evidencia, la idea va a la lista de ideas sin respaldo, no a la cola.

Error típico: proponer una prueba por cada intuición del equipo. Una hipótesis buena cambia una decisión si gana o si pierde.

### Paso 5. Elige las métricas

Una métrica principal por prueba, la más cercana al éxito que tenga volumen suficiente. Si la conversión da muy pocos casos, usa el clic y deja la conversión como lectura secundaria. Añade siempre métricas de guarda: bajas, quejas y rebotes. Una variante que gana en clic y dobla las bajas no gana.

### Paso 6. Prioriza y ordena

Puntúa cada prueba de 1 a 3 en:

- Impacto: cuánto volumen y cuánto del objetivo toca.
- Confianza: cuánta evidencia la respalda.
- Viabilidad: si la muestra cabe en el trimestre y cuánto cuesta montarla.

Una prueba con viabilidad 1 no entra, aunque puntúe alto en lo demás. Después ordena con estas reglas:

- Primero lo que condiciona a lo demás: frecuencia y remitente antes que contenido, contenido antes que asunto.
- Una sola prueba a la vez por segmento y envío. Las pruebas en flujos pueden ir en paralelo a las de campañas si las audiencias no se solapan.
- Las pruebas de flujo, que acumulan muestra despacio, arrancan en la primera semana.
- Deja dos o tres semanas libres al final para repetir una prueba dudosa o lanzar la siguiente de la ganadora.

### Paso 7. Escribe montaje y regla de decisión

Para cada prueba, antes de lanzar: división al azar dentro del mismo envío, misma hora, mismo remitente salvo que sea lo que se prueba. Fija la muestra mínima, la fecha de lectura y la regla: qué diferencia cuenta como victoria y qué se hace si sale empate (quedarse con la opción más simple o barata). No se mira el resultado para parar antes de tiempo.

## Qué entregas

1. **Punto de partida**, en cinco líneas como máximo: estado de la entrega, métrica principal elegida, fiabilidad de aperturas y clics.
2. **Capacidad**: tabla con segmento o flujo, línea base, rango de ruido, contactos en el trimestre y diferencia mínima detectable.
3. **Cola de pruebas**: tabla con orden, prueba, segmento y envío, hipótesis, evidencia, variantes, métrica principal, métricas de guarda, muestra por variante, puntuación (impacto, confianza, viabilidad), semanas y regla de decisión. Entre 4 y 8 pruebas.
4. **Calendario**: semana a semana, qué prueba corre en qué envío.
5. **Descartadas**: ideas que no entran, con el motivo (sin evidencia, sin muestra, no es de email).
6. **Hoja de seguimiento**: columnas para copiar: ID, hipótesis, fecha de inicio, fecha de lectura, muestra por variante, resultado A, resultado B, guardas, decisión, siguiente paso.
7. **Supuestos y pendiente de datos**.

## Reglas

- No inventes tasas base, tamaños de lista ni resultados esperados. Si un dato no está, la celda dice "pendiente de datos".
- No prometas mejoras. Una hipótesis es una apuesta y puede perder.
- No decidas por aperturas, ni presentes como ganadora una diferencia menor que la muestra mínima calculada.
- No describas menús ni funciones de una plataforma concreta como si fueran ciertos: di qué tiene que comprobar el usuario.
- Marca cada suposición con "(supuesto)" junto al dato y recógelas todas en la sección final.
- Si el volumen no da para casi ninguna prueba, dilo claro y propone mejorar por criterio en lugar de esperar meses a un resultado que no llegará.
