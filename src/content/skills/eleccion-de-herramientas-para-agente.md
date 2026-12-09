---
title: "Qué herramientas dar a un agente de IA: skill de permisos"
description: "Cómo decidir qué herramientas dar a un agente de IA: una skill que elige las tools, separa lectura de escritura y marca las que piden confirmación."
nombre: "Elección de herramientas de un agente"
tema: agentes
pubDate: 2026-12-09
necesita:
  - "La tarea del agente, con su disparador y su resultado"
  - "Inventario de sistemas y cómo se accede a cada uno"
  - "Quién usa el agente y con qué permisos entra hoy"
  - "Qué acciones salen fuera: clientes, dinero, público"
  - "Volumen esperado y quién puede confirmar"
entrega: "La lista cerrada de herramientas del agente con su modo de uso, más la matriz de permisos: qué se expone, qué queda fuera, qué es solo lectura, qué exige confirmación humana, sobre qué datos actúa cada una y con qué tope. Incluye las combinaciones peligrosas detectadas y un plan de apertura por fases."
herramientas: ["Inventario de sistemas internos", "MCP y conectores", "Matriz de permisos"]
preguntas:
  - p: "¿Cuántas herramientas conviene dar a un agente de IA?"
    r: "Las menos posibles: solo las que impiden terminar la tarea si se quitan. A partir de diez o quince el agente elige peor y confunde las parecidas, así que cuando no caben es mejor partir el trabajo en dos agentes que ampliar la lista."
  - p: "¿Qué debería pedir confirmación humana y qué no?"
    r: "Lo que se ve desde fuera (emails, mensajes, publicaciones, tickets a cliente) y lo irreversible o con coste. La lectura y la escritura interna que se deshace en minutos pueden ir automáticas, siempre con un tope de registros por llamada."
  - p: "¿Sirve para un agente que ya está funcionando?"
    r: "Sí, y es donde más se nota. Pásale la lista de herramientas conectadas y los accesos actuales: la skill marca las que nadie usa, las que tienen más permiso del necesario y las que deberían haber pedido confirmación desde el principio."
  - p: "¿Hace falta MCP para esto?"
    r: "No. MCP es una de las vías para exponer un sistema, pero la decisión es anterior y vale igual con conectores, APIs o ficheros pegados a mano. La skill nunca da por hecho que una herramienta concreta tiene servidor MCP: lo marca como pendiente de comprobar."
---

Esta skill decide qué herramientas dar a un agente de IA y con qué permiso usa cada una. Parte de la tarea del agente y del inventario de sistemas que tienes, y devuelve la lista cerrada de herramientas con su modo: cuáles son de solo lectura, cuáles puede escribir solo, cuáles exigen que una persona apruebe antes de ejecutar y cuáles no se exponen.

Compensa justo antes de montar el agente, cuando ya sabes lo que tiene que hacer pero no has conectado nada todavía. Y también después, cuando un agente que ya funciona tiene enchufados ocho conectores y nadie recuerda por qué.

## Para qué sirve

Elegir herramientas parece un trámite técnico y es la decisión que marca el techo de lo que el agente puede hacer y el suelo de lo que puede romper. Dar de menos deja al agente proponiendo cosas que alguien tiene que ejecutar a mano. Dar de más abre accesos que nadie revisa hasta que pasa algo.

Hecho sin método se cae por tres sitios. El primero es partir del catálogo de integraciones disponibles en vez de la tarea: salen agentes con doce conectores que usan dos. El segundo es confundir pensar con tocar, y listar como herramienta cosas que el modelo ya hace solo, como resumir o clasificar. El tercero es el permiso binario: se concede acceso al sistema entero porque es lo rápido, y a partir de ahí el agente puede leer y escribir en todo lo que la credencial alcance.

Con un prompt suelto esto no se resuelve, porque el prompt describe intenciones y la credencial concede capacidades. Es una de las razones por las que [un agente falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia): en la demo tocó tres registros y en producción toca cuatro mil.

## Cómo trabaja

Primero la tarea en verbos, uno por línea, con lo que entra y lo que sale. Los verbos de pensar se descartan ahí mismo. Solo los de mirar y los de tocar son candidatos a herramienta.

Después cada verbo se cruza con el inventario y con su vía real de acceso. Cuando no hay vía, solo hay tres salidas honestas: el paso se queda humano, el dato entra pegado o la tarea se recorta. Inventar la integración que falta es lo que convierte el resto del diseño en papel mojado.

Luego la criba, con una pregunta por candidata: si la quito, ¿la tarea sigue terminando? Lo que sobrevive se clasifica en cuatro cajas (lectura, escritura reversible, efecto externo, irreversible o con coste) y de la caja sale el modo. El volumen reclasifica: actualizar un campo en un contacto es reversible, hacerlo en cuatro mil no lo es.

El orden importa porque el alcance de los datos se decide al final, cuando ya sabes qué herramienta hace falta. Ahí entra la revisión de la combinación peligrosa: un agente que lee datos privados, lee texto escrito por terceros y además puede enviar hacia fuera. Si se juntan las tres, hay que romper una.

## Un ejemplo

```text
Usa la skill de elección de herramientas para agente.

El agente recoge los leads que entran por el formulario
de la web, busca la empresa, completa sector y tamaño,
actualiza la ficha del CRM y avisa al comercial asignado.

Tenemos CRM, el buzón de soporte, Slack y una hoja de
cálculo con las cuentas objetivo. No sé qué tiene API.

Lo usa el equipo de marketing. Entran unos 20 leads al
día. Quien puede aprobar es el responsable de ventas,
por Slack y en horario de oficina.
```

Lo que devuelve es la tabla de herramientas paso a paso con su caja de riesgo y su modo, la matriz de permisos con el mínimo necesario por sistema, la lista de lo que no se expone y por qué, las fichas de confirmación con lo que ve la persona antes de aprobar, el plan de apertura por fases y los supuestos que hay que comprobar antes de conectar nada.

## Cuándo no usarla

No sirve para decidir si la tarea merece un agente. Esa pregunta es anterior y se responde con [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente).

Tampoco diseña la integración que falta. Si el sistema es propio y no hay forma de exponerlo, lo que necesitas antes es la [especificación de servidor MCP interno](/skills/servidor-mcp-para-herramienta-interna), y esta skill se usa después para decidir cuáles de esas herramientas entran en el agente.

Y no define qué puede decir el agente ni cómo rechaza lo que no le toca. Eso es la política de comportamiento, no la de accesos. Por último, no programa ni configura nada: termina en la decisión escrita, que alguien con las credenciales tiene que aplicar.
