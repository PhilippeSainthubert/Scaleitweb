---
title: "Informe de resultados de email marketing: plantilla y skill para IA"
description: "Skill que convierte los exports del mes de tu plataforma de email, GA4 y el CRM en un informe con evolución, aportación al pipeline y plan del mes siguiente."
nombre: "Informe mensual de email marketing"
tema: email
pubDate: 2026-12-13
necesita:
  - "Mes a informar y contra qué se compara"
  - "Export de envíos del mes y del anterior"
  - "Altas, bajas y contactos enviables"
  - "Sesiones y conversiones de GA4 con medio email"
  - "Leads y oportunidades del CRM con su origen"
  - "Plan y cambios del mes anterior"
entrega: "Un informe mensual del canal email con lectura del periodo, salud de la base, tablas de campañas y flujos, aportación al pipeline separada en origen, conversión directa e influencia, causas etiquetadas por certeza y un plan de tres a cinco acciones con fecha de revisión."
herramientas: ["Export de plataforma de email", "Google Analytics", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué tiene que llevar un informe de resultados de email marketing?"
    r: "La evolución de la base, el rendimiento de campañas y flujos por separado, lo que aportó el canal al pipeline, las causas de las variaciones importantes y el plan del mes siguiente. Si solo hay tasas de apertura y clic, es un volcado de la plataforma, no un informe."
  - p: "¿Sigue sirviendo la tasa de apertura?"
    r: "Como tendencia, con cuidado. Algunos clientes de correo precargan los emails por privacidad y registran aperturas que nadie hizo, así que la skill no usa las aperturas sin filtrar para declarar ganadores ni para medir interés, y se apoya en clics reales y sesiones de GA4."
  - p: "¿Cómo se mide lo que aporta el email al pipeline en B2B?"
    r: "Separando tres cosas: leads cuyo origen es el email, conversiones directas desde sesiones de email e influencia, es decir, oportunidades en cuentas que hicieron clic antes. La skill las presenta por separado, indica la ventana usada y no las suma porque se solapan."
---

Esta skill convierte los exports del mes de tu plataforma de email, Google Analytics y el CRM en un informe de resultados de email marketing listo para presentar: evolución de la base, rendimiento de campañas y flujos, aportación al pipeline, aprendizajes y plan del mes siguiente. Funciona como una plantilla de informe que trae el método dentro: qué métricas creerse, cómo separar lo que mueve el email de lo que solo coincide con él y cómo convertir los datos en decisiones.

Compensa cuando el email es un canal con peso en tu empresa B2B (newsletter, nurturing, invitaciones a eventos), alguien te pide cada mes qué está aportando y el informe acaba siendo una captura del panel de la plataforma con la tasa de apertura en grande.

## Para qué sirve

El informe mensual de email suele fallar por la métrica que pone delante. La tasa de apertura ya no mide bien lo que parece: hay clientes de correo que abren los emails solos por privacidad, y los filtros de seguridad de muchas empresas pulsan los enlaces antes que la persona. Un informe que celebra una subida de aperturas puede estar celebrando robots.

Hecho a mano se repiten otros errores. Se mezclan campañas puntuales y flujos automáticos en una sola cifra, cuando tienen públicos y objetivos distintos. Se compara cada envío con el mejor del año en vez de con la mediana de los de su tipo. Y la parte de negocio se resuelve con una frase tipo "el email ha generado X euros", sumando oportunidades en las que el email solo estuvo presente. En ciclos largos, [el último clic cuenta solo una parte de la historia](/blog/atribucion-ultimo-clic-miente), y lo honesto es decir qué tipo de aportación estás midiendo.

Con un prompt suelto sale algo peor: la tabla contada en prosa, causas que suenan bien ("el asunto no enganchó") y recomendaciones que valen para cualquier base de contactos.

## Cómo trabaja

El orden va de lo que puede invalidar el informe entero a lo que decide el mes siguiente.

Primero comprueba qué métricas se pueden creer: aperturas automáticas, clics de robots, cambios de definición entre meses y cuadre entre los clics de la plataforma y las sesiones de GA4. Si algo falla, el informe empieza por ahí.

Después lee la salud de la base: crecimiento neto, bajas, rebotes y quejas por envío, porque un envío malo se esconde fácilmente en el total del mes. Si los rebotes o las quejas suben de forma sostenida, recomienda revisarlo a fondo con una [auditoría de entregabilidad de email](/skills/auditoria-entregabilidad-email) en vez de seguir informando como si nada.

Luego separa campañas y flujos, compara cada envío con su propio histórico y marca como no concluyentes las variaciones con poco volumen. Las causas se recorren de la más barata de comprobar a la más cara (medición, cambios propios, calendario, contenido y, al final, entregabilidad) y cada una sale etiquetada como confirmada, probable, descartada o no comprobable.

La aportación al pipeline se presenta en tres bloques que no se suman: origen, conversión directa e influencia, con la ventana usada a la vista y, si hay datos, una comparación con quien recibió los mismos envíos y no hizo clic. Después contrasta el plan del mes anterior, saca los aprendizajes que cambian alguna decisión y escribe entre tres y cinco acciones con hipótesis, métrica y fecha de revisión. La lectura del periodo se escribe la última, cuando ya se sabe qué pasó.

## Un ejemplo

```text
Usa la skill de informe mensual de email marketing.

Mes: noviembre. Compara contra octubre, contra noviembre del
año pasado y contra el objetivo de oportunidades influidas.

Adjunto: export de envíos de octubre y noviembre (campañas y
flujos marcados), altas y bajas del mes, sesiones de GA4 con
medio email por campaña y export del CRM con oportunidades y
contactos que hicieron clic.

Cambios del mes: el día 6 cambiamos la plantilla de la
newsletter y el día 20 activamos un flujo para quien descarga
la guía de precios. Plan de octubre: probar newsletter con un
solo enlace. Ciclo de venta de unos cuatro meses. Lo lee
dirección comercial.
```

Devuelve la lectura del periodo, las notas de medición (por ejemplo, si el filtrado de robots cambia la lectura de los clics), la tabla de salud de la base, las tablas de campañas y flujos con su comparación contra la mediana, la aportación al pipeline en sus tres bloques, las causas con su etiqueta, el resultado de la prueba de la newsletter con un solo enlace y el plan de diciembre con fechas de revisión. Con un flujo activado el día 20, la skill avisaría de que diez días no bastan para juzgarlo.

## Cuándo no usarla

Si lo que necesitas es entender a fondo por qué un envío concreto funcionó o no, usa el [análisis de resultados de campañas](/skills/analisis-resultados-campanas): esta skill mira el mes entero y se queda en una frase por envío. Si el problema de fondo es que los correos no llegan, el informe llega tarde: primero toca la entregabilidad.

Con bases pequeñas o pocos envíos al mes, casi todas las variaciones saldrán como no concluyentes y conviene leerlo por trimestres. Y si el CRM no guarda el origen de los leads ni la actividad de email de los contactos, la parte de pipeline se quedará vacía: arregla antes la integración y el etiquetado.
