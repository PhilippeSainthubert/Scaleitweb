---
name: calculadora-tamano-lista-objetivos
description: Calcula qué tiene que pasar en el email marketing de una empresa B2B para llegar a un objetivo de pipeline con la lista que tiene. Parte de los contactos enviables, las tasas históricas de clic, lead y oportunidad y el ticket medio, invierte el embudo, comprueba si la lista y la frecuencia aguantan y devuelve un modelo de previsión mes a mes con escenarios y las palancas que cierran el hueco. Úsala cuando pidan calcular objetivos de email marketing, cuántos envíos hacen falta para un objetivo de pipeline, si la base de datos da para la meta, qué tasa de clic necesitamos o una previsión mensual del canal email.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/calculadora-tamano-lista-objetivos
---

# Objetivos de email según tamaño de lista

Esta skill entrega un modelo de previsión mes a mes del canal email, con el embudo invertido desde el objetivo de pipeline, un veredicto de viabilidad y las palancas ordenadas. No escribe emails, no segmenta la base y no audita la entregabilidad.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje antes de calcular:

Obligatorio:

1. Objetivo: pipeline en euros o número de oportunidades atribuidas a email, y periodo (meses concretos).
2. Contactos de la lista: total, enviables hoy (sin bajas, rebotes duros ni suprimidos) y cuántos han tenido actividad en los últimos 6 o 12 meses.
3. Números absolutos de los últimos 3 a 6 meses, por mes: envíos, entregados, clics únicos, bajas, quejas, rebotes duros, leads generados por email y oportunidades que salieron de esos leads.
4. Ticket medio de las oportunidades que vienen de email, o el general si no se separa.
5. Frecuencia actual: emails por contacto al mes, por tipo (newsletter, campañas, flujos).

Opcional y muy útil: altas nuevas a la lista por mes, segmentos con tasas distintas, frecuencia máxima que la empresa acepta, cómo se atribuye una oportunidad a email en su CRM y el tiempo medio de lead a oportunidad.

Si faltan las cifras absolutas y solo hay porcentajes, pídelas: un 3 % de clic sobre 200 entregados y sobre 20.000 no pesan igual. Si no hay datos de lead u oportunidad por email, dilo en la primera línea y calcula solo hasta clics, o con supuestos que fije el usuario, marcados como "supuesto del usuario". No los rellenes con medias del sector.

## Proceso

### Paso 1. Fija el objetivo y la regla de atribución

Convierte el objetivo en oportunidades por mes: pipeline dividido entre ticket medio, redondeando hacia arriba. Pregunta o deduce qué cuenta como "oportunidad de email": que email sea la fuente original, que haya un clic en los X días previos o cualquier interacción. La regla cambia el resultado mucho; usa la que ya aplica su CRM y escríbela en el informe. Si mezclan reglas entre meses, avisa de que las tasas no son comparables.

Si el periodo incluye meses con menos actividad comercial (agosto, Navidad, cierres de trimestre del cliente), pregunta si se reparte igual o con pesos.

### Paso 2. Valida las tasas desde los números absolutos

Calcula cada tasa sobre su base correcta:

- Clic único por contacto entregado, no por email enviado. Si un contacto recibe cuatro emails al mes, dividir entre envíos rebaja la tasa sin que haya cambiado nada.
- Lead por clic único.
- Oportunidad por lead, con el desfase de tiempo: los leads de marzo dan oportunidades en abril o mayo. Si el ciclo es largo, los meses recientes parecen peores de lo que son; no los uses para la tasa sin decirlo.
- Bajas, quejas y rebotes duros por contacto entregado al mes.

No uses aperturas como paso del embudo. Algunos clientes de correo cargan las imágenes de forma automática y la apertura deja de reflejar a una persona; trabaja con clics.

Señales de datos rotos: más leads que clics, oportunidades sin lead previo, un mes con tasas el doble que el resto sin campaña especial que lo explique. Márcalas y pregunta antes de seguir. Si una etapa tiene menos de 30 eventos en todo el histórico, avisa de que la tasa es frágil y calcula un rango, no un punto.

Si los segmentos tienen tasas muy distintas (por ejemplo, clientes frente a leads fríos), calcula el embudo por segmento. Una media mezclada da un plan que no se cumple en ninguno de los dos.

### Paso 3. Proyecta la lista mes a mes

La lista no es fija. Para cada mes:

- Enviables al inicio = enviables del mes anterior + altas - bajas - rebotes duros - quejas suprimidas.
- Si la empresa suprime inactivos por política, réstalos en el mes que toque.

Usa las altas y bajas medias de su histórico. Si las altas dependen de una acción futura (un webinar, un lead magnet nuevo), no las sumes al escenario base: van al alto, marcadas como "depende de [acción]".

Error típico: tratar como enviables los contactos sin actividad en un año. Separa activos e inactivos y aplica a cada grupo sus tasas; los inactivos casi nunca convierten igual, y si el histórico no permite separarlos, dilo.

### Paso 4. Invierte el embudo y compara con la lista

Desde las oportunidades por mes hacia atrás, redondeando hacia arriba:

- Leads necesarios = oportunidades / (oportunidad por lead).
- Clics únicos necesarios = leads / (lead por clic).
- Contactos que tienen que hacer clic, y con la tasa de clic por contacto y mes, contactos entregados necesarios.

Compara esa cifra con los enviables del Paso 3. Tres casos:

- Cabe con la frecuencia actual: el objetivo es alcanzable con lo que hay. Dilo.
- Cabe solo subiendo frecuencia: calcula cuántos emails por contacto y mes harían falta. Subir frecuencia no multiplica los clics en la misma proporción y suele subir las bajas; si el histórico tiene meses con frecuencias distintas, usa ese dato para estimarlo. Si no, aplica el aumento de clics como rango y señala el riesgo.
- No cabe ni con la frecuencia máxima aceptada: la lista es el límite. Calcula cuántos contactos enviables faltan y cuántos meses de altas al ritmo actual serían.

### Paso 5. Calcula la tasa que haría falta

Con la lista y la frecuencia fijas, despeja la tasa necesaria en cada etapa por separado, manteniendo las otras. Compárala con el mejor mes real del histórico. Si la tasa necesaria supera la mejor que han conseguido nunca, esa palanca sola no basta y lo dices así.

### Paso 6. Monta los escenarios

- Bajo: tasas del cuartil peor de los meses del histórico o la media menos su variación, sin altas extraordinarias.
- Base: tasas medias del histórico, altas medias.
- Alto: mejores tasas conseguidas y las altas que dependen de acciones previstas.

Ningún escenario usa una tasa que no se haya dado al menos un mes. Lo que no se ha visto nunca va aparte como "objetivo de mejora", no como previsión.

### Paso 7. Ordena las palancas

Para cerrar el hueco del escenario base, ordena las palancas por cuánto mueven y cuánto se ha demostrado: crecer la lista, subir frecuencia, mejorar clic, mejorar lead por clic, mejorar paso a oportunidad. Para cada una, cuánto tendría que cambiar sola para cerrar el hueco y si ya lo han conseguido alguna vez. Normalmente la combinación de dos cambios moderados es más creíble que uno enorme.

## Qué entregas

1. **Veredicto**, en tres líneas: alcanzable, alcanzable con condiciones o no alcanzable con esta lista; hueco en oportunidades y euros en el escenario base; el límite que manda (lista, frecuencia o tasa).
2. **Tabla de tasas**: etapa | numerador | denominador | tasa | rango si la muestra es pequeña | origen (histórico, supuesto del usuario).
3. **Proyección de lista**: mes | enviables inicio | altas | bajas | rebotes y quejas | enviables fin.
4. **Modelo mes a mes**, una tabla por escenario: mes | enviables | envíos | contactos entregados | clics únicos | leads | oportunidades | pipeline en euros | acumulado frente a objetivo.
5. **Tasas necesarias**: etapa | tasa actual | tasa necesaria para cerrar el hueco sola | mejor mes real.
6. **Palancas**, máximo cinco, ordenadas, con el cambio necesario y si hay precedente.
7. **Fórmulas** de cada columna, escritas para pegar en una hoja de cálculo.
8. **Supuestos y pendientes**: lista de todo lo marcado como supuesto o por confirmar.

Extensión: las tablas más texto breve. Sin introducciones.

## Reglas

- No inventes tasas, medias del sector ni límites de envío de ninguna plataforma. Sin dato, no hay número: hay supuesto del usuario o hueco declarado.
- No uses aperturas para calcular el embudo.
- No presentes la previsión como compromiso. Es un modelo con los supuestos a la vista.
- No subas la frecuencia ni las tasas para que el plan cuadre. Si no cuadra, el entregable es decirlo y explicar qué tendría que cambiar.
- Marca cada cifra que no salga de los datos como "supuesto del usuario" o "estimación", con su razonamiento en una línea.
- Si la regla de atribución es dudosa, no la corrijas tú: avisa y calcula con la que existe.
- Antes de entregar, comprueba que los totales del modelo cuadran con las fórmulas y que ningún mes tiene más clics que contactos entregados.
