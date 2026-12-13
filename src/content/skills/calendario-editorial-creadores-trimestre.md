---
title: "Plantilla de calendario de contenido con influencers: skill de IA"
description: "Skill que convierte tus creadores, entregables y fechas de campaña en un calendario trimestral con borrador, revisión y publicación por pieza."
nombre: "Calendario editorial de creadores por trimestre"
tema: influencers
pubDate: 2026-12-13
necesita:
  - "Creadores contratados con canal y entregables"
  - "Trimestre y fechas clave de la campaña"
  - "Rondas y plazos de revisión pactados"
  - "Quién aprueba en la marca"
  - "Calendario propio de la marca, opcional"
entrega: "Una vista del trimestre por semana y canal, y un calendario por pieza con fechas de briefing, borrador, revisión, aprobación y publicación, margen, carga de revisión, riesgos y exportación para hoja de cálculo o calendario."
herramientas: ["Google Sheets", "Notion", "Google Calendar"]
preguntas:
  - p: "¿Qué columnas debe tener un calendario de contenido con influencers?"
    r: "Como mínimo, un identificador por pieza, creador, canal, formato, fecha de borrador, fin de revisión, aprobación final, publicación y estado. La skill añade el margen en días y si la fecha es fija o movible, que es lo que deja ver qué pieza va justa."
  - p: "¿Cuánto tiempo antes de publicar tiene que entregar el borrador un creador?"
    r: "Depende de las rondas y los plazos que hayas pactado. La skill calcula la fecha hacia atrás desde la publicación con esos plazos y, si no están pactados, propone unos y los marca como pendientes de acordar."
  - p: "¿Es mejor que todos los creadores publiquen el mismo día?"
    r: "Solo si es deliberado, por ejemplo el día de un lanzamiento. En el resto del trimestre la skill separa a los creadores que comparten canal o audiencia y guarda piezas para después del pico."
---

Esta skill te da una plantilla de calendario de contenido con influencers ya rellena: convierte la lista de creadores contratados, sus entregables y las fechas de tu campaña en un calendario trimestral con fecha de briefing, borrador, revisión, aprobación y publicación para cada pieza. Compensa en cuanto trabajas con varios creadores a la vez en un trimestre y necesitas ver, antes de empezar, si las fechas caben y qué semana va a reventar.

No elige a los creadores ni escribe sus guiones. Parte de que ya están contratados y de que sabes qué ha pactado cada uno, y se ocupa de que todo eso encaje en 13 semanas.

## Para qué sirve

Cuando el calendario de creadores se hace a mano, suele fallar en los mismos sitios. Se planifica por creador y no por pieza, y dos publicaciones del mismo creador acaban en la misma semana. Todas las piezas se agolpan alrededor del lanzamiento y luego hay un mes vacío, justo cuando en B2B la audiencia necesitaría volver a ver el tema. Las fechas se ponen hacia delante y nadie ve que el borrador tendría que haber llegado antes de que el creador recibiera el producto. Y la persona de la marca que revisa recibe seis borradores el mismo martes.

Un prompt suelto te devuelve una plantilla vacía o un reparto que parece ordenado pero no conoce tus rondas de revisión, tus festivos ni tus ventanas de contrato. No te avisa de que una fecha es imposible, porque no la ha calculado.

## Cómo trabaja

La skill sigue siete pasos:

1. Hace un inventario por pieza, con un identificador fijo que se usa en la hoja, en el calendario y en los archivos.
2. Dibuja el mapa del trimestre: hitos, semanas bloqueadas, ventanas contractuales y contenido propio de la marca, y divide el trimestre en fases.
3. Reparte las publicaciones con reglas claras: sin choques entre creadores del mismo canal, piezas de un mismo creador separadas y primero la que presenta el tema.
4. Calcula hacia atrás, en días hábiles, el briefing, la idea, el borrador, las rondas y la aprobación de cada pieza. Si una fecha cae en el pasado, lo dice y propone opciones.
5. Cuenta cuántas piezas revisa cada aprobador por semana y escalona los borradores donde hay pico.
6. Marca cada pieza como fija, movible o en riesgo, con su margen y su plan B.
7. Deja el resultado listo para Google Sheets, Notion o Google Calendar.

El orden importa: primero dónde caen las publicaciones, porque es lo que ve la audiencia, y después todo lo que hay que hacer para llegar a ellas. Al revés, el calendario lo deciden las prisas de producción y no la campaña. Lo que no viene de tus datos, como un plazo de revisión que no está pactado, queda marcado como propuesta.

Si aún estás decidiendo la mezcla de creadores y el presupuesto, empieza por el [plan de campaña de influencers](/skills/plan-campana-influencers-lanzamiento). Y cuando el calendario esté cerrado, el [onboarding y seguimiento de creadores](/skills/onboarding-y-seguimiento-creadores) se encarga del alta de cada uno, el flujo de aprobaciones y los recordatorios.

## Un ejemplo

```text
Usa la skill de calendario editorial de creadores por trimestre.

Trimestre: enero a marzo. Lanzamos una funcionalidad nueva el
17 de febrero y hacemos un webinar el 10 de marzo.

Creadores contratados:
- 3 en LinkedIn: 2 posts y 1 carrusel cada uno.
- 1 en YouTube: 1 vídeo largo.
- 1 newsletter de sector: 2 menciones.

Acuerdo: 2 rondas de revisión, 3 días hábiles para revisar y
2 para corregir. El vídeo necesita guion aprobado antes de grabar.
Revisa marketing; las piezas con cifras pasan también por producto.
Semana Santa sin publicaciones. Lo queremos en Google Sheets.
```

La skill devolvería un resumen con el número de piezas, las semanas de pico y los conflictos, por ejemplo si el guion del vídeo tendría que aprobarse antes de que el creador tenga acceso a la funcionalidad. Después, la vista de 13 semanas por canal, la tabla por pieza con todas sus fechas y su margen, la carga de revisión de marketing y de producto por semana, el plan B de cada pieza en riesgo, el CSV para la hoja y la lista de supuestos pendientes de confirmar.

## Cuándo no usarla

Con un solo creador y dos o tres piezas, el sistema completo sobra: basta con contar hacia atrás desde cada publicación. Tampoco sirve si todavía no sabes qué ha pactado cada creador, porque sin entregables ni plazos el calendario sería una suposición entera.

No decide qué dice cada pieza ni si un creador es el adecuado, y no mide lo que pasó después de publicar. Y no sustituye a hablar con los creadores: si el reparto choca con lo acordado, la skill lo señala, pero el cambio hay que pactarlo con ellos.
