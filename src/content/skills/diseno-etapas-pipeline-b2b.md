---
title: "Skill para definir las etapas del pipeline de ventas B2B"
description: "Cómo definir las etapas del pipeline de ventas en B2B: una skill que propone etapas con criterio de salida verificable, probabilidad y campos obligatorios."
nombre: "Rediseño de etapas del pipeline B2B"
tema: crm
pubDate: 2026-12-02
necesita:
  - "Descripción de cómo vendéis hoy, de oportunidad a firma"
  - "Las etapas actuales con su nombre literal en el CRM"
  - "Export de oportunidades de los últimos 12 a 24 meses"
  - "Histórico de cambios de etapa, si lo tienes"
  - "Qué vendéis, a quién y con qué ticket medio"
entrega: "El pipeline nuevo etapa a etapa, con definición de entrada, criterio de salida verificable, campos obligatorios, dueño, duración esperada y probabilidad calculada con tu histórico. Incluye las salidas, las reglas de higiene y el mapa de migración desde las etapas actuales."
herramientas: ["Export de oportunidades", "HubSpot", "Salesforce", "Pipedrive", "Excel o Google Sheets"]
preguntas:
  - p: "¿Cuántas etapas debería tener un pipeline B2B?"
    r: "Entre cinco y siete etapas abiertas, más las salidas, suele ser suficiente. Con menos de cuatro no se ve dónde se rompe la venta; con más de siete el equipo deja de mantenerlas y acaban solapándose. Lo que decide si algo merece etapa propia no es el número, es si al cruzarla cambia la probabilidad de cerrar."
  - p: "¿Qué es un criterio de salida verificable?"
    r: "Un hecho que se puede responder con sí o no mirando el CRM, sin interpretar. 'El cliente está interesado' no lo es. 'Hay fecha y hora de la reunión técnica con asistentes confirmados' sí. Es lo que hace que dos comerciales clasifiquen igual la misma oportunidad."
  - p: "¿De dónde salen las probabilidades de cada etapa?"
    r: "De tu histórico: el porcentaje de oportunidades que pasaron por esa etapa y acabaron ganadas, contando solo las ya resueltas. Si no hay muestra suficiente, la skill marca el número como orientativo en vez de dártelo como un dato."
  - p: "¿La skill cambia las etapas en mi CRM?"
    r: "No. Entrega el diseño y el mapa de migración, incluido qué hacer con las oportunidades abiertas y qué informes y automatizaciones hay que revisar. La configuración la hace una persona."
---

Esta skill rediseña las etapas de tu pipeline de ventas B2B y te las devuelve con definición de entrada, criterio de salida verificable, campos obligatorios y probabilidad. Para definir las etapas del pipeline, parte de dos cosas: cómo vendéis de verdad y qué dice el export de oportunidades, no de una plantilla genérica de embudo.

Compensa cuando el forecast no se parece a lo que acaba cerrando, cuando cada comercial mueve las oportunidades con un criterio distinto o cuando hay una etapa donde se acumula medio pipeline y nadie sabe qué hay vivo ahí dentro.

## Para qué sirve

El problema casi nunca es que falten etapas. Es que las que hay describen lo que hace el vendedor y no lo que hace el comprador. "Propuesta enviada" significa que mandaste un PDF, no que el cliente esté más cerca de firmar. Con etapas así, el pipeline avanza aunque al otro lado no se haya movido nadie, y el 60% de probabilidad que marca el CRM es un número heredado que nunca se ha comprobado contra el histórico.

De ahí salen los tres síntomas de siempre: oportunidades que llevan meses en la misma etapa sin que nadie las entierre, dos comerciales que colocan el mismo caso en fases distintas y un forecast que se corrige a mano cada mes. Es uno de los [síntomas de que el CRM está frenando las ventas](/blog/senales-crm-frena-ventas), y también la razón por la que muchos [KPIs de ventas B2B](/blog/kpis-ventas-b2b) no se pueden calcular: si la etapa no significa lo mismo para todos, la tasa de conversión no mide nada.

Hecho a mano, el rediseño se queda en renombrar fases en una reunión. Con un prompt suelto sale un embudo de manual, con nombres bonitos y probabilidades redondas inventadas, que nadie puede aplicar porque no dice cómo se comprueba que una oportunidad ha cruzado de una etapa a otra.

## Cómo trabaja

El orden va de los hechos a las definiciones, y de las definiciones a los números.

Primero reconstruye el ciclo real buscando los puntos donde el comprador cambia de estado, no donde el comercial hace una tarea. Después diagnostica las etapas actuales con el export: cuáles las cruza casi todo el mundo, cuáles no usa nadie, dónde se acumulan las abiertas y qué dos etapas son en realidad la misma.

Solo entonces escribe las etapas nuevas, y la parte que hace el trabajo es el criterio de salida: cada uno tiene que poder responderse con un sí o un no mirando el CRM, y se prueba con tres oportunidades reales antes de darlo por bueno. Los campos obligatorios vienen detrás, y cada uno tiene que justificar qué decisión o informe se rompe si está vacío.

Las probabilidades se calculan al final, sobre oportunidades ya cerradas, y con una comprobación que casi nadie hace: si la probabilidad de una etapa no sube respecto a la anterior, el orden está mal. Cierra con las salidas (perdida con motivo de lista cerrada, sin decisión, descalificada), las reglas de higiene y el mapa para mover lo que hoy está abierto.

## Un ejemplo

```text
Usa la skill de rediseño de etapas del pipeline B2B.

Vendemos software de gestión a constructoras de 50 a 300
empleados, ticket medio de unos 18.000 euros al año. El ciclo
empieza con una demo, luego hay una prueba con dos obras y al
final pasa por compras.

Nuestras etapas de ahora son: Nuevo, Contactado, Demo,
Propuesta enviada, Negociación, Ganado, Perdido.

Adjunto el export de oportunidades de los últimos 18 meses
(etapa, fechas, importe, estado y motivo de pérdida) y el
histórico de cambios de etapa. Tenemos un solo pipeline.
```

Lo que devuelve es el diagnóstico de las etapas actuales con sus cifras, la tabla del pipeline nuevo con entrada, salida verificable, evidencia, dueño y probabilidad por etapa, los campos obligatorios de cada paso, las salidas con su lista de motivos, las reglas de higiene y el mapa de migración con lo que hay que revisar antes de tocar nada.

## Cuándo no usarla

Si no tienes export de oportunidades, la skill puede diseñar las etapas y los criterios de salida, pero las probabilidades saldrán marcadas como provisionales: no hay forma honesta de calcularlas sin histórico. Si el problema no es cómo están definidas las etapas sino que el CRM está lleno de campos que nadie usa, el trabajo previo es otro y se hace con la [skill de auditoría de propiedades y campos obsoletos](/skills/auditoria-propiedades-crm). Y si lo que falla es antes del pipeline, en qué entra como oportunidad, el rediseño de etapas no lo arregla: ahí el problema está en la calificación.
