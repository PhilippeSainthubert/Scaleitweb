---
title: "Convertir contenido en material de ventas: skill para comerciales"
description: "Skill que convierte un artículo, informe o caso publicado en un kit para ventas: resúmenes por rol, asuntos, mensajes de LinkedIn y objeciones."
nombre: "Kit de contenido para el equipo comercial"
tema: contenido
pubDate: 2026-12-14
necesita:
  - "La pieza completa: artículo, informe, caso o transcripción"
  - "La URL pública de la pieza"
  - "Qué vendes, a quién y qué cargos intervienen en la compra"
  - "Objeciones que oye ventas, si las tienes"
  - "Notas de llamadas o etapas del CRM, opcional"
  - "Nomenclatura de UTM, opcional"
entrega: "Un kit de dos páginas con el veredicto sobre si la pieza sirve para vender, las afirmaciones que sostiene, cuándo enviarla, resúmenes por rol, asuntos, mensajes de LinkedIn, respuestas a objeciones apoyadas en la pieza y el pie con enlaces etiquetados."
herramientas: ["Artículo o informe publicado", "Objeciones del equipo comercial", "CRM o notas de llamadas"]
preguntas:
  - p: "¿En qué se diferencia de reciclar un artículo en posts de LinkedIn?"
    r: "El reciclado produce contenido para publicar en canales de marca. Este kit produce texto para que un comercial lo envíe a una persona concreta en un momento concreto de la venta, con la situación que dispara cada envío."
  - p: "¿Sirve cualquier artículo del blog?"
    r: "No. La skill empieza comprobando si la pieza responde una duda del comprador y aporta algo propio. Si no, lo dice y entrega solo lo mínimo, porque un kit de una pieza floja hace que ventas deje de usar los siguientes."
  - p: "¿Qué pasa si no tengo las objeciones de ventas?"
    r: "La skill deduce las que la pieza puede responder y las marca como supuestas para que las confirme el equipo comercial. Con las objeciones reales el kit es bastante más útil, así que conviene pedirlas antes."
---

Para convertir contenido en material de ventas hay que decidir primero en qué momento de la venta sirve la pieza y después escribir el texto exacto que el comercial va a enviar. Esta skill toma un artículo, informe, webinar o caso ya publicado y lo convierte en un kit: resúmenes de un párrafo por cargo, líneas de asunto, mensajes de LinkedIn, respuestas a objeciones apoyadas en la pieza y un pie con el enlace etiquetado.

Compensa cuando marketing publica contenido con trabajo detrás y ventas no lo usa, o lo usa pegando el enlace sin contexto en un email que nadie abre.

## Para qué sirve

El problema rara vez es que falte contenido. Es que el comercial no tiene tiempo de leer un informe de veinte páginas, decidir a quién le sirve y escribir un mensaje que no suene a newsletter. Así que el contenido se queda en el blog o se envía a todos igual.

Cuando se hace a mano, el "kit" suele ser un email interno con el enlace y un "podéis compartirlo con vuestros contactos". Con un prompt suelto sale otra cosa, pero tampoco sirve: cinco resúmenes que exageran lo que dice la pieza, cifras de un caso sin su contexto y respuestas a objeciones que la pieza no responde de verdad. El comercial lo envía, el prospecto pregunta por el dato y nadie sabe de dónde sale.

## Cómo trabaja

La skill sigue un orden que va de lo que la pieza sostiene a lo que el comercial escribe:

1. **Veredicto**: comprueba si la pieza responde una duda real del comprador y aporta algo que no está en la web de cualquier competidor. Si no, lo dice.
2. **Afirmaciones utilizables**: saca entre 3 y 7 frases que un comercial puede decir, cada una con la sección de la pieza que la sostiene. Todo lo demás del kit sale de esta lista.
3. **Situaciones de uso**: elige en qué momentos de la venta encaja (frío, después de la primera reunión, oportunidad parada, objeción, reenvío al comité) y qué señal dispara cada envío.
4. **Textos**: resúmenes por cargo, versión para reenviar al jefe, asuntos y mensajes de LinkedIn, cada uno atado a una situación.
5. **Objeciones**: cruza las objeciones del equipo con las afirmaciones y responde solo las que la pieza cubre. Las demás van a una lista aparte, útil para planificar el siguiente contenido.
6. **Enlaces**: pie para el email y URL etiquetadas por canal, para saber qué uso trae visitas.

El orden importa porque, si se escriben los mensajes antes de fijar qué sostiene la pieza, el texto acaba prometiendo más de lo que el contenido demuestra. Si quieres trabajar las objeciones en profundidad, más allá de una pieza concreta, encaja la skill de [respuestas a objeciones de venta](/skills/manejo-objeciones-ventas).

## Un ejemplo

```text
Usa la skill de kit de contenido para el equipo comercial.

Pieza: nuestro informe sobre tiempos de cierre contable en
empresas medianas (te pego el texto completo abajo).
URL: https://ejemplo.com/informe-cierre-contable

Vendemos software de cierre contable a empresas de 50 a 500
empleados. En la compra suelen estar el director financiero,
el responsable de contabilidad y alguien de sistemas.

Objeciones que oye ventas:
- "Ya lo hacemos con Excel y funciona"
- "Ahora no es prioridad, quizá el año que viene"
- "Sistemas no va a querer otra herramienta"

UTM: utm_source=ventas, utm_medium=email o linkedin,
utm_campaign=informe-cierre.
Tratamos de tú.
```

La skill devuelve un veredicto de tres líneas, por ejemplo que el informe rinde mejor con oportunidades abiertas que en frío porque su valor está en el método y no en un titular. Después, la tabla de afirmaciones con la sección de donde sale cada una, cuándo enviarlo, tres resúmenes (uno por cargo) más la versión de reenvío, los asuntos marcados como frío o con relación, los mensajes de LinkedIn con su recuento de caracteres y la tabla de objeciones. Si el informe no dice nada sobre integración con sistemas, esa objeción aparece en "no cubre", en lugar de una respuesta forzada.

## Cuándo no usarla

Si quieres reutilizar un artículo en posts, newsletter o vídeo para tus canales de marca, esto no es lo que buscas: para eso está el [repurposing de un artículo a varios canales](/skills/repurposing-articulo-a-multicanal).

Tampoco escribe contenido nuevo. Si la pieza no tiene nada propio, el kit lo dirá y no lo rellenará con datos inventados.

Y no sustituye a hablar con el equipo comercial. Sin sus objeciones reales, la mitad del kit son suposiciones marcadas como tales. Si tienes llamadas grabadas, sacar de ahí las objeciones es lo más fiable; en el artículo sobre [cómo montar un agente para analizar llamadas de ventas](/blog/agente-ia-analizar-llamadas-ventas) se explica una forma de hacerlo de manera sistemática.
