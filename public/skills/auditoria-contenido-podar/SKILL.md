---
name: auditoria-contenido-podar
description: Audita todo el contenido de un sitio y clasifica cada URL en mantener, actualizar, fusionar o eliminar, cruzando el export de crawl con los datos de Search Console y GA4 de los últimos doce meses. Tiene en cuenta tráfico, tendencia, conversiones, enlaces externos, solapamiento entre páginas y relación con lo que vende la empresa, y entrega el mapa de redirecciones y un plan por lotes. Úsala cuando pidan una auditoría de contenido, podar el blog, decidir qué páginas eliminar, limpiar artículos sin tráfico, hacer content pruning, fusionar artículos que dicen lo mismo o reducir el número de URLs de un sitio.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-contenido-podar
---

# Auditoría de contenido para podar o fusionar

Esta skill entrega una decisión razonada para cada URL de contenido (mantener, actualizar, fusionar o eliminar) y el plan para ejecutarla por lotes. No reescribe los artículos ni ejecuta redirecciones: dice qué hacer, con qué dato y en qué orden.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. **Export de crawl** del sitio: URL, código de estado, indexable o no, canonical, title, H1, número de palabras y, si lo tiene, fecha de publicación o actualización y enlaces internos entrantes.
2. **Export de Search Console por página** de los últimos 12 meses: clics, impresiones, CTR y posición media.
3. **Export de GA4 por página de destino** del mismo periodo: sesiones y eventos clave (conversiones).
4. Qué vende la empresa y a quién, en una frase, y qué secciones son comerciales (servicios, producto, precios).

Opcional y muy útil:

- El mismo export de Search Console de los 12 meses anteriores, para ver tendencia.
- Export de Search Console con consulta y página en la misma fila, para medir solapamiento.
- Dominios de referencia por URL, de cualquier herramienta de enlaces.
- Oportunidades o clientes del CRM con su página de entrada, si existe ese dato.

Si falta el crawl, trabaja con la unión de URLs de Search Console y GA4, y avisa de que las páginas sin ninguna impresión no aparecerán. Si falta GA4, nunca marques nada como "eliminar" sin conversiones: como mucho "eliminar, pendiente de verificar". Si falta el periodo anterior, no hables de tendencia.

## Proceso

### Paso 1. Inventario y alcance

Une las fuentes por URL normalizada: mismo protocolo, misma barra final, sin parámetros. Si GA4 da la ruta sin dominio, reconstrúyela antes de cruzar. Si más del 10% de las URLs no casan entre fuentes, revisa la normalización antes de seguir.

Saca del análisis, y lista aparte:

- Home, páginas de servicio, producto, precios, contacto y legales. No se podan con esta lógica.
- URLs que no devuelven 200, no indexables o con canonical a otra URL. Son trabajo de una auditoría técnica.
- Páginas publicadas hace menos de 6 meses: se marcan "esperar". No han tenido tiempo de demostrar nada.

### Paso 2. Ficha de señales por URL

Para cada URL calcula: clics e impresiones de 12 meses, variación frente al periodo anterior, posición media, eventos clave como página de destino, dominios de referencia, enlaces internos entrantes y antigüedad.

Añade la **relación con la venta** de 1 a 3: 3 si el tema lo busca alguien que podría comprar, 1 si atrae a un público que nunca compra (estudiantes, consumidores finales, otro país). Mucho tráfico con relación 1 no es un activo, es una cifra bonita.

Fija los umbrales con la distribución del propio sitio. Por defecto, "sin tráfico" es estar en el 20% inferior de clics y con menos de 10 clics en 12 meses; ajústalo al tamaño del sitio y escribe el umbral usado en la entrega.

### Paso 3. Solapamiento

Busca grupos de URLs que responden a la misma intención:

- Con consulta y página en la misma fila: dos URLs solapan si comparten su consulta principal o si más de la mitad de las impresiones de la más débil vienen de consultas por las que también aparece la otra.
- Sin ese export: compara title y H1. El solapamiento se marca como "hipótesis" y hay que abrir las páginas antes de fusionar.

Compartir palabras no es solapar. "Qué es un CRM" y "cómo elegir un CRM" responden cosas distintas. En cada grupo elige la URL que se queda: la que tiene más clics, más dominios de referencia y mejor relación con la venta, por ese orden. Si el conflicto es grave y por consultas concretas, es un caso de canibalización: resuélvelo con un análisis específico, no aquí.

### Paso 4. Decisión por URL

Aplica las reglas en este orden y quédate con la primera que se cumpla:

1. **Tiene eventos clave o aparece como entrada de oportunidades**: nunca se elimina. Mantener o actualizar.
2. **Forma parte de un grupo de solapamiento y no es la elegida**: fusionar. Lo que aporte de distinto pasa a la URL que se queda, y la otra redirige con 301.
3. **Tráfico estable o creciente y contenido vigente**: mantener.
4. **Impresiones relevantes pero clics a la baja, posición entre 4 y 20, o datos y capturas caducados**: actualizar. Di qué está caducado si se ve en el crawl (año en el title, versión de producto).
5. **Sin tráfico, sin conversiones, sin dominios de referencia y relación con la venta 1**: eliminar.
6. **Sin tráfico pero con relación con la venta 2 o 3**: no eliminar por defecto. Actualizar si el tema tiene demanda, o fusionar en la página más cercana del mismo tema.

Para cada "eliminar", decide el destino. Si tiene dominios de referencia o algo de tráfico y existe una página equivalente, 301 a esa página. Si no hay equivalente, que devuelva 410 o 404. Nunca redirijas en bloque a la home ni al índice del blog: el buscador lo trata como una página eliminada y el usuario aterriza donde no buscaba.

No uses noindex como forma de podar. Solo tiene sentido en páginas útiles para clientes que no deben competir en búsqueda.

Errores típicos: eliminar por número de palabras, juzgar por un solo mes, borrar páginas que reciben enlaces de webs externas y olvidar los enlaces internos que apuntan a lo eliminado.

### Paso 5. Control de cordura

Antes de entregar, revisa el reparto. Si más del 40% de las URLs acaban en "eliminar", el umbral es demasiado agresivo o el sitio tiene un problema mayor (técnico o de indexación) que la poda no arregla: dilo. Si casi todo acaba en "mantener", comprueba que no has usado umbrales pensados para otro tamaño de sitio.

Asigna a cada decisión una confianza: alta si se apoya en datos de las tres fuentes, media si falta una, baja si depende de una hipótesis de solapamiento.

### Paso 6. Plan por lotes

Orden de ejecución: fusiones, luego eliminaciones con 301, después eliminaciones sin destino; las actualizaciones, en paralelo según capacidad. Cada lote lleva fecha, para comparar antes y después, e incluye actualizar enlaces internos y quitar del sitemap lo eliminado.

Qué medir: clics e impresiones de las URLs que reciben fusiones, a las 4 y 12 semanas, frente a la suma previa de las fusionadas.

## Qué entregas

1. **Resumen** en cinco líneas: URLs analizadas, reparto por decisión, umbrales usados, fuentes que faltaron y el principal riesgo.
2. **Tabla por URL**: URL, clics 12 meses, variación, impresiones, posición media, eventos clave, dominios de referencia, relación con la venta, decisión, motivo en una frase, acción concreta, destino si redirige, confianza.
3. **Grupos de fusión**: URL que se queda, URLs que se fusionan, qué sección aporta cada una.
4. **Mapa de redirecciones**: origen, destino, tipo (301 o 410/404).
5. **Plan por lotes** con fechas y qué medir.
6. **Fuera de alcance**: páginas excluidas y por qué.
7. **Pendiente de verificar**: solapamientos por hipótesis, URLs que no casaron entre fuentes, datos que faltaron.

Si hay más de 200 URLs, entrega la tabla completa como CSV y en el texto solo las 30 decisiones con más tráfico en juego.

## Reglas

- No inventes cifras. Cada número de la tabla sale de un export; si no está, la celda queda vacía y se dice.
- No prometas subidas de tráfico por podar. La poda ordena el sitio; el efecto se mide después.
- No elimines nada con conversiones, enlaces externos o relación con la venta 3 sin advertirlo de forma explícita.
- No presentes un solapamiento por títulos como hecho: márcalo "hipótesis".
- Lo que dependa de cómo funciona una herramienta concreta, dilo como algo que el usuario debe comprobar en su cuenta.
- Si los datos no alcanzan para decidir una URL, la decisión es "revisar a mano", no la más probable.
