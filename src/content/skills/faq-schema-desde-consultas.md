---
title: "Cómo crear preguntas frecuentes para SEO: skill de FAQ y schema"
description: "Cómo crear preguntas frecuentes para SEO: una skill que saca las preguntas reales de Search Console y de ventas y redacta el bloque con su schema."
nombre: "FAQ y schema desde consultas reales"
tema: seo
pubDate: 2026-12-09
necesita:
  - "Export de consultas de Search Console"
  - "La URL destino y su texto actual"
  - "Notas de ventas, objeciones y tickets de soporte"
  - "Qué vende la empresa y a quién"
  - "Precios, plazos y requisitos con los que se responde"
entrega: "El bloque de preguntas frecuentes de una página concreta, con cada respuesta redactada y su marcado FAQPage, más la tabla de qué pregunta sale de qué consulta y qué se manda a otra URL."
herramientas: ["Google Search Console", "Notas de ventas", "schema.org", "JSON-LD"]
preguntas:
  - p: "¿De dónde saca las preguntas la skill?"
    r: "De dos sitios, y solo de esos dos: tu export de consultas de Search Console y las notas de ventas, soporte o chat que le pases. No añade preguntas genéricas de relleno, y cada una queda trazada a su origen."
  - p: "¿Cuántas preguntas conviene poner en una página?"
    r: "La skill deja entre 5 y 10 por página. Pasado ese número el bloque se convierte en un vertedero, las preguntas que de verdad bloquean la decisión quedan enterradas y nadie las lee."
  - p: "¿El schema FAQPage sirve para salir en Google con los desplegables?"
    r: "La skill no lo promete. Las condiciones de los resultados enriquecidos cambian con el tiempo y por país, así que te manda a comprobarlo en la documentación oficial. Lo que sí hace el marcado es dejar cada pregunta y su respuesta sin ambigüedad para quien las lea."
  - p: "¿Vale si no tengo acceso a Search Console?"
    r: "Sí, trabajando solo con las notas de ventas, y te avisa de la limitación. Perderás la señal de volumen, pero las preguntas de ventas suelen ser las más cercanas a la decisión de compra."
---

Esta skill convierte las preguntas que ya te hacen, en el buscador y en las llamadas, en el bloque de preguntas frecuentes de una página concreta, con cada respuesta escrita y su marcado FAQPage. Cruza tu export de consultas de Search Console con las notas de ventas, agrupa lo que es la misma duda, decide a qué URL va cada pregunta y redacta las respuestas.

Compensa cuando una página tiene tráfico y dudas sin resolver: ves impresiones para preguntas que nadie responde dentro, o el equipo comercial repite la misma explicación en cada llamada.

## Para qué sirve

El bloque de preguntas frecuentes es la parte de la web que más se escribe a ojo. Alguien se sienta diez minutos, imagina qué preguntaría un cliente y suelta seis preguntas que no ha hecho nadie. Suelen ser las cómodas: qué es, cómo funciona, por qué elegirnos. Las que de verdad frenan una compra, el precio, los plazos, quién mantiene esto después, el contrato, no aparecen o se responden con un "contáctanos".

Con un prompt suelto el resultado es peor, porque suena mejor. El asistente genera diez preguntas plausibles, se inventa los plazos y las cifras que no le has dado, y luego envuelve todo en un JSON-LD impecable. Queda una página válida para el validador y falsa para quien la lee.

El otro fallo clásico es de reparto: la misma pregunta respondida en tres páginas distintas. En vez de una respuesta buena, tienes tres medias respuestas compitiendo entre ellas.

## Cómo trabaja

El orden va de los datos al texto, y del texto al marcado.

Primero separa en el export lo que es una pregunta, sin filtrar por el signo de interrogación, que casi nunca está: busca interrogativos, fórmulas de duda y patrones de pregunta implícita como "precio de" o "requisitos". Después extrae las preguntas de las notas de ventas con la formulación literal del cliente y cuenta cuántas veces se repiten. Una duda que sale en tres llamadas pesa más que una consulta con volumen y cero intención de compra.

Luego agrupa: varias consultas que piden la misma respuesta son una pregunta, no cuatro. Y decide destino, que es el paso que casi todo el mundo se salta. Cada pregunta va al bloque de FAQ, al cuerpo de la página como H2 si necesita doscientas palabras, o a una página propia si tiene intención distinta. Si dos URLs ya reciben impresiones por la misma consulta, lo que toca antes es resolver la [canibalización con Search Console](/skills/canibalizacion-search-console).

Solo al final escribe las respuestas, con la respuesta en la primera frase y entre 40 y 90 palabras, y genera el `FAQPage` con el texto idéntico al visible. Ese criterio de bloque autosuficiente es el mismo que hace falta para [que la IA pueda citarte](/blog/escribir-para-que-la-ia-te-cite).

## Un ejemplo

```text
Usa la skill de FAQ y schema desde consultas reales.

Te paso el CSV de consultas de Search Console de los últimos
12 meses y el export filtrado por /servicios/implantacion-crm,
que es la página que quiero trabajar. Debajo te pego su texto
actual con los encabezados.

También te pego, en bruto, las preguntas que anotamos en las
últimas 20 llamadas comerciales. Nuestro precio de implantación
es un rango público, los plazos dependen del número de usuarios.
```

Lo que devuelve es la tabla de preguntas con su origen y sus cifras, el bloque de preguntas frecuentes redactado y ordenado, el JSON-LD de FAQPage con el mismo texto, las preguntas descartadas con su motivo, las respuestas que dependen de un dato que falta y la lista de consultas para comparar más adelante.

## Cuándo no usarla

Si no tienes ni export ni notas de ventas, no hay materia prima: lo que saldrá son preguntas inventadas con buena redacción. Si la página es un titular y un formulario, el problema no es la FAQ, es que no hay contenido. Y si lo que buscas es marcar toda la web con datos estructurados, esto solo cubre las preguntas de una página: para el resto va mejor el [schema markup orientado a respuestas IA](/skills/schema-para-respuestas-ia).
