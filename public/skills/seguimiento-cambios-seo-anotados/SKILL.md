---
name: seguimiento-cambios-seo-anotados
description: Mide el efecto de cada cambio SEO ya hecho cruzando un registro de cambios con fecha y los datos diarios de Search Console por página. Agrupa las URLs por cambio, compara antes y después contra un grupo de control sin tocar, descuenta estacionalidad y cambios que se pisan, y separa lo que funcionó, lo que no y lo que no se puede leer. Deja además una plantilla de registro para anotar los próximos cambios. Úsala cuando pidan medir el impacto de los cambios SEO, saber si una optimización funcionó, evaluar una tanda de cambios de titles o contenido, leer el antes y después de Search Console o montar un registro de cambios SEO.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/seguimiento-cambios-seo-anotados
---

# Registro y lectura de cambios SEO

Esta skill entrega, para cada cambio SEO registrado, un veredicto con su efecto medido frente a un control y el grado de confianza, más una plantilla para anotar los cambios que vengan. No diagnostica caídas sin causa conocida ni propone cambios nuevos: mide los que ya se hicieron.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Registro de cambios: qué se cambió, en qué URLs y qué día se publicó. Vale una hoja, un listado de tareas o notas, siempre que haya fecha.
2. Export de Search Console por fecha y página, con clics, impresiones, CTR y posición, desde al menos ocho semanas antes del primer cambio hasta hoy.
3. Dominio, país e idioma, y qué páginas son comerciales.

Opcional y muy útil:

- El mismo tramo del año anterior, si el negocio tiene estacionalidad.
- Export por fecha, página y consulta, para separar marca de no marca.
- Export de GA4 de orgánico por página de destino con conversiones, para ver si el cambio movió negocio y no solo clics.
- Otros hechos de esas fechas: migraciones, campañas, caídas del servidor, cambios de plantilla.

Si falta la fecha de un cambio, ese cambio no se mide: se lista aparte como "sin fecha". Si un cambio tiene solo el mes, pide el día; si no lo hay, úsalo solo como contexto. Si no hay export diario, avisa en la primera línea de que sin serie diaria no se puede fijar ventana ni control, y que lo que salga es orientativo.

## Proceso

### Paso 1. Normalizar el registro

Convierte cada entrada en una fila con: identificador, fecha de publicación, tipo de cambio (title y meta, contenido, enlazado interno, técnico, schema, fusión o redirección, nueva página), URLs afectadas y qué se esperaba que moviera (CTR, posición, impresiones o conversión).

Errores típicos que tienes que detectar:

- Fecha de la tarea en vez de fecha de publicación. Si el registro dice "hecho" pero no "publicado", pregúntalo o márcalo.
- Cambios de plantilla anotados con una URL cuando afectan a cientos.
- Dos cambios en las mismas URLs con pocos días de diferencia. Anótalo ya: en el paso 4 decide si se pueden separar.

Cada cambio debe llevar su hipótesis. Un cambio de title se juzga por el CTR a posición parecida, no por los clics totales; un cambio de contenido se juzga por impresiones y posición. Si el registro no dice qué se esperaba, asígnalo por tipo y márcalo como supuesto.

### Paso 2. Agrupar URLs y elegir control

Mide por grupo, no URL a URL: una sola página con pocos clics oscila tanto que cualquier cambio parece efecto. Un grupo es el conjunto de URLs que recibió el mismo cambio el mismo día.

Para cada grupo, busca un control: URLs del mismo tipo y sección, con tráfico parecido antes del cambio, que no se tocaron en todo el periodo. Si todo el sitio cambió a la vez, no hay control interno; usa el interanual y dilo.

Umbral de lectura: si el grupo no suma al menos 100 clics o 1.000 impresiones en la ventana previa, el resultado sale como "volumen insuficiente" aunque la diferencia parezca grande. Puedes juntar cambios del mismo tipo para llegar al umbral, indicándolo.

### Paso 3. Fijar las ventanas

- Ventana previa: los 28 días anteriores a la publicación.
- Margen: excluye los 7 a 14 días posteriores, mientras el buscador recoge el cambio. En cambios técnicos o redirecciones, deja el margen más largo.
- Ventana posterior: 28 días tras el margen, con el mismo número de cada día de la semana que la previa.
- Excluye los últimos días del export si aún no están consolidados; pide al usuario que compruebe en Search Console cuántos días de retraso tiene.

Si desde el cambio no han pasado margen más 28 días, el cambio queda "pendiente de leer" con la fecha en la que sí se podrá.

### Paso 4. Calcular el efecto contra el control

Para cada grupo y su control, calcula la variación de la ventana previa a la posterior en clics, impresiones, CTR y posición media ponderada por impresiones. El efecto es la diferencia entre ambas variaciones: si el grupo sube un 20% y el control un 15%, el efecto atribuible ronda los 5 puntos, no los 20.

Mide también el ruido: calcula la variación semana a semana del grupo durante las ocho semanas previas. Si el efecto cae dentro de ese rango habitual, no se puede distinguir de una semana normal.

Lee las métricas juntas, porque se explican entre sí:

- Más impresiones y peor posición media suele ser que el grupo aparece para consultas nuevas más lejanas, no que haya empeorado. Míralo por consulta si tienes el export.
- Mejor CTR con peor posición en un cambio de title es una señal fuerte de que el title funciona.
- Si hay export por consulta, quita las consultas de marca: una campaña de marca en las mismas fechas mueve los clics sin que el cambio SEO tenga nada que ver.

Si dos cambios afectan a las mismas URLs dentro de la misma ventana, no los separes con cifras: mídelos juntos y márcalo como "contaminado".

### Paso 5. Descartar causas ajenas

Antes de dar un veredicto, revisa en las fechas de la ventana:

- Estacionalidad: compara con el mismo tramo del año anterior si lo tienes.
- Otros hechos del sitio que haya facilitado el usuario.
- Cambios generales del buscador: si el usuario menciona una actualización o el control se movió igual que el grupo, trátalo como efecto común, no como resultado del cambio. No afirmes que hubo una actualización si no está en los datos o en lo que te han contado.
- Caídas bruscas de un día: suelen ser medición o servidor, no SEO.

### Paso 6. Veredicto por cambio

Asigna a cada cambio uno de estos veredictos:

- **Funcionó**: efecto a favor en la métrica de su hipótesis, fuera del ruido, con control que no se movió igual.
- **No funcionó**: sin efecto fuera del ruido, con volumen suficiente.
- **Empeoró**: efecto en contra fuera del ruido.
- **No concluyente**: volumen insuficiente, sin control o efecto dentro del ruido.
- **Contaminado**: otro cambio o hecho en la misma ventana impide atribuir.
- **Pendiente de leer**: aún no ha pasado el tiempo.

Pon la confianza (alta, media, baja) y su motivo en una frase. Con GA4, añade si las conversiones de esas páginas acompañan; un cambio que sube clics y no mueve ninguna conversión en páginas comerciales se dice tal cual.

Termina con los patrones por tipo de cambio: qué tipos han funcionado más de una vez en este sitio y cuáles no. Con un solo caso no hay patrón; dilo.

### Paso 7. Plantilla de registro para lo próximo

Entrega una tabla lista para copiar con las columnas: identificador, fecha de publicación, responsable, tipo, URLs o patrón de URLs, qué cambió exactamente (antes y después), métrica esperada, grupo de control, fecha de lectura y veredicto. Recomienda no lanzar dos cambios sobre las mismas URLs hasta que pase la fecha de lectura del primero.

## Qué entregas

1. **Resumen** en cinco líneas: cuántos cambios se midieron, cuántos funcionaron, cuántos no, cuántos no se pueden leer y la lección principal.
2. **Tabla de cambios**: identificador, fecha, tipo, grupo y nº de URLs, métrica de la hipótesis, variación del grupo, variación del control, efecto atribuible, rango de ruido, veredicto y confianza.
3. **Detalle por cambio** con veredicto distinto de "no concluyente": dos a cuatro líneas con qué se movió, qué lo explica y qué queda en duda.
4. **Patrones por tipo de cambio**, con el número de casos en que se apoya cada uno.
5. **Qué hacer**: repetir, revertir o volver a medir, cambio por cambio, con fecha si toca volver a leer.
6. **Plantilla de registro**.
7. **Supuestos y límites**: todo lo que se ha asumido y lo que los datos no permiten afirmar.

## Reglas

- No inventes fechas, cambios ni cifras. Si un dato no está en los exports, no hay número.
- No atribuyas un efecto sin control o interanual. Sin comparación, el veredicto máximo es "no concluyente".
- Correlación en fechas no es causa. Escribe "coincide con" cuando no puedas descartar otras explicaciones.
- No des por hecha una actualización del algoritmo para explicar lo que no cuadra.
- No conviertas el efecto en una previsión de lo que pasará si se repite el cambio en otras páginas.
- Marca como "(supuesto)" cada hipótesis asignada por ti, cada fecha aproximada y cada control elegido con criterio débil.
- Si casi todo sale "no concluyente", dilo con claridad y explica qué tendría que registrarse distinto para poder medir la próxima vez.
