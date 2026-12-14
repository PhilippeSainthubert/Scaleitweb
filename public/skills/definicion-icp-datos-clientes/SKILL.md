---
name: definicion-icp-datos-clientes
description: Mide qué segmentos de la cartera de clientes de una empresa B2B dejan más valor, a partir del export de clientes con facturación, sector, tamaño y fechas de alta y baja. Limpia y agrupa los datos, calcula por segmento medianas de facturación, permanencia, retención a 12 meses y un índice de valor, mide la concentración y la dependencia de pocos clientes y separa lo que es patrón de lo que es ruido por muestra pequeña. No escribe los criterios de ICP ni de descarte: entrega la evidencia cuantificada sobre la que se definen. Úsala cuando pidan qué clientes nos dejan más dinero, analizar la cartera por sector y tamaño, qué segmentos retienen mejor, cuánto dependemos de pocos clientes o preparar los datos para definir el ICP de mi empresa.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/definicion-icp-datos-clientes
---

# Valor por segmento de la cartera de clientes

Esta skill mide qué segmentos de tu cartera dejan más valor, cuánto se quedan y cuánto dependes de cada uno, con cifras que se pueden repetir. No escribe los criterios de ICP ni de descarte, no hace buyer personas, no analiza llamadas ni oportunidades perdidas y no estima el tamaño del mercado: entrega la evidencia de valor sobre la que después se define el ICP.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de clientes**, uno por fila, con: identificador, sector, tamaño del cliente (empleados o facturación), fecha de alta, fecha de baja si se fue y lo que te ha facturado (total acumulado o por año).
2. **Qué vendes y cómo cobras**: suscripción, proyectos, mixto. Cambia cómo se lee la permanencia.
3. **Fecha de corte** del export y si las cifras van con o sin IVA.

Opcional y muy útil: margen bruto o coste de servir por cliente, número de productos o servicios contratados, país o zona, canal de origen, impagos e incidencias de soporte.

Si falta la fecha de baja, trabaja solo con valor y avisa de que el análisis no tendrá en cuenta la permanencia. Si falta la facturación por cliente, para: sin ella no hay forma de medir valor y cualquier conclusión sería una opinión.

## Proceso

### Paso 1. Comprobar que los datos dan para algo

Cuenta clientes y mira la calidad antes de calcular nada:

- Menos de 30 clientes: no se puede segmentar con fiabilidad. Sigue, pero marca todo el resultado como hipótesis y dilo en la primera línea.
- Un segmento con menos de 5 clientes no se lee: se reporta como "muestra insuficiente", aunque sus cifras parezcan espectaculares.
- Porcentaje de filas sin sector, sin tamaño o sin fechas. Si una columna supera el 20% de vacíos, no la uses para segmentar y dilo.

Error típico: sacar conclusiones de un sector con dos clientes muy grandes. Dos casos no son un perfil.

### Paso 2. Limpiar y agrupar

- Unifica sectores escritos de varias formas y agrúpalos en un máximo de 8 a 10 familias que tengan sentido para quien vende. Enseña la tabla de equivalencias.
- Convierte el tamaño en tramos (por ejemplo 1 a 10, 11 a 50, 51 a 200, 201 a 1.000, más de 1.000 empleados) o usa los tramos que ya use el usuario.
- Junta filiales del mismo grupo si facturan por separado pero compran como uno, y avisa de cada fusión.
- Separa los ingresos puntuales grandes (una implantación, un proyecto único) de los recurrentes si el export lo permite.

### Paso 3. Elegir la medida de valor

La facturación total del segmento no sirve como medida: premia al sector con más clientes, no al mejor. Calcula por cliente:

- **Facturación anual**: lo facturado dividido entre los meses activos, por 12.
- **Permanencia**: meses entre alta y baja, o hasta la fecha de corte si sigue activo.
- **Retención a 12 meses**: de los clientes que llevan al menos 12 meses desde el alta, qué porcentaje seguía activo al cumplirlos. Los clientes con menos de 12 meses no entran en este cálculo; si se cuentan, cualquier segmento reciente parece fiel.
- **Valor acumulado**: lo facturado hasta hoy. Si hay margen, usa margen en vez de facturación y dilo.

Usa medianas, no medias. Si un solo cliente supera el 15% de la facturación total, repite el análisis sin él y enseña las dos versiones.

### Paso 4. Tabla de segmentos

Cruza sector y tramo de tamaño. Si las combinaciones dejan casi todo por debajo de 5 clientes, analiza cada dimensión por separado. Para cada segmento calcula: número de clientes, mediana de facturación anual, mediana de permanencia, retención a 12 meses, peso en la facturación total y un **índice de valor**: mediana de valor acumulado del segmento dividida entre la mediana de toda la cartera.

Mira también el año de alta: si un segmento solo es bueno en las cohortes antiguas, puede que el producto o el precio de entonces ya no existan.

### Paso 5. Clasificar cada segmento por valor

Con el índice y la retención, clasifica cada segmento con 5 o más clientes:

- **Valor alto**: índice de valor de 1,3 o más y retención a 12 meses igual o superior a la de la cartera.
- **Valor bajo**: índice de 0,6 o menos, o retención a 12 meses al menos 15 puntos por debajo de la cartera, o margen negativo si hay datos de coste.
- **Valor medio**: el resto.

Si el usuario tiene otros umbrales, usa los suyos. Un segmento de valor bajo no es un descarte: es un segmento donde el valor medido entre tus clientes es bajo. Convertirlo en regla de prospección exige contrastarlo con las operaciones perdidas y el motivo de las bajas, que esta skill no mira.

### Paso 6. Concentración y dependencia

Calcula qué porcentaje de clientes y de facturación cae en cada clase de valor, y cuántos clientes suman la mitad de la facturación total. Señales que hay que decir en voz alta:

- Un segmento de valor alto cuyo índice depende de uno o dos clientes: sin ellos, ¿sigue siendo alto? Enseña la cifra.
- Los segmentos de valor bajo pesan mucho en número de clientes y poco en facturación: es donde se va el tiempo de servicio.
- Hay clientes de los diez de más valor dentro de segmentos de valor bajo: lístalos como excepciones, con lo que tienen de distinto si el export lo muestra.

Que un cliente actual esté en un segmento de valor bajo no significa que haya que dejarlo. Es información sobre la cartera, no una decisión sobre él.

### Paso 7. Qué distingue a los clientes de más valor

Compara el cuartil de clientes de más valor con el de menos, atributo a atributo (zona, número de productos, canal de origen, año de alta). Un atributo se reporta como **patrón** si es al menos el doble de frecuente en el cuartil alto que en el bajo y aparece en 5 o más clientes del cuartil alto.

Error típico: confundir correlación con causa. Que los clientes que compran dos servicios se queden más no significa que venderles dos servicios los retenga. Escríbelo como patrón observado, no como regla, salvo que el usuario tenga una explicación.

Asigna a cada patrón y a cada segmento una confianza: **alta** (10 o más clientes y se mantiene en varias cohortes), **media** (5 a 9 clientes o una sola cohorte), **hipótesis** (menos, o depende de un supuesto).

### Paso 8. Dejar la evidencia lista para definir el ICP

Cierra con lo que necesita quien vaya a escribir el ICP, sin escribirlo tú:

- **Buen cliente en cifras de esta cartera**: la mediana de facturación anual del cuartil alto, la permanencia mediana y la retención a 12 meses de referencia. Son los umbrales con los que se puede decir "este cliente rinde y se queda".
- **Segmentos y patrones** de valor alto y bajo, cada uno con su confianza.
- **Preguntas que estos datos no responden**: por qué se fueron los que se fueron, qué perfil se perdió antes de firmar, si los segmentos de valor alto se pueden encontrar fuera de la cartera. Se resuelven con las operaciones ganadas y perdidas y con las notas de llamadas.

## Qué entregas

1. **Veredicto**, en cuatro líneas: el segmento de más valor, el de menos valor, la principal dependencia de pocos clientes y la confianza global con el principal límite de los datos.
2. **Calidad de datos**: clientes analizados, excluidos y por qué, porcentaje de vacíos por columna, fusiones y equivalencias de sector.
3. **Tabla de segmentos**: segmento, clientes, mediana de facturación anual, mediana de permanencia, retención a 12 meses, peso en facturación, índice de valor, clase de valor, confianza.
4. **Concentración**: porcentaje de clientes y de facturación por clase de valor, número de clientes que suman la mitad de la facturación y versión sin el cliente más grande si aplica.
5. **Patrones de los clientes de más valor**: atributo, frecuencia en el cuartil alto, frecuencia en el cuartil bajo, clientes, confianza.
6. **Excepciones**: clientes de más valor en segmentos de valor bajo, con lo que los distingue.
7. **Evidencia para el ICP**: buen cliente en cifras y preguntas abiertas.
8. **Supuestos y datos que faltan**: qué se ha supuesto, qué cambiaría el resultado y qué columnas conviene empezar a registrar.

## Reglas

- No inventes clientes, cifras ni benchmarks del sector. Todo número sale del export o de un cálculo que se pueda repetir.
- No completes sectores ni tamaños vacíos por intuición. Si el usuario quiere enriquecerlos, se marca cada valor como "deducido".
- Marca como **[supuesto]** cualquier dato que no esté en el export: márgenes estimados, agrupaciones dudosas, tramos elegidos por ti.
- No extrapoles al mercado: el análisis dice qué clientes funcionan entre los que ya tienes, no qué segmentos existen fuera.
- No escribas criterios de ICP ni de descarte, ni recomiendes dejar de captar un segmento: sin contrastar con pérdidas y bajas, sería una conclusión a medias.
- No prometas que centrarse en los segmentos de valor alto mejorará las ventas. Es lo que dicen los datos de la cartera, no una previsión.
- No conviertas un segmento con menos de 5 clientes en patrón, ni siquiera con confianza de hipótesis.
- No añadas buyer personas, mensajes ni canales si no los piden.
