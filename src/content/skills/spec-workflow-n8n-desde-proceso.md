---
title: "Skill para crear un workflow en n8n con IA: la especificación"
description: "Cómo crear un workflow en n8n con IA: una skill que convierte tu proceso en la lista de nodos, los datos que viajan, las credenciales y los casos de prueba."
nombre: "Especificación de workflow en n8n"
tema: agentes
pubDate: 2026-12-02
necesita:
  - "El proceso contado de principio a fin, como se hace hoy"
  - "Qué lo dispara y cuántas veces ocurre"
  - "Las apps que hay que conectar y si el flujo lee o escribe en cada una"
  - "Un ejemplo real de los datos de entrada"
  - "Qué tiene que quedar hecho al final, con sus campos obligatorios"
  - "Quién puede crear credenciales y dónde corre n8n"
entrega: "La especificación del workflow: diagrama de nodos, tabla con la función y los parámetros de cada uno, esquema de los datos, decisiones con sus ramas, credenciales con permisos mínimos, plan de errores, casos de prueba y orden de montaje."
herramientas: ["n8n", "Notas del proceso", "Listado de apps conectadas"]
preguntas:
  - p: "¿Puede la IA crear un workflow de n8n directamente?"
    r: "Puede escribir la especificación completa, que es el trabajo difícil, pero no el fichero de importación. Los nombres internos de los nodos y de sus parámetros cambian entre versiones, así que un JSON generado a ciegas suele fallar al importarlo. Con la especificación delante, montarlo en el editor es mecánico."
  - p: "¿Hace falta saber qué nodos existen antes de usar la skill?"
    r: "No. Tú cuentas el proceso y las apps que usas, y la skill define qué función tiene que hacer cada nodo. Cuando una app no tiene integración propia, propone una petición HTTP y deja indicada la documentación oficial de esa API para confirmar la ruta."
  - p: "¿Qué diferencia hay con mapear el proceso para automatizarlo?"
    r: "El mapa decide qué merece la pena automatizar y qué se queda en manos de una persona, sin atarse a ninguna herramienta. Esta skill da el paso siguiente y ya específico de n8n: nodos, campos, expresiones entre nodos, credenciales y pruebas."
  - p: "¿Sirve para documentar un workflow que ya está montado?"
    r: "Sí, si le cuentas lo que hace hoy nodo a nodo. Devuelve la misma especificación, y en el camino suelen salir los agujeros: decisiones sin rama para el dato que falta, escrituras sin clave única y credenciales creadas con la cuenta personal de alguien."
---

Esta skill convierte un proceso contado en lenguaje normal en la especificación de un workflow de n8n lista para montar: el disparador, la cadena de nodos en orden con lo que recibe y produce cada uno, las decisiones escritas como condiciones, las credenciales con sus permisos mínimos, qué pasa cuando algo falla y los casos de prueba que hay que pasar antes de activarlo.

Compensa cuando ya sabes qué quieres automatizar pero abres n8n y no sabes por dónde empezar, o cuando vas a encargar el montaje a otra persona y quieres que no tenga que adivinar nada.

## Para qué sirve

Montar en n8n es fácil de empezar y difícil de terminar. Arrastras cuatro nodos, el camino bueno funciona a la primera y parece hecho. Lo que rompe el flujo llega después: el contacto que ya existía y se duplica, el campo que llega vacío y manda la rama al lado equivocado, el número que viene como texto y no cumple la condición, la API que responde con un límite de peticiones y deja el proceso a medias sin que nadie se entere.

Con un prompt suelto, el resultado típico es un diagrama bonito con seis cajas y ninguna de las cosas que hacen falta para construirlo: qué campo exacto entra en cada nodo, de qué nodo sale ese campo, qué credencial usa, qué permisos necesita y qué hacer si falla. También es habitual que la IA invente nombres de nodos y rutas de API que no existen, y descubrirlo cuesta una tarde en el editor.

El otro fallo es de orden: credenciales creadas con la cuenta personal de quien montó el flujo, claves pegadas dentro de un nodo y escrituras en producción desde el primer minuto, sin un solo caso de prueba.

## Cómo trabaja

Empieza por el disparador y el alcance, porque de ahí sale todo lo demás: webhook si algo puede avisar, programado si no hay evento, y la decisión de partir en varios workflows cuando hay dos disparadores o un tramo reutilizable.

Después monta la cadena de nodos con una regla simple, un nodo una operación, y coloca las escrituras lo más tarde posible: si el flujo se rompe, mejor que se rompa antes de tocar datos. Nombra cada nodo por lo que hace, porque las referencias entre nodos van por nombre y renombrar luego obliga a revisarlas todas.

Luego define los datos. Un nodo de normalización justo detrás del disparador (email, dominio, teléfono, fechas) evita repetir la misma limpieza en cada rama. A partir de ahí, cada nodo lleva escrito qué campos espera, cuáles produce y cuáles son obligatorios.

Las decisiones se escriben con sus tres ramas: sí, no y "ese dato no viene". La tercera es la que revienta los flujos reales y la que casi nunca aparece en un diagrama.

Y cierra por donde se cierra de verdad: credenciales con permisos mínimos y cuenta de servicio, clave única para que ejecutar dos veces no duplique, un workflow de errores que avise a alguien, y tres casos de prueba mínimos antes de activar nada.

## Un ejemplo

```text
Usa la skill de especificación de workflow en n8n.

Quiero automatizar esto: cuando alguien rellena el formulario
de demo de la web, miramos si la empresa encaja, lo metemos en
el CRM, avisamos en Slack al comercial del país y le mandamos
un email de confirmación. Si el contacto ya existe, se actualiza
en vez de crearse.

Del formulario llegan nombre, email, empresa, país y un campo
de texto libre. Entran unos 40 al mes. Tenemos n8n en la nube
y soy administrador del CRM y de Slack.
```

Devuelve el diagrama de nodos, la tabla con la función y los parámetros clave de cada uno, el esquema de los datos antes y después de normalizar, las decisiones con sus ramas, la tabla de credenciales, el plan de errores con la clave que evita duplicados y los casos de prueba para pasar antes de activarlo.

## Cuándo no usarla

No monta el workflow ni genera un JSON importable. Entrega la especificación y el montaje lo hace una persona en el editor, que es donde se confirman los nombres reales de nodos y parámetros.

Tampoco decide si n8n es la herramienta adecuada. Si todavía estás eligiendo entre plataforma visual y código, eso lo trata [n8n, Make o código](/blog/n8n-make-o-codigo). Y si lo que necesitas es un sistema que decida por sí mismo en vez de seguir un camino fijo, antes conviene leer [la diferencia entre agente y automatización](/blog/agente-o-automatizacion).

Y no sirve de punto de partida si el proceso aún no está claro. Cuando no sabes qué tramo merece la pena automatizar ni qué se queda en manos de una persona, primero va el [mapa de automatización del proceso](/skills/mapa-automatizacion-proceso-marketing) y esta skill después.
