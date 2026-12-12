---
title: "Plan de GEO para aparecer en la IA: skill de roadmap a 90 días"
description: "Skill que convierte tu auditoría de visibilidad en IA en un plan GEO de 90 días con responsables, horas, dependencias y una métrica por bloque."
nombre: "Roadmap GEO de 90 días"
tema: geo
pubDate: 2026-12-12
necesita:
  - "Auditoría previa de menciones, entidad y contenido"
  - "Qué vendes, a quién, país e idioma"
  - "Personas disponibles y horas por semana"
  - "Fecha de inicio"
  - "Opcional: presupuesto para terceros y fechas bloqueadas"
entrega: "Una tabla de acciones lista para la hoja de cálculo o el gestor de tareas, con responsable, horas, dependencias y semana, más una ficha por bloque con su métrica de control, el calendario de 13 semanas y la carga de cada persona."
herramientas: ["Auditoría previa", "Hoja de cálculo", "Gestor de tareas"]
preguntas:
  - p: "¿Por dónde empieza un plan de GEO?"
    r: "Por lo que impide que te lean o hace que la IA diga algo falso de ti, y por registrar la línea base de menciones antes de tocar nada. Después va la coherencia de la entidad, y luego el contenido propio y las fuentes externas en paralelo."
  - p: "¿En 90 días se nota en las respuestas de ChatGPT o Perplexity?"
    r: "Puede que sí y puede que no, y nadie lo controla. Por eso la skill separa métricas de ejecución, que sí dependen de ti, de las de resultado, que se observan pero no se prometen."
  - p: "¿Puedo usarla sin auditoría previa?"
    r: "No para ordenar acciones. Sin auditoría la skill no inventa hallazgos: propone dedicar las dos primeras semanas a hacerla y deja el resto del plan como estructura vacía."
  - p: "¿Qué pasa si el equipo no tiene horas para todo?"
    r: "La skill suma la carga por persona y semana, deja un margen para imprevistos y saca del plan las acciones de menor impacto. No comprime plazos para que todo quepa."
---

Esta skill convierte una auditoría de visibilidad en IA en un plan de GEO de 90 días para aparecer en ChatGPT, Perplexity, Gemini o los AI Overviews de Google. Cada hallazgo de la auditoría pasa a ser una acción con responsable, horas, dependencias y semana, agrupada en bloques con su propia métrica de control.

Compensa cuando ya sabes dónde estás (en qué preguntas sales, qué datos de tu empresa se contradicen, qué páginas no responden) y lo que te falta es decidir qué hacer primero, quién lo hace y cómo saber dentro de tres meses si el trabajo se ha hecho y si ha movido algo.

## Para qué sirve

Una auditoría de GEO suele terminar en una lista de treinta recomendaciones sin orden. Corregir directorios, reescribir páginas, conseguir reseñas, salir en comparadores, revisar robots.txt. Todo parece urgente y nada tiene dueño, así que se empieza por lo más visible y no por lo que desbloquea lo demás.

Hecho a mano o con un prompt suelto, falla por sitios previsibles. Se publica contenido nuevo mientras la web sigue bloqueando a algún bot de IA o la descripción de la empresa cambia de un perfil a otro. Se olvida registrar la línea base antes de cambiar nada, y el día 90 no hay con qué comparar. Se planifica como si el equipo tuviera todo el tiempo, y en la semana cuatro el plan ya va con retraso. Y se ponen objetivos de menciones como si fueran previsiones, cuando nadie controla cuándo un asistente cambia su respuesta.

## Cómo trabaja

Primero baja cada hallazgo a una acción concreta que se pueda marcar como hecha, y guarda de qué hallazgo sale. Lo que no tiene hallazgo detrás va a una lista aparte de ideas sin evidencia.

Después reparte las acciones en cinco bloques: bloqueadores, entidad, contenido propio, fuentes externas y medición. Puntúa cada acción por impacto, según si corrige algo falso o toca preguntas cercanas a la compra, y por esfuerzo en horas reales de tu equipo.

El orden no sale solo de la puntuación. Bloqueadores y línea base van primero porque todo lo demás depende de ellos; la entidad antes que el contenido, para que lo nuevo no herede contradicciones; y las acciones que dependen de terceros arrancan pronto porque su espera es larga. Luego cuadra el plan con las horas disponibles de cada persona y recorta lo que no cabe.

Cada bloque termina con una métrica de control, su línea base y el criterio para replantearlo en la revisión del día 45. Si todavía no tienes la auditoría de menciones, puedes empezar por la [auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca); para la medición mensual posterior encaja el [informe mensual de visibilidad en IA](/skills/informe-mensual-visibilidad-ia).

## Un ejemplo

```text
Usa la skill de roadmap GEO de 90 días.

Somos una consultora de ciberseguridad para pymes industriales
en España. Te paso la auditoría del mes pasado: 40 preguntas
lanzadas a ChatGPT, Perplexity y Gemini con sus fuentes, la
tabla de incoherencias de la entidad en web, LinkedIn y cinco
directorios, y la revisión de 12 páginas de servicio.

Equipo: la responsable de marketing, 6 horas por semana; un
redactor externo, 10 horas por semana; el desarrollador web,
2 horas por semana. Empezamos el 11 de enero. La semana de Semana Santa no cuenta.
```

Devuelve un resumen de cinco líneas, la tabla de acciones con su ID, bloque, hallazgo de origen, responsable, horas, dependencia, semanas e impacto, una ficha por bloque con su métrica de control, el calendario de 13 semanas, la carga de cada persona por semana y la lista de lo que queda fuera del plan con el motivo. Es un ejemplo ilustrativo: el plan depende de tu auditoría y de tus horas.

## Cuándo no usarla

No hace la auditoría ni la sustituye. Si no tienes datos de partida, el plan sería una lista de buenas prácticas con fechas, y eso no sirve para decidir.

Tampoco ejecuta las acciones: no reescribe páginas, no corrige fichas ni redacta respuestas en foros. Te dice qué hacer, quién y cuándo. Si quieres entender antes qué parte del trabajo es nueva y qué es SEO de siempre, lee [GEO y SEO: qué cambia de verdad](/blog/geo-y-seo-que-cambia).

Y no promete resultados. Lo que controla el plan es la ejecución; que un asistente te mencione o te cite depende de él, y en 90 días puede no verse.
