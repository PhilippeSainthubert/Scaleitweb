---
name: auditoria-rastreo-bots-ia
description: Audita si los bots de IA pueden leer un sitio web y decide qué conviene permitir y qué bloquear. Revisa el robots.txt tal y como lo sirve el servidor, las cabeceras de indexación, las reglas del CDN o del WAF y una muestra de logs de acceso, separa los bots de entrenamiento de los que alimentan las citas en respuestas y de los que piden una URL porque lo ha pedido un usuario, detecta bloqueos que nadie decidió, y entrega el robots.txt propuesto con su plan de aplicación por capas. Úsala cuando pidan si bloquear o permitir GPTBot en robots.txt, si ClaudeBot o PerplexityBot pueden rastrear la web, qué hace Google-Extended, por qué los asistentes de IA no citan el sitio, o cómo definir la política de acceso de los bots de IA.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-rastreo-bots-ia
---

# Auditoría de acceso de los bots de IA

Esta skill entrega el diagnóstico de qué bots de IA pueden leer tu sitio hoy, la política de acceso que conviene a tu negocio y el robots.txt propuesto con su plan de aplicación. No toca el servidor y no garantiza que ningún bot obedezca lo que escribas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Dominio exacto** y subdominios con contenido público (blog, documentación, ayuda, tienda). Cada subdominio tiene su propio robots.txt.
2. **El robots.txt actual**, pegado tal cual lo devuelve el navegador, no el del repositorio. También el de cada subdominio.
3. **De qué vive el contenido**, en dos frases: si es el producto que se paga o el anzuelo que trae clientes.
4. **Qué quieres conseguir**: que te citen en respuestas de IA, que no te usen para entrenar, frenar el consumo de servidor, o una mezcla.

Opcional y muy útil: una muestra de logs de 7 a 30 días con fecha, user agent, IP, URL, código de respuesta y bytes; qué CDN, WAF o proxy hay delante y qué protecciones tiene activas; las cabeceras de respuesta de dos o tres URLs representativas.

Sin logs se puede trabajar: el robots.txt dice qué permites, no qué pasa. Dilo en la primera línea de la entrega y marca con `[sin logs]` toda conclusión sobre comportamiento real. Si no puedes abrir URLs, pide que te peguen lo que no veas y no supongas el contenido de ningún fichero.

## Proceso

### Paso 1. Decide qué estás decidiendo, antes de mirar ficheros

Hay tres permisos distintos que casi todo el mundo mete en el mismo saco, y confundirlos arruina la decisión:

- **Entrenamiento**: el bot descarga para entrenar modelos. Bloquearlo no te quita de las respuestas de hoy.
- **Índice de respuestas**: el bot mantiene un índice que el asistente consulta al responder. Bloquearlo sí te deja fuera de las citas.
- **Petición en vivo**: el asistente va a por una URL concreta porque un usuario la ha pegado. Bloquearlo hace que tu propia página no se pueda leer cuando alguien la lleva a la conversación.

Cada proveedor usa tokens distintos para cada función y los cambia. Monta la tabla de tokens consultando la documentación oficial de cada empresa en el momento de la auditoría, y di de dónde sale cada uno. No tires de memoria: un token mal escrito es una regla que no se aplica y nadie se entera.

Google merece aviso aparte: el control del uso en sus productos de IA y el rastreo para la Búsqueda son cosas separadas. Compruébalo en su documentación antes de recomendar nada, porque tocar por error el rastreo de búsqueda es el daño más caro de esta auditoría.

Cierra el paso con una frase: qué permisos quiere la empresa, por orden.

### Paso 2. Lee el robots.txt que sirve el servidor

Trabaja con el fichero que devuelve cada host, en HTTP y HTTPS, con www y sin www. Anota:

- **Código de respuesta**. Un 404, o un 200 que devuelve la página de error en HTML, no es un robots.txt válido, y cada bot decide por su cuenta qué hacer ante un 5xx.
- **Qué grupo aplica a cada bot**. Si existe un grupo con su nombre, sigue ese y el de `*` deja de contar para él. Este es el fallo más repetido: se añade un `Disallow` en el grupo genérico creyendo que cubre a todos.
- **Reglas en conflicto**. Entre un `Allow` y un `Disallow` que casan con la misma URL suele ganar la más específica, pero no todos resuelven igual. Si una ruta importante depende de ese empate, reescríbela para que no haya duda.
- **Mayúsculas y comodines**. El nombre del bot no distingue mayúsculas; la ruta sí.
- **Directivas no estándar** o que solo entiende un rastreador: quedan marcadas como sin garantía.

Error típico: auditar el dominio principal y dar por hecho que cubre el blog alojado en un subdominio. No lo cubre.

### Paso 3. Comprueba las cabeceras y las metaetiquetas

El robots.txt dice si se puede descargar la página. Las cabeceras y metaetiquetas de indexación dicen qué se puede hacer con ella, y solo las lee quien llega a descargarla. Si bloqueas a un bot en robots.txt, nunca verá la etiqueta que le prohíbe indexar: las dos capas juntas se anulan.

Revisa en dos o tres URLs representativas la cabecera de indexación de la respuesta, su equivalente en el HTML y cualquier directiva que limite el fragmento que se puede mostrar, porque de ese fragmento salen las citas.

Si encuentras cabeceras o metaetiquetas que prohíben el uso en IA, dilo tal cual: declaran una intención, no son un estándar adoptado y no obligan a nadie.

### Paso 4. Busca el muro que nadie decidió poner

Aquí aparecen la mayoría de las sorpresas. Con el robots.txt abierto de par en par, un bot puede estar recibiendo un bloqueo del CDN, del WAF, de una protección automática contra bots, de un límite de peticiones, de un filtro por país o de una verificación con JavaScript. Para un bot, un reto que no puede resolver es una puerta cerrada.

Pide al usuario que compruebe en el panel de su proveedor qué reglas afectan a bots automáticos. No supongas cómo se llama cada opción ni qué hace por defecto: cambia y depende del plan contratado.

Mira también si el contenido es legible: páginas que solo se pintan con JavaScript, muros de registro, avisos que tapan el texto y PDF sin versión HTML. Acceso permitido y contenido legible no son lo mismo.

### Paso 5. Cruza la muestra de logs

Agrupa las peticiones por familia de user agent y calcula para cada una: peticiones, días con actividad, códigos de respuesta, secciones visitadas y bytes servidos. Cómo leerlo:

- **Permitido y con una proporción alta de 4xx o 5xx**: hay un bloqueo que contradice tu robots.txt. Es el hallazgo prioritario, porque crees que te leen y no te leen.
- **Permitido y con cero peticiones en todo el periodo**: o lo paran antes de llegar al log, o nunca ha encontrado el sitio. Compruébalo antes de concluir.
- **Bloqueado y entrando con respuestas correctas**: la regla no se aplica. Revisa el grupo y, si está bien escrito, es un bot que lo ignora.
- **Consumo desproporcionado**: se lleva buena parte de los bytes o repite las mismas URLs. Esa conversación ya no es de visibilidad, es de coste.

El user agent se puede falsificar. Antes de dar por bueno que un bot concreto te visita, usa el método de verificación que publique su proveedor, por DNS inverso o por rangos de IP. Lo no comprobado así se marca como no verificado.

### Paso 6. Propón la política, bot a bot

Para cada bot decide entre permitir todo, permitir una parte o bloquear, con el motivo en una línea:

- Si el contenido es el anzuelo y quieres aparecer en respuestas, permite índices y peticiones en vivo, y discute solo el entrenamiento.
- Si el contenido es el producto que se vende, protege la parte de pago y deja abierto el escaparate.
- Si el problema es el coste de servidor, la respuesta está en el límite de peticiones, no en el robots.txt.
- Bloquea lo que no debería ser público: zonas privadas, entornos de pruebas, carritos, buscadores internos.

Lo que no puedas argumentar en una línea se queda como pregunta para el negocio, no como regla escrita.

### Paso 7. Escribe el resultado y el plan de aplicación

Entrega el robots.txt completo y comentado, con un grupo por bot y sin depender de empates entre reglas. Ordena la aplicación por capas, porque cada una hace algo distinto: el robots.txt declara la intención para quien la respeta, el CDN o el WAF es lo único que bloquea de verdad, y las cabeceras limitan el uso de lo ya descargado.

Cierra con las comprobaciones: volver a pedir el fichero desde el navegador, revisar que el rastreo de búsqueda sigue igual y releer los logs pasados unos días.

## Qué entregas

1. **Veredicto**, en cinco líneas: qué bots pueden leerte hoy, el bloqueo involuntario más grave, qué cambia la política propuesta y qué quedó sin verificar.
2. **Tabla de estado por bot**: bot, para qué sirve (entrenamiento, índice, petición en vivo), qué dice el robots.txt, qué dicen las cabeceras, qué dicen los logs, verificado sí o no, y acceso real (sí, parcial, no, desconocido).
3. **Tabla de decisión**: bot, decisión, motivo en una línea, qué se gana y qué se pierde.
4. **robots.txt propuesto**, en un bloque de código, listo para copiar, con los subdominios que necesitan fichero propio.
5. **Plan de aplicación por capas**: qué se cambia en robots.txt, qué en el CDN o el WAF, qué en cabeceras, en qué orden.
6. **Comprobaciones posteriores**: qué mirar y cuándo.
7. **Pendiente de verificar**: tokens por confirmar en documentación oficial, bots no verificados y todo lo marcado con `[sin logs]`.

## Reglas

- No inventes nombres de bots, tokens de user agent, rangos de IP ni directivas. Lo que no esté en lo que te han dado o no hayas comprobado en la documentación oficial del proveedor se marca como pendiente de verificar.
- No describas menús ni comportamientos por defecto de un CDN, un WAF o un panel de hosting. Di qué tiene que comprobar el usuario.
- No des por hecho el contenido de un robots.txt que no has leído, ni que el del repositorio es el que se sirve.
- No confundas lo que un fichero declara con lo que pasa de verdad. Sin logs no hay afirmación sobre comportamiento real.
- No prometas que bloquear un bot impide que el contenido acabe en un modelo, ni que permitirlo hace que te citen. Ni una cosa ni la otra está en tu mano.
- No recomiendes bloquear sin decir qué se pierde, ni permitir sin decir qué se expone.
- No listes en robots.txt rutas privadas o de pago para esconderlas: eso publica el mapa de dónde están.
- No apliques nada: esta skill audita y propone, los cambios los hace el usuario.
