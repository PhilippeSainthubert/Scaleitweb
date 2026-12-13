---
title: "Entrevistas a clientes sobre tu web: skill de guion de conversión"
description: "Skill que prepara el guion para entrevistar a clientes recientes y a leads que no siguieron sobre la página en la que convirtieron."
nombre: "Guion de entrevista de conversión sobre la página"
tema: cro
pubDate: 2026-12-13
necesita:
  - "La página que quieres estudiar, URL o texto completo"
  - "Qué acción cuenta como conversión en esa página"
  - "Qué vendéis y a quién"
  - "Lista de convertidos recientes y de leads que no siguieron"
  - "La duda concreta que quieres resolver"
entrega: "Criterios de reclutamiento, invitaciones, guion sección a sección con la página delante, plantilla de notas y tabla para consolidar los hallazgos por bloque en hipótesis de mejora."
herramientas: ["CRM", "Videollamada con pantalla compartida", "Grabaciones de llamadas"]
preguntas:
  - p: "¿Por qué enseñar la página al final y no al principio?"
    r: "Porque en cuanto la persona ve la página deja de recordar y empieza a leer. Lo que cuenta sin verla es lo que de verdad pesó en su decisión; lo que dice con la página delante sirve para localizar dudas en cada sección."
  - p: "¿A quién conviene entrevistar?"
    r: "A quien convirtió hace poco en esa página y a quien convirtió pero no dio el siguiente paso. Si solo hablas con convertidos, oirás por qué funciona la página, no por qué falla."
  - p: "¿En qué se diferencia del guion de entrevistas a clientes general?"
    r: "El general sirve para cualquier objetivo de investigación. Esta skill se limita a una página y una conversión, y cada pregunta y cada nota van atadas a una sección concreta de esa página."
  - p: "¿Escribe el copy nuevo de la página?"
    r: "No. Termina en una tabla de hallazgos por sección con su hipótesis. Escribir el texto nuevo es el paso siguiente y se hace con otras skills."
---

Esta skill prepara entrevistas de conversión: llamadas cortas con clientes que convirtieron hace poco en una página de tu web, o con leads que convirtieron y no siguieron, en las que la persona vuelve a recorrer esa página y cuenta qué buscaba, qué leyó y qué le frenó. Si quieres hacer entrevistas a clientes para mejorar tu web, lo que te da es el guion para hacerlas bien y la tabla para convertir lo que oigas en hipótesis por sección.

Compensa cuando tienes una página con una duda concreta (muchas visitas al formulario y pocos envíos, demos pedidas que no se celebran) y los datos de analítica te dicen dónde se cae la gente, pero no por qué.

## Para qué sirve

La analítica, los mapas de calor y las grabaciones enseñan lo que hace la gente en una página. Las entrevistas de conversión cuentan lo que pensaba mientras lo hacía: qué esperaba encontrar, con qué otras webs la comparaba y qué casi le hace cerrar la pestaña.

Hechas a mano suelen fallar en tres sitios. Se entrevista a quien está a mano, normalmente clientes contentos que llegaron por recomendación y casi no miraron la web. Se enseña la página al principio, y a partir de ahí la persona opina sobre el diseño en vez de recordar su decisión. Y se pregunta "¿qué te parece?" o "¿usarías esto?", que dan respuestas amables y poco útiles.

Con un prompt suelto sale una lista genérica de preguntas de investigación, sin relación con las secciones de tu página, sin distinguir a quien convirtió de quien no siguió y sin forma de consolidar después lo que se oye.

## Cómo trabaja

Primero fija una sola página, una sola conversión y una pregunta de estudio, y divide la página en secciones con un identificador. Todo lo demás se ordena con esas secciones.

Después define a quién llamar: convertidos recientes y convertidos que no siguieron, con exclusiones claras (empleados, partners, quien llegó por un comercial sin pasar por la página) y con el canal de llegada anotado. Escribe una invitación para cada grupo que deja claro que no es una llamada de venta.

El guion va en un orden fijo: contexto de la empresa, recuerdo libre sin la página, alternativas que miró y, solo al final, el recorrido sección a sección con la pantalla compartida. Ese orden existe para que lo que la persona recuerda no quede contaminado por lo que acaba de leer.

La plantilla de notas separa lo que dijo la persona de lo que interpreta el entrevistador, y lo espontáneo de lo que salió tras una pregunta dirigida. Con eso, la consolidación cuenta personas distintas por sección, por separado para convertidos y no convertidos, y convierte cada patrón en una hipótesis con su métrica. Si luego quieres ordenar esas hipótesis para testear, encaja el [banco de hipótesis para test A/B](/skills/hipotesis-test-ab).

## Un ejemplo

```text
Usa la skill de guion de entrevista de conversión.

Página: la landing de "solicitar demo" para responsables de
mantenimiento. Te pego el texto completo debajo, en orden.

Conversión: enviar el formulario de demo. Después, un comercial
llama en el día para agendar.

Vendemos un software de gestión de mantenimiento para plantas
industriales medianas.

Duda: muchos envíos, pero buena parte no llega a la demo.

Tengo en el CRM los leads de esta página con fecha de envío y
si la demo se celebró. La página cambió el titular hace dos meses.
```

Devuelve el mapa de la página por secciones, los criterios para sacar del CRM a los dos grupos con el aviso sobre el cambio de titular, las dos invitaciones, el guion con tiempos orientativos y la variante para quien no llegó a la demo, la plantilla de notas y la tabla de consolidación vacía, lista para rellenar tras las llamadas. Al final, los riesgos del estudio y cómo afectan a la lectura.

## Cuándo no usarla

Si tu objetivo de investigación es más amplio que una página (entender el problema del cliente, el proceso de compra o el posicionamiento), usa el [guion de entrevistas a clientes](/skills/guion-entrevista-clientes).

Si ya tienes llamadas grabadas y lo que quieres es sacar titulares y bullets con el lenguaje del cliente, eso es [copy a partir de la voz del cliente](/skills/copy-desde-voz-de-cliente), no un estudio nuevo.

Si no puedes hablar con nadie que haya convertido en esa página en los últimos meses, la skill te dará el guion, pero el recuerdo de la página será demasiado débil para fiarte de lo que salga.

Y las entrevistas no validan nada por sí solas: dan hipótesis. Que se cumplan o no se comprueba cambiando la página y midiendo.
