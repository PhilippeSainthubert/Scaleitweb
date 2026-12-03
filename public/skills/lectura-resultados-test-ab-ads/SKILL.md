---
name: lectura-resultados-test-ab-ads
description: Lee los resultados de un test A/B de anuncios a partir de los números por variante (impresiones, clics, gasto, leads) y dicta si la diferencia es real o es ruido, qué variante gana, con qué intervalo de confianza y qué aprender para el siguiente test. Comprueba antes si el test se puede leer (variable única, periodos solapados, reparto de gasto, leads aún sin calificar), decide con la métrica más profunda que tenga volumen y diagnostica en qué paso del embudo se produce la diferencia. Úsala cuando pidan saber si un test A/B tiene resultados significativos, si ya se puede parar, qué creatividad o qué público ha ganado, por qué un anuncio tiene mejor CPL o cómo interpretar el resultado de una prueba en Meta Ads o LinkedIn Ads.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/lectura-resultados-test-ab-ads
---

# Lectura de resultados de un test A/B

Esta skill coge los números de dos o más variantes de anuncios y devuelve un veredicto: si la diferencia es real o es ruido, qué variante gana, con qué margen y qué queda aprendido para la siguiente prueba. No diseña el test, no escribe anuncios ni optimiza la campaña.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, y no calcules nada hasta tenerlo:

1. Los números por variante del periodo del test: impresiones, clics, gasto y leads o conversiones. En números absolutos, nunca en porcentajes.
2. Qué se cambió entre variantes y qué se mantuvo idéntico.
3. Fecha de inicio y de fin de cada variante.
4. Qué cuenta como resultado bueno (lead, lead calificado, oportunidad) y cuántos días tarda ventas en saberlo.
5. Si antes de lanzar se fijó una métrica de decisión, una muestra objetivo o una regla de parada.

Opcional y muy útil: desglose por día, leads calificados por variante sacados del CRM, cómo se repartió el presupuesto (fijo por variante o automático), y qué otras campañas corrían a la vez contra la misma audiencia.

Si solo te dan tasas, pídelas en absolutos: sin numerador y denominador no hay cálculo posible. Si no hay fechas, trabaja suponiendo mismo periodo y márcalo como supuesto en la entrega.

## Proceso

### Paso 1. Reconstruye la tabla y comprueba que hay test

Monta una fila por variante con impresiones, clics, CTR, gasto, CPM, leads, tasa de clic a lead y CPL. Cuadra los totales con el gasto declarado; si no cuadran, dilo antes de seguir.

Luego pasa estas comprobaciones, que deciden si lo que viene después significa algo:

- **Una sola variable.** Si entre variantes cambió la creatividad y también el copy o el destino, no es un test A/B, es una comparación de conceptos. Se puede leer igual, pero el aprendizaje es "gana este paquete", no "gana este elemento".
- **Periodos solapados.** Si una variante corrió una semana antes que la otra, la diferencia puede ser del calendario. Es el fallo más grave y el más fácil de pasar por alto.
- **Reparto del gasto.** Que una variante haya gastado el doble no invalida nada por sí mismo, pero sí invalida comparar totales: se comparan tasas y coste por resultado, nunca "esta trajo más leads".
- **Entrega automática.** Si las variantes convivían dentro de un mismo conjunto de anuncios, la plataforma repartió impresiones según lo que creía que iba a funcionar. Eso no es asignación aleatoria: lo que mides es a quién favoreció la subasta, y la variante con menos entrega llega infradotada por diseño. Señálalo y baja el nivel de certeza de todo el informe.
- **Audiencias solapadas o cambios a mitad.** Pausas, subidas de presupuesto, ediciones del anuncio o una campaña hermana pujando por la misma gente: cada una suma ruido y hay que dejarla escrita.

### Paso 2. Elige la métrica que decide

El embudo del test es impresiones, clics, leads y leads buenos. Cada tasa tiene su denominador: CTR sobre impresiones, tasa de conversión sobre clics, CPL sobre gasto.

Decide con la métrica más profunda que tenga volumen suficiente, y usa las de arriba solo como diagnóstico. Un test de oferta resuelto por CTR premia al anuncio que más curiosos trae.

Para saber si hay volumen, usa la incertidumbre relativa aproximada de un recuento:

```
incertidumbre ≈ 1,96 / raíz(eventos)
```

Con 25 leads en la variante más floja, el margen ronda el 39% arriba y abajo. Con 100, baja a cerca del 20%. Si la variante con menos leads no llega a unas pocas decenas, dilo ya: a ese nivel solo se pueden leer CTR y coste por clic, y la decisión sobre leads queda abierta.

### Paso 3. Diferencia real o ruido

Sobre la métrica de decisión, con A como control y B como retador:

```
p_agrupada = (conv_A + conv_B) / (base_A + base_B)
EE = raíz( p_agrupada × (1 − p_agrupada) × (1/base_A + 1/base_B) )
z = (p_B − p_A) / EE
```

`base` es el denominador elegido en el paso 2, el mismo para las dos variantes. Con |z| mayor o igual que 1,96 hay significancia al 95%. Con tres o más variantes, compara cada retador contra el control y exige 2,39, que es repartir el 5% entre las comparaciones; si no, con cuatro variantes casi siempre aparece una "ganadora".

Calcula la significancia solo de la métrica de decisión. Pasar el test a todas las columnas es la forma más rápida de encontrar un ganador falso.

### Paso 4. El intervalo, que es lo que decide

```
EE_dif = raíz( p_A(1−p_A)/base_A + p_B(1−p_B)/base_B )
IC 95% = (p_B − p_A) ± 1,96 × EE_dif
```

Divide los dos extremos entre p_A para expresarlo en mejora relativa. El intervalo manda sobre el z: un resultado significativo cuyo extremo bajo es una mejora del 2% no justifica rehacer nada.

Para comparar CPL con gasto fijo por variante, aproxima con los recuentos de leads:

```
factor = exp( 1,96 × raíz(1/leads_A + 1/leads_B) )
rango de CPL_B/CPL_A = (CPL_B/CPL_A) ÷ factor  a  (CPL_B/CPL_A) × factor
```

Con 20 y 28 leads el factor sale 1,78: un CPL que parece un 20% mejor es compatible con ser un 40% peor. Enseña ese número cuando alguien quiera cerrar el test pronto. Marca la fórmula como aproximación válida mientras el gasto por variante no se mueva.

### Paso 5. Dónde se produce la diferencia

Compara paso a paso y nombra el patrón:

- Gana en CTR y pierde en conversión: el anuncio atrae más clics pero peores, o promete algo que la página no sostiene. Decide el CPL, no el CTR.
- Mismo CTR y mejor conversión: la diferencia está después del clic. Si lo único que cambió fue la creatividad, sospecha de medición o de un destino distinto sin querer.
- Gana en todo con un CPM bastante más barato: parte de la ventaja es de subasta, no del mensaje. Dilo, porque eso no se traslada igual a otra campaña.
- Frecuencia muy alta en una variante: el desgaste puede explicar la caída, y eso es un hallazgo distinto de "el mensaje es peor".

### Paso 6. Calidad del lead y desfase

Los leads de los últimos días todavía no están calificados, así que la variante que entregó más al final sale perjudicada. Corta el análisis de calidad en la fecha de fin menos los días que tarda ventas, y calcula las tasas de calificación solo sobre esa cohorte.

Si el ganador por CPL pierde por coste por lead calificado, esa es la señal importante aunque no sea significativa: con pocos leads calificados nunca lo será. Preséntala como señal a vigilar y propón cómo confirmarla, no como veredicto.

### Paso 7. Veredicto

- Significativo y todo el intervalo por encima de lo que te haría cambiar algo: implementar.
- Significativo con un intervalo que incluye mejoras irrelevantes: implementar solo si no cuesta nada y no contarlo en ningún plan.
- No significativo con volumen suficiente: empate real. Decide por coste de producción o por calidad, y deja de repetir esa prueba.
- No significativo sin volumen: no hay decisión. Di cuántos días faltan al ritmo actual.
- Test inválido por el paso 1: no se lee. Explica qué hay que arreglar para repetirlo.

### Paso 8. Qué queda aprendido

Escribe el aprendizaje al nivel de la hipótesis, no del archivo. "El ángulo de ahorro de tiempo gana al de precio en responsables de planta" sirve seis meses; "gana el vídeo 3" caduca en cuanto se cansa la audiencia. Añade qué queda descartado y cuál es la siguiente variable a probar, con la métrica que la decidirá.

## Qué entregas

1. **Veredicto**, en tres líneas: variante ganadora o empate, diferencia con su intervalo, y si el test es válido, parcialmente válido o no legible.
2. **Tabla de resultados**: variante, impresiones, clics, CTR, gasto, CPM, leads, tasa de conversión, CPL y leads calificados si los hay.
3. **Tabla de validez**: comprobación, qué se ha visto, efecto en la lectura.
4. **Cálculo a la vista**: métrica de decisión, z, umbral aplicado, intervalo en absoluto y en relativo.
5. **Diagnóstico del embudo**: de tres a cinco líneas con el patrón detectado.
6. **Decisión**: qué se hace el lunes con cada variante.
7. **Aprendizaje y siguiente test**: dos o tres frases y la variable siguiente.
8. **Supuestos y pendiente de verificar**.

Por debajo de 800 palabras, con los números en tablas y no en párrafos.

## Reglas

- No inventes impresiones, leads, gasto ni tasas. Si falta un dato, pídelo y para.
- No declares ganador por el porcentaje de mejora: va siempre acompañado de su intervalo.
- No uses cifras de referencia del sector como si fueran de la cuenta. Si ilustras con una, dilo en la misma frase.
- No des por buena la calidad de los leads sin datos del CRM: con el formulario enviado solo sabes que alguien rellenó un formulario.
- No conviertas una diferencia significativa en una proyección de ingresos ni prometas que se mantendrá al escalar.
- No analices segmentos (dispositivo, cargo, ubicación) salvo que te lo pidan, y si lo haces márcalo como exploratorio.
- No inventes nombres de informes ni de menús de la plataforma: habla de lo que el usuario exporta o pega.
- Marca como supuesto todo lo que no venga de los datos: fechas, reparto de presupuesto, plazos de calificación.
- Si el usuario insiste en decidir con datos insuficientes, dale la decisión más probable y escribe en una línea qué se juega si se equivoca.
