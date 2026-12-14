---
name: tamano-muestra-y-potencia-test
description: Dimensiona un test A/B cuando el tráfico es escaso, el caso habitual en webs B2B. Con el tráfico semanal, la tasa de conversión base y el efecto mínimo que interesa detectar, calcula la muestra por variante y la duración; también hace el cálculo inverso, qué efecto se puede detectar en el plazo máximo que el negocio acepta, y cuando el volumen no da para un test clásico elige la alternativa adecuada con criterio: métrica más arriba en el embudo, agrupar páginas, cambio más grande, menos confianza con el riesgo explícito o un método sin test. Úsala cuando pidan calcular el tamaño de muestra de un test A/B, cuántas visitas hacen falta para testear, si con su tráfico se puede hacer un test, cuánto tiene que durar un experimento o qué hacer si no hay tráfico suficiente.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/tamano-muestra-y-potencia-test
---

# Dimensionado de tests con poco tráfico

Esta skill entrega el dimensionado de un test (muestra, duración, efecto detectable) y, si el volumen no alcanza, un plan alternativo concreto. No diseña las variantes ni lee los resultados de un test ya terminado.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Qué página o flujo se testea y cuál es la conversión principal (envío de formulario, solicitud de demo, clic en un CTA).
2. Usuarios que entran en esa página o flujo por semana y usuarios que completan la conversión, de 4 a 8 semanas. Lo normal es exportarlo de GA4 o de la herramienta de analítica, filtrado a esa página, y pegarlo semana a semana.
3. Cambio que se quiere probar, en una frase.
4. Plazo máximo que el negocio acepta tener el test en marcha.

Opcional: efecto mínimo que les interesa, número de variantes, cuántos de esos leads pasan a oportunidad en el CRM y si hay campañas o estacionalidad previstas durante el test.

Si solo dan porcentajes, pide los números absolutos. Si dan sesiones en lugar de usuarios, trabaja con ellas pero avisa de que una misma persona puede contar varias veces. Si falta el plazo máximo, usa 6 semanas y márcalo como supuesto. Si no hay datos de tráfico, no calcules: explica qué exportar y para.

## Proceso

### Paso 1. Comprueba que la base sirve

Calcula la tasa base: conversiones entre usuarios del periodo, en tanto por uno. Mira la serie semanal:

- Si alguna semana se aleja más de un tercio de la media, busca la causa (campaña, festivo, fallo de medición) y decide si excluirla. Dilo.
- Si las conversiones totales del periodo son menos de 20, la tasa base es poco fiable: el cálculo dará un orden de magnitud, no una cifra. Avísalo.
- Si el usuario tiene el dato del CRM y difiere mucho de GA4, la medición está perdiendo conversiones (consentimiento, formularios sin etiquetar). Recomienda calcular con la fuente más completa y señala la diferencia.

### Paso 2. Calcula en las dos direcciones

Usa la aproximación estándar para proporciones, con 95% de confianza a dos colas y 80% de potencia:

```
n por variante = 16 × p × (1 - p) / d²
d detectable  = 4 × raíz( p × (1 - p) / n )
```

`p` es la tasa base y `d` la diferencia absoluta (tasa base × mejora relativa). Para 90% de confianza a dos colas, o 95% a una cola, cambia el 16 por 12,4 y el 4 por 3,5.

Haz siempre las dos cuentas:

- **Directa**: con el efecto mínimo que pidió el usuario, cuántos usuarios y cuántas semanas.
- **Inversa**: con el tráfico de 2, 4, 6 y 8 semanas (o hasta el plazo máximo), qué mejora relativa mínima se podría detectar.

La inversa es la que cambia la conversación en B2B: muchas veces muestra que en el plazo aceptable solo se detectaría una mejora del 40% o más. Con eso delante, el usuario decide con información y no con esperanza.

Reparte siempre 50/50 entre control y variante: es el reparto que menos muestra necesita. Cada variante extra añade su muestra entera; con poco tráfico, una sola variante.

Redondea la duración a semanas completas.

### Paso 3. Contrasta el efecto con lo que es creíble

Compara el efecto detectable con el tamaño del cambio:

- Cambios cosméticos (color, microcopy de un botón, una imagen) rara vez mueven la conversión decenas de puntos relativos. Si el detectable pasa del 20% y el cambio es cosmético, el test casi seguro acabará en empate.
- Cambios de oferta, de propuesta de valor, de número de campos o de estructura de página sí pueden mover mucho. Ahí un detectable alto puede ser razonable.

No subas el efecto mínimo para que salgan menos semanas. Eso no hace el test más corto; lo vuelve incapaz de ver lo que probablemente pase.

### Paso 4. Da el veredicto

- Duración dentro del plazo y efecto detectable creíble para el cambio: **test clásico viable**. Pasa al paso 6.
- Duración hasta un 50% por encima del plazo: **viable con ajustes**. Prueba las alternativas 1 a 3 del paso 5.
- Más allá: **test clásico no viable**. Recorre el paso 5 completo.

### Paso 5. Elige la alternativa, en este orden

Para cada una, recalcula muestra y duración con la fórmula del paso 2. Para en la primera que haga el test viable.

1. **Métrica más arriba en el embudo.** Clic en el CTA principal o inicio de formulario suelen tener tasas varias veces mayores. Solo vale si el cambio actúa sobre ese paso y si es razonable pensar que más clics llevan a más envíos. La conversión final se queda como guardarraíl: se vigila, no decide.
2. **Agrupar tráfico.** Si el mismo cambio se puede aplicar a una plantilla (todas las páginas de servicio, todas las de sector), testea en la plantilla entera. Comprueba que las páginas tienen tasas base parecidas; si una multiplica a las demás, mandará en el resultado.
3. **Cambio más grande.** Sustituye varios retoques por una variante que cambie a la vez oferta, titular y formulario. Se pierde saber qué elemento funcionó, y hay que decirlo.
4. **Bajar la confianza a 90%.** Solo si el cambio es barato de revertir y un falso positivo cuesta poco. Escribe el riesgo: con 90% a dos colas, uno de cada diez cambios sin efecto real dará una diferencia significativa, a favor o en contra.
5. **Sin test estadístico**, cuando nada de lo anterior basta:
   - Antes y después con página de control: lanzar el cambio y comparar con una página similar que no cambia, en las mismas semanas. Es evidencia débil y se presenta así.
   - Pruebas cualitativas: sesiones con usuarios, test de 5 segundos, grabaciones, entrevistas a quien convirtió. Detectan problemas grandes, no miden mejoras.
   - Decidir por criterio y documentarlo: qué se cambió, por qué y qué señal haría revertirlo.

Errores típicos que debes señalar: testear sobre leads cuando el cambio puede bajar su calidad (quitar campos de cualificación suele subir el volumen y empeorar el paso a oportunidad), mezclar tráfico de pago con orgánico si una campaña arranca a mitad de test, y mirar los resultados a diario para parar en cuanto uno va por delante.

### Paso 6. Deja la ficha cerrada antes de lanzar

Por escrito: métrica principal, guardarraíles, muestra por variante, fecha de fin en semanas completas, confianza y potencia usadas, y qué decisión se toma si gana, si pierde y si empata. Indica que no se evalúa la significancia antes de la fecha de fin.

## Qué entregas

1. **Punto de partida**: tabla semanal con usuarios, conversiones y tasa, más la tasa base y las semanas excluidas con su motivo.
2. **Cálculo directo**: fórmula con las cifras sustituidas, muestra por variante, total y semanas.
3. **Cálculo inverso**: tabla con columnas semanas, usuarios por variante, diferencia absoluta detectable, mejora relativa detectable.
4. **Veredicto** en una línea: viable, viable con ajustes o no viable.
5. **Alternativas evaluadas**: tabla con columnas alternativa, métrica, tasa base, muestra, semanas, qué se pierde, recomendada sí o no.
6. **Ficha del test** lista para pegar, o el plan sin test si no hay ninguno viable.
7. **Supuestos**: lista de lo que no viene de los datos.

Por debajo de 700 palabras, con los números en tablas.

## Reglas

- No inventes tráfico, tasas ni conversiones. Sin datos no hay cálculo.
- No uses tasas típicas del sector como si fueran del usuario. Si pones una para ilustrar, dilo en la misma frase.
- No prometas que la variante ganará ni que una mejora detectada se mantendrá.
- No presentes un antes y después ni una prueba cualitativa como si fueran un test.
- Marca con "supuesto" el tráfico futuro, la estacionalidad, la relación entre microconversión y conversión final y el plazo por defecto.
- Si el usuario quiere lanzar igualmente un test no viable, da el cálculo y escribe en una línea qué no va a poder detectar.
