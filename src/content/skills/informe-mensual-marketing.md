---
title: "Plantilla de informe mensual de marketing B2B: skill para IA"
description: "Cómo hacer el informe mensual de marketing B2B: una skill que convierte los exports de GA4, CRM y anuncios en variaciones, causas probables y acciones."
nombre: "Informe mensual de marketing B2B"
tema: analitica
pubDate: 2026-12-02
necesita:
  - "Mes a informar y contra qué se compara"
  - "Export de sesiones y conversiones por canal"
  - "Export del CRM con leads, oportunidades y cierres"
  - "Export de gasto por plataforma y campaña"
  - "Objetivos del periodo, si existen"
  - "Qué pasó ese mes: cambios, lanzamientos, vacaciones"
entrega: "Un informe mensual con resumen ejecutivo de seis líneas, tabla de embudo con variaciones contra mes anterior, año anterior y objetivo, rendimiento por canal, hallazgos ordenados por dinero afectado con su causa etiquetada y entre tres y cinco acciones con responsable y fecha. Incluye una sección de calidad de los datos con lo que no cuadró."
herramientas: ["GA4", "HubSpot", "Salesforce", "Pipedrive", "Google Ads", "LinkedIn Campaign Manager", "Meta Ads", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué tiene que llevar un informe mensual de marketing?"
    r: "Un resumen ejecutivo que se lea en un minuto, la tabla del embudo comparada contra el mes anterior, el mismo mes del año pasado y el objetivo, los dos o tres hallazgos que mueven dinero con su causa probable, y las acciones del mes siguiente con responsable y fecha. Todo lo demás es relleno."
  - p: "¿Por qué los leads del CRM no coinciden con las conversiones de las plataformas?"
    r: "Porque cada plataforma se atribuye las mismas personas y las cuenta como suyas, así que la suma siempre sale por encima. La skill reporta el CRM como dato oficial de leads y usa las conversiones de plataforma solo para optimizar campañas."
  - p: "¿Puedo medir el retorno de la inversión mes a mes en B2B?"
    r: "Si el ciclo de venta dura más que un mes, no de forma directa: los ingresos del mes vienen de leads de meses anteriores. La skill reporta pipeline creado en el mes y, por separado, lo cerrado con su mes de origen."
  - p: "¿La skill se conecta a mis cuentas?"
    r: "No. Trabaja con los exports o las tablas que le pegues. Eso la hace usable con cualquier asistente, y obliga a que cada cifra del informe venga de un fichero que puedes volver a abrir."
---

Esta skill convierte los exports de un mes cerrado en el informe mensual de marketing: sesiones, leads, pipeline y gasto entran como tablas y sale un documento con resumen ejecutivo, variaciones, causas probables y acciones. La diferencia con una plantilla de informe mensual de marketing vacía es que aquí el método viene dentro: qué comparar, qué variaciones son ruido y en qué orden buscar la causa.

Compensa cuando el informe del mes se hace a mano cada vez, tarda un día entero y acaba siendo una captura de pantalla de un panel con un párrafo encima que nadie lee hasta la reunión.

## Para qué sirve

El problema del informe mensual rara vez es la falta de datos. Es que el documento no decide nada. Se reportan sesiones y leads, se pone una flecha verde o roja, y la conversación de la reunión empieza desde cero porque nadie sabe si ese menos veinte por ciento es grave o es lo que pasa todos los años en agosto.

Hecho a mano hay tres fallos que se repiten. El primero: comparar contra una sola referencia, casi siempre el mes anterior, que es la peor de todas porque mezcla ruido, festivos y días laborables distintos. El segundo: reportar porcentajes sobre bases diminutas, de cinco oportunidades a tres, y abrir una investigación por una variación que no significa nada. El tercero: sumar las conversiones que declara cada plataforma de anuncios como si fueran leads diferentes, cuando todas se están atribuyendo a las mismas personas. Es la misma trampa que hace que [el último clic te mienta](/blog/atribucion-ultimo-clic-miente) cuando repartes el mérito entre canales.

Con un prompt suelto sale algo peor: un texto que describe la tabla en prosa, inventa la causa que suena bien y cierra con recomendaciones genéricas del tipo "optimizar las campañas de bajo rendimiento".

## Cómo trabaja

El orden importa, y va de lo que puede invalidar todo lo demás hacia lo que decide.

Primero cuadra las fuentes: gasto contra lo facturado, clics contra sesiones, leads del CRM contra conversiones. Si ahí hay un desvío raro, el informe arranca con esa nota en vez de con una conclusión, porque un número que no cuadra contamina todo lo que va debajo. De ahí sale también la regla de prioridad: el CRM manda en leads y pipeline, la analítica en tráfico y canales, la plataforma en gasto.

Después monta la tabla del embudo contra tres referencias a la vez (mes anterior, mismo mes del año pasado y objetivo) y normaliza por días laborables cuando hay puentes de por medio. Solo entonces filtra el ruido: una variación se compara con cuánto ha oscilado esa métrica en los últimos seis a doce meses, y si cabe dentro de ese vaivén no abre hallazgo.

Las causas se recorren en orden fijo, de lo más barato a lo más caro de comprobar: medición, mezcla de canales y presupuesto, calendario y mercado, y por último rendimiento real. Cada una se entrega etiquetada como confirmada, probable, descartada o no comprobable. Y separa lo creado en el mes de lo cerrado en el mes, porque en B2B los ingresos de noviembre vienen de leads de hace meses y mezclarlos con el gasto de noviembre da un [coste por lead engañoso](/blog/cpl-enganoso-ciclos-largos).

El resumen ejecutivo se escribe el último, cuando ya se sabe qué pasó.

## Un ejemplo

```text
Usa la skill de informe mensual de marketing.

Mes: noviembre. Compara contra octubre, contra noviembre del
año pasado y contra el objetivo (60 leads y 150.000 euros de
pipeline creado).

Adjunto tres exports: sesiones y conversiones por fuente/medio
de los últimos 13 meses, leads y oportunidades del CRM con
fecha, fuente, importe y estado, y el gasto por campaña de
Google Ads y LinkedIn.

Contexto del mes: subimos el presupuesto de LinkedIn un 30% a
mitad de mes, cambiamos el formulario de la home el día 12 y
tuvimos puente los días 6 y 7. Lo lee el comité de dirección.
```

Lo que devuelve es el resumen ejecutivo, el semáforo contra objetivo, la tabla del embudo con sus tasas de paso, el detalle por canal, los hallazgos ordenados por dinero afectado con su causa etiquetada (el cambio de formulario del día 12 sería lo primero que comprueba), las dos vistas de cohorte, la tabla de acciones con responsable y fecha, y la sección de qué datos no cuadraron.

## Cuándo no usarla

Si solo tienes un mes de datos, no hay con qué contextualizar nada: el informe saldrá, pero toda variación quedará marcada como no interpretable. Si no tienes CRM conectado al origen del lead, el informe llega hasta leads y no puede decir nada sobre calidad ni pipeline, y conviene arreglar antes el etiquetado, por ejemplo con la [limpieza de UTMs mal etiquetadas](/skills/limpieza-utms-sucias).

Tampoco es una auditoría. Si lo que quieres es revisar campaña por campaña, palabra por palabra, eso es otro trabajo y otro nivel de detalle. Y si la pregunta es puntual, del tipo por qué cayó el orgánico la semana pasada, un diagnóstico específico llega antes que un informe mensual completo.
