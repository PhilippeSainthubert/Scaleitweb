---
name: plan-keywords-google-ads-b2b
description: Convierte un listado de servicios, sus páginas de destino y un export del Planificador de palabras clave en el mapa de keywords de una cuenta de Google Ads B2B, con cada keyword asignada a campaña, grupo y landing, su concordancia recomendada, volumen, intención y prioridad de puja. Descarta lo que no compra, marca las keywords sin página que las responda y deja las negativas iniciales. Úsala cuando pidan elegir palabras clave para Google Ads, qué keywords meter en una campaña B2B, qué concordancia usar, montar las keywords de una cuenta nueva o ampliar una campaña con un export del Planificador.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-keywords-google-ads-b2b
---

# Plan de keywords y concordancias para B2B

Esta skill entrega un mapa de keywords listo para subir a Google Ads: qué keyword va en qué campaña y grupo, con qué concordancia, hacia qué landing y con qué prioridad de puja. No escribe los anuncios, no fija el CPA objetivo ni reestructura una cuenta que ya tiene historial.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

1. Listado de servicios o productos que se quieren anunciar, con una línea de qué incluye cada uno y para quién es.
2. La URL de la página de destino de cada servicio.
3. El export del Planificador de palabras clave (CSV o pegado), con las columnas que traiga: keyword, búsquedas mensuales medias, competencia y rangos de puja.
4. País, idioma y zona en la que se vende.
5. Presupuesto mensual aproximado para Search.
6. Qué cuenta como conversión buena (demo, presupuesto, llamada) y si la cuenta ya registra conversiones fiables.

Opcional y muy útil: lo que no vendes aunque se parezca, nombres de competidores, ticket medio, export de consultas de Search Console de los últimos meses y, si la cuenta ya existe, el informe de términos de búsqueda.

Si falta el export del Planificador, puedes proponer keywords semilla a partir de los servicios, pero sin volumen: la columna queda como "sin dato". Si faltan las landings, el mapa se hace igual y cada keyword queda en "hueco de landing". Nunca rellenes volúmenes de memoria.

## Proceso

### Paso 1. Limpiar el export antes de leerlo

- Normaliza: minúsculas, sin espacios dobles, variantes con y sin tilde agrupadas. Une singulares y plurales en una sola fila y quédate con la forma de más volumen.
- No borres las keywords de volumen bajo o sin dato. En B2B muchas búsquedas que acaban en venta tienen poco volumen o aparecen como rango. Se descartan por intención, no por volumen.
- Si el export da rangos en vez de cifras, trabaja con el rango y dilo en la entrega. No conviertas un rango en un número exacto.

### Paso 2. Descartar lo que no compra

Elimina antes de clasificar, y guarda cada descarte con su motivo:

- Empleo: "trabajo", "oferta", "sueldo", "prácticas", "curso de".
- Formación y académico: "qué es", "apuntes", "TFG", "máster".
- Particulares o B2C cuando se vende a empresas: "para casa", "barato", versiones domésticas.
- Gratis y descargas sin intención de compra: "gratis", "plantilla", "pdf". Ojo con "prueba gratis" o "demo" en software: esas sí son comerciales.
- Servicios que no se venden según la lista del usuario.
- Marca propia y competidores: no se descartan, se apartan a un bloque aparte. Pujar por ellos es otra decisión.

Error típico: descartar por palabra suelta. "Precio" en "precio de una auditoría de seguridad" es la keyword más valiosa de la lista.

### Paso 3. Clasificar intención

Para cada keyword que queda:

- **Contratación**: busca proveedor o producto. Señales: "empresa de", "agencia", "proveedor", "software para", "servicio de", "precio", "presupuesto", "contratar", ciudad.
- **Solución**: describe el problema y busca cómo resolverlo. "Reducir paradas de máquina", "automatizar facturas de proveedores".
- **Comparación**: "mejor", "alternativas", "vs", "comparativa".
- **Informacional**: aprende sobre el tema sin intención de comprar todavía.

Puntúa la relación con la venta de 1 a 3. Contratación es 3, comparación y solución suelen ser 2, informacional es 1. Si una keyword de nivel 1 es lo único con volumen en un servicio, avísalo: ese servicio quizá no tiene demanda en buscadores y paid no lo va a crear.

### Paso 4. Asignar servicio, grupo y landing

- Una campaña por servicio o por línea de negocio que tenga presupuesto propio. Si el presupuesto no da para varias, agrupa servicios en una campaña y sepáralos por grupo.
- Un grupo por tema que comparta el mismo anuncio. Si dos keywords pedirían titulares distintos, van en grupos distintos.
- Cada grupo apunta a la landing que responde exactamente esa búsqueda. Si la única opción es la home o una página genérica, marca "hueco de landing" y no la des por buena.
- Ninguna keyword aparece en dos grupos. Si encaja en dos, decide por la landing que mejor responde.

### Paso 5. Elegir concordancia

Criterio por keyword, no por cuenta:

- **Exacta**: keywords de contratación con nivel 3, sobre todo si el presupuesto es corto o la keyword tiene CPC alto. Controlas qué pagas.
- **Frase**: núcleos de servicio que admiten muchas variantes útiles ("software de mantenimiento" + sector, + tamaño, + ciudad). Recoge la cola larga que el Planificador no muestra.
- **Amplia**: solo si se cumplen tres condiciones a la vez: la cuenta registra conversiones fiables que la puja automática pueda usar, hay negativas desde el primer día y la landing es específica. Si falla una, no recomiendes amplia y explica cuál falla.

La forma exacta en que cada concordancia empareja consultas la cambia Google con el tiempo: indica al usuario que la compruebe en la ayuda oficial de Google Ads antes de lanzar, y no la describas con más detalle del que puedas sostener.

Error típico: meter la misma keyword en exacta, frase y amplia en el mismo grupo "para cubrir todo". Elige una.

### Paso 6. Prioridad de puja

Asigna una prioridad por keyword:

- **A**: contratación, encaje total con un servicio, landing específica. Recibe presupuesto primero.
- **B**: solución o comparación con landing adecuada, o contratación con encaje parcial.
- **C**: se lanza solo si sobra presupuesto tras cubrir A y B.
- **No pujar ahora**: informacional, sin landing o con CPC estimado que el presupuesto no sostiene.

Comprueba si el presupuesto alcanza. Como criterio orientativo, divide el presupuesto diario de cada campaña entre el extremo alto del rango de puja de sus keywords A: si salen muy pocos clics al día, recorta keywords o campañas en lugar de repartir poco entre muchas. Dilo con números del propio export y marca que es una estimación.

### Paso 7. Cruzar con Search Console, si lo hay

- Consultas comerciales con impresiones en Search Console que no salen en el Planificador: añádelas como candidatas, porque el Planificador se queda corto en nichos B2B.
- Consultas donde la web ya posiciona arriba en orgánico: no las elimines del plan por eso, pero márcalas para medir si paid suma conversiones o solo las desplaza.

### Paso 8. Negativas iniciales

Convierte los descartes del paso 2 en una lista de negativas inicial: el término, su concordancia y si va a nivel de cuenta o de campaña. Antes de proponer una negativa en frase o amplia, revisa que no bloquee ninguna keyword del propio mapa. Añade negativas cruzadas entre grupos solo cuando dos grupos puedan disputarse la misma consulta.

## Qué entregas

1. **Resumen** en cinco líneas: campañas propuestas, número de keywords por prioridad, presupuesto que necesitan las A según el export, huecos de landing y la principal advertencia.
2. **Mapa de keywords**, una tabla con estas columnas: Campaña | Grupo | Keyword | Concordancia | Búsquedas mensuales (del export) | Rango de puja | Intención | Relación con la venta (1-3) | Prioridad | Landing | Nota.
3. **Huecos de landing**: keywords con demanda y sin página que las responda, con qué debería contener esa página en una línea.
4. **Marca y competencia**: las keywords apartadas, sin recomendación de puja salvo que el usuario la pida.
5. **Descartes**: keyword y motivo, agrupados por categoría.
6. **Negativas iniciales**: término, concordancia, nivel.
7. **Pendiente de verificar**: volúmenes en rango, supuestos sobre el servicio, concordancias que dependen de la configuración real de la cuenta.

## Reglas

- No inventes volúmenes, CPC ni competencia. Si no están en el export, la celda dice "sin dato".
- Presenta los volúmenes y pujas del Planificador como estimaciones, no como tráfico garantizado.
- No prometas clics, leads ni coste por lead.
- No envíes keywords de contratación a la home por falta de landing: márcalo como hueco.
- Todo lo que sea suposición (qué incluye un servicio, si una keyword es comercial en ese sector) va marcado como "supuesto" en la columna Nota.
- Si la lista entera de un servicio es informacional o de volumen nulo, dilo claramente en el resumen en lugar de rellenar el mapa.
