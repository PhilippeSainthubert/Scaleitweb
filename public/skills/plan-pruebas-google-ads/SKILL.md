---
name: plan-pruebas-google-ads
description: Convierte una lista suelta de ideas para Google Ads en una cola de experimentos priorizada, con hipótesis escrita, método de prueba, métrica principal y de control, duración mínima calculada con el volumen real de conversiones y criterio de decisión fijado antes de lanzar. Descarta lo que no merece experimento y lo que la cuenta no tiene volumen para comprobar. Úsala cuando pidan un plan de pruebas de Google Ads, cómo hacer experimentos en Google Ads, qué testear primero en una cuenta, cuánto tiempo dejar un experimento o cómo ordenar una lista de ideas de optimización.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-pruebas-google-ads
---

# Plan de pruebas y experimentos en Google Ads

Esta skill entrega una cola de experimentos ordenada, con cada prueba lista para configurar y con su regla de decisión escrita. No configura nada en la cuenta, no lee resultados de una prueba ya terminada y no genera las ideas desde cero: trabaja con las que le den.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. La lista de ideas, tal como estén.
2. Informe de rendimiento por campaña de las últimas 8 a 12 semanas, desglosado por semana: impresiones, clics, coste y conversiones.
3. Qué conversión es la que cuenta para el negocio (formulario, demo, llamada, oportunidad importada del CRM) y si hay varias marcadas como principales.
4. Estrategia de puja de cada campaña.

Opcional y muy útil: cuánto tarda de media una conversión en registrarse desde el clic, calidad de los leads por campaña desde el CRM, pruebas anteriores y su resultado, y cambios previstos en las próximas semanas (web, ofertas, presupuesto).

Si no hay datos por semana, trabaja con totales y avisa de que la duración es menos fiable. Si no sabes qué conversión cuenta, no calcules duraciones: márcalas como "pendiente" y explica por qué.

## Proceso

### Paso 1. Medir el volumen de cada unidad de prueba

La unidad de prueba es lo que se reparte o se compara: normalmente una campaña, a veces un grupo de campañas. Para cada una calcula, con la conversión que cuenta:

- Conversiones por semana (media de las últimas semanas, sin la peor ni la mejor si hay picos).
- Clics por semana y tasa de conversión clic a conversión.

Clasifica cada unidad con este criterio de la skill, no de la plataforma:

- **Volumen alto**: 30 o más conversiones por semana. Se pueden probar cambios moderados con la conversión como métrica principal.
- **Volumen medio**: entre 10 y 29. Solo cambios grandes, o agrupar campañas parecidas en la misma prueba.
- **Volumen bajo**: menos de 10. La conversión no puede ser la métrica principal; usa una métrica más arriba del embudo (CTR, tasa de clic a formulario iniciado) o decide sin experimento.

Error típico: medir el volumen de toda la cuenta y planificar como si una sola campaña lo tuviera.

### Paso 2. Convertir cada idea en hipótesis o descartarla

Reescribe cada idea así: "Si cambiamos [qué] en [dónde], esperamos [efecto] en [métrica], porque [motivo con evidencia]". Si no hay motivo, márcalo como "intuición".

Saca de la cola, con su motivo:

- **Arreglos**: conversiones duplicadas, etiquetas rotas, negativas evidentes, anuncios rechazados. No se experimenta con un error, se corrige.
- **Ideas sin cambio concreto**: "mejorar los anuncios" no es una prueba. Pide o propone la variante exacta.
- **Ideas que se solapan**: si dos cambian lo mismo, fusiónalas.

Clasifica las restantes por tipo: puja, estructura, concordancias y keywords, anuncios, landing, audiencias, presupuesto o programación.

### Paso 3. Elegir el método de cada prueba

De más a menos fiable:

1. **Experimento con reparto de tráfico** dentro de Google Ads: la versión original y la de prueba reciben tráfico a la vez. Es el método para pujas, concordancias, landing y estructura. Que el usuario compruebe en su cuenta qué tipos de experimento tiene disponibles para cada tipo de campaña.
2. **Variantes de anuncio en el mismo grupo**: válido para mensajes, pero la plataforma no reparte por igual; sirve para descartar lo flojo, no para medir diferencias pequeñas.
3. **Antes y después con control**: se cambia una campaña y se compara con otra parecida que no se toca. Solo si no hay forma de repartir.
4. **Cambio directo con seguimiento**: para volumen bajo o cambios de poco riesgo. No se llama experimento ni se presenta como resultado probado.

Nunca un antes y después sin control en periodos con estacionalidad, ofertas o cambios en la web.

### Paso 4. Calcular la duración mínima

Para cada prueba con reparto, fija el efecto mínimo: la mejora más pequeña que cambiaría una decisión. Con volumen medio, no bajes del 20% relativo; con volumen alto, del 10%.

Calcula los clics necesarios por versión con la aproximación estándar (95% de confianza, 80% de potencia):

`clics por versión = 16 × p × (1 − p) / (p × efecto)²`

donde `p` es la tasa de conversión actual y `efecto` el efecto mínimo en tanto por uno. Divide entre los clics semanales que recibe cada versión y suma:

- Redondeo a semanas completas, y nunca menos de dos.
- El retraso de conversión: si las conversiones tardan diez días en llegar, la lectura espera diez días más tras cerrar.
- En cambios de puja, el periodo de aprendizaje de la estrategia: no se cuenta en la lectura. Que el usuario lo estime con su historial.

Si salen más de 8 semanas, la prueba no es viable tal cual. Propón: efecto más grande, agrupar campañas, métrica más arriba en el embudo o cambio directo con seguimiento. Enseña las cifras del cálculo, no solo el resultado.

### Paso 5. Priorizar y ordenar la cola

Puntúa cada prueba viable de 1 a 3 en:

- **Impacto**: conversiones semanales de la unidad multiplicadas por el efecto esperado. Lo que toca la campaña que más convierte pesa más.
- **Evidencia**: 3 si hay datos de la cuenta que la apoyan, 2 si viene de otra cuenta o canal, 1 si es intuición.
- **Riesgo**: 3 si un mal resultado cuesta poco, 1 si puede hundir el volumen.

Ordena por la suma y desempata por menor duración. Después aplica las restricciones:

- Una sola prueba a la vez por unidad. Dos cambios simultáneos en la misma campaña no se pueden separar.
- Las pruebas de puja van antes que las de anuncios en la misma campaña: cambian el tráfico que verán los anuncios.
- Nada que coincida con un cambio previsto en la web o en presupuesto.

### Paso 6. Escribir el criterio de decisión antes de lanzar

Para cada prueba deja escrito:

- **Métrica principal** y umbral para dar ganadora a la variante.
- **Métrica de control**: lo que no puede empeorar (CPA, coste por lead cualificado, volumen). Si la variante gana en la principal y rompe el control, no gana.
- **Qué hacer en cada caso**: gana, aplicar; pierde, descartar y anotar el aprendizaje; empate, quedarse con la opción más simple o barata.
- **Regla de parada**: no se lee antes de la fecha fijada. Solo se para antes si la métrica de control se deteriora de forma clara y sostenida durante una semana completa.

En B2B, si hay datos del CRM, la métrica de control debe incluir la calidad del lead: más formularios de peor perfil no es una mejora.

## Qué entregas

1. **Volumen por unidad**: tabla con unidad, conversión que cuenta, conversiones por semana, clics por semana, tasa de conversión y nivel (alto, medio, bajo).
2. **Cola de experimentos**: tabla con orden, hipótesis, unidad, método, métrica principal, métrica de control, efecto mínimo, duración mínima en semanas, puntuación (impacto, evidencia, riesgo) y fecha prevista de inicio.
3. **Ficha de cada una de las tres primeras**: hipótesis, configuración en dos o tres frases, cálculo de duración con sus cifras y criterio de decisión completo.
4. **Descartadas y cambios directos**: tabla con idea, motivo y qué hacer en su lugar.
5. **Calendario**: qué prueba corre en qué unidad cada semana, sin solapes.
6. **Supuestos y pendientes**: todo lo estimado o no comprobado.

Extensión: lo que ocupen las tablas más una página de fichas. Sin introducción.

## Reglas

- No inventes volúmenes, tasas ni retrasos de conversión. Sin dato, no hay duración: se marca como pendiente.
- No prometas mejoras. El efecto mínimo es un umbral de detección, no una previsión.
- No afirmes cómo se llama ni dónde está una opción de la plataforma. Describe lo que hay que hacer y pide al usuario que lo compruebe en su cuenta.
- No presentes un cambio directo o un antes y después sin control como resultado probado.
- Marca cada suposición con "(supuesto)" y explica en qué se basa.
- Si la cuenta no tiene volumen para ninguna prueba con conversiones, dilo en la primera línea y entrega igualmente el orden de cambios directos.
