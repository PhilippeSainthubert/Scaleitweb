---
title: "Reenviar un email a los que no abrieron: skill para hacerlo bien"
description: "Skill que decide si reenviar una campaña a quien no la abrió, con qué exclusiones, cuándo y con qué asunto nuevo, y escribe el copy del reenvío."
nombre: "Reenvío a quien no abrió una campaña"
tema: email
pubDate: 2026-12-13
necesita:
  - "El informe de la campaña enviada, mejor por contacto"
  - "El email original: asunto, preencabezado y cuerpo"
  - "El objetivo de la campaña y su fecha límite, si la hay"
  - "Fecha y hora del envío original"
  - "La plataforma de email que usas"
entrega: "El veredicto de reenviar o no, el segmento con sus exclusiones, el momento del reenvío, tres asuntos nuevos con su preencabezado y el copy ajustado, más cómo medirlo y cuándo dejar de hacerlo."
herramientas: ["informe de campaña", "plataforma de email"]
preguntas:
  - p: "¿Es buena idea reenviar un email a los que no lo abrieron?"
    r: "A veces. Compensa cuando el contenido tiene fecha o mucho valor y el envío original fue sano. Con una newsletter rutinaria, o si el original ya tuvo más bajas y quejas de lo normal, suele hacer más daño que bien."
  - p: "¿Cuánto tiempo hay que esperar para reenviar?"
    r: "Lo suficiente para que la mayoría de aperturas del original ya se hayan producido, y en otro día u otra franja horaria. Si hay fecha límite, con margen para que el lector todavía pueda actuar."
  - p: "¿Por qué no basta con filtrar por 'no abrió'?"
    r: "Porque la apertura se mide con una imagen y falla: algunos clientes de correo la cargan solos y otros la bloquean. Además, ese filtro deja entrar rebotes, bajas posteriores y gente que hizo clic o ya se registró. La skill excluye por clic, respuesta y objetivo cumplido, no solo por apertura."
---

Reenviar un email a los que no abrieron es la forma más barata de sacar algo más de una campaña que ya está escrita, siempre que se haga con un segmento limpio y un asunto distinto. Esta skill parte del informe de la campaña y decide si el reenvío compensa, a quién va, a quién se deja fuera, cuándo sale y con qué asunto nuevo, y escribe el copy ajustado.

Compensa con invitaciones a eventos, plazos, cambios que afectan a clientes o recursos que costó mucho producir: envíos que merecen un segundo intento y que pierden valor si el lector llega tarde.

## Para qué sirve

El reenvío a no abiertos suele montarse en dos minutos: duplicar la campaña, filtrar por "no abrió", cambiar el asunto por "Por si no lo viste" y programar. Ahí empiezan los problemas.

El filtro de "no abrió" deja entrar a quien rebotó, a quien se dio de baja después del envío, a quien hizo clic sin que se registrara la apertura y a quien ya se registró al evento por otra vía. Y deja fuera a gente que no leyó nada, porque su cliente de correo cargó la imagen de seguimiento sin que la persona abriera el email. La apertura es un dato poco fiable, y tratarla como verdad lleva a reenviar a quien no toca.

El asunto también falla. "Recordatorio" o "Reenvío" no dicen nada del contenido, y repetir el mismo ángulo con otras palabras repite el resultado. Lo peor es el "RE:" falso, que abre más una vez y se paga en confianza.

Con un prompt suelto sale un asunto ingenioso y poco más. Nadie se pregunta si el original ya tuvo demasiadas bajas, si había un problema de entrega o si ese grupo lleva meses sin abrir nada y lo que necesita es otra cosa.

## Cómo trabaja

Empieza por la pregunta que casi nadie se hace: si conviene reenviar. Mira si el contenido justifica un segundo impacto, si el envío original fue sano en bajas y quejas comparado con la media de la lista y si hay señales de un problema de entregabilidad. Si la respuesta es no, lo dice en la primera línea y para ahí.

Luego explica qué significa de verdad "no abrió" en tus datos y construye el segmento por capas: fuera rebotes, bajas y quejas; fuera quien hizo clic, respondió o ya cumplió el objetivo; fuera quien abrió, aunque la apertura sea dudosa; y fuera los inactivos crónicos, que van a una campaña de [reactivación de contactos inactivos](/skills/reactivacion-contactos-inactivos) y no a un reenvío. También aparta a quien tiene una oportunidad abierta con ventas o está en otro flujo.

Después elige el momento, con un solo reenvío por campaña y en otra franja que el original. Escribe tres asuntos con ángulos distintos y su preencabezado, recomienda uno y ajusta el copy lo mínimo: una primera línea que vaya al grano y, si el email era largo, una versión corta. Si quieres probar dos asuntos con rigor, eso lo resuelve la skill de [asuntos de email y test A/B](/skills/asuntos-email-ab-test).

Termina con la medición: reenvío aparte del original, clics o conversión como métrica principal, y bajas y quejas como control para decidir si la práctica se repite con esa lista.

El orden importa. Si se empieza por el asunto, se acaba reenviando algo que no debía reenviarse, a una lista que no era la correcta.

## Un ejemplo

```text
Usa la skill de reenvío a quien no abrió una campaña.

Campaña: invitación a un webinar sobre cierre contable
trimestral, enviada el martes a las 9:00 a 4.100 contactos
de nuestra lista de clientes y suscriptores.
Te pego el export por contacto con aperturas, clics, bajas
y rebotes, y el email completo.

Objetivo: registros al webinar. El webinar es el día 18.
Te paso también la lista de registrados, que sale del
formulario y no de la plataforma de email.

Plataforma: HubSpot. No sé si separa aperturas automáticas.
El jueves sale la newsletter a la misma lista.
```

Lo que devuelve es el veredicto en tres líneas, la tabla del segmento con cada exclusión y su motivo, la fecha y franja del reenvío evitando el choque con la newsletter, tres asuntos con preencabezado y ángulo, el copy del reenvío con los cambios señalados, el criterio de medición y la lista de lo que hay que comprobar en la plataforma.

## Cuándo no usarla

No arregla una campaña mala. Si el original tuvo bajas o quejas por encima de lo normal, reenviarlo multiplica el problema; antes hay que [analizar los resultados de la campaña](/skills/analisis-resultados-campanas) y entender qué falló.

No sirve si el email no llega a la bandeja de entrada. Con un problema de entregabilidad, más envíos empeoran la reputación del dominio.

No es para newsletters rutinarias ni para contactos que no abren nada desde hace meses. Tampoco diseña flujos automáticos completos: trabaja sobre una campaña puntual ya enviada.

Y no promete recuperar un porcentaje concreto. Entrega un reenvío bien segmentado y la forma de comprobar si te compensa.
