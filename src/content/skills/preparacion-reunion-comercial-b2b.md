---
title: "Preparar una reunión comercial B2B: la skill que monta el dossier"
description: "Cómo preparar una reunión comercial B2B con IA: una skill que convierte la web del prospecto, su LinkedIn y tus notas en un dossier con hipótesis y preguntas."
nombre: "Preparación de reunión comercial B2B"
tema: ventas
pubDate: 2026-12-01
necesita:
  - "La web del prospecto y quién asiste"
  - "El correo de agenda o la invitación"
  - "Los perfiles de LinkedIn de los asistentes"
  - "Las notas previas del CRM, si hay"
  - "Qué vendes, a qué precio y cuál es tu siguiente paso"
entrega: "Un dossier de una cara: objetivo de la reunión, contexto de la cuenta con sus fuentes, mapa de asistentes y su papel en la decisión, hipótesis de dolor con la pregunta que las confirma, el guion de preguntas, objeciones esperadas y qué registrar al salir."
herramientas: ["Web del prospecto", "LinkedIn", "CRM", "Correo de agenda"]
preguntas:
  - p: "¿Cuánto se tarda en preparar una reunión con esta skill?"
    r: "Lo que tardes en reunir las fuentes y pegarlas: la web, el correo de agenda, los perfiles de los asistentes y tus notas. El dossier sale en una pasada y está pensado para leerse en cinco minutos antes de entrar."
  - p: "¿Sirve si solo tengo el nombre de la empresa y el cargo de quien asiste?"
    r: "Sí, pero el dossier sale más corto y con menos hipótesis. Con poca información la skill compensa con preguntas y marca claramente qué no se pudo comprobar, en lugar de rellenar huecos a ojo."
  - p: "¿Puede investigar al prospecto por su cuenta?"
    r: "Depende del asistente que uses. Si tiene acceso a la web, puede leer las páginas; si no, le pegas el texto de la home, de precios y del perfil de LinkedIn. En ambos casos cada dato del dossier lleva su fuente."
  - p: "¿Vale para una demo o solo para una primera llamada?"
    r: "Vale para las dos, y lo primero que hace es distinguirlas. Una reunión de descubrimiento se prepara con preguntas y una demo se prepara con el caso concreto del prospecto, así que el dossier cambia según el tipo que le digas."
---

Esta skill prepara una reunión comercial B2B a partir de lo que ya tienes a mano: la web del prospecto, el perfil de LinkedIn de quien asiste, el correo de agenda y tus notas previas. Devuelve un dossier de una cara con el objetivo de la reunión, el contexto de la cuenta, un mapa de los asistentes y su papel en la decisión, las hipótesis de dolor con la evidencia que las sostiene y el guion de preguntas que las confirma o las tumba.

Compensa cuando tienes tres o cuatro reuniones a la semana y la preparación real son los dos minutos entre llamada y llamada, o cuando el equipo entra a las reuniones con niveles de preparación muy distintos según quién las lleve.

## Para qué sirve

La primera reunión se gana o se pierde en los diez primeros minutos, y casi siempre por lo mismo: el comercial llega sin saber a qué se dedica exactamente la empresa, pregunta cosas que están escritas en la home y acaba presentando producto a alguien que todavía no ha dicho qué le duele. La reunión termina en un cordial "mándame información" que no va a ninguna parte.

Hecho a mano, la preparación se convierte en abrir la web, mirar el titular de LinkedIn y confiar en la improvisación. Lo que falla no es la falta de datos, es que nadie decide antes qué quiere sacar de la reunión ni qué respuesta sería motivo para no seguir adelante. Sin ese criterio, cualquier conversación agradable parece un avance.

Con un prompt suelto el resultado tiene otro problema: el modelo rellena los huecos. Te dice que la empresa factura una cifra, que usa tal herramienta o que tiene un problema de escalado, sin que eso esté escrito en ningún sitio. Y una suposición inventada que sueltas en la reunión cuesta más que no haberte preparado.

## Cómo trabaja

Primero clasifica la reunión, porque un descubrimiento y una demo no se preparan igual, y fija el objetivo como un compromiso que depende del prospecto, no de ti: una fecha, una persona nueva en la siguiente sesión, un dato que te tienen que pasar.

Después lee el correo de agenda como una fuente más. Quién convoca, a quién ha copiado, qué palabras usa para nombrar el problema y qué pide ver son señales que cambian la conversación antes de mirar nada más.

Con eso va a la web y a LinkedIn buscando lo que importa: cómo gana dinero la empresa, qué se está moviendo, qué vacantes tiene abiertas, cuánto lleva el asistente en su puesto y qué papel juega en la decisión. Cada dato queda marcado con su fuente, y lo que es deducción se marca como deducción.

Solo entonces formula las hipótesis de dolor, tres como máximo, cada una con la evidencia que la sostiene y la pregunta exacta que la confirma o la tumba. Ese orden es el que evita el error de fondo: las hipótesis se preguntan, no se afirman. Cierra con las objeciones probables, los riesgos de la reunión, la apertura redactada y los campos del CRM que hay que rellenar al salir.

## Un ejemplo

```text
Usa la skill de preparación de reunión comercial B2B.

Prospecto: una empresa de distribución de material eléctrico,
web y perfil de LinkedIn abajo. Asisten su director de
operaciones y una persona de sistemas.

Te pego el correo de agenda: nos escribieron desde el formulario
pidiendo "ver cómo funciona" y han puesto 30 minutos.

Nosotros vendemos software de gestión de almacén, de 15.000 a
40.000 euros al año. Nuestro siguiente paso habitual es una
sesión técnica con quien lleva sistemas.

Notas previas: en el formulario pusieron que tienen tres
almacenes y que van con hojas de cálculo.
```

Lo que devuelve es el dossier completo: objetivo y mínimo aceptable, el contexto de la cuenta con sus fuentes, la tabla de asistentes con su papel en la decisión, las hipótesis de dolor con su pregunta de verificación, el guion de preguntas ordenado por si la reunión se acorta, las objeciones esperadas con respuesta y lo que hay que registrar después.

## Cuándo no usarla

No sustituye a la prospección. Si las reuniones que entran en tu agenda son de empresas que no te van a comprar nunca, el problema está antes, en [cómo construyes la lista](/blog/lista-prospeccion-con-senales) y en si tienes claro [a quién le vendes](/skills/definir-icp-b2b).

No sirve para reuniones internas, entrevistas ni renovaciones con clientes actuales, donde el contexto ya lo tienes y lo que hace falta es otra cosa.

No decide si la oportunidad es buena. Prepara preguntas; la calificación la dan las respuestas del prospecto, no el dossier.

Y no promete reuniones ganadas. Entrega la preparación y lo que hay que registrar al salir, que es la parte que luego alimenta [los KPIs de ventas](/blog/kpis-ventas-b2b) que de verdad importan.
