---
title: "Plan de marketing anual B2B: plantilla y skill por trimestres"
description: "Cómo hacer un plan de marketing anual B2B: una skill que convierte objetivos, presupuesto y resultados del año anterior en un plan por trimestres."
nombre: "Plan de marketing anual B2B"
tema: estrategia
pubDate: 2026-12-04
necesita:
  - "Objetivo de ingresos del año y qué parte es de clientes nuevos"
  - "Presupuesto de marketing disponible"
  - "Resultados del año anterior por canal"
  - "Tasas de conversión, ticket medio y duración del ciclo"
  - "Capacidad del equipo de marketing y de ventas"
entrega: "Un plan de marketing anual con el pipeline que hay que generar, el veredicto de si el presupuesto da para el objetivo, la cartera de iniciativas con su inversión y su métrica, el calendario por trimestres, el reparto del presupuesto y los puntos de revisión con reglas de reasignación."
herramientas: ["Resultados del año anterior", "Presupuesto", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Sirve si no tengo datos limpios del año anterior?"
    r: "Sí, pero el plan sale con más supuestos y la skill los marca uno a uno. Si solo tienes datos hasta lead, el tramo de oportunidades y cierres queda señalado como estimación, para que nadie lea el plan como una previsión."
  - p: "¿Por qué reparte por trimestres y no por meses?"
    r: "Porque en B2B el ciclo de venta suele durar más que un mes y un plan mensual da una falsa sensación de control. El trimestre es la unidad mínima en la que una iniciativa puede dar señal, y dentro de cada trimestre el plan sí dice qué arranca y qué cierra."
  - p: "¿Qué hace si el objetivo no cabe en el presupuesto?"
    r: "Lo dice con esas palabras en la primera parte del documento, con el número que falta, y propone las tres salidas: bajar el objetivo, subir el presupuesto o alargar el plazo. No reparte el dinero como si cuadrase."
  - p: "¿En qué se diferencia de pedirle el plan a ChatGPT sin más?"
    r: "Un prompt suelto devuelve una lista de iniciativas genéricas. Esta skill empieza por leer tus resultados del año anterior hasta oportunidad, cruza el objetivo con tu presupuesto y tu capacidad real, y recorta la cartera hasta lo que cabe en las horas que has declarado."
---

Esta skill convierte el objetivo de ingresos del año, el presupuesto y los resultados del año anterior en un plan de marketing anual B2B repartido por trimestres, con iniciativas, inversión y métricas esperadas. Es la plantilla que necesitas cuando llega el momento de defender el presupuesto del año que viene y no quieres presentar una lista de intenciones.

Compensa al cerrar el año, al entrar alguien nuevo a dirigir marketing y cada vez que dirección pide saber qué se va a hacer con el dinero y qué se espera a cambio.

## Para qué sirve

El plan anual de marketing suele fallar por dos extremos. O es un documento de cincuenta diapositivas con iniciativas en todos los canales que nadie vuelve a abrir en febrero, o es una hoja con el presupuesto dividido entre cuatro trimestres y ninguna relación con el objetivo comercial.

Lo que se rompe cuando se hace a mano o con un prompt suelto es casi siempre lo mismo. Se planifica con las métricas que paran en el lead, así que un canal barato en leads se lleva presupuesto aunque no haya traído ni un cliente. Se usan las tasas de conversión del mejor mes del año anterior, con lo que el plan nace inflado. No se comprueba si el equipo comercial puede atender lo que se va a generar. Y casi nunca se tiene en cuenta que, con un ciclo de venta de varios meses, lo que inviertas en el último trimestre no va a cerrar dentro del año.

El resultado es un plan que no sobrevive a la primera revisión, y a mitad de año nadie sabe si un canal se recorta o se dobla porque no hay ningún umbral escrito.

## Cómo trabaja

El orden existe para que las decisiones de dinero lleguen después de los datos, y no al revés.

Empieza leyendo el año anterior canal a canal, siempre hasta oportunidad o cierre, y clasificando cada uno en cuatro cajones: funciona con recorrido, funciona pero está en su techo, no está concluido y no funciona. Si tu lectura del coste real por canal todavía no está hecha, encaja antes la [skill de cálculo de CAC por canal](/skills/modelo-cac-por-canal).

Después traduce el objetivo de ingresos en pipeline, separando la parte comprometida de la que hay que generar nueva, y desglosa hacia atrás con tus tasas reales hasta llegar a leads. Con eso ya se puede responder la pregunta incómoda: dividir el presupuesto entre los clientes nuevos necesarios y compararlo con lo que costó traer un cliente el año pasado. De ahí sale un veredicto escrito de si cabe, si cabe exigiendo una mejora concreta o si no cabe.

Solo entonces llega la cartera de iniciativas, entre seis y diez, repartidas en escalar, arreglar y probar, cada una con inversión, horas, métrica y resultado esperado. El calendario las ordena por tiempo hasta el primer ingreso: lo lento arranca pronto, lo que convierte rápido sostiene los cierres del final, y las pruebas van temprano para que haya margen de escalarlas. Esa lógica de maduración es la misma que explica [por qué el CPL engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

El cierre son las métricas esperadas por trimestre, una reserva sin asignar, las cuatro revisiones con su umbral de reasignación y tres escenarios de presupuesto.

## Un ejemplo

```text
Usa la skill de plan de marketing anual B2B.

Objetivo 2027: 1,8 millones de ingresos, de los que
1,1 son renovación y 700.000 tienen que venir de
clientes nuevos. Presupuesto de marketing: 180.000
euros, de los que hoy 90.000 son medios.

Año anterior por canal (inversión, leads, oportunidades,
clientes): te paso el export del CRM y la hoja de gasto.
Ticket medio 18.000 euros, cierre del 22%, de lead a
oportunidad 9%, ciclo de unos cuatro meses.

Equipo: yo, una persona de contenido y una agencia de
paid. Tres comerciales.
```

Devuelve la tabla del año anterior con cada canal clasificado, la cadena desde los ingresos hasta los leads necesarios, el veredicto de si el presupuesto llega, la cartera de iniciativas con su inversión y su métrica, el calendario trimestral, el reparto del presupuesto con la reserva aparte y las reglas que disparan mover dinero de un canal a otro. Para que las revisiones trimestrales se alimenten solas, encaja después con la [skill de informe mensual de marketing](/skills/informe-mensual-marketing).

## Cuándo no usarla

Si no tienes ningún dato del año anterior ni tasas de conversión, el plan saldrá casi entero sobre supuestos. Se puede hacer, y la skill lo marca, pero antes compensa dedicar una semana a reconstruir el histórico mínimo.

Tampoco es la herramienta para lanzar un producto nuevo, que tiene su propio orden de decisiones, ni para optimizar campañas en marcha: aquí se decide dónde va el dinero del año, no cómo se ajusta una puja.

Y un aviso honesto: el plan trabaja con los números que le des. Si usas tasas optimistas o das por disponibles horas que ya están ocupadas, el documento cuadrará igual y será igual de inejecutable.
