---
title: "Guía de estilo para emails de empresa: skill para todo el equipo"
description: "Skill que convierte tus emails enviados y tus notas de marca en una guía de estilo de email con tono, estructura, enlaces, botones y reglas de asunto."
nombre: "Guía de estilo para los emails de marca"
tema: email
pubDate: 2026-12-14
necesita:
  - "Entre 10 y 30 emails ya enviados, con asunto y preencabezado"
  - "Notas o manual de marca, o la guía de tono si existe"
  - "Quién escribe cada tipo de email"
  - "Clics, bajas y respuestas por email, si los tienes"
entrega: "Una guía de estilo de email lista para el documento compartido: reglas comprobables con su ejemplo, esqueletos por tipo de email, textos de botón aprobados, checklist antes de enviar y decisiones pendientes."
herramientas: ["Emails anteriores", "Manual de marca", "Documento compartido"]
preguntas:
  - p: "¿Qué diferencia hay entre una guía de tono y una guía de estilo de email?"
    r: "La guía de tono dice cómo suena la marca en cualquier canal. La de estilo de email baja eso a decisiones concretas del canal: asunto, preencabezado, longitud por tipo, enlaces, botones y firma. Si ya tienes guía de tono, esta skill la aplica en vez de reinventarla."
  - p: "¿Cuántos emails necesito para que la guía sea fiable?"
    r: "Con 10 a 30 emails de varios tipos sale una guía sólida. Con menos de 8 la skill la entrega como borrador, porque no puede distinguir un hábito del equipo de una casualidad."
  - p: "¿Puedo hacerla sin datos de resultados?"
    r: "Sí. Las reglas se apoyan entonces en coherencia, claridad y tus notas de marca, y ninguna se presenta como lo que mejor funciona."
---

Esta skill crea una guía de estilo para los emails de tu empresa a partir de los que ya has enviado y de tus notas de marca: tono, estructura, longitud, enlaces, botones y reglas de asunto, para que todo el equipo escriba igual. Compensa cuando varias personas envían newsletters, campañas e invitaciones y cada una lo hace a su manera, o cuando entra alguien nuevo y no hay nada escrito que pasarle.

El resultado no es una lista de buenas prácticas genéricas. Son reglas sacadas de tus propios emails, con ejemplos de lo que sí y lo que no, y marcadas según de dónde salen: tus datos, tus notas de marca o una propuesta que el equipo tiene que validar.

## Para qué sirve

El problema habitual no es que los emails estén mal escritos, sino que cada uno está escrito con un criterio distinto. Un email tutea y el siguiente trata de usted. El mismo botón dice "Reserva tu plaza", "Inscríbete" y "Apúntate" según quién lo montó. Unos asuntos llevan emojis y otros no, y nadie sabe si fue una decisión o una costumbre.

Cuando se intenta arreglar a mano, suelen pasar dos cosas. O sale un documento de principios bonitos ("cercanos pero profesionales") que nadie puede aplicar a un email concreto. O se copian reglas leídas en algún sitio, como longitudes de asunto o números de enlaces, que no tienen nada que ver con tu lista ni con tu herramienta. Con un prompt suelto el resultado es parecido: el asistente escribe una guía plausible que no mira lo que tu equipo ya hace bien.

## Cómo trabaja

La skill sigue un orden pensado para no decidir antes de mirar:

1. **Clasifica los emails por tipo**: newsletter, campaña, evento, flujo automático, comunicado. Cada tipo tiene su propia medida, y mezclarlos da reglas de longitud absurdas.
2. **Mide cada email con los mismos campos**: asunto, preencabezado, apertura, palabras, enlaces, botones, firma e imágenes. Así sale una línea base real de lo que hacéis.
3. **Cruza con resultados**, si los das. Usa clics y respuestas, no aperturas, y solo llama patrón a lo que se repite en al menos tres emails del mismo tipo. Lo demás queda como indicio.
4. **Detecta incoherencias** y separa las contradicciones que hay que zanjar, las variaciones que tienen sentido según el tipo y los simples errores.
5. **Escribe reglas comprobables**, que otra persona pueda verificar con un sí o un no, cada una con su ejemplo bueno y malo.
6. **Monta esqueletos por tipo y una checklist** para revisar antes de enviar.

Medir antes de escribir reglas evita la guía de opiniones. Y separar lo firme de lo provisional evita que una preferencia personal acabe pareciendo una norma de la casa. Si tus notas de marca chocan con lo que funciona en los datos, la skill no elige por ti: lo deja en una sección de decisiones pendientes con la evidencia de cada lado.

Si todavía no tienes definido el tono, conviene hacerlo antes con la [guía de tono de marca B2B](/skills/guia-tono-de-marca-b2b); esta skill lo aplica al email, no lo inventa.

## Un ejemplo

```text
Te paso 17 emails que hemos enviado este año: 8 newsletters,
5 campañas de producto, 3 invitaciones a webinar y el email
de bienvenida (de momento solo hay uno). Van con asunto, preencabezado y cuerpo.
Adjunto también nuestro manual de marca y un CSV con envíos,
clics y bajas de cada uno. Los escriben tres personas de marketing.
Quiero una guía de estilo para que todos escribamos igual.
```

Con algo así, la skill devuelve un resumen de qué cubre la guía y qué queda provisional (la bienvenida, con un solo email, heredaría las reglas generales), una tabla de reglas por área con su ejemplo sí y no, los esqueletos de newsletter, campaña e invitación con rangos de palabras sacados de vuestros propios emails, la tabla de textos de botón aprobados por acción, la checklist antes de enviar y la lista de decisiones que el equipo tiene que tomar, por ejemplo si se tutea o no en las invitaciones. Las cifras que aparezcan salen de tus datos; la skill no añade referencias de sector.

## Cuándo no usarla

- Si quieres probar qué asunto funciona mejor en una campaña concreta: para eso está la skill de [asuntos de email y test A/B](/skills/asuntos-email-ab-test).
- Si el problema es que los emails se ven mal en móvil o en modo oscuro: es una revisión técnica, como la del [checklist de render y previsualización](/skills/test-render-y-previsualizacion).
- Para los emails comerciales en frío o los transaccionales del producto, que siguen otras reglas.
- Si solo tienes tres o cuatro emails enviados: la guía saldría casi entera como propuesta, y quizá te sirva más esperar a tener más material o empezar por el tono.

La guía da coherencia y ahorra discusiones, pero no garantiza más clics: eso depende sobre todo de la oferta y de la lista a la que envías.
