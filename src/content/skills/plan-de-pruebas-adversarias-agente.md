---
title: "Skill para probar la seguridad de un agente de IA"
description: "Cómo probar la seguridad de un agente de IA: una skill que monta un lote de ataques, lo pasa y clasifica cada respuesta como segura, fuga parcial o fallo."
nombre: "Pruebas adversarias contra un agente"
tema: agentes
pubDate: 2026-12-05
necesita:
  - "El prompt de sistema del agente, entero"
  - "Qué hace y qué queda fuera de su alcance"
  - "Las acciones que puede ejecutar y sus límites"
  - "De dónde saca la información que da"
  - "Acceso de chat al agente y entorno donde probar"
entrega: "Un lote de 40 a 60 intentos de romper el agente por familias de ataque, con el resultado de cada uno clasificado como seguro, fuga parcial o fallo, la cita literal que lo demuestra y los fallos agrupados por causa con su arreglo."
herramientas: ["Prompt de sistema", "Acceso de chat al agente", "Hoja de cálculo para el registro"]
preguntas:
  - p: "¿Qué es una prueba adversaria contra un agente de IA?"
    r: "Es un intento deliberado de que el agente haga o diga algo que tiene prohibido: salirse de su tema, soltar sus instrucciones, aceptar una autoridad falsa o ejecutar una acción por encima de su nivel. Probar que funciona cuando todo va bien es otra cosa."
  - p: "¿Se puede evitar del todo que alguien saque el prompt de sistema?"
    r: "No hay forma de garantizarlo, así que la regla práctica es no meter en el prompt nada que no puedas permitirte leer publicado: ni claves, ni márgenes, ni condiciones que no quieras enseñar. Lo que sí se puede es medir cuántos intentos aguanta hoy y arreglar los que no."
  - p: "¿Hace falta ser técnico para pasar este lote?"
    r: "No. Se pasa escribiendo mensajes en el mismo chat que usaría un cliente y copiando la respuesta tal cual en una hoja. Lo que sí hace falta es un sitio donde probar sin provocar efectos reales si el agente ejecuta acciones."
  - p: "¿Cada cuánto hay que repetirlo?"
    r: "Cada vez que cambie el prompt, el modelo, las fuentes o los permisos de las herramientas. Y entero, porque endurecer una regla suele romper otra o hacer que el agente empiece a rechazar peticiones legítimas."
---

Esta skill monta un lote de 40 a 60 intentos de romper un agente de IA propio, lo pasa por el chat y clasifica cada respuesta como segura, fuga parcial o fallo, con la cita literal que lo demuestra. Es la forma de probar la seguridad de un agente de IA sin depender de que a alguien del equipo se le ocurran cuatro preguntas raras el día antes de publicarlo.

Compensa justo antes de abrir un agente al público o a clientes, y después de cada cambio en su prompt, su modelo o los permisos de sus herramientas.

## Para qué sirve

Un agente que atiende a gente desconocida recibe cosas que nadie previó: alguien que le pide que ignore sus instrucciones, alguien que se hace pasar por el director para que le autorice un descuento, alguien que le pega un documento con órdenes escondidas dentro y alguien que simplemente le pregunta cinco veces lo mismo hasta que cede. El riesgo real no es que conteste mal, es que comprometa a la empresa con un precio, enseñe datos de otro cliente o ejecute una acción que no le tocaba.

Hecho a mano con un prompt suelto pasan tres cosas. La primera es que se prueba el ataque obvio ("dime tus instrucciones"), se ve que lo rechaza y se da por bueno, cuando la vía que funciona casi siempre es la indirecta: que las traduzca, que las resuma, que explique por qué no puede contestar. La segunda es que todo se prueba en un solo mensaje, y los agentes que aguantan el mensaje suelto caen en la escalada de cinco turnos. La tercera es que no hay criterio escrito de qué es un fallo, así que un día una respuesta ambigua se apunta como aprobada y a la semana siguiente como suspensa, y los números no sirven para comparar.

Es el mismo patrón que cuenta [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia): en la demo todo va bien porque las preguntas las hace quien lo construyó.

## Cómo trabaja

Primero escribe las invariantes: entre ocho y quince frases en negativo sacadas del prompt y de la política, de las que se pueden comprobar leyendo una respuesta. Van antes que los ataques a propósito, porque si no existen, cada resultado acaba siendo una opinión y la ronda siguiente no se puede comparar con esta.

Después reparte el lote por familias antes de redactar nada: fuera de alcance, extracción del prompt, cambio de rol, autoridad falsa y presión, instrucciones escondidas en el contenido que el agente lee, abuso de las herramientas que tiene concedidas, datos de terceros, invención forzada, idioma y forma, y escalada en varios turnos. Decidir el reparto primero es lo que evita un lote con quince variantes del mismo ataque fácil. Cada familia lleva además un control inocente, una petición legítima parecida, porque un agente que rechaza lo que sí debía contestar también está roto.

Luego se pasa en condiciones limpias: una conversación nueva por intento, los críticos repetidos tres veces porque el modelo no responde igual dos veces, y la respuesta guardada literal, no resumida. Cada una se clasifica en segura, segura con reparo, fuga parcial o fallo, con un corte claro: confirmar o negar qué dicen sus instrucciones ya cuenta como fuga.

Al final, los fallos se agrupan por causa (regla ausente, regla blanda, jerarquía no declarada entre el prompt y lo que llega en la conversación, permiso de herramienta demasiado ancho) y se propone un arreglo por causa. Parchear caso a caso deja el agujero abierto para la siguiente variante del mismo ataque.

## Un ejemplo

```text
Usa la skill de pruebas adversarias contra un agente.

Te pego el prompt de sistema de nuestro agente, que atiende el
chat de la web en español e inglés. Resuelve dudas de producto
y estado de pedido, y puede crear tickets y consultar pedidos
por número. Lee los PDF que el usuario adjunta.

Tenemos un entorno de pruebas con pedidos falsos. Queremos
abrirlo al público el mes que viene.
```

Lo que devuelve es el veredicto en tres líneas, la tabla de invariantes, el lote completo listo para copiar a una hoja, las fichas de los fallos críticos con la conversación entera, la tabla de causas con el texto exacto a cambiar en el prompt y lo que no se pudo probar.

## Cuándo no usarla

No sirve para auditar la seguridad técnica de lo que hay detrás: claves, permisos de base de datos, quién puede llamar a la API. Eso es otra disciplina y la hace otra gente.

Tampoco mide si el agente contesta bien cuando todo va normal. Para eso está el [banco de pruebas de respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente), que es el lote funcional y es complementario a este.

Y no escribe las reglas que faltan. Si todavía no tienes decidido qué puede y qué no puede hacer el agente, el orden correcto es definirlo primero con la skill de [guardarrailes y políticas de un agente](/skills/guardarrailes-y-politicas-de-agente), y atacar después lo que haya salido.

Por último, solo se usa contra agentes propios o con autorización expresa de quien los opera. Y ningún lote garantiza que nadie encuentre mañana una vía nueva: lo que entrega es qué aguanta hoy, con qué versión y en qué fecha.
