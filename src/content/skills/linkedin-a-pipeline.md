---
title: "Cómo medir el ROI de LinkedIn orgánico: skill de pipeline"
description: "Cómo medir el ROI de LinkedIn orgánico: una skill que cruza tus posts con reuniones y oportunidades y entrega un cuadro mensual de aportación al pipeline."
nombre: "Medir aportación de LinkedIn al pipeline"
tema: linkedin
pubDate: 2026-12-12
necesita:
  - "Export de publicaciones de LinkedIn"
  - "Lista de oportunidades o reuniones del CRM"
  - "Registro de conversaciones y mensajes"
  - "Qué cuenta como reunión y como oportunidad"
  - "Opcional: interacciones por post, outbound activo y coste del canal"
entrega: "Un cuadro mensual de conversaciones, reuniones, oportunidades e importe atribuibles a LinkedIn orgánico, separados por nivel de evidencia y con su cobertura de datos, más la tabla de qué temas y posts están detrás y el retorno que permitan los datos."
herramientas: ["Export de analítica de LinkedIn", "Lista de oportunidades o reuniones", "Registro de conversaciones", "Hoja de cálculo"]
preguntas:
  - p: "¿Se puede calcular el ROI de LinkedIn orgánico sin herramientas de atribución?"
    r: "Se puede calcular un mínimo defendible con los mensajes, la pregunta de cómo nos conociste y las interacciones registradas. La skill solo habla de ROI si hay oportunidades ganadas y un coste del canal; si no, entrega coste por reunión y pipeline por euro, que es lo que los datos aguantan."
  - p: "¿Qué pasa con la gente que lee los posts y nunca interactúa?"
    r: "Esa influencia existe y no se puede demostrar con estos datos. La skill la recoge como evidencia de coincidencia, en columna aparte, y nunca la suma al total principal."
  - p: "¿Cuántos meses de datos hacen falta?"
    r: "Al menos tres meses de publicaciones y las oportunidades de los meses siguientes, porque en B2B la oportunidad suele llegar semanas después del primer contacto. Con un solo mes el cuadro de reuniones puede servir, el de pipeline casi seguro está incompleto."
  - p: "¿Sirve para varios autores a la vez?"
    r: "Sí. La tabla por contenido separa por autor, ya sea la página de empresa o los perfiles personales del equipo, y compara contactos por post publicado para que quien publica más no gane solo por volumen."
---

Para medir el ROI de LinkedIn orgánico tienes que unir tres cosas que viven separadas: lo que publicaste, las conversaciones que empezaron y las oportunidades del CRM. Esta skill hace ese cruce, clasifica cada contacto según la prueba que hay detrás y te devuelve un cuadro mensual de lo que LinkedIn aporta al pipeline, con la tabla de qué temas y posts están generando reuniones.

Compensa cuando alguien en dirección pregunta si el tiempo que se dedica a LinkedIn se nota en ventas, cuando el equipo comercial dice "esto vino de LinkedIn" sin poder enseñarlo, o cuando tienes que decidir qué temas mantener el trimestre que viene con algo más que impresiones.

## Para qué sirve

El export de LinkedIn te dice cuánta gente vio un post. El CRM te dice qué oportunidades hay. Ninguno de los dos te dice qué relación hay entre ambos, y casi todas las empresas acaban con una de dos respuestas malas: "LinkedIn no trae nada" porque el campo de origen dice "directo" o "referido", o "LinkedIn lo trae todo" porque cualquiera que alguna vez vio un post cuenta.

Hecho a mano, el error habitual es atribuir por fecha: salió un post el martes, el jueves entró una oportunidad, luego el post funcionó. El otro es cruzar solo por empresa, de forma que en una cuenta grande se suma un post que la persona que compró nunca vio. Con un prompt suelto pasa algo peor: el asistente rellena los huecos con tasas de conversión de referencia y te devuelve un ROI que no sale de tus datos.

Si lo que quieres es saber qué formato o qué gancho tiene más alcance, eso es otra tarea: la de [analizar el rendimiento de tus posts](/skills/analisis-rendimiento-posts-linkedin). Esta skill empieza donde aquella acaba, en la conversación comercial.

## Cómo trabaja

Primero fija las definiciones: qué es una conversación comercial, qué reunión cuenta y qué ventana de tiempo se usa entre el post, el primer contacto y la oportunidad. Sin eso, cada mes se mide distinto y el cuadro no se puede comparar.

Después limpia y une las tres fuentes por persona antes que por empresa, quita clientes actuales y marca a quien ya estaba en una secuencia de outbound o en una audiencia de pago. Esos contactos no se tiran: se cuentan como asistidos, porque LinkedIn ayudó pero no originó.

El paso central es clasificar cada contacto por nivel de evidencia. Declarada, cuando la persona nombra el post o el tema. Con rastro, cuando hay registro de que comentó o reaccionó antes de escribir. Coincidencia, cuando solo encaja la fecha y el perfil. Solo las dos primeras suman en el total; la tercera va en su columna. Es la diferencia entre un cuadro que aguanta una pregunta de dirección y uno que no, y explica por qué [el último clic te miente](/blog/atribucion-ultimo-clic-miente) en ciclos B2B.

Con eso asigna contactos a posts y temas, compara por post publicado y no por totales, y monta el cuadro mensual con una columna de cobertura: qué parte de las conversaciones tiene su origen documentado. Si baja del 60%, el mes se marca como suelo. Solo al final calcula el retorno, y solo el que permitan los datos: sin coste del canal no hay ROI, y sin oportunidades ganadas lo que hay es pipeline por euro, no retorno.

Cierra con hasta tres mejoras de registro, porque casi siempre el límite es ese. Si quieres empezar por la parte más sencilla, una [pregunta de atribución autoreportada](/skills/encuesta-atribucion-autoreportada) bien diseñada sube la cobertura de evidencia declarada desde el primer mes.

## Un ejemplo

```text
Usa la skill de medir la aportación de LinkedIn al pipeline.

Te paso tres ficheros:
- Export de publicaciones de junio a septiembre del perfil
  de la fundadora y de la página de empresa.
- Export de oportunidades del CRM de junio a diciembre, con
  el campo de origen y el de "cómo nos conociste".
- Una hoja donde ventas apunta los mensajes de LinkedIn que
  reciben, con fecha, persona y primer mensaje.

Vendemos software de planificación de turnos a cadenas de
clínicas. Una reunión cuenta si hay alguien de operaciones o
dirección. En julio tuvimos una secuencia de outbound activa.
La fundadora dedica unas 5 horas por semana a LinkedIn.
```

Lo que devuelve es la ficha con las definiciones y ventanas usadas, el cuadro mes a mes con conversaciones, reuniones, oportunidades e importe separados por evidencia y con la cobertura de cada mes, la tabla por tema y autor con contactos por post, el detalle de cada contacto con la prueba que lo sostiene, el coste por reunión atribuible con la fórmula a la vista, tres conclusiones con su nivel de confianza y lo que conviene empezar a registrar.

## Cuándo no usarla

Si no tienes registro de conversaciones ni campo de origen en el CRM, el cuadro saldrá casi vacío. La skill lo dirá, pero lo útil en ese caso es montar el registro primero y volver dentro de un trimestre.

Tampoco sirve para medir campañas de LinkedIn Ads ni contenido promocionado: aquí se mide lo orgánico, y el pago se aparta como contaminación. Y no esperes que demuestre la influencia de quien lee sin interactuar: la recoge como posible, pero no la convierte en cifra.
