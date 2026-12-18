---
title: "Cómo montar un programa de experimentación CRO: skill de reglas"
description: "Skill que redacta las reglas de tu programa de tests web: quién propone y aprueba, qué se puede tocar, cuándo se para un test, fichas y calendario."
nombre: "Reglas del programa de experimentación"
tema: cro
pubDate: 2026-12-18
necesita:
  - "Equipo con roles y horas para experimentos"
  - "Páginas a testear con tráfico y conversiones"
  - "Herramienta de test y cómo se montan las variantes"
  - "Calendario de releases y periodos congelados"
  - "Opcional: backlog, restricciones legales e incidentes pasados"
entrega: "Un documento de reglas del programa con tipo de programa según tu tráfico, tabla de roles, zonas de la web por nivel de permiso, criterios de lanzamiento y parada, plantilla de ficha y registro, reglas de calendario y lo que queda por decidir."
herramientas: ["Backlog de experimentos", "Herramienta de test", "Calendario de releases"]
preguntas:
  - p: "¿Hace falta mucho tráfico para montar un programa de experimentación?"
    r: "Para tests A/B, sí hace falta un mínimo por página. La skill calcula primero cuántos tests aguanta tu web y, si no llega, escribe la política para cambios implantados con medición antes y después en lugar de tests A/B."
  - p: "¿Cuándo se puede parar un test A/B antes de tiempo?"
    r: "Solo por motivos fijados antes de lanzar: un error que rompe la página, una métrica de protección que cae de forma confirmada, un reparto de tráfico anómalo o un fallo de medición. Que una variante vaya ganando no es motivo para parar."
  - p: "¿Quién debería aprobar un experimento en la web?"
    r: "El dueño de la página afectada y, si el test toca formularios, precios o navegación, también el responsable de esa área. La skill mantiene separado a quien monta el test de quien da el visto bueno, aunque el equipo sea pequeño."
---

Montar un programa de experimentación CRO en una empresa es, sobre todo, ponerse de acuerdo en las reglas antes del primer test: quién propone, qué se puede tocar, cuándo se para y cómo se documenta. Esta skill redacta ese documento con tu equipo, tu tráfico, tu herramienta de test y tu calendario de releases, y empieza por comprobar cuántos tests puede sostener tu web de verdad.

Compensa cuando vais a empezar a testear en serio, cuando varias personas lanzan cambios en la web sin coordinarse o cuando ya habéis tenido tests cuyos resultados nadie se creyó.

## Para qué sirve

La mayoría de programas de experimentación no fallan por falta de ideas, sino por falta de reglas. Se lanza un test en la página de precios sin avisar a ventas, se para a los diez días porque "ya se ve el ganador", una release pisa la variante a mitad de test o nadie apunta qué se probó y seis meses después se vuelve a proponer lo mismo.

Cuando se escribe a mano o con un prompt suelto, suele salir una política copiada de empresas con mucho tráfico: decenas de tests en paralelo, comités, umbrales estadísticos que nadie ha calculado para tu web. En una web B2B con tráfico moderado, esas reglas no se pueden cumplir y el equipo acaba ignorándolas.

Esta skill hace lo contrario: ajusta las reglas a lo que tu web y tu equipo aguantan, y marca como pendiente todo lo que depende de un dato que no tienes.

## Cómo trabaja

El orden importa y tiene un motivo:

1. **Capacidad primero.** Con el tráfico y la conversión de cada página estima cuántos tests al trimestre caben. Si ninguna página da para cerrar un test en un plazo razonable, no escribe una política de tests A/B, sino una de cambios implantados y vigilados. Todo lo demás depende de esta respuesta.
2. **Roles.** Define el recorrido de una idea desde la propuesta hasta la decisión, con un responsable por etapa. Separa siempre a quien monta de quien aprueba y a quien propone de quien declara ganador.
3. **Zonas de la web.** Clasifica cada página o elemento en libre, con aprobación adicional o prohibido para testear, con quién firma en cada caso. Formularios, precios y textos legales nunca quedan en zona libre.
4. **Lanzamiento y parada.** Una métrica principal, dos o tres de protección, duración mínima y máxima y motivos de parada inmediata, todo fijado en la ficha antes de lanzar.
5. **Documentación.** Ficha por experimento y registro de todos, incluidos los perdidos.
6. **Calendario.** Un test por página a la vez, nada que atraviese una release o un periodo congelado y revisiones con fecha fija.

Si ya tienes ideas acumuladas, la [priorización y hoja de ruta de CRO](/skills/priorizacion-cro-roadmap) encaja justo después: ordena el backlog dentro de las reglas que fija esta skill.

## Un ejemplo

```text
Queremos montar un programa de tests en la web. Somos una persona de
marketing a jornada completa, una diseñadora unas 15 horas al mes y
desarrollo compartido con producto. Las páginas que nos interesan son
la home, la de precios y el formulario de demo; te paso el tráfico y
las conversiones de los últimos tres meses. Usamos una herramienta de
test A/B con editor visual. Publicamos cada dos semanas y en agosto y
la última quincena de diciembre no se toca la web. El año pasado un
test rompió el formulario y estuvimos días sin leads.
```

Con eso devuelve el tipo de programa que encaja con ese tráfico y cuántos tests caben por trimestre, la tabla de roles con quién aprueba qué, la clasificación de la home, la página de precios y el formulario por nivel de permiso, los criterios de parada (incluido qué hacer si el formulario deja de enviar), la plantilla de ficha, las reglas de calendario con los periodos congelados y una lista de puntos que el equipo tiene que decidir antes de aprobar el documento. Los umbrales que no se pueden calcular con lo que has pasado aparecen como "pendiente de dato".

Para fijar la muestra y la duración de cada test concreto, usa el [dimensionado de tests con poco tráfico](/skills/tamano-muestra-y-potencia-test). Para presentar un test terminado a dirección, el [informe de resultados de un experimento](/skills/ab-test-informe-resultados).

## Cuándo no usarla

No genera ideas de test ni las prioriza: fija cómo se trabaja con ellas. Tampoco diseña un experimento concreto ni lee sus resultados.

No sirve para experimentos de producto dentro de la aplicación con despliegue por funcionalidades, donde las reglas dependen de ingeniería y de cómo se publica el código. Está pensada para la web de marketing.

Si no sabes cuánto tráfico ni cuántas conversiones tienen tus páginas, el documento saldrá con muchos huecos. Arregla antes la medición. Y si en tu empresa solo una persona toca la web y lanza un test al trimestre, probablemente baste con una ficha y un registro, no con una política completa.
