---
title: "Plantilla de email en frío B2B: skill para el primer contacto"
description: "Cómo escribir un email en frío de primer contacto: una skill que redacta tres variantes de menos de 120 palabras con asunto, prueba y una sola petición."
nombre: "Escribir el email en frío de primer contacto"
tema: outbound
pubDate: 2026-12-04
necesita:
  - "A quién escribes: cargo, sector, país o la ficha de ICP"
  - "Qué vendes y a qué problema operativo responde"
  - "La señal fechada de la cuenta, si la tienes"
  - "Una prueba: caso de cliente, dato propio u observación"
  - "Qué quieres que pase al abrir el email"
  - "Quién firma y con qué cargo"
entrega: "Tres variantes del primer email con ángulos distintos, cada una con dos asuntos, cuerpo de menos de 120 palabras y campos de personalización marcados, más la tabla comparativa, la recomendación de cuál enviar primero y qué hay que personalizar a mano."
herramientas: ["Notas de ICP", "Casos de éxito", "Señales de la cuenta"]
preguntas:
  - p: "¿Por qué menos de 120 palabras?"
    r: "Porque el primer email se lee en el móvil, entre otros cincuenta, y nadie da crédito a un desconocido para leer tres párrafos. El límite no es un truco: obliga a elegir una sola idea y una sola petición, que es donde se cae la mayoría de los emails en frío."
  - p: "¿Escribe también los seguimientos de la secuencia?"
    r: "No, salvo que se lo pidas de forma explícita. Esta skill resuelve el primer contacto a fondo: el ángulo, la prueba y la petición. Los toques siguientes dependen de lo que haya pasado con este, así que se escriben después."
  - p: "¿Sirve si no tengo ninguna señal de la cuenta?"
    r: "Sí, y te lo dice antes de empezar. Sin señal la apertura se apoya en el problema del segmento en vez de en un hecho de esa empresa, y eso rinde menos. La skill no finge que hay una señal cuando no la hay."
  - p: "¿Me garantiza que el email llegue a la bandeja de entrada?"
    r: "No. La entregabilidad depende del dominio, del calentamiento, del volumen y de la calidad de la lista, no del texto. La skill cuida lo que sí está en el copy: sin adjuntos, sin enlaces de seguimiento innecesarios, sin mayúsculas ni promesas chillonas."
---

Esta skill escribe el primer email en frío de una campaña de outbound B2B: tres variantes de menos de 120 palabras, cada una con un ángulo distinto, con asunto, preencabezado, gancho, una prueba y una sola petición. Parte de tres cosas tuyas: a quién escribes, qué vendes y la señal fechada que justifica escribir ahora.

Compensa cuando ya tienes la lista hecha y lo que falta es el texto que abre la conversación, o cuando llevas semanas enviando algo que no contesta nadie y no sabes si el problema es el ángulo, la prueba o la petición.

## Para qué sirve

Un email en frío tiene un trabajo muy pequeño: conseguir una respuesta de una línea de alguien que no te conoce y no te esperaba. No vende, no explica el producto y no convence a nadie. La mayoría fracasa por intentar hacer las tres cosas a la vez.

Hecho a mano se rompe siempre por los mismos sitios. Se abre hablando de uno mismo, con la presentación de la empresa y el cargo, cuando la primera línea es lo único que se ve en la vista previa. Se mete una prueba que no sostiene nadie, del tipo "ayudamos a empresas como la tuya a multiplicar sus ventas". Y se cierra con dos peticiones a la vez: una reunión, y si no, un enlace, y si no, una respuesta con un sí o un no. Tres puertas abiertas se leen como ninguna.

Con un prompt suelto aparece otro fallo. El asistente devuelve un email correcto y completamente intercambiable: sirve igual para una consultora de Bilbao que para un fabricante de Valencia. Y de paso inventa un caso de cliente, un porcentaje y un plazo, porque el hueco de la prueba había que rellenarlo con algo. El contexto de por qué esto pasa está en [tus secuencias de outbound no fallan por el copy](/blog/outbound-no-falla-por-el-copy).

## Cómo trabaja

El orden está pensado para que cada decisión cierre la siguiente.

Primero fija en una frase a quién escribe y qué le duele un martes por la mañana, con síntoma observable. Si esa frase no sale con el material que le has dado, lo dice y pide ejemplos reales en vez de improvisar.

Después decide qué abre el email, que es la primera línea del cuerpo y no el asunto: una sola señal fechada de la cuenta, o una observación específica del segmento si no hay señal. Luego gradúa la prueba, de cliente nombrable del mismo sector hasta observación cualitativa sin número, y usa el nivel más alto que puedas sostener de verdad. Y elige una única petición entre tres niveles: interés, permiso o reunión. La reunión solo se pide cuando la señal aguanta el peso.

Con eso ya montado escribe el cuerpo en cinco piezas y cuenta las palabras, porque el límite es lo que obliga a tirar la frase que sobra. Al final genera las tres variantes cambiando el ángulo, no la redacción: una abre por la señal, otra por el problema del segmento, otra por el caso parecido. Y pasa cada una por un control de calidad con la prueba del calco, la del "¿y qué?" y la revisión de cifras sin origen.

## Un ejemplo

```text
Usa la skill de escribir el email en frío de primer contacto.

Escribimos a responsables de operaciones de distribuidoras
industriales en España, de 50 a 200 personas. Vendemos un
software de planificación de rutas; el dolor es que planifican
en Excel y pierden la primera hora de cada mañana recolocando
pedidos.

Señal: tienen abierta desde hace dos semanas una oferta de
coordinador de transporte que pide "optimizar rutas y reducir
kilómetros". Prueba: una distribuidora de 80 personas en
Zaragoza, que no puedo nombrar.

Quiero una respuesta, no una reunión todavía. Firma el
fundador.
```

Lo que devuelve es la ficha de campaña, la tabla comparativa de las tres variantes con su ángulo, su asunto y su número de palabras, los tres emails completos con los campos de personalización marcados, la recomendación de cuál enviar primero y qué hay que escribir a mano en cada envío.

## Cuándo no usarla

Si todavía no tienes la señal de la cuenta, el orden es el contrario: primero la [skill de detectar señales de compra](/skills/senales-de-compra) y luego esta. Si lo que falla es que tus emails no llegan a la bandeja de entrada, el copy no lo arregla: eso se mira en [por qué tus emails fríos acaban en spam](/blog/entregabilidad-email-frio).

Tampoco es la skill si lo que necesitas es la secuencia entera con sus toques y sus plazos, ni si escribes a alguien con quien ya has hablado, porque entonces ya no es frío y el gancho correcto es la conversación anterior. Y un aviso que no está de más: un email bien escrito a la persona equivocada no contesta. Si la lista está mal, esto no lo tapa.
