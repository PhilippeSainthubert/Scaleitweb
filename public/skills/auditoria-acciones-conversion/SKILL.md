---
name: auditoria-acciones-conversion
description: Audita la lista de acciones de conversión de una cuenta de Google Ads y su configuración a partir de lo que el usuario exporta o pega. Detecta acciones duplicadas que miden lo mismo por dos vías, recuentos que inflan el número, valores sin criterio o heredados, ventanas de conversión más cortas que el ciclo de venta real y acciones que mueven la puja sin ser un resultado de negocio. Devuelve una tabla de hallazgos priorizados, la decisión acción por acción, qué debe quedar como principal y qué como secundaria, y un plan de cambios por fases con su aviso de reaprendizaje. Úsala cuando pidan una auditoría de conversiones de Google Ads, revisar las acciones de conversión, por qué las conversiones de Google Ads no cuadran con el CRM, qué conversión debe optimizar una campaña o limpiar la medición de una cuenta heredada.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-acciones-conversion
---

# Auditoría de acciones de conversión

Esta skill revisa las acciones de conversión de una cuenta de Google Ads y su configuración, y devuelve qué está mal, con qué evidencia y en qué orden arreglarlo. No entra en la cuenta, no cambia ajustes, no implementa etiquetas y no diseña la medición desde cero.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **La lista de acciones de conversión con su configuración**, exportada o pegada: nombre, origen (etiqueta en la web, importada de analítica, importada del CRM, llamadas), categoría, si cuenta en la columna principal de conversiones o solo como secundaria, recuento, valor, ventanas de conversión y modelo de atribución.
2. **El volumen de cada acción**, últimos 30 y, si se puede, 90 días.
3. **Qué vende la empresa, a qué precio medio y cuál es la acción que genera un lead de verdad.**
4. **Qué campañas hay, contra qué conversión optimizan y con qué estrategia de puja.**

Opcional y muy útil: leads y oportunidades del CRM atribuidos a Google en el mismo periodo, la tasa de paso de lead a cliente, el tiempo medio del primer contacto a la oportunidad, las notas de etiquetado y quién montó cada acción.

Si solo tienen la lista de nombres sin configuración, se puede auditar duplicados y qué debería ser principal, pero no recuentos, valores ni ventanas: dilo al principio y marca esa parte como no auditada. Si no te dan nada exportado, no inventes la cuenta: explica en un mensaje corto qué columnas tienen que copiar y espera.

## Proceso

### Paso 1. Monta el inventario antes de opinar

Vuelca todo a una sola tabla: acción, origen, categoría, principal o secundaria, recuento, valor, ventanas, atribución, volumen de 30 y 90 días y fecha de la última conversión registrada.

Lo que no esté en lo que te han dado se marca como desconocido, no se deduce: la configuración de una acción importada no se adivina por su nombre. Antes de seguir, separa las acciones que cuentan en la columna principal de las que no. Son dos auditorías distintas, porque solo las primeras mueven la puja automática y el gasto.

### Paso 2. Duplicados: lo mismo medido dos veces

Busca tres patrones, porque se arreglan distinto:

- **Dos orígenes para la misma acción**: el mismo formulario medido con la etiqueta de la web y además importado desde la analítica. Señal: volúmenes del mismo orden que suben y bajan a la vez, y una suma que casi duplica los leads del CRM. Se queda una contando, la de medición más directa y con más histórico útil.
- **Una acción por página de gracias**: no es un error en sí, sirve para ver qué landing trae qué, pero si todas cuentan como principales el total se infla y la puja persigue un número que no existe.
- **Acciones heredadas**: versiones de prueba que conviven con la buena, o acciones sin ninguna conversión en 90 días cuando hay otra viva con el mismo propósito.

Al arreglar, primero dejar de contar en la columna principal, que es reversible y resuelve el problema de puja. Retirar o eliminar va después, avisado aparte, y que el usuario compruebe antes qué pasa con su histórico.

### Paso 3. Recuento: una o todas

En generación de leads B2B el recuento correcto es una por clic. Una persona que manda el formulario y luego pide una demo no son dos oportunidades, y si la página de gracias se recarga, el número se dispara solo. Deja "todas" para compras, pedidos repetidos y suscripciones, donde cada una vale dinero.

Señales de recuento mal puesto: acciones de formulario con "todas", ratio de conversiones por clic por encima de 1 en campañas de lead gen, o un volumen muy por encima de los leads únicos del CRM sin que el resto de métricas se mueva. Avisa de que el número bajará: esa bajada es la corrección, no una caída de rendimiento.

### Paso 4. Valores sin criterio

Clasifica cada acción en sin valor, valor fijo o valor variable, y revisa cuatro cosas:

1. **Todo a cero o todo a uno**: sirve para contar, pero deja fuera cualquier puja por valor. Dilo si la cuenta quiere ir hacia ahí.
2. **El ticket medio puesto como valor del formulario**, el error más común. Un lead no vale lo que vale un cliente: el valor razonable es el valor medio del cliente por la tasa de paso de lead a cliente de ese canal. Si alguna cifra es estimada, márcala como supuesto y deja la fórmula a la vista.
3. **Jerarquía rota**: una micro conversión con valor parecido al de la principal hace que la puja prefiera lo barato. Los valores tienen que ordenar, no empatar.
4. **Mezclas**: monedas distintas, valores copiados de otra cuenta, acciones con valor y sin valor compitiendo en la misma columna.

Cambiar valores reinicia el aprendizaje de las pujas automáticas y parte en dos las comparaciones con el pasado. Apunta la fecha del cambio en el plan.

### Paso 5. Ventanas y atribución

Compara la ventana de conversión por clic de cada acción con lo que tarda de verdad un clic en convertirse en lead y en oportunidad. Si la ventana es más corta que ese plazo, hay conversiones que nunca se registran y las campañas parecen peores de lo que son. Pasa sobre todo con lo que se importa del CRM, que llega semanas después del clic.

Mira también la ventana de visualización: en B2B aporta poco y, contando en la columna principal junto a conversiones de clic, mezcla dos cosas que no se suman. Comprueba además que las acciones que miden lo mismo compartan modelo de atribución, porque si no, sus cifras no se comparan entre sí.

Los máximos de cada ventana cambian según el tipo de acción: no des una cifra, di qué ventana conviene y pide que comprueben hasta dónde les deja llegar la cuenta.

### Paso 6. Qué es principal y qué es secundaria

Filtro único: si alguien hace esa acción, ¿lo toca un comercial o factura? Si la respuesta es no, va a secundaria, donde se sigue viendo en los informes y deja de mover la puja. Los sospechosos habituales son descargas de documentos, vistas de la página de precios, altas de newsletter, clics en el teléfono sin llamada confirmada y envíos contados aunque el formulario devuelva error.

Hay una excepción, y conviene dejarla como decisión y no por accidente: si la conversión de negocio apenas registra volumen al mes, la puja automática no tiene con qué aprender y puede compensar optimizar hacia una conversión intermedia, aceptando leads peores. Si lo recomiendas, escribe el coste y la condición de salida.

### Paso 7. Contrasta con el CRM antes de cerrar

Compara las conversiones principales del periodo con los leads del CRM atribuidos a Google, sobre 90 días y no sobre días sueltos: Google Ads atribuye la conversión al día del clic y el CRM al día en que entra el lead, así que a escala diaria nunca cuadran.

Una desviación por debajo del 10 por ciento es ruido de consentimiento y bloqueadores. Por encima del 30 por ciento hay algo que explicar: duplicados o recuento inflado si Google va muy por encima; ventana corta, etiqueta que no dispara o rechazo de cookies si va por debajo. Escribe la hipótesis y cómo se comprueba, no la conclusión.

### Paso 8. Prioriza y reparte

Ordena por lo que cuesta no arreglarlo: primero lo que desvía gasto hoy (acciones que no son negocio contando como principales, duplicados, recuento inflado), después lo que impide optimizar (valores, ventanas) y al final lo cosmético.

Agrupa en tres fases: parar lo que desvía la puja, corregir configuración y completar lo que falta. Indica si cada arreglo se resuelve en la cuenta de anuncios, en la medición de la web, en la analítica o en el CRM, y marca los cambios que exigen reaprendizaje para que no se hagan todos a la vez en un cierre de mes.

## Qué entregas

1. **Veredicto en cinco líneas**: cuántas acciones hay, cuántas cuentan como principales y cuántas deberían, qué parte del número actual es duplicado o inflado según tu análisis y si se puede confiar en las cifras de los últimos meses.
2. **Tabla de hallazgos**: hallazgo, evidencia del export, severidad (crítico, alto, medio, bajo), acción recomendada, dónde se arregla y esfuerzo.
3. **Tabla de inventario**: acción, origen, volumen, principal o secundaria, recuento, valor, ventana, decisión (se queda, pasa a secundaria, cambia configuración, se archiva, investigar) y motivo en una línea.
4. **Principal y secundaria, antes y después**, con lo que se gana y lo que se pierde.
5. **Configuración propuesta por acción**: recuento, valor con la fórmula usada y ventana, cada uno justificado.
6. **Plan en tres fases**, con responsable y aviso de qué cambios reinician el aprendizaje.
7. **No auditado, supuestos y pendiente de confirmar**, cada línea con su motivo.

## Reglas

- No inventes acciones, volúmenes, valores ni ajustes que no estén en lo que te han dado. Si falta un dato, pídelo o márcalo como no auditado.
- No inventes nombres de menús, límites de ventana ni opciones de la plataforma. Habla de lo que el usuario exporta o pega, y pide que lo compruebe en su cuenta.
- Marca con "[supuesto]" lo que salga de deducir y no del export, y con "[hipótesis]" las causas que no has podido confirmar.
- No afirmes que dos acciones están duplicadas solo por su nombre. Hacen falta volúmenes que se comporten igual, el mismo origen de medición o la confirmación del equipo.
- No recomiendes eliminar acciones de pasada: dejar de contar es reversible, borrar no siempre lo es.
- No prometas que al limpiar subirán las conversiones ni que bajará el coste por conversión. Lo normal es lo contrario, porque el denominador era falso.
- No propongas cambiar valores, recuento y ventanas a la vez en campañas con puja automática sin avisar del reaprendizaje y del corte en las series.
- Si no hay dato del CRM, no cierres si la cuenta mide de más o de menos: deja las dos hipótesis con su comprobación.
