---
title: "Preguntas para cuantificar el dolor del cliente: skill de ventas"
description: "Skill que convierte un problema vago del cliente en preguntas de discovery y una fórmula que lo traduce a euros, horas u oportunidades perdidas."
nombre: "Preguntas para cuantificar el dolor"
tema: ventas
pubDate: 2026-12-13
necesita:
  - "El problema en palabras del cliente o tus notas de llamada"
  - "Qué vendes y qué parte del problema toca"
  - "Sector y tamaño aproximado del cliente"
  - "Datos operativos que ya te haya dado, si los hay"
entrega: "Una batería de preguntas por dolor con su repregunta y dónde está el dato, la fórmula de cada coste y una tabla con el coste anual conservador y probable, con cada variable marcada como dato del cliente, referencia o supuesto."
herramientas: ["Notas de llamada", "Datos operativos del cliente"]
preguntas:
  - p: "¿Qué es cuantificar el dolor en ventas?"
    r: "Es traducir un problema que el cliente describe en general, como perder tiempo o perder clientes, a un coste concreto al año en euros, horas u oportunidades. Sirve para que el cliente vea que no hacer nada también cuesta y para priorizar la compra frente a otros temas."
  - p: "¿Qué preguntas hago para que el cliente me dé números?"
    r: "Primero preguntas por la historia y las consecuencias, y solo después por cifras. Cuando la respuesta es vaga, funciona mejor ofrecer un rango con dos extremos que pedir un número exacto, y preguntar quién o qué informe tiene el dato."
  - p: "¿En qué se diferencia de calcular el ROI de la propuesta?"
    r: "Esta skill mide lo que le cuesta al cliente el problema hoy. El ROI mide cuánto de ese coste recupera con tu solución frente a lo que paga. Lo normal es cuantificar el dolor en discovery y usar el resultado después para el ROI."
---

Esta skill sirve para cuantificar el dolor del cliente en una venta B2B: toma un problema descrito en términos vagos, como "perdemos mucho tiempo" o "se nos escapan leads", y devuelve las preguntas que tienes que hacer y la fórmula que lo convierte en euros, horas u oportunidades perdidas al año. Al final tienes un coste del problema que puedes enseñar al cliente con el cálculo a la vista, y saber qué parte es dato suyo y qué parte es supuesto tuyo.

Compensa entre la primera llamada y la propuesta, cuando el cliente ha reconocido un problema pero nadie le ha puesto cifra, y sabes que sin cifra la compra se queda en "interesante, lo vemos el trimestre que viene".

## Para qué sirve

Un problema sin número compite mal contra todo lo demás que tiene el cliente encima de la mesa. El comprador puede estar de acuerdo en que algo va mal y aun así no moverse, porque no sabe si es grave o una molestia.

Cuando se intenta cuantificar a mano, suelen fallar las mismas cosas. Se pregunta por cifras demasiado pronto y el cliente da un número al aire para salir del paso. Se cuentan dos veces los mismos efectos: las horas de reproceso y el coste de los errores que las provocan. Se valora en horas un dolor que en realidad es de ingreso, y luego alguien de finanzas recuerda que liberar horas no baja la nómina. O se usa facturación donde tocaba margen.

Con un prompt suelto el problema es otro: sale una lista genérica de preguntas de discovery y un número redondo sin decir de dónde viene cada variable. El cliente no puede corregirlo, así que tampoco se lo cree.

## Cómo trabaja

El orden va de la queja a la fórmula, y de la fórmula a las preguntas. No al revés.

Primero separa las quejas del cliente, distingue síntomas de consecuencias con efecto económico, aparta lo que tu solución no toca y fusiona los dolores que cuentan el mismo efecto. Se queda con tres como máximo.

Después elige la unidad de cada dolor: tiempo, ingreso perdido, coste directo o riesgo. Prefiere ingreso o coste directo cuando se puede, porque las horas son la unidad más fácil de discutir.

Con la unidad elegida escribe la fórmula con variables con nombre, y solo entonces genera las preguntas: una principal por variable, una repregunta con rango para cuando la respuesta es vaga y dónde puede estar el dato. Así cada pregunta tiene un motivo, y no acabas con veinte preguntas de las que solo usas cuatro.

Por último rellena lo que haya en tus notas, marca cada valor como dato del cliente, referencia con fuente o supuesto, calcula un escenario conservador y uno probable, y pasa una prueba de cordura: un coste mayor que el gasto total del área implicada es un error de fórmula, no un hallazgo.

Encaja dentro de un [guion de discovery consultivo](/skills/guion-discovery-consultivo), y la cifra que sale es la base del [cálculo de ROI para presentar al cliente](/skills/calculo-roi-para-el-cliente) y del [business case que defiende tu campeón](/skills/business-case-interno-del-campeon).

## Un ejemplo

```text
Usa la skill de preguntas para cuantificar el dolor.

Vendemos un servicio que responde y cualifica los leads
entrantes de la web en minutos.

Notas de la primera llamada con una ingeniería de unos
80 empleados:
- "Los leads de la web se nos enfrían, contestamos tarde."
- "El comercial está todo el día en visitas y no llega."
- "Seguro que perdemos proyectos, pero no sé cuántos."
- Dijo que entran "bastantes solicitudes al mes" y que el
  proyecto medio es grande.

Segunda llamada el jueves con el director comercial.
```

Lo que devuelve es una lectura rápida que avisa de que casi todo el valor depende de supuestos, porque no hay volumen ni tasa de cierre. Agrupa las tres quejas en un solo dolor de ingreso perdido (el comercial saturado es la causa, no un dolor aparte) con su fórmula: solicitudes al mes, porcentaje que se responde tarde, diferencia de cierre entre respondidas a tiempo y tarde, y margen por proyecto. Para cada variable da la pregunta para el director comercial, por ejemplo cuántas solicitudes entraron el último trimestre y dónde se registran, y la repregunta con rango si no lo sabe. Cierra con la tabla de variables vacía o en rango, la frase para devolverle la cifra en la reunión y los supuestos que más mueven el resultado.

## Cuándo no usarla

Si el cliente todavía no ha reconocido ningún problema, no hay nada que cuantificar: primero hace falta una conversación de diagnóstico. Tampoco sirve cuando el valor de lo que vendes es sobre todo estratégico o de imagen y no pasa por coste, ingreso ni riesgo medible; forzar una cifra ahí resta credibilidad.

No sustituye los datos del cliente. Si después de las preguntas el cliente no puede o no quiere dar ninguna cifra, la skill te dirá que lo que tienes es una hipótesis, y conviene tratarlo así en la propuesta. Y no calcula cuánto recupera el cliente con tu solución: eso es el paso siguiente.
