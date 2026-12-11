---
title: "Cuánto cuesta un agente de IA: skill para calcular coste y topes"
description: "Skill que calcula el coste por ejecución y mensual de un agente de IA con tu volumen, tus prompts y tu modelo, y propone recortes y topes de uso."
nombre: "Estimación de coste y límites de un agente"
tema: agentes
pubDate: 2026-12-12
necesita:
  - "Qué hace el agente y qué dispara cada ejecución"
  - "Volumen previsto y picos"
  - "Prompt de sistema y un ejemplo de entrada y salida"
  - "Modelos que se plantean"
  - "Precios vigentes copiados de la web del proveedor"
  - "Registros de uso de una prueba, si los hay"
entrega: "El coste por ejecución y el coste mensual en tres escenarios, con los supuestos a la vista, la partida que más pesa, hasta cinco recortes con su riesgo y los topes de uso por ejecución, día y mes, más las fórmulas para tu hoja de cálculo."
herramientas: ["Volumen de ejecuciones", "Precios de modelos", "Hoja de cálculo de costes"]
preguntas:
  - p: "¿Cuánto cuesta al mes tener un agente de IA funcionando?"
    r: "Depende de tres cosas: cuántas veces se ejecuta, cuántos tokens mueve cada ejecución contando todas sus llamadas al modelo, y el precio del modelo. La skill lo calcula con tus datos en lugar de dar una cifra genérica, porque dos agentes parecidos pueden costar muy distinto."
  - p: "¿Por qué el coste real sale más alto que el calculado al principio?"
    r: "Casi siempre porque se calculó con una llamada por ejecución y el agente hace varias, cada una reenviando el contexto anterior. También pesan los resultados de herramientas que entran enteros, el historial que crece y los reintentos."
  - p: "¿La skill sabe los precios de cada modelo?"
    r: "No los pone de memoria, porque cambian a menudo. Le pasas los precios de la página oficial del proveedor, o los comprueba si tiene búsqueda web, y cada cifra queda con su fecha. Si faltan, deja la fórmula montada con la celda vacía."
  - p: "¿Incluye el coste de montar el agente?"
    r: "No. Calcula lo que cuesta hacerlo funcionar: modelo, herramientas externas y plataforma. El desarrollo y el mantenimiento se presupuestan aparte."
---

Esta skill calcula cuánto cuesta cada ejecución de un agente de IA y cuánto costará al mes, a partir de tu volumen previsto, el tamaño real de tus prompts y los precios del modelo que elijas. Devuelve tres escenarios, la partida que más pesa, los recortes que más ahorran y los topes de uso que evitan una factura inesperada.

Compensa en dos momentos: antes de lanzar el agente, cuando hay que poner una cifra en un presupuesto, y cuando ya está funcionando y la factura del proveedor no cuadra con lo que se esperaba.

## Para qué sirve

La pregunta de cuánto cuesta montar un agente de IA tiene dos mitades. Una es lo que cuesta construirlo, y de eso habla el artículo sobre [cuánto cuesta montar un agente de IA en una empresa](/blog/cuanto-cuesta-un-agente-de-ia). La otra es lo que cuesta cada mes que está encendido, y es la que más sorpresas da.

Hecho a mano, el cálculo suele fallar siempre por los mismos sitios. Se toma el prompt de sistema, se multiplica por el precio de entrada y por el número de ejecuciones, y sale una cifra pequeña y tranquilizadora. Pero un agente que usa herramientas no hace una llamada al modelo, hace varias, y cada una reenvía todo lo anterior. Los resultados de una búsqueda o de una consulta al CRM entran enteros en el contexto. Las conversaciones arrastran el historial. Los reintentos no aparecen en ningún sitio hasta que llega la factura.

Con un prompt suelto pasa otra cosa: el asistente pone precios de memoria, que pueden estar desfasados, y mezcla unidades sin avisar. El resultado parece preciso y no lo es.

## Cómo trabaja

Primero define qué es una ejecución y cuenta las llamadas al modelo que hace cada una, porque se factura por llamada y no por tarea. Después separa los tokens de cada llamada en entrada fija, entrada variable y salida, midiéndolos si hay registros y marcándolos como estimados si no.

Con eso calcula el coste por ejecución, sumando lo que no es modelo: herramientas de pago, búsquedas y la plataforma donde corre. Luego monta tres escenarios mensuales. El alto no es un adorno: es el que sirve para fijar los topes, porque un bucle o un pico de volumen multiplican el gasto sin que nadie lo vea.

Solo al final busca recortes, y solo sobre las dos o tres partidas que más pesan. Recortar la salida cuando casi todo el coste está en el contexto acumulado es perder el tiempo, por eso el reparto va antes que las propuestas. Cada recorte que pueda tocar la calidad lleva una prueba pendiente, y ninguno se presenta como ahorro seguro.

Cierra con los límites por ejecución, por día y por mes, con lo que pasa al alcanzar cada uno, y con las fórmulas listas para tu hoja de cálculo.

## Un ejemplo

```text
Usa la skill de coste y límites de un agente.

Queremos un agente que cualifique los leads que entran por el
formulario de la web: lee el formulario, busca la empresa en
la web, consulta el CRM y escribe una nota para el comercial.

Esperamos unos 40 leads al día, el doble en semanas de
campaña. Te pego el prompt de sistema y un ejemplo de lead.

Dudamos entre dos modelos. Te pego los precios de entrada,
salida y caché que aparecen hoy en la web de cada proveedor.

No queremos pasar de un presupuesto fijo al mes.
```

Lo que devuelve es una tabla de supuestos con el origen de cada dato, el desglose de las llamadas que hace una cualificación con sus tokens, los escenarios bajo, base y alto para los dos modelos, el reparto del coste por partida y unos pocos recortes, por ejemplo filtrar lo que devuelve la búsqueda web antes de pasárselo al modelo. Termina con los topes de pasos por lead, de gasto diario y de presupuesto mensual con avisos, y con la lista de lo que queda por verificar.

## Cuándo no usarla

No calcula si el agente compensa. Saber cuánto cuesta es la mitad de la cuenta; la otra mitad es cuánto tiempo o dinero ahorra, y eso se mide aparte, como explica la guía sobre [cómo medir si un agente de IA te ahorra dinero](/blog/medir-retorno-agente-de-ia).

Tampoco decide qué modelo responde mejor. Compara costes y deja la calidad como "sin probar" hasta que haya pruebas con casos reales. Elegir el modelo barato sin probarlo suele salir caro en reintentos y revisión manual.

Y si no tienes ni el prompt ni una idea clara del volumen, el resultado será un rango muy amplio lleno de estimaciones. Sirve para ordenar de magnitud, no para cerrar un presupuesto.
