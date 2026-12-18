---
title: "Política de uso de IA en la empresa: skill para redactarla"
description: "Skill que redacta la política de uso de IA de tu equipo: qué datos se pegan en cada herramienta, usos vetados, aprobaciones y etiquetado."
nombre: "Política de uso de IA para el equipo"
tema: agentes
pubDate: 2026-12-18
necesita:
  - "Qué hace la empresa, tamaño del equipo, país y sector"
  - "Herramientas de IA en uso, también las no aprobadas"
  - "Plan, tipo de cuenta y términos de uso de datos de cada una"
  - "Tipos de datos que maneja cada equipo"
  - "Quién aprueba herramientas y quién lleva protección de datos"
entrega: "La política de uso de IA del equipo: resumen de una página, inventario de herramientas con su nivel, niveles de datos con ejemplos, matriz de qué se puede pegar en cada herramienta, usos prohibidos, circuitos de aprobación, etiquetado del contenido generado y protocolo de incidentes, con los pendientes legales señalados."
herramientas: ["Inventario de herramientas de IA", "Términos y contratos de cada herramienta", "RGPD", "Plantilla de política"]
preguntas:
  - p: "¿Qué debe incluir una política de uso de IA en una empresa?"
    r: "Como mínimo, qué herramientas están aprobadas y con qué datos, qué usos están prohibidos, quién revisa lo que sale hacia fuera, cómo se pide una herramienta nueva, cómo se marca el contenido generado y qué hacer si alguien pega lo que no debía. Todo con un responsable con nombre."
  - p: "¿Se pueden pegar datos de clientes en ChatGPT o en otro asistente?"
    r: "Depende del plan, de la cuenta y del contrato de esa herramienta, no de la marca. La skill no lo supone: clasifica cada herramienta con sus condiciones reales y, si no las tienes por escrito, la trata como si no admitiera datos personales hasta que alguien lo compruebe."
  - p: "¿Sustituye esta política a la revisión de un abogado?"
    r: "No. Ordena las decisiones de negocio y deja señaladas las filas que tocan protección de datos, decisiones automatizadas sobre personas o contenido que pueda pasar por real, para que las revise un profesional. No cita artículos ni plazos legales como si estuvieran cerrados."
---

Esta skill redacta la política de uso de inteligencia artificial de tu empresa a partir de las herramientas que tu equipo usa de verdad y de los datos que maneja. Deja escrito qué se puede pegar en cada chat y qué no, qué usos están vetados, quién aprueba una herramienta nueva y cómo se marca lo que genera la IA.

Compensa cuando el uso de IA ya va por delante de las normas: cada persona usa su asistente favorito, alguien instaló una extensión que lee el correo y nadie sabe si el export del CRM que se pegó ayer acabó donde no debía. También cuando un cliente o un comité pregunta por escrito cómo usáis la IA con su información.

## Para qué sirve

El problema no es que el equipo use IA, es que la usa sin saber qué herramienta admite qué datos. Y esa respuesta no depende de la marca, depende del plan contratado, del tipo de cuenta y de lo que dicen sus condiciones sobre entrenamiento, conservación y tratamiento de datos personales. La versión gratuita con la cuenta personal y la versión de empresa con contrato pueden llamarse igual y no tener nada que ver.

Hecho a mano o con un prompt suelto sale casi siempre lo mismo: una lista de buenas intenciones del tipo "no compartas información sensible" y "revisa siempre los resultados". Suena bien y no decide nada. Nadie sabe si una transcripción de llamada es información sensible, ni quién revisa, ni qué pasa con las funciones de IA que vienen activadas dentro del CRM. Otro fallo habitual es redactarla solo con las herramientas aprobadas y olvidar las que ya se usan sin permiso, que son justo las que generan el riesgo. Y el tercero, prohibir sin dar alternativa: si la política solo dice que no, el uso no se para, se esconde.

## Cómo trabaja

Empieza por el inventario, porque una política sobre herramientas que nadie usa no protege nada. De cada herramienta anota plan, tipo de cuenta y cuatro condiciones: entrenamiento con tus datos, conservación, contrato de encargado del tratamiento y dónde se procesa. Cada dato lleva su fuente, y lo que no está comprobado queda "sin verificar" y se trata como la opción más restrictiva.

Después clasifica los datos en cuatro niveles (público, interno, confidencial y personal) con ejemplos sacados de tu negocio, no de una plantilla. Con los dos ejes ya puede construir la matriz que el equipo consulta de verdad: herramienta por nivel, con "sí", "sí, anonimizado" o "no". Lo que no aparece en la matriz es "no".

Sobre esa base fija los usos por consecuencia: lo que se permite, lo que necesita revisión humana antes de llegar a un cliente o a un sistema de la empresa, y lo que está prohibido sin aprobación expresa, como las decisiones sobre personas tomadas por la IA. Luego los circuitos de aprobación, el criterio de etiquetado del contenido generado, interno y externo, y el protocolo para cuando alguien pega lo que no debía.

Ese orden importa: las reglas de uso y de etiquetado solo se pueden escribir en concreto cuando ya sabes qué herramienta admite qué datos. Si se empieza por los usos, salen frases genéricas.

Si además tenéis agentes de IA hablando con clientes, sus límites son otro documento: los cubre la skill de [guardarrailes y políticas de un agente](/skills/guardarrailes-y-politicas-de-agente).

## Un ejemplo

```text
Usa la skill de política de uso de IA para el equipo.

Somos una consultora B2B de 25 personas en España.
Usamos un asistente de chat con plan de empresa, pero
varios comerciales usan la versión gratuita con su cuenta
personal. El CRM tiene funciones de IA activadas y el
equipo de proyectos graba y transcribe las reuniones con
clientes con una extensión.

Te paso los términos de uso del plan de empresa. Del resto
no tenemos nada por escrito.

Manejamos exports del CRM, transcripciones, propuestas con
precios y algunos contratos con cláusula de confidencialidad.
La política la firma la directora de operaciones.
```

Devuelve la política en una página para todo el equipo, el inventario con el nivel de cada herramienta (aquí, varias quedarían "sin verificar" hasta que alguien revise sus condiciones), los niveles de datos con ejemplos como la transcripción de una reunión o la propuesta con precios, la matriz de qué se puede pegar dónde, los usos con su revisor, los circuitos de aprobación, el criterio de etiquetado y el protocolo de incidentes. Al final, los pendientes: términos que faltan, puestos sin responsable y puntos que debe mirar un asesor legal.

## Cuándo no usarla

No es asesoramiento legal. Señala lo que toca protección de datos o normativa de IA, pero no lo interpreta ni lo da por cerrado. Si tu sector está regulado, te deja el documento ordenado para esa revisión, no te la ahorra.

No configura las herramientas ni comprueba que se cumpla lo escrito. Desactivar el entrenamiento, gestionar cuentas o bloquear extensiones es trabajo de sistemas.

Tampoco revisa la calidad de lo que genera la IA antes de publicarlo. Para eso está la skill de [control de calidad de salidas de IA](/skills/revision-de-salidas-antes-de-publicar). Y si lo que quieres es decidir qué tareas delegar a la IA, empieza por [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente).
