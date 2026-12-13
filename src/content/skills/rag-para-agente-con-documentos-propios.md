---
title: "Cómo hacer un RAG con tus documentos: skill para agentes de IA"
description: "Skill que diseña el RAG de un agente con tus documentos internos: troceado, metadatos, recuperación, citas y pruebas de precisión antes de producción."
nombre: "Montar un RAG con documentos propios"
tema: agentes
pubDate: 2026-12-13
necesita:
  - "Inventario de documentos con ubicación, formato, fecha y dueño"
  - "Para qué es el agente y quién le pregunta"
  - "De 15 a 30 preguntas reales de clientes o del equipo"
  - "Qué documentos están restringidos y para quién"
  - "Con qué herramienta se va a montar, si ya está decidido"
entrega: "El diseño completo del RAG: qué documentos entran, cómo se extrae y trocea cada tipo, el esquema de metadatos, la estrategia de recuperación y de cita, y un juego de prueba con umbrales para darlo por bueno."
herramientas: ["Google Drive", "Notion", "Bases vectoriales", "Exports en PDF"]
preguntas:
  - p: "¿Qué es un RAG y para qué sirve con documentos de empresa?"
    r: "RAG es recuperar antes de generar: el agente busca en tus documentos los fragmentos relevantes para la pregunta y responde solo con ellos. Sirve para que conteste con información de tu empresa, actualizada y citando la fuente, en lugar de con lo que el modelo sabe en general."
  - p: "¿De qué tamaño tienen que ser los trozos de un RAG?"
    r: "No hay un tamaño correcto universal. Lo que mejor funciona es cortar por la estructura del documento (secciones, preguntas, cláusulas), partir de un tamaño razonable y ajustarlo con un juego de preguntas de prueba mirando si las respuestas salen incompletas o con ruido."
  - p: "¿En qué se diferencia de preparar una base de conocimiento para el agente?"
    r: "Preparar la base de conocimiento es reescribir el contenido en fichas limpias de una pregunta. Esta skill diseña la parte técnica que va alrededor: extracción, troceado, metadatos, búsqueda, citas y pruebas. Se pueden usar juntas, primero la base y después el RAG."
  - p: "¿Puedo hacer un RAG solo con PDF exportados?"
    r: "Sí, pero los PDF son el formato que más se rompe al extraer texto: columnas desordenadas, tablas partidas y escaneos sin texto. La skill te pide revisar una muestra extraída de cada tipo antes de trocear nada."
---

Esta skill te dice cómo hacer un RAG con tus documentos para que un agente de IA responda con la información de tu empresa y cite de dónde la saca. Le das el inventario de documentos que tienes en Drive, Notion o PDF, para qué es el agente y las preguntas reales que va a recibir, y te devuelve el diseño completo: qué entra, cómo se trocea, qué metadatos lleva cada trozo, cómo se busca y cómo se prueba antes de ponerlo delante de nadie.

Compensa cuando ya tienes claro que quieres un agente que conteste sobre tu documentación (soporte, comerciales, equipo interno) y estás a punto de subir una carpeta entera a una herramienta esperando que funcione sola.

## Para qué sirve

El fallo habitual de un RAG casero no está en el modelo. Está antes: un PDF a dos columnas que se extrae con las frases mezcladas, una tabla de precios partida por la mitad, dos versiones de la misma política que el agente recupera a la vez y mezcla, o un documento restringido que cualquiera puede acabar viendo en una respuesta.

A mano se suele trocear por tamaño fijo, cargar todos los documentos "por si acaso" y probar con cinco preguntas inventadas que salen bien. El problema aparece semanas después, con preguntas reales, y nadie sabe si falla la búsqueda, el troceado o el prompt.

Con un prompt suelto pasa algo parecido: te devuelve una explicación genérica de qué es un RAG, un tamaño de trozo sacado de algún tutorial y ninguna forma de comprobar si tu montaje funciona.

## Cómo trabaja

Va en el orden en que se rompen las cosas.

Primero criba el inventario: qué documentos entran, cuáles necesitan limpieza, cuáles se quedan fuera y cuáles se bloquean porque contradicen a otro o no tienen dueño. Después revisa la extracción por tipo de fuente, porque si el texto sale roto, todo lo demás da igual.

Con el texto limpio define el troceado por estructura (una sección, una pregunta o una cláusula por trozo) y el contexto que lleva delante cada trozo para entenderse solo. Luego fija los metadatos, con un criterio simple: cada campo existe porque sirve para filtrar o para citar. Los permisos se filtran en la búsqueda, no en el prompt.

Después decide la recuperación: si hace falta búsqueda híbrida porque las preguntas tienen códigos o nombres de producto, qué filtros se aplican antes de buscar, cuántos trozos se recuperan y cuándo el agente tiene que decir que no lo sabe. Termina con el formato de cita y un juego de prueba que mide por separado recuperación, fidelidad, cita y abstención, porque cada fallo se arregla en un sitio distinto.

Si tus documentos están desordenados o se contradicen, conviene pasar antes por la skill de [base de conocimiento lista para un agente](/skills/base-de-conocimiento-para-agente). Y para ampliar el juego de prueba más allá de la recuperación, encaja el [banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente).

## Un ejemplo

```text
Usa la skill para montar un RAG con documentos propios.

Agente de soporte para clientes de un software de gestión
de almacenes. Le preguntan clientes ya activos.

Inventario (pego la tabla):
- Manual de usuario, Google Docs, 120 páginas, editado en octubre
- FAQ de la web, 40 preguntas, Notion
- Condiciones del servicio, PDF firmado, 2025
- Notas de versión de los últimos dos años, Notion
- Tarifas por plan, hoja de cálculo
- Guías de integración para partners, PDF, solo internas

Adjunto 25 preguntas reales sacadas de tickets.
Lo vamos a montar con una plataforma de agentes que ya
tiene base vectorial, aún no sé si admite búsqueda híbrida.
```

La skill devuelve el inventario cribado: por ejemplo, notas de versión antiguas con fecha de caducidad, guías de partners fuera por visibilidad y tarifas enviadas a una herramienta de consulta en lugar de trocearlas. Da la regla de corte de cada documento, el esquema de metadatos con producto, versión y visibilidad, y una recuperación que deja la búsqueda híbrida pendiente de comprobar en la plataforma. Cierra con las 25 preguntas convertidas en juego de prueba, más preguntas sin respuesta para medir la abstención, y los umbrales para aprobar.

## Cuándo no usarla

Si tienes cuatro documentos cortos, probablemente no necesitas un RAG: cabe todo en el contexto del agente y es más fiable pasárselo entero. Tampoco es la herramienta si lo que el agente tiene que consultar son datos vivos (pedidos, estado de una cuenta, cifras del CRM): eso pide una conexión a esos sistemas, no documentos troceados.

No escribe el código ni configura tu plataforma, y no sabe qué admite tu herramienta concreta: lo que dependa de ella lo deja marcado para que lo compruebes. Y no garantiza que el agente no se equivoque; lo que hace es que los errores se vean en las pruebas antes de que los vea un cliente. Si te interesa qué suele torcerse después del arranque, lo cuenta [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia).
