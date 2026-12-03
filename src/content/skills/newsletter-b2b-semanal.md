---
title: "Cómo escribir una newsletter B2B con IA: skill de edición semanal"
description: "Convierte los enlaces, notas y aprendizajes de la semana en una edición de newsletter B2B con gancho, una idea central y un cierre con acción."
nombre: "Newsletter B2B desde material disperso"
tema: contenido
pubDate: 2026-12-03
necesita:
  - "El material de la semana en crudo: enlaces, notas y aprendizajes"
  - "A quién llega la newsletter y qué hace esa persona"
  - "La promesa de la newsletter y su frecuencia"
  - "Qué quieres que pase con este envío"
  - "Métricas de ediciones anteriores, si las tienes"
entrega: "Una edición completa lista para pegar en tu plataforma de email: tres asuntos con preencabezado, gancho, una idea central desarrollada, los enlaces que sobreviven comentados y un cierre con una sola acción, más el banco con el material que no entró."
herramientas: ["Notas de la semana", "Enlaces guardados", "Export de tu plataforma de email", "Transcripciones y notas de llamadas"]
preguntas:
  - p: "¿Cómo escribo una newsletter B2B con IA sin que suene a IA?"
    r: "Dándole material propio y no solo un tema. La skill parte de tus notas, tus llamadas y lo que has visto esta semana, obliga a elegir una tesis discutible y marca lo que es opinión tuya, que es justo lo que un texto genérico no tiene."
  - p: "¿Qué pasa si esta semana no tengo gran cosa?"
    r: "La skill lo dice en lugar de rellenar con enlaces. Si del material no sale una idea que cambie alguna decisión del lector, te propone qué capturar durante la semana para tenerla en la siguiente edición."
  - p: "¿Puede leer los enlaces que le paso?"
    r: "Depende del asistente y de la web. Si no puede abrir un enlace, no lo resume: lo trata como titular más lo que tú le cuentas y lo deja marcado para que lo compruebes antes de enviar."
  - p: "¿Sirve para una newsletter de varias secciones fijas?"
    r: "Sí. Si le pasas tu estructura habitual, la respeta y coloca el material en cada sección. La estructura por defecto solo se aplica cuando no tienes una propia."
---

Esta skill convierte el montón de enlaces, notas y aprendizajes que has ido guardando durante la semana en una edición de newsletter lista para pegar en tu plataforma de email, con asunto, gancho, una sola idea central y un cierre con acción. El trabajo que hace no es redactar bonito: es decidir de qué va el envío, qué material lo sostiene y qué se queda fuera.

Compensa cuando tienes material de sobra y aun así llegas al día de enviar sin saber qué contar, o cuando las ediciones te salen siempre como una recopilación de cosas que viste.

## Para qué sirve

El problema de una newsletter semanal rara vez es la falta de material. Es que el material está disperso y sin jerarquía: catorce enlaces guardados, tres notas de llamadas, una frase que te dijo un cliente y dos cosas que aprendiste peleándote con una herramienta. Todo mezclado parece una edición, y no lo es.

Hecho a mano sale casi siempre lo mismo: un email que enumera. Cinco bloques sin relación entre sí, cada uno con dos líneas de resumen y un enlace, y un "cualquier duda, nos escribes" al final. Se lee en diagonal, no deja nada y el mes siguiente nadie recuerda una sola edición.

Con un prompt suelto aparecen dos fallos más. El primero es que el asistente resume enlaces que no ha abierto, y acabas enviando afirmaciones que no puedes defender. El segundo es el texto intercambiable: párrafos correctos sobre el tema del que todos hablan, sin una sola observación que solo tú puedas firmar, que es exactamente lo que hace que una newsletter B2B se abra la semana siguiente.

## Cómo trabaja

Primero vacía el material y etiqueta cada pieza: observación propia, dato con fuente, enlace ajeno, frase de cliente, nota de empresa, opinión sin prueba. Ese orden importa porque ahí se ve de golpe lo que sostiene un argumento y lo que solo ocupa sitio. Si de una pieza no sabes escribir qué implica para quien lee, no entra.

Luego obliga a elegir una sola idea central, formulada como tesis discutible, entre tres candidatas que se puntúan por material propio, por si cambian alguna decisión y por si caben enteras en un email. Todo lo demás va a un banco fechado, no a la papelera: la mitad del material de esta semana es la edición de dentro de tres semanas.

Después separa lo comprobado de lo supuesto, afirmación por afirmación, y solo entonces escribe el gancho, que son tres piezas que se leen juntas en la bandeja: asunto, preencabezado y las dos primeras líneas. El cuerpo se monta alrededor de la idea, con un apartado para el matiz (cuándo esto no aplica) y un máximo de tres enlaces comentados. Cierra con una única acción concreta, derivada de la idea y no del calendario comercial.

Es trabajo de edición, no de planificación: si lo que necesitas es decidir los temas del trimestre entero, eso lo hace el [calendario editorial de newsletter](/skills/calendario-newsletter-b2b). Los asuntos los entrega como tres opciones con el recomendado marcado, y si quieres probarlos en serio está la skill de [asuntos de email y test A/B](/skills/asuntos-email-ab-test).

## Un ejemplo

```text
Usa la skill de newsletter B2B desde material disperso.

Newsletter semanal para responsables de operaciones de
empresas logísticas. Vendemos software de planificación de
rutas. Objetivo de este envío: que respondan.

Material de la semana:
- Enlace al informe anual de un fabricante de furgonetas.
- Nota de una llamada: un cliente lleva dos años con rutas
  en Excel y las rehace cada lunes a mano.
- Aprendizaje: dos clientes han pedido lo mismo esta semana,
  ver el coste por ruta y no solo los kilómetros.
- Enlace a un post de LinkedIn de un competidor.
- Dos capturas de un grupo del sector quejándose de las ETA.
```

Lo que devuelve es la tesis que sale de ese material, tres asuntos con su preencabezado, la edición completa en texto plano con el gancho, el desarrollo y el cierre, el mapa de qué bloque sale de qué pieza, el banco con lo que no entró y la lista de lo que tienes que comprobar antes de darle a enviar.

## Cuándo no usarla

Si no hay material propio, no la uses. Con cuatro enlaces ajenos y ninguna observación tuya, lo que sale es un resumen de prensa, y para eso el lector ya tiene otras fuentes.

Tampoco encaja para emails automáticos que se disparan por comportamiento, ni para convertir un artículo largo en varias piezas de canal, que es otra tarea distinta: eso es [repurposing](/skills/repurposing-articulo-a-multicanal). Y no sustituye la decisión editorial de fondo: si todavía no sabes qué promete tu newsletter ni a quién, la edición semanal sale ordenada pero sigue sin dirección.
