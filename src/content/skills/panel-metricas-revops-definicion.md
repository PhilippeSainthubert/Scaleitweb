---
title: "Qué métricas de ventas puedes calcular con tu CRM: skill de RevOps"
description: "Skill que cruza las métricas de tu panel de RevOps con los campos del CRM y dice cuáles se pueden calcular, cuáles no y qué campo o regla falta."
nombre: "Viabilidad del panel de métricas de RevOps en el CRM"
tema: crm
pubDate: 2026-12-14
necesita:
  - "Lista de métricas que quieres en el panel"
  - "Listado de propiedades del CRM"
  - "Etapas del pipeline"
  - "Herramienta donde se montará"
  - "Export de oportunidades, si lo tienes"
entrega: "Métrica a métrica, los campos que usa, su relleno y su estado (calculable, con reservas o no calculable), más los cambios en el CRM ordenados por cuántas métricas desbloquean."
herramientas: ["Listado de propiedades del CRM", "HubSpot", "Looker Studio"]
preguntas:
  - p: "¿Cómo sé si mi CRM da para medir conversión entre etapas?"
    r: "Hace falta saber cuándo entró cada oportunidad en cada etapa, no solo en qué etapa está. La skill busca ese dato en tus propiedades y en el export y, si no aparece, te pide comprobar si tu CRM guarda el historial de etapas."
  - p: "¿Qué pasa si mi CRM no tiene los campos que hacen falta?"
    r: "La métrica queda marcada como no calculable, con el campo que habría que crear, su tipo y la regla para rellenarlo. También te avisa de que un campo nuevo no tiene histórico, así que la métrica tardará en ser útil."
  - p: "¿Me dice qué métricas debo poner en el panel?"
    r: "No. Parte de la lista que ya tienes y comprueba si cada métrica se puede calcular. Si todavía no sabes qué métricas quieres, decide eso antes."
---

Esta skill comprueba qué métricas de ventas puedes calcular de verdad con tu CRM: cruza la lista de métricas que quieres en el panel con el listado de propiedades y, si le das un export, con el relleno real de cada campo. Para cada métrica dice qué campos usa, si es calculable, calculable con reservas o no calculable, y qué campo o regla falta para poder medirla. Compensa justo antes de montar un panel nuevo, al cambiar de herramienta de informes o cuando un panel ya montado da cifras que nadie se cree.

## Para qué sirve

La mayoría de paneles comerciales se construyen sin comprobar si los datos existen. Alguien decide las métricas, las pinta en la herramienta y después descubre que la mitad no salen bien. La conversión entre etapas da cifras raras porque no hay forma de saber cuándo entró cada oportunidad en cada etapa. El ciclo de venta sale con días negativos porque la fecha de cierre se rellena a mano. La tasa de renovación no se puede sacar porque la fecha de renovación está en un campo de texto o en la herramienta de facturación.

Con un prompt suelto pasa algo parecido: el asistente da fórmulas de manual sin mirar si tu CRM tiene el campo, de qué tipo es ni si alguien lo rellena. El resultado parece completo y no se puede montar.

La skill hace ese cruce de forma sistemática. Lo que no se puede calcular no desaparece de la lista: queda marcado, con el cambio en el CRM que haría falta y una estimación de cuándo tendría datos útiles.

## Cómo trabaja

Primero descompone cada métrica en los datos atómicos que necesita: fechas, importes, etapa, pipeline, motivo de pérdida. Decide también qué fecha manda en cada una, porque cambia el campo que hay que buscar. Así "pipeline" o "ganado" dejan de parecer un campo y se ven como lo que son, filtros sobre varios.

Después busca cada dato en el listado de propiedades por nombre interno y revisa el tipo. Un importe en texto no se suma y un motivo de pérdida en texto libre no se agrupa. Si hay dos campos candidatos para el mismo dato, no elige: te pregunta.

Con el export mide el relleno sobre los registros que entran en cada métrica, no sobre toda la base, y busca incoherencias que rompen el cálculo: cierres anteriores a la creación, ganados sin importe, perdidos sin motivo. Luego revisa si la métrica necesita histórico y te pide comprobarlo en tu cuenta en lugar de suponerlo.

Ese orden importa: si se clasifica antes de mirar relleno e histórico, se marcan como calculables métricas que existen en el papel y mienten en el panel. Al final ordena los cambios en el CRM por cuántas métricas desbloquean y por esfuerzo, empezando por lo barato.

Si todavía no tienes claro qué métricas debe llevar el panel, la skill de [dashboard de una página para dirección](/skills/dashboard-direccion-una-pagina) resuelve esa decisión, y el [diccionario de métricas](/skills/diccionario-de-metricas) fija definición, fórmula y dueño de cada una. Esta skill viene después: comprueba que tu CRM las sostiene.

## Un ejemplo

```text
Usa la skill de viabilidad del panel de métricas de RevOps.

Métricas que queremos: ingresos cerrados, pipeline creado
en el mes, cobertura del objetivo, conversión entre etapas
por cohorte, ciclo de venta, ticket medio y tasa de renovación.

Adjunto el export de propiedades de negocios, empresas y contactos
de HubSpot, y un CSV con las oportunidades de los últimos 18 meses.

Pipeline: Descubrimiento, Demo, Propuesta, Negociación,
Ganado, Perdido. Las renovaciones van en otro pipeline.
Ciclo habitual de 3 a 5 meses. Lo montaremos en Looker Studio.
```

Los datos del mensaje son inventados para el ejemplo. Lo que devuelve es un resumen corto, el mapa de datos por métrica con el campo, el tipo y el relleno de cada uno, la viabilidad de cada métrica con su alternativa provisional si la hay, los cambios propuestos en el CRM en orden y las preguntas abiertas. En un caso así es probable que la tasa de renovación dependa de un campo de fecha de renovación que hay que comprobar si existe y se rellena, y que la conversión por cohorte quede pendiente de confirmar si el CRM guarda el historial de etapas.

## Cuándo no usarla

No sirve para decidir qué métricas poner en el panel: parte de una lista que ya tienes. Tampoco lee los números de un mes ni explica por qué ha caído una métrica.

Si tu CRM tiene problemas serios de datos (duplicados, etapas que nadie actualiza, campos que nadie entiende), el resultado saldrá lleno de métricas con reservas. En ese caso conviene limpiar antes, por ejemplo con una [auditoría de propiedades y campos obsoletos](/skills/auditoria-propiedades-crm), y comprobar la viabilidad después.

Y no sustituye a la persona que monta el panel en la herramienta: no da pasos de configuración, porque cambian entre versiones y planes.
