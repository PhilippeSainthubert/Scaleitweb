---
title: "Cómo preparar una feria para vender en B2B: skill de preparación"
description: "Skill que prioriza a quién ver en una feria B2B con tu lista de expositores y tu ICP, escribe la apertura de cada cuenta y planifica el seguimiento."
nombre: "Preparación comercial de feria o evento"
tema: ventas
pubDate: 2026-12-14
necesita:
  - "Lista de expositores, ponentes o asistentes"
  - "Qué vendes y tus criterios de cliente ideal"
  - "Quién va, qué días y cuántas horas"
  - "Agenda y plano del evento, si los tienes"
  - "Export del CRM con esas cuentas, si lo tienes"
entrega: "Una tabla de cuentas por tramos con su motivo, los mensajes previos, la ruta por día, la frase de apertura de cada cuenta prioritaria y el plan de seguimiento de los días posteriores."
herramientas: ["listado de expositores", "agenda del evento", "criterios de ICP", "export del CRM"]
preguntas:
  - p: "¿Cómo se prepara una feria para vender en B2B?"
    r: "Decidiendo antes del evento a quién quieres ver y por qué, cerrando las reuniones importantes con antelación y llevando preparado el seguimiento. La skill hace las tres cosas con tu lista y tu cliente ideal, ajustadas a las horas reales del equipo."
  - p: "¿Sirve si solo tengo la lista de expositores?"
    r: "Sí. Es la lista más habitual y la skill la trabaja separando a los expositores que pueden comprarte de los que venden al mismo cliente que tú, que suelen ser más partners que clientes."
  - p: "¿Envía los mensajes o reserva las reuniones?"
    r: "No. Deja los borradores con su fecha de envío y la ruta por día; enviar, reservar y comprobar cómo funciona el sistema de citas del evento queda en tu mano."
  - p: "¿Cuántas reuniones voy a sacar de la feria?"
    r: "La skill no da esa cifra. Calcula cuántas conversaciones caben en vuestro tiempo y reparte ese tiempo entre las cuentas con más motivo para hablar ahora."
---

Para preparar una feria y vender en B2B hay que llegar sabiendo a quién ver, por qué y qué hacer el lunes siguiente. Esta skill toma la lista de expositores, ponentes o asistentes, tus criterios de cliente ideal y las horas del equipo, y devuelve las cuentas por tramos, los mensajes para cerrar reuniones antes del evento, la ruta de cada día, la frase de apertura de cada cuenta prioritaria y el plan de seguimiento.

Compensa cuando vais a una feria o congreso con una lista larga y poco tiempo, y la alternativa es pasear por los pasillos a ver qué sale.

## Para qué sirve

El problema de una feria casi nunca es la falta de gente con la que hablar. El problema es que el tiempo se va en conversaciones que no llevan a nada, mientras las tres cuentas que importaban están ocupadas o ya se han ido.

Cuando se prepara a mano suele fallar lo mismo. Se marca como interesante media lista porque los criterios de cliente ideal son demasiado amplios; si es tu caso, conviene repasar antes [cómo definir tu ICP en B2B sin inventártelo](/blog/definir-icp-b2b). Se trata a todos los expositores como compradores, cuando muchos venden al mismo cliente que tú. Se escribe a todos con el mismo mensaje de "¿nos vemos en la feria?", que no contesta nadie. Y el seguimiento empieza tarde, con tarjetas sin contexto y un correo genérico.

Con un prompt suelto el resultado es parecido: una lista de consejos para ferias y unas aperturas que valen para cualquier empresa, sin cruzar nada con tu CRM ni con las horas que tenéis.

## Cómo trabaja

Primero limpia la lista y la clasifica en dos ejes: el papel de cada empresa en el evento (expositor, patrocinador, ponente, asistente) y su relación contigo (cliente, oportunidad abierta, perdida, competidor, posible partner o nueva). El papel decide cómo y cuándo se le puede hablar; la relación, de qué se habla.

Después calcula la capacidad: horas útiles de cada persona menos desplazamientos, ponencias y turnos de stand, divididas entre la duración de cada tipo de conversación. Ese número limita cuántas cuentas pueden ser prioritarias. Va antes de puntuar porque, si no, el tramo principal acaba con cincuenta empresas y ninguna recibe atención.

Con ese tope puntúa cada cuenta por encaje, por motivo para hablar ahora y por accesibilidad, y la reparte en tramos. Al tramo A se le intenta cerrar reunión antes del evento con una propuesta de día y franja; al B se le visita en un momento elegido; el C queda para cuando se pase por delante. A partir de ahí arma la ruta por zonas y horarios y escribe aperturas que nombran algo concreto de cada cuenta y terminan en una pregunta sobre su situación, no en el producto.

Lo último es la captura y el seguimiento: una ficha mínima que se rellena después de cada conversación y un plan que ordena los mensajes por lo que se acordó. Si para la reunión del tramo A quieres un dossier más completo, la skill de [preparación de reunión comercial B2B](/skills/preparacion-reunion-comercial-b2b) entra justo ahí.

## Un ejemplo

```text
Usa la skill de preparación comercial de feria o evento.

Vamos a una feria de logística en Madrid, dos días. Vendemos
software de planificación de rutas a operadores logísticos y
distribuidores de más de 50 vehículos en España.

Te pego la lista de expositores del evento y la agenda de
ponencias. También el export del CRM con las cuentas que
coinciden. Vamos dos personas: yo los dos días completos y
nuestra directora comercial solo la mañana del primer día.
No tenemos stand.
```

Devuelve un resumen con la capacidad calculada y las suposiciones, la tabla de cuentas por tramos con su motivo y la persona a buscar, una tabla aparte de posibles partners, los borradores para pedir reunión a las cuentas del tramo A con su fecha de envío y recordatorio, la ruta de cada persona por día, las aperturas con su pregunta de seguimiento y lo que pedir si va bien, la ficha de captura y el plan de seguimiento por días. Al final, las cuentas descartadas con su motivo y lo que hay que verificar antes de ir, como stands o noticias usadas en las aperturas.

## Cuándo no usarla

Si no tienes ninguna lista del evento y no se puede conseguir, la skill no puede priorizar: te devolverá el método y las plantillas, pero no a quién ver.

Tampoco sirve para organizar la presencia de tu empresa como expositor: diseño del stand, materiales, captación de visitantes o promoción del evento quedan fuera. Si lo que necesitas es atraer gente a un evento propio, la skill de [promoción de evento o webinar en LinkedIn](/skills/evento-linkedin-promocion) encaja mejor.

Y no verifica nada por su cuenta: si en la lista no aparecen cargos ni personas, el tramo de accesibilidad será bajo y tendrás que completar esos datos antes de escribir a nadie.
