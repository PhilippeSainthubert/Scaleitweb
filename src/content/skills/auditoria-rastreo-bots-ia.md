---
title: "Bloquear o permitir GPTBot en robots.txt: la skill que audita"
description: "Bloquear o permitir GPTBot en robots.txt: una skill que audita si los bots de IA pueden leer tu web y propone la política de acceso que conviene."
nombre: "Auditoría de acceso de los bots de IA"
tema: geo
pubDate: 2026-12-07
necesita:
  - "El robots.txt actual del dominio y de cada subdominio"
  - "Qué vende la empresa y si el contenido es el producto o el anzuelo"
  - "Qué quieres conseguir: citas, no entrenar, o bajar consumo"
  - "Opcional: una muestra de logs de acceso de 7 a 30 días"
  - "Opcional: qué CDN o WAF hay delante y qué protecciones tiene activas"
entrega: "El estado de acceso real de cada bot de IA cruzando robots.txt, cabeceras, CDN y logs, la decisión propuesta para cada uno con lo que se gana y lo que se pierde, y el robots.txt listo para copiar con su plan de aplicación por capas."
herramientas: ["robots.txt", "Logs de servidor", "Cloudflare", "Cabeceras HTTP"]
preguntas:
  - p: "¿Conviene bloquear GPTBot en el robots.txt?"
    r: "Depende de si tu contenido es el producto que vendes o el escaparate que trae clientes. La skill separa el bot que descarga para entrenar del que mantiene el índice del que salen las citas, porque bloquear el primero y el segundo tiene consecuencias muy distintas."
  - p: "¿Bloquear un bot en robots.txt lo impide de verdad?"
    r: "No. El robots.txt es una declaración que respeta quien quiere. Lo único que bloquea de verdad es la capa de servidor, CDN o WAF, y por eso la skill entrega el plan en capas y no solo el fichero."
  - p: "¿Por qué hacen falta los logs si ya tengo el robots.txt?"
    r: "Porque el fichero dice qué permites y los logs dicen qué pasa. El hallazgo más frecuente es un bot permitido que recibe errores por una protección del CDN que nadie recuerda haber activado."
  - p: "¿Esta skill cambia algo en mi servidor?"
    r: "No. Audita, decide y escribe el fichero propuesto con el orden de aplicación. Los cambios los haces tú o quien lleve la infraestructura."
---

Esta skill audita si GPTBot, ClaudeBot, PerplexityBot, Google-Extended y el resto de bots de IA pueden leer tu web, y propone qué conviene permitir y qué bloquear. Cruza cuatro fuentes que casi nunca se miran juntas: el robots.txt tal y como lo sirve el servidor, las cabeceras de indexación, las reglas del CDN o del WAF, y una muestra de logs de acceso.

Compensa cuando sospechas que los asistentes de IA no te citan y no sabes si es porque no te encuentran, porque los estás bloqueando sin querer o porque simplemente no hay nada que citar.

## Para qué sirve

La decisión de permitir o bloquear bots de IA se suele tomar en una reunión de diez minutos, con una frase del tipo "que no nos entrenen gratis", y se ejecuta pegando tres líneas en el robots.txt sacadas de un hilo. El problema es que esas tres líneas mezclan permisos que no son el mismo: hay bots que descargan para entrenar modelos, bots que mantienen el índice que el asistente consulta cuando responde, y bots que van a por una URL concreta porque un usuario la ha pegado en el chat. Bloquear el primero no te quita de las respuestas de hoy. Bloquear el segundo te deja fuera de las citas. Bloquear el tercero hace que tu propia página no se pueda leer cuando alguien la lleva a la conversación.

El fallo contrario es igual de común: la empresa cree que lo tiene todo abierto y lleva meses devolviendo errores a bots que sí quiere dejar entrar, porque hay una protección contra bots en el CDN que nadie recuerda haber activado. Eso no se ve en el robots.txt, solo en los logs.

Y hay un detalle de sintaxis que tumba muchas políticas: si un bot tiene su propio grupo en el fichero, el grupo genérico deja de aplicarle. La regla que creías global no le llega. Si quieres el panorama completo de qué cambia con la IA y qué es lo de siempre, está en [GEO y SEO: qué cambia de verdad](/blog/geo-y-seo-que-cambia).

## Cómo trabaja

El orden va de decidir a comprobar, y acaba en el fichero. Escribir el robots.txt primero es lo que lleva a copiar reglas sin saber qué apagan.

Primero fija qué está decidiendo la empresa: entrenamiento, índice de respuestas o petición en vivo, por orden de prioridad. Y monta la tabla de tokens de user agent consultando la documentación oficial de cada proveedor en ese momento, porque cambian y un token mal escrito es una regla que no se aplica sin que nadie se entere.

Después lee el robots.txt que sirve el servidor, no el del repositorio, en cada host y subdominio: qué grupo aplica a cada bot, qué pasa con las reglas en conflicto y qué directivas no tienen garantía. Luego la capa de cabeceras, que dice qué se puede hacer con la página una vez descargada y que un bot bloqueado nunca llegará a leer.

El paso que más sorpresas da es el del CDN y el WAF, donde aparecen los bloqueos que nadie decidió. Y al final, los logs: peticiones, códigos de respuesta y bytes por familia de user agent, con la advertencia de que el user agent se puede falsificar y de que hay que verificarlo por DNS inverso o por rangos de IP antes de darlo por bueno. Con eso ya se puede decidir bot a bot y escribir el fichero.

## Un ejemplo

```text
Usa la skill de auditoría de acceso de los bots de IA.

Dominio: dominio.com, con el blog en blog.dominio.com.
Te pego los dos robots.txt y una muestra de logs de 14 días.
Vendemos software de gestión a despachos profesionales; el
contenido del blog es captación, no producto.
Tenemos Cloudflare delante y creo que hay algo activado
contra bots, pero no sé qué.

Queremos que nos citen en ChatGPT y Perplexity, y no nos
entusiasma que nos usen para entrenar.
```

Lo que devuelve es el veredicto en cinco líneas, la tabla de estado de cada bot cruzando las cuatro fuentes con su acceso real, la tabla de decisión con lo que se gana y lo que se pierde en cada caso, el robots.txt propuesto en un bloque de código para cada host, el plan de aplicación ordenado por capas y la lista de lo que queda pendiente de verificar.

## Cuándo no usarla

No es un plan de visibilidad en IA. Dejar la puerta abierta no hace que te citen: para eso hace falta que existan páginas que respondan bien a lo que la gente pregunta, y ese trabajo empieza en otro sitio, por ejemplo en [cómo puede una empresa B2B aparecer en ChatGPT](/blog/aparecer-en-chatgpt-b2b).

Tampoco sustituye a la medición. Si lo que quieres saber es cuánta gente llega de verdad desde los asistentes, eso se mira en analítica con la skill de [medir el tráfico que llega desde IA](/skills/medir-trafico-asistentes-ia), no en los logs de rastreo.

Y si la decisión que tienes delante es jurídica, de propiedad intelectual o de contrato con un proveedor, esta skill no la resuelve: te dice qué puede leerse hoy y qué consecuencias tiene cada opción, y hasta ahí llega.
