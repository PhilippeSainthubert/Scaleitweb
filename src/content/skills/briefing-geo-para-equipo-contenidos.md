---
title: "Guía de estilo para GEO y AEO: skill para tu equipo de contenidos"
description: "Skill que convierte tu manual de estilo y tus piezas publicadas en una guía GEO para redactores y freelances, con reglas, fuentes y checklist."
nombre: "Briefing GEO para el equipo de contenidos"
tema: geo
pubDate: 2026-12-18
necesita:
  - "Manual de estilo o normas actuales para redactores"
  - "De tres a seis piezas publicadas"
  - "Qué vendes, a quién y quién escribe"
  - "Opcional: páginas que sabes que la IA cita"
entrega: "Una guía de estilo GEO lista para enviar a redactores y freelances, con reglas verificables, plantillas por tipo de pieza, política de fuentes y un checklist de revisión con puntos bloqueantes."
herramientas: ["Manual de estilo", "Contenidos publicados", "Checklist editorial"]
preguntas:
  - p: "¿Qué debe incluir una guía de estilo de contenidos para GEO?"
    r: "Reglas de redacción que un editor pueda comprobar, como poner la respuesta en las primeras frases y citar la fuente original de cada cifra, una estructura por tipo de pieza, una política de fuentes y un checklist de revisión. Lo que no se puede comprobar no sirve como regla."
  - p: "¿Tengo que tirar mi manual de estilo y hacer uno nuevo?"
    r: "No. La skill parte de tu manual, mantiene lo que no afecta, señala las reglas que chocan con el contenido citable y añade las que faltan. El tono de marca se toca lo mínimo y cada cambio queda marcado."
  - p: "¿Garantiza que ChatGPT o Perplexity citen mis artículos?"
    r: "No. Ninguna guía lo garantiza. Lo que hace es que todo el equipo escriba de forma que el contenido sea más fácil de extraer y de citar, y que esa calidad no dependa de qué redactor te toque."
---

Esta skill convierte los criterios de contenido citable en una guía de estilo GEO y AEO que tus redactores y freelances pueden aplicar sin haberte conocido. Parte de tu manual de estilo y de piezas que ya has publicado, y compensa cuando tienes a varias personas escribiendo y cada una entiende de forma distinta qué significa "escribir para que la IA te cite".

El resultado no es un artículo sobre GEO: es un documento operativo con reglas, ejemplos sacados de tus propios textos, plantillas por tipo de pieza, una política de fuentes y el checklist con el que un editor decide si una pieza se publica o vuelve.

## Para qué sirve

Lo habitual es que alguien del equipo lea sobre [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite), lo entienda, y luego mande a los freelances un correo con cinco consejos. Tres meses después, cada pieza aplica los consejos a su manera, y el editor corrige siempre lo mismo sin una regla a la que señalar.

Hay tres fallos que se repiten cuando se hace a mano o con un prompt suelto:

- **Reglas que no se pueden comprobar.** "Escribe con autoridad" o "sé claro" no le dicen nada a un redactor ni le sirven a un editor para devolver una pieza.
- **Choques con el manual que nadie resuelve.** El manual pide abrir con una anécdota y la nueva norma pide la respuesta primero. El redactor elige una al azar.
- **Fuentes de relleno.** Sin una política clara, los freelances rellenan con estadísticas recicladas de blogs que citan a otros blogs, justo lo que menos ayuda a que un texto se tome como referencia.

Un prompt suelto devuelve además una lista genérica de buenas prácticas, igual para cualquier empresa, sin mirar qué falla de verdad en tus textos.

## Cómo trabaja

El orden empieza por lo que ya tienes, para que la guía corrija tus problemas reales y no los de un artículo de manual.

Primero hace inventario del manual actual: qué reglas se mantienen, cuáles chocan con el contenido citable y qué falta. Así la guía nueva se integra con la que ya usa el equipo en vez de competir con ella.

Después pasa tus piezas publicadas por unas pruebas de sí o no: si la respuesta está al principio de cada sección, si cada bloque se entiende solo, si las cifras tienen fuente y año, si los nombres de producto y categoría son estables, si hay fecha y autor, y si hay algo que solo tu empresa podría decir. Lo que falla en la mayoría de piezas se convierte en regla prioritaria; lo que falla una vez se queda en comentario de edición.

Con eso escribe las reglas, cada una con un "así no" y un "así sí" tomados de tus textos y con la forma de comprobarla en menos de un minuto. Luego vienen la estructura por tipo de pieza, la política de fuentes y las preguntas que el redactor tiene que hacer a la empresa antes de escribir, porque sin una opinión o un dato propio la pieza es intercambiable con la de cualquier competidor.

Termina con el checklist, separado en puntos bloqueantes y corregibles, y lo prueba sobre una pieza ya publicada. Si una regla da un resultado ambiguo, se reescribe antes de entregar.

## Un ejemplo

```text
Usa la skill de briefing GEO para el equipo de contenidos.

Te pego nuestro manual de estilo (4 páginas) y el brief que
mandamos a los freelances. Piezas publicadas: dos guías, una
comparativa con alternativas y la página de nuestro servicio
principal, pegadas abajo.

Somos un software de gestión de flotas para empresas de
logística de tamaño medio. Escriben dos personas internas y
tres freelances que no conocen el producto. No hemos medido
qué páginas cita la IA. No queremos fuentes de agregadores
de estadísticas sin estudio original.
```

Lo que devuelve es un resumen de los tres cambios principales frente a tu manual, una tabla con qué pruebas fallan tus piezas y con qué ejemplo literal, el inventario del manual con lo que se mantiene, choca o falta, y la guía para redactores lista para enviar: reglas numeradas con ejemplos, plantillas por tipo de pieza, política de fuentes, preguntas para la empresa y checklist de revisión. Al final, las decisiones que tienes que tomar tú y lo que quedó como suposición.

## Cuándo no usarla

No sirve para arreglar una página concreta. Si quieres reestructurar un texto ya publicado, usa [reescribir una página para ser citada](/skills/reescribir-pagina-citable).

No define el tono de voz de la marca. Si no tienes uno claro, empieza por la [guía de tono de marca B2B](/skills/guia-tono-de-marca-b2b) y vuelve después: esta skill lo respeta, no lo crea.

Tampoco mide si la IA te cita ni decide qué temas publicar. La guía mejora cómo se escribe, pero si nadie busca lo que publicas o tu marca no aparece en las fuentes que consultan los asistentes, el problema está en otro sitio.

Y si escribe una sola persona que ya domina estos criterios, probablemente te basta con el checklist final y no necesitas el documento entero.
