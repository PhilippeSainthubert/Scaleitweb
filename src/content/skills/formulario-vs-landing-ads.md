---
title: "Formularios de clientes potenciales en Google Ads B2B: skill"
description: "Skill que compara los formularios nativos de Google Ads con tu landing por coste, volumen y calidad del lead en el CRM, y decide qué usar en cada campaña."
nombre: "Formularios de cliente potencial frente a landing"
tema: google-ads
pubDate: 2026-12-13
necesita:
  - "Informe de campañas de Google Ads del periodo"
  - "Export de leads del CRM con origen, etapa y fecha de primer contacto"
  - "Qué cuenta como lead cualificado y como oportunidad"
  - "Ciclo de venta y ticket medio aproximados"
  - "Cómo llegan al CRM los leads del formulario nativo"
entrega: "Una tabla por campaña y vía con coste por lead, por cualificado y por oportunidad, la decisión de usar formulario, landing o hacer una prueba, y la configuración de cada opción."
herramientas: ["Google Ads", "CRM (HubSpot, Salesforce, Pipedrive)", "Formularios de cliente potencial"]
preguntas:
  - p: "¿Los formularios de clientes potenciales de Google Ads sirven en B2B?"
    r: "Depende de la campaña y de tus datos. Lo que hay que mirar es si ese volumen llega a oportunidad al mismo coste que la landing."
  - p: "¿Puedo comparar si uso formulario y landing en la misma campaña?"
    r: "Sí, siempre que cada lead quede etiquetado con su vía. Si el coste no se puede separar, la skill compara las tasas de cualificación y de oportunidad y te avisa de que no compara costes."
  - p: "¿Qué pasa si los leads del formulario se descargan a mano?"
    r: "La skill revisa si hay huecos o retrasos en la descarga y en el primer contacto, porque un lead que se llama días tarde parece peor de lo que es. Y te recomienda conectarlo al CRM de forma automática."
---

Para decidir entre formularios de clientes potenciales de Google Ads y una landing propia en B2B hay que comparar las dos vías por coste por oportunidad, no por coste por lead. Esta skill cruza el informe de campañas con el CRM, separa los leads de cada vía, aparta los que aún no han tenido tiempo de avanzar y decide campaña a campaña: formulario nativo, landing, formulario con más fricción o prueba. Compensa cuando has activado el formulario nativo porque bajaba el coste por lead y ventas empieza a quejarse de llamadas a teléfonos que no contestan.

## Para qué sirve

El formulario nativo quita un paso: el usuario no sale del anuncio y algunos datos pueden venir rellenados (compruébalo en tu cuenta). Eso puede subir el volumen. La duda en B2B es qué parte de ese volumen es una empresa que encaja y qué parte es alguien que pulsó sin pensar, con su email personal.

Hecho a mano, la comparación falla en los mismos sitios. Los leads del formulario se mezclan con los de la landing porque comparten campaña. Se compara un formulario en una campaña genérica con una landing en la de marca. Los leads del formulario se descargan una vez por semana, se llaman tarde y parecen peores por eso. Y se decide con 20 leads y dos oportunidades. Un prompt suelto no lo arregla: te dará una conclusión ordenada aunque los datos no la permitan. Por qué el coste por lead lleva a malas decisiones lo contamos en [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

## Cómo trabaja

Primero etiqueta cada lead como formulario nativo, landing o sin identificar, y para si hay demasiados sin identificar. Después comprueba que la comparación es justa: mismo tipo de campaña, mismo periodo, leads con tiempo suficiente para madurar y el mismo trato comercial en las dos vías. Si los del formulario se contactan más tarde, lo dice antes de culpar al formato.

Luego traduce las etapas del CRM a cinco estados, con uno propio para los no contactables, que es donde más se nota la diferencia entre vías. Calcula por campaña y vía el coste por lead, por lead cualificado y por oportunidad, y aplica un mínimo de volumen para no decidir sobre ruido. Con eso decide y escribe la configuración: campos, preguntas de cualificación, cómo llevar los leads al CRM, plazo de contacto y qué devolver a Google Ads como conversión.

El orden importa porque cada paso puede invalidar el siguiente. No tiene sentido calcular costes por oportunidad si la mitad de los leads no sabe de qué vía viene.

## Un ejemplo

```text
Usa la skill para comparar los formularios de cliente potencial con
nuestra landing. Te paso el informe de Google Ads de los últimos seis
meses por campaña y acción de conversión, y el export de Pipedrive con
fecha, origen, campaña, etapa, motivo de pérdida y fecha del primer
contacto. Lead cualificado: empresa de más de 20 empleados con
necesidad real. Oportunidad: reunión celebrada. Ciclo de unos 60 días,
ticket medio de 9.000 euros. Los leads del formulario los descargamos
a mano cada lunes.
```

Devuelve un veredicto corto, una sección de fiabilidad con el porcentaje de leads etiquetados, los apartados por recientes y la diferencia de tiempo de contacto entre vías, el mapeo de estados, la tabla por campaña y vía, la decisión por campaña con su nivel de confianza, la configuración de cada opción y un plan de prueba para las campañas sin datos suficientes. Las cifras del mensaje son ilustrativas; la skill solo trabaja con las tuyas.

## Cuándo no usarla

Si tu CRM no guarda la etapa ni el origen del lead, no podrá comparar la calidad de las dos vías: te dará la configuración y un plan de prueba, y antes de decidir tendrás que arreglar el registro. Si llevas menos de un ciclo de venta con alguna de las dos vías, la skill te dará un plan de prueba, no una decisión. Si lo que quieres es medir la calidad de todas tus campañas sin distinguir el formato, usa [calidad de leads por campaña](/skills/calidad-leads-por-campana). Y si la pregunta es sobre los formularios de LinkedIn Ads, la plataforma y sus campos son otros: mira [diseño de lead gen forms de LinkedIn](/skills/lead-gen-form-linkedin-campos).
