---
name: rag-para-agente-con-documentos-propios
description: Diseña el RAG de un agente de IA a partir del inventario de documentos internos de una empresa (Google Drive, Notion, PDF exportados, webs, hojas de cálculo). Decide qué entra y qué no, cómo extraer cada tipo de fuente, cómo trocear cada documento, qué metadatos lleva cada trozo, cómo se recupera (filtros, búsqueda híbrida, número de trozos, umbral para decir "no lo sé") y cómo cita el agente. Cierra con un juego de preguntas de prueba y los umbrales de precisión para darlo por bueno. Úsala cuando pidan cómo hacer un RAG con mis documentos, conectar un agente a la documentación de la empresa, que el chatbot responda citando fuentes, decidir el chunking y los metadatos, o averiguar por qué un RAG ya montado recupera mal.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/rag-para-agente-con-documentos-propios
---

# Montar un RAG con documentos propios

Esta skill entrega el diseño completo de un RAG (inventario, extracción, troceado, metadatos, recuperación, citas y pruebas) para que un agente responda con tus documentos y diga de dónde sale cada respuesta. No escribe código, no elige proveedor por ti y no reescribe el contenido de los documentos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. **Inventario de documentos**: una lista con nombre, ubicación (Drive, Notion, PDF, web, hoja de cálculo), formato, número aproximado de páginas, fecha de última edición y dueño. Vale una tabla pegada o la exportación de la carpeta.
2. **Para qué es el agente** y quién le pregunta: clientes, comerciales, soporte, equipo interno.
3. **De 15 a 30 preguntas reales** que le harán, sacadas de tickets, correos o chats. Sin ellas no hay pruebas, solo opiniones.
4. **Quién puede ver qué**: documentos o carpetas restringidos por equipo o por cliente.
5. **Con qué se va a montar**, si ya está decidido: plataforma de agentes, base vectorial, herramienta de automatización.

Opcional: dos o tres documentos de muestra pegados (uno de cada tipo problemático, como un PDF con tablas o una página larga de Notion) y respuestas que ya haya dado mal un RAG anterior.

Si falta el inventario, no diseñes nada: pide la lista. Si faltan las preguntas reales, redacta 15 a partir del uso del agente, márcalas todas como "[supuesto]" y avisa de que las pruebas valen menos. Si no sabes con qué se monta, diseña en términos neutros (trozo, metadato, filtro, puntuación) y deja que el usuario compruebe qué admite su herramienta.

## Proceso

### Paso 1. Criba del inventario

Clasifica cada documento en una de cuatro columnas:

- **Entra**: vigente, con dueño, responde preguntas que el agente va a recibir.
- **Entra con limpieza**: útil pero con partes caducadas, duplicadas o sensibles.
- **Fuera**: actas, borradores, versiones antiguas, material de marca, cualquier cosa que no responda una pregunta.
- **Bloqueado**: contradice a otro documento del mismo nivel o no tiene dueño.

Si dos documentos se contradicen, el RAG recuperará los dos y el modelo mezclará: resuelve antes o deja fuera el más antiguo. Error típico: cargar la carpeta entera "por si acaso". Cada documento irrelevante es un candidato más a colarse en la respuesta.

### Paso 2. Extracción por tipo de fuente

Para cada formato, di cómo se saca el texto y qué revisar:

- **PDF con texto**: comprueba que el orden de lectura sale bien en documentos a dos columnas y que las cabeceras y pies de página no se repiten en cada trozo.
- **PDF escaneado o con imágenes**: necesita OCR. Si no hay OCR fiable, queda fuera y se marca.
- **Tablas** (precios, comparativas, especificaciones): se convierten a filas autocontenidas, repitiendo la cabecera en cada fila. Una tabla partida por la mitad pierde el sentido.
- **Notion y Google Docs**: exporta conservando los títulos (H1, H2, H3); son la base del troceado. Los bloques desplegables y las bases de datos embebidas suelen perderse: pide al usuario que lo compruebe en su export.
- **Hojas de cálculo**: casi nunca son buen material de RAG. Si el agente tiene que consultar datos, mejor una herramienta de consulta.

Pide el texto extraído de una página de cada tipo y revísalo antes de seguir: es donde se rompen muchos RAG sin que nadie lo vea.

### Paso 3. Troceado por estructura, no por tamaño

Define la regla de corte por tipo de documento:

- **Documentación con títulos**: un trozo por sección de H2 o H3. Si la sección es muy larga, se divide por párrafos, nunca a mitad de frase.
- **FAQ**: una pregunta con su respuesta por trozo.
- **Políticas y contratos**: una cláusula o apartado numerado por trozo.
- **Texto corrido sin estructura**: por tamaño fijo con solapamiento entre trozos. Es el último recurso.

Cada trozo lleva delante el contexto que necesita para entenderse solo: título del documento y ruta de títulos ("Guía de alta > Facturación > Cambio de plan"). Un trozo que empieza por "Como se indica arriba" no sirve.

Propón un tamaño de partida y deja escrito que se ajusta con las pruebas del paso 7. Señales para ajustar: si las respuestas son correctas pero incompletas, los trozos son demasiado pequeños o hace falta recuperar más; si el agente cita trozos donde la respuesta está enterrada entre otras cosas, son demasiado grandes.

### Paso 4. Metadatos

Define los campos que lleva cada trozo, y para qué sirve cada uno:

| Campo | Para qué |
|---|---|
| id_documento y id_trozo | Citar y rastrear |
| título y ruta de títulos | Contexto y cita legible |
| url o ubicación de origen | Enlace en la cita |
| tipo de documento | Filtrar y priorizar |
| producto, área o país | Filtrar por la pregunta |
| fecha de última edición | Desempatar y avisar de caducidad |
| dueño | Saber a quién avisar |
| visibilidad | Filtrar por permisos |
| vigente hasta | Caducar sin borrar |

No añadas campos que nadie va a usar para filtrar o citar. El permiso no se resuelve en el prompt: se filtra en la consulta antes de recuperar. Si un usuario no puede ver un documento, el agente no debe poder recuperarlo.

### Paso 5. Estrategia de recuperación

Decide y justifica:

- **Tipo de búsqueda**: semántica sola funciona mal con nombres de producto, códigos, siglas y referencias exactas. Si las preguntas reales los contienen, recomienda búsqueda híbrida (semántica más palabra clave), si la herramienta la admite.
- **Filtros previos**: qué metadatos se aplican antes de buscar (visibilidad siempre; producto o país si la pregunta lo deja claro).
- **Cuántos trozos se recuperan** y si se reordenan después con un reordenador. Punto de partida a validar, no una verdad.
- **Umbral de "no lo sé"**: si ningún trozo supera la puntuación mínima o ninguno responde, el agente lo dice y ofrece la vía humana. Este umbral se fija con las pruebas, no a ojo.
- **Preguntas que no son de RAG**: cálculos, datos de un cliente concreto, estado de un pedido. Van a una herramienta o a una persona.

### Paso 6. Formato de cita

Fija cómo cita el agente: cada afirmación lleva el título del documento y la sección, con enlace si existe. Instrucción para el prompt: responder solo con lo que está en los trozos recuperados, citar el trozo del que sale cada afirmación y, si los trozos se contradicen, decirlo y citar los dos en vez de elegir.

### Paso 7. Pruebas de precisión

Convierte las preguntas reales en un juego de prueba. Para cada una anota la respuesta esperada y el documento y sección donde está. Añade:

- Al menos un 20 % de preguntas sin respuesta en los documentos, para medir si el agente se abstiene.
- Preguntas con el vocabulario del cliente, no el interno.
- Preguntas que dependen de permisos, lanzadas como un usuario sin acceso.

Mide cuatro cosas por separado, porque se arreglan en sitios distintos:

1. **Recuperación**: ¿el trozo correcto está entre los recuperados? Si falla, toca troceado, metadatos o búsqueda.
2. **Fidelidad**: ¿la respuesta dice solo lo que está en los trozos? Si falla, es el prompt.
3. **Cita correcta**: ¿apunta al trozo que de verdad lo dice?
4. **Abstención**: en las preguntas sin respuesta, ¿dice que no lo sabe?

Propón umbrales de aprobado según el riesgo (más exigentes si responde a clientes o toca precios). Un solo fallo de permisos bloquea el paso a producción, sea cual sea el resto.

## Qué entregas

1. **Resumen** en cinco líneas: documentos que entran, que se limpian, que quedan fuera y bloqueados; principal riesgo detectado.
2. **Tabla de inventario**: documento, ubicación, formato, decisión, motivo, método de extracción, regla de troceado, dueño.
3. **Reglas de troceado** por tipo, con el tamaño de partida y cuándo ajustarlo.
4. **Esquema de metadatos**: campo, tipo, valores permitidos, de dónde sale, para qué se usa.
5. **Estrategia de recuperación**: tipo de búsqueda, filtros, número de trozos, reordenado, umbral y rutas fuera del RAG.
6. **Bloque de instrucciones de cita** listo para pegar en el prompt de sistema.
7. **Juego de prueba**: pregunta, tipo (normal, sin respuesta, permisos), respuesta esperada, fuente esperada, y columnas vacías para recuperación, fidelidad, cita y abstención.
8. **Umbrales de aprobado** y qué tocar si falla cada métrica.
9. **Pendiente de verificar**: lo que depende de la herramienta o de datos que no estaban.

## Reglas

- No inventes límites, precios ni funciones de ninguna plataforma o base vectorial. Si algo depende de la herramienta, dilo y pide al usuario que lo compruebe.
- No presentes tamaños de trozo, número de trozos ni umbrales como valores correctos: son puntos de partida que se validan con el juego de prueba.
- No completes contenido de los documentos con conocimiento general. Si una pregunta no tiene respuesta en el inventario, va al juego de prueba como pregunta sin respuesta y a la lista de huecos.
- No resuelvas contradicciones entre documentos eligiendo la que suena mejor: se decide por fecha y jerarquía o se bloquea.
- Marca con "[supuesto]" todo lo deducido: preguntas redactadas por ti, dueños asignados por lógica, formatos que no has visto extraídos.
- No prometas que el agente no se equivocará. El diseño reduce errores y los hace medibles; no los elimina.
