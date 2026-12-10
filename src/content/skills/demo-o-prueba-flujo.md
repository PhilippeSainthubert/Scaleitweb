---
title: "Cómo mejorar el flujo de solicitud de demo: la skill"
description: "Skill que revisa el recorrido del botón de demo a la reunión agendada: pasos que sobran, cualificación mal colocada y caídas en el agendado."
nombre: "Flujo de solicitud de demo o prueba"
tema: cro
pubDate: 2026-12-10
necesita:
  - "El recorrido actual, paso a paso"
  - "Los datos de agendado de un periodo"
  - "El formulario de cualificación con sus campos"
  - "Qué vendes, a quién y si es demo o prueba"
entrega: "El diagnóstico del recorrido con la caída por paso y los hallazgos clasificados, el formulario revisado campo a campo, el flujo nuevo con su ruta por tipo de lead y el plan de cambios priorizado."
herramientas: ["Formulario web", "Herramienta de agenda", "CRM", "Analítica web"]
preguntas:
  - p: "¿Dónde hay que poner las preguntas de cualificación en un formulario de demo?"
    r: "Antes de la agenda solo las que cambian lo que pasa después, como a quién se asigna o si la persona va a demo o a otra opción. Lo que solo ayuda a preparar la reunión puede preguntarse después de reservar o deducirse de otros datos."
  - p: "¿Por qué la gente envía el formulario de demo y luego no reserva hueco?"
    r: "Suele haber un hueco entre los dos pasos: la agenda no aparece en la misma pantalla, llega por email o vuelve a pedir datos. La skill lo localiza con tus números y tu recorrido, y marca como hipótesis lo que no pueda confirmar con datos."
  - p: "¿Sirve si no tengo datos de cada paso?"
    r: "Sirve como revisión del recorrido, pero no como diagnóstico. Sin datos, la skill marca cada hallazgo como hipótesis y te dice qué medir para poder confirmarlo."
---

Esta skill revisa el flujo de solicitud de demo desde que alguien pulsa el botón hasta que la reunión se celebra, y lo rediseña para que se pierda menos gente por el camino. Para mejorar ese flujo cruza tres cosas: el recorrido tal como es hoy, tus datos de agendado y tu formulario de cualificación, y con eso señala los pasos que sobran, las preguntas que están donde no toca y los huecos entre el formulario y la agenda.

Compensa cuando tienes tráfico que pide demo o prueba y la sensación de que llegan menos reuniones de las que deberían, o cuando ventas se queja de que las que llegan no sirven. Sirve igual para demos con un comercial que para pruebas gratuitas con llamada opcional.

## Para qué sirve

El tramo entre el clic y la reunión es corto, y por eso nadie lo mira entero. Marketing mira la landing y el formulario, ventas mira las reuniones que le caen, y en medio quedan cosas que no son de nadie: la pantalla de gracias que dice "te contactaremos" y nadie contacta en dos días, la herramienta de agenda que vuelve a pedir el nombre y el email, la reunión reservada para dentro de tres semanas a la que ya no se presenta nadie.

Cuando se arregla a mano, lo habitual es tocar una sola pieza según quién se queje. Si faltan reuniones, se quitan campos del formulario. Si sobran reuniones malas, se añaden. Las dos decisiones se toman sin saber dónde se cae la gente de verdad, y a menudo la segunda deshace lo que arregló la primera.

Con un prompt suelto suele salir una lista de buenas prácticas genéricas sobre formularios cortos y botones claros, sin mirar tus números ni tu proceso. Lo que falta es el orden: primero ver el recorrido real con sus esperas, luego medir la caída por paso, y solo entonces decidir qué quitar y dónde poner cada pregunta.

## Cómo trabaja

Empieza reconstruyendo el recorrido como una lista de pasos, uno por cada cosa que tiene que hacer el lead o que tiene que pasar en el sistema, con quién actúa en cada uno y cuánto se espera hasta el siguiente. Ahí aparecen los puntos de caída que no salen en ningún informe, como las esperas en las que el lead depende de que otra persona le escriba.

Después calcula la caída de cada paso al siguiente con tus datos y la ordena por personas perdidas, no por porcentaje. Cada patrón apunta a una causa distinta: si la gente se cae entre el envío y la reserva, el problema está en cómo se llega a la agenda; si se cae entre la reserva y la reunión, en la espera y los recordatorios; si las reuniones celebradas no sirven, en la cualificación.

Con eso revisa cada paso preguntando qué pasaría si se quitara, y clasifica cada pregunta del formulario en tres grupos: las que deciden la ruta del lead, las que solo preparan la reunión y las que no se usan. Las primeras se quedan antes de la agenda; las segundas pasan a después de reservar; las terceras se quitan. Si te interesa el detalle de cada campo, la skill para [optimizar el formulario de captación](/skills/optimizar-formulario-captacion) entra más a fondo en etiquetas, errores y lógica condicional.

Al final diseña el flujo nuevo con una ruta por tipo de lead, de modo que quien no encaja también reciba algo útil, y prioriza los cambios con la métrica que debería moverse en cada uno. El orden importa porque cada paso necesita el anterior: no se puede decidir qué pregunta mover sin saber en qué tramo se pierde la gente.

## Un ejemplo

```text
Usa la skill de flujo de solicitud de demo o prueba.

Vendemos un software de control horario a empresas de 50 a 500
empleados. La acción principal es una demo de 30 minutos con ventas.

Recorrido: botón "Pedir demo" en la home y en precios. Formulario de
8 campos (nombre, email, teléfono, empresa, empleados, sector, cargo,
cómo nos conociste). Al enviar, pantalla de gracias. El comercial
manda un email con su enlace de agenda en las siguientes 24-48 horas.

Datos del último trimestre (te pego el export de GA4 y del CRM):
clics en el botón, formularios enviados, reuniones reservadas,
reuniones celebradas y oportunidades creadas.

Ventas dice que un tercio de las demos son empresas demasiado
pequeñas. Tienen hueco para unas 25 demos por semana.
```

Devuelve un veredicto corto con el tramo donde más gente se pierde y el primer cambio que haría, la tabla del recorrido con la caída por paso, los hallazgos clasificados por tipo y gravedad, el formulario revisado campo a campo con dónde va cada pregunta, el flujo nuevo con la ruta para empresas que encajan y para las que no, y el plan de cambios con cómo medir cada uno. Lo que no se pueda confirmar con tus números aparece marcado como hipótesis.

## Cuándo no usarla

No sirve para recuperar a quien ya se cayó. Si lo que necesitas son los avisos para formularios a medias, reservas sin cerrar o reuniones a las que nadie se presentó, eso lo hace el [flujo de formularios y demos sin cerrar](/skills/flujo-carritos-demos-abandonadas), y conviene montarlo después de arreglar el recorrido.

Tampoco decide a qué comercial va cada lead ni cómo se reparte la carga del equipo. El flujo nuevo marca dónde hace falta esa regla, pero el diseño del reparto es trabajo de las [reglas de enrutamiento de leads](/skills/reglas-enrutamiento-leads).

Si el problema está antes del botón, porque casi nadie llega a pulsarlo, esta skill no lo va a encontrar: mira primero la página.

Y con muy pocas solicitudes al mes los porcentajes por paso no dicen gran cosa. En ese caso la skill sigue siendo útil como revisión del recorrido, pero no tomes sus caídas como un diagnóstico firme.
