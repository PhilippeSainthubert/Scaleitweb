---
title: "Campos obligatorios por etapa del pipeline: skill para activarlos"
description: "Skill que mide si tus campos obligatorios por etapa se rellenan de verdad, ajusta los que se esquivan y prepara bloqueo, mensajes y activación."
nombre: "Campos obligatorios por etapa: relleno y bloqueo"
tema: crm
pubDate: 2026-12-14
necesita:
  - "Las etapas actuales con su criterio de salida"
  - "La lista de obligatorios por etapa, activos o propuestos"
  - "Una muestra de 50 a 300 oportunidades con esos campos"
  - "Qué CRM usáis y quién trabaja cada tramo"
entrega: "El diagnóstico de cada obligatorio (funciona, se esquiva, llega tarde, sobra) con su prueba en los datos y la tabla lista para configurar con responsable, valores válidos y mensaje de bloqueo. Incluye el plan para activarla sin atascar las oportunidades abiertas."
herramientas: ["Export de oportunidades", "Configuración de etapas", "HubSpot", "Pipedrive"]
preguntas:
  - p: "¿Por qué los comerciales rellenan los campos obligatorios con cualquier cosa?"
    r: "Casi siempre porque se les pide el dato antes de tenerlo o porque nadie lo usa después. La skill lo distingue midiendo el relleno efectivo frente al nominal y mueve la exigencia al momento en que el dato existe."
  - p: "¿Es mejor exigir el campo al entrar en la etapa o al salir?"
    r: "Al salir. El dato se pide cuando el comercial ya ha tenido la reunión que se lo da, y el criterio de salida queda respaldado por algo que cualquiera puede comprobar en el CRM."
  - p: "¿La skill decide qué campos tiene que haber en cada etapa?"
    r: "No. Parte de una lista que ya existe, en el CRM o en un documento, y comprueba si funciona. Si un criterio de salida no tiene campo que lo respalde, lo señala como hueco para resolverlo en el diseño."
  - p: "¿La skill configura los campos en HubSpot o Pipedrive?"
    r: "No. Entrega la tabla y el plan de activación, y te dice qué comprobar en la documentación de tu CRM, por ejemplo si la obligatoriedad aplica también a importaciones y automatizaciones. La configuración la hace una persona."
---

Esta skill comprueba si los campos obligatorios por etapa del pipeline que ya tienes se rellenan con datos reales y en el momento previsto, ajusta los que fallan y te devuelve la plantilla lista para configurar: campo, etapa, criterio de salida, responsable, valores válidos y mensaje de bloqueo. No decide desde cero qué campos tiene que haber: parte de tu lista actual y de una muestra de tus oportunidades para ver qué reglas funcionan y cuáles solo producen datos de relleno.

Compensa cuando ya tienes obligatorios puestos y aun así el forecast sale con importes repetidos y fechas de cierre por defecto, cuando acabas de definir etapas y campos y te falta activarlos sin atascar el pipeline, o cuando cada comercial deja la ficha de una manera distinta.

## Para qué sirve

Decidir qué campos exigir en cada etapa es la parte fácil. Lo que suele fallar es lo de después: el campo se marca como obligatorio y el CRM se llena de "N/A", de ceros y del mismo importe redondo en todas las filas. Sobre el papel el relleno es del cien por cien; en la práctica el dato no existe. Es uno de los [síntomas de que el CRM está frenando las ventas](/blog/senales-crm-frena-ventas).

Hecho a mano, la reacción habitual es endurecer el bloqueo, que solo produce valores inventados con mejor aspecto. Con un prompt suelto sale una lista genérica de obligatorios, sin mirar qué se rellena hoy, quién tiene el dato ni qué ve el comercial cuando el CRM le frena.

## Cómo trabaja

Primero comprueba que hay algo que activar: cada obligatorio tiene que estar atado a una etapa con un criterio de salida que se pueda responder con sí o no. Las etapas que no lo tienen se marcan y no reciben bloqueos.

Después mide dos cosas por campo y etapa: el relleno nominal, que es que haya algo escrito, y el efectivo, que es que ese algo informe. Los "N/A", los ceros, los valores por defecto y los importes repetidos cuentan como vacíos. La distancia entre los dos números dice dónde se está esquivando la regla.

Con eso clasifica cada obligatorio con su prueba en los datos: funciona, se esquiva, llega tarde, no se sabe en ese momento, es un problema de hábito de algunos comerciales o sobra. Cada clase tiene su ajuste: lista cerrada o validación, mover la exigencia a la etapa donde el dato aparece, hacerlo condicional, dejarlo en el informe de incumplimientos o retirarlo. Luego escribe el mensaje de bloqueo de cada uno.

Termina con la activación: cuántas oportunidades abiertas se quedarían atascadas, qué vías de entrada (importaciones, integraciones, automatizaciones) hay que revisar, cómo pasar de aviso a bloqueo y cuándo repetir la medición. El orden va de medir a ajustar y de ajustar a bloquear, para no endurecer reglas que nadie puede cumplir.

## Un ejemplo

```text
Usa la skill de campos obligatorios por etapa del pipeline.

Usamos Pipedrive con un solo pipeline. Etapas: Cualificada,
Reunión de diagnóstico, Propuesta, Negociación, Ganada, Perdida.
El SDR crea la oportunidad y el comercial la lleva desde el
diagnóstico. Preventa aporta el alcance técnico en Propuesta.

Hoy son obligatorios el importe y la fecha de cierre al crear,
y el motivo de pérdida al perder. Adjunto 180 oportunidades de
los últimos 12 meses con todos los campos. Casi todas tienen el
mismo importe y queremos saber qué ajustar antes de bloquear más.
```

Devuelve el diagnóstico de las etapas, la matriz de relleno nominal y efectivo con su muestra, la clase de cada obligatorio con la prueba que la sostiene, la tabla de configuración con lo que cambia respecto a hoy y su mensaje de bloqueo, los huecos que quedan por decidir, la deuda de oportunidades abiertas por propietario y los puntos que hay que comprobar en el CRM antes de activar nada.

## Cuándo no usarla

Si lo que está mal son las propias etapas, o todavía no has decidido qué campos exigir en cada una, empieza por la [skill de rediseño de etapas del pipeline](/skills/diseno-etapas-pipeline-b2b). Si necesitas documentar todos los campos del CRM, de contacto, empresa y oportunidad, con su gobierno completo, el trabajo es el del [diccionario de datos del CRM](/skills/diccionario-datos-crm). Esta skill va después de cualquiera de las dos: comprueba y pone en marcha lo que ellas definen. Y si el problema es un pipeline lleno de oportunidades muertas, los obligatorios no lo arreglan: hace falta una limpieza antes.

Tampoco sustituye a comprobar cómo funciona tu CRM. La skill no afirma qué permite cada plataforma ni en qué plan: te dice qué mirar en su documentación.
