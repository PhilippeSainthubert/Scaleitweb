---
name: revision-post-migracion
description: Audita una migración web ya lanzada cruzando el crawl de antes, el crawl de ahora y los datos de Search Console de los dos periodos. Comprueba el estado real de cada redirección (404, cadenas, bucles, destinos no indexables, soft 404, 302 en cambios definitivos que deberían ser 301), calcula la pérdida de clics por URL pasando por el mapa de redirecciones, separa desindexación de caída de posición y de caída de CTR, y localiza páginas huérfanas y páginas perdidas por el camino. Entrega los hallazgos ordenados por clics en juego, con el arreglo de cada uno. Úsala cuando pidan qué revisar después de una migración web, auditar una migración ya hecha, por qué ha bajado el tráfico tras cambiar de web, de CMS o de dominio, comprobar si las redirecciones funcionan de verdad, o encontrar páginas huérfanas tras un rediseño.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/revision-post-migracion
---

# Revisión post migración

Esta skill revisa una migración que ya se ha lanzado y entrega las incidencias ordenadas por el tráfico que hay en juego, con el arreglo de cada una. No planifica la migración ni genera el mapa de redirecciones desde cero, y no rastrea el sitio por su cuenta: trabaja con los exports que le pases.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Fecha exacta del lanzamiento** y qué cambió: dominio, protocolo, estructura de URLs, CMS, plantillas, contenido o idiomas.
2. **Crawl del sitio nuevo**, en CSV: URL, código de respuesta, destino de la redirección, indexable, canonical, title, H1, número de palabras y enlaces internos entrantes y salientes.
3. **Crawl o listado del sitio antiguo**, de antes del cambio. Si no existe, dilo: sin él no se puede saber qué páginas desaparecieron.
4. **Search Console por página**, dos exports: un periodo anterior al cambio y uno posterior, con clics, impresiones, CTR y posición media. Mejor si añades el export por consulta.
5. **El mapa de redirecciones** tal como se implementó, o el export de las reglas activas.

Opcional y muy útil: export del informe de indexación de páginas, enlaces externos por URL, sesiones y conversiones por página, el sitemap actual, el robots.txt y la lista de cambios hechos después del lanzamiento.

Si han pasado menos de dos semanas desde el cambio, avísalo: la indexación sigue en marcha y las conclusiones de tráfico no se sostienen todavía. En ese caso entrega solo la parte técnica (redirecciones, indexación, huérfanas) y deja la pérdida por URL marcada como pendiente.

## Proceso

### Paso 1. Comprueba que los dos periodos son comparables

Antes de comparar nada:

- Descarta los días del cambio y los dos o tres siguientes. Son ruido.
- Usa periodos de la misma longitud y, si puedes, los mismos días de la semana. Las últimas jornadas de Search Console suelen estar incompletas: no las uses como final del periodo.
- Si el negocio tiene estacionalidad, compara también contra el mismo periodo del año anterior. Una caída de agosto no la causó la migración.
- Si cambió el dominio, los datos de antes y de después viven en propiedades distintas. Hay que sumarlas, no comparar solo la nueva.
- Si el mismo día se tocó el etiquetado o la analítica, lo primero que hay que descartar es un problema de medición, no de SEO.

Si alguna de estas condiciones no se cumple, dilo en la primera línea del informe y sigue, marcando las cifras afectadas.

### Paso 2. Empareja cada URL antigua con su destino real

Normaliza las tres fuentes (crawl antiguo, crawl nuevo y Search Console) antes de cruzar: minúsculas, barra final, protocolo, www y parámetros.

Para cada URL antigua, busca su **destino final real**, el que responde 200 después de todos los saltos, no el que decía el mapa. Clasifícala:

- Redirigida a un destino válido.
- Redirigida a un destino inválido (404, noindex, otra redirección).
- Sigue viva con la misma URL.
- Desaparecida sin redirección.

Sin este emparejamiento, comparar clics por URL da un falso desastre: todas las antiguas bajan a cero y todas las nuevas parecen recién nacidas.

### Paso 3. Salud de las redirecciones

Revisa el estado real de cada una y busca estos fallos:

- **404 o 410 donde debía haber 301.** El fallo más caro y el más fácil de arreglar.
- **Cadenas**: más de un salto hasta el destino final. Acórtalas a uno.
- **Bucles**: la cadena vuelve sobre sí misma. Urgente, la página es inalcanzable.
- **Destino no indexable**: noindex, canonical a otra URL, o una página que a su vez redirige.
- **Soft 404**: responde 200 pero muestra una página vacía o un "no encontrado" maquetado. No aparece como error y se detecta mirando el título o el número de palabras del destino.
- **302 en un cambio definitivo.**
- **Redirecciones en bloque a la home**: se ven como muchos orígenes distintos apuntando al mismo destino. Si esos orígenes traían clics de consultas específicas, están perdidos.
- **Pérdida de la cadena de consulta**: rompe el etiquetado de las campañas que todavía apuntan a URLs antiguas.
- **Salto extra por forma canónica**: la redirección va a http, a www o a la versión sin barra final, y de ahí a otro sitio.

Prioriza por clics del periodo anterior y por enlaces externos, no por número de filas. Una URL sin clics ni enlaces que devuelve 404 a propósito no es una incidencia: es una decisión.

### Paso 4. Pérdida por URL, y por qué

Monta la tabla por par (URL antigua, destino final) con clics, impresiones, CTR y posición media de los dos periodos. Clasifica cada fila con pérdida relevante:

- **Impresiones casi a cero**: la página no está en el índice o no se está rastreando. Causa técnica, va al paso 5.
- **Impresiones a la baja y posición media peor**: ha perdido posiciones. Mira si el contenido se recortó, si perdió enlaces internos o si el destino responde a otra intención que la página antigua.
- **Posición e impresiones estables y menos clics**: es el CTR. Revisa qué title y qué meta description tiene ahora el destino.
- **Todo estable**: fuera del informe.

Cruza después con el export por consulta: coge las consultas que más clics han perdido y mira si siguen vivas servidas por otra URL del sitio. Si es así, es reasignación interna, no pérdida, y el arreglo es de enlazado y canonicals, no de redirecciones.

Suma al final clics antes y clics después de todo el sitio. Si el total cae bastante menos que la suma de las URLs señaladas, parte del tráfico se ha redistribuido dentro del propio sitio y conviene decirlo.

### Paso 5. Indexación y señales que siguen apuntando al pasado

- URLs nuevas que no están indexadas: clasifica el motivo que dé el informe de indexación y separa lo que depende de ti de lo que es cuestión de tiempo.
- URLs antiguas que siguen indexadas semanas después: comprueba si de verdad redirigen.
- Canonicals que apuntan al dominio o a las rutas antiguas, y hreflang que apunta a URLs que ya no existen.
- Sitemap con URLs antiguas, con redirecciones o con páginas no indexables dentro.
- Restos del entorno de pruebas: bloqueo en robots.txt, noindex heredado en plantillas, enlaces internos al dominio de pruebas.
- Las dos versiones del sitio accesibles a la vez. Si pasa, es lo primero que hay que cortar.

### Paso 6. Huérfanas y perdidas

Son dos cosas distintas y se arreglan distinto:

- **Huérfana**: existe y es indexable, pero no recibe ningún enlace interno. Suele pasar cuando el listado, la paginación o el filtro que la enlazaba desapareció en la plantilla nueva.
- **Perdida**: estaba en el crawl antiguo o tenía clics, y no está en el crawl nuevo ni tiene redirección.

Antes de declarar huérfana una página, comprueba si el listado que la enlazaba se carga con JavaScript o detrás de un formulario: puede ser una limitación del crawler y no un fallo del sitio. Dilo cuando no puedas distinguirlo.

Prioriza por clics del periodo anterior y por enlaces externos. Para cada una, una acción: enlazarla desde una página concreta, recrearla, redirigirla o dejarla morir de forma consciente.

### Paso 7. Regresiones de contenido y de plantilla

Compara por par antigua y nueva: title, H1, meta description, número de palabras, datos estructurados y enlaces internos salientes. Señala:

- Destinos con bastantes menos palabras que la página antigua.
- Titles clonados, vacíos o convertidos todos en el mismo patrón con la marca delante.
- H1 duplicados o desaparecidos.
- Bloques que ya no están: preguntas frecuentes, tablas, testimonios, datos estructurados.

No todo cambio es una regresión. Marca y manda a revisión manual, no concluyas.

### Paso 8. Ordena por daño y escribe el arreglo

Cada hallazgo lleva clics en juego, esfuerzo, quién lo toca y qué se mide después. El orden que suele rendir: primero lo que devuelve tráfico que ya existía y es barato (redirecciones rotas, noindex heredado, sitemap, bloqueos), después lo de enlazado interno y huérfanas, luego lo de contenido y al final lo cosmético.

Cierra con las ventanas de control: qué se vuelve a mirar y cuándo. No des plazos de recuperación.

## Qué entregas

1. **Veredicto** en cinco líneas: qué migración fue, cuánto tráfico se ha perdido en el periodo comparado, cuánto de esa pérdida tiene causa identificada, el fallo más caro y qué dato falta para cerrar el diagnóstico.
2. **Salud de las redirecciones**, una fila por URL antigua con problema: URL antigua, destino previsto, destino final real, códigos de la cadena, tipo de fallo, clics del periodo anterior, enlaces externos y arreglo.
3. **Pérdida por URL**: URL antigua, destino, clics antes, clics después, diferencia, impresiones antes y después, posición media antes y después, causa clasificada (desindexación, posición, CTR, reasignación) y acción.
4. **Indexación y señales antiguas**: incidencia, URLs afectadas, motivo y arreglo.
5. **Huérfanas y perdidas**: URL, tipo, clics del periodo anterior, enlaces externos, por qué se quedó así y acción, con la página concreta desde la que enlazarla cuando aplique.
6. **Regresiones on-page**: par de URLs, qué cambió, qué revisar a mano.
7. **Plan priorizado**: hallazgo, impacto estimado en clics, esfuerzo (alto, medio, bajo), responsable y orden.
8. **Qué volver a mirar y cuándo**, con la métrica de cada revisión.
9. **Pendiente de verificar**: todo lo que no se puede confirmar con los exports entregados.

## Reglas

- No inventes URLs, códigos de respuesta, clics, impresiones ni enlaces. Lo que no esté en los exports no entra en ninguna tabla.
- No inventes nombres de menús, pantallas ni opciones de ningún CMS, crawler, servidor o panel. Di qué hay que conseguir y deja que el usuario compruebe dónde se configura.
- Marca con "[supuesto]" toda causa que no se apoye en un dato de los exports, y toda cifra calculada sobre periodos que no son comparables.
- No atribuyas a la migración una caída que coincide con estacionalidad, con un cambio de etiquetado o con un periodo incompleto de datos. Dilo y propón cómo descartarlo.
- No trates como incidencia una página que se eliminó a propósito, sin clics ni enlaces.
- No recomiendes noindex ni bloqueo por robots.txt para las URLs antiguas: si no se pueden rastrear, la redirección no se ve.
- No prometas recuperación ni des plazos. Di qué se arregla, qué se mide y contra qué periodo se compara.
- Si falta el crawl antiguo, el mapa de redirecciones o alguno de los dos exports de Search Console, dilo en el veredicto y entrega lo que sí se puede concluir.
