---
name: analisis-frecuencia-alcance-audiencia
description: Analiza el export de entrega por campaña de LinkedIn Ads o Meta Ads (alcance, impresiones, frecuencia, gasto, CTR y leads) para detectar audiencias B2B saturadas o demasiado pequeñas, separa la saturación de la fatiga creativa y de la subasta, y propone ampliar, rotar, fusionar o pausar cada audiencia con un calendario semanal concreto. Fija los umbrales de frecuencia con el histórico de la propia cuenta, no con un número genérico. Úsala cuando pidan la frecuencia ideal de anuncios en LinkedIn o Meta, saber si una audiencia está quemada o agotada, por qué el alcance no crece, por qué una campaña no gasta el presupuesto o cada cuánto rotar audiencias en B2B.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/analisis-frecuencia-alcance-audiencia
---

# Análisis de frecuencia y agotamiento de audiencia

Esta skill entrega el estado de cada audiencia (sana, saturándose, saturada, demasiado pequeña o sin datos suficientes), la acción para cada una y un calendario de 6 a 8 semanas. No escribe creatividades nuevas ni rediseña la segmentación desde cero.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de entrega por campaña y por semana de las últimas 8 a 12 semanas: gasto, impresiones, alcance, frecuencia, clics y leads.
2. El alcance acumulado de todo el periodo por campaña, sacado como un único rango de fechas. El alcance semanal no se puede sumar: una persona que vio el anuncio en tres semanas cuenta tres veces.
3. El tamaño estimado de cada audiencia que muestra la plataforma, y cómo está definida (cargos, sectores, tamaño de empresa, listas, retargeting).
4. Presupuesto diario o total previsto por campaña.
5. Qué es un lead bueno para el negocio, en una frase.

Opcional y muy útil: oportunidades por campaña del CRM, fechas de cambios (presupuesto, creatividades, landing, puja) y número de creatividades activas por campaña.

Si falta el alcance acumulado, trabaja con el semanal, avisa de que la penetración real será menor que la que sale y marca esas cifras como "estimación". Si falta el tamaño de audiencia, no calcules penetración: clasifica solo por tendencia de frecuencia y alcance nuevo.

## Proceso

### Paso 1. Limpiar y filtrar

- Quita la semana del lanzamiento y la semana en curso si están incompletas.
- Marca las semanas con cambios de presupuesto, puja o segmentación: no compares a través de ellas sin avisarlo.
- Fija un mínimo de impresiones por campaña y semana por debajo del cual no juzgas. Si no hay referencia, usa el percentil 25 de la propia cuenta y dilo.
- Campañas con menos de cuatro semanas útiles van a "sin datos suficientes". No se fuerzan.

### Paso 2. Calcular las cuatro métricas de audiencia

Para cada campaña:

- **Penetración**: alcance acumulado del periodo dividido por tamaño estimado de audiencia. El tamaño que da la plataforma es una estimación; trátalo como orden de magnitud.
- **Frecuencia acumulada**: impresiones del periodo entre alcance acumulado.
- **Alcance nuevo por semana**: si el usuario puede sacar el acumulado a varias fechas de corte, la diferencia entre cortes. Si no, usa como aproximación la relación alcance semanal / impresiones semanales y su tendencia.
- **Ritmo de entrega**: gasto real frente a presupuesto previsto.

Añade CTR, CPM y coste por lead semanales, comparados con la media de las dos o tres primeras semanas útiles de esa misma campaña.

### Paso 3. Separar saturación de fatiga creativa y de subasta

Antes de culpar a la audiencia, mira qué se mueve:

- **Saturación de audiencia**: el alcance nuevo cae, la frecuencia sube y la penetración es alta. El CTR baja en todas las creatividades a la vez, también en las recién lanzadas.
- **Fatiga creativa**: la frecuencia sube, pero el CTR cae solo en los anuncios antiguos y los nuevos arrancan bien en la misma audiencia. La solución es rotar creatividad, no audiencia.
- **Subasta**: el CPM sube y el CTR aguanta, y la subida aparece también en campañas con audiencias distintas. Ni ampliar ni rotar arreglan eso.
- **Después del clic**: CTR y CPM estables, la conversión a lead cae. Mira landing o formulario.

Si hay datos del CRM, comprueba si la calidad del lead cae con la frecuencia. Una audiencia puede seguir dando leads baratos que nunca son oportunidad.

### Paso 4. Fijar umbrales con el histórico propio

No existe una frecuencia ideal universal y no inventes una. Busca en la cuenta a qué frecuencia acumulada empezó a caer el CTR de forma sostenida (dos semanas seguidas por debajo del 80 % de su línea base) en las campañas que llegaron a caer. Ese nivel es el umbral de aviso de la cuenta.

- Si hay tres o más campañas con ese patrón, usa la mediana y di el rango.
- Si hay una o ninguna, no hay umbral propio: usa la tendencia (frecuencia subiendo y alcance nuevo cayendo a la vez durante dos semanas) y márcalo como "umbral provisional".
- Separa retargeting de audiencias frías. En retargeting la frecuencia alta es esperable y su umbral es otro.

### Paso 5. Clasificar cada audiencia

| Estado | Señales |
|---|---|
| Sana | Alcance nuevo estable, frecuencia por debajo del umbral, CTR dentro de su línea base |
| Saturándose | Frecuencia subiendo y alcance nuevo cayendo dos semanas seguidas, CTR aún aguanta |
| Saturada | Frecuencia en o sobre el umbral, CTR por debajo del 80 % de su base, penetración alta |
| Demasiado pequeña | No gasta el presupuesto, CPM muy por encima del resto de la cuenta o satura en pocas semanas |
| Sin datos suficientes | No pasa los filtros del paso 1 |

Error típico: llamar "pequeña" a una audiencia que no gasta porque la puja es baja. Si la puja está muy por debajo de la sugerida o el límite de coste es estricto, dilo y no recomiendes ampliar antes de revisar la puja.

### Paso 6. Decidir la acción

- **Ampliar**: audiencias demasiado pequeñas o saturadas con buena calidad de lead. Propón la ampliación más cercana al ICP primero: cargos equivalentes, seniorities adyacentes, más tamaños de empresa del mismo sector, más geografías, listas de empresas más largas, audiencias similares o ampliación automática si la plataforma la ofrece. Indica qué se gana y qué se arriesga en calidad.
- **Rotar**: cuando hay varias audiencias saturándose del mismo ICP. Divide en bloques que se alternan (por ejemplo, sector A y sector B semanas alternas) para que cada una descanse.
- **Fusionar**: dos audiencias pequeñas que comparten mensaje. Antes, comprueba solapamiento: si se pisan, se están compitiendo.
- **Limitar frecuencia**: solo si la plataforma y el objetivo de campaña lo permiten. Pide al usuario que lo compruebe en su cuenta; no des por hecho que existe.
- **Pausar**: saturada con mala calidad de lead o sin margen de ampliación. Fija cuántas semanas de descanso y la condición para volver.
- **Mantener**: sanas. No toques lo que funciona.

Un cambio grande por campaña y por semana. Si cambias audiencia y creatividad a la vez, no sabrás qué funcionó.

### Paso 7. Montar el calendario

Semana a semana, de 6 a 8 semanas: qué campaña cambia, qué acción, qué métrica se mira y qué umbral dispara el siguiente paso. Deja siempre al menos una campaña sana sin tocar como referencia. Programa una revisión a las dos semanas de cada cambio.

## Qué entregas

1. **Veredicto** en tres líneas: cuántas audiencias en cada estado, qué parte del gasto va a audiencias saturadas o demasiado pequeñas, y la causa principal (audiencia, creatividad, subasta o después del clic).
2. **Umbral de frecuencia** de la cuenta, con cómo se ha calculado o la marca "provisional".
3. **Tabla de estado**: campaña, tipo de audiencia (fría o retargeting), tamaño estimado, alcance acumulado, penetración, frecuencia acumulada, tendencia de alcance nuevo, CTR frente a base, CPM frente a base, ritmo de entrega, estado, señal que lo justifica.
4. **Tabla de acciones**: campaña, acción, cambio concreto, riesgo, métrica de control, fecha de revisión.
5. **Calendario**: semana, campaña, acción, qué mirar, condición para el siguiente paso.
6. **Pendiente de verificar**: datos que faltan, estimaciones y comprobaciones en la plataforma.

## Reglas

- No inventes tamaños de audiencia, mínimos de plataforma ni frecuencias recomendadas. Si el usuario quiere un mínimo oficial, dile que lo compruebe en la documentación de la plataforma.
- No sumes alcances semanales como si fueran alcance total.
- No atribuyas a la audiencia lo que el paso 3 dice que es creatividad, subasta o landing.
- No prometas que ampliar o rotar bajará el coste por lead. Di qué se espera ver y cuándo se sabrá.
- Marca como "estimación" toda cifra aproximada y como "suposición" toda causa que no se pueda comprobar con los datos.
- Si con los datos no se puede decidir, dilo y pide exactamente el export que falta.
