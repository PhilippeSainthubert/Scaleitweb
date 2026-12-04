---
name: arquitectura-web-b2b
description: Diseña la arquitectura de una web B2B a partir de la lista de servicios, los sectores a los que se vende y los clusters de keywords. Decide las secciones de primer nivel, qué combinaciones de servicio y sector merecen página propia y cuáles son solo un bloque, la ruta y la profundidad de cada página, las reglas de enlazado que sostienen cada silo, el menú y, si ya hay web, el mapa de redirecciones 301. Úsala cuando pidan cómo estructurar la arquitectura SEO de una web, montar silos de contenido, el árbol de secciones de una web B2B, decidir si hacer páginas por sector o por servicio, o reorganizar un sitio sin perder posiciones.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/arquitectura-web-b2b
---

# Arquitectura y silos de una web B2B

Esta skill entrega el árbol de una web B2B: qué secciones hay, qué páginas cuelgan de cada una, en qué ruta vive cada página y cómo se enlazan entre ellas. No escribe el contenido de las páginas ni hace el keyword research.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Lista de servicios o productos**, tal como se venden, con una frase de qué es cada uno.
2. **Sectores, casos de uso o segmentos** que se trabajan por separado, si los hay.
3. **Qué vende la empresa y a quién**, en una frase. País e idioma del público.
4. **Keywords objetivo o clusters**, con su intención si la tienen. Vale un CSV o la lista pegada.
5. **Si ya existe web**: dominio y listado actual de URLs.

Opcional y muy útil: export de Search Console con consulta y página, sesiones por página, qué páginas generan contactos hoy, si hay varios idiomas o países y qué permite el CMS (si admite carpetas, dónde vive el blog).

Si no te dan keywords, se puede diseñar la arquitectura desde la oferta, pero la decisión del paso 4 pasa a ser hipótesis: dilo en la primera línea y marca cada nodo afectado. Si lo que falta son los clusters, propón agruparlos antes: una arquitectura sin demanda detrás es un organigrama con URLs.

## Proceso

### Paso 1. Decide qué tipo de encargo es

Tres escenarios, y cambian lo que entregas:

- **Web nueva**: diseñas el árbol completo, sin restricciones heredadas.
- **Rediseño de una web viva**: cada cambio de ruta cuesta. Necesitas el listado de URLs y, a ser posible, qué páginas reciben tráfico y contactos.
- **Ampliación**: el árbol existe y hay que encajar una sección nueva sin romper lo que hay.

En los dos últimos, si no te dan el listado de URLs, pídelo antes de dibujar nada. Un árbol impecable que obliga a redirigir trescientas URLs sin motivo es trabajo neto negativo.

### Paso 2. Normaliza la oferta antes de tocar la estructura

Para cada servicio anota tres cosas: cómo lo llama el cliente, qué problema resuelve y a quién se le vende. Después:

- **Fusiona** lo que el comprador no distingue, aunque dentro sean equipos distintos.
- **Separa** lo que se vende por separado a compradores distintos, aunque internamente sea el mismo equipo.
- **Traduce** los nombres de marca y los nombres internos. Un servicio que solo se entiende si ya eres cliente no puede ser una sección.

Error típico: el árbol copia el organigrama o el catálogo interno. Las secciones se parecen a las decisiones del comprador, no a los departamentos. Prueba rápida: si alguien que llega por primera vez no sabría en qué sección buscar lo que necesita, la división está mal.

### Paso 3. Elige el eje principal y las secciones de primer nivel

Un solo criterio de división por nivel. Si en el mismo nivel mezclas "por servicio" y "por sector", obligas al visitante a elegir dos veces lo mismo y creas dos caminos hacia la misma venta.

Para elegir el eje, mira dónde está la demanda comercial en las keywords. Si las consultas con intención de compra se formulan por servicio, el eje es servicio y el sector baja un nivel. Si se formulan por sector, al revés. Si hay volumen claro en los dos, el servicio manda arriba y el sector entra como cruce dentro de cada servicio.

Las secciones de primer nivel habituales en B2B: qué se hace, para quién, pruebas (casos y clientes), quiénes somos, recursos o blog, contacto, y precios si se publican. Si una sección no responde ninguna decisión del comprador ni recoge ninguna búsqueda, no es sección: es un bloque en otra página.

### Paso 4. La matriz de servicio por sector: qué combinación merece página

Aquí es donde se hinchan las webs B2B. Seis servicios por ocho sectores son cuarenta y ocho páginas, y cuarenta suelen ser la misma página con el nombre del sector cambiado.

Una combinación merece página propia si cumple **al menos dos de estos tres**:

1. **Demanda propia**: hay consultas con intención comercial para esa combinación, no solo para la genérica.
2. **Oferta distinta**: cambia el alcance, el proceso, las integraciones, la normativa o el precio.
3. **Prueba propia**: existe al menos un caso, un cliente o un dato de ese sector que se pueda contar.

Y una comprobación que no falla: si no puedes escribir trescientas o cuatrocientas palabras que dejen de tener sentido al cambiar el nombre del sector, no es una página.

Las combinaciones que no pasan el filtro van como bloque dentro de la página del servicio, con su propio subtítulo. Si hacen falta landings para campañas de pago, van fuera del árbol indexable y se marcan como tales: eso es paid, no arquitectura.

### Paso 5. Profundidad y rutas

- Toda página comercial a **tres clics o menos** de la home siguiendo enlaces reales, no el sitemap.
- La ruta refleja la jerarquía: `/servicios/<servicio>/` y `/servicios/<servicio>/<sector>/`.
- Carpeta solo cuando va a contener más de una página. Una carpeta con un único hijo es un nivel de más.
- Slug corto, con la keyword principal, sin fechas y sin repetir la carpeta.
- Una página, una ruta. Nada de llegar al mismo contenido por dos caminos distintos.

Decisión frecuente: el blog, dentro del silo o aparte. Por defecto, `/blog/` plano. Meter los artículos en carpetas de servicio obliga a redirigir y no aporta nada que no aporten los enlaces, que es lo que de verdad agrupa.

### Paso 6. El silo se construye con enlaces

Las carpetas ordenan; lo que agrupa es el enlazado. Por cada nodo define:

- Enlace hacia arriba al padre, con migas de pan en nivel 2 o más.
- El padre enlaza a **todos** sus hijos. Sin esto, los hijos son huérfanos aunque la carpeta exista.
- Enlaces laterales entre hermanos cuando se comparan o se complementan de verdad.
- Cada pieza informacional del cluster enlaza a la página comercial de su silo, con un ancla descriptivo.
- Enlace entre silos solo cuando ayuda a quien está leyendo. Si todo enlaza con todo, no hay silos.

### Paso 7. Solapes y huecos en el árbol propuesto

Recorre el árbol nodo a nodo antes de darlo por bueno:

- Dos nodos que responden la misma pregunta con palabras distintas: fusiona y quédate con la ruta más corta.
- Nodo sin keyword y sin función comercial ni de prueba: o es página de apoyo y se queda sin perseguir nada, o sobra.
- Cluster importante sin ningún nodo: hueco, con el tipo de página que haría falta.
- Nodo que solo existe para que la estructura quede simétrica: fuera.

Asigna una keyword principal a cada nodo nuevo, y que esa keyword aparezca una sola vez en todo el árbol.

### Paso 8. Navegación

El menú no es la arquitectura, pero lo que no está enlazado desde ningún sitio no existe.

- Menú principal: las secciones de primer nivel y, como mucho, el segundo nivel del eje principal.
- Lo que no cabe arriba necesita otra puerta: la página índice de su sección, enlaces desde el cuerpo de las páginas o el footer.
- Footer para legales, secciones de apoyo e índices que no caben en el menú.
- Toda página del árbol tiene que ser alcanzable desde al menos otra página del árbol.

### Paso 9. Si hay web existente, el plan de migración

- Tabla de redirecciones **1 a 1**: URL antigua, URL nueva, motivo. Varias antiguas a un mismo destino solo cuando se fusiona el contenido, y el destino tiene que responder lo mismo que respondía el original. Nunca a la home por comodidad.
- Sin cadenas: si A ya redirigía a B y B pasa a C, A apunta directo a C.
- Lista aparte de **no tocar**: páginas que reciben tráfico o contactos y cuya ruta no mejora con el cambio.
- Ejecución por olas: primero lo que se crea nuevo y no rompe nada, después los movimientos de bajo riesgo, al final las comerciales con más tráfico.
- Qué comprobar después: enlaces internos apuntando ya al destino final, sitemap regenerado, menú y migas actualizados, y la cobertura en Search Console las semanas siguientes.

## Qué entregas

1. **Resumen**, en seis líneas: escenario, eje elegido y por qué, número de nodos, cuántos se crean, se mantienen, se fusionan o se retiran, y las tres primeras acciones.
2. **El árbol**, en bloque de texto con sangría, con la ruta de cada nodo.
3. **Tabla de nodos**: ruta, título de trabajo, tipo de página, nivel, padre, keyword principal, intención, estado (crear, mantener, ampliar, fusionar, mover, retirar), enlaces de salida obligatorios y prioridad de 1 a 3.
4. **Matriz de servicio por sector**: cada combinación con su decisión (página, bloque o nada) y qué criterios cumple.
5. **Navegación**: menú principal, submenús y footer.
6. **Reglas de enlazado del silo**, por tipo de nodo.
7. **Tabla de redirecciones** y lista de no tocar, solo si hay web existente.
8. **Olas de ejecución**.
9. **Supuestos y pendiente de verificar**.

## Reglas

- No inventes servicios, sectores, clientes ni casos. Si un criterio pide prueba propia y no te consta, no se da por cumplido.
- No inventes volúmenes de búsqueda, dificultades ni posiciones.
- No rellenes la matriz por combinatoria para que quede completa. Las celdas vacías son parte del resultado.
- No propongas cambiar una ruta que hoy funciona sin un motivo escrito al lado.
- No uses noindex para tapar un solape. Si dos nodos responden lo mismo, se fusionan.
- No cuentes el sitemap XML como enlace: una página que solo está ahí está huérfana.
- No propongas niveles de profundidad que el CMS no pueda sostener sin confirmarlo antes con el usuario.
- No prometas posiciones, tráfico ni plazos. Lo que entregas es un árbol, un mapa de enlaces y un orden de trabajo.
- Marca como supuesto todo nodo cuya keyword no venga de los datos que te han dado.
