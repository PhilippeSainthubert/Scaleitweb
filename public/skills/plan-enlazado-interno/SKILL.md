---
name: plan-enlazado-interno
description: Propone enlaces internos nuevos entre páginas que ya existen, a partir del listado de URLs con su tema o keyword y, si lo hay, del export de enlaces del crawler y de Search Console. Cada propuesta sale con URL de origen, URL de destino, el texto del enlace y el párrafo exacto donde colocarlo, además del diagnóstico de páginas huérfanas e infraenlazadas. Úsala cuando pidan cómo mejorar el enlazado interno de una web, un plan de interlinking, qué páginas enlazar entre sí, arreglar páginas huérfanas o dar fuerza interna a una página comercial o a un artículo estancado.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-enlazado-interno
---

# Plan de enlazado interno

Esta skill entrega una lista de enlaces internos nuevos entre páginas que ya existen: origen, destino, texto del enlace y el párrafo donde va cada uno. No escribe páginas nuevas, no toca el menú, el pie ni la barra lateral, y no hace keyword research.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El listado de URLs con su tema o keyword principal**: el mapa de keyword a URL si existe, un export del crawler con URL, title y H1, o el sitemap XML (su dirección suele estar declarada en el robots.txt del dominio).
2. **Qué vende la empresa y a quién**, en una frase, y **qué URLs son comerciales**: las que tienen que recibir enlaces.
3. **El texto de las páginas de origen**, o al menos sus H2 y la primera frase de cada sección. Sin texto se puede decir qué enlace falta, pero no dónde ponerlo.

Opcional y muy útil: export del crawler con enlaces internos entrantes y salientes por URL, código de respuesta, canonical, noindex y profundidad de clics; export de Search Console con consulta y página de los últimos tres a seis meses; la lista de páginas publicadas o prioritarias del trimestre.

Si no hay export de enlaces, no se pueden detectar huérfanas ni contar lo que ya existe: dilo en la primera línea y trabaja sobre el contenido. Si no hay texto de las páginas, entrega la propuesta a nivel de sección y marca la ubicación como pendiente de concretar. Nunca inventes un párrafo que no has visto.

## Proceso

### Paso 1. Inventario y qué páginas entran

Normaliza las URLs: http y https, con y sin www, barra final, fuera los parámetros de campaña. Elimina los duplicados que salgan al hacerlo.

Saca de la lista de destinos las URLs con noindex, las canonicalizadas a otra, las redirigidas, las que devuelven error, las paginaciones, los filtros, las legales y las páginas de gracias. Saca de la lista de orígenes esas mismas y, además, las que no tienen cuerpo de texto.

Clasifica el resto por tipo (comercial, pilar o índice de tema, artículo de apoyo, caso de éxito, recurso) y por cluster. El cluster decide quién puede enlazar a quién: sin afinidad temática, el enlace es decoración.

Error típico: proponer enlaces hacia una URL que redirige. Cada destino se comprueba contra el código de respuesta y el canonical del crawl. Si no hay ese dato, la fila sale marcada como pendiente de verificar.

### Paso 2. Mide cómo está el enlazado hoy

Cuenta los enlaces internos entrantes de cada URL **contando solo los del cuerpo del texto**. Los del menú y el pie los recibe el sitio entero, no diferencian nada, y si los dejas dentro todas las páginas parecen bien enlazadas. Si el export no distingue unos de otros, descuenta los enlaces que aparecen en todas las URLs por igual.

Busca estas cuatro situaciones:

- **Huérfanas**: están en el sitemap y no reciben ningún enlace del cuerpo. Prioridad máxima.
- **Casi huérfanas**: uno o dos enlaces, y todos desde el mismo sitio o desde un listado automático del blog.
- **Desequilibrio**: páginas comerciales con menos enlaces entrantes que artículos del blog sobre el mismo tema.
- **Callejones sin salida**: páginas con texto largo y ningún enlace saliente, o solo hacia la home.

Anota también la profundidad: páginas a cuatro clics o más de la home.

### Paso 3. Elige y ordena los destinos

No todas las páginas necesitan enlaces. Ordena así:

1. Páginas comerciales del tema que importa que estén infraenlazadas.
2. Páginas publicadas en los últimos tres meses: tardan en recibir enlaces porque nadie se acuerda de ellas.
3. Páginas que en Search Console aparecen en posiciones de la 4 a la 20 por consultas relevantes. Ya tienen relevancia reconocida y el empujón interno es lo más barato que puedes hacer.
4. Huérfanas con función real. Si una huérfana no tiene función, el problema no se arregla con enlaces: anótalo y sigue.
5. Páginas índice de cada cluster.

Quédate entre 10 y 15 destinos. Un plan de doscientos enlaces no se ejecuta, y el que no se ejecuta no sirve de nada.

### Paso 4. Elige los orígenes

Por este orden de criterio:

- **Relevancia**: la página de origen ya habla del tema del destino en algún párrafo. Esto manda sobre todo lo demás.
- **Fuerza**: entre las relevantes, primero las que más clics tienen en Search Console o más enlaces entrantes.
- **Cercanía**: primero las del mismo cluster, luego las de clusters vecinos.

Trabaja con estos topes, que son criterios de esta skill y no límites de ningún buscador: entre dos y cinco enlaces nuevos por destino, máximo cinco enlaces nuevos por página de origen en una tanda, y nunca dos enlaces al mismo destino desde la misma página.

Evita apoyar un destino solo con páginas recién publicadas o con páginas que no visita nadie, y no fuerces la reciprocidad: que A enlace a B no obliga a B a enlazar a A.

### Paso 5. Escribe el texto del enlace

- Descriptivo: que diga a dónde lleva. "Plan de medición de GA4", no "aquí", "este artículo" ni "más información".
- De dos a seis palabras, y la frase tiene que leerse bien aunque quites el enlace.
- Varía los textos hacia un mismo destino: su keyword exacta en uno o dos, y variantes o versiones largas en el resto. Ocho enlaces con el mismo anchor exacto se leen como una plantilla.
- No uses como texto de enlace la keyword principal de otra página del sitio: ahí estás mandando la señal a la página equivocada.
- Nada de imágenes como único enlace, ni de "leer más" colgando al final del párrafo.
- Si el texto del enlace no entra natural en la frase, el problema es la frase: reescríbela entera y entrega la versión nueva.

### Paso 6. Di dónde va exactamente

Cada propuesta tiene que ser ejecutable sin pensar:

- Indica el H2 de la sección y las primeras palabras del párrafo, para que quien lo aplique lo encuentre buscando en el documento.
- Mejor en el primer tercio de la sección relevante que en el cierre.
- Si no hay párrafo adecuado, escribe tú la frase nueva, de una o dos líneas, y márcala como frase nueva. Si para meter el enlace hay que desviar el tema de la sección, descarta ese enlace.
- Nunca en bloques automáticos de artículos relacionados, pie o barra lateral: eso ya existe y no es un enlace editorial.
- Dos enlaces en el mismo párrafo compiten entre ellos. Sepáralos.

### Paso 7. Comprueba antes de entregar

- ¿Algún destino es una redirección, un error, un noindex o una URL canonicalizada a otra?
- ¿Alguna fila enlaza una página consigo misma?
- ¿Algún destino o algún origen se pasa de los topes del paso 4?
- ¿El mismo texto exacto hacia el mismo destino más de dos veces?
- ¿Alguna fila cita un párrafo que no has visto? Fuera.
- ¿Cada fila trae párrafo localizado o frase nueva escrita? Si no, no es ejecutable.

## Qué entregas

Tablas en formato copiable a una hoja de cálculo.

1. **Resumen**, en cinco líneas: URLs recibidas, destinos elegidos, enlaces propuestos, huérfanas detectadas y por dónde empezar.
2. **Diagnóstico actual**: URL, tipo, cluster, enlaces entrantes del cuerpo, profundidad, clics y posición media si hay Search Console, y estado (huérfana, casi huérfana, infraenlazada, correcta).
3. **Plan de enlaces**: ID, URL de origen, H2 de la sección, primeras palabras del párrafo, texto del enlace, URL de destino, tipo (sobre texto existente o frase nueva), motivo en media línea y prioridad de 1 a 3.
4. **Frases nuevas**: las que hay que insertar o reescribir, en bloque copiable, con su ID.
5. **Enlaces a revisar**: los existentes que apuntan a redirecciones, errores o páginas con noindex, y los anchors repetidos que convenga variar.
6. **Orden de ejecución**: tres tandas, empezando por huérfanas y páginas comerciales.
7. **Cómo medir**: qué apuntar hoy por destino (enlaces entrantes del cuerpo, posición media, clics) y cuándo volver a mirarlo, con el aviso de que un cambio de posición no se puede atribuir solo a esto.
8. **Límites y supuestos**: qué no se pudo comprobar y cuántas filas quedan pendientes de verificar.

## Reglas

- No inventes URLs. Solo entran las del listado que te den.
- No inventes párrafos ni secciones. Si no has visto el texto de una página, no cites una frase de ella.
- No des por bueno un destino sin comprobar su código de respuesta y su canonical. Sin ese dato, la fila va marcada como pendiente de verificar.
- No propongas enlaces desde el menú, el pie, la barra lateral ni bloques automáticos de relacionados.
- No repitas el mismo texto exacto en todos los enlaces hacia un destino.
- No metas un enlace donde el texto no lo pide. Un enlace de relleno resta a los que sí encajan.
- No propongas nofollow entre páginas propias, ni cadenas de redirecciones para resolver un enlace roto: cambia la URL de destino en el enlace.
- No cites límites ni cifras de ningún buscador. Si das un número, es un criterio de trabajo de esta skill y lo dices.
- No prometas subidas de posición, tráfico ni plazos.
