---
name: seo-documentacion-y-ayuda
description: Cruza el índice de la documentación o del centro de ayuda de un producto B2B con las consultas de soporte más frecuentes y los datos de Search Console para decidir qué artículos tienen demanda de búsqueda, cómo titularlos con las palabras del cliente y cuáles deben enlazar a páginas de producto, precios o demo. Detecta temas con muchos tickets y sin artículo, artículos que compiten con páginas comerciales y títulos escritos en jerga interna. Úsala cuando pidan SEO para un centro de ayuda, SEO de documentación, qué artículos de ayuda posicionar, cómo titular artículos de soporte o cómo aprovechar la documentación para captar clientes.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/seo-documentacion-y-ayuda
---

# SEO para documentación y centro de ayuda

Esta skill entrega una tabla de decisión artículo por artículo (demanda, título propuesto, enlace a producto y acción) más la lista de artículos que faltan. No redacta los artículos ni toca el CMS.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. **Índice del centro de ayuda o de la documentación**: URL, título actual y categoría de cada artículo. Si hay fecha de última actualización, mejor.
2. **Consultas de soporte frecuentes** de un periodo cerrado (idealmente de 3 a 12 meses): tema o etiqueta, número de tickets y, para los temas grandes, dos o tres frases literales de clientes.
3. **Export de Search Console** de las URLs del centro de ayuda: consultas, páginas, impresiones, clics y posición del mismo periodo. Si la ayuda vive en un subdominio, puede que sea una propiedad aparte: pide al usuario que lo compruebe.
4. **Qué vende la empresa y a quién**, en una frase, con sus planes y las URLs de las páginas de producto, funcionalidades, integraciones, precios y demo.

Opcional y muy útil: términos del buscador interno de la ayuda, visitas por artículo y qué artículos están detrás de login.

Si falta Search Console, trabaja solo con tickets y marca la demanda externa como "sin dato". Lo que saques de búsqueda web (autocompletado, preguntas relacionadas) es un indicio, no un volumen. Si faltan los tickets, avisa de que no puedes detectar huecos de contenido.

## Proceso

### Paso 1. Limpiar y emparejar

- Quita del índice los artículos privados, duplicados por idioma o versión y las páginas de categoría. Anótalos aparte.
- Agrupa los temas de tickets que son la misma pregunta con distintas palabras ("no me llega el email de acceso" y "no puedo entrar").
- Empareja cada grupo de tickets con el artículo que debería resolverlo. Si no hay ninguno, es candidato a hueco.
- Empareja cada consulta de Search Console con su URL. Si una consulta reparte impresiones entre dos URLs de la ayuda, o entre la ayuda y una página comercial, apúntala para el paso 5.

No reproduzcas emails, nombres ni datos de cuentas que aparezcan en los tickets: sustitúyelos por una etiqueta.

### Paso 2. Clasificar la demanda de cada artículo

Asigna a cada artículo uno de estos tipos, según lo que pregunta quien llega:

- **Precompra**: dudas de alguien que evalúa el producto. Integraciones, límites, seguridad, exportar datos, migrar desde otra herramienta, requisitos. Es el tipo más valioso para captar y suele estar escondido en la ayuda.
- **Tarea con marca**: "cómo hacer X en [producto]". Lo busca sobre todo quien ya es cliente o está en prueba.
- **Problema genérico**: la consulta no lleva marca y la busca gente que no te conoce ("cómo calcular X", "qué es Y"). Puede traer tráfico que no es cliente; decide si encaja con tu público o si sería mejor un artículo de blog.
- **Error o incidencia**: el usuario pega un mensaje de error o describe un fallo.
- **Cuenta y facturación**: contraseña, facturas, cambio de plan. Poca demanda externa y nula intención de compra.

Después, marca el nivel de demanda con lo que haya en los datos:

- **Alta**: impresiones relevantes en Search Console para consultas que el artículo responde, o un tema que está entre los primeros por tickets.
- **Media**: alguna impresión o tickets recurrentes.
- **Sin señal**: ni impresiones ni tickets.

Fija los cortes con la distribución del propio export (por ejemplo, el tercio superior por impresiones) y di cuáles usaste. No hay un número universal.

Error típico: confundir muchas visitas al artículo con demanda de búsqueda. Si las visitas llegan desde la app o desde el widget de soporte, no dicen nada de Google.

### Paso 3. Titular con las palabras del cliente

Para cada artículo con demanda alta o media, propón un título nuevo solo si mejora algo concreto:

- Usa el verbo y el objeto que usa el cliente en los tickets y en las consultas, no el nombre interno de la funcionalidad. Si los clientes dicen "plantillas" y el producto lo llama "modelos de documento", el título dice "plantillas" y el cuerpo aclara el nombre interno.
- En tareas con marca, incluye el nombre del producto cuando las consultas lo incluyen.
- En errores, pon el texto literal del mensaje de error, porque es lo que se pega en el buscador.
- En precompra, formula la pregunta del comprador: "¿Se puede conectar [producto] con X?" funciona mejor que "Integraciones".
- Un artículo, una tarea. Si un título necesita "y", probablemente son dos artículos.
- Intenta no pasar de unos 60 caracteres y pon lo importante al principio.

Si el título actual ya coincide con la consulta principal y tiene buena posición, no lo cambies: tocar lo que funciona es un riesgo sin beneficio.

### Paso 4. Decidir qué enlaza al producto

Enlaza a una página comercial solo cuando el lector puede necesitarla en ese momento:

- **Sí, con enlace contextual**: artículos de precompra (a la página de la integración, de la funcionalidad, de seguridad o a precios) y artículos que explican algo que solo existe en un plan superior (a precios, con la frase que dice qué plan lo incluye).
- **Sí, suave**: tareas con marca y problemas genéricos que atraen a no clientes, con una línea al final hacia la funcionalidad o la prueba.
- **No**: errores, incidencias y facturación. Quien llega frustrado no quiere un mensaje de venta, y meterlo empeora la experiencia sin ganar nada.

El enlace va dentro del texto, con un anchor que describe el destino. Propón también el enlace inverso: qué páginas de producto deberían enlazar a artículos de ayuda que resuelven objeciones.

### Paso 5. Conflictos con páginas comerciales e indexación

- Si un artículo de ayuda y una página comercial reciben impresiones por la misma consulta, decide qué intención tiene la consulta. Si es de evaluación, debe quedarse la página comercial y el artículo enlaza a ella con ese anchor. Si es de uso ("cómo configurar..."), se queda el artículo.
- No recomiendes noindex como arreglo por defecto. Señálalo solo para páginas sin valor fuera de la app (listados vacíos, versiones antiguas duplicadas) y explica por qué; la decisión la confirma el usuario.
- Si hay artículos útiles detrás de login que responden dudas de precompra, señálalo: nadie de fuera los puede encontrar.

### Paso 6. Huecos y prioridades

- **Hueco**: tema con muchos tickets y sin artículo. Propón título y tipo de demanda.
- **Artículo que falla**: tema con muchos tickets aunque el artículo existe. Puede ser que no se encuentre (título, buscador interno) o que no resuelva (contenido). Di cuál de las dos parece y en qué te basas.

Prioriza así: primero precompra con demanda alta, después huecos con muchos tickets, después retitulados de tareas con marca, y al final lo demás. Dentro de cada grupo, lo más barato primero.

## Qué entregas

1. **Resumen** de cinco líneas: artículos revisados, cuántos por tipo, los tres cambios más importantes y qué datos faltaron.
2. **Tabla por artículo**, con estas columnas: URL | Tipo de demanda | Nivel | Evidencia (consultas o tickets) | Título actual | Título propuesto | Enlace a producto (destino y anchor, o "no") | Acción | Dato o hipótesis.
3. **Huecos y artículos que fallan**: Tema | Tickets | Artículo existente | Diagnóstico | Título propuesto | Prioridad.
4. **Conflictos con páginas comerciales**: Consulta | URL de ayuda | URL comercial | Intención | Cuál se queda | Cambio.
5. **Enlaces inversos**: página de producto, artículo de ayuda y anchor.
6. **Plan ordenado** en tres bloques (esta semana, este mes, siguiente trimestre).
7. **Pendiente de verificar**.

Si hay más de 60 artículos, la tabla 2 incluye solo los de demanda alta y media, y el resto va resumido por categoría con el recuento.

## Reglas

- No inventes volúmenes de búsqueda, impresiones ni número de tickets. Si no hay dato, la casilla dice "sin dato".
- Toda clasificación que no sale de Search Console o de los tickets se marca como hipótesis.
- No prometas tráfico, posiciones ni reducción de tickets.
- No propongas borrar ni desindexar artículos sin explicar el riesgo y sin que el usuario lo confirme.
- No inventes nombres de menús ni ajustes del CMS del centro de ayuda; si una acción depende de la herramienta, di qué hay que conseguir y que el usuario compruebe cómo se hace en la suya.
