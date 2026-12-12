---
title: "Cómo hacer un informe SEO mensual para cliente: skill para IA"
description: "Skill que convierte Search Console, GA4 y el CRM en un informe SEO mensual de una página para dirección o cliente, con causas, pipeline y tres decisiones."
nombre: "Informe SEO mensual para dirección"
tema: seo
pubDate: 2026-12-12
necesita:
  - "Mes que se informa y quién lo lee"
  - "Export de Search Console por consulta y por página"
  - "Export de GA4 del tráfico orgánico por página de destino"
  - "Leads y oportunidades del CRM con su origen"
  - "Lista de términos de marca"
  - "Objetivos y cambios del mes, si los hay"
entrega: "Un informe de una página sin jerga técnica: el mes en dos frases, tabla de cifras clave contra tres referencias, causas etiquetadas, impacto en leads y pipeline y tres decisiones con opciones, recomendación y fecha. Incluye un anexo técnico para el equipo."
herramientas: ["Google Search Console", "GA4", "CRM o hoja de pipeline"]
preguntas:
  - p: "¿Qué debe incluir un informe SEO mensual para un cliente?"
    r: "Qué pasó en dos frases, unas pocas cifras comparadas contra el mes anterior, el mismo mes del año pasado y el objetivo, la causa probable de cada cambio relevante, el efecto en leads y pipeline, y las decisiones que se le piden. El detalle técnico va en un anexo aparte."
  - p: "¿Por qué hay que separar las búsquedas de marca de las de no marca?"
    r: "Porque los clics de marca suben o bajan por campañas, eventos o prensa, no por el trabajo SEO. La parte que de verdad mide el SEO es la gente que buscaba el problema y no conocía la empresa."
  - p: "¿Por qué no coinciden los clics de Search Console con las sesiones de GA4?"
    r: "Miden cosas distintas y GA4 pierde a quien rechaza cookies, así que nunca cuadran del todo. La skill no intenta igualarlas: vigila que la relación entre ambas se mantenga estable de un mes a otro y avisa si cambia de golpe."
  - p: "¿La skill se conecta a Search Console o al CRM?"
    r: "No. Trabaja con los exports que le pegues o adjuntes, lo que la hace usable con cualquier asistente y permite comprobar de dónde sale cada cifra del informe."
---

Para hacer un informe SEO mensual para un cliente o para tu dirección, esta skill toma los exports de Search Console, GA4 y el CRM y devuelve una página que se entiende en tres minutos: cómo ha ido la visibilidad, por qué, qué ha supuesto en leads y pipeline y qué decisiones se piden. Sin jerga: cada cifra va acompañada de lo que significa para el negocio.

Compensa cuando el informe mensual de SEO es una captura de Search Console con flechas verdes y rojas, cuando la reunión se va en explicar qué es el CTR o cuando quien paga el SEO pregunta cada mes "¿y esto cuánto nos ha traído?" y nadie tiene la respuesta preparada.

## Para qué sirve

Un informe SEO hecho para el equipo técnico no sirve a dirección. Habla de impresiones, posiciones medias e indexación, y quien lo lee tiene que traducirlo solo o pedir que se lo expliquen. El resultado suele ser que el informe se aprueba sin leerse y las decisiones que hacían falta no se toman.

Hecho a mano hay fallos que se repiten. Se mezclan las búsquedas de marca con las de no marca, así que una campaña en LinkedIn que hace que más gente busque tu nombre parece un éxito del SEO. Se compara solo contra el mes anterior, y agosto contra julio siempre da miedo. Se dan porcentajes sobre bases diminutas, de cuatro leads a dos. Y el informe acaba en tráfico, sin llegar al pipeline, que es lo que le importa a quien decide el presupuesto.

Con un prompt suelto sale algo peor: una descripción en prosa de la tabla, una causa que suena bien pero nadie ha comprobado, normalmente "una actualización de Google", y recomendaciones genéricas como "seguir creando contenido de calidad".

## Cómo trabaja

Va de lo que puede invalidar el informe hacia lo que decide.

Primero cuadra las fuentes: clics frente a sesiones, conversiones de GA4 frente a leads del CRM. Si la relación entre ellas cambia de golpe, el problema probablemente es de medición y el informe lo dice antes que nada.

Después separa marca de no marca y agrupa las páginas por tipo, porque son los dos cortes que más cambian la lectura. Compara cada cifra contra tres referencias (mes anterior, mismo mes del año pasado y objetivo) y descarta como ruido lo que cabe dentro de la oscilación habitual de los meses anteriores.

Para los cambios que sí cuentan, descompone la evolución en cuántas veces apareciste, en qué puesto y cuántos entraron, porque cada combinación apunta a una causa distinta. Si las impresiones aguantan y los clics caen, puede que las respuestas de IA estén quitando clics, y para eso existe el [análisis de caída de clics por IA](/skills/perdida-trafico-por-ia). Las causas se recorren de la más barata de comprobar a la más cara y se entregan etiquetadas como confirmadas, probables o no comprobables.

Luego lleva el orgánico al CRM, separando lo generado en el mes de lo cerrado en el mes con origen orgánico, porque en B2B las ventas de este mes vienen de leads de hace meses. El último paso es el que cierra el informe: tres decisiones que solo puede tomar quien lo lee, cada una con opciones, recomendación, coste, qué pasa si no se decide y fecha.

## Un ejemplo

```text
Usa la skill de informe SEO mensual para dirección.

Mes: noviembre. Lo lee el comité de dirección, que no es técnico.
Objetivo del trimestre: 25 leads orgánicos cualificados.

Adjunto: export de Search Console por consulta y por página de los
últimos 13 meses, export de GA4 de sesiones orgánicas y formularios
por página de destino, y la hoja de leads del CRM con origen, página
de entrada, estado e importe.

Términos de marca: el nombre de la empresa y los dos productos.
Cambios del mes: el día 10 rehicimos la página de precios y
publicamos cuatro artículos. Quedó pendiente del mes pasado decidir
si se traduce la web al inglés.
```

Devuelve el mes resumido en dos frases, la tabla de cifras clave con su lectura en lenguaje llano, hasta tres cambios con su causa etiquetada (el rediseño de la página de precios sería lo primero que comprueba), el párrafo de impacto en el negocio, la tabla de tres decisiones y el seguimiento de la traducción pendiente. El detalle de consultas, páginas y datos que no cuadraron queda en un anexo para el equipo.

## Cuándo no usarla

Si el tráfico orgánico se ha hundido de golpe, no necesitas un informe sino un diagnóstico: usa el de [caída de tráfico orgánico](/skills/caida-trafico-organico) y deja el informe para cuando sepas qué pasó. Tampoco es una auditoría técnica ni un plan de contenidos; señala problemas, pero no los resuelve.

Si el CRM no guarda el origen del lead, el informe llegará hasta formularios y no podrá hablar de pipeline. Y si lo que necesitas es el cuadro de todo marketing y no solo de SEO, encaja mejor el [informe mensual de marketing B2B](/skills/informe-mensual-marketing).
