---
name: calculo-muestra-test-ab
description: Dimensiona un test A/B de web antes de lanzarlo y lo interpreta cuando termina. A partir de las visitas y la tasa de conversión actuales calcula la muestra necesaria por variante, los días que hará falta y si el test es viable con el tráfico disponible; después, con los resultados pegados, comprueba el reparto de tráfico, calcula la significancia y el intervalo de confianza, y dice si la decisión es válida o no. Úsala cuando pidan calcular la duración de un test A/B, cuánto tráfico hace falta para testear, qué tamaño de muestra necesita una landing, si un test ya se puede parar o qué significan los resultados de un experimento de CRO.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/calculo-muestra-test-ab
---

# Dimensionado y lectura de un test A/B

Esta skill hace dos trabajos: antes del test, calcula cuánta muestra y cuántos días necesitas y dice si merece la pena lanzarlo; después, lee los resultados y dicta si la decisión es válida. No diseña la hipótesis ni escribe las variantes.

## Qué necesitas antes de empezar

Pregunta lo que falte, todo en un solo mensaje, y no calcules nada hasta tenerlo:

1. En qué modo vamos: **dimensionar** un test que aún no ha empezado o **leer** uno que ya tiene datos.
2. Para dimensionar: visitantes únicos que entran en la página o el flujo por semana, conversiones en ese mismo periodo (o la tasa de conversión) y cuántas variantes habrá, contando el control.
3. Cuál es la conversión principal del test y en qué punto se mide.
4. Para leer: por cada variante, visitantes y conversiones. Si hay fechas de inicio y fin, mejor.

Opcional y útil: el reparto de tráfico previsto (50/50 u otro), cuánto vale una conversión, si la página tiene estacionalidad semanal marcada y cualquier métrica guardarraíl que no deba empeorar.

Si solo te dan porcentajes sin números absolutos, pídelos: con porcentajes no se puede calcular significancia. Si te dan sesiones y no visitantes únicos, trabaja con sesiones pero avisa de que infla la muestra y puede contar dos veces a la misma persona.

## Proceso

### Paso 1. Fija la unidad y el punto de partida

La unidad de asignación y la de análisis tienen que ser la misma. Si el test reparte por usuario, la tasa se calcula por usuario. Mezclarlas es el error más común y rompe todo lo que venga después.

Calcula la tasa base: conversiones entre visitantes del mismo periodo, en tanto por uno. Usa al menos cuatro semanas para que no mande un pico. Si la tasa semanal oscila más de un tercio arriba o abajo entre semanas, dilo: el test necesitará semanas completas y los resultados tendrán más ruido del que sugiere el cálculo.

Si la tasa base está por debajo del 1% y el tráfico es bajo, avisa ya: casi seguro que no habrá test posible y conviene testear antes en un punto del embudo con más volumen.

### Paso 2. Decide el efecto mínimo que merece la pena

El número clave no es "el que sale bonito", es el más pequeño que cambiaría una decisión de negocio. Pregúntate qué mejora relativa justifica el coste de implementar y mantener la variante.

Regla práctica: con tráfico B2B normal, una mejora relativa por debajo del 10% casi nunca es detectable en un plazo razonable. Propón un valor de partida según la base:

- Conversión base por debajo del 2%: plantea 20% o más de mejora relativa.
- Entre 2% y 10%: entre 10% y 20%.
- Por encima del 10%: entre 5% y 10% puede ser alcanzable.

Convierte siempre la mejora relativa en diferencia absoluta: d = tasa base × mejora relativa. Con una base del 3% y un 20% de mejora, d = 0,006.

No infles el efecto mínimo para que salgan menos días. Eso no acorta el test: lo que hace es que el test no pueda detectar lo que realmente va a pasar y acabes leyendo ruido.

### Paso 3. Calcula la muestra

Para una conversión binaria, 95% de confianza, test a dos colas y 80% de potencia:

```
n por variante = 16 × p × (1 − p) / d²
```

`p` es la tasa base en tanto por uno y `d` la diferencia absoluta del paso anterior. Para 90% de potencia, sustituye el 16 por 21.

Ejemplo con p = 0,03 y d = 0,006: n = 16 × 0,03 × 0,97 / 0,000036 = 12.933 por variante, 25.866 en total para un A/B de dos variantes.

Con más de dos variantes, multiplica la muestra por variante por el número de variantes y sube el umbral de significancia de la lectura (apartado 6). Cada variante extra añade su tramo entero de tráfico y días.

### Paso 4. Traduce a días y da el veredicto de viabilidad

Días = muestra total / visitantes únicos diarios que entran en el test. Redondea siempre hacia arriba hasta completar semanas enteras, para que el test incluya los mismos días de la semana en la misma proporción.

Sigue esta escala:

- Hasta 4 semanas: viable, lánzalo.
- Entre 4 y 6 semanas: viable solo si nadie va a tocar la página mientras tanto y el tráfico es estable.
- Más de 6 semanas: no es un test, es una espera. Di que no, y propón alternativas en este orden: subir el efecto mínimo solo si el cambio es radical y no cosmético, testear más arriba en el embudo donde hay más volumen, agrupar varios cambios en una variante y medir el conjunto, o renunciar al test y decidir por criterio de diseño documentando la decisión.

Da las dos cifras juntas, muestra y días, y repite el supuesto de tráfico sobre el que las has calculado.

### Paso 5. Escribe la regla de parada antes de lanzar

Deja fijado por escrito, antes de que empiece: fecha de fin, muestra objetivo por variante, métrica principal única, métricas guardarraíl y qué decisión se toma en cada resultado posible.

Deja claro que no se mira la significancia antes de llegar a la muestra y a las semanas completas. Mirar a diario y parar en cuanto aparece un resultado favorable multiplica los falsos positivos; es la causa más frecuente de ganadores que luego no se reproducen.

### Paso 6. Lee los resultados

Con los números pegados, en este orden:

**1. Reparto de tráfico.** Compara los visitantes reales de cada variante con el reparto previsto.

```
chi² = Σ (observado − esperado)² / esperado
```

Con dos variantes y 1 grado de libertad: por encima de 3,84 hay sospecha, por encima de 10,83 el test no se lee. Un desvío de reparto suele indicar un fallo de implementación (redirecciones, bots, caché) y contamina todo lo demás. Si salta, para y manda a revisar la implementación.

**2. Significancia.** Con p_A y p_B las tasas de cada variante:

```
p_agrupada = (conv_A + conv_B) / (vis_A + vis_B)
EE = raíz( p_agrupada × (1 − p_agrupada) × (1/vis_A + 1/vis_B) )
z = (p_B − p_A) / EE
```

Con |z| ≥ 1,96 hay significancia al 95%. Con tres o más variantes, exige |z| ≥ 2,39 (equivale a repartir el 5% entre las comparaciones) y dilo.

**3. Intervalo de confianza**, que es lo que de verdad informa la decisión:

```
EE_dif = raíz( p_A(1−p_A)/vis_A + p_B(1−p_B)/vis_B )
IC 95% = (p_B − p_A) ± 1,96 × EE_dif
```

Divide los dos extremos por p_A para dar el rango en mejora relativa.

**4. Validez.** Comprueba que el test llegó a la muestra objetivo, que cubrió semanas completas y que no se solapó con una campaña o un cambio de página. Si falta alguna, la lectura es provisional y así hay que marcarla.

### Paso 7. Dicta la decisión

- Significativo y todo el intervalo por encima del efecto mínimo: implementar.
- Significativo pero el intervalo incluye mejoras irrelevantes: implementar solo si el coste es cero, y no contabilizar la ganancia en ningún plan.
- No significativo con la muestra completa: no hay diferencia detectable. Di qué tamaño de efecto seguía siendo compatible con los datos según el intervalo.
- No significativo sin muestra completa: no hay decisión. Indica cuántos días faltan al ritmo actual.
- Variante peor con el intervalo entero por debajo de cero: descartar y anotar el aprendizaje.

Añade siempre el escenario de negocio: si implementas, qué conversiones extra al mes supone el extremo bajo del intervalo, no el punto central.

## Qué entregas

En modo dimensionar:

1. **Punto de partida**: visitantes, conversiones y tasa base del periodo usado.
2. **Parámetros**: efecto mínimo relativo y absoluto, confianza, potencia, número de variantes.
3. **Cálculo**: muestra por variante, muestra total, días y semanas completas, con la fórmula y las cifras sustituidas a la vista.
4. **Tabla de escenarios** con tres filas (efecto mínimo conservador, el propuesto y uno optimista) y columnas: mejora relativa, diferencia absoluta, muestra por variante, días, veredicto.
5. **Veredicto** en una línea: viable, viable con condiciones o no viable, con la alternativa si es que no.
6. **Regla de parada** lista para pegar en la ficha del test.

En modo leer:

1. **Tabla de resultados**: variante, visitantes, conversiones, tasa, diferencia absoluta, mejora relativa.
2. **Comprobaciones**: reparto de tráfico con su chi², muestra alcanzada frente a objetivo, semanas completas sí o no.
3. **Significancia**: z, umbral aplicado y si lo supera.
4. **Intervalo de confianza** en absoluto y en relativo.
5. **Decisión** en una frase, con el supuesto que la sostiene.
6. **Qué testear después**.

Mantén la salida por debajo de 800 palabras y pon los números en tablas, no en párrafos.

## Reglas

- No inventes visitas, conversiones ni tasas de conversión. Si falta un dato, pídelo y para.
- No uses cifras de referencia del sector como si fueran del usuario. Si propones una tasa típica para ilustrar, dilo en la misma frase.
- No declares un ganador sin muestra completa y semanas enteras, por muy claro que parezca el porcentaje.
- No presentes la mejora relativa sola: va siempre con su intervalo de confianza.
- No prometas que una mejora detectada se mantendrá en el tiempo ni que se traducirá en ingresos.
- No analices segmentos salvo que te lo pidan, y si lo haces marca el hallazgo como exploratorio: los segmentos no tienen la muestra dimensionada.
- Marca con "supuesto" todo lo que no venga de los datos del usuario: el ritmo de tráfico futuro, la estacionalidad, el valor de una conversión.
- Si el usuario insiste en lanzar un test inviable, calcula igualmente lo que pide y deja escrito en una línea qué no va a poder detectar.
