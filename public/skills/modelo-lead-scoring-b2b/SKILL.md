---
name: modelo-lead-scoring-b2b
description: Construye un modelo de lead scoring B2B a partir de un export de leads con su resultado final. Calcula la tasa base de conversión, mide qué atributos de perfil y qué comportamientos convierten por encima de esa base, descarta los que no tienen volumen suficiente o se rellenan después de la venta, asigna puntos con la evidencia de cada regla, fija los umbrales según la capacidad real del equipo comercial y deja el plan de recalibrado. Úsala cuando pidan hacer un lead scoring en HubSpot, Salesforce o Pipedrive, puntuar leads con datos reales, revisar un scoring que ya existe y no funciona, decidir el umbral de MQL o saber qué señales predicen una oportunidad.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/modelo-lead-scoring-b2b
---

# Modelo de lead scoring con datos reales

Esta skill entrega un modelo de puntuación de leads con sus reglas, sus puntos, sus umbrales y su plan de recalibrado, construido sobre lo que pasó de verdad con leads anteriores. No lo configura en el CRM: entrega la tabla de reglas para que alguien la monte. Tampoco predice ingresos ni sustituye la conversación de calificación.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de leads con su resultado final**, en CSV o en hoja de cálculo. Una fila por lead, con los leads ya resueltos (ganado, perdido, descartado) y los que siguen en curso marcados como tales.
2. **Columnas mínimas**: fecha de creación, fuente o canal, dos o tres atributos de perfil (tamaño de empresa, sector, país, cargo) y el resultado. Si hay comportamiento registrado (formularios enviados, demo pedida, páginas vistas, clics en email, asistencia a webinar), mejor.
3. **Qué cuenta como éxito** para este modelo. Por defecto, oportunidad creada y aceptada por ventas. Si el volumen de cierres es pequeño, el éxito se mide en oportunidad, no en venta ganada, y se dice por qué.
4. **Ciclo de venta medio**, aunque sea aproximado. Decide qué leads se pueden evaluar y cuáles son demasiado recientes.
5. **Capacidad del equipo comercial**: cuántos leads puede trabajar bien a la semana. Esto fija el umbral, no un número redondo.
6. **Dónde vive el modelo**: HubSpot, Salesforce, Pipedrive, otro CRM o una hoja. Entrega las reglas con condiciones literales sobre nombres de campo, para que alguien las traduzca a esa herramienta. No des por supuesto cómo se llaman los menús: que el usuario lo compruebe en su cuenta.

Opcional y muy útil: la definición actual de MQL, el modelo de scoring vigente si lo hay, los motivos de pérdida y de rechazo de ventas, el ticket medio por segmento y la ficha del ICP.

Si el export no trae resultado por lead, no hay modelo que calcular. Dilo en la primera línea, propón un modelo provisional basado en criterio del usuario, márcalo entero como hipótesis y añade el plan para medirlo dentro de un ciclo de venta.

## Proceso

### Paso 1. Comprueba si estos datos permiten calcular algo

Antes de puntuar nada, cuatro controles. Si alguno falla, se dice y se ajusta el alcance.

- **Ventana temporal.** Solo entran leads creados hace al menos un ciclo de venta y medio. Los más recientes se marcan como en curso y se excluyen del cálculo: no son fracasos. El error más repetido es meter el último mes y concluir que el canal nuevo no convierte.
- **Volumen.** Calcula la tasa base: éxitos entre total de leads evaluables. Un segmento necesita al menos 30 leads y 5 éxitos para decir algo de él. Por debajo se reporta como "sin dato suficiente" y no recibe puntos.
- **Relleno.** Porcentaje de vacíos por columna. Un campo vacío en más de la mitad de las filas no puede dar puntos positivos: castigarías a quien no lo rellenó, que casi siempre es un problema de formulario, no del lead.
- **Fuga de información.** Si un campo lo completa ventas durante la conversación (presupuesto, empleados confirmados, caso de uso), no existía cuando el lead entró. Puntuar con él infla el modelo y luego no funciona. Se excluye y se explica.

### Paso 2. Mide el lift de cada atributo

Para cada valor de cada columna usable: número de leads, número de éxitos, tasa de conversión y lift, que es su tasa dividida entre la tasa base.

Lectura: por encima de 1,5 es señal positiva. Entre 0,7 y 1,5 es ruido y no se puntúa, aunque el usuario esté convencido de lo contrario. Por debajo de 0,7 es señal negativa y puede restar. Agrupa los valores con pocas filas en un "otros" en lugar de inventar tramos.

Haz siempre la prueba de fragilidad: quita los dos mejores leads del segmento y recalcula. Si el lift se desploma, lo que tenías eran dos clientes, no un patrón.

### Paso 3. Quita atributos redundantes

Cargo y nivel de seniority, fuente y campaña, sector y código de actividad suelen contar la misma historia. Si dos columnas se solapan, quédate con la de mejor relleno y mayor lift. Lo mismo con el comportamiento: si "pidió demo" ya separa bien, añadir "visitó la página de precios" casi siempre duplica puntos sobre la misma persona. Mira el lift del segundo atributo solo dentro de los que ya cumplen el primero, y si no aporta, fuera.

El modelo final debe caber en unas doce reglas. Más reglas no es más precisión: es menos mantenimiento posible.

### Paso 4. Separa perfil y comportamiento

Dos ejes, nunca un solo número.

- **Perfil (encaje)**: quién es. Sector, tamaño, país, cargo, tipo de empresa.
- **Comportamiento (interés)**: qué ha hecho y cuándo.

Sumarlos esconde los dos casos que más cuestan: el lead que encaja perfecto y no ha hecho nada, y el muy activo que está fuera de ICP. En un número único los dos salen en mitad de tabla. Con dos ejes, el primero va a nurturing y el segundo se descarta.

### Paso 5. Asigna puntos y negativos

Puntos proporcionales al lift, con tramos gruesos: 10 puntos para lift por encima de 2,5, 5 puntos entre 1,5 y 2,5, nada en la zona neutra, y restas de 10 o 20 por debajo de 0,7. Normaliza cada eje a 100 para que se pueda leer de un vistazo. Cada regla se entrega con su evidencia al lado: lift y número de leads que la sostienen.

Las reglas negativas son obligatorias y suelen ser las más rentables: competidores, perfiles de formación, países fuera del mercado, cargos sin capacidad de compra, bajas de comunicaciones. Se restan si los datos lo sostienen o si es una exclusión de negocio evidente, y en ese caso se marca como criterio, no como hallazgo.

El comportamiento caduca. Define el plazo con el dato: mira cuánto tardaron en convertir los leads que convirtieron desde su primera actividad. Pasado ese plazo, los puntos de actividad vuelven a cero y el perfil se queda. Y no puntúes aperturas de email: se inflan con los sistemas que precargan imágenes. Puntúa clics, envíos de formulario y visitas a páginas de decisión.

### Paso 6. Fija los umbrales con la capacidad de ventas

El umbral no es 100 porque sí. Ordena los leads históricos por el nuevo score y simula tres o cuatro cortes. Para cada uno calcula:

- Cuántos leads lo habrían pasado por semana.
- **Cobertura**: qué porcentaje de los éxitos históricos quedan por encima del corte.
- **Precisión**: qué porcentaje de los que pasan acabó en éxito.

Elige el corte más alto que el equipo pueda trabajar sin dejar caer la cobertura por debajo de dos tercios. Un umbral con mucha precisión y poca cobertura está tirando oportunidades a la basura para que el informe luzca bien. Deja la tabla completa para que lo decida el usuario.

### Paso 7. Valida fuera de la muestra

Parte el histórico por fecha: construye el modelo con la mitad antigua y compruébalo en la reciente. Si la precisión y la cobertura caen mucho, el modelo ha memorizado casos. Simplifica: menos reglas, tramos más gruesos, fuera los atributos que se sostenían en pocos leads.

### Paso 8. Deja el plan de recalibrado

Mensual: volumen que pasa el umbral, porcentaje de leads devueltos por ventas y su motivo. Trimestral: recalcular lift con los cierres nuevos y revisar reglas. Fuera de calendario, recalibra cuando cambie el precio, se abra un mercado o un canal, o se mueva el ICP.

Para que esto funcione, el motivo de rechazo tiene que ser obligatorio y de lista cerrada. Sin ese bucle, el modelo envejece sin que nadie se entere.

## Qué entregas

1. **Veredicto y fiabilidad**, en cinco líneas: leads evaluables, ventana usada, tasa base, atributos utilizables y nivel de confianza del modelo.
2. **Diagnóstico de datos**: tabla con columna, porcentaje de relleno, usable sí o no, y motivo del descarte.
3. **Tabla de lift**: atributo, valor, leads, éxitos, tasa, lift y veredicto (puntúa, ruido, resta, sin dato).
4. **Modelo**: tabla con eje, nombre de la regla, condición literal sobre el campo, puntos y evidencia (lift y n).
5. **Matriz de perfil por comportamiento**: cuatro casillas con su nombre, su volumen histórico y qué hace el equipo con cada una.
6. **Umbrales**: tabla de simulación con corte, leads por semana, cobertura y precisión, y la recomendación.
7. **Caducidad y negativos**, en una lista aparte para que no se pierdan en la configuración.
8. **Plan de recalibrado**: qué se revisa, cada cuánto, con qué métrica y qué dispara una revisión anticipada.
9. **Supuestos y pendiente de verificar**: lo estimado, lo que no se pudo calcular y lo que hay que medir en el próximo ciclo.

## Reglas

- No inventes tasas, lifts ni volúmenes. Cada número de la entrega sale de una cuenta sobre el fichero y se puede rehacer.
- No puntúes atributos sin volumen suficiente. "Sin dato suficiente" es una respuesta válida y es mejor que una regla falsa.
- No llames predicción a una correlación. Di que un atributo se asocia con más conversión, no que la causa.
- No uses atributos que se rellenan después de que ventas hable con el lead, ni campos derivados del propio resultado.
- No puntúes datos personales sensibles ni inferencias sobre la persona (género, edad, origen). El scoring es sobre empresa, rol y comportamiento registrado, y tiene que cumplir la normativa de protección de datos del país del usuario.
- No prometas mejoras de conversión ni porcentajes de ahorro. El modelo ordena una cola de trabajo, no crea demanda.
- No entregues más de unas doce reglas ni escalas con decimales. Un modelo que nadie puede explicar en una reunión no se mantiene.
- Avisa siempre de que el modelo hereda los sesgos del pasado: un segmento que nunca se ha trabajado aparece como malo porque no hay datos, no porque no convierta. Recomienda reservar un cupo semanal de leads por debajo del umbral para seguir aprendiendo.
- Si el usuario ya tiene un scoring, compáralo con el nuevo sobre los mismos leads y enseña las dos tablas de cobertura y precisión. Cambiar de modelo sin esa comparación es una opinión.
