---
title: "Cómo prospectar en una feria B2B: skill de outbound para eventos"
description: "Skill que convierte la lista de expositores, ponentes o asistentes de una feria en tres oleadas de outbound, antes, durante y después, para equipos B2B."
nombre: "Outbound alrededor de ferias y eventos"
tema: outbound
pubDate: 2026-12-19
necesita:
  - "Lista de expositores, ponentes o asistentes y su origen"
  - "Qué vendes y tus criterios de cliente ideal"
  - "Si alguien del equipo va y qué días"
  - "Canales disponibles: email, LinkedIn o ambos"
  - "Agenda del evento y export del CRM, si los tienes"
entrega: "Los segmentos de la lista con las oleadas que recibe cada uno, el calendario en días relativos al evento, los mensajes de email y LinkedIn con variables y las reglas de salida."
herramientas: ["listado de expositores", "agenda del evento", "LinkedIn", "export del CRM"]
preguntas:
  - p: "¿Cómo se prospecta en una feria B2B?"
    r: "Escribiendo antes del evento con una propuesta concreta de encuentro o una pregunta sobre lo que la persona va a contar, aprovechando durante el evento lo que acaba de pasar y retomando después con una idea de lo que se habló. Cada momento pide un motivo distinto; repetir el mismo mensaje tres veces no funciona."
  - p: "¿Puedo mandar emails en frío a la lista de asistentes que me da la organización?"
    r: "Depende de las condiciones con las que te la entregan y de la normativa que te aplique. La skill no lo da por hecho: si el origen o el permiso no están claros, lo marca como pendiente y limita ese segmento a LinkedIn."
  - p: "¿Sirve si nadie de mi equipo va al evento?"
    r: "Sí. Cambia el ángulo: en vez de proponer un encuentro, la oleada previa se apoya en el tema que lleva a cada persona al evento, y la oleada durante se elimina si no hay forma de seguir lo que pasa."
  - p: "¿En qué se diferencia de la skill de preparación de feria?"
    r: "La de preparación organiza la visita presencial: a quién ver, la ruta y qué decir en el stand. Esta organiza el contacto escrito alrededor del evento, también con quien no vas a ver en persona."
---

Para prospectar en una feria B2B no basta con ir y repartir tarjetas: la lista de expositores, ponentes y asistentes es una lista de prospección con un motivo de contacto ya incluido, y ese motivo cambia antes, durante y después del evento. Esta skill toma la lista, la limpia, la segmenta por papel en el evento y relación contigo, y devuelve tres oleadas de contacto escrito con el ángulo propio de cada momento, su calendario y sus mensajes.

Compensa cuando tienes una lista de cientos de nombres de un evento de tu sector, vayas o no en persona, y quieres sacarle algo más que un correo masivo de "¿nos vemos allí?".

## Para qué sirve

Un evento concentra durante unos días a buena parte de tu mercado y le da a cada persona un tema del que hablar: su ponencia, lo que expone, lo que ha ido a ver. Es el mejor gancho que vas a tener con muchas de esas cuentas, y suele desperdiciarse.

Cuando se hace a mano o con un prompt suelto falla casi siempre lo mismo. Se escribe a toda la lista con un único mensaje antes del evento y otro igual después, cambiando solo la fecha. Se trata a los expositores como compradores, cuando han ido a vender. Se cargan en una secuencia los emails de la lista de asistentes sin mirar con qué condiciones la entregó la organización. Y se mezclan clientes y oportunidades abiertas con prospectos nuevos, de modo que alguien que está negociando recibe un mensaje en frío.

La skill corrige eso por diseño: cada segmento recibe solo las oleadas que le tocan, cada oleada tiene un motivo distinto y lo que no se puede usar se marca antes de redactar.

## Cómo trabaja

Empieza por el origen de la lista, porque decide qué canales se pueden usar con cada segmento. Una lista pública de ponentes no es lo mismo que una lista de asistentes entregada a patrocinadores, y la skill no asume permisos que no le constan. Para el detalle legal, la skill de [revisar outbound en frío frente al RGPD](/skills/cumplimiento-rgpd-outbound) entra aquí.

Después limpia y segmenta: deduplica por empresa y persona, etiqueta papel, relación, encaje y gancho, y saca de la campaña a clientes, oportunidades abiertas y competidores. Los segmentos se quedan en un número manejable, porque cada uno lleva sus propios mensajes.

Con los segmentos hechos asigna oleadas. Antes, el motivo es la coincidencia o el tema que trae a la persona al evento. Durante, algo que acaba de pasar, que rellena quien lo ha visto. Después, aportar una idea de lo que se habló. Luego fija el calendario en días relativos al evento, con un máximo de toques por oleada y salidas claras, y reparte cada segmento entre email y LinkedIn; si quieres afinar ese reparto, el artículo sobre [LinkedIn y email combinados](/blog/linkedin-y-email-combinados) explica el criterio.

Por último redacta mensajes cortos con variables, siempre abriendo con el gancho de la fila y con una sola petición.

## Un ejemplo

```text
Usa la skill de outbound alrededor de ferias y eventos.

En febrero hay un congreso de recursos humanos en Barcelona,
dos días. Vendemos software de control horario y gestión de
turnos a empresas de más de 200 empleados en España.

Te pego la lista de ponentes y expositores de la web del
congreso y la agenda. La organización nos ha pasado también
una lista de asistentes, no sé con qué condiciones. Irá una
persona del equipo el primer día. Tenemos email en frío y
LinkedIn. Adjunto el export del CRM con las cuentas que
coinciden.
```

Devuelve un resumen con las filas en campaña y fuera, y un aviso sobre la lista de asistentes hasta confirmar sus condiciones. Después, una tabla de segmentos con las oleadas y el ángulo de cada momento, la tabla de contactos con su gancho y fuente, el calendario en días relativos al congreso, los mensajes por segmento y oleada con una versión rellena con una fila real, la lista de cuentas que pasan a su comercial y lo pendiente de verificar.

## Cuándo no usarla

Si lo que necesitas es organizar la visita en persona, con prioridades, ruta por pabellones y qué decir en cada stand, usa la skill de [preparación comercial de feria o evento](/skills/preparacion-de-visita-a-feria); las dos se combinan bien.

Tampoco sirve para promocionar un evento propio ni para captar inscritos: aquí la lista ya existe y es de otro.

Y no busca emails ni comprueba datos por su cuenta. Si la lista solo trae nombres de empresa, sin personas ni cargos, la skill segmentará por cuenta y te dirá qué falta antes de escribir a nadie.
