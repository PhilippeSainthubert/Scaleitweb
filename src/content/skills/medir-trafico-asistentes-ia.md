---
title: "Cómo medir el tráfico que viene de ChatGPT: skill de medición"
description: "Cómo medir el tráfico que viene de ChatGPT, Perplexity, Copilot o Gemini: una skill que lo aísla en GA4, lo separa de los bots y calcula su valor."
nombre: "Medición de tráfico que llega desde IA"
tema: geo
pubDate: 2026-12-05
necesita:
  - "Export de adquisición de 6 a 12 meses con origen, medio, sesiones y conversiones"
  - "Qué cuenta como conversión de verdad y qué es conversión blanda"
  - "Tus dominios, subdominios y herramientas externas por las que pasa el usuario"
  - "Opcional: muestra de logs de servidor, leads del CRM por canal, ticket medio y tasa de cierre"
entrega: "La lista de referencias que identifica a cada asistente, el esquema de UTM, las reglas de agrupación de canal y la separación entre visitas y peticiones automáticas. Añade el rango estimado de tráfico escondido en el directo, la tabla de conversiones por asistente y por página, el valor con sus supuestos y la especificación del informe."
herramientas: ["Google Analytics 4", "Looker Studio", "Logs de servidor", "Export del CRM"]
preguntas:
  - p: "¿Se puede saber cuánto tráfico llega desde ChatGPT en GA4?"
    r: "Una parte sí: los clics que llegan con la referencia del asistente aparecen entre las filas de referencia y se pueden agrupar en un canal propio. Lo que no se ve es lo que llega desde una aplicación de escritorio o móvil o de un copiado y pegado de la URL, que cae en directo. La skill aísla lo medible y acota lo demás como rango estimado."
  - p: "¿Se pueden poner UTM a los enlaces que ChatGPT muestra en una respuesta?"
    r: "No. Esos enlaces los genera el modelo, no tú, y no puedes añadirles parámetros. El esquema de UTM sirve para lo que sí controlas: un asistente o chatbot que publicas, una integración propia o un feed que entregas a una plataforma."
  - p: "¿Las visitas de los rastreadores de IA cuentan como tráfico?"
    r: "No, y mezclarlas infla el informe. La petición que hace el sistema de un asistente para leer tu página casi nunca aparece en la analítica basada en JavaScript, pero sí en los logs. Se reporta aparte, como señal de qué contenido tuyo se está leyendo."
  - p: "¿En qué se diferencia de una auditoría de menciones en IA?"
    r: "La auditoría de menciones mira si te nombran dentro de las respuestas. Esta skill mira qué pasa después del clic: cuántas visitas y conversiones llegan, de qué páginas y cuánto valen. Se complementan, porque la mayoría de las menciones no generan visita."
---

Esta skill monta el sistema para medir el tráfico que viene de ChatGPT, Perplexity, Copilot o Gemini: cómo identificarlo en tus propios datos, cómo separarlo del resto de canales en el informe, cuánto de ese tráfico se está escondiendo en el directo y qué conversiones trae. Medir el tráfico de ChatGPT en GA4 se hace por la referencia que deja el clic, se completa con los logs de servidor para separar personas de rastreadores, y se cierra con una vista de informe que se mira una vez al mes.

Compensa cuando alguien de dirección pregunta si la IA está trayendo negocio, cuando el canal de referencia tiene filas raras que nadie sabe clasificar, o cuando hay inversión en contenido pensado para aparecer en respuestas de IA y no hay forma de ver si sirve de algo.

## Para qué sirve

El problema no es que el dato no exista, es que está repartido en tres sitios que no hablan entre ellos. Una parte llega como referencia y se pierde entre decenas de dominios sin agrupar. Otra parte llega sin referencia y engorda el directo. Y una tercera, las peticiones que hace el sistema del asistente para leer tus páginas, solo aparece en los logs y no es tráfico humano, aunque se cuela en cualquier informe hecho deprisa.

Hecho a mano se cae por dos sitios. El primero es coger una lista de dominios de internet y dar por hecho que esos son todos: cada asistente entra con varias formas, y lo que no está en la lista se queda fuera del canal sin que nadie se entere. El segundo es leer tasas de conversión sobre muestras diminutas y sacar conclusiones de un canal que tiene veinte sesiones al mes.

Con un prompt suelto sale la explicación genérica de qué es un referrer y una lista de dominios sin comprobar, sin mirar tus filas, sin separar bots y, a menudo, prometiendo que puedes etiquetar con UTM los enlaces de las respuestas. No puedes: esos enlaces los escribe el modelo. Ese es el punto donde se rompe casi toda la medición improvisada de este canal, como ya pasa cuando se intenta [medir si la IA te cita](/blog/medir-si-la-ia-te-cita).

## Cómo trabaja

Primero construye la lista de identificación desde tu export, no desde una lista prestada: recorre las filas de referencia y las de sin asignar, agrupa por asistente las variantes que aparecen de verdad y deja fuera lo que no se pueda atribuir con certeza. Ahí mismo separa el asistente del buscador con respuestas de IA, porque ese clic llega como orgánico y no se puede aislar en adquisición.

Después distingue tres cosas que siempre se mezclan: visita humana, petición automática y mención sin clic. Con los logs se separan las dos primeras por user agent y por comportamiento, y la tercera queda fuera del alcance.

Con la identificación cerrada, define el esquema de UTM para lo que sí controlas, escribe las reglas de agrupación con su orden y estima el tráfico escondido en el directo con las fuentes que haya, siempre como rango. El orden importa porque las reglas van después de la identificación: escribir condiciones antes de saber qué variantes existen deja fuera la mitad del canal.

Cierra con conversiones y valor, con un umbral explícito de volumen para no leer ruido, y con la especificación de la vista de informe y su cadencia.

## Un ejemplo

```text
Usa la skill de medición de tráfico que llega desde IA.

Te paso el export de adquisición de los últimos 12 meses por mes
con origen, medio, sesiones y conversiones, el mismo export
cruzado con página de destino, y una muestra de logs del CDN de
noviembre con fecha, user agent, referencia y URL.

La conversión que cuenta es la solicitud de demo. Tenemos la web
principal, el blog en un subdominio y las reuniones se reservan
en una herramienta externa. Vendemos software de gestión a
despachos profesionales en España.
```

Lo que devuelve es la tabla de identificación por asistente con sus variantes y su nivel de confianza, el esquema de UTM con lo que queda fuera, las reglas de agrupación en su orden, la separación entre visitas y peticiones automáticas, el rango estimado de tráfico no atribuido con su método, la tabla de conversiones por asistente y por página de destino, el valor con la cadena de supuestos y la especificación del informe.

## Cuándo no usarla

No mide menciones. Si lo que quieres saber es en qué porcentaje de respuestas apareces y con qué competidores, eso es otra cosa y se hace con la [auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca).

No recupera el tráfico que llegó sin referencia. Una parte de este canal es invisible por diseño y ninguna regla la reconstruye: lo honesto es acotarla con un rango y decir de dónde sale.

No sirve para el problema contrario. Si lo que pasa es que pierdes clics porque la respuesta de IA resuelve la consulta dentro del buscador, eso se analiza con el [análisis de caída de clics por IA](/skills/perdida-trafico-por-ia).

Y si el canal tiene veinte sesiones al mes, el informe dirá eso. Montar el sistema sigue valiendo la pena para tener línea base, pero no esperes conclusiones sobre rentabilidad con esa muestra.
