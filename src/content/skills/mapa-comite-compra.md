---
title: "Skill para identificar al decisor en una empresa B2B"
description: "Cómo identificar al decisor en una empresa B2B: una skill que mapea el comité de compra de una cuenta con el ángulo de mensaje y el orden de contacto."
nombre: "Mapear el comité de compra de una cuenta"
tema: outbound
pubDate: 2026-12-02
necesita:
  - "La cuenta: nombre, dominio, país, tamaño y a qué se dedica"
  - "Qué le vendes y el importe anual aproximado"
  - "Personas y cargos literales que hayas visto en LinkedIn o en su web"
  - "Tus notas de ventas: quién ha contestado y qué te han dicho"
  - "Cómo se aprobaron operaciones parecidas en otras cuentas"
entrega: "El mapa del comité con decisor, usuario, influenciador y bloqueador, cada uno con su nivel de evidencia, más las fichas de mensaje por rol, el plan de contacto multihilo y las preguntas que confirman el mapa en la primera llamada."
herramientas: ["LinkedIn", "Web corporativa", "Notas de ventas", "CRM"]
preguntas:
  - p: "¿Cómo se sabe quién es el decisor si no te lo dicen?"
    r: "No se sabe, se estima y se confirma. La skill marca a cada persona como confirmada, indicio o supuesto según de dónde salga el dato, y prepara las preguntas que lo verifican en la llamada. El decisor es quien libera el presupuesto de esa partida, no quien tiene el cargo más alto."
  - p: "¿La skill busca los nombres y los correos por mí?"
    r: "No. Trabaja con los cargos y las notas que le pegues y nunca inventa personas. Los roles para los que no tienes a nadie se quedan marcados como huecos, con instrucciones de dónde buscar o qué preguntar."
  - p: "¿Sirve para una cuenta que ya está parada?"
    r: "Sí, y es uno de los casos donde más aporta. El paso de bloqueadores clasifica por qué alguien frena (presupuesto, status quo, riesgo, proceso o territorio) y qué señales lo delatan, como el requisito nuevo en cada ronda o las reuniones que se aplazan."
  - p: "¿Hay que escribir a todo el comité a la vez?"
    r: "No. La skill define una ruta de entrada según dónde está el dolor y abre el segundo hilo a los 7 a 10 días. Varios mensajes el mismo día al mismo equipo se notan, porque dentro se enseñan los correos."
---

Esta skill convierte una cuenta y lo que sabes de su organigrama en un mapa del comité de compra: quién decide, quién va a usar la solución, quién tiene que dar un visto bueno y quién tiene algo que perder si esto avanza. Para cada persona devuelve el ángulo de mensaje, qué pedirle y en qué orden contactarla.

Compensa cuando una cuenta grande lleva semanas en la misma fase, cuando tu único contacto es entusiasta pero no tiene presupuesto, o cuando no sabes si escribir al director general o al responsable del área.

## Para qué sirve

En B2B casi nunca decide una persona sola, y el problema no es encontrar a alguien: es saber qué papel juega el que ya tienes. La operación se para en sitios muy concretos. Tu contacto dice que sí y luego aparece un visto bueno de seguridad que nadie había mencionado. Escribes al cargo que suena más alto y te deriva hacia abajo sin contexto, que es peor que no haber escrito. O te atascas con el usuario, que tiene el dolor pero no la partida.

Hecho a mano se rompe por tres sitios. El primero es confundir cargo con función: un director sin presupuesto para esa partida no decide, y un responsable de área con cuenta de resultados sí. El segundo es dar por hecho lo que solo es una deducción del perfil de LinkedIn, y construir toda la estrategia encima. El tercero es ignorar al bloqueador hasta que ya ha hablado con el resto.

Con un prompt suelto pasa algo distinto y más peligroso: el asistente te devuelve nombres y cargos plausibles que no existen, y una recomendación de a quién escribir que no está apoyada en nada.

## Cómo trabaja

El orden va de lo que determina todo lo demás a lo táctico.

Primero decide qué unidad compra, si la matriz, la filial o el departamento, porque mapear el comité equivocado invalida el resto. Después dimensiona el comité según el importe, cuántos departamentos cambian su forma de trabajar y qué sistemas toca, antes de poner ningún nombre.

Solo entonces asigna funciones a las personas conocidas, con el nivel de evidencia de cada una: confirmado si lo ha dicho alguien de la cuenta, indicio si se deduce del perfil o de operaciones parecidas, supuesto si solo encaja por lógica. Esa etiqueta cambia lo que se puede hacer con cada contacto: a un decisor supuesto se le escribe para confirmar quién decide, no para cerrar una reunión de propuesta.

Luego marca los roles que faltan, clasifica a los bloqueadores por lo que pierden, escribe un ángulo distinto por rol y define la ruta de entrada, de abajo arriba o de arriba abajo, según dónde esté el dolor. Cierra con las preguntas que validan el mapa hablando, que es la única forma de validarlo. El tema de cuántos hilos y con qué espera está desarrollado en [cuántos toques hacen falta antes de rendirse](/blog/cuantos-toques-en-outbound).

## Un ejemplo

```text
Usa la skill de mapear el comité de compra.

Cuenta: fabricante de componentes, unas 400 personas, planta en
Zaragoza y filial comercial en Francia. Les vendemos software de
planificación de producción, unos 30.000 euros al año.

De LinkedIn tengo estos cargos: director de operaciones, jefe de
planta, responsable de sistemas y director financiero. Te pego
los títulos literales abajo.

Notas: el jefe de planta me contestó al segundo email y tuvimos
una llamada de 20 minutos. Dijo que "habría que verlo con
sistemas". El director de operaciones no ha respondido a nada.
En cuentas parecidas firmó siempre el director financiero.
```

Lo que devuelve es el veredicto sobre qué unidad compra y quién es el decisor más probable con su evidencia, la tabla del comité con la función de cada uno y lo que gana o pierde, los huecos que faltan por cubrir, una ficha de mensaje por rol, el plan de contacto con el orden y la espera entre hilos, y las preguntas para la siguiente llamada. Ese material encaja directamente en la [preparación de la reunión comercial](/skills/preparacion-reunion-comercial-b2b).

## Cuándo no usarla

No sirve para encontrar personas: trabaja con los cargos y las notas que le des, y nunca inventa nombres ni correos. Si vendes un producto de importe pequeño que decide una sola persona, montar un mapa de comité es trabajo de más. Y si lo que necesitas son las preguntas de calificación de la primera llamada, eso es [un guion de discovery](/skills/guion-discovery-consultivo), no un mapa.

Tampoco decide por ti si la cuenta merece el esfuerzo. El mapa te dice cuánta gente hay que convencer; si esa cuenta entra en tu lista o no, es una decisión anterior.
