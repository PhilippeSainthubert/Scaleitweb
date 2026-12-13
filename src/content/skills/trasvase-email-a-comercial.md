---
title: "Cuándo pasar un lead de marketing a ventas por email: skill"
description: "Skill que define qué señales de tus flujos de email avisan al comercial, cómo es ese aviso interno y qué primer mensaje humano recibe el lead."
nombre: "Paso de email a seguimiento comercial"
tema: email
pubDate: 2026-12-14
necesita:
  - "Los flujos de email activos y los enlaces de cada email"
  - "El proceso de ventas y cuántos leads atiende cada comercial"
  - "Export de actividad de email de tres a seis meses"
  - "Qué contactos acabaron en reunión u oportunidad"
entrega: "Una tabla de disparadores validados con tu histórico, las reglas de qué pasa con la automatización al saltar el aviso, la plantilla del aviso interno y el primer mensaje del comercial para cada tipo de señal."
herramientas: ["Flujos de automatización", "CRM", "Registro de actividad de email"]
preguntas:
  - p: "¿Qué señal de email indica que un lead está listo para ventas?"
    r: "La más fiable es una respuesta escrita por una persona a un email automático. Después vienen los clics en enlaces de alta intención, como precios o demo, sobre todo combinados con encaje en tu perfil de cliente o con otra señal cercana en el tiempo. La skill comprueba cada una contra tu histórico antes de usarla."
  - p: "¿Puedo avisar al comercial cuando un lead abre varios emails?"
    r: "No conviene. Algunos clientes de correo registran aperturas que nadie hizo, así que el aviso salta con contactos que no han leído nada. La skill usa las aperturas como contexto, nunca como disparador."
  - p: "¿El comercial debe decirle al lead que ha visto su clic?"
    r: "No. Mencionar el rastreo suena a vigilancia y corta la conversación. El primer mensaje se apoya en el tema del contenido que interesó, no en el comportamiento medido."
---

Esta skill decide cuándo pasar un lead de marketing a ventas por email: qué respuestas y clics de tus flujos automáticos disparan un aviso al comercial, y cuáles son ruido. Además escribe el aviso interno que recibe ventas y el primer mensaje humano que manda el comercial, para que el paso del nurturing a la conversación no se note como un salto.

Compensa cuando tienes flujos de email funcionando y la sensación de que leads con interés real se quedan dentro recibiendo emails automáticos, o al revés, cuando ventas recibe tantas alertas que ya no abre ninguna.

## Para qué sirve

El paso de marketing a ventas por email suele fallar por uno de dos extremos. En el primero no hay ningún aviso: alguien responde a un email de nurturing con una pregunta, la respuesta se pierde en un buzón que nadie mira y el flujo sigue mandándole emails. En el segundo se avisa de todo: cada apertura o clic genera una tarea, ventas se ahoga en alertas de contactos que solo pasaron por ahí y deja de fiarse del sistema.

Con un prompt suelto sale una lista genérica de "señales de intención" que trata igual una apertura que una respuesta, no distingue los clics de los filtros de seguridad de los de una persona y no tiene en cuenta cuántos avisos puede trabajar tu equipo. Y casi nunca se ocupa de lo que viene después: qué hace la automatización cuando entra el comercial y qué le dice al lead sin sonar a que lo estaban vigilando.

## Cómo trabaja

Empieza por la capacidad de ventas, no por las señales. Cuántos avisos puede trabajar el equipo en el día marca el techo, y cualquier regla que lo supere acaba ignorada.

Después hace inventario de los eventos de tus flujos y clasifica cada enlace por adónde lleva: precios, demo o agenda pesan más que un artículo. Antes de elegir, limpia el ruido: aperturas, clics automáticos de filtros de seguridad, respuestas de ausencia y bajas. Ese orden importa porque una señal que parece buena en el export puede ser casi toda bots.

Con el ruido fuera, cruza cada señal candidata con los contactos que llegaron a reunión u oportunidad en tu CRM y se queda con dos a cinco disparadores, endureciendo con encaje de perfil los que dan demasiado volumen. Las señales con pocos casos quedan marcadas como provisionales. Si quieres un sistema de puntos completo con el comportamiento de email, eso lo hace la skill de [lead scoring aplicado a email](/skills/lead-scoring-para-email); esta se queda en los disparadores que merecen una persona.

Luego fija qué pasa con la automatización: el lead que responde sale del flujo, quién es el dueño desde ese momento, cuánto tiempo sin repetir avisos y qué ocurre si ya tiene comercial asignado. Si el reparto entre comerciales está sin resolver, conviene montarlo antes con las [reglas de enrutamiento y reparto de leads](/skills/reglas-enrutamiento-leads).

Por último escribe el aviso, que se lee en diez segundos y dice por qué llamar ahora, y el primer mensaje del comercial para cada tipo de disparador, con su seguimiento y la regla para devolver el lead al flujo si no hay conversación.

## Un ejemplo

```text
Usa la skill de paso de email a seguimiento comercial.

Tenemos tres flujos: bienvenida tras descargar una guía
(4 emails), nurturing mensual y reactivación de leads de
más de 6 meses. Te pego los enlaces de cada email.

Somos dos comerciales y entre los dos atendemos unos
15 leads nuevos a la semana. Los avisos llegan por correo
y nadie los mira.

Te adjunto el export de actividad de email de los últimos
cuatro meses y la lista de contactos que tuvieron reunión.
```

Devuelve un resumen con los avisos semanales previstos frente a lo que el equipo puede atender, la tabla de disparadores con su condición, su filtro de ruido, lo que dice el histórico y su prioridad, las señales descartadas con el motivo, las reglas de salida o pausa de cada flujo, la plantilla del aviso y los primeros mensajes con su seguimiento. Las cifras salen de los datos que pegues: la skill no promete un aumento de reuniones, propone cómo medirlo a las cuatro semanas.

## Cuándo no usarla

Si todavía no tienes claro qué es un lead cualificado ni qué compromiso hay entre marketing y ventas, empieza por [definir MQL, SAL y SQL con criterios medibles](/skills/definicion-mql-sql-sal). Sin esa definición, cualquier aviso se discute en lugar de trabajarse.

Tampoco sirve para prospección en frío: las respuestas a una campaña de outbound se clasifican y contestan con otro criterio.

Si tus flujos tienen muy poco volumen o no guardas el registro de actividad, la skill funciona, pero todas las señales quedan como provisionales y el valor está más en el aviso y en el mensaje que en la selección de disparadores.

Y si ventas no da abasto ni para contestar a quien responde, el problema no son las señales: es capacidad del equipo, y la skill te lo dirá.
