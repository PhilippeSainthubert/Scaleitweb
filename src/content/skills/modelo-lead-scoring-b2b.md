---
title: "Cómo hacer un lead scoring en HubSpot: skill con datos reales"
description: "Cómo hacer un lead scoring en HubSpot o Salesforce con datos reales: una skill que mide qué atributos predicen oportunidad y fija los umbrales."
nombre: "Modelo de lead scoring con datos reales"
tema: crm
pubDate: 2026-12-03
necesita:
  - "Export de leads con el resultado final de cada uno"
  - "Atributos de perfil: sector, tamaño, país, cargo"
  - "Comportamiento registrado: formularios, demo, clics, páginas"
  - "Ciclo de venta medio aproximado"
  - "Cuántos leads puede trabajar ventas a la semana"
entrega: "El modelo de lead scoring con sus reglas puntuadas y la evidencia de cada una, la matriz de perfil por comportamiento, los umbrales simulados con su cobertura y precisión, y el plan de recalibrado."
herramientas: ["HubSpot", "Salesforce", "Pipedrive", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántos leads hacen falta para montar un scoring con datos?"
    r: "No hay un número mágico, pero cada segmento al que quieras dar puntos necesita al menos 30 leads y 5 resultados positivos para que la diferencia no sea casualidad. Si no llegas, la skill te lo dice y deja ese atributo sin puntuar en lugar de inventarse una regla."
  - p: "¿La skill lo configura en HubSpot por mí?"
    r: "No. Entrega la tabla de reglas con la condición literal sobre cada campo y los puntos, para que alguien la monte en tu CRM. Los nombres de los menús y lo que permite cada plan cambian, así que eso lo compruebas en tu cuenta."
  - p: "¿Puntuar las aperturas de email sirve de algo?"
    r: "Poco, y la skill no las usa. Las aperturas se inflan con sistemas que precargan imágenes, así que puntúa clics, envíos de formulario y visitas a páginas de decisión, que sí dependen de una acción de la persona."
  - p: "¿Por qué separa perfil y comportamiento en vez de dar un solo número?"
    r: "Porque un lead que encaja perfecto y no ha hecho nada y otro muy activo pero fuera de tu ICP acaban con la misma puntuación total, y son casos opuestos. Con dos ejes, uno va a nurturing y el otro se descarta."
---

Esta skill convierte un export de leads con su resultado final en un modelo de lead scoring que puedes configurar en HubSpot, Salesforce o una hoja de cálculo. Calcula qué atributos de perfil y qué comportamientos se asocian de verdad con una oportunidad, descarta los que no tienen volumen suficiente, asigna puntos con la evidencia al lado de cada regla y fija los umbrales según los leads que tu equipo puede trabajar de verdad.

Compensa cuando ya tienes histórico y quieres dejar de ordenar la cola comercial por intuición, o cuando hay un scoring montado que nadie se cree.

## Para qué sirve

El scoring resuelve un problema de orden: ventas no puede llamar a todo el mundo y alguien tiene que decidir a quién primero. El fallo habitual no es la falta de puntos, es de dónde salen. Casi todos los modelos se montan en una reunión, repartiendo puntuación por lo que el equipo cree que importa: 10 por ser director, 15 por descargar el ebook, 20 por pedir demo. Nadie vuelve a mirar si esas reglas acertaron.

Cuando se hace a mano aparecen siempre los mismos cuatro problemas. Se puntúan atributos que solo tienen cuatro o cinco casos detrás, y lo que parecía un patrón eran dos clientes concretos. Se incluyen campos que rellena ventas después de hablar con el lead, con lo que el modelo parece buenísimo en el histórico y falla en producción. Se suman perfil y comportamiento en un número único que mezcla encaje con interés. Y el umbral se pone en 100 porque es redondo, sin mirar cuántos leads deja pasar a la semana ni cuántas oportunidades buenas se quedan fuera.

Con un prompt suelto se añade otro: el asistente devuelve una tabla de puntos verosímil sin haber calculado nada. El trasfondo está en [lead scoring: cómo montarlo sin sobreingeniería](/blog/lead-scoring-sin-sobreingenieria).

## Cómo trabaja

El orden existe para no construir sobre datos que no aguantan.

Primero audita el export: ventana temporal (fuera los leads demasiado recientes, que no son fracasos sino casos abiertos), volumen por segmento, relleno de cada campo y campos contaminados por información posterior a la entrada del lead. Lo que no pasa ese filtro no recibe puntos.

Después calcula la tasa base de conversión y, contra ella, el lift de cada valor: cuánto convierte ese segmento comparado con la media. Ahí se ve qué creencias del equipo se sostienen y cuáles no. Lo que queda en la zona neutra no se puntúa, por muy convencido que esté todo el mundo.

Luego quita redundancias, separa los dos ejes, asigna puntos proporcionales al lift con tramos gruesos y añade las reglas negativas y la caducidad del comportamiento. Solo al final llegan los umbrales, y se eligen simulando sobre el histórico: cuántos leads pasan por semana, qué porcentaje de las oportunidades captura ese corte y qué porcentaje de los que pasan acabó bien. El modelo se valida en un periodo distinto del que se usó para construirlo, y se entrega con su plan de recalibrado.

## Un ejemplo

```text
Usa la skill de modelo de lead scoring con datos reales.

Te paso el export de HubSpot con los leads de los últimos
18 meses: fecha de creación, fuente, sector, tamaño, país,
cargo, si pidió demo, formularios enviados y el estado final
(oportunidad, perdido, descartado con motivo, en curso).

Vendemos software de gestión a pymes industriales en España.
Ciclo medio de unos tres meses. Dos comerciales que pueden
trabajar bien unos 30 leads nuevos a la semana.
```

Lo que devuelve es el diagnóstico de qué columnas eran usables y cuáles no, la tabla de lift por atributo, el modelo de reglas con sus puntos y la evidencia de cada una, la matriz de perfil por comportamiento con la acción de cada casilla, la tabla de umbrales simulados y el plan de revisión. Si todavía no está claro qué cuenta como lead cualificado, antes va la [skill para definir MQL, SAL y SQL](/skills/definicion-mql-sql-sal).

## Cuándo no usarla

Si no tienes el resultado final de cada lead, no hay nada que calcular. La skill te lo dirá y te propondrá un modelo provisional marcado entero como hipótesis, pero eso es criterio, no datos. Lo mismo si el volumen es muy pequeño: con dos o tres oportunidades al mes, cualquier regla que salga del histórico es ruido y vas a dedicar mejor el tiempo a hablar con los clientes.

Tampoco es la skill para automatizar la calificación conversacional ni para enriquecer leads con datos que no tienes; eso es otro problema, y lo trata [un agente que califica leads](/blog/agente-para-calificar-leads).

Y una advertencia honesta: un modelo así hereda los sesgos de lo que ya has trabajado. Un segmento que nunca has tocado sale mal valorado porque no hay datos, no porque no compre. Por eso el modelo reserva cupo para leads por debajo del umbral: si no, el scoring se convierte en una profecía que se cumple sola.
