---
title: "Skill para crear un servidor MCP de tu herramienta interna"
description: "Cómo crear un servidor MCP para tu herramienta interna: una skill que define qué herramientas exponer, con sus parámetros, permisos, salidas y errores."
nombre: "Especificación de servidor MCP interno"
tema: agentes
pubDate: 2026-12-09
necesita:
  - "La documentación de la API o las llamadas que usáis hoy"
  - "Los tres a cinco trabajos que quieres que haga el agente"
  - "Cómo se autentica la herramienta y qué identidades existen"
  - "Qué acciones son irreversibles o tienen efecto hacia fuera"
  - "Quién usará el agente y si todos ven los mismos datos"
  - "Si el servidor corre en local o como servicio compartido"
entrega: "La especificación del servidor MCP: inventario de herramientas con su clase de riesgo, una ficha por herramienta con nombre, descripción, parámetros y salida, la tabla de identidades y permisos, el catálogo de mensajes de error y los casos de prueba."
herramientas: ["MCP", "Documentación de API", "Listado de roles y permisos"]
preguntas:
  - p: "¿Hace falta saber programar para usar esta skill?"
    r: "Para usarla no, para montar el servidor sí. La skill entrega el diseño: qué herramientas exponer, con qué parámetros, permisos y errores. Ese documento es lo que le pasas a quien lo programa, o a un asistente de código, y es la parte donde se cometen los errores caros."
  - p: "¿Por qué no exponer directamente todos los endpoints de la API?"
    r: "Porque un servidor con decenas de herramientas casi idénticas hace que el modelo elija mal y encadene llamadas sin terminar la tarea. La skill agrupa por trabajo: una secuencia fija de tres llamadas se convierte en una sola herramienta, y lo que no sirve a ningún trabajo no se expone."
  - p: "¿Escribe el código del servidor MCP?"
    r: "No. Define la especificación y deja fuera los nombres literales del protocolo y de los métodos del SDK, que cambian entre versiones y conviene confirmar en la documentación oficial antes de programar."
  - p: "¿Sirve para revisar un servidor MCP que ya existe?"
    r: "Sí. Si le cuentas qué herramientas expone hoy y con qué parámetros, devuelve la misma especificación y suelen salir los agujeros: identificadores que el agente no puede conocer, listados sin tope, errores que no dicen qué hacer y escrituras sin confirmación."
---

Esta skill convierte la documentación de una API o de una herramienta interna en la especificación de un servidor MCP listo para programar: qué herramientas exponer, cómo se llaman, qué parámetros aceptan, con qué identidad y permisos se ejecutan, qué devuelven y qué mensaje de error da cada fallo previsible. Compensa cuando ya tienes claro que quieres que un agente trabaje con una herramienta vuestra y lo que falta es decidir la superficie que le vas a dar, antes de escribir la primera línea de código.

## Para qué sirve

Montar un servidor MCP es fácil. Montarlo de forma que el agente lo use bien, no. El fallo más repetido es mapear la API uno a uno: cuarenta endpoints, cuarenta herramientas, descripciones copiadas de la documentación interna. El resultado es un agente que duda entre tres herramientas parecidas, pide un identificador que no tiene forma de conocer, recibe un listado de diez mil filas en la primera llamada y, cuando algo falla, lee un "error 400" que no le dice qué corregir, así que lo reintenta igual.

El segundo fallo es de permisos. El servidor se monta con una credencial de administrador porque era lo rápido, no distingue entre leer y borrar, y acaba siendo un servicio compartido que actúa con todos los permisos para quien le hable, sin saber quién es el usuario final.

Con un prompt suelto suele salir código de ejemplo que compila y una lista de herramientas plausible, pero sin lo que decide si esto funciona en producción: el alcance de datos, la confirmación humana, el tope de resultados y el texto exacto de los errores.

## Cómo trabaja

Empieza por los trabajos, no por los endpoints. Para cada trabajo escribe la secuencia de llamadas que hace hoy una persona, y de ahí sale cuántas herramientas hacen falta de verdad: secuencia fija, una herramienta; decisión en medio, dos.

Después criba por riesgo y deja la primera versión en solo lectura más una o dos escrituras acotadas. Lo irreversible espera, y cuando entra, entra con confirmación.

Luego viene la parte que casi nadie trata como lo que es: el nombre y la descripción de cada herramienta son el prompt que lee el modelo para elegir. Ahí se escribe cuándo usarla, cuándo no y en qué se diferencia de la herramienta parecida de al lado.

Los parámetros se diseñan con una sola pregunta de fondo, de dónde saca el agente este valor, que es la que evita identificadores inventados, listados sin tope y filtros de texto libre. Y se cierra por los permisos, las salidas recortadas, el catálogo de errores escritos como instrucciones y los casos de prueba, incluido uno adversario con una instrucción escondida dentro de un dato.

## Un ejemplo

```text
Usa la skill de especificación de servidor MCP interno.

Tenemos una herramienta propia de gestión de pedidos con API
REST. Quiero que un agente pueda: consultar el estado de un
pedido por email del cliente, ver el historial de una cuenta y
crear una nota interna en el pedido. Nada de modificar ni
cancelar, de momento.

Te paso la documentación de los endpoints y un ejemplo de
respuesta. La API se autentica con clave por aplicación y no
distingue usuarios. Lo usarían las cinco personas de soporte,
desde su propio equipo.
```

Devuelve el inventario de herramientas con su clase de riesgo, la ficha de cada una con su descripción y su tabla de parámetros, la tabla de permisos con el aviso de que una clave de aplicación no distingue usuarios, el catálogo de errores y los casos de prueba.

## Cuándo no usarla

No programa el servidor ni genera código listo para desplegar. Entrega la especificación, y los nombres literales del protocolo y del SDK se confirman en su documentación.

Tampoco decide si merece la pena dar esa tarea a un agente. Si todavía estás en esa pregunta, primero va [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente). Y si lo que quieres automatizar es un camino fijo de pasos entre apps, lo tuyo no es un servidor MCP sino una [especificación de workflow](/skills/spec-workflow-n8n-desde-proceso).

Y no cubre lo que el agente puede decir o hacer por encima de las herramientas. Los temas vetados, las respuestas de rechazo y el escalado a una persona se definen aparte, con los [guardarrailes y políticas del agente](/skills/guardarrailes-y-politicas-de-agente).
