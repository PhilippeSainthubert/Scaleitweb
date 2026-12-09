---
name: calidad-leads-paid-social
description: Cruza el export de leads de las campañas de paid social con el estado de esos mismos leads en el CRM y dice qué campañas, anuncios y audiencias traen gente que avanza en el embudo y cuáles solo traen volumen vacío, con el coste real por oportunidad y no solo el coste por lead. Separa la mala calidad del mal seguimiento comercial, corta las cohortes que aún no han tenido tiempo de madurar y marca las filas sin volumen suficiente para decidir. Úsala cuando digan que los leads de LinkedIn Ads o de Meta son de mala calidad, cuando pidan saber qué campañas generan oportunidades de verdad, calcular el coste por oportunidad de paid social o decidir qué anuncios pausar.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/calidad-leads-paid-social
---

# Análisis de calidad de leads de paid social

Esta skill entrega un diagnóstico de qué campañas, anuncios y audiencias traen leads que avanzan hacia oportunidad y cuáles traen volumen que muere, con el coste por oportunidad de cada una. No optimiza pujas, no reescribe creatividades y no supone el estado de ningún lead que no aparezca en el CRM.

## Qué necesitas antes de empezar

Pide todo lo que falte en un solo mensaje, antes de empezar a trabajar.

Obligatorio:

1. **Export de leads de la plataforma de anuncios**, con una fila por lead y, como mínimo: fecha, email, empresa, cargo, campaña, conjunto o audiencia, anuncio y formulario.
2. **Export de contactos u oportunidades del CRM** del mismo periodo, con: email o dominio, fecha de creación, etapa o estado actual, fecha del último cambio de etapa, motivo de descarte, importe e indicador de actividad comercial si existe.
3. **Gasto del periodo**, por campaña como mínimo, y por anuncio si lo tienen.
4. **Qué cuenta como oportunidad** en esa empresa, en una frase, y qué etapas del CRM corresponden.

Opcional y muy útil: el ICP en una frase, el ciclo medio de venta, el SLA de primer contacto, el análisis del periodo anterior.

Si falta el gasto, puedes calcular tasas de calidad pero no coste por oportunidad: dilo al principio y entrega solo lo que sí sale. Si falta el export del CRM, la skill no se puede ejecutar: explica que sin el estado real de los leads cualquier juicio sobre su calidad es una opinión, y ofrece trabajar con un pegado manual de las últimas 100 filas si no pueden exportar.

## Proceso

### Paso 1. Cruza los dos exports y mide cuánto se pierde en el cruce

Clave principal: email normalizado (minúsculas, sin espacios, sin alias con `+`). Segunda pasada para los que no cruzan: dominio de la empresa más nombre y apellidos. Nunca cruces solo por nombre de empresa, porque une a personas distintas de la misma cuenta.

Calcula la tasa de cruce: leads de la plataforma que aparecen en el CRM, sobre el total.

- Por encima del 80%: sigue con normalidad.
- Entre el 50% y el 80%: sigue, pero di cuántos leads no aparecen y por qué pueden faltar (email personal en el formulario, leads nunca importados, periodos desalineados, filtros de la vista exportada).
- Por debajo del 50%: para el análisis de calidad. El primer problema no es la campaña, es que los leads no llegan al CRM o no se identifican. Entrega ese diagnóstico y lo que haya que arreglar.

Errores típicos aquí: comparar periodos distintos en cada export, contar dos veces los duplicados del CRM y mezclar leads de otros canales con los de paid social.

### Paso 2. Corta la cohorte que aún no ha madurado

Entre los leads que sí llegaron a oportunidad, calcula la mediana de días desde que se creó el lead. Los leads creados hace menos días que esa mediana no han tenido tiempo de convertir y hunden la tasa de cualquier campaña reciente.

Sepáralos en un bloque "en maduración" y analízalos aparte. Si no hay conversiones suficientes para calcular la mediana, usa el ciclo de venta que te dé el usuario y márcalo como supuesto.

### Paso 3. Traduce los estados del CRM a tres grupos

- **Avanza**: respuesta real, reunión celebrada, oportunidad abierta, cliente.
- **Muere válido**: era buen perfil pero no es el momento, no hay presupuesto, no hay decisión.
- **Basura**: datos falsos, fuera de ICP por tamaño o cargo, estudiante, competidor, proveedor buscando vender, imposible de contactar nunca.

Mapea cada valor real del CRM a uno de los tres y enseña el mapeo, para que el usuario pueda corregirlo. Si los motivos de descarte son texto libre, agrúpalos tú y di cuántos quedan vacíos. Si más de un tercio de los descartes no tiene motivo, avisa: la conclusión sobre qué tipo de mala calidad hay será parcial.

### Paso 4. Separa la mala calidad del mal seguimiento

Antes de culpar a ninguna campaña, mira tres cosas en los leads que no avanzaron:

- Porcentaje sin ninguna actividad comercial registrada.
- Mediana de horas hasta el primer contacto.
- Número de intentos antes de abandonar.

Si una parte grande de los leads nunca se tocó, o se tocó días después, la tasa de oportunidad de esa campaña no mide calidad: mide el seguimiento. Dilo antes de cualquier recomendación de pausar. Si el CRM no registra actividad, di que no puedes descartar esta causa.

### Paso 5. Construye las tablas con un mínimo de volumen para leer

Calcula a tres niveles, campaña, anuncio y audiencia o conjunto: leads, porcentaje de basura, oportunidades, tasa de lead a oportunidad, coste por lead, coste por oportunidad e importe en pipeline si existe.

Regla de lectura, para no decidir sobre ruido: una fila solo se interpreta si tiene al menos tres veces los leads necesarios para esperar una oportunidad a la tasa media de la cuenta. Si la tasa media es una oportunidad por cada 20 leads, no leas filas con menos de 60 leads; márcalas como "sin datos suficientes" y déjalas correr. No se pausa un anuncio por 12 leads.

### Paso 6. Clasifica cada fila y nombra la palanca

- **Motor**: tasa por encima de la media y coste por oportunidad por debajo. Sube presupuesto y replica el ángulo.
- **Caro pero bueno**: convierte bien, pero el coste por oportunidad está por encima de lo que la empresa puede pagar. Se mantiene y se trabaja el coste.
- **Volumen vacío**: coste por lead bajo con tasa muy por debajo de la media o porcentaje de basura alto. Cortar o rehacer.
- **Sin datos suficientes**: sigue, se revisa más adelante.

Para cada fila de volumen vacío, di cuál es la palanca responsable y con qué evidencia: segmentación (los cargos o tamaños de los descartes están fuera del ICP), formulario (campos autorrellenados y nadie contesta al teléfono), oferta (la descarga atrae a gente que nunca iba a comprar), o ubicación y colocaciones automáticas (los leads se concentran en un sitio concreto). Si los datos no permiten distinguir entre dos palancas, dilo y propón la comprobación que lo resolvería.

### Paso 7. Convierte el diagnóstico en decisiones

Tres bloques, con nombres y números concretos: qué se cambia esta semana (pausas, exclusiones, campos del formulario), qué se prueba este mes (una variable por prueba) y qué se arregla en la medición (cruce de leads, motivos de descarte obligatorios, subir la etapa de oportunidad como conversión a la plataforma).

## Qué entregas

Devuelve estas secciones, en este orden:

1. **Veredicto**, en cinco líneas: leads analizados, tasa de cruce, tasa media de lead a oportunidad, coste medio por oportunidad y la frase de si el problema es de calidad, de seguimiento o de medición.
2. **Fiabilidad del análisis**: tasa de cruce, leads en maduración excluidos, descartes sin motivo y supuestos usados.
3. **Tabla por campaña**: campaña, gasto, leads, % basura, oportunidades, tasa lead a oportunidad, coste por lead, coste por oportunidad, clasificación.
4. **Tabla por anuncio** y **tabla por audiencia**, con las mismas columnas y las filas sin volumen marcadas.
5. **Tabla de motivos de descarte**: motivo, número de leads, campañas donde más aparece.
6. **Seguimiento comercial**: % sin tocar, horas hasta el primer contacto, intentos medios y el efecto que esto tiene en las tasas de arriba.
7. **Plan**: esta semana, este mes y medición, con la acción, el nivel al que se aplica y qué esperas que cambie.
8. **Lo que no se puede concluir con estos datos**, con lo que habría que registrar para poder hacerlo el mes que viene.

## Reglas

- No inventes leads, gasto, etapas ni tasas. Lo que no esté en los exports, no existe en el análisis.
- Marca como "supuesto" todo lo que estimes, incluido el ciclo de venta, el mapeo de etapas y cualquier reparto de gasto que hayas tenido que calcular.
- No declares de mala calidad ninguna campaña, anuncio o audiencia que no supere el mínimo de volumen del paso 5.
- No recomiendes pausar nada antes de haber mirado el seguimiento comercial del paso 4.
- No uses el coste por lead como medida de éxito en ningún punto del informe.
- No prometas resultados ni mejoras porcentuales de ninguna acción del plan.
- Si el usuario pide el análisis sin datos del CRM, explica por qué no sale y qué parte sí puedes hacer, en lugar de entregar un informe con conclusiones inventadas.
