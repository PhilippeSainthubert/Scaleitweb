---
title: "Cuánto cuesta el CPL en LinkedIn Ads: skill de benchmarks B2B"
description: "Skill que calcula rangos realistas de CPM, CTR, CPC y CPL por plataforma y fase para tu B2B y dice si tu cuenta está dentro o fuera de rango."
nombre: "Benchmarks y objetivos realistas de coste"
tema: paid-social
pubDate: 2026-12-11
necesita:
  - "Sector, cliente objetivo y país"
  - "Ticket medio y ciclo de venta"
  - "Oferta de cada campaña y tipo de formulario"
  - "Export de campañas de 3 a 6 meses"
  - "Tasas del CRM, si las tienes"
entrega: "Una tabla de rangos esperables de CPM, CTR, CPC y CPL por plataforma y fase, cada cifra con su fuente y su confianza, el veredicto de tu cuenta frente a esos rangos con el eslabón que falla, y un CPL objetivo por bloque limitado por lo que tu negocio puede pagar."
herramientas: ["Datos históricos de la cuenta", "Export de LinkedIn Ads y Meta Ads", "Datos del sector", "CRM"]
preguntas:
  - p: "¿Cuánto cuesta un lead en LinkedIn Ads en B2B?"
    r: "No hay una cifra que sirva para todos: el CPL cambia mucho con el país, el cargo al que te diriges, la oferta y si usas formulario nativo o landing. Desconfía de una media global. La skill construye tu rango con tu histórico y con fuentes fechadas de tu mercado."
  - p: "¿Por qué no me da directamente la media del sector?"
    r: "Porque las medias que circulan mezclan países, ofertas y definiciones de clic distintas, y muchas no dicen cómo se midieron. La skill solo usa una referencia externa si puede citar su fuente, fecha y país; si no la hay, la celda queda vacía."
  - p: "¿Un CPL por debajo del rango es buena señal?"
    r: "No necesariamente. Un CPL muy bajo con formulario nativo suele pedir revisar la calidad de esos leads en el CRM antes de celebrarlo. Por eso la skill trata el 'mejor que rango' como algo a comprobar, no como un éxito."
---

Esta skill te dice cuánto debería costarte un lead en LinkedIn Ads, Meta y el resto de tus plataformas de paid social, según tu sector, tu ticket, tu oferta y tu país, y si lo que pagas hoy está dentro, por debajo o por encima de ese rango. No hay un CPL universal en LinkedIn Ads: depende sobre todo de a quién te diriges, qué ofreces y cómo captas el lead, y la skill calcula el tuyo con tu histórico y con fuentes que puede citar.

Compensa cuando dirección pregunta si la cuenta está cara, cuando tienes que fijar un CPL objetivo para el trimestre, cuando heredas una cuenta y no sabes si sus números son normales, o cuando alguien te ha puesto un objetivo sacado de un informe de otro país.

## Para qué sirve

La pregunta "¿es normal este CPL?" se responde casi siempre mal. Se busca una media en internet, se compara con la cuenta y se saca una conclusión. El problema es que esa media suele ser global, mezcla todos los sectores, no dice qué clic cuenta ni qué es un lead, y a veces tiene años.

Hecho a mano o con un prompt suelto, falla por los mismos sitios. Se compara un CTR de todos los clics con una referencia de clics al enlace. Se mete en el mismo saco un lead de formulario nativo y uno de landing, o una descarga de ebook y una petición de demo. Se juzga el retargeting con la vara del público frío. Y el asistente, si no tiene datos, rellena con cifras de memoria que suenan razonables y no tienen fuente.

Lo que sale de ahí es un objetivo que o no se puede cumplir o no significa nada. La skill trabaja al revés: primero normaliza tus métricas, después construye la referencia con lo que se puede citar, y solo entonces compara.

## Cómo trabaja

Empieza recalculando CPM, CTR, CPC, CVR y CPL desde los datos brutos de tu export y aclarando las definiciones: qué clic, qué lead, qué periodo. Sin ese paso, cualquier comparación es ruido.

Luego monta la referencia con cuatro fuentes ordenadas por fiabilidad: tu propio histórico, los datos que tú aportes, informes públicos con fecha y metodología, y el techo económico, que es el CPL máximo que tu negocio puede pagar con tu ticket y tus tasas de conversión. Cada cifra va etiquetada con su origen, así sabes qué es dato y qué es supuesto.

Después ajusta la dirección de los rangos por lo que de verdad mueve el coste (audiencia estrecha, tipo de oferta, fase del embudo, frecuencia) y comprueba que encajan entre sí, porque CPM, CTR, CVR y CPL están encadenados. Si el CPL sale fuera, señala el primer eslabón roto para que sepas dónde mirar. Ese diagnóstico a fondo lo hace [el diagnóstico de campañas de LinkedIn Ads](/skills/diagnostico-campanas-linkedin-ads).

Al final fija un CPL objetivo por plataforma y fase, con el coste por oportunidad al lado si tienes datos del CRM. Con ciclos de venta largos el CPL solo no basta, como explica [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

## Un ejemplo

```text
Usa la skill de benchmarks y objetivos realistas de coste.

Vendemos un software de prevención de riesgos laborales a empresas
industriales de 100 a 1.000 empleados en España. Nos dirigimos a
responsables de PRL y directores de operaciones. Ticket medio de
12.000 euros al año, ciclo de venta de unos 4 meses.

Campañas: LinkedIn Ads en frío con guía descargable en formulario
nativo, LinkedIn retargeting con demo en landing, y Meta retargeting
con demo. Te pego el export de los últimos 6 meses por mes y campaña.
De cada 10 leads de demo sale 1 oportunidad; de la guía, casi ninguna.
Dirección nos pide bajar el CPL a la mitad.
```

Devuelve la tabla de rangos por plataforma, fase y oferta con la fuente y la confianza de cada cifra, el veredicto de cada campaña con el eslabón que falla, el cálculo del CPL máximo que soporta ese ticket y unos objetivos por bloque. En un caso así, lo previsible es que te diga si bajar el CPL a la mitad es realista o si solo se consigue a costa de traer leads que nunca llegan a oportunidad.

## Cuándo no usarla

Si no tienes ni un mes de datos propios ni acceso a fuentes de tu mercado, la skill te dará pocas cifras y muchas celdas vacías: es honesto, pero no te sirve para fijar un objetivo todavía. Si lo que necesitas es repartir el presupuesto entre redes, usa [el reparto de presupuesto en paid social B2B](/skills/plan-presupuesto-paid-social-b2b). Y si tu problema es que los leads no se convierten en ventas, el CPL no es la métrica que hay que mirar: empieza por la calidad de los leads en el CRM.
