---
title: "Cómo explicar el precio al cliente B2B: skill de argumentario"
description: "Skill que convierte tu tarifa en un argumentario de ventas: por qué cobras así, qué incluye cada tramo, frente a qué alternativas y qué responder."
nombre: "Argumentario del modelo de precios"
tema: ventas
pubDate: 2026-12-18
necesita:
  - "Tarifa o lista de precios con lo que incluye cada tramo"
  - "Qué vendes y a quién, en una frase"
  - "Por qué se eligió ese modelo de cobro, si se sabe"
  - "Dudas sobre el precio oídas en ventas"
  - "Propuesta reciente y alternativas que compara el cliente, si las hay"
entrega: "Un argumentario de tres o cuatro páginas: el modelo en tres frases, tabla de tramos, puntos débiles, comparativa con alternativas con el origen de cada cifra y respuestas a las dudas habituales."
herramientas: ["Tarifa o lista de precios", "Propuesta", "Alternativas del mercado"]
preguntas:
  - p: "¿Cómo se explica el precio a un cliente B2B sin que suene a excusa?"
    r: "Con razones que le afecten a él, no a ti: que paga por lo que usa, que la factura es previsible o que puede empezar pequeño. Justificar el precio con tus costes o con lo que hace el sector convence poco."
  - p: "¿Qué hago si el cliente dice que otra opción es más barata?"
    r: "Primero comprueba si compara lo mismo y en el mismo periodo, incluidas horas internas e implantación. La skill monta esa comparación con datos que tengan fuente y reconoce los casos en que la otra opción le conviene más."
  - p: "¿En qué se diferencia de preparar una negociación de precio?"
    r: "Esta skill explica y defiende el modelo de precios en general, para cualquier cliente. La negociación trabaja un acuerdo concreto: hasta dónde bajar y qué pedir a cambio."
---

Esta skill convierte tu tarifa en un argumentario para explicar el precio al cliente B2B: por qué cobras de esa forma, qué incluye cada tramo, cómo se compara con lo que el cliente tiene delante y qué responder a las dudas de siempre. La clave para explicar un precio es enseñar la lógica que lo une al valor que recibe el cliente, y eso es lo que deja escrito para todo el equipo comercial.

Compensa cuando cada comercial explica los planes a su manera, cuando se repiten preguntas como "¿por qué cobráis por usuario?" o "¿qué entra y qué se paga aparte?", cuando acabas de cambiar de modelo de precios o cuando entra alguien nuevo en ventas y tiene que defender una tarifa que no diseñó.

## Para qué sirve

El precio rara vez se pierde en la cifra. Se pierde en la explicación: el cliente no entiende qué hace subir la factura, no ve por qué el tramo de arriba cuesta lo que cuesta o compara tu cuota anual con un precio mensual de otro proveedor que no incluye la implantación.

Cuando se hace a mano suelen pasar tres cosas. Se defiende el modelo con razones internas, del tipo "así cubrimos costes", que al cliente no le dicen nada. Se esconden los puntos débiles del modelo hasta que el cliente los encuentra solo. Y cada comercial improvisa una comparación distinta con la competencia, a veces con cifras que nadie ha comprobado.

Con un prompt suelto sale un texto persuasivo y genérico: habla de "valor" sin concretar, rellena la comparativa con precios de competidores inventados y no reconoce ningún caso en que convenga otra opción. Un argumento así se cae en la primera pregunta del cliente.

## Cómo trabaja

Empieza por la lógica del modelo: qué se cobra, con qué unidad y si esa unidad crece cuando crece el valor para el cliente. Si no lo hace, por ejemplo cuando se cobra por usuario y solo dos personas usan la herramienta a diario, lo señala como punto de fricción y prepara la respuesta en vez de ocultarlo.

Después describe cada tramo con criterio del cliente: para quién es, qué incluye, qué no y qué señal indica que toca subir. Revisa los saltos de precio entre tramos y marca los que no se explican con una diferencia que el cliente valore.

Luego compara con las alternativas reales, que no son solo competidores: hacerlo con el equipo propio, una hoja de cálculo, otro modelo de cobro o no hacer nada. Calcula el coste en el mismo periodo y con el mismo alcance, marca el origen de cada cifra y dice cuándo la alternativa sale mejor.

Por último prepara las respuestas a las dudas habituales, cada una con una pregunta para entender qué hay detrás, la explicación, una prueba y el siguiente paso. El orden importa: sin la lógica del modelo y sin la comparativa, las respuestas se quedan en frases bonitas sin nada que las sostenga.

Si la duda del cliente ya es una petición de rebaja en un acuerdo concreto, el trabajo siguiente es la [preparación de negociación de precio](/skills/negociacion-precio-y-descuentos). Si las dudas van más allá del precio, encaja la de [respuestas a objeciones de venta](/skills/manejo-objeciones-ventas).

## Un ejemplo

```text
Usa la skill de argumentario del modelo de precios.

Vendemos un software de gestión de mantenimiento para
plantas industriales. Tres planes: Básico, Profesional y
Empresa. Cobramos por activo registrado (máquinas), no por
usuario, con pago anual. La implantación se factura aparte
en Profesional y está incluida en Empresa.

Elegimos cobrar por activo porque en planta lo usan muchos
técnicos de forma puntual. Te pego la tarifa completa.

Dudas que oímos: "¿por qué pago por máquina si algunas casi
no dan guerra?", "¿por qué anual?", "nuestro ERP ya tiene
un módulo de mantenimiento" y "ahora lo llevamos en Excel".
```

Devuelve el argumentario con el modelo resumido en tres frases, la tabla de los tres planes con la señal para pasar de uno a otro, los puntos débiles (por ejemplo, el cobro por máquinas con poca actividad), la comparativa frente al módulo del ERP, la hoja de cálculo y no cambiar nada, con las celdas sin dato marcadas como pendientes, la tabla de respuestas a cada duda con sus palabras literales y la lista de lo que falta verificar, como qué incluye exactamente el módulo del ERP de ese cliente.

## Cuándo no usarla

No sirve para decidir tus precios ni tu modelo de cobro. Si el problema es que la tarifa no encaja con el mercado, eso es trabajo de [estrategia de pricing y empaquetado](/skills/estrategia-pricing-saas-b2b), y el argumentario solo dejará el problema mejor explicado.

No prepara una negociación concreta: no calcula suelos de descuento ni concesiones a cambio.

No inventa pruebas. Si no tienes casos, datos de uso ni precios de alternativas con fuente, el argumentario sale con huecos marcados en vez de rellenos, y te dirá qué prueba conviene conseguir.

Y no garantiza que el cliente acepte el precio. Lo que hace es que todo el equipo lo explique igual y con razones que aguantan una segunda pregunta.
