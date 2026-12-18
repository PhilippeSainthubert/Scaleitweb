---
title: "Cómo medir si un agente de IA funciona: skill de panel de métricas"
description: "Skill que define qué medir en cada agente de IA en producción, de dónde sale cada dato y cuándo saltar una alerta, con la hoja y el panel listos."
nombre: "Panel de métricas de agentes en marcha"
tema: agentes
pubDate: 2026-12-18
necesita:
  - "Lista de agentes en producción y qué hace cada uno"
  - "Dónde corre cada agente (n8n, Make, código, chat)"
  - "Qué se guarda hoy de cada ejecución"
  - "Volumen aproximado de ejecuciones"
  - "Para qué se montó cada agente, si se sabe"
  - "Quién lo revisa y cuánto tiempo tiene"
entrega: "Una tabla de métricas por agente con fórmula, fuente, umbrales y responsable, el esquema columna a columna de la hoja de registro, las alertas con su destinatario y el diseño de las vistas del panel."
herramientas: ["Looker Studio", "Google Sheets", "Logs de n8n"]
preguntas:
  - p: "¿Qué métricas hay que mirar en un agente de IA?"
    r: "Entre cuatro y siete, repartidas en cuatro capas: si corre (ejecuciones y errores), si lo hace bien (correcciones y traspasos a humano), si sirve para lo que se montó (la métrica de negocio) y cuánto cuesta. La capa que más suele faltar es la de calidad."
  - p: "¿Y si mi agente no guarda ningún registro?"
    r: "La skill propone añadir al final de cada flujo, también en la rama de error, un paso que escriba una fila por ejecución en una hoja. Con eso ya hay fuente para casi todo el panel."
  - p: "¿Cómo se fijan los umbrales de alerta sin historial?"
    r: "Durante las dos primeras semanas solo se usan alertas absolutas, como cero ejecuciones cuando debería haberlas. Los umbrales relativos se fijan después con la serie propia, no con cifras genéricas."
  - p: "¿En qué se diferencia del manual operativo de un agente?"
    r: "El manual fija responsables, versiones y protocolo de fallo de un agente. Esta skill diseña la medición: qué datos registrar, cómo calcular cada métrica y cómo se ve el panel de todos los agentes juntos."
---

Para saber si un agente de IA funciona hay que medir cuatro cosas por separado: si se ejecuta, si lo hace bien, si sirve para lo que se montó y cuánto cuesta. Esta skill define esas métricas para cada agente que tengas en producción, fija de dónde sale cada dato y cuándo debe saltar una alerta, y te entrega la estructura de la hoja de registro y del panel de seguimiento, por ejemplo en Google Sheets con Looker Studio encima.

Compensa cuando ya tienes uno o varios agentes corriendo, en n8n, Make o donde sea, y la forma de enterarte de que algo va mal es que alguien se queje.

## Para qué sirve

Un agente puede romperse de dos maneras. La ruidosa: falla un paso, la herramienta marca la ejecución en rojo y alguien lo ve. La silenciosa: el agente sigue ejecutándose sin errores, pero responde peor, deja de dispararse porque cambió el formulario de origen o rellena un campo del CRM con basura. La segunda es la habitual, y es la que describe [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia).

Cuando el panel se hace a mano suelen pasar tres cosas. Se mide solo lo que la herramienta da gratis, ejecuciones y errores, y la calidad se queda fuera. El registro se coloca al final del camino bueno del flujo, así que los fallos no dejan rastro y el panel enseña un éxito perfecto. Y los umbrales se inventan: una cifra redonda que nadie sabe de dónde sale y que, o no salta nunca, o salta tanto que se ignora.

Con un prompt suelto sale una lista genérica de KPIs que no dice de dónde sale cada dato ni quién recibe la alerta, que es justo lo que decide si el panel sirve.

## Cómo trabaja

Primero hace inventario y asigna a cada agente un nivel de riesgo: no merece la misma vigilancia un resumen interno que un agente que escribe a clientes o toca el CRM. El riesgo decide cuántas métricas y qué rapidez de alerta.

Después elige las métricas por capa, entre cuatro y siete por agente, y para cada una fija su fuente: si el dato ya existe en la herramienta, si hay que empezar a registrarlo con una fila por ejecución, o si pide que una persona lo apunte con valores cerrados. Este orden importa: decidir la métrica antes de saber si hay dato es la forma de acabar con un panel lleno de casillas vacías, y por eso cada métrica sale con su estado (disponible, hay que registrarla o pendiente de línea base).

Los umbrales van al final y salen de tus propios datos. Sin historial, la skill deja solo alertas absolutas y pone fecha para fijar el resto. Cada alerta lleva destinatario con nombre y primera acción. Si la métrica de negocio es ahorro, conviene tener claro antes [cómo medir si un agente de IA te ahorra dinero](/blog/medir-retorno-agente-de-ia).

## Un ejemplo

```text
Usa la skill de panel de métricas de agentes en marcha.

Tenemos tres agentes en n8n:
1. Cualifica los leads del formulario web y los mete en el CRM.
2. Resume las llamadas comerciales y crea tareas.
3. Prepara un borrador de respuesta a los correos de soporte,
   que revisa una persona antes de enviar.

De cada ejecución solo vemos el historial de n8n. No guardamos
nada en ninguna hoja. Unos 40 leads a la semana, 25 llamadas
y 150 correos. Queremos el panel en Looker Studio y tenemos
media hora a la semana para revisarlo.
```

La respuesta empieza con un veredicto: el primer agente es de riesgo alto porque escribe en el CRM sin revisión, y a ninguno de los tres se le mide la calidad. Sigue la tabla de métricas de cada agente con su fuente y su estado, el esquema de la hoja de registro que hay que añadir a los tres flujos, las alertas de las dos primeras semanas, las dos vistas del panel y una rutina recortada a treinta minutos, con lo que queda sin cubrir dicho claramente. Al final, la lista de lo que hay que comprobar en la propia instalación de n8n.

## Cuándo no usarla

No sirve para un agente que aún no existe. Si estás decidiendo qué hará y con qué límites, eso es diseño, y la medición llega después.

Tampoco evalúa si las respuestas son buenas. Te dice dónde apuntar las correcciones y con qué umbral actuar, pero puntuar respuestas con criterio pide casos de prueba, que es lo que monta el [banco de pruebas para respuestas de un agente](/skills/banco-de-pruebas-respuestas-agente).

Y no construye el panel en la herramienta ni toca tus flujos. Entrega el diseño para que lo monte quien tenga acceso. Si lo que te falta es quién responde del agente y qué hacer cuando falla, empieza por el manual operativo y vuelve aquí para la medición.
