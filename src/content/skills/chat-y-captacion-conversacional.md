---
title: "Cómo usar el chat de la web para captar leads: skill B2B"
description: "Skill que decide en qué páginas activar el chat de tu web B2B, escribe los mensajes proactivos y el guion de cualificación y define el traspaso a ventas."
nombre: "Chat y captación conversacional en la web"
tema: cro
pubDate: 2026-12-13
necesita:
  - "Mapa de páginas, con visitas y conversiones si las tienes"
  - "Proceso comercial actual con un lead entrante"
  - "Qué vendes, a quién y ticket aproximado"
  - "Quién atenderá el chat y en qué horario"
  - "Transcripciones de chats anteriores (opcional)"
entrega: "Un mapa de páginas con el tipo de chat de cada una, los mensajes proactivos con su disparador, el guion de cualificación en árbol y la tabla de traspaso a ventas con plazos y campos del CRM."
herramientas: ["Mapa de páginas", "Transcripciones de chat", "CRM", "GA4"]
preguntas:
  - p: "¿En qué páginas conviene poner el chat en una web B2B?"
    r: "Con mensaje proactivo, en las páginas de decisión: precios, demo, contacto, comparativas y servicios concretos. En el blog suele bastar con un chat disponible sin mensaje, o ninguno si el equipo es pequeño, para no llenar la bandeja de preguntas sin intención de compra."
  - p: "¿Necesito un equipo atendiendo el chat todo el día?"
    r: "No, pero sí saber qué puedes cumplir. La skill empieza por tu capacidad de respuesta real y, si no hay nadie para contestar en minutos, propone un chat asíncrono o un bot que cualifica y agenda, en lugar de mensajes que prometen una atención que no llega."
  - p: "¿Sirve para un chatbot con IA?"
    r: "Sí. El guion de cualificación y las reglas de traspaso son la base del comportamiento del bot. La skill no escribe el prompt de sistema ni configura la herramienta: eso va después."
---

Esta skill te dice cómo usar el chat de la web para captar leads en B2B: en qué páginas activarlo, qué mensaje proactivo mostrar en cada una, qué preguntar para cualificar y cómo llega cada conversación a ventas sin perderse. Parte de tu mapa de páginas, de tu proceso comercial actual y, si las tienes, de las transcripciones de chats anteriores.

Compensa cuando ya tienes chat instalado y genera conversaciones pero pocas reuniones, cuando vas a instalarlo y quieres decidir antes de encenderlo en toda la web, o cuando ventas se queja de que los leads del chat llegan tarde, incompletos o sin encaje.

## Para qué sirve

El chat de una web B2B suele fallar por motivos que no tienen que ver con el texto del mensaje. Se activa en todas las páginas con el mismo "¿En qué puedo ayudarte?", el blog llena la bandeja de preguntas sin intención de compra, y las conversaciones buenas, las que llegan desde precios o desde una página de servicio, se mezclan con el resto.

Luego viene el traspaso. El visitante deja su email, alguien lo ve horas después en una bandeja compartida, el comercial le llama sin haber leído la conversación y repite las mismas preguntas. En el CRM el lead aparece como "directo" o sin origen, así que nadie puede saber si el chat aporta algo.

Con un prompt suelto el asistente suele devolver una lista de mensajes proactivos ingeniosos y un guion de diez preguntas que se parece demasiado a un formulario. Falta lo que decide si el canal funciona: quién responde, en cuánto tiempo y qué pasa con cada tipo de visitante.

## Cómo trabaja

El orden va de lo que limita a lo que se escribe.

Primero fija la capacidad de respuesta: horario cubierto, plazo de primera respuesta que el equipo puede cumplir y qué ocurre fuera de horario. Si nadie puede contestar en minutos, lo dice y propone un modelo asíncrono o un bot con agenda. Empezar por aquí evita diseñar mensajes que prometen algo que nadie sostiene.

Después clasifica las páginas por intención: decisión, evaluación, aprendizaje, soporte y el resto. Cada tipo recibe un tratamiento distinto, desde chat proactivo hasta chat desactivado, y si hay datos de tráfico y conversión prioriza las páginas de decisión que convierten poco.

Con eso escribe los mensajes proactivos, uno por página, ligados a lo que el visitante está mirando y con un disparador propuesto que se marca como punto de partida a ajustar. Si hay transcripciones, los mensajes salen de las preguntas reales que hace la gente en cada página.

El guion de cualificación es un árbol corto: primero ayuda, luego pregunta solo lo que cambia el destino, y pide el email cuando hay un motivo para darlo. Cada rama termina en un sitio: agenda con ventas, recurso y seguimiento, respuesta útil sin pasar a ventas, soporte o salida.

Por último define el traspaso: quién recibe cada rama, por qué canal, en qué plazo y qué campos llegan al CRM, incluido el resumen de la conversación y el origen marcado como chat. Si quieres afinar las reglas de reparto entre comerciales, la skill de [reglas de enrutamiento de leads](/skills/reglas-enrutamiento-leads) entra en ese detalle. Si el chat lo atiende un agente de IA, el [diseño del traspaso de agente a humano](/skills/traspaso-agente-a-humano) completa los disparadores y los mensajes del relevo.

## Un ejemplo

```text
Usa la skill de chat y captación conversacional.

Somos una consultora de software de gestión para empresas
industriales de 50 a 500 empleados. Ticket medio alto,
ciclo de varios meses.

Te pego el listado de páginas con visitas y formularios
enviados de los últimos tres meses.

Proceso actual: los formularios llegan a un buzón compartido
y una persona de ventas los revisa por la mañana.

El chat lo atenderían dos comerciales de 9 a 18.
Te paso también 60 conversaciones exportadas del chat
que tenemos activo en toda la web.
```

Devuelve un veredicto corto (por ejemplo, desactivar el proactivo en el blog, concentrarlo en precios y en las páginas de servicio, y resolver primero el buzón compartido), la tabla de páginas con el tipo de chat y el disparador de cada una, los mensajes proactivos indicando cuáles salen de las conversaciones exportadas y cuáles son hipótesis, el árbol de cualificación con la pregunta exacta en cada nodo, la tabla de traspaso con plazos dentro y fuera de horario y los indicadores para revisar el guion tras las primeras semanas.

## Cuándo no usarla

Si tu web recibe muy pocas visitas en páginas de decisión, el chat no va a cambiar mucho: el problema es de tráfico o de mensaje, y antes conviene una [auditoría de la landing](/skills/auditoria-landing-b2b). Si nadie de tu equipo puede atender ni revisar conversaciones con un plazo fijo, la skill te lo dirá y propondrá algo más modesto, pero no puede inventar capacidad.

Tampoco configura la herramienta de chat ni escribe el prompt de un bot: entrega el diseño que luego se implementa. Y no sustituye a una definición de cualificación acordada con ventas; si no existe, propone criterios provisionales que conviene cerrar con el equipo comercial.
