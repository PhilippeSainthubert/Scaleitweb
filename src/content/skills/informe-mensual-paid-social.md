---
title: "Plantilla de informe de campañas de paid social: skill para IA"
description: "Skill que convierte los exports del mes de LinkedIn Ads o Meta, el CRM y los objetivos en un informe de una página para dirección, con plan del mes siguiente."
nombre: "Informe mensual de paid social"
tema: paid-social
pubDate: 2026-12-10
necesita:
  - "Mes a informar y redes incluidas"
  - "Export de campañas del mes y del anterior"
  - "Leads del CRM con origen y estado"
  - "Objetivos del trimestre"
  - "A qué bloque pertenece cada campaña"
  - "Cambios y tests del mes, si los hay"
entrega: "Un informe de una página con resultados contra objetivo y ritmo del trimestre, causas de las variaciones etiquetadas por certeza, aprendizajes de los tests, inversión por bloque con lo que trajo cada uno y plan del mes siguiente con las decisiones que se piden a dirección."
herramientas: ["LinkedIn Ads", "Meta Ads", "Exports de las plataformas", "CRM", "Objetivos del trimestre", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué tiene que llevar un informe mensual de campañas de publicidad para dirección?"
    r: "El resultado contra el objetivo que fijó dirección y el ritmo del trimestre, la causa de las dos o tres variaciones que importan, lo que enseñaron los tests, cómo se repartió la inversión y qué se va a hacer el mes siguiente. Todo lo demás va a un anexo."
  - p: "¿Por qué los leads de LinkedIn o Meta no cuadran con los del CRM?"
    r: "Suele deberse a duplicados, envíos de prueba, formularios que no sincronizan o UTMs mal puestas, y también a cómo cuenta conversiones cada plataforma. La skill compara las dos cifras antes de nada y, si la diferencia es grande, la pone al principio del informe."
  - p: "¿Por qué el retargeting siempre parece la campaña más rentable?"
    r: "Porque recoge a gente que ya conoció la marca por otras campañas. Por eso la skill lee cada bloque con su propia vara y avisa de que recortar la captación en frío acaba vaciando el retargeting."
  - p: "¿La skill se conecta a mis cuentas publicitarias?"
    r: "No. Trabaja con los exports y tablas que le pegues, así que funciona en cualquier asistente y cada cifra del informe se puede rastrear hasta un fichero."
---

Esta skill convierte los exports del mes de LinkedIn Ads, Meta Ads u otras redes, junto con los leads del CRM y los objetivos del trimestre, en un informe de campañas de una página para dirección. Es lo que buscas cuando necesitas una plantilla de informe de campañas de publicidad, con la diferencia de que trae el método dentro: qué comprobar antes de comparar, cómo explicar una variación y qué decisiones pedir.

Compensa cuando cada mes alguien de dirección pregunta "¿qué tal las campañas?" y la respuesta es un pantallazo del administrador de anuncios o un PDF de veinte páginas que nadie lee. Quien paga quiere saber si se llega al objetivo, por qué y qué se va a hacer distinto.

## Para qué sirve

El informe mensual de paid social suele fallar por tres sitios. El primero, que mide lo que la plataforma enseña y no lo que dirección pidió: impresiones, CTR y coste por lead, cuando el objetivo del trimestre eran leads cualificados u oportunidades. En ciclos largos, el [coste por lead engaña](/blog/cpl-enganoso-ciclos-largos) más de lo que parece.

El segundo, que describe sin explicar. "El coste por lead ha subido" no ayuda a decidir nada si no se sabe si fue por audiencias más caras, por creatividades gastadas o porque el formulario dejó de sincronizar con el CRM a mitad de mes.

El tercero, que mezcla todo el gasto en una sola cifra. La captación en frío, el retargeting y las campañas a cuentas objetivo tienen funciones distintas y se juzgan distinto. Si se comparan entre sí por coste por lead, el retargeting siempre gana y el frío siempre parece prescindible, hasta que se recorta y el retargeting se queda sin gente.

Con un prompt suelto sale una tabla contada en prosa, una causa inventada ("el algoritmo ha cambiado") y recomendaciones que valen para cualquier cuenta.

## Cómo trabaja

El orden va de lo que puede invalidar el informe entero a lo que decide el mes siguiente.

Primero comprueba que los números se pueden comparar: cuadre entre leads de plataforma y del CRM, cambios en lo que cuenta como conversión, leads demasiado recientes para tener estado y meses con distinto número de días laborables. Si algo falla, el informe empieza por ahí.

Después mide el resultado contra el objetivo que fijó dirección y el ritmo del trimestre: a este paso, ¿se llega? Con poco volumen, lee el acumulado en vez del mes.

Luego elige solo las dos o tres variaciones que mueven ese resultado y las descompone en palancas (inversión, coste por mil impresiones, CTR, conversión del formulario, tasa de cualificación). Recorre las causas de la más barata a la más cara de comprobar y etiqueta cada una como confirmada, probable, descartada o no comprobable.

Con eso lee los tests del mes, que solo cuentan como aprendizaje si cambian una decisión, y reparte la inversión por bloque con lo que trajo cada uno según el CRM. Si quieres profundizar en la parte de calidad por campaña, hay una skill específica de [calidad de leads de paid social](/skills/calidad-leads-paid-social).

El plan del mes siguiente tiene entre tres y cinco acciones con su métrica y fecha de revisión, y separa lo que el equipo puede hacer de lo que necesita aprobación. El resumen de tres líneas se escribe al final.

## Un ejemplo

```text
Usa la skill de informe mensual de paid social.

Mes: noviembre. Redes: LinkedIn Ads y Meta Ads.
Objetivo del trimestre: leads cualificados por ventas,
la cifra está en la hoja adjunta.

Adjunto: export de campañas de octubre y noviembre de las
dos redes, export del CRM con los leads de paid social del
trimestre, su campaña de origen y su estado.

Bloques: las campañas con "COLD" son frío, "RTG" retargeting
y "ABM" cuentas objetivo. El día 12 cambiamos el formulario
de LinkedIn y quitamos una pregunta. Test del mes: carrusel
frente a imagen única en Meta. Lo lee el CEO.
```

Devuelve un resumen de tres líneas, la tabla de resultados contra objetivo con el ritmo del trimestre, las causas de las variaciones con su etiqueta (el cambio de formulario del día 12 sería lo primero que cruza con la tasa de cualificación), el veredicto del test del carrusel, la tabla de inversión por bloque y el plan de diciembre con las decisiones que se piden al CEO. En un anexo, la nota de comparabilidad y lo que queda pendiente de verificar.

## Cuándo no usarla

Si la cuenta está recién heredada o la medición no es fiable, el informe llega tarde: antes toca revisar qué conversiones se miden y cómo llegan al CRM. Si el CRM no guarda la campaña de origen de cada lead, el informe solo podrá hablar de métricas de plataforma y lo dirá en la primera línea.

Si lo que necesitas es el informe de todo marketing, con orgánico, email y búsqueda, esta skill se queda corta: solo mira paid social. Para Google Ads está el [informe mensual de Google Ads](/skills/informe-mensual-google-ads).

Y con muy pocos leads al mes, casi todas las variaciones saldrán como no concluyentes. En ese caso conviene leer el trimestre acumulado y no sacar conclusiones mes a mes.
