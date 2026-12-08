---
title: "Cómo calcular la conversión por etapa del embudo: skill de CRM"
description: "Skill que calcula la conversión entre etapas, el tiempo en cada una y dónde se cae el embudo por segmento y origen, con las dos fugas prioritarias."
nombre: "Análisis de conversión y fugas por etapa"
tema: crm
pubDate: 2026-12-08
necesita:
  - "Export de oportunidades con histórico de cambios de etapa"
  - "Lista ordenada de las etapas y cuáles son ganada y perdida"
  - "Fecha de corte del export"
  - "Opcional: origen del lead, segmento e importe"
  - "Opcional: motivo de pérdida y comercial propietario"
entrega: "La conversión de cada tramo del embudo con su denominador correcto, la mediana y el p75 de días en cada etapa, y los cortes por segmento y origen. Cierra con las dos fugas que más valor cuestan, cada una con su hipótesis y la comprobación que la confirma."
herramientas: ["Export de oportunidades con histórico de etapas", "HubSpot", "Salesforce", "Pipedrive", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué export necesito exactamente?"
    r: "Uno que incluya el histórico de cambios de etapa: o una fila por cambio con su fecha, o una fila por oportunidad con la fecha de entrada en cada etapa. Con solo la etapa actual no se puede calcular la conversión por tramo."
  - p: "¿Por qué no basta con dividir ganadas entre leads?"
    r: "Porque esa cifra no dice dónde se pierde el embudo. La conversión de cada tramo se calcula sobre las oportunidades que llegaron a esa etapa, no sobre el total, y las que siguen abiertas se cuentan aparte."
  - p: "¿Cuántas oportunidades hacen falta?"
    r: "La skill solo da un porcentaje si llegan al menos 30 oportunidades a la etapa analizada. Por debajo devuelve números absolutos y avisa de que la muestra no permite leer una tasa."
  - p: "¿La skill dice por qué se pierden las oportunidades?"
    r: "No lo afirma. El export dice dónde se cae el embudo; el porqué se entrega como hipótesis con la comprobación concreta que la confirma o la descarta."
---

Para calcular la conversión por etapa del embudo de ventas necesitas dos cosas que casi nunca se usan juntas: el histórico de cambios de etapa de cada oportunidad y el denominador correcto en cada tramo, que son las oportunidades que llegaron a esa etapa, no el total de leads. Esta skill hace ese cálculo con tu export y devuelve la conversión de cada tramo, los días que se pasan en cada etapa y las dos fugas que más valor cuestan.

Funciona con lo que exportas de HubSpot, Salesforce, Pipedrive o cualquier CRM que deje sacar el histórico de etapas, en una fila por cambio o en una columna de fecha por etapa. No toca nada en la herramienta: lee los datos, monta las cohortes y marca lo que no se puede concluir con la muestra que hay.

## Para qué sirve

El dato que todo el mundo tiene es el malo: ganadas dividido entre leads. Sirve para saber que algo va regular y no sirve para nada más, porque no dice en qué tramo se rompe ni con qué tipo de cuenta. Y cuando alguien intenta bajar al detalle en una hoja de cálculo, aparecen los tres errores de siempre.

El primero es el denominador: calcular cada etapa sobre el total del embudo, lo que hace que las etapas finales parezcan catastróficas sin serlo. El segundo es la madurez: meter en el mismo cálculo oportunidades creadas hace dos años y otras creadas el mes pasado, que todavía no han tenido tiempo de cerrarse y hunden artificialmente la conversión. El tercero es tratar las oportunidades abiertas como perdidas, o ignorarlas, cuando lo correcto es contarlas en su propia columna.

Con un prompt suelto pasa algo peor: el modelo devuelve tasas de conversión "de referencia del sector" que no ha sacado de ningún sitio, y tú acabas comparando tus datos reales con una cifra inventada. Es un caso concreto del problema que describimos en [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas): hay histórico de sobra, pero nadie lo convierte en una decisión.

## Cómo trabaja

Primero reconstruye el recorrido de cada oportunidad: qué etapas tocó, cuándo entró en cada una y cuándo salió. Ahí salen los saltos de etapa y las marchas atrás, que hay que resolver antes de contar nada. Si el 20% de las oportunidades se salta siempre la misma etapa, esa etapa no mide nada y su conversión del 100% es un espejismo.

Después monta cohortes por mes de creación y aparta las inmaduras, las que llevan abiertas menos que tu ciclo de venta mediano. Este orden importa: si mezclas cohortes, cualquier conversión que calcules después está contaminada y no hay corte por segmento que lo arregle.

Solo entonces calcula cada tramo con tres cifras (llegaron, avanzaron, se perdieron, siguen abiertas) y da la conversión en dos versiones, sobre todas las que llegaron y sobre las ya resueltas. Luego mide los tiempos separando las que avanzaron de las que se perdieron ahí, porque un no rápido y una muerte lenta se arreglan de formas distintas. Y al final repite el cálculo por origen y por segmento, con una regla de muestra mínima, para puntuar las fugas por valor en juego y no por porcentaje feo.

Si el análisis acaba señalando que el problema son las etapas en sí, porque no tienen criterio de salida y cada comercial las usa a su manera, el paso siguiente es la skill de [rediseño de etapas del pipeline B2B](/skills/diseno-etapas-pipeline-b2b). Y si lo que falla es la entrada del embudo, el trabajo está antes, en [definir MQL, SAL y SQL con criterios medibles](/skills/definicion-mql-sql-sal).

## Un ejemplo

```text
Usa la skill de análisis de conversión por etapa. Te adjunto el export del
CRM con el histórico de cambios de etapa: una fila por cambio, con columnas
id de oportunidad, etapa anterior, etapa nueva y fecha. Te paso también la
tabla de oportunidades con id, fecha de creación, estado, fecha de cierre,
importe, origen del lead y segmento de empresa. Las etapas en orden:
Contacto, Discovery, Propuesta, Negociación, Ganada. Perdida puede ocurrir
en cualquier punto. Fecha de corte: hoy. Ventana: desde enero del año pasado.
```

Lo que recibes: el resumen con la conversión acumulada y el ciclo mediano, la tabla de conversión por tramo con sus cuatro recuentos y sus dos tasas, la tabla de tiempos por etapa, las tablas de corte por origen y por segmento con los casos de muestra insuficiente en nota, las dos fugas prioritarias con su valor estimado y su comprobación pendiente, y la lista de supuestos.

## Cuándo no usarla

No la uses si tu CRM solo deja exportar la etapa actual sin fechas de cambio: ahí no hay conversión por tramo que calcular, como mucho el reparto de lo abierto. Tampoco si acabas de cambiar las etapas del pipeline hace poco, porque el histórico anterior no es comparable y el análisis mediría dos procesos distintos pegados.

Con menos de 30 oportunidades por etapa en toda la ventana, los porcentajes no se sostienen y la skill te lo dirá en vez de dibujar un embudo bonito. Y si lo que buscas no es medir sino limpiar lo que ya está abierto, el trabajo es otro: [revisión de higiene del pipeline abierto](/skills/higiene-pipeline-oportunidades).
