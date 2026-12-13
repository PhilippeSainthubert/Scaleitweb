---
title: "Cómo gestionar varios influencers a la vez: skill de onboarding"
description: "Skill que monta el alta de cada creador y el seguimiento de la campaña: materiales, aprobaciones, plazos de revisión y recordatorios por entregable."
nombre: "Onboarding y seguimiento de creadores"
tema: influencers
pubDate: 2026-12-13
necesita:
  - "Lista de creadores con sus entregables"
  - "Fecha de publicación de cada pieza"
  - "Rondas, plazos y pago pactados"
  - "Quién aprueba en la marca"
  - "Herramienta de seguimiento y canal con los creadores"
entrega: "Un calendario por entregable calculado hacia atrás desde la publicación, el paquete de alta de cada creador con su email de bienvenida, el flujo de aprobaciones por estados, la tabla de recordatorios y las columnas del tracker."
herramientas: ["Gestor de tareas", "Hoja de cálculo", "Email"]
preguntas:
  - p: "¿Cómo se gestionan varios influencers a la vez sin perder fechas?"
    r: "Siguiendo cada entregable por separado, con un identificador fijo, y calculando las fechas hacia atrás desde la publicación. Así se ve con días de antelación qué pieza va justa y quién tiene que actuar, en vez de enterarse el día que debía salir."
  - p: "¿Cuántas rondas de revisión hay que dar a un creador?"
    r: "Las que estén en el acuerdo. Si no se pactaron, la skill propone un número y lo marca como pendiente de acordar, porque una ronda que el creador no ha aceptado es una fuente segura de conflicto."
  - p: "¿Sirve una hoja de cálculo o hace falta una herramienta de gestión de influencers?"
    r: "Para una campaña con pocas decenas de entregables, una hoja de cálculo o un gestor de tareas bien montados suelen bastar. La skill entrega las columnas y los estados para cualquiera de los dos."
---

Esta skill responde a cómo gestionar varios influencers a la vez sin que se pierdan fechas ni aprobaciones: monta el paquete de alta de cada creador y un sistema de seguimiento por entregable, con plazos de revisión y recordatorios. Compensa en cuanto una campaña pasa de dos o tres creadores, cuando ya no cabe en la cabeza de una persona quién ha mandado qué y qué está pendiente de aprobar.

Parte de que los creadores ya están elegidos y el acuerdo cerrado. Lo que hace es convertir esa lista en un calendario que se cumple, un flujo de aprobaciones con reglas claras y avisos que llegan antes del problema, no después.

## Para qué sirve

Gestionar creadores a mano suele fallar en los mismos sitios. El seguimiento se hace por persona y no por pieza, y "el vídeo de Ana" acaba refiriéndose a tres versiones distintas. Las fechas se ponen hacia delante desde el día del alta, y nadie ve que la última ronda de cambios cae el mismo día de la publicación. Tres personas de la marca comentan el borrador por canales distintos, el creador recibe instrucciones contradictorias y se gasta una ronda extra. Y el cuello de botella no es el creador, sino la persona de la marca que recibe ocho borradores el mismo día.

Con un prompt suelto sale una plantilla genérica de seguimiento que no conoce tus fechas ni tu acuerdo, y que no avisa de que la campaña, tal como está, no cabe en el calendario.

## Cómo trabaja

La skill sigue siete pasos:

1. Crea un registro por entregable, con un identificador fijo que se usa en el tracker, en los emails y en los archivos.
2. Calcula el calendario hacia atrás desde cada publicación: aprobación final, rondas de cambios, primer borrador, guion y material recibido. Si una fecha cae en el pasado, lo dice y propone opciones.
3. Cuenta cuántas piezas tiene que revisar cada aprobador por día y escalona las entregas si se acumulan.
4. Prepara el paquete de alta de cada creador: email de bienvenida, lo que la marca envía y lo que necesita recibir antes de empezar.
5. Define el flujo de aprobaciones por estados, con un solo interlocutor que consolida los comentarios y la diferencia entre cambio obligatorio y sugerencia.
6. Genera los recordatorios de cada entregable, para el creador, para quien aprueba y después de publicar.
7. Monta las columnas del tracker con un semáforo por fecha.

El orden es deliberado: sin entregables bien definidos no se pueden calcular fechas, y sin fechas no hay recordatorios. Los plazos que no vienen del acuerdo se marcan como propuesta para que no se den por pactados.

Para el contenido de lo que entrega cada creador, usa antes el [brief para creador de UGC](/skills/brief-creador-ugc). Si las condiciones de rondas y plazos aún no están por escrito, conviene cerrarlas con el [contrato de colaboración con influencer](/skills/contrato-colaboracion-influencer) antes de lanzar el alta.

## Un ejemplo

```text
Usa la skill de onboarding y seguimiento de creadores.

Campaña de lanzamiento con 5 creadores: 3 en LinkedIn (un post
y un vídeo cada uno) y 2 en Instagram (un reel y tres stories).
Las publicaciones van del 12 al 23 de febrero; adjunto la tabla
con la fecha de cada pieza.

El acuerdo incluye dos rondas de revisión y pago a 30 días tras
la publicación. Aprueba marketing y, en las piezas que hablan de
resultados, también legal. Seguimiento en una hoja de cálculo y
contacto por email. Enviamos acceso de prueba, no producto físico.
```

La skill devolvería primero un resumen con el número de entregables y los conflictos que detecta, por ejemplo si legal tiene que revisar varias piezas en la misma semana o si algún borrador debería haberse entregado antes de dar el acceso de prueba. Después, la tabla de calendario por entregable con su margen en días, un email de bienvenida por creador con su calendario dentro, los estados del flujo con su responsable, la tabla de recordatorios con su texto y la lista de lo que falta confirmar.

## Cuándo no usarla

Si todavía estás eligiendo a quién contratar, esta skill llega tarde: primero toca decidir los creadores y cerrar condiciones. Tampoco mide resultados; para saber qué creador rindió, está el [informe de resultados por creador](/skills/medicion-resultados-campana-creadores).

Con un solo creador y una sola pieza, el sistema completo sobra: basta con un calendario hacia atrás y un recordatorio. Y no sustituye la revisión legal del aviso de publicidad ni de las afirmaciones sobre el producto: la skill indica dónde hace falta, pero no la hace.
