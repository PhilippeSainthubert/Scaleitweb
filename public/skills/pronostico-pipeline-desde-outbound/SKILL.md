---
name: pronostico-pipeline-desde-outbound
description: Calcula, campaña a campaña, el pipeline y los ingresos que ha generado de verdad el outbound B2B, cruzando el histórico de campañas con el CRM, y estima lo que todavía tienen que dar las campañas ya lanzadas, repartido por mes con los retrasos reales entre escalones. Señala en qué escalón se rompe cada campaña frente a las que mejor han funcionado y qué campañas conviene repetir, ajustar o parar. No proyecta campañas futuras. Úsala cuando pidan cómo calcular el pipeline que genera el outbound, qué campañas en frío han traído oportunidades y no solo reuniones, cuánto pipeline queda por llegar de lo ya enviado, el retorno de cada campaña de prospección o dónde falla el embudo de una campaña.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/pronostico-pipeline-desde-outbound
---

# Pipeline generado y pendiente por campaña de outbound

Esta skill entrega, para cada campaña de outbound ya lanzada, el pipeline y los ingresos que ha generado, lo que sigue abierto, lo que falta por madurar con su calendario mensual y el escalón donde se rompe. No proyecta campañas que aún no se han lanzado, no dimensiona buzones ni dominios y no escribe secuencias.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de calcular:

1. **Listado de campañas** de al menos seis meses: nombre, segmento o lista, fecha de inicio, contactos cargados, respuestas positivas, reuniones agendadas y reuniones celebradas. Números absolutos, no porcentajes.
2. **Export del CRM** de reuniones y oportunidades con origen outbound: fecha de reunión, fecha de creación de la oportunidad, etapa actual, importe, fecha de cierre, resultado (ganada o perdida) y el campo que identifica la campaña.
3. **Cómo se marcan el origen y la campaña** en el CRM, y quién los rellena.

Opcional: coste de cada campaña (datos, herramientas, horas) para calcular el coste por oportunidad; el pipeline mensual que se le pide al outbound, para comparar; y la tasa de cierre histórica por etapa, si ya la tienes medida.

Si el CRM no guarda la campaña, intenta cruzar por email o dominio del contacto con las listas de cada campaña. Si tampoco se puede, agrupa por mes de inicio y di en la primera línea que el análisis por campaña no es posible. Si el histórico es menor de tres meses, no estimes lo pendiente de cierre: entrega lo ocurrido y lo que falta registrar.

## Proceso

### Paso 1. Atribuir cada oportunidad a una campaña

Fija una regla explícita antes de contar, por ejemplo: una oportunidad pertenece a la campaña de cuya secuencia salió la respuesta que llevó a la primera reunión. Si una cuenta pasó por varias campañas, manda la del primer toque respondido. Aplica la misma regla a todo el histórico.

Errores típicos: oportunidades que nacieron de una respuesta a un email frío pero quedaron con origen "directo" o vacío, y leads entrantes de cuentas que estaban en secuencia contados como outbound sin regla. Si más de un 15% de las oportunidades de outbound quedan sin campaña clara [criterio de la skill], calcula con y sin ellas y avisa de que las conclusiones dependen de esa decisión.

### Paso 2. Reconstruir lo que ya ha dado cada campaña

Para cada campaña, de principio a fin: contactos, positivas, reuniones celebradas, oportunidades, oportunidades ganadas, pipeline creado (suma de importes de sus oportunidades), ingresos ganados y pipeline abierto hoy.

Pásalo también a cifras por cada 100 contactos cargados. Sin esa normalización, una campaña grande siempre parece la mejor.

Comprueba la coherencia: más reuniones celebradas que agendadas, oportunidades sin reunión previa o importes a cero son registros mal hechos. Pide la corrección o exclúyelos y dilo.

### Paso 3. Medir los retrasos y la madurez de cada campaña

Con las fechas reales, mide tres retrasos: de inicio de campaña a reunión, de reunión a oportunidad y de oportunidad a cierre. Usa la mediana y el percentil 80, no la media: unas pocas oportunidades eternas la estiran.

Clasifica cada campaña:

- **Madura**: ya pasó el percentil 80 del recorrido completo. Su resultado es casi definitivo.
- **En curso**: tiene reuniones u oportunidades dentro de plazo.
- **Reciente**: todavía no ha llegado ni a la mediana de inicio a reunión.

Solo las campañas maduras sirven para medir la tasa de cierre [criterio de la skill]. Si metes campañas en curso, sus oportunidades abiertas cuentan como no ganadas y la tasa sale baja.

### Paso 4. Estimar lo que falta por madurar

Para cada campaña en curso o reciente, estima tres bloques por separado:

1. **Reuniones pendientes**: positivas que aún no tienen reunión, por la tasa histórica de positiva a celebrada de las campañas maduras.
2. **Oportunidades pendientes**: reuniones celebradas sin oportunidad que siguen dentro del percentil 80 de reunión a oportunidad, por su tasa histórica.
3. **Cierres pendientes**: oportunidades abiertas, por la tasa de cierre histórica desde su etapa si la hay, o la global de campañas maduras si no, y el ticket medio de las ganadas. No uses la probabilidad que puso el comercial a mano salvo que el usuario lo pida: suele ser optimista.

Reparte cada bloque por mes con la distribución de retrasos del paso 3. El escenario base usa la mediana de las campañas maduras; el bajo, la peor campaña madura; el alto, la mejor. Si un escalón tiene menos de 20 casos en el numerador [criterio de la skill], da el rango y marca la tasa como inestable. Nada de esta estimación viene de contactos que aún no se han cargado.

### Paso 5. Señalar el escalón que falla en cada campaña

Compara cada escalón de cada campaña con la mediana de las campañas maduras. El escalón que falla es el que queda más por debajo de esa mediana, siempre que esté por debajo del 70% de ella y tenga al menos 20 casos en el denominador [criterio de la skill]. Con menos muestra, la campaña se marca como "sin datos para juzgar".

Lectura de cada fallo:

- **Contacto a positiva**: lista, segmento o mensaje.
- **Positiva a reunión celebrada**: agendado, seguimiento o ausencias.
- **Reunión a oportunidad**: encaje con el ICP o calificación en la reunión.
- **Oportunidad a cierre**: oferta o proceso de venta; el outbound puede no ser la causa.

Error típico: dar por buena una campaña por sus reuniones cuando sus reuniones no pasan a oportunidad. Lo que se compara es el pipeline creado por cada 100 contactos, no la agenda.

Decide para cada campaña madura: **repetir** (pipeline por 100 contactos por encima de la mediana), **ajustar** (un solo escalón roto con causa clara) o **parar** (dos o más escalones por debajo o pipeline casi nulo). Las campañas en curso no se paran por lo que aún no ha madurado.

### Paso 6. Comparar con lo que se le pide al outbound

Si el usuario dio un objetivo de pipeline mensual, suma por mes lo ya creado y lo pendiente en escenario base y bajo, y da el hueco en euros. Explica de qué campañas viene cada mes.

## Qué entregas

1. **Veredicto** en cuatro líneas: pipeline total generado por el outbound en el periodo, cuánto queda pendiente de lo ya lanzado, campaña que mejor y peor rinde por cada 100 contactos, y qué datos faltaron.
2. **Tabla por campaña**: campaña, segmento, inicio, estado (madura, en curso, reciente), contactos, positivas, reuniones celebradas, oportunidades, pipeline creado, ingresos ganados, pipeline abierto, pendiente estimado base (bajo y alto), pipeline por 100 contactos y coste por oportunidad si hay coste.
3. **Retrasos**: escalón, mediana en días, percentil 80, casos usados.
4. **Calendario de maduración**: mes, reuniones esperadas, oportunidades esperadas, ingresos esperados base, bajo y alto, y campañas de las que vienen.
5. **Diagnóstico por campaña**: escalón que falla, valor de la campaña, mediana de las maduras, muestra, causa probable y decisión (repetir, ajustar, parar o sin datos para juzgar).
6. **Supuestos y pendiente de verificar**, uno por línea.

Muestra cada fórmula con sus números para que el usuario la pase a su hoja de cálculo. Longitud orientativa: una página de texto más las tablas.

## Reglas

- No inventes tasas de respuesta, de reunión, de cierre ni tickets. Sin dato del usuario, es un supuesto suyo marcado o queda pendiente.
- No mezcles oportunidades de otros orígenes para que una campaña cuadre.
- No calcules la tasa de cierre con campañas que aún no han madurado.
- No proyectes campañas que no se han lanzado: lo pendiente sale solo de lo ya enviado.
- No presentes el escenario alto como el esperado ni redondees hacia arriba.
- No declares ganadora ni perdedora a una campaña con muestra insuficiente.
- Marca con "[supuesto]" lo que no viene de datos del usuario y con "[criterio de la skill]" los umbrales propios de esta skill.
