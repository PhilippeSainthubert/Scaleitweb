---
title: "Calidad de leads de paid social: skill para cruzarlos con el CRM"
description: "Skill de IA que cruza tus leads de LinkedIn Ads o Meta con el CRM y dice qué campañas traen oportunidades y cuáles volumen vacío, con su coste real."
nombre: "Análisis de calidad de leads de paid social"
tema: paid-social
pubDate: 2026-12-09
necesita:
  - "Export de leads de la plataforma de anuncios"
  - "Export de contactos u oportunidades del CRM"
  - "Gasto por campaña del mismo periodo"
  - "Qué cuenta como oportunidad en tu empresa"
entrega: "Un diagnóstico por campaña, anuncio y audiencia con tasa de lead a oportunidad, coste por oportunidad y clasificación de cada fila, más el plan de pausas, pruebas y arreglos de medición."
herramientas: ["LinkedIn Campaign Manager", "Meta Ads", "CRM (HubSpot, Salesforce, Pipedrive)", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántos leads hacen falta para que el análisis sirva?"
    r: "Depende de tu tasa de conversión a oportunidad. La skill usa una regla simple: solo interpreta una campaña o un anuncio si tiene al menos tres veces los leads necesarios para esperar una oportunidad a la tasa media de la cuenta. El resto se marca como sin datos suficientes."
  - p: "¿Y si mis leads no cruzan bien con el CRM?"
    r: "La skill mide la tasa de cruce antes de analizar nada. Si cruza menos de la mitad, para y te dice que el problema está en cómo llegan los leads al CRM, no en la calidad de las campañas."
  - p: "¿Sirve si mi ciclo de venta es largo?"
    r: "Sí, y es donde más compensa. La skill separa los leads demasiado recientes para haber convertido y los analiza aparte, para que las campañas nuevas no parezcan malas solo por ser nuevas."
  - p: "¿Puede distinguir un lead malo de un lead mal trabajado?"
    r: "Lo intenta siempre antes de juzgar la campaña: mira qué porcentaje de leads no tiene ninguna actividad registrada y cuánto se tardó en el primer contacto. Si tu CRM no guarda esa actividad, lo dice en vez de suponerlo."
---

Esta skill coge el export de leads de tus campañas de paid social, lo cruza con el estado real de esos leads en el CRM y te dice qué campañas, anuncios y audiencias traen gente que avanza y cuáles solo traen volumen que muere. En vez de un coste por lead, te deja un coste por oportunidad por cada fila de la cuenta. Compensa cuando alguien en ventas dice que los leads de LinkedIn Ads son malos y nadie tiene el número que lo confirme o lo desmienta.

## Para qué sirve

La discusión sobre la calidad de los leads casi siempre se da sin datos. Marketing enseña el coste por lead y ventas enseña su sensación. Lo que falta en medio es el cruce: coger los 300 leads del trimestre, mirar uno a uno en qué etapa acabaron y repartir ese resultado por campaña, por anuncio y por audiencia.

Hecho a mano, ese cruce se atasca en los mismos sitios: los emails no coinciden porque alguien puso el personal, los leads de octubre se comparan con los de la semana pasada como si hubieran tenido el mismo tiempo para madurar, y se acaba pausando un anuncio que tenía 12 leads y cero oportunidades, que es exactamente lo que cabía esperar. Con un prompt suelto el riesgo es otro: el asistente rellena los huecos y te devuelve un informe redondo construido sobre estados que nunca miró. Por eso el coste por lead sigue siendo la métrica que más decisiones malas provoca en ciclos largos, algo que ya tratamos en [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

## Cómo trabaja

El orden importa, porque cada paso puede invalidar al siguiente.

Primero cruza los dos exports por email normalizado y, en segunda vuelta, por dominio más nombre. Mide la tasa de cruce y, si es demasiado baja, para: con la mitad de los leads sin aparecer, cualquier conclusión sobre calidad es ruido y lo que hay que arreglar es la conexión entre la plataforma y el CRM.

Después corta la cohorte que aún no ha madurado, usando la mediana de días hasta oportunidad de los leads que sí llegaron. Luego traduce los estados del CRM a tres grupos (avanza, muere válido, basura) y enseña ese mapeo para que puedas corregirlo.

Solo entonces mira el seguimiento comercial: cuántos leads nunca se tocaron y cuánto se tardó en el primer contacto. Es el paso que la gente se salta y el que más veces cambia el veredicto, porque una campaña con leads sin trabajar no está midiendo calidad.

Al final construye las tablas por campaña, anuncio y audiencia con tasa de lead a oportunidad y coste por oportunidad, aplica un mínimo de volumen para no decidir sobre ruido, clasifica cada fila en motor, caro pero bueno, volumen vacío o sin datos suficientes, y nombra la palanca responsable de cada fila mala: segmentación, formulario, oferta o colocaciones.

## Un ejemplo

```text
Analiza la calidad de mis leads de paid social con esta skill.
Te paso el export de leads de LinkedIn Ads del último trimestre
(fecha, email, empresa, cargo, campaña, audiencia, anuncio) y el
export del CRM con etapa actual y motivo de descarte. El gasto por
campaña va en la segunda pestaña. Para nosotros una oportunidad es
una reunión celebrada con alguien que encaja en el ICP.
```

Lo que devuelve es un veredicto en cinco líneas, una sección sobre la fiabilidad del propio análisis, las tablas por campaña, anuncio y audiencia con su clasificación, el desglose de motivos de descarte, el bloque de seguimiento comercial y un plan dividido en esta semana, este mes y medición. Las filas sin volumen aparecen marcadas, no interpretadas.

## Cuándo no usarla

Si tu CRM no guarda el estado de los leads o nadie lo actualiza, esta skill no tiene con qué trabajar: lo que necesitas antes es arreglar el registro. Si llevas menos de un ciclo de venta invirtiendo, tampoco: habrá leads, pero no tiempo para saber en qué acaban. Y si lo que buscas es ver dónde se rompe el embudo de una campaña dentro de la plataforma, sin tocar el CRM, encaja mejor el [diagnóstico de campañas de LinkedIn Ads](/skills/diagnostico-campanas-linkedin-ads). Cuando el problema apunte al formulario, la continuación natural es [optimizar los lead gen forms de LinkedIn](/blog/optimizar-lead-gen-forms-linkedin).
