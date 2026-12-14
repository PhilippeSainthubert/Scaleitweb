---
title: "Guion para llamada en frío B2B: skill de tarjeta con ramas"
description: "Skill que convierte tu guion de llamada en frío B2B en una tarjeta de nodos con salidas según la reacción, y la corrige con tu registro de llamadas."
nombre: "Guion de llamada en frío por teléfono"
tema: ventas
pubDate: 2026-12-14
necesita:
  - "Ficha del perfil: cargo, sector, tamaño y país"
  - "Propuesta de valor y qué usan hoy en su lugar"
  - "Una prueba que se pueda decir en voz alta, si la hay"
  - "Qué pides al final de la llamada"
  - "El registro de llamadas hechas, si quieres calibrar"
entrega: "Una tarjeta de llamada de dos minutos con nodos numerados, texto, segundos y cuatro salidas por nodo. Con el registro de llamadas, el nodo donde más se pierden y su reescritura."
herramientas: ["Ficha del perfil objetivo", "Propuesta de valor", "Registro de llamadas"]
preguntas:
  - p: "¿Por qué dos minutos y no más?"
    r: "Es un criterio de diseño de la skill: obliga a quitar todo lo que no sea problema, preguntas y petición, y a que la tarjeta quepa en una pantalla. Si la conversación va bien se alarga sola."
  - p: "¿En qué se diferencia del guion de llamada en frío y buzón de voz?"
    r: "Aquel escribe el guion completo con tabla de cortes, buzón de voz y email de refuerzo. Esta lo convierte en una tarjeta de nodos para seguir en directo y, con tu registro de llamadas, te dice en qué nodo se pierden y reescribe solo ese."
  - p: "¿Qué hace con el registro de llamadas?"
    r: "Asigna cada llamada con conversación al nodo en el que terminó, separa las que no tuvieron contacto y, si hay suficientes, reescribe el nodo donde más se pierden. Con pocas llamadas lo presenta como indicio y no cambia nada."
---

Esta skill escribe el guion de una llamada en frío B2B de dos minutos para un cargo concreto y lo convierte en una tarjeta de llamada: nodos numerados para apertura, permiso, gancho, dos preguntas y cierre hacia la reunión, cada uno con cuatro salidas fijas según reaccione la persona. Si le pasas el registro de las llamadas que ya has hecho, te dice en qué nodo se mueren y reescribe solo ese.

Compensa cuando ya llamas a un perfil y la conversación se te cae siempre en el mismo sitio sin saber cuál, o cuando quieres que otra persona del equipo llame siguiendo una tarjeta en pantalla en lugar de leer un texto de corrido.

## Para qué sirve

La mayoría de guiones de llamada en frío se escriben como un texto lineal o como un documento largo con anexos. En la llamada no hay tiempo de buscar: cuando la persona dice "eso no lo llevo yo" a los quince segundos, el que llama necesita mirar una fila y saber qué decir y a dónde ir después.

El segundo problema llega a las pocas semanas. El guion no funciona del todo y se cambia entero, o se cambian tres cosas a la vez, y nadie sabe qué mejoró ni qué empeoró. Con un prompt suelto pasa lo mismo: pides "mejora mi guion" y te devuelve otro guion distinto de arriba abajo, sin mirar dónde terminaban de verdad tus llamadas.

## Cómo trabaja

Empieza por el perfil, no por el guion. Resume en tres frases de qué responde esa persona, qué se le complica y cómo se nota cuando sale mal, para que lo corrijas antes de seguir. Si tu propuesta de valor no toca ninguna de esas tres frases, te lo dice: probablemente estás llamando al cargo equivocado.

Después reparte los dos minutos en cinco nodos y escribe cada uno para su hueco. A cada nodo le da las mismas cuatro salidas, siempre en el mismo orden: sigue, duda, freno y desvío, con la frase literal y el nodo al que se salta. Hay tres finales posibles: reunión, volver a llamar en una fecha concreta o cierre limpio. Las salidas son categorías de reacción, no un catálogo de objeciones: si necesitas respuestas trabajadas a cada objeción, eso es [otra skill](/skills/respuestas-a-objeciones-frio).

El orden importa porque cada nodo gana el derecho al siguiente: sin permiso no hay gancho, y sin un problema reconocido no se pide reunión. Por eso, cuando hay registro, la calibración va nodo a nodo: separa las llamadas sin contacto, que hablan de la lista y no del guion, cuenta dónde terminan las demás y cambia un solo nodo por ronda, para que la siguiente tanda diga si el cambio funcionó.

Si lo que necesitas es el guion completo con tabla de cortes, mensajes de buzón de voz y email de refuerzo, está el [guion de llamada en frío y buzón de voz](/skills/guion-llamada-fria). Esta skill se centra en usar la llamada en directo y en corregirla con lo que pasó.

## Un ejemplo

```text
Usa la skill de guion de llamada en frío por teléfono.

Perfil: responsable de administración y finanzas en
despachos profesionales de 20 a 80 personas, en España.
Se encarga de facturación, cobros y de cuadrar horas
con proyectos.

Vendemos una herramienta que conecta el registro de horas
con la facturación. Hoy lo hacen con hojas de cálculo y
persiguiendo a los socios a fin de mes.

Prueba: tenemos clientes de ese tamaño y uno nos deja
nombrarlo.

Pido 20 minutos con quien llama para ver cómo cierran el
mes ahora.

Llamo yo, que soy el fundador.

Te pego el registro de las llamadas de las últimas
semanas, con el resultado y la última frase de cada una,
y el guion que estoy usando.
```

Devuelve el perfil en tres frases para que lo revises, la tarjeta en una tabla por nodo con texto, segundos y las cuatro salidas con su destino, las tres salidas finales, las señales de encaje de las dos preguntas, la tabla de calibración con cuántas llamadas terminan en cada nodo y el nodo elegido con su versión anterior y la nueva, y la lista de supuestos.

## Cuándo no usarla

No arregla una lista mala. Si casi todas tus llamadas mueren en la apertura, la skill te avisará de que puede ser la lista o el momento, no el texto. Antes de llamar conviene [preparar la cuenta](/skills/investigacion-cuenta-antes-llamada) o revisar a quién estás llamando.

No personaliza el gancho contacto a contacto ni sirve para varios perfiles a la vez. Si tu equipo llama a tres cargos distintos, son tres tarjetas.

No calibra con un registro corto. Por debajo de 20 conversaciones reales (sin contar las llamadas en las que no hubo contacto) te dirá que es solo un indicio y que sigas llamando antes de cambiar nada. Ese umbral es un criterio orientativo de la skill, no un dato de mercado.

Y no promete reuniones. Ordena lo que pasa en los dos primeros minutos y te ayuda a ver dónde se rompe; cuántas veces descuelgan y cuántas aceptan depende de la lista, del momento y de cuánto se insiste.
