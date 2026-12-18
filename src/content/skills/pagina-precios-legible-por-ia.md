---
title: "Cómo hacer que la IA muestre bien tus precios: skill"
description: "Skill que reescribe tu página de precios B2B con cifras, condiciones y comparativa en texto para que ChatGPT y otros asistentes citen tu tarifa real."
nombre: "Página de precios legible por asistentes"
tema: geo
pubDate: 2026-12-18
necesita:
  - "La tarifa vigente con unidad, periodo e IVA"
  - "Las condiciones que cambian el precio"
  - "El texto actual de la página de precios"
  - "De qué depende el precio de los planes a medida"
  - "Lo que responden hoy los asistentes (opcional)"
  - "Otras fuentes donde sale tu precio (opcional)"
entrega: "El texto de la página de precios reescrito en frases autocontenidas, la comparativa en tabla HTML, las preguntas de precio y el schema de oferta, con las contradicciones y las fuentes externas a corregir."
herramientas: ["Página de precios", "Tabla de planes", "Schema de oferta"]
preguntas:
  - p: "¿Por qué ChatGPT dice un precio que no es el mío?"
    r: "Lo habitual es que tome la cifra de una fuente vieja (un comparador, un artículo o un PDF antiguo) o que la estime porque tu página no da el precio en texto claro, con unidad y periodo. La skill separa los dos casos y te dice qué corregir en tu web y qué fuera de ella."
  - p: "¿Tengo que publicar el precio para que la IA no se lo invente?"
    r: "No necesariamente. Si el precio es a medida, basta con decir de forma explícita de qué depende y, si aceptas, un mínimo o un rango. Lo que hace que el modelo estime es el silencio, no la ausencia de cifra."
  - p: "¿El schema de oferta hace que los asistentes usen mi precio?"
    r: "No hay garantía de eso. El schema deja el dato sin ambigüedad para quien lo lea, pero tiene que coincidir con el texto visible, que es lo que de verdad importa."
---

Esta skill reescribe tu página de precios para que ChatGPT, Perplexity, Gemini y los AI Overviews puedan leer cada tarifa sin adivinar: cifra, moneda, unidad, periodo e impuestos en frases que se entienden solas. Si te preguntas cómo hacer que la IA muestre bien tus precios, la respuesta empieza por ahí: que tu página diga el precio en texto, completo y sin ambigüedad, y que las demás fuentes no lo contradigan.

Compensa cuando un cliente te dice "ChatGPT me dijo que costabais X" y X no es tu precio, cuando acabas de cambiar de tarifa, o cuando tienes planes a medida y sospechas que los asistentes rellenan el hueco con cifras de terceros.

## Para qué sirve

Una página de precios se diseña para que la lea una persona con los ojos: tarjetas, un selector mensual y anual, checks verdes en una tabla, "desde 29" en grande y la letra pequeña debajo. Una persona lo entiende. Un modelo que extrae texto puede quedarse con el "29" sin saber que es por usuario, solo pagando el año y sin IVA.

Los fallos que más se repiten son pocos y muy concretos. El precio anual se muestra como mensual sin decirlo. La vista del selector que no está activa no aparece en el texto. La tabla dice "sí" en vez de "hasta 10 usuarios". El plan superior pone "Contactar" y nada más, así que el asistente busca una cifra en otra parte y encuentra la de un comparador de hace dos años.

Con un prompt suelto, el asistente reescribe la página para que suene mejor y de paso rellena huecos: catorce días de prueba, sin permanencia, precio con IVA. Justo lo que no quieres en una página que se va a citar. Esta skill trabaja al revés: solo escribe lo que puede apoyar en un dato que le diste, y lo que falta lo deja marcado.

## Cómo trabaja

Primero hace un inventario de hechos de precio, uno por línea, y comprueba que cada uno tenga sus cinco piezas: cifra, moneda, unidad, periodo e impuestos. Ahí salen casi todos los problemas.

Después, si le pasas lo que responden hoy los asistentes, compara cada respuesta con el inventario y clasifica el error: precio viejo, cifra estimada, unidad cambiada o plan que no existe. Con eso cruza las otras fuentes donde aparece tu precio y te da una lista de contradicciones, sin decidir por ti cuál es la buena si tu tarifa y tu contrato no coinciden.

Luego reescribe la página: un resumen inicial que un asistente puede copiar entero, una frase autocontenida por plan con el nombre de la empresa y del plan, los dos precios cuando hay pago mensual y anual, límites con número, la fecha de vigencia y una explicación clara de los planes a medida. La comparativa pasa a tabla HTML con valores, y se añaden preguntas de precio con la respuesta en la primera frase.

Al final prepara el schema de oferta, porque tiene que copiar lo que dice el texto y no al revés.

El orden importa. Si empiezas por el schema o por el diseño, acabas marcando con precisión un dato que no está claro ni para ti.

Si la duda es si tu web se lee sin JavaScript, eso se comprueba antes con la skill de [contenido visible sin JavaScript](/skills/render-visible-para-modelos). Y para ver qué inventan hoy los asistentes sobre tu producto más allá del precio, está el [test de alucinaciones sobre tu producto](/skills/test-alucinaciones-sobre-producto).

## Un ejemplo

```text
Usa la skill de página de precios legible por asistentes.

Vendemos un software de gestión de mantenimiento para
naves industriales. Tres planes:
- Básico: 15 euros por técnico al mes, hasta 5 técnicos.
- Planta: 25 euros por técnico al mes, hasta 50 técnicos,
  con app móvil e informes.
- Grupo: a medida, para varias plantas.
Precios sin IVA. Pagando el año, un 15% menos.
Alta de 500 euros en Planta.

Te pego el texto de la página actual, lo que me dicen
ChatGPT y Perplexity cuando pregunto cuánto cuesta,
y el enlace a nuestra ficha en un comparador.
```

Devuelve primero los avisos (por ejemplo, si la página habla de "usuarios" y la tarifa de "técnicos", o si no está claro si el 15% se aplica también al alta), el inventario de hechos con lo que falta, la tabla que compara lo que dicen los asistentes con lo correcto, el texto nuevo de la página listo para pegar, el JSON-LD de las ofertas, las fuentes externas a corregir por prioridad y lo pendiente de verificar.

## Cuándo no usarla

No decide tu precio ni tu empaquetado. Si todavía estás pensando cuántos planes tener o cuánto cobrar, eso va antes.

Tampoco escribe el copy comercial de la página. Si lo que buscas es que la página convenza, no solo que se entienda, usa la skill de [copy de página de precios B2B](/skills/pagina-de-precios-b2b) y pasa después el resultado por esta.

No corrige fuentes ajenas por ti. Te dice cuáles contradicen tu tarifa y qué deberían decir, pero cambiar una ficha en un comparador o un artículo en un medio depende de ellos.

Y no promete plazos. Cuando un asistente empieza a repetir la tarifa nueva depende de cómo y cuándo vuelve a leer las fuentes, y eso no lo controla tu página.
