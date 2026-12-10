---
title: "Diccionario de métricas: plantilla y skill para tu equipo"
description: "Skill que crea el diccionario de métricas de tu equipo con definición, fórmula, fuente de verdad y dueño de cada una, a partir de tus informes actuales."
nombre: "Diccionario de métricas y definiciones"
tema: analitica
pubDate: 2026-12-10
necesita:
  - "Los informes que usa hoy el equipo"
  - "Herramientas de donde salen los datos"
  - "Roles que producen o consumen las métricas"
  - "Definiciones existentes, si las hay"
  - "Nombres de campos y eventos, si los tienes"
entrega: "Un diccionario con definición, fórmula, fuente de verdad, dueño y estado de cada métrica en uso, más la lista de sinónimos, los conflictos con su recomendación y las preguntas pendientes."
herramientas: ["Informes existentes", "GA4", "CRM", "Plataformas de anuncios", "Excel o Google Sheets"]
preguntas:
  - p: "¿Qué columnas debe tener un diccionario de métricas?"
    r: "Como mínimo: definición de negocio, fórmula con numerador, denominador y filtros, fuente de verdad, dueño y dónde aparece. Añadir la fecha que manda y lo que se incluye y se excluye evita la mayoría de discusiones sobre cifras."
  - p: "¿Por qué GA4 y el CRM nunca dan el mismo número de leads?"
    r: "Porque miden cosas distintas: GA4 cuenta envíos de formulario en la web y el CRM cuenta registros, con duplicados fusionados y leads que llegan por otras vías. Lo sano es tratarlas como dos métricas con nombres distintos y documentar qué explica la diferencia."
  - p: "¿Quién debería ser el dueño de una métrica?"
    r: "Quien responde de que la definición se respete y de que el dato sea correcto, con acceso a la fuente de verdad. No tiene por qué ser quien más la consulta."
  - p: "¿La skill decide qué definición es la buena cuando hay conflicto?"
    r: "No. Da las opciones y una recomendación, pero cuando el conflicto afecta a objetivos o comisiones lo deja marcado para que decida quien corresponde."
---

Esta skill construye el diccionario de métricas de tu equipo: para cada término que aparece en vuestros informes fija la definición, la fórmula, la fuente de verdad y el dueño. Sirve como plantilla rellenada con tus datos reales, no como un glosario genérico de KPIs, y compensa cuando dos personas miran el mismo número y no se ponen de acuerdo en qué significa.

Suele hacer falta al preparar un comité, al entrar alguien nuevo en marketing o ventas, antes de fijar objetivos o comisiones, o cuando un informe nuevo da cifras que no cuadran con el de siempre.

## Para qué sirve

El problema rara vez es que falte una métrica. Es que la misma palabra significa cosas distintas según quién hace el informe. "Leads" son envíos de formulario para quien mira GA4 y contactos nuevos en el CRM para ventas. La "tasa de conversión" se calcula sobre los leads del mes en un informe y sobre la cohorte de leads en otro. El "pipeline" incluye la etapa de descubrimiento para unos y no para otros. Todo eso acaba sumado en el mismo documento de dirección.

Hecho a mano, el diccionario suele quedarse en una lista de nombres con una frase que repite la etiqueta. Faltan las partes que de verdad evitan discusiones: qué fecha manda, qué se excluye, qué herramienta gana cuando hay diferencia y quién responde del dato.

Con un prompt suelto ocurre lo contrario: el asistente rellena definiciones de manual que suenan bien y no describen cómo calcula tu equipo. El documento parece completo, pero nadie sabe qué parte es cierta.

## Cómo trabaja

Empieza por el inventario: recorre tus informes y apunta cada métrica con su nombre exacto, sin normalizar. Así salen los sinónimos (nombres distintos para lo mismo) y, sobre todo, los homónimos: el mismo nombre con valores distintos en el mismo periodo.

Después decide qué entra. Solo las métricas que se usan en un informe recurrente o en una decisión llevan ficha completa; el resto va a un anexo. Las clasifica por nivel: resultado, embudo y diagnóstico.

Con la lista cerrada escribe la definición de negocio, con lo que cuenta y lo que no, la unidad y la fecha que manda. Luego la fórmula, separando el cálculo por periodo del cálculo por cohorte, que es donde más fallan las tasas. Solo entonces asigna la fuente de verdad y el dueño: no se puede decidir qué herramienta gana sin saber antes qué se está midiendo.

Cierra con los conflictos, cada uno con sus opciones y quién debe decidir, y con las reglas para mantener el diccionario vivo. Todo lo que no sale de tus datos va marcado como supuesto o por confirmar.

Si además necesitas documentar los campos del CRM uno a uno, eso lo hace el [diccionario de datos y gobierno del CRM](/skills/diccionario-datos-crm); las dos piezas se complementan.

## Un ejemplo

```text
Usa la skill de diccionario de métricas.

Adjunto tres informes: el mensual de marketing (PDF), el dashboard
de ventas (captura) y la presentación del último comité.

Los datos salen de GA4, del CRM, de LinkedIn Ads y de Google Ads.
La facturación está en el programa de contabilidad.

Roles: responsable de marketing, una persona de paid, dos SDR,
tres comerciales, dirección comercial y finanzas.

Sabemos que marketing reporta más leads que ventas cada mes y
nadie sabe explicar por qué. Pego abajo las definiciones que
escribimos hace un año.
```

Lo que devuelve es un resumen con los conflictos que más afectan a decisiones, la tabla del diccionario con el estado de cada fila, la lista de sinónimos con el nombre que se queda, la tabla de conflictos con su recomendación, un anexo con las métricas secundarias, las reglas de mantenimiento y las preguntas que tienes que responder para cerrarlo. En un caso como el del ejemplo, lo esperable es que "Leads" acabe partido en dos métricas con nombres distintos y una explicación de la diferencia, en vez de una cifra forzada a cuadrar.

## Cuándo no usarla

Si todavía no tienes claro qué métricas debería seguir el negocio, el diccionario solo ordenará las que ya usáis. Para elegir qué poner delante de dirección encaja mejor el [dashboard de una página para dirección](/skills/dashboard-direccion-una-pagina). Si el conflicto de fondo es dónde termina un lead de marketing y empieza uno de ventas, antes conviene [definir MQL, SAL y SQL con criterios medibles](/skills/definicion-mql-sql-sal), porque esas definiciones alimentan medio diccionario.

La skill tampoco calcula las métricas ni comprueba que tus herramientas estén bien configuradas. Si sospechas que el problema está en la medición, por ejemplo eventos duplicados en GA4, resuélvelo primero: documentar una métrica mal medida solo le da apariencia de fiable.
