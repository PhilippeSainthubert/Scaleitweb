---
title: "Cómo preparar documentos para un chatbot con IA: la skill"
description: "Cómo preparar los documentos de tu empresa para un chatbot con IA: una skill que los convierte en fichas con pregunta, respuesta canónica y fecha de revisión."
nombre: "Base de conocimiento lista para un agente"
tema: agentes
pubDate: 2026-12-04
necesita:
  - "Los documentos pegados o adjuntos"
  - "Fecha y dueño de cada documento"
  - "Para qué agente es y quién le pregunta"
  - "Qué no puede decir nunca el agente"
  - "Preguntas reales de clientes o tickets, si los tienes"
entrega: "Un conjunto de fichas de conocimiento con pregunta canónica, variantes, respuesta autocontenida, fuente, dueño y fecha de revisión, más las contradicciones encontradas, lo que queda descartado y la lista de preguntas que ningún documento responde."
herramientas: ["Documentación interna", "FAQ", "Notas de ventas", "Tickets de soporte"]
preguntas:
  - p: "¿Cómo hay que preparar los documentos para un chatbot con IA?"
    r: "Troceados por pregunta, no por documento. Cada trozo tiene que responder una sola cosa y entenderse sin el documento alrededor, porque el agente lo va a recuperar suelto. Subir los PDF enteros y confiar en el troceado automático es lo que hace que el agente conteste con el párrafo donde aparece la palabra, no con el que responde."
  - p: "¿Qué pasa si dos documentos dicen cosas distintas?"
    r: "Se resuelve con una jerarquía de fuentes fijada antes de empezar, y si la jerarquía no decide, la ficha se queda bloqueada con las dos versiones y el nombre de quien tiene que elegir. Lo que no se hace nunca es mezclarlas en una respuesta intermedia: eso es inventar con pasos extra."
  - p: "¿Esto sirve para un sistema RAG o solo para FAQ?"
    r: "Sirve para los dos, porque el problema es el mismo: lo que se recupera tiene que responder solo. Las fichas se cargan igual en una base vectorial, en un buscador por palabras o en un documento que lea el agente entero."
  - p: "¿Cada cuánto hay que revisar la base?"
    r: "Depende del contenido, y por eso cada ficha lleva su propia fecha. Precios y condiciones comerciales envejecen en un trimestre; una definición aguanta un año. Lo importante es que cada ficha tenga un dueño con nombre, no un departamento."
---

Esta skill convierte los documentos que ya tienes en la empresa, documentación interna, FAQ, notas de ventas o páginas de la web, en fichas de conocimiento que un agente de IA puede consultar sin rellenar huecos por su cuenta. Cada ficha responde una sola pregunta, se entiende sin el documento del que salió y lleva fuente, dueño y fecha de revisión.

Compensa justo antes de cargar nada en el agente, y también después, cuando ya está en marcha y da respuestas que se contradicen entre sí sin que nadie sepa de qué documento salieron.

## Para qué sirve

El motivo más frecuente por el que un agente se inventa cosas no es el modelo: es que la respuesta correcta no estaba, estaba a medias o estaba dos veces y distinta. Cuando se prepara a mano, o se le pega una carpeta entera y se confía en que ya se apañará, pasan cuatro cosas bastante predecibles.

La primera es trocear por documento. Un PDF de doce páginas tiene dentro quince respuestas y el agente recupera el trozo donde aparece la palabra buscada, que casi nunca es el que responde. La segunda son las frases que no significan nada fuera de su sitio: "como se ha explicado arriba", "ver el anexo", "esto incluye". La tercera son las contradicciones, que no desaparecen por cargarlas juntas: el agente elige una al azar según cómo le preguntes. Y la cuarta es que nadie sabe qué pasó a estar desactualizado, porque ninguna ficha tiene dueño ni fecha.

El resultado es lo que cuenta [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia): funciona en la demo, y seis semanas después nadie puede explicar de dónde ha salido una respuesta concreta.

## Cómo trabaja

Primero hace inventario de los documentos con su fecha y su dueño, y fija con eso una jerarquía de fuentes. Va antes de escribir nada porque es lo que luego resuelve cada conflicto sin discutirlo ficha por ficha.

Después trocea por pregunta, no por documento. Recorre todo el material apuntando cada pregunta concreta que responde, aunque esté mezclada con otras tres. Una ficha, una pregunta: si al escribirla hace falta un "y además", son dos fichas.

Luego agrupa todas las versiones encontradas de la misma pregunta y las enfrenta. Si la jerarquía decide, gana la fuente más alta y queda anotado qué documento hay que corregir en origen. Si no decide, la ficha se bloquea y no entra: mejor un hueco conocido que una respuesta plausible.

Solo entonces escribe la respuesta canónica, con sujeto explícito, respondiendo en las dos primeras frases y con sus condiciones, más las formas reales en que la gente pregunta eso mismo para que la ficha se recupere cuando toca. Al final asigna dueño y revisión, aparta lo caducado y lo sensible, y devuelve las preguntas que ningún documento responde, que suelen ser el entregable más útil del lote.

## Un ejemplo

```text
Usa la skill de base de conocimiento lista para un agente.

Te pego nuestro manual de producto (marzo), las FAQ de la web,
el documento de condiciones de servicio y las notas de ventas
del equipo comercial. También 60 preguntas reales del chat del
último trimestre.

Es para un agente de soporte que habla con clientes ya
contratados. No puede dar descuentos ni plazos de desarrollo.
```

Lo que devuelve son las fichas listas para cargar, el índice en tabla con dueño y próxima revisión, la lista de contradicciones encontradas con qué se ha decidido en cada una, lo que queda fuera y por qué, y las preguntas del chat que ningún documento responde, ordenadas por frecuencia.

## Cuándo no usarla

No monta nada. No crea la base vectorial, no configura la herramienta y no decide cómo se recupera: entrega el contenido ordenado y la carga la hace quien lleve el sistema.

Tampoco define el comportamiento del agente. Qué tono usa, cuándo escala y qué hace cuando no encuentra nada es otra pieza, la del [prompt de sistema del agente de soporte](/skills/prompt-de-sistema-agente-soporte), y conviene escribirla sabiendo ya qué hay y qué falta en la base.

Y no sirve de validación. Que las fichas estén bien escritas no significa que el agente las use bien; eso se comprueba pasándole casos, con el [banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente).

Si lo que tienes son tres documentos cortos y veinte preguntas posibles, el trabajo es menor que el método: escríbelas a mano y vuelve a esto cuando el material crezca.
