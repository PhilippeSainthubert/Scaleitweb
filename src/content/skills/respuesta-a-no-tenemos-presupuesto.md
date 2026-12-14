---
title: "Qué hacer cuando el cliente dice que no hay presupuesto: skill"
description: "Skill que convierte un 'no tenemos presupuesto' en un plan para entrar en el presupuesto del cliente: de qué partida, con qué fechas y a quién subir."
nombre: "Plan ante un proceso congelado por presupuesto"
tema: ventas
pubDate: 2026-12-14
necesita:
  - "La frase del cliente y quién la dijo"
  - "Histórico de la oportunidad"
  - "La propuesta enviada, con alcance e importe"
  - "Qué margen tienes para cambiar alcance, arranque o facturación"
  - "Opcional: calendario fiscal del cliente"
  - "Opcional: límite de aprobación del interlocutor"
entrega: "La comprobación de que el freno es el dinero, el mapa de cómo presupuesta el cliente, la vía de financiación recomendada, un calendario hacia atrás desde su fecha de presupuestos, el material que necesita tu campeón y el mensaje para enviar hoy."
herramientas: ["Histórico de la oportunidad", "Propuesta", "Calendario fiscal del cliente"]
preguntas:
  - p: "¿Qué hacer cuando el cliente dice que no hay presupuesto?"
    r: "Primero comprobar que el freno es de verdad el dinero y no la prioridad o un no educado. Si lo es, el trabajo deja de ser convencer y pasa a ser conseguir que la compra tenga partida: de dónde puede salir, quién la pide y antes de qué fecha."
  - p: "¿Conviene ofrecer un descuento cuando no hay presupuesto?"
    r: "Rara vez como primera opción. Suele funcionar mejor cambiar de dónde sale el dinero o cuándo se gasta: una fase dentro del límite de aprobación, sustituir un gasto que ya tienen o arrancar en el siguiente ejercicio. Bajar el precio sin cambiar nada da a entender que el importe original estaba inflado."
  - p: "¿Cuándo vuelvo a contactar a un cliente que aplazó por presupuesto?"
    r: "Antes de que se cierren sus presupuestos del año siguiente, no después. Cuenta hacia atrás desde esa fecha: tu campeón necesita tiempo para pedir la partida, y si vuelves cuando el presupuesto ya está aprobado, llegas tarde un año."
---

Cuando el cliente dice que no hay presupuesto pero quiere el proyecto, lo que toca no es rebatir la objeción, es ayudarle a encontrar el dinero: de qué partida puede salir, quién tiene que pedirla y antes de qué fecha. Esta skill comprueba primero que el freno es de verdad el dinero y, si lo es, reconstruye cómo presupuesta el cliente, elige la vía de financiación y monta un calendario hacia atrás desde la fecha en que se cierran sus presupuestos.

Compensa en oportunidades que estaban vivas, con un dolor reconocido, y se han parado con esa frase, cuando la operación vale lo bastante como para no dejarla en un "ya te llamo en unos meses".

## Para qué sirve

"No tenemos presupuesto" suena definitivo y a la vez demasiado vago. Lo habitual es una de dos reacciones: insistir con más argumentos de valor o aceptar el aplazamiento y apuntar un recordatorio a tres meses vista. Si el cliente quiere el proyecto, las dos fallan: insistir no crea una partida que no existe, y volver dentro de tres meses sin mirar su calendario suele significar llegar cuando el presupuesto del año siguiente ya está cerrado.

Lo que suele faltar es información sobre el proceso del cliente: cuándo cierra el ejercicio, cuándo se reparten las partidas, quién las pide, hasta qué importe puede aprobar tu interlocutor y qué gasto actual podría sustituirse. Con un prompt suelto, el modelo no pregunta nada de eso, propone un descuento y tiende a inventarse cifras de retorno para reforzar el argumento. Esta skill no pone una cifra que el cliente no haya dado y marca como supuesto todo lo que no está en los datos.

## Cómo trabaja

El orden importa. Primero comprueba con el histórico que el freno es el dinero: dolor reconocido con palabras del cliente, pasos activos por su parte, referencias a fechas o al ejercicio. Si las señales apuntan a falta de prioridad o a un no educado, la skill lo dice y para ahí, porque montar un calendario sobre una oportunidad muerta es tiempo perdido. En ese caso encaja mejor preparar [las respuestas a la objeción](/skills/manejo-objeciones-ventas).

Después reconstruye el proceso presupuestario del cliente en una tabla, con la fuente de cada dato y la pregunta para lo que falta. Solo con eso elige la vía de financiación entre cinco: el próximo ciclo, la partida de otro departamento, la sustitución de un gasto actual, una fase dentro del límite de aprobación o firmar ahora y arrancar en el siguiente ejercicio. Si alguna recorta alcance, recorta lo que se entrega, no solo el precio, y pide algo a cambio. Si la conversación acaba en rebajar el precio, eso es otra preparación: la de [negociación de precio y descuentos](/skills/negociacion-precio-y-descuentos).

Con la vía elegida, cuenta hacia atrás desde la fecha que manda (cierre de presupuestos, revisión intermedia, fin del contrato con otro proveedor) y coloca los hitos: cuándo tiene que estar aprobada la partida, cuándo la presenta el campeón, cuándo necesita su material y cuándo envías la propuesta ajustada. El material para el campeón se define en una página, con las cifras que dio el cliente o las preguntas para conseguirlas.

## Un ejemplo

```text
Usa la skill de plan ante un proceso congelado por presupuesto.
Vendemos un servicio de soporte informático gestionado. Propuesta:
3.200 euros al mes, arranque previsto en enero, para una ingeniería
de unos 120 empleados. Hablamos con la directora financiera y con el
responsable de sistemas, que fue quien nos buscó. Contaron que pierden
muchas horas con incidencias, pero no llegamos a cuantificarlo. Hoy
pagan a un técnico externo por horas. Ayer la directora financiera
escribió: "Este año no tenemos presupuesto para esto, lo retomamos
más adelante". Su ejercicio es el año natural. Podemos ofrecer una
fase inicial solo con puestos de trabajo.
```

Lo que recibes: la comprobación de si el freno es el dinero y con qué confianza, la tabla del proceso presupuestario del cliente con lo que falta por preguntar, la vía recomendada (en un caso así, probablemente sustituir el gasto en el técnico externo, con la fase inicial como alternativa), un calendario hacia atrás con cada hito y qué hacer si no ocurre, el contenido de la página para el responsable de sistemas, la fecha de cierre prevista para el CRM, el mensaje a la directora financiera y la lista de lo que es suposición.

## Cuándo no usarla

No sirve para una oportunidad que nunca estuvo calificada. Si no hubo un problema reconocido ni se habló de dinero, el "no hay presupuesto" es el síntoma, no la causa, y lo que falta es calificar.

Tampoco es la herramienta para operaciones que llevan semanas en silencio sin que sepas por qué. Esta skill parte de una frase explícita del cliente y de un proyecto que sigue queriendo; si lo que tienes es un lote de oportunidades sin actividad y necesitas decidir cuáles seguir y cuáles cerrar, usa la [reactivación de oportunidades paradas](/skills/reactivacion-oportunidades-paradas), que hace ese triaje.

Y no hace milagros con una congelación general de gasto. Si la empresa ha parado todas las compras, la skill te lo dirá: el mejor plan posible es quedar bien, fijar la señal para volver y no gastar más esfuerzo comercial del necesario.
