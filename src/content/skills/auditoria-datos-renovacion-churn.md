---
title: "Cómo controlar las renovaciones de contratos en el CRM: skill"
description: "Skill que audita tu export de clientes y contratos, detecta renovaciones sin dueño, fechas rotas y cuentas sin contacto, y da el calendario con su riesgo."
nombre: "Auditoría de datos de renovación y riesgo de baja"
tema: crm
pubDate: 2026-12-12
necesita:
  - "Export de clientes activos y contratos"
  - "Fecha de corte del export"
  - "Si el importe es mensual o anual, y la moneda"
  - "Tipo de renovación y plazo de preaviso"
  - "Opcional: lista de usuarios activos del equipo"
  - "Opcional: uso, tickets, impagos o encuestas por cuenta"
entrega: "La lista de incidencias de datos que impiden controlar las renovaciones, con su corrección y responsable, y el calendario de renovaciones de los próximos doce meses con un nivel de riesgo y su motivo por cuenta."
herramientas: ["Export de clientes y contratos", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿La skill predice qué clientes se van a dar de baja?"
    r: "No. Asigna un nivel de riesgo por reglas explícitas (sin contacto, sin propietario, fechas rotas, señales de salud) y dice el motivo de cada uno. No da porcentajes de baja porque con un export no hay base para calcularlos."
  - p: "¿Qué hago si mis contratos se renuevan automáticamente?"
    r: "La skill calcula la fecha límite de preaviso y la usa como fecha clave del calendario. Si la fecha de fin ya pasó, proyecta el siguiente periodo y lo marca como deducido para que lo confirmes."
  - p: "¿Sirve si el CRM no guarda la fecha de último contacto?"
    r: "Sí, pero usará la última modificación del registro y te avisará de que eso no equivale a hablar con el cliente. El riesgo de esas cuentas queda con una señal menos."
  - p: "¿Cada cuánto conviene pasarla?"
    r: "Una vez al mes como revisión completa y antes de cada reunión trimestral de cuentas. Si tienes muchas renovaciones concentradas en pocos meses, conviene mirar el tramo de 0 a 90 días cada dos semanas."
---

Para controlar las renovaciones de contratos en el CRM necesitas dos cosas que casi nunca están juntas: datos de contrato fiables y alguien que mire cada cuenta antes de que llegue la fecha. Esta skill parte del export de clientes activos con sus fechas de contrato, importes y última actividad, encuentra los registros que hacen imposible fiarse del calendario y devuelve las renovaciones de los próximos doce meses con un nivel de riesgo y su motivo para cada cuenta.

Compensa cuando el equipo de cuentas descubre las renovaciones tarde, cuando alguien se fue de la empresa y sus clientes quedaron sin dueño, o cuando vas a preparar la revisión trimestral y no sabes cuánto dinero renueva de verdad en los próximos meses.

## Para qué sirve

Las bajas que más duelen son las que se veían venir en los datos: un contrato con la fecha de fin vacía, un propietario dado de baja en el CRM, una cuenta grande con la que nadie habla desde el verano. Nadie lo ve porque nadie mira la tabla entera, y el CRM no avisa de lo que no sabe.

Hecho a mano, la revisión suele quedarse en las cuentas grandes que todo el mundo conoce. Las medianas con la fecha mal cargada son justo las que se escapan. Y si el export mezcla importes mensuales y anuales, el total que renueva este trimestre puede estar inflado o encogido sin que nadie lo note.

Con un prompt suelto el fallo es distinto: el modelo da por buenas las fechas tal como vienen, rellena huecos con suposiciones que no marca y te devuelve porcentajes de riesgo de baja que no salen de ningún dato. Es el mismo problema que describimos en [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas): los datos existen, pero nadie los convierte en una decisión con fecha.

## Cómo trabaja

Primero revisa el fichero: huecos por columna, formatos de fecha, duplicados y si el importe es mensual o anual. Si una columna está vacía en la mitad de los registros, lo trata como un problema de proceso y no lo reparte en cien incidencias sueltas.

Después comprueba cada contrato: fechas ausentes, fin anterior al inicio, duraciones que no casan, fechas de relleno y contratos vencidos en clientes que siguen activos. Con el preaviso calcula la fecha límite de aviso, que es la que de verdad manda: cuando pasa, el margen de maniobra ya se ha acabado.

Luego mira el propietario (vacío, genérico o dado de baja), el importe y el contacto reciente, con umbrales que dependen de lo cerca que esté la renovación. Solo al final asigna el riesgo, porque un nivel calculado sobre fechas rotas es ruido. El riesgo sale de reglas que puedes leer: cada señal cuenta una vez, y las cuentas sin datos suficientes quedan como "sin datos", nunca como riesgo bajo.

Separa siempre dos cosas que se suelen mezclar: el error de datos, que se arregla en el CRM, y el riesgo comercial, que se arregla hablando con el cliente.

## Un ejemplo

```text
Usa la skill de auditoría de datos de renovación. Te adjunto el export de
clientes activos con una fila por contrato: cuenta, propietario, fecha de
inicio, fecha de fin, importe, última actividad y número de tickets
abiertos. El importe es anual, en euros, sin IVA. Los contratos son
anuales con renovación automática y 60 días de preaviso. Fecha de corte:
hoy. Te paso también la lista de usuarios activos del CRM.
```

Lo que recibes: un resumen con el importe que renueva en los próximos doce meses y cuánto está en riesgo alto, los problemas de proceso que generan errores en serie, la tabla de incidencias de datos con su corrección y responsable, el calendario de renovaciones por mes con fecha límite de aviso y riesgo, las diez cuentas prioritarias con una acción y una fecha, las tareas de cada propietario y la lista de lo que quedó deducido o sin verificar.

Cuando ya sepas qué cuentas toca trabajar, la skill de [emails de renovación y ampliación de cuenta](/skills/mensajes-renovacion-y-upsell) escribe los mensajes a partir de sus datos de uso e historial.

## Cuándo no usarla

No la uses si tu CRM no guarda fechas de contrato en ningún sitio: primero hay que decidir dónde viven esos datos y cargarlos, y eso es trabajo de definición de campos, no de auditoría. Tampoco sirve para medir cuánto retienes con el tiempo: para ver si las bajas se concentran en ciertas cohortes de clientes, usa el [análisis de cohortes de clientes](/skills/cohortes-retencion-clientes).

Si tienes una decena de clientes y conoces cada contrato de memoria, una hoja de cálculo con tres columnas y un recordatorio en el calendario te dará lo mismo. Y si lo que necesitas es prever ingresos retenidos con probabilidades, esta skill no lo hace: no tiene base para inventar esas cifras.
