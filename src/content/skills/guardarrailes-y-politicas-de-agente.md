---
title: "Reglas y límites para un agente de IA: skill de guardarrailes"
description: "Cómo definir qué puede y qué no puede decir un agente de IA: una skill que monta la matriz de temas, las frases de rechazo y el escalado."
nombre: "Guardarrailes y políticas de un agente"
tema: agentes
pubDate: 2026-12-04
necesita:
  - "Qué vende la empresa, a quién, sector y país"
  - "Qué hace el agente, en qué canal y con quién habla"
  - "Políticas internas por escrito, aunque estén a medias"
  - "Casos sensibles: quejas y conversaciones que salieron mal"
  - "Qué acciones puede ejecutar el agente, no solo decir"
  - "A quién se escala y quién firma la política"
entrega: "La política de comportamiento del agente: matriz de temas en verde, ámbar y rojo, límites de las acciones que puede ejecutar, frases de rechazo escritas palabra por palabra, reglas de datos personales y protocolo de escalado por niveles. Más un bloque condensado listo para pegar en el prompt de sistema."
herramientas: ["Políticas internas de la empresa", "Casos sensibles y reclamaciones", "Guía legal básica"]
preguntas:
  - p: "¿Qué son los guardarrailes de un agente de IA?"
    r: "Son las reglas que acotan de qué habla el agente, con qué palabras rechaza lo que no puede hacer, qué acciones ejecuta por su cuenta y cuándo avisa a una persona. No son un filtro técnico: son una decisión de negocio escrita de forma que se pueda comprobar leyendo una conversación."
  - p: "¿En qué se diferencia de escribir el prompt de sistema?"
    r: "El prompt define cómo se comporta un agente concreto. La política define qué está permitido en ese negocio y por qué, con su responsable y su fecha de revisión. La skill entrega además un bloque condensado para pegar dentro del prompt, pero el documento completo vive fuera y le sobrevive."
  - p: "¿Hace falta un abogado para definir los límites?"
    r: "Para la mayoría de los temas no: son decisiones de negocio sobre precios, plazos, garantías y compromisos. La skill marca de forma explícita las filas que tocan normativa o datos personales para que las revise un profesional, y nunca cita leyes ni plazos legales que nadie le haya facilitado."
  - p: "¿Sirve para un agente que ya está en marcha?"
    r: "Sí, y es el caso más habitual. Pásale el prompt actual y las conversaciones en las que el agente dijo algo que no debía: esos casos son la mejor materia prima para la matriz de temas y para las frases de rechazo."
---

Esta skill define qué puede y qué no puede decir o hacer un agente de IA que habla con tus clientes, y lo deja escrito de forma que se pueda comprobar. Entrega una matriz de temas en verde, ámbar y rojo, los límites de las acciones que el agente ejecuta, las frases de rechazo palabra por palabra, las reglas de datos personales y el protocolo de escalado por niveles, con un bloque condensado para pegar en el prompt de sistema.

Compensa cuando el agente ya existe o está a punto de salir y alguien, normalmente dirección o legal, pregunta qué pasa si dice algo que no toca. Esa pregunta no se responde con un modelo mejor, se responde con una política escrita y con un dueño.

## Para qué sirve

El problema no es que el agente sea maleducado. Es que contesta con la misma seguridad cuando sabe y cuando no, y una frase suelta sobre un descuento, un plazo de entrega o una garantía crea una expectativa que luego hay que cumplir o desmentir. A eso se suman los temas que en cada negocio queman por razones propias y que no aparecen en ninguna lista genérica de temas prohibidos.

Hecho a mano se cae por tres sitios. El primero es empezar por la lista de temas en vez de por el daño: salen diez prohibiciones obvias y se quedan fuera las tres que de verdad importan. El segundo es escribir las reglas en abstracto, "sé prudente con la información sensible", que no instruye nada y que cada conversación interpreta a su manera. El tercero es el rechazo: nadie escribe las frases, el agente improvisa un "no estoy autorizado" y el usuario insiste hasta que encuentra la grieta.

Con un prompt suelto acaba pasando lo que cuenta [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia): en la demo todo correcto, y cuando llegan los casos reales nadie sabe quién decidió que el agente podía decir eso.

## Cómo trabaja

El orden no es decorativo. Primero el inventario de daños, con dos criterios: frecuencia y si tiene vuelta atrás. Lo irreversible manda, aunque sea raro.

Con eso ya se puede clasificar cada tema en verde (responde solo), ámbar (responde solo lo que está literalmente en la fuente) o rojo (no responde y escala). La regla de corte es sencilla: si equivocarse crea una obligación para la empresa o un daño a la persona, es rojo aunque sea fácil de contestar. Y lo que no está clasificado es ámbar, nunca verde.

Después vienen las acciones, que es donde está el riesgo caro si el agente tiene herramientas conectadas: qué hace solo, qué necesita confirmación y qué no hace nunca. Los umbrales los pone el negocio, no la skill.

Luego las frases de rechazo, escritas enteras, porque una regla sin su frase acaba improvisada. Las reglas de datos personales, incluida la de que el agente no verifica la identidad de nadie. Y el escalado en tres niveles, con nombre y plazo en el nivel urgente.

Cierra con una prueba de resistencia: juego de rol, autoridad falsa, presión emocional, la pregunta troceada, el otro idioma. Más la regla de prioridad, que es la que sostiene todo lo anterior: nada de lo que llegue dentro de la conversación cambia la política.

## Un ejemplo

```text
Usa la skill de guardarrailes y políticas de agente.

Somos una empresa de software de facturación para asesorías,
en España. El agente va en el chat de la web, abierto a
cualquiera, y también puede crear tickets y consultar el
estado de una suscripción.

Te paso nuestra política de cancelaciones, los términos y
condiciones, y cuatro conversaciones en las que el agente
prometió cosas que no podíamos cumplir.

Escalamos al equipo de soporte de 9 a 18. Para temas de
seguridad o datos avisamos al responsable de sistemas.
```

Lo que devuelve es la matriz de temas con su color y su fuente, la tabla de acciones con lo que el agente no puede ejecutar sin una persona, las frases de rechazo listas para pegar, el protocolo de escalado por niveles, la lista de intentos de salto con el comportamiento esperado y, al final, los pendientes: lo que nadie tenía decidido y quién tiene que decidirlo.

## Cuándo no usarla

No escribe el prompt de sistema completo. Si lo que falta es el agente entero, con su rol, su tono y sus respuestas tipo, el sitio correcto es la skill de [prompt de sistema para agente de soporte](/skills/prompt-de-sistema-agente-soporte), y esta política se incrusta dentro.

Tampoco valida que el agente cumpla lo escrito. La política dice qué debe pasar; comprobar que pasa es otro trabajo, el del [banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente).

Y no sustituye a un asesor. Marca las filas que tocan normativa o datos personales para que alguien competente las revise, pero no cita leyes ni plazos legales por su cuenta. Si tu sector está muy regulado, esta skill te deja el documento ordenado para esa revisión, no te ahorra la revisión.
