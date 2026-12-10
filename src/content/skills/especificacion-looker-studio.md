---
title: "Cómo hacer un dashboard en Looker Studio: skill de especificación"
description: "Skill que convierte lo que pide tu equipo en la especificación de un informe de Looker Studio: páginas, fuentes, campos calculados, filtros y controles."
nombre: "Especificación de informe en Looker Studio"
tema: analitica
pubDate: 2026-12-10
necesita:
  - "Para quién es el informe y qué decide con él"
  - "Las peticiones del equipo, tal como las dicen"
  - "Fuentes disponibles: GA4, hojas, CRM, anuncios"
  - "Frecuencia de lectura y comparativa habitual"
  - "Opcional: cabeceras de las hojas y eventos clave de GA4"
entrega: "Un documento de especificación con preguntas, fuentes, campos calculados con fórmula, combinaciones, maqueta y componentes de cada página, filtros, controles, permisos y lista de pendientes."
herramientas: ["Looker Studio", "GA4", "Hojas de cálculo", "CRM", "Plataformas de anuncios"]
preguntas:
  - p: "¿La skill construye el informe dentro de Looker Studio?"
    r: "No. Entrega la especificación completa para que quien lo monte no tenga decisiones abiertas. Construirlo pasa a ser trabajo de ejecución."
  - p: "¿Por qué no cuadran los leads de GA4 con los del CRM en el informe?"
    r: "Porque miden cosas distintas: GA4 cuenta eventos en la web y el CRM guarda registros, con sus duplicados, bajas y altas manuales. La skill elige qué fuente manda en cada métrica y lo deja escrito para que la reunión no se vaya en esa discusión."
  - p: "¿Las fórmulas de los campos calculados se pueden pegar tal cual?"
    r: "Están escritas con funciones habituales de Looker Studio, pero la skill pide comprobar la sintaxis antes de pegarlas y marca como provisional todo nombre de campo que no haya visto en tus datos."
  - p: "¿Sirve para un informe que ya existe y nadie entiende?"
    r: "Sí. Le pasas capturas o la lista de páginas actual y las peticiones del equipo, y devuelve la especificación reordenada por preguntas, con lo que sobra marcado para quitar."
---

Esta skill responde a cómo hacer un dashboard en Looker Studio empezando por donde casi nadie empieza: por escribir qué tiene que responder antes de arrastrar un solo gráfico. Convierte las peticiones vagas del equipo en una especificación lista para construir, con páginas, fuentes, campos calculados, combinaciones, filtros y controles. Compensa cuando vas a montar un informe nuevo, cuando se lo vas a encargar a otra persona o cuando el que tienes ha crecido a base de pestañas y ya nadie se fía de sus números.

## Para qué sirve

Looker Studio permite montar un informe en una tarde, y ese es justo el problema: se construye sobre la marcha, desde lo que ofrece el conector y no desde lo que el equipo necesita decidir. El resultado suele ser una página por fuente, con métricas que nadie pidió y sin las que importan.

A mano, los fallos se repiten. Se calculan tasas de conversión como media de las tasas de cada campaña, y el número sale falso en cuanto los volúmenes son distintos. Se combinan gasto y oportunidades con una clave que no coincide en mayúsculas, y la mitad de las filas desaparece sin aviso. Un control de canal filtra la tabla pero no los cuadros de arriba. Y los leads de GA4 se enseñan al lado de los del CRM sin decir cuál manda.

Con un prompt suelto sale una lista genérica de "qué poner en tu dashboard" que no sabe qué columnas tienen tus hojas ni qué eventos mide tu GA4, así que no se puede construir.

## Cómo trabaja

El método va en siete pasos y cada uno filtra el siguiente:

1. Reescribe cada petición como una pregunta con la decisión que cambia. Lo que no cambia ninguna decisión se aparca por escrito.
2. Hace inventario de fuentes: qué es una fila en cada una, qué fecha usa, con qué clave se une y cuál manda en cada métrica.
3. Define solo los campos calculados necesarios, con los ratios bien agregados, divisiones protegidas y agrupaciones con rama de "Otros".
4. Decide las combinaciones de datos que de verdad hacen falta, con su clave, su granularidad y lo que se pierde.
5. Diseña las páginas por grupo de preguntas, con el orden de lectura y el gráfico que responde a cada una.
6. Separa filtros fijos, controles del lector y su ámbito.
7. Deja escrito quién es propietario de qué y un número de cordura por página para saber si el informe sigue bien.

El orden importa porque las preguntas deciden las fuentes, y las fuentes deciden qué campos y combinaciones son posibles. Si diseñas páginas antes de saber qué es una fila en cada fuente, acabas con gráficos que no se pueden alimentar. Si los datos de origen están mal etiquetados, conviene pasar antes por la [limpieza de UTMs mal etiquetadas](/skills/limpieza-utms-sucias).

## Un ejemplo

```text
Usa la skill de especificación de informe en Looker Studio.

El informe es para el equipo de marketing (4 personas) y
lo revisamos cada lunes. Lo que piden:
- "ver los leads por canal y cuánto nos cuestan"
- "saber qué campañas de LinkedIn traen oportunidades"
- "el tráfico del blog"

Fuentes: GA4 con el evento generate_lead como evento clave,
una hoja de Google con el gasto semanal por campaña que
rellenamos a mano y un export semanal de oportunidades de
HubSpot con la columna utm_campaign.

Te pego las cabeceras de la hoja y del export abajo.
```

Lo que devuelve es el documento completo, de la tabla de preguntas a la lista de pendientes, con la combinación de gasto y oportunidades por campaña y su clave normalizada. En un caso así, lo esperable es que "el tráfico del blog" acabe aparcado si nadie sabe qué decisión cambia, y que la combinación por campaña quede condicionada a que los nombres de campaña coincidan en la hoja y en el CRM. Si lo que necesitas es decidir qué métricas ve dirección en una página, el [dashboard de una página para dirección](/skills/dashboard-direccion-una-pagina) va antes y esta skill lo convierte en algo construible.

## Cuándo no usarla

No sirve si todavía no sabes qué medir. Si GA4 no registra los eventos que importan o el origen del lead se pierde antes de llegar al CRM, la especificación saldrá llena de pendientes; lo útil es empezar por el [plan de medición GA4 para B2B](/skills/plan-medicion-ga4-b2b).

Tampoco interpreta datos. No te dirá por qué bajaron los leads en noviembre: diseña el informe una vez, no lo lee cada mes.

Y no sustituye a quien construye. No describe menús ni botones, porque cambian; describe qué hay que configurar. Si nadie en el equipo ha abierto nunca Looker Studio, harán falta unas horas de aprendizaje además de la especificación.
