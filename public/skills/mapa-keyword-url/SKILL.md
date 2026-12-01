---
name: mapa-keyword-url
description: Construye el mapa de keyword a URL de un sitio B2B a partir del listado de páginas y de la lista de keywords. Asigna una keyword principal a cada página indexable y devuelve, aparte, los huecos (keywords sin página), los duplicados (dos páginas para la misma keyword), las páginas sin keyword asignada y las URLs que no entran en el mapa. Cada fila sale marcada con su nivel de confianza y con la acción que toca. Úsala cuando pidan una plantilla de mapa de keywords y URLs, el keyword mapping de una web, saber qué keyword ataca cada página, detectar huecos de contenido o páginas sin keyword, o poner orden antes de tocar la arquitectura del sitio.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/mapa-keyword-url
---

# Mapa de keywords a URLs

Esta skill construye el mapa keyword a URL de un sitio: una tabla con una fila por página indexable y su keyword principal asignada, más cuatro listas aparte con los huecos, los duplicados, las páginas sin keyword y las URLs que quedan fuera del mapa. No hace keyword research nuevo ni escribe las páginas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El listado de páginas**: sitemap XML (su dirección suele estar declarada en el robots.txt del dominio), export de un crawler o la lista pegada. Mejor si trae el title de cada URL.
2. **La lista de keywords**, pegada o en CSV. Vale la columna de keyword sola. Si trae volumen o intención, se usa para priorizar.
3. **Qué vende la empresa y a quién**, en una frase.
4. **Dominio, país e idioma** del público.

Opcional y muy útil: un export de Search Console con consulta y página en la misma fila de los últimos tres a seis meses, qué URLs son comerciales, los clusters si ya están hechos y un export del crawler con código de respuesta, canonical y etiqueta noindex.

El export de Search Console es lo que convierte el mapa de hipótesis en hechos. Si no lo hay, trabaja igual, pero avísalo en la primera línea: todas las asignaciones serán deducciones del contenido. Y si no te dan la lista de keywords, se puede hacer el mapa al revés, deduciendo la keyword de cada página, pero dilo con claridad: eso describe el sitio tal como está, no lo dirige, y los huecos no se podrán calcular.

## Proceso

### Paso 1. Monta el inventario y decide qué URL entra en el mapa

Una fila por URL. Primero normaliza: unifica http y https, con y sin www, barra final, quita parámetros de campaña y de sesión, y elimina los duplicados que aparezcan al hacerlo. Separa idiomas y subdominios: cada combinación de idioma y país tiene su propio mapa.

Después marca **fuera del mapa**, con el motivo en su columna:

- Paginaciones, filtros y resultados de búsqueda interna.
- Páginas de etiqueta o de categoría sin contenido propio.
- Legales, cookies, login, páginas de gracias y confirmaciones.
- URLs con noindex, con canonical a otra página, redirigidas o con error, si tienes ese dato.

Fuera del mapa no significa borrar: significa que a esa URL no le toca keyword. Error típico: dejar dentro cientos de paginaciones y acabar con un mapa donde el 70% de las filas aparecen sin keyword. Eso no es un hallazgo, es ruido que tapa los hallazgos reales.

Clasifica el resto por tipo de página: home, servicio o producto, categoría, sector o caso de uso, comparativa, guía o artículo, caso de éxito, recurso descargable. El tipo decide después qué keyword puede llevar.

### Paso 2. Prepara la lista de keywords

Agrupa variantes bajo una cabecera: singular y plural, con y sin tilde, orden de palabras cambiado, erratas. Al mapa entra la cabecera; las variantes viajan con ella en la columna de secundarias.

Aparta las consultas de marca propia (van a la home o a su página de marca, no compiten por nada) y el ruido que no es de tu comprador: empleo, formación, consumidor final, "gratis" cuando el producto es de pago. No lo borres, mándalo a descartadas con el motivo.

Si ya tienes los clusters hechos, salta este paso y usa la keyword principal de cada cluster.

### Paso 3. Asigna una keyword principal por URL

La regla que sostiene el mapa entero: **una URL, una keyword principal, y una keyword principal, una URL**.

Asigna por este orden de evidencia:

1. **Search Console**: la consulta sin marca con más clics de esa URL, con desempate por impresiones, siempre que esté en tu lista de keywords. Confianza alta.
2. **Contenido real de la página**: lo que responde de verdad. Confianza media.
3. **Title y H1**, solo cuando no hay nada más. Confianza baja, y se marca como supuesto. El title dice lo que alguien quiso que fuera la página, no lo que la página responde.

Antes de confirmar, comprueba que el tipo de página encaja con la intención de la keyword. Si la keyword es comercial y la URL es un artículo de blog, la asignación está mal aunque Search Console diga que ese artículo recibe esos clics: eso es un hueco de página comercial, y se anota como tal.

Keywords secundarias: solo las que la misma página puede responder sin cambiar de enfoque, y no más de cinco. Si te salen más, o la página es demasiado amplia o ahí dentro hay un hueco escondido.

### Paso 4. Duplicados: dos URLs para la misma keyword

Para cada keyword asignada a más de una URL, decide quién se la queda:

- Con Search Console, gana la que más clics tiene por esa consulta, salvo que el tipo de página sea el equivocado. Para una consulta comercial, la página comercial gana al artículo aunque el artículo traiga más clics hoy.
- Sin Search Console, gana la que responde la intención de forma más directa y completa.

Y decide qué pasa con la perdedora: reenfocarla hacia una keyword de la lista de huecos, dejarla como pieza de apoyo que enlaza a la ganadora, o consolidarla con un 301 cuando no aporta nada propio.

Dos avisos. Dos URLs con palabras parecidas e intención distinta no son un duplicado. Y si la única prueba del solape es que los titles se parecen, eso es una sospecha, no una decisión: márcala como tal y deja la consolidación para una revisión con datos.

Nunca propongas noindex para resolver un duplicado: saca la página de los resultados y no traslada nada a la ganadora.

### Paso 5. Huecos: keywords sin URL

Por cada keyword que se queda sin página, decide **ampliar o crear**:

- **Ampliar** si ya existe una URL del tipo correcto que roza el tema, o que aparece en Search Console con impresiones por esa consulta aunque esté en posición baja. Es la opción por defecto: publicar encima de algo que ya posiciona fabrica el duplicado del paso 4.
- **Crear** solo cuando no hay nada del tipo correcto. Entonces propón tipo de página, slug corto y coherente con la ruta de su sección, sin fechas, y de qué página cuelga.

Prioriza en tres niveles: primero las comerciales y de decisión sin página, después las que ya tienen una URL a un paso de cubrirlas, y al final el resto.

Error típico: convertir todos los huecos en artículos de blog. Un hueco de consulta comercial se tapa con una página comercial.

### Paso 6. Páginas sin keyword asignada

Cuatro destinos, y se prueban en este orden:

- **Apoyo**: casos de éxito, equipo, páginas de producto secundarias. Viven sin keyword. Se quedan en el mapa con la columna vacía y una nota.
- **Hueco al revés**: la página está bien y su keyword existe, pero no estaba en tu lista. Añádela como pendiente de validar volumen.
- **Reenfocar**: la página apunta a algo que ya cubre otra, o no apunta a nada. Indica hacia qué keyword del hueco debería ir y qué habría que cambiar.
- **Retirar**: sin tráfico, sin keyword y sin función. Propón consolidarla con un 301 hacia la página del tema. Eliminar sin destino solo si no hay ninguna página parecida.

### Paso 7. Comprueba el mapa antes de entregar

- ¿Alguna keyword aparece como principal en dos filas? Entonces el paso 4 está sin terminar.
- ¿Hay alguna URL comercial con keyword informacional, o al revés?
- ¿Todas las keywords de prioridad 1 tienen un destino, sea crear o ampliar?
- ¿Están marcadas todas las filas de confianza baja?
- Calcula las dos cifras de cobertura: qué porcentaje de URLs del mapa tiene keyword y qué porcentaje de keywords tiene URL. Van en el resumen, porque son lo que se compara en la siguiente pasada.

## Qué entregas

Todas las tablas en formato copiable a una hoja de cálculo.

1. **Resumen**, en seis líneas: URLs recibidas, URLs dentro del mapa, keywords recibidas, las dos cifras de cobertura, número de huecos y de duplicados, y las tres acciones por las que empezar.
2. **El mapa**: URL, tipo de página, title actual, keyword principal, keywords secundarias, intención, etapa del embudo, clics y posición media si hay Search Console, confianza (alta, media, baja), estado (correcta, duplicada, reenfocar, sin keyword) y acción.
3. **Huecos**: keyword, intención, volumen si venía en la lista, tipo de página necesaria, ampliar o crear, URL candidata o slug propuesto, prioridad de 1 a 3.
4. **Duplicados**: keyword, URLs implicadas, cuál se queda y por qué dato, qué se hace con la otra, y si es decisión o sospecha.
5. **Páginas sin keyword**: URL, por qué no tiene, destino (apoyo, hueco al revés, reenfocar, retirar) y acción concreta.
6. **Fuera del mapa**: URL y motivo de exclusión.
7. **Orden de trabajo**: tres olas, empezando por ampliar lo que ya existe y por los huecos comerciales.
8. **Límites y supuestos**: qué no se pudo comprobar, cuántas filas son de confianza baja y qué haría falta para confirmarlas.

## Reglas

- No inventes URLs. Al mapa solo entran las que vengan en el listado que te den.
- No inventes keywords para rellenar filas, ni volúmenes, dificultades o posiciones. Si la columna no viene en los datos, se queda vacía.
- No des por cierta la asignación que sugiere el title. Si no la confirma el contenido o Search Console, es confianza baja y va marcada.
- No declares un duplicado por parecido de palabras. Sin dato o sin coincidencia de intención, es sospecha.
- No propongas noindex para resolver solapes, ni redirecciones en cadena.
- No asignes una consulta comercial a un artículo de blog por conveniencia.
- No propongas crear una página cuando ya hay una URL recibiendo impresiones por esa keyword.
- No prometas posiciones, tráfico ni plazos. Lo que se entrega es un mapa de cobertura y un orden de trabajo.
