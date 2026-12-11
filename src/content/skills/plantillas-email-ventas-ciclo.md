---
title: "Plantillas de email para equipo de ventas B2B: la skill"
description: "Skill que crea las plantillas de email de tu equipo de ventas B2B: una por situación repetida del ciclo, con variables, reglas de uso y nombre."
nombre: "Biblioteca de plantillas para ventas"
tema: email
pubDate: 2026-12-11
necesita:
  - "Qué vendes, a quién y el rango de precio"
  - "Las etapas del pipeline con su nombre en el CRM"
  - "Las situaciones en las que el equipo repite emails, o 5 a 10 emails reales"
  - "Las objeciones más frecuentes, con la frase literal"
  - "Casos o referencias que se puedan citar, si los hay"
entrega: "Entre 8 y 15 plantillas ordenadas por etapa, cada una con asunto, cuerpo con variables, valores por defecto, cuándo usarla y qué registrar en el CRM, más un mapa de situaciones y una prueba de render con contactos ficticios."
herramientas: ["HubSpot Sequences", "Gmail", "Outlook"]
preguntas:
  - p: "¿Cuántas plantillas debería tener un equipo de ventas?"
    r: "Las que cubran las situaciones que se repiten varias veces al mes. La skill se limita a entre 8 y 15 para que el equipo las encuentre: con más, la gente tiende a dejar de buscarlas y a escribir desde cero."
  - p: "¿Las plantillas no hacen que todos los emails suenen iguales?"
    r: "Por eso cada plantilla de la skill lleva al menos un hueco que solo puede rellenar el comercial, como lo que dijo el cliente en la reunión. La plantilla pone la estructura y la petición; el comercial pone la frase que demuestra que se acuerda de él."
  - p: "¿Puedo meterlas en una secuencia automática de HubSpot?"
    r: "Algunas sí y otras no, y la skill lo marca en cada una. Las que reaccionan a algo dicho en una llamada no deberían salir en automático. La forma exacta de insertar campos del CRM depende de tu herramienta, así que compruébala antes de cargarlas."
  - p: "¿Sirve para emails de prospección en frío?"
    r: "No. Esta skill cubre a quien ya está en conversación con el equipo. Para el primer contacto y sus seguimientos hay skills específicas en la biblioteca."
---

Esta skill crea la biblioteca de plantillas de email de tu equipo de ventas B2B: una por cada situación que se repite en el ciclo comercial, con variables a rellenar, reglas de uso y un nombre que se encuentra rápido. Parte de las etapas de tu pipeline y de las objeciones que oye tu equipo, no de una lista genérica sacada de internet.

Compensa cuando cada comercial escribe a su manera el mismo email cinco veces por semana, cuando entra gente nueva y no sabe qué mandar después de una demo, o cuando vas a montar secuencias en el CRM y necesitas los textos primero.

## Para qué sirve

En casi todos los equipos hay una docena de correos que se escriben una y otra vez: el resumen después de la demo, el envío de la propuesta, el "no te vimos en la reunión", la propuesta que lleva una semana sin respuesta, la objeción de precio que llega por escrito, el cambio de interlocutor, el cierre de una oportunidad que no avanza. Cada comercial tiene su versión, y la calidad del email depende de quién lo mande y de lo cansado que esté ese día.

Cuando se intenta arreglar a mano, suele pasar una de dos cosas. O alguien escribe una plantilla por etapa del pipeline, tan general que nadie la usa porque hay que reescribirla entera. O se acumulan cuarenta plantillas en una carpeta compartida, con nombres como "seguimiento bueno v2", y el equipo deja de buscar.

Con un prompt suelto salen correos correctos y vacíos: abren con "espero que estés bien", piden "¿qué te parece?" y tienen variables que se rompen en cuanto el CRM tiene un campo en blanco. Y suenan a enviados en lote, que es lo peor que le puede pasar a un email cuando el cliente ya conoce al comercial.

## Cómo trabaja

Primero hace inventario de situaciones, no de etapas. Una situación tiene un disparador claro y un objetivo único: "cinco días desde la propuesta sin respuesta" es una situación; "propuesta enviada" es una etapa entera. Solo entran las que se repiten a menudo y tienen un siguiente paso definible.

Después fusiona las que son el mismo email con un dato distinto y corta hasta quedarse entre 8 y 15. Ese orden importa: si se redacta antes de cortar, se acaba puliendo plantillas que luego sobran.

Luego diseña las variables. Separa las de dato, que la herramienta puede rellenar desde el CRM y llevan valor por defecto por si el campo está vacío, de los huecos humanos, que solo puede escribir el comercial. Toda plantilla lleva al menos uno. Las objeciones se contestan con pregunta antes que con argumento, en la línea de la skill de [respuestas a objeciones de venta](/skills/manejo-objeciones-ventas), y nunca con un caso o una cifra que no le hayas dado.

Al final pone a cada plantilla un nombre con patrón fijo (número de etapa, situación, versión), indica cuáles admiten secuencia automática y rellena tres de ellas con dos contactos ficticios, uno completo y otro con campos vacíos, para ver si alguna se rompe antes de que lo vea un cliente.

## Un ejemplo

```text
Usa la skill de biblioteca de plantillas para ventas.

Vendemos software de gestión de mantenimiento para plantas
industriales de 50 a 500 empleados. Licencia anual de 8.000
a 30.000 euros.

Etapas en HubSpot: Reunión agendada, Demo hecha, Propuesta
enviada, Negociación, Ganada, Perdida.

Situaciones que repetimos: resumen tras la demo, envío de
propuesta, no se presentan a la reunión, propuesta sin
respuesta, piden hablar con IT antes de decidir, cambia
el interlocutor, cerrar una oportunidad que no avanza.

Objeciones frecuentes: "ahora no es buen momento, tenemos
auditoría", "ya tenemos un Excel que funciona", "es caro
para lo que usaríamos".

Tenemos dos clientes que aceptan ser referencia. Las
guardaremos en HubSpot y algunas irán en secuencias.
```

Devuelve el mapa de situaciones con disparador, objetivo y si es automatizable; las plantillas una a una con asunto, cuerpo, tabla de variables con su valor por defecto, cuándo no usarla y qué anotar en el CRM; la prueba de render con los contactos ficticios; las situaciones descartadas con el motivo, y lo que queda pendiente de confirmar, como la forma exacta de insertar los campos en tu cuenta.

## Cuándo no usarla

No sirve para prospección en frío. Si lo que necesitas es el primer contacto y sus seguimientos, eso es otro trabajo con otras reglas.

No sustituye al email de una oportunidad concreta que importa mucho. Para el correo después de una reunión clave, con lo acordado y los próximos pasos de ese cliente, usa el [email de seguimiento post reunión](/skills/email-seguimiento-post-reunion).

No arregla un pipeline mal definido. Si las etapas no tienen un criterio claro de entrada y salida, las plantillas heredarán esa confusión: conviene empezar por el [rediseño de etapas del pipeline](/skills/diseno-etapas-pipeline-b2b).

Y no promete más respuestas ni más cierres. Lo que sí hace es que medir sea posible: con una plantilla por situación, en un mes puedes ver cuáles se contestan y cuáles hay que reescribir.
