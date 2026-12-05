---
name: plan-migracion-seo
description: Convierte el listado de URLs actuales y el de la web nueva en un mapa de redirecciones 301 uno a uno, con reglas por patrón, nivel de confianza por fila y decisión para cada URL que se queda sin destino, más el checklist de antes, durante y después del cambio. Prioriza por clics, enlaces entrantes y valor comercial, detecta cadenas, bucles y destinos rotos antes de publicar, y fija la línea base y los criterios de alarma y de vuelta atrás. Úsala cuando pidan un checklist de migración SEO sin perder posiciones, el mapa de redirecciones de un cambio de dominio, de CMS o de estructura de URLs, un rediseño web sin perder tráfico orgánico, o qué revisar antes y después de lanzar una web nueva.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-migracion-seo
---

# Plan de migración SEO y redirecciones

Esta skill entrega el mapa de redirecciones 301 entre las URLs antiguas y las nuevas, la decisión para las que no tienen equivalente, y el checklist de antes, durante y después. No implementa las redirecciones, no toca el servidor y no garantiza que no se pierdan posiciones.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Listado de URLs actuales**, en CSV o como lista. Con código de respuesta, indexabilidad y title, mejor.
2. **Listado de URLs nuevas**: sitemap de la web nueva, export del entorno de pruebas o lista de rutas previstas. Con el title de cada una el emparejamiento mejora mucho.
3. **Qué cambia exactamente**: dominio, protocolo, CMS, estructura de URLs, idiomas, plantillas o contenido, y la fecha prevista de lanzamiento.
4. **Export de Search Console por página** con clics e impresiones. Es lo que decide qué URLs hay que proteger.
5. **Quién puede tocar** servidor o CDN, CMS, DNS y analítica, y quién aprueba el lanzamiento.

Opcional y muy útil: enlaces externos por URL, páginas con conversiones, crawl del sitio actual, redirecciones que ya existen hoy, parámetros de URL en uso y el calendario de campañas.

Si falta el listado nuevo, no lo inventes: haz el inventario priorizado y el checklist, y di que el mapa queda pendiente. Si falta Search Console, dilo en la primera línea: sin clics por URL la prioridad se apoya en indicadores indirectos (profundidad, enlaces internos, tipo de página) y es más débil.

## Proceso

### Paso 1. Qué cambia, y por tanto qué riesgo hay

Clasifica la migración antes de emparejar nada:

- Cambia el diseño y las URLs se mantienen: el riesgo está en plantillas y contenido, no en el mapa.
- Cambian las URLs dentro del mismo dominio: el riesgo está en el mapa.
- Cambia el dominio o el protocolo: mapa más configuración (DNS, certificado, propiedades de Search Console).
- Cambia el CMS: suele arrastrar URLs, plantillas y contenido a la vez.
- Se fusionan dos sitios o se recorta el catálogo: aquí se pierden páginas a propósito, y hay que decidir cuáles.

Si cambian a la vez estructura, contenido y dominio, dilo: no se podrá saber cuál de los tres causó lo que pase después. Propón separarlo en dos lanzamientos si el calendario lo permite.

### Paso 2. Monta el inventario real de URLs antiguas

El listado que te dan casi nunca está completo. Une estas fuentes y deduplica:

- El listado o crawl del sitio actual.
- Todas las URLs con clics o impresiones en Search Console, aunque no estén en el crawl.
- URLs con enlaces externos, si tienes el export.
- URLs antiguas que ya hoy redirigen: entran al mapa apuntando al destino final nuevo.

Normaliza antes de comparar: minúsculas, barra final, http o https, con o sin www, y decide qué haces con los parámetros. Sin normalizar acabas con filas duplicadas que son la misma página.

Deja fuera del mapa lo que no debe redirigir: noindex sin tráfico, páginas de proceso interno, facetas, filtros y paginaciones que ya no existirán.

### Paso 3. Ordena por lo que hay que proteger

Reparte las URLs antiguas en tres tramos:

- **Tramo A**: las que acumulan la mayor parte de los clics orgánicos, las que tienen enlaces externos y las comerciales (servicios, precios, contacto), aunque tengan poco tráfico. Destino revisado a mano, una por una.
- **Tramo B**: el resto de indexables con algo de tráfico o impresiones. Reglas por patrón, comprobadas por muestreo.
- **Tramo C**: sin tráfico ni enlaces. Reglas por patrón, sin revisión fila a fila.

Si el tramo A no cabe en una revisión manual, no bajes el listón: di cuántas filas quedan sin revisar y cuánto tráfico representan.

### Paso 4. Empareja por métodos, y anota con cuál

Aplica los métodos en este orden y guarda en cada fila con cuál saliste:

1. **Coincidencia exacta de ruta** en el listado nuevo. Confianza alta.
2. **Patrón**: la transformación es sistemática (cambia un prefijo, desaparece un nivel, cambia el idioma en la ruta). Alta si la compruebas en una muestra de filas reales.
3. **Title o slug parecido**: misma página con otro nombre. Media, y obligatoria de revisar si está en el tramo A.
4. **Decisión manual**: alguien compara las dos páginas. Alta solo cuando esté revisada; mientras tanto, baja.

Regla dura: una URL antigua, un único destino. Si dudas entre dos, gana la que responde a la misma intención, y queda marcada como revisión pendiente.

Error típico: emparejar por parecido del slug sin mirar qué responde la página nueva. Dos slugs casi iguales pueden ser una guía y una ficha de producto.

### Paso 5. Qué haces con lo que no tiene destino

Para cada URL sin equivalente, elige una opción y justifícala en una línea:

- **Redirigir a la página más cercana que responda lo mismo**, lo normal cuando el contenido se ha fusionado.
- **Redirigir a la categoría padre**, solo si esa categoría responde de verdad a lo que se buscaba. Si no, el usuario se va.
- **Devolver 410 o 404** cuando la página desaparece a propósito, no tiene tráfico ni enlaces y no hay nada equivalente. Es una respuesta legítima, no un fallo.
- **Recrear la página** si tiene tráfico o enlaces y no hay destino aceptable. A veces sale más barato que perderla.

Nunca mandes bloques enteros a la home.

### Paso 6. Revisa el mapa antes de que exista

Sobre la tabla terminada:

- Cada destino está en el listado nuevo, responderá 200 y será indexable. Redirigir a un noindex, a otra redirección o a un 404 tira el trabajo.
- Sin cadenas: si hoy A va a B y B pasa a ser C, el mapa lleva A a C directamente.
- Sin bucles: ninguna URL es origen y destino de la misma rama.
- Forma canónica única del destino: barra final, mayúsculas y www decididas y aplicadas a todas las filas.
- Parámetros: define si las reglas conservan la cadena de consulta. Si no, pierdes el etiquetado de las campañas que apuntan a URLs antiguas.
- Orden: las excepciones van antes que la regla general, o la general se las come.

### Paso 7. Checklist de antes

Cada punto con responsable:

- **Línea base guardada con fecha**: clics e impresiones por página y por consulta, sesiones y conversiones por página, páginas indexadas, posiciones de las consultas que importan y enlaces externos por URL. Sin línea base, después no se puede saber si algo ha ido mal.
- **Mapa aprobado** por quien conoce el negocio, no solo por quien conoce el CMS.
- **Entorno de pruebas** rastreable para ti y no indexable para el buscador, con la retirada del bloqueo prevista.
- **Web nueva revisada**: títulos, textos, canonicals, hreflang si hay idiomas, datos estructurados, sitemaps, robots.txt y las plantillas de las páginas que facturan.
- **Enlaces internos, menú y pie apuntando ya a las URLs nuevas.** Las redirecciones son la red de seguridad para lo externo, no la forma de enlazar tu propio sitio.
- **Analítica y etiquetado** listos en el dominio nuevo, con la propiedad de Search Console creada y verificada antes del cambio.
- **Fecha**: ni viernes, ni festivo, ni campaña en marcha. Alguien tiene que estar mirando las horas siguientes.

### Paso 8. El día del cambio

- Las redirecciones se publican a la vez que la web nueva, no después.
- Se quita el bloqueo del entorno de pruebas y se comprueba que robots.txt permite el rastreo.
- No se bloquean por robots.txt las URLs antiguas: si no se pueden rastrear, la redirección no se ve.
- Se prueba una muestra del mapa y el tramo A entero: código de respuesta, destino final y número de saltos.
- Se envía el sitemap nuevo y se deja disponible un tiempo el antiguo, para que las URLs viejas se vuelvan a rastrear.
- Se vigilan errores de servidor, picos de 404 y tiempos de respuesta.

Los criterios de vuelta atrás se escriben antes de empezar: qué tiene que pasar, quién lo decide y cuánto se tarda.

### Paso 9. Después: ventanas de control

Propón revisiones espaciadas (primeras horas, primeros días, primeras semanas y mes siguiente) y qué se mira en cada una: 404 nuevos y quién los enlaza, indexación de las URLs nuevas, clics e impresiones contra la línea base, y las páginas del tramo A una a una.

Separa caída de tráfico de caída de medición. Si el etiquetado cambió el mismo día, lo primero que hay que descartar es que el problema esté en los datos.

Escribe los umbrales como comparación con la línea base, no como cifras absolutas. Mantén las redirecciones mientras sigan llegando peticiones a las URLs antiguas: retirarlas no aporta nada y romperlas sí.

## Qué entregas

1. **Veredicto** en cinco líneas: tipo de migración, riesgo, URLs a redirigir, cuántas del tramo A siguen sin destino revisado y qué falta para poder lanzar.
2. **Resumen del inventario**: URLs por tramo con sus clics y enlaces, y qué queda excluido del mapa y por qué.
3. **Mapa de redirecciones**, una fila por URL: URL antigua, URL nueva, tipo de respuesta (301 o 410), tramo, clics, método de emparejamiento, confianza (alta, media, baja) y nota.
4. **Reglas por patrón**: patrón de origen, patrón de destino, ejemplo, excepciones y orden de aplicación.
5. **Sin destino**: cada URL con su decisión y su motivo.
6. **Checklist de antes, del día del cambio y de después**, con responsable y ventana de revisión.
7. **Línea base a capturar**: qué dato, de dónde y con qué fecha.
8. **Alarmas y vuelta atrás**: qué señal dispara la revisión, qué se mira y qué justifica revertir.
9. **Pendiente de verificar**: lo que no se puede confirmar con los datos entregados.

## Reglas

- No inventes URLs, códigos de respuesta, clics ni enlaces. Lo que no esté en los listados no entra en la tabla.
- No inventes nombres de menús, opciones ni pantallas de ningún CMS, servidor, CDN o herramienta. Di qué hay que conseguir y deja que el usuario compruebe dónde se configura.
- Marca con "[supuesto]" todo emparejamiento que no salga de una coincidencia comprobable y toda conclusión que venga de lo que te han contado.
- No marques como confianza alta lo que no has contrastado con el listado nuevo.
- No redirijas en bloque a la home ni a una categoría que no responda a lo mismo.
- No uses 302 para un cambio definitivo, ni redirecciones por JavaScript o meta refresh cuando se pueden hacer en el servidor.
- No propongas bloquear por robots.txt las URLs antiguas ni ponerles noindex.
- No prometas que no se perderán posiciones ni des plazos de recuperación. Di qué se mide, contra qué línea base y qué hacer si empeora.
- Si falta el listado nuevo o el de clics, dilo en el veredicto y entrega lo que sí se puede hacer.
