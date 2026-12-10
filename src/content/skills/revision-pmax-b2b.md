---
title: "Performance Max para B2B: skill para revisar si funciona"
description: "Skill que revisa una campaña Performance Max B2B con sus grupos de activos y términos de búsqueda y propone señales, exclusiones y límites."
nombre: "Revisión de Performance Max en B2B"
tema: google-ads
pubDate: 2026-12-10
necesita:
  - "Informe de grupos de activos del periodo"
  - "Informe de términos de búsqueda de la campaña"
  - "Qué acción de conversión usa la campaña y qué mide"
  - "Qué vende la empresa, a quién y qué no vende"
  - "Opcional: leads del CRM con su campaña de origen y estado"
entrega: "Un veredicto de seguir, acotar o parar, el reparto del gasto entre marca, comercial e irrelevante, y las señales de audiencia, exclusiones y límites de la campaña, cada exclusión con su prueba en los datos."
herramientas: ["Informe de grupos de activos", "Informe de términos de búsqueda de PMax", "Export del CRM"]
preguntas:
  - p: "¿Performance Max funciona para B2B?"
    r: "Puede funcionar, pero depende sobre todo de con qué conversión optimiza. Si cuenta igual cualquier formulario, tiende a traer leads baratos que no cualifican; si recibe leads cualificados desde el CRM, tiene una señal de negocio con la que trabajar."
  - p: "¿Las señales de audiencia limitan a quién se muestran los anuncios?"
    r: "No. Orientan a la campaña, pero no la restringen. Por eso la skill prioriza señales que describen a compradores reales, como tus listas de clientes y oportunidades, en vez de intentar acotar con ellas."
  - p: "¿Por qué Performance Max saca tan buen CPA y luego ventas no ve nada?"
    r: "Es habitual cuando una parte importante de las conversiones viene de búsquedas de tu propia marca o cuando la conversión es un formulario sin filtro. La skill separa ese gasto y, si hay CRM, compara el coste por lead cualificado con tus campañas de búsqueda."
---

Esta skill revisa una campaña Performance Max de una empresa B2B y te dice si funciona de verdad o solo lo parece: lee el informe de grupos de activos y el de términos de búsqueda, comprueba con qué conversión está optimizando y propone señales de audiencia, exclusiones y límites. Performance Max puede servir en B2B, pero solo cuando optimiza hacia algo que se parece a una venta y cuando no se queda con el tráfico de marca que ya ibas a tener.

Compensa cuando la campaña lleva semanas o meses activa, el CPA en la plataforma se ve bien y nadie en ventas reconoce esos leads, o cuando la heredas y no sabes qué está haciendo con el presupuesto.

## Para qué sirve

Performance Max reparte el presupuesto entre varios canales a la vez y decide sola dónde mostrar los anuncios. Eso es cómodo en ecommerce, donde la conversión es una compra. En B2B la conversión suele ser un formulario, y un formulario no es un cliente: si la campaña aprende a conseguir formularios baratos, los consigue, aunque sean de estudiantes, particulares o proveedores que quieren venderte algo.

Hecho a mano, la revisión suele fallar en tres sitios. Se juzga la campaña por el CPA que enseña la plataforma, sin cruzarlo con el CRM. No se mira cuánto de lo que convierte viene de gente que ya buscaba tu marca, así que PMax se apunta clientes que habrían llegado igual. Y se añaden grupos de activos y señales sin criterio, como si las señales fueran una segmentación que cierra el paso a quien no encaja, cuando no lo son.

Con un prompt suelto el resultado suele ser una lista genérica de buenas prácticas, sin mirar tus términos ni tus grupos, y con exclusiones que nadie ha probado contra los datos.

## Cómo trabaja

El orden importa porque cada paso decide si merece la pena hacer el siguiente.

Empieza por la conversión. Si la campaña optimiza hacia cualquier formulario y no hay datos de calidad, ajustar señales o exclusiones es ordenar la casa con el tejado roto. Ahí el primer cambio es la conversión, y la skill lo dice arriba del todo. Si necesitas definir qué etapas del CRM subir como conversión, eso lo trabaja la [skill de mapa de conversiones offline](/skills/mapa-conversiones-offline).

Después mira el volumen del periodo y si hubo cambios grandes por medio, para no sacar conclusiones de datos mezclados. Luego clasifica el gasto en búsqueda: marca propia, competencia, comercial, informacional, irrelevante y ambiguo, y calcula cuánto coste y cuántas conversiones se lleva cada bloque. Con eso detecta la marca inflada, el solape con tus campañas de búsqueda y el gasto que sobra.

Solo entonces baja a cada grupo de activos (a quién habla, a qué URL manda, cuánto se lleva y con qué calidad) y propone las señales de audiencia de cada uno, empezando por tus listas propias. Las exclusiones van al final, cada una con lo que elimina del periodo en coste y conversiones, y nada que se lleve conversiones buenas entra en la lista. Como las opciones de exclusión de Performance Max cambian, la skill describe qué hay que conseguir y te pide comprobar en la documentación oficial cómo aplicarlo hoy.

Si quieres el contexto completo de por qué este orden, lo tienes en [cómo optimizar Performance Max en B2B sin perder el control](/blog/optimizar-performance-max).

## Un ejemplo

```text
Usa la skill de revisión de Performance Max en B2B.

Adjunto el informe de grupos de activos y el de términos de
búsqueda de la campaña PMax de los últimos 60 días. Optimiza
con "formulario de contacto enviado". Vendemos software de
gestión de flotas a empresas de transporte con más de 20
vehículos; no vendemos a particulares ni hacemos formación.
También va el export del CRM con origen y estado de cada lead.
Cambiamos el presupuesto hace tres semanas.
```

Lo que devuelve es un veredicto corto (seguir, acotar o parar) con el problema principal y el primer cambio, una tabla con el reparto del gasto en búsqueda por categoría, otra con cada grupo de activos y su decisión, las señales propuestas por grupo indicando de dónde sale cada una, las exclusiones con lo que eliminarían del periodo, los límites de la campaña con su fecha de revisión y una lista de lo que queda pendiente de verificar. En un caso como el del ejemplo, la skill separaría los datos de antes y después del cambio de presupuesto y avisaría de que la conversión es de las que cuentan cualquier formulario.

## Cuándo no usarla

Si la campaña lleva pocos días o apenas tiene conversiones, no hay base para un diagnóstico: la skill lo dirá y se quedará en revisar la configuración. Si lo que quieres es limpiar las consultas de tus campañas de búsqueda, eso lo hace mejor la [skill de limpieza de términos de búsqueda B2B](/skills/limpieza-terminos-busqueda-b2b). Y si el problema es que la oferta no interesa o la landing no convierte, ninguna exclusión lo va a arreglar: la skill lo señalará, pero no es una auditoría de landing ni de mensaje.
