---
title: "Cómo gestionar las respuestas de outbound: skill de triaje"
description: "Skill que clasifica las respuestas y rebotes de tu campaña de email en frío y da la acción en la secuencia y el CRM de cada una, con los datos a actualizar."
nombre: "Triaje y respuesta de la bandeja de outbound"
tema: outbound
pubDate: 2026-12-10
necesita:
  - "Las respuestas por email, rebotes y automáticas incluidos, con remitente, fecha y firma"
  - "Los estados de tu CRM y cómo sacas a alguien de una secuencia"
  - "Qué vendes y qué pedía el mensaje"
  - "Otros contactos de la misma empresa en la secuencia y tu política de recontacto, si los tienes"
entrega: "Una tabla con cada respuesta clasificada y su acción en la secuencia y el CRM, las tareas agrupadas para hacerlas en bloque, los datos de ficha a actualizar y solo las contestaciones de una línea."
herramientas: ["Bandeja de entrada de email", "CRM"]
preguntas:
  - p: "¿Qué hago con una respuesta de fuera de la oficina en una secuencia de outbound?"
    r: "No se contesta. Se pausa la secuencia para ese contacto y se reanuda unos días después de la fecha de vuelta, y si el aviso nombra a un sustituto, se trata como una derivación."
  - p: "¿Hay que contestar a quien pide la baja?"
    r: "Como mucho con una línea que confirma la baja, sin pregunta ni argumento. Lo importante es sacarlo de todas las secuencias y añadirlo a la lista de exclusión para que no vuelva a entrar en otra campaña."
  - p: "¿En qué se diferencia de la skill de responder objeciones en frío?"
    r: "Esta no escribe réplicas: se ocupa de la parte operativa del lote, con rebotes, automáticas, secuencias, fichas y cuentas. Cuando una respuesta trae una objeción, la marca como pide réplica y esa contestación se prepara con la skill de objeciones."
---

Para gestionar las respuestas de una campaña de outbound hay que separarlas primero por lo que piden: atención hoy, una fecha de recontacto, un contacto nuevo, una baja o solo una corrección de datos. Esta skill toma un bloque de respuestas pegadas de tu bandeja de email, rebotes y avisos automáticos incluidos, las clasifica en interesado, no ahora, derivación, baja o rebote, y devuelve para cada una qué hacer en la secuencia, qué cambiar en el CRM y en qué orden atenderlas.

Compensa cuando una campaña empieza a devolver respuestas en cantidad y la bandeja se convierte en una mezcla de interesados, avisos de vacaciones, rebotes y gente que pide que no le escribas más, y nadie tiene claro qué se ha movido en el CRM y qué no. Es la parte operativa del lote: las réplicas a objeciones no las escribe.

## Para qué sirve

El problema de la bandeja de outbound no suele ser contestar bien, sino contestar en orden y dejar rastro. Cuando se hace a mano pasan cosas previsibles: el interesado que pidió precio espera dos días porque estaba entre veinte avisos de fuera de la oficina; el "escríbeme después del verano" recibe el siguiente paso de la secuencia a la semana; un compañero suyo de la misma empresa sigue recibiendo emails mientras ya estáis hablando; el cargo nuevo que venía en la firma nunca llega a la ficha; y alguien que pidió la baja vuelve a entrar en la campaña del trimestre siguiente porque nadie lo añadió a la lista de exclusión.

Con un prompt suelto sale una clasificación razonable, pero sin la parte que hace falta para trabajar: qué estado poner, qué tarea crear y para qué fecha, a quién pausar y a quién sacar, qué otros contactos de la cuenta parar y qué datos de la ficha cambian. Los rebotes y las automáticas, que es donde más se ensucia el CRM, suelen quedarse sin tratar.

## Cómo trabaja

Primero limpia y numera el lote, y agrupa por persona y por empresa, porque la segunda respuesta suele cambiar la lectura de la primera y porque varias respuestas de la misma empresa obligan a decidir la cuenta entera.

Después aparta lo que ha escrito una máquina: rebotes permanentes y temporales, avisos de fuera de la oficina con o sin fecha, y "ya no trabaja aquí", del que saca el sustituto o el email nuevo solo si vienen escritos. Luego clasifica las respuestas de personas con su subtipo y una confianza alta o baja. La señal principal es el detalle: una fecha, un nombre o una pregunta concreta indican una respuesta real. Lo dudoso va a revisar a mano, y lo que trae una objeción se marca como "pide réplica".

Con la categoría decidida, fija la acción en la secuencia y en el CRM, los datos de ficha que cambian y el efecto en la cuenta. Solo al final escribe las contestaciones que se resuelven en una línea: dar hora a quien pide reunión, confirmar la fecha al que dijo "ahora no", agradecer una derivación y abrir el mensaje al contacto nuevo citando quién lo recomendó. Las objeciones las deja para la skill de [responder objeciones de prospección en frío](/skills/respuestas-a-objeciones-frio), con la acción de CRM ya hecha.

Al final lee el reparto del lote: muchos rebotes y salidas de empresa apuntan a una lista antigua; muchas derivaciones, al cargo equivocado.

## Un ejemplo

```text
Usa la skill de triaje de la bandeja de outbound.

Vendemos un servicio de mantenimiento preventivo de flotas
para empresas de distribución con 20 a 200 vehículos.
Pedíamos una llamada de 15 minutos. Estados del CRM:
Nuevo, Contactado, En conversación, Reunión, Descartado,
No contactar. En la secuencia se puede pausar o terminar.
Mi agenda: [enlace].

Respuestas de esta semana:

1. Jefe de flota, Transportes del Ebro: "¿Esto cuánto
   cuesta por vehículo, más o menos?"
2. Gerente, Distribuciones Llano: "Lo lleva Marta Gil,
   nuestra responsable de operaciones, marta@..."
3. Directora financiera, Logística Sur: "Estamos con otro
   proveedor hasta marzo. Escríbeme entonces."
4. Mail Delivery Subsystem: "Address not found."
5. CEO, Repartos Norte: "No me escribáis más."
6. Responsable de compras, Frío Express: "Fuera de la
   oficina hasta el 8 de enero."
```

Lo que devuelve es una tabla ordenada por prioridad, con la frase literal que decide cada categoría y la acción en la secuencia y en el CRM. En este caso, el jefe de flota que pregunta precio iría arriba como interesado caliente, sacado de la secuencia y marcado como "pide réplica"; la derivación llevaría el contacto nuevo asociado a la empresa y la frase de apertura que cita al gerente; la directora financiera tendría una tarea de recontacto en marzo, no antes; el rebote marcaría el email como no válido; la baja iría a la lista de exclusión con una línea de confirmación y la pregunta de si excluir a toda la empresa; y el aviso de vacaciones pausaría la secuencia hasta unos días después del 8 de enero, sin respuesta. Con seis respuestas, avisaría de que el lote es demasiado pequeño para leer patrones.

## Cuándo no usarla

No escribe réplicas a objeciones ni lleva la conversación con un interesado: para eso está la skill de objeciones enlazada arriba.

No es para LinkedIn. Si las respuestas llegan por mensaje, la conversación se lleva con la skill de [responder mensajes entrantes de LinkedIn](/skills/conversacion-inbound-linkedin); esta solo sirve para dejar el CRM al día.

No sirve para quien no ha contestado, ni arregla los rebotes de origen. Si buena parte del lote son direcciones que no existen o los emails acaban en spam, el problema está antes de la bandeja: revisa [por qué tus emails fríos acaban en spam](/blog/entregabilidad-email-frio).

Y no toca el CRM ni envía nada por su cuenta. Entrega la propuesta; tú decides y ejecutas, sobre todo en exclusiones de empresas enteras y plazos de recontacto.
