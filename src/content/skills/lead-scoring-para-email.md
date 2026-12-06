---
title: "Modelo de lead scoring para email marketing: la skill"
description: "Cómo montar un modelo de lead scoring con el comportamiento de email: una skill que puntúa clics por intención, les pone caducidad y fija el umbral de paso a ventas."
nombre: "Lead scoring aplicado a email"
tema: email
pubDate: 2026-12-06
necesita:
  - "El export de actividad de email por contacto"
  - "El export de contactos del CRM con datos de empresa"
  - "Qué se ha enviado en los últimos meses y con qué frecuencia"
  - "Cuántos contactos puede trabajar ventas a la semana"
  - "El resultado de cada contacto, si lo tienes"
entrega: "Un modelo de dos ejes con las reglas de puntuación escritas campo a campo, la caducidad de cada señal, la simulación de umbrales de paso a ventas y la nota de traspaso que recibe el comercial."
herramientas: ["Export de CRM", "HubSpot", "CSV de plataforma de email"]
preguntas:
  - p: "¿Por qué no se puntúan las aperturas de email?"
    r: "Porque los sistemas de protección de privacidad del correo precargan las imágenes y marcan aperturas que no ha hecho nadie, además de ocultar otras reales. Un modelo montado sobre aperturas premia al que usa cierto cliente de correo, no al que tiene interés."
  - p: "¿Cuántos puntos vale un clic?"
    r: "Depende de adónde lleva el enlace. La skill separa enlaces de decisión (precios, demo, contacto), de evaluación (webinar, guía, documentación) y de lectura, y descarta el pie del email por completo."
  - p: "¿Sirve si todavía no tengo ventas cerradas para calibrar?"
    r: "Sí, pero entrega el modelo marcado entero como hipótesis, con puntos de referencia y el plan para medirlo dentro de un ciclo de venta. Nunca presenta como calibrado algo que no se ha comprobado con datos."
  - p: "¿Es lo mismo que el lead scoring general del CRM?"
    r: "No. Este se centra en el comportamiento de email y en cómo convertirlo en una señal honesta: normalizar por emails recibidos, clasificar enlaces y poner caducidad a los puntos. El encaje de empresa entra como segundo eje, no como el peso principal."
---

Esta skill convierte un export de actividad de email en un modelo de puntuación de contactos con reglas escritas campo a campo, caducidad por señal y un umbral a partir del cual el contacto pasa a ventas. Trabaja con dos ejes separados: lo que el contacto hace con tus emails y lo que es su empresa, porque sumarlos en un número único esconde justo los dos casos que más cuestan dinero.

Compensa cuando la newsletter tiene miles de contactos y nadie sabe a quién llamar, cuando el scoring que hay marca como calientes a gente que no compra, o cuando ventas ha dejado de abrir la lista que le manda marketing.

## Para qué sirve

El problema de fondo es que la actividad de email se parece mucho al interés y casi nunca lo es. Lo habitual es un modelo que suma un punto por apertura, dos por clic y veinte por descargar un PDF, y que acaba poniendo arriba del todo a tres perfiles: el que tiene un filtro de seguridad corporativo que sigue todos los enlaces del email, el que lleva cuatro años suscrito y pincha el artículo de los viernes, y el becario que se descarga todo lo que es gratis.

Hecho a mano salen dos errores que se repiten. El primero es contar clics brutos en lugar de tasas: quien lleva cuarenta emails recibidos acumula más puntos que quien lleva cuatro, aunque el segundo haya pinchado en precios dos veces esta semana. El segundo es tratar todos los enlaces igual, con lo que el enlace de "ver este email en el navegador" vale lo mismo que el de pedir demo.

Con un prompt suelto aparece una tercera versión: una tabla de puntos preciosa, con decimales, que no se puede montar porque depende de eventos que la herramienta no registra, y sin ninguna regla de caducidad. A los seis meses todo el mundo es un MQL porque los puntos solo suben.

## Cómo trabaja

Primero separa las señales que se pueden contar de las que no, y limpia el ruido: clics del pie, clics simultáneos de escáneres de seguridad, rebotes y bajas. Después normaliza por los emails que cada contacto ha recibido de verdad en la ventana, para que el silencio de quien no ha recibido nada no se lea como desinterés.

Luego clasifica cada enlace por intención, en decisión, evaluación y lectura, y reparte los puntos sobre esa clasificación. A continuación añade lo que casi siempre falta: la caducidad, para que los puntos de hace cuatro meses no pesen igual que los de esta semana, y la velocidad, porque tres señales en dos semanas no es lo mismo que cinco repartidas en medio año.

El encaje de empresa va en un eje aparte, con su propia escala y sus negativos. Al final, si hay resultados históricos, calibra los pesos con la tasa de conversión real de cada señal; si no los hay, lo marca como hipótesis. El umbral se decide simulando varios cortes contra la capacidad real del equipo comercial, no eligiendo un número redondo.

## Un ejemplo

```text
Usa la skill de lead scoring aplicado a email.

Te paso dos ficheros: el export de actividad de email de los
últimos 6 meses (contacto, emails entregados, clics con la URL,
respuestas, bajas) y el export de contactos del CRM con sector,
empleados, país, cargo y estado del ciclo de vida.

Son 6.200 contactos. Mandamos una newsletter quincenal a toda la
base y tres secuencias de producto a segmentos. Vendemos software
de facturación a asesorías y despachos de 5 a 50 empleados.

Ventas puede trabajar bien unos 25 contactos nuevos por semana.
Tengo el resultado de los contactos que pasaron a comercial
durante el último año.
```

Lo que devuelve es el diagnóstico de qué señales son utilizables y cuántas filas se descartan, el mapa de enlaces con su nivel de intención, las dos tablas de reglas con sus puntos y su caducidad, la matriz de cuatro casillas con el volumen de cada una, la simulación de umbrales con los contactos por semana de cada corte y la plantilla de nota de traspaso rellena con un contacto real.

## Cuándo no usarla

No sirve si solo tienes métricas agregadas por campaña. Hace falta actividad identificada por contacto: con la tasa de clics global de un envío no se puntúa a nadie.

No sustituye al scoring general del CRM. Si quieres un modelo que mire todas las fuentes y todos los atributos, y no solo el canal de email, el trabajo es [el modelo de lead scoring con datos reales](/skills/modelo-lead-scoring-b2b), y el criterio de fondo está explicado en [cómo montarlo sin sobreingeniería](/blog/lead-scoring-sin-sobreingenieria).

No agrupa contactos para decidir qué email mandarles: eso es [segmentación de la base](/skills/segmentacion-base-emails), que es un trabajo anterior y distinto.

Y no promete resultados. Entrega las reglas, los umbrales y qué medir cada mes, no cuántas reuniones van a salir del modelo.
