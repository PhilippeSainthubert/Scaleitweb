---
title: "Formulario multipaso o de una página: skill para decidir cuál"
description: "Skill que decide si tu formulario B2B debe ir en una página o en varios pasos con sus datos de abandono, y entrega pasos, orden y microcopy de progreso."
nombre: "Formulario multipaso frente a formulario único"
tema: cro
pubDate: 2026-12-14
necesita:
  - "El formulario actual: HTML, captura o lista de campos"
  - "Para qué existe y si a ventas le faltan o le sobran leads"
  - "Vistas y envíos al mes, y peso del móvil"
  - "Datos de abandono y errores por campo, si los tienes"
entrega: "La estructura recomendada con su motivo, el diseño paso a paso con el orden de preguntas, los textos de progreso y botones, los riesgos técnicos y el plan para comparar versiones por oportunidades."
herramientas: ["Formulario actual", "Datos de abandono por campo", "Analítica de eventos", "CRM"]
preguntas:
  - p: "¿Un formulario multipaso convierte más que uno de una sola página?"
    r: "Depende de dónde se pierde la gente. Ayuda cuando el formulario es largo y el abandono está repartido o cuando muchos ni lo empiezan; no ayuda si es corto o si el abandono se concentra en un campo concreto, que es lo que hay que arreglar."
  - p: "¿En qué paso pido el email?"
    r: "Como mucho en el segundo. Si va al final y la persona abandona antes, no queda ningún dato. Lo caro, como presupuesto o teléfono, va después del contacto."
  - p: "¿Puedo decidirlo sin datos de abandono por campo?"
    r: "Sí, pero la decisión queda marcada como hipótesis. La skill trabaja con el número de campos, su coste y el tráfico móvil, y añade los eventos que hay que medir para confirmarla."
---

Esta skill responde a una pregunta concreta: si tu formulario de captación convierte más en una sola página o partido en varios pasos. Lo decide con el formulario actual y sus datos de abandono, no con una regla general, y si la respuesta es multipaso entrega el diseño de cada paso, el orden de las preguntas y los textos de progreso y botones.

Compensa cuando tienes un formulario de demo o de presupuesto largo, el equipo duda entre partirlo o no, y nadie sabe si el problema es la longitud, un campo concreto o la oferta que hay encima.

## Para qué sirve

La discusión sobre multipaso suele resolverse por gusto o por un caso leído en algún sitio. El problema es que el multipaso arregla un tipo de abandono y empeora otros. Si la gente se va en el campo de presupuesto, partir el formulario solo mueve ese campo a otra pantalla. Si el formulario tiene tres campos, añadir pasos es añadir clics.

Hecho a mano, lo habitual es partir sin mirar dónde se cae la gente, dejar el email para el último paso y perder los datos de quien abandona a mitad, o poner una barra de progreso que no avisa de cuántos pasos faltan. Con un prompt suelto sale la respuesta de manual, "los formularios multipaso convierten mejor", sin diagnóstico y sin pensar en cómo se medirá luego.

Hay otro fallo silencioso: marcar como conversión el paso 1. El formulario parece mejorar y no entra ni un lead más. La skill lo señala, junto con los campos ocultos de origen que se pierden entre pasos y los eventos que no se registran si los pasos no cambian de URL.

## Cómo trabaja

Primero separa tres caídas: gente que ve el formulario y no lo empieza, gente que lo empieza y se va poco a poco, y gente que se va en un campo o en el envío. Cada una pide algo distinto, y por eso el diagnóstico va antes que el diseño.

Con eso elige entre mantener una página, reordenar la página, dos pasos o tres o más, con criterio escrito para cada salida. Si hay campos que sobran, avisa de que primero se recorta y después se reparte; para esa revisión campo a campo está la skill de [optimización de formulario de captación](/skills/optimizar-formulario-captacion).

Después ordena las preguntas: un primer paso fácil y relevante para quien rellena, el contacto pronto para no perderlo y lo caro al final. Si hay preguntas de cualificación, decide en qué paso van y en qué rama; si el debate es qué preguntas pedir, encaja mejor la skill de [preguntas de cualificación sin perder leads](/skills/cualificacion-lead-formulario).

Termina con el microcopy de progreso, los riesgos técnicos para quien lo implemente y el plan de medición, que compara por oportunidades y no solo por envíos.

## Un ejemplo

```text
Usa la skill de formulario multipaso frente a formulario único.

Nuestro formulario de "pedir presupuesto" tiene 9 campos en una
página: nombre, email, teléfono, empresa, cargo, número de
empleados, sector, presupuesto aproximado y descripción del
proyecto. Te pego el HTML.

Unas 1.200 vistas al mes, más de la mitad desde móvil. Tenemos
eventos de inicio y de último campo tocado: te pego el export.

A ventas le faltan leads. Llaman a todos en 24 horas. Los campos
ocultos de UTM tienen que llegar al CRM.
```

Devuelve el veredicto en cuatro líneas, la tabla de abandono por campo con su lectura, la estructura elegida y por qué, una tabla con cada paso, sus campos, su condición si hay ramas y el texto del botón, el microcopy completo (indicador, nombres de paso, aviso de último paso, líneas de tranquilidad y confirmación), los riesgos técnicos y el plan de medición. Si los datos apuntan a un solo campo, la recomendación puede ser no partir el formulario.

## Cuándo no usarla

No sirve si el problema es de tráfico o de oferta. Si la gente no empieza ni un formulario corto, el freno está en la página, no en la estructura.

Tampoco sustituye a medir. Sin datos de abandono la decisión es una hipótesis razonada, y con pocos envíos al mes no hay test A/B que concluya: para saber si tu volumen da para testear, usa el [dimensionado de tests con poco tráfico](/skills/tamano-muestra-y-potencia-test).

No aplica a formularios nativos de plataformas de anuncios, donde los pasos y los textos los marca la herramienta. Y no da porcentajes: dice qué fricción quita cada decisión, no cuánto subirá la conversión.
