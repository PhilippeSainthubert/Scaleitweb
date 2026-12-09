---
title: "Cómo poner precio a un producto B2B: skill de pricing y planes"
description: "Skill que convierte tus costes, el pricing de tus competidores y lo que dicen tus clientes en métrica de valor, planes, rangos de precio y un plan de pruebas."
nombre: "Estrategia de pricing y empaquetado"
tema: estrategia
pubDate: 2026-12-09
necesita:
  - "Qué vendéis, a quién y cómo se compra"
  - "Precios actuales, mínimos y coste de alta"
  - "Coste de servir un cliente, o el margen bruto"
  - "Pricing publicado de tus competidores"
  - "Lo que han dicho tus clientes sobre precio"
  - "Export de clientes con plan, facturación y descuento, si lo tienes"
entrega: "Una propuesta de pricing con la métrica de valor sobre la que crece la factura, los planes y lo que entra en cada uno, un rango de precio por plan con su suelo de coste y su referencia de mercado, la política de descuentos y el plan de pruebas. Incluye la simulación de qué pagaría cada cliente actual con el modelo nuevo."
herramientas: ["Pricing público de competidores", "Costes y márgenes", "Export de clientes y facturación", "CRM", "Encuestas y llamadas de cliente", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se pone precio a un producto B2B si no hay referencias claras?"
    r: "Con tres anclas a la vez: el suelo de coste de servir a un cliente, lo que cuesta hoy el apaño que usa tu comprador para no comprarte y la franja que marcan los competidores una vez normalizados sus precios. De ahí sale un rango defendible, no una cifra exacta."
  - p: "¿Qué es la métrica de valor y por qué va antes que el precio?"
    r: "Es la unidad sobre la que crece la factura: usuarios, volumen, sedes, operaciones. Va antes porque determina si un cliente que crece paga más sin renegociar nada. Con la métrica equivocada, ajustar el nivel de precio solo tapa el problema unos meses."
  - p: "¿Puedo hacer un test A/B de precios en B2B?"
    r: "Casi nunca con validez estadística: el volumen de oportunidades es bajo y el efecto tarda dos ciclos de facturación en verse. La skill propone pruebas por segmento, mercado o canal, y te dice cuántas oportunidades harían falta para leerlas. Si no llegas, lo llama cambio y no prueba."
  - p: "¿Qué pasa con los clientes que ya tengo si subo precios?"
    r: "La skill simula qué pagaría cada uno con el modelo nuevo y lista quién sube, quién baja y los casos extremos. Y propone el plan de migración: aviso, periodo de precio congelado y qué se responde a quien pida quedarse como está."
---

Esta skill decide cómo cobrar por un producto B2B: elige la métrica de valor sobre la que crece la factura, agrupa las funcionalidades en planes y propone un rango de precio para cada uno, con el suelo de coste y la referencia de mercado a la vista. Trabaja con tres fuentes que casi nunca se cruzan: tus costes de servir, el pricing publicado de tus competidores una vez normalizado y lo que tus clientes han dicho sobre precio.

Compensa cuando hay que poner precio a algo nuevo, cuando los clientes grandes pagan casi lo mismo que los pequeños, cuando cada venta acaba en una negociación de descuento o cuando el margen no da aunque las ventas crezcan.

## Para qué sirve

El pricing se trata como una cifra y en realidad son cuatro decisiones: cuánto cobras, qué entra en cada plan, sobre qué unidad crece la factura y cuánto descuento se concede. Hecho a mano, casi siempre se toca la primera, que es la menos importante.

Los fallos se repiten. Se copia la tabla de precios del competidor más visible sin normalizar mínimos, coste de alta ni lo que incluye cada plan, así que se compara con un precio que no existe. Se calcula el coste medio de servir y se esconde que unos pocos clientes se comen la mitad del soporte. Se pregunta a los clientes cuánto pagarían y se toma la respuesta como un dato, cuando nadie tenía nada en juego al contestarla. Y los planes se separan por tramos de precio en vez de por decisión de compra, con lo que nadie sabe explicar en una frase por qué alguien sube del plan medio al alto.

Con un prompt suelto sale una tabla de tres planes con nombres genéricos, precios redondos y ninguna cuenta de qué pasa con los clientes que ya están firmados.

## Cómo trabaja

El orden va de lo que invalida la propuesta a lo que la afina.

Primero decide cuál de las cuatro decisiones está rota, con señales concretas: si el descuento medio es alto y constante, el precio de lista ya no existe; si nadie negocia y todo cierra rápido, el precio está bajo. Después calcula el suelo de coste, que no dice cuánto cobrar sino por debajo de qué no se vende.

Solo entonces elige la métrica de valor, y la valida con una simulación sobre tres clientes reales, uno pequeño, uno mediano y uno grande. Si el grande acaba pagando parecido al pequeño, la métrica no captura valor y no hay nivel de precio que lo arregle.

El empaquetado viene después, clasificando cada funcionalidad en de entrada, diferenciadora o de nicho, y poniendo las vallas primero en los límites de la métrica. Los rangos de precio se fijan al final, apoyados en tres referencias, y se cierra con la simulación sobre la base actual y el plan de pruebas. Para elegir contra quién te comparas de verdad ayuda tener antes el [mapa de posicionamiento frente a competidores](/skills/mapa-posicionamiento-competencia).

## Un ejemplo

```text
Usa la skill de estrategia de pricing y empaquetado.

Vendemos software de gestión de incidencias a empresas de
servicios de 20 a 500 empleados, en España. Venta asistida,
demo y propuesta. Hoy cobramos por usuario al mes en tres
planes, pero los clientes nos piden cuentas compartidas.

Te paso: nuestros costes directos por cliente, el export de
clientes con plan, facturación y descuento aplicado, capturas
del pricing de cuatro competidores y 14 respuestas de una
encuesta sobre precio.

El problema: los clientes grandes pagan poco más que los
pequeños y cada renovación acaba en descuento.
```

Lo que devuelve es el veredicto de qué decisión está rota, la comparación de métricas candidatas con lo que pagaría cada cliente tipo bajo cada una, la propuesta de planes con sus límites, un rango de precio por plan con su suelo y su referencia, la lista de clientes actuales que subirían y bajarían, y las pruebas por orden de riesgo. Las 14 respuestas de la encuesta aparecen como franja por segmento, marcadas como muestra pequeña.

## Cuándo no usarla

Si no tienes ningún dato de coste ni de uso por cliente, la propuesta se apoyará solo en mercado y en lo declarado, que es el terreno más flojo de los tres: saldrá un rango ancho y muchos supuestos marcados.

Si lo que necesitas es maquetar y escribir la página con los precios que ya has decidido, el trabajo es otro: ahí encaja la [skill de página de precios B2B](/skills/pricing-page-b2b). Y si lo que quieres saber es cuánto puedes permitirte gastar en captar un cliente, eso sale del [modelo de LTV y ratio LTV CAC](/skills/modelo-ltv-suscripcion), no de aquí.
