---
name: forecast-leads-y-pipeline
description: Proyecta los leads, las oportunidades y los ingresos de los próximos dos a cuatro trimestres a partir del histórico mensual del CRM y de GA4, con ratios de paso medidos por cohortes, el retraso real entre etapas y tres escenarios (bajo, base y alto) con su regla escrita. Separa la demanda nueva del pipeline ya abierto y deja a la vista cada supuesto. Úsala cuando pidan un forecast de leads, una previsión de pipeline a varios trimestres, cuántos leads u oportunidades vamos a tener, proyectar ingresos de marketing o preparar el escenario del próximo trimestre para dirección.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/forecast-leads-y-pipeline
---

# Forecast de leads y pipeline

Esta skill entrega una proyección trimestral de leads, oportunidades, operaciones ganadas e ingresos en tres escenarios, construida con tu histórico y no con medias de sector. No calcula el objetivo hacia atrás (cuántos leads harían falta) ni pondera las operaciones abiertas una a una: eso es otro trabajo.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio:
1. Histórico mensual de al menos 12 meses de leads creados, idealmente por fuente o canal.
2. Export de oportunidades de ese mismo periodo con fecha de creación, fecha de cierre, estado (abierta, ganada, perdida) e importe. Si se puede, con el lead o la fuente de origen.
3. Qué cuenta como lead y qué como oportunidad en esa empresa, en una frase cada uno.
4. Cuántos trimestres proyectar y desde qué fecha.

Opcional y muy útil:
- 24 meses o más de histórico, para poder medir estacionalidad.
- Sesiones o usuarios mensuales de GA4 y conversión de visita a lead, si la parte web pesa.
- Cambios ya decididos: presupuesto de anuncios, contrataciones comerciales, lanzamientos, canales que se apagan.
- Pipeline abierto hoy, con etapa e importe.

Si falta el punto 2, solo puedes proyectar leads: dilo y no inventes ratios. Si hay menos de 12 meses, trabaja igual, pero marca todo el forecast como "orientativo, muestra corta" y no calcules estacionalidad.

## Proceso

### Paso 1. Limpiar la serie antes de proyectarla

Revisa mes a mes y marca lo que no es demanda real:
- Importaciones masivas o eventos puntuales que generaron un pico de leads.
- Cambios de definición: si un mes se empezó a contar como lead algo que antes no contaba, el salto no es crecimiento.
- El mes en curso: nunca entra, está incompleto.

Excluye o corrige esos meses y apúntalo: un pico sin explicar infla todo el forecast. Si un canal se ha apagado ya, sácalo de la base y proyéctalo aparte a cero.

### Paso 2. Ratios de paso por cohorte, no por mes

El error típico es dividir oportunidades del mes entre leads del mes. Eso mezcla gente distinta. Calcula por cohorte: de los leads creados en enero, cuántos acabaron siendo oportunidad, y cuándo.

- Mide el retraso entre lead y oportunidad, y entre oportunidad y cierre: mediana y percentil 80 en días.
- Una cohorte es madura cuando su antigüedad supera el percentil 80 del ciclo. Calcula los ratios solo con cohortes maduras. Las recientes parecen convertir peor porque no han tenido tiempo; usarlas hunde la previsión.
- Saca la distribución del retraso: qué parte de las oportunidades de una cohorte llega el mismo mes, al siguiente, a los dos meses. La usarás en el paso 5.
- Calcula el ratio con las últimas 6 a 12 cohortes maduras. Si el ratio de los últimos 6 meses difiere más de un 25% del de 12, hay un cambio de tendencia: pregunta qué cambió y, si no hay respuesta, usa el reciente en el base y el otro en un escenario.
- Si algún ratio sale de menos de 30 casos, márcalo como "muestra baja" y no lo partas por fuente.

Si hay fuente de origen, calcula ratios por canal. Los canales convierten muy distinto, y un cambio de mezcla mueve más el resultado que un cambio de volumen.

### Paso 3. Proyectar el volumen de leads

Por canal si hay datos, si no en total:
- Punto de partida: media de los últimos 6 meses limpios, no del último mes.
- Estacionalidad: solo con 24 meses o más. Índice de cada mes como su valor entre la media de su año, promediado entre años. Si los dos años no repiten el patrón, no lo apliques: es ruido.
- Tendencia: aplícala solo si se sostiene en al menos dos trimestres seguidos y tiene una causa conocida. Nunca extrapoles una línea recta más de dos trimestres.
- Cambios decididos (presupuesto, contrataciones): tradúcelos a leads con el coste por lead o la productividad históricos de ese canal, y muéstralos como una línea aparte, sumada encima del base. Si no hay histórico para estimarlo, déjalo fuera del número y anótalo como palanca sin cuantificar.

Si hay GA4, contrasta: la caída o subida de sesiones del canal en los últimos meses debe cuadrar con la de leads. Si no cuadra, el problema puede ser de medición y lo señalas antes de proyectar.

### Paso 4. Tres escenarios con regla, no con porcentaje

No construyas el bajo y el alto como base menos y más un 10%. Cada escenario combina volumen y ratio con una regla escrita:
- Base: volumen del paso 3 y ratios de las cohortes maduras recientes.
- Bajo: volumen del trimestre más flojo de los últimos cuatro (ajustado por estación si la hay) y el ratio más bajo observado entre cohortes maduras del último año.
- Alto: volumen del mejor trimestre reciente y el mejor ratio observado, más los cambios decididos que dependen de que salgan bien.

Si el alto supera en más del doble al bajo, el negocio es muy volátil o la muestra es corta: dilo en el titular.

### Paso 5. De leads a oportunidades e ingresos en el tiempo

Reparte cada cohorte proyectada con la distribución del retraso del paso 2: un lead de marzo puede ser oportunidad en mayo y cliente en septiembre. Así sabes en qué trimestre cae cada cosa, que es lo que importa al leer el forecast.

- Ingresos: operaciones ganadas por ticket mediano de los últimos 12 meses. Si hay operaciones que superan tres veces la mediana, sácalas del ticket y trátalas aparte como posibles, sin sumarlas al base.
- Pipeline ya abierto: añádelo como bloque separado, aplicando la tasa de cierre histórica desde su etapa si está disponible. Nunca lo mezcles con la demanda nueva: son fuentes de error distintas.
- El primer trimestre proyectado depende sobre todo del pipeline abierto; los siguientes, de los leads. Indícalo.

### Paso 6. Comprobaciones antes de entregar

- Proyecta los últimos dos trimestres cerrados como si no los conocieras, con los datos previos. Compara con lo real y da el error. Si pasa del 30%, el modelo es débil y lo dices al principio.
- Revisa que el base no esté por encima del mejor trimestre histórico sin un cambio decidido que lo explique.

## Qué entregas

1. **Titular**, en tres líneas: ingresos del escenario base de los trimestres proyectados con el rango bajo y alto, el supuesto del que más depende y el error de la prueba hacia atrás.
2. **Tabla de ratios**: paso, ratio usado, ventana de cohortes, número de casos, retraso mediano y P80, y si la muestra es baja.
3. **Tabla de forecast por trimestre y escenario**: trimestre, escenario, leads, oportunidades, operaciones ganadas, ingresos de demanda nueva, ingresos de pipeline abierto, total.
4. **Desglose por canal** del escenario base, si hay datos por fuente.
5. **Reglas de cada escenario**, una línea por escenario.
6. **Ajustes y exclusiones**: meses limpiados, cambios decididos y su efecto, operaciones grandes tratadas aparte.
7. **Qué vigilar**: los dos o tres indicadores mensuales que dirían pronto que vas hacia el bajo o el alto, con el umbral.
8. **Supuestos y pendiente de verificar**.

Entrega también las tablas en formato que se pueda pegar en una hoja de cálculo. Longitud orientativa: una o dos páginas más las tablas.

## Reglas

- No inventes ratios de conversión, tickets ni estacionalidades. Si un dato no está, el cálculo que depende de él no se hace y se dice.
- No uses benchmarks de sector como sustituto de tus datos. Si el usuario insiste, etiquétalos como "externo, no verificado" y sepáralos.
- Marca cada supuesto con [SUPUESTO] en el lugar donde se usa, y recógelos todos al final.
- Redondea: leads a la decena, ingresos a miles. Los decimales fingen una precisión que no existe.
- No presentes el escenario alto como objetivo ni el base como compromiso. Es una proyección con su rango.
- No mezcles demanda nueva con pipeline abierto en una sola cifra sin enseñar el desglose.
- Si los datos no permiten un forecast útil, dilo y explica qué hay que empezar a registrar para tenerlo dentro de un trimestre.
