---
name: auditoria-ubicaciones-display
description: Audita el informe de ubicaciones (sitios, apps y canales) de las campañas de Display de Google Ads para separar el tráfico basura del que sirve. Clasifica cada sitio, app y canal por las señales de clic accidental, impresión inútil y lead falso, decide con el coste y las conversiones reales qué excluir y a qué nivel, y propone los ajustes de segmentación que están dejando entrar ese tráfico. Úsala cuando pidan excluir ubicaciones en Google Ads Display, limpiar las ubicaciones de una campaña, quitar apps de juegos o tráfico basura de Display, revisar dónde se muestran los anuncios o por qué Display trae clics que no convierten.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-ubicaciones-display
---

# Auditoría de ubicaciones de Display

Esta skill entrega la lista de exclusiones lista para aplicar, con su nivel, y los ajustes de segmentación que explican por qué llegaba ese tráfico. No toca la cuenta, no excluye nada por su cuenta y no evalúa creatividades ni pujas más allá de lo que afecta a dónde salen los anuncios.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export del informe de ubicaciones de las campañas de Display (y de Demand Gen o vídeo si las hay), con ubicación, tipo, campaña, impresiones, clics, coste y conversiones.
2. Periodo del export. Lo razonable son de 30 a 90 días.
3. Qué cuenta como conversión buena (demo, formulario, llamada) y si la columna de conversiones incluye acciones secundarias como visitas a página o descargas.
4. CPA objetivo o, si no lo hay, lo que vale un lead cualificado para el negocio.
5. Qué vende la empresa, a quién y en qué países e idiomas.

Opcional y muy útil:

- Leads del CRM con su origen por campaña, para ver si las conversiones de Display son reales.
- Datos de GA4 por campaña o por ubicación: sesiones, tiempo de interacción, tasa de interacción.
- Las listas de exclusión que ya existen y la configuración de segmentación de cada campaña (audiencias, segmentación optimizada, dispositivos, idiomas, exclusiones de contenido, estrategia de puja).

Si falta el CPA objetivo, usa el CPA medio de las campañas de búsqueda de la cuenta como referencia y dilo. Si no hay datos de calidad del lead, trabaja con las conversiones de la plataforma y marca cada decisión basada en ellas como "pendiente de cruzar con CRM". Si no te pasan la configuración de las campañas, los ajustes de segmentación salen como hipótesis que el usuario debe comprobar.

## Proceso

### Paso 1. Comprueba que los datos sirven para decidir

Antes de mirar una sola ubicación:

- Si la columna de conversiones mezcla acciones primarias con microconversiones, las decisiones por rendimiento no valen. Pide separar o trabaja solo con la acción buena.
- Si las conversiones de Display son casi todas posteriores a la visualización y no al clic, dilo: una ubicación puede "convertir" sin haber traído a nadie.
- Si el periodo incluye cambios grandes de configuración (puja, audiencias, creatividades), separa antes y después o avisa de que las cifras mezclan dos campañas distintas.

### Paso 2. Normaliza y ordena por coste

- Separa por tipo: sitio web, app móvil, canal o vídeo de YouTube y filas agregadas que no identifican la ubicación. Las apps suelen aparecer con un identificador de tienda en lugar de un dominio.
- Agrupa los subdominios de un mismo dominio para leer su coste total, pero conserva la ubicación exacta para la exclusión.
- Ordena por coste y trabaja una a una las ubicaciones que suman el 80% del gasto. La cola se trata por patrones en el paso 5.
- Calcula el CTR y el CPA medios de toda la campaña: son la referencia de los pasos siguientes.

### Paso 3. Busca las señales de tráfico basura

Marca cada ubicación con la señal que la delata, no con una impresión:

- **Clic accidental**: CTR varias veces por encima de la media de la campaña (como regla de trabajo, más de tres veces) y cero conversiones. Es típico de apps de juegos, linternas, fondos de pantalla y anuncios a pantalla completa en móvil.
- **Clic que no llega**: GA4 registra muchas menos sesiones que clics, o tiempo de interacción casi nulo. El clic se paga y la visita no existe.
- **Impresión inútil**: muchas impresiones, CTR muy por debajo de la media y nada detrás. Solo importa si la campaña puja por impresiones o si consume una parte visible del presupuesto.
- **Lead falso**: conversiones con buen CPA en la plataforma y leads que en el CRM son spam, emails desechables o datos inventados. Esta es la peor, porque la puja automática aprende a buscar más.
- **Contexto imposible**: idioma o país que no encaja con el negocio, contenido infantil, sitios de descargas, dominios con nombres aleatorios, páginas hechas solo para servir anuncios, sitios aparcados o que imitan el nombre de otro.

Si no hay señal y la ubicación es relevante, no se marca aunque no te guste el sitio.

### Paso 4. Decide con el coste, no con la sospecha

Para cada ubicación revisada:

- Ha gastado una vez el CPA objetivo o más y no tiene conversiones buenas: **excluir**.
- Ha gastado entre la mitad y una vez el CPA, sin conversiones, y su contexto es razonable: **observar** y revisar en el siguiente ciclo.
- Tiene señal de basura clara (clic accidental, lead falso, contexto imposible): **excluir** aunque haya gastado poco, porque es basura por naturaleza y no por mala suerte.
- Tiene conversiones buenas y confirmadas: **mantener**. Si rinde claramente mejor que la media y es relevante, márcala como candidata a ubicación gestionada en una campaña propia.
- Tiene conversiones que el CRM no confirma: **excluir** y anotar el motivo, porque está entrenando mal la puja.

Error típico: excluir todo lo que no ha convertido. Con poco volumen, la mayoría de ubicaciones no convierten por pura estadística, y una lista enorme no corrige la causa.

### Paso 5. Convierte la cola en patrones

Lo que queda fuera del 80% del gasto no se revisa fila a fila. Busca:

- **Apps como bloque**: suma coste y conversiones de todas las apps frente a todos los sitios web. Si las apps se llevan una parte relevante del gasto y apenas convierten, propone excluirlas en conjunto en lugar de una a una. Cómo se hace depende del tipo de campaña: el usuario debe comprobarlo en la documentación oficial de Google Ads antes de aplicarlo.
- **Categorías de app o de contenido** que se repiten en las exclusiones del paso 4.
- **Patrones de dominio**: mismos sufijos, nombres generados, redes de sitios del mismo propietario.

Para cada patrón, lista contra el propio export qué ubicaciones con conversiones caerían dentro. Si cae alguna buena, el patrón se estrecha.

### Paso 6. Asigna el nivel

- **Lista de exclusión de cuenta**: lo que es basura para cualquier campaña (apps de clic accidental, sitios de spam, contexto imposible).
- **Campaña**: lo que es irrelevante solo para esa oferta o ese público.
- Señala si alguna campaña del tipo Performance Max u otra automatizada comparte el problema: allí las exclusiones funcionan distinto y hay que comprobarlo en la documentación oficial.

### Paso 7. Busca la causa en la segmentación

Las exclusiones tapan el síntoma. Revisa qué dejó entrar ese tráfico:

- Segmentación optimizada o ampliación de audiencia activadas con poco historial de conversiones buenas.
- Puja orientada a clics o a impresiones: atrae exactamente el tráfico barato que acabas de excluir.
- Sin ajuste por dispositivo cuando la basura se concentra en apps de móvil.
- Exclusiones de contenido sin revisar: contenido no clasificado, juegos, infantil.
- Idiomas o ubicaciones geográficas más amplios que el mercado.
- Microconversiones usadas como objetivo de la puja.

Cada ajuste se propone con el dato que lo justifica y con su riesgo: qué volumen se pierde y qué hay que vigilar las dos semanas siguientes.

## Qué entregas

1. **Resumen** en cinco líneas: gasto total revisado, porcentaje del gasto en ubicaciones a excluir, reparto entre sitios, apps y YouTube, la señal de basura dominante y la causa de segmentación más probable.
2. **Tabla de ubicaciones revisadas**: ubicación, tipo, campaña, impresiones, clics, CTR, coste, conversiones, conversiones confirmadas en CRM, señal, decisión (excluir, observar, mantener, candidata a gestionada) y nivel.
3. **Patrones de la cola**: patrón, ubicaciones que cubre, coste total y conversiones que bloquearía.
4. **Lista de exclusiones lista para pegar**, una ubicación por línea, separada por nivel (cuenta o campaña concreta).
5. **Ajustes de segmentación**: ajuste, campaña, dato que lo justifica, riesgo y qué vigilar después.
6. **Pendiente de verificar**: lo que depende de datos que no tienes o de cómo funciona la plataforma en ese tipo de campaña.

## Reglas

- No inventes cifras de rendimiento, umbrales de la plataforma ni nombres de menús. Si una instrucción depende de la interfaz de Google Ads, di qué hay que conseguir y que el usuario lo compruebe en la documentación oficial.
- No des por basura una ubicación solo por su nombre o su tema: necesita una señal en los datos o un contexto incompatible con el negocio, y lo escribes en la columna de señal.
- No excluyas nada que tenga conversiones confirmadas sin decirlo de forma explícita y explicar por qué.
- Marca con "(supuesto)" todo lo que deduzcas sin dato: CPA de referencia, calidad del lead sin CRM, configuración de campaña no facilitada.
- No prometas un ahorro ni una mejora de CPA. Como mucho, el gasto que fue a parar a esas ubicaciones en el periodo analizado.
- Si los datos no dan para decidir por rendimiento (poco gasto, conversiones mezcladas), dilo al principio y limita la entrega a las exclusiones por señal clara.
