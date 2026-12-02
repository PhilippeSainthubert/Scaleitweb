---
name: informe-mensual-marketing
description: Convierte los exports de un mes (sesiones de GA4, leads y pipeline del CRM, gasto de las plataformas de anuncios) en un informe mensual de marketing B2B con resumen ejecutivo, tabla de embudo con sus variaciones, causas probables ordenadas de más barata a más cara de comprobar y entre tres y cinco acciones con responsable y fecha. Cuadra las fuentes antes de contar nada, separa la variación real del ruido con el histórico y distingue lo creado en el mes de lo cerrado en el mes. Úsala cuando pidan una plantilla de informe mensual de marketing, el reporting del mes para dirección, un resumen de resultados de marketing, explicar por qué han bajado los leads o preparar la reunión mensual de marketing y ventas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/informe-mensual-marketing
---

# Informe mensual de marketing B2B

Esta skill entrega el informe de un mes cerrado: qué ha pasado, cuánto de eso es señal, qué lo explica con el nivel de certeza de cada explicación y qué se hace el mes que viene. No audita campañas una a una, no sustituye a un dashboard y no inventa la parte del embudo que no esté en los datos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Mes a informar** y contra qué se compara: mes anterior, mismo mes del año pasado, objetivo o plan. Si no te lo dicen, usa los tres.
2. **Export de analítica web**: sesiones y conversiones por canal y por fuente/medio, mes a mes, con todo el histórico que tengan. Doce o trece meses valen mucho más que uno.
3. **Export del CRM**: leads creados con fecha, fuente y estado; oportunidades creadas con importe y fecha; operaciones ganadas y perdidas con fecha e importe.
4. **Export de gasto** por plataforma y campaña, del mismo periodo, con clics e impresiones si los hay.
5. **Objetivos del periodo**, si existen: leads, pipeline, ingresos o presupuesto.
6. **Qué pasó ese mes** que ellos ya saben: cambios en la web, en el tracking o en el consentimiento, lanzamientos, eventos, subidas o cortes de presupuesto, vacaciones, bajas en el equipo comercial.
7. **Quién lee el informe y qué decide con él**: no es lo mismo un comité de dirección que el equipo que ejecuta.

Opcional y muy útil: el informe del mes anterior, los datos de Search Console, la duración media del ciclo de venta y las tasas de conversión históricas entre etapas.

Si no hay datos del CRM, dilo en la primera línea: el informe llegará hasta leads y no podrá decir nada sobre calidad, pipeline ni ingresos. Si solo hay un mes de histórico, avisa de que ninguna variación se podrá contextualizar todavía.

## Proceso

### Paso 1. Fija el periodo y las comparaciones

Usa meses naturales cerrados, nunca "últimos 30 días". Un informe mensual tiene que poder repetirse y compararse el año que viene, y las ventanas móviles no se pueden apilar.

Compara contra tres referencias a la vez, porque cada una responde algo distinto: el mes anterior dice qué se mueve ahora, el mismo mes del año pasado dice si es estacionalidad y el objetivo dice si importa. Añade el acumulado del año.

Cuenta los días laborables de cada mes antes de comparar. En B2B, un mes con dos festivos y un puente explica por sí solo buena parte de una caída de formularios. Cuando la diferencia de días laborables pase de dos, da también la cifra por día laborable.

### Paso 2. Cuadra las fuentes antes de contar nada

Tres comprobaciones, en este orden:

- **Gasto de la plataforma contra lo facturado**: moneda, impuestos y zona horaria del informe. Si no cuadra, el coste por lead del informe tampoco.
- **Clics de la plataforma contra sesiones de analítica** por campaña. Una diferencia muy grande apunta a UTM rotas, a redirecciones que pierden parámetros o al consentimiento de cookies, no a que la campaña vaya mal.
- **Leads del CRM contra conversiones de analítica y formularios**. Si la suma de las conversiones que declara cada plataforma supera a los leads reales del CRM, no es un error: cada plataforma se atribuye las mismas personas.

Regla de prioridad para todo el informe: el CRM manda en leads, oportunidades e ingresos; la analítica web manda en tráfico y canales; la plataforma de anuncios manda en gasto y entrega. Las conversiones declaradas por las plataformas sirven para optimizar, no para reportar.

Si algo descuadra más de lo habitual, el informe empieza con esa nota. Un número que no cuadra y se reporta igual contamina todas las conclusiones de abajo.

### Paso 3. Monta la tabla del embudo

Una fila por etapa, siempre las mismas cada mes: sesiones, leads, leads cualificados, oportunidades creadas, importe de pipeline creado, operaciones ganadas e ingreso. Añade debajo gasto total, coste por lead y coste por oportunidad.

Columnas: mes actual, mes anterior y variación, mismo mes del año anterior y variación, objetivo y cumplimiento, acumulado del año.

Añade las tasas de paso entre etapas. Casi siempre explican más que los volúmenes: el mismo número de leads con la mitad de oportunidades es un problema distinto que la mitad de leads.

No pongas retorno de la inversión de un mes si el ciclo de venta dura varios meses, y explica por qué no lo pones. Lo que se mide en el mes es pipeline creado; los ingresos del mes vienen de leads antiguos.

### Paso 4. Separa la variación real del ruido

Antes de llamar hallazgo a un porcentaje, mira cuánto ha oscilado esa métrica en los últimos seis a doce meses. Si la variación de este mes cabe dentro de ese vaivén habitual, se reporta como "dentro de lo normal" y no abre investigación.

Con bases pequeñas, da el número absoluto antes que el porcentaje. Por debajo de unos treinta casos, un porcentaje exagera: pasar de cinco a tres oportunidades es un menos cuarenta por ciento que probablemente no significa nada. Escribe "5 a 3" y luego, si acaso, el porcentaje.

Ordena los hallazgos por dinero afectado, no por tamaño del porcentaje. Una caída del diez por ciento en la fuente que trae la mitad del pipeline va antes que un noventa por ciento en un canal residual.

### Paso 5. Separa lo creado de lo cerrado

Agrupa por mes de creación del lead, no solo por mes de cierre. Las operaciones ganadas en noviembre vienen de leads de hace meses, así que mezclarlas con el gasto de noviembre da un coste por cliente inventado.

Da las dos vistas y di cuál es cuál: lo generado este mes (leads, oportunidades, pipeline creado) y lo cerrado este mes, con el mes de origen de esos cierres cuando el dato exista. Si una cohorte reciente aún no ha madurado, no la compares con cohortes antiguas sin avisar: todavía le faltan semanas de ciclo.

### Paso 6. Busca la causa en orden

Para cada hallazgo que supere el filtro del paso 4, recorre estas hipótesis en este orden, que va de lo más barato a lo más caro de comprobar:

1. **Medición**: etiqueta rota, UTM nuevas, cambio en el banner de consentimiento, formulario que dejó de registrar, cambio de dominio o de CRM. Comprobación: ¿la caída empieza un día concreto y no de forma progresiva?
2. **Mezcla**: ha cambiado el reparto de presupuesto, de campañas o de canales. El total puede caer sin que nada empeore, solo porque pesa más lo barato o lo caro. Comprobación: recalcula el agregado con el reparto del mes anterior.
3. **Calendario y mercado**: días laborables, festivos, estacionalidad del sector, un competidor pujando más, un evento del año pasado que este año no hubo.
4. **Rendimiento real**: la campaña, la landing o el mensaje funcionan peor, o ventas ha dejado de trabajar los leads al mismo ritmo.

Cada causa se entrega con su etiqueta: confirmada con el dato que la prueba, probable con lo que haría falta para confirmarla, descartada con la cifra que la descarta, o no comprobable con los datos disponibles. Nunca des una causa por buena solo porque encaje con el relato.

### Paso 7. Decide las acciones

Entre tres y cinco, no más. Cada una con: qué se hace, quién, para cuándo, qué métrica la juzga y cuándo se podrá juzgar de verdad teniendo en cuenta el ciclo.

Incluye siempre al menos una cosa que se deja de hacer o se recorta, y marca por separado las acciones que son comprobaciones de medición: esas van primero, porque si la medición está rota el resto de decisiones se toman sobre datos falsos.

### Paso 8. Escribe el resumen ejecutivo al final

Se redacta el último, cuando ya sabes qué pasó. Cinco o seis líneas: cómo ha ido el mes contra objetivo, los dos hallazgos que importan con su cifra, la causa probable de cada uno y la decisión que pide confirmación. Quien solo lea eso tiene que poder decidir.

## Qué entregas

1. **Resumen ejecutivo**: máximo seis líneas, con la cifra principal y la decisión que hay que tomar.
2. **Semáforo del mes**: tabla de tres columnas con métrica, resultado contra objetivo y estado (por encima, en línea, por debajo).
3. **Tabla del embudo** con las columnas del paso 3, incluidas tasas de paso y costes.
4. **Rendimiento por canal**: una fila por canal con gasto, sesiones, leads, oportunidades, pipeline creado, coste por lead y coste por oportunidad, y su variación contra el mes anterior.
5. **Hallazgos**: entre tres y seis, ordenados por dinero afectado. Cada uno con la cifra, si supera el vaivén histórico y la causa con su etiqueta de confirmada, probable, descartada o no comprobable.
6. **Cohortes**: lo generado este mes frente a lo cerrado este mes, con el mes de origen de los cierres.
7. **Acciones del mes que viene**: tabla con acción, responsable, fecha, métrica que la juzga y fecha realista de evaluación.
8. **Calidad de los datos**: qué cuadró, qué no, con qué desvío y qué conclusiones quedan tocadas por ello.
9. **Supuestos y pendientes**: cada cifra estimada, cada causa sin confirmar y qué dato la cerraría.

## Reglas

- No inventes cifras, ni rellenes huecos con medias del sector, ni completes un mes incompleto. Si falta un dato, aparece como "no disponible" y se dice qué informe lo tendría.
- Marca con "[supuesto]" toda cifra derivada o estimada, y con "[causa probable]" toda explicación que no esté demostrada con un dato del propio informe.
- No reportes porcentajes sobre bases de menos de treinta casos sin poner al lado los números absolutos.
- No sumes las conversiones que declara cada plataforma de anuncios como si fueran leads distintos, y no las uses para el informe oficial cuando exista el dato del CRM.
- No atribuyas una variación a una causa sin haber descartado antes la medición y la mezcla. El orden del paso 6 no es opcional.
- No mezcles el gasto del mes con los ingresos del mes si el ciclo de venta es más largo que el mes, y explica esa decisión en el informe.
- No prometas resultados ni escribas pronósticos que no salgan de una tasa histórica del propio cliente. Si das una proyección, enseña la tasa y el número de casos sobre el que se calcula.
- No inventes nombres de informes, menús ni métricas de ninguna herramienta. Si algo depende de cómo exporte la plataforma, describe el dato que hace falta y pide que lo comprueben.
- No escondas lo que va mal en una nota al pie, y no adornes un mes malo con métricas que no decide nadie.
