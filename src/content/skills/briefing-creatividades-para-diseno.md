---
title: "Plantilla de briefing para creatividades de anuncios: skill"
description: "Skill que convierte tus ángulos aprobados en un briefing para diseño con piezas por ubicación, jerarquía de texto, variantes y checklist de entrega."
nombre: "Briefing creativo para diseño de anuncios"
tema: paid-social
pubDate: 2026-12-10
necesita:
  - "Los ángulos aprobados con gancho, frase para la pieza y prueba"
  - "Plataformas, ubicaciones y formatos previstos"
  - "Manual de marca o, al menos, logotipo, colores y tipografía"
  - "Especificaciones de formato de la guía oficial de cada plataforma"
  - "Fecha de entrega y quién ejecuta las piezas"
entrega: "Un briefing de producción con el inventario de piezas por ubicación y medida, la jerarquía de texto y la dirección visual de cada una, las variantes con su nomenclatura, las referencias comentadas y la checklist de entrega."
herramientas: ["Ángulos de mensaje", "Manual de marca", "Especificaciones de formatos", "LinkedIn Ads", "Meta Ads"]
preguntas:
  - p: "¿Qué debe incluir un briefing para creatividades de anuncios?"
    r: "La lista de piezas con su medida y ubicación, el texto exacto de cada una en orden de lectura, qué se ve, qué no puede aparecer, cómo se nombran los ficheros y qué se revisa antes de entregar. Si el diseñador tiene que preguntar algo de eso, al briefing le falta."
  - p: "¿La skill sabe las medidas de cada plataforma?"
    r: "No las da de memoria, porque las guías cambian. Trabaja con las especificaciones que le pegues de la documentación oficial y, si faltan, deja la celda marcada para comprobar en vez de rellenarla con un número que puede estar desfasado."
  - p: "¿Puede cambiar los copies si no caben en la pieza?"
    r: "No los reescribe por su cuenta. Si una frase es demasiado larga para leerse en un móvil, propone un recorte y lo marca como pendiente de aprobar, para que el mensaje que se probó en el papel sea el mismo que se publica."
---

Esta skill convierte los ángulos de mensaje que ya has aprobado en una plantilla de briefing para creatividades de anuncios que un diseñador o un editor de vídeo puede ejecutar sin preguntar: qué piezas hacer, en qué medidas, con qué texto y en qué orden de lectura, y cómo entregarlas. Compensa justo después de cerrar los copies de una campaña de paid social, cuando toca pasar de un documento de mensajes a quince o veinte ficheros que tienen que parecer de la misma campaña.

Si todavía no tienes los ángulos, el paso anterior es la skill de [ángulos y copies para creatividades B2B](/skills/angulos-creatividades-paid-social-b2b). Esta empieza donde aquella termina.

## Para qué sirve

El briefing a diseño es el punto donde más se pierde de lo trabajado en el mensaje. Lo habitual es mandar un documento con los copies y un "hazlo en las medidas de LinkedIn y Meta", y que vuelvan piezas con el gancho entero metido en la imagen, letra que no se lee en un móvil, una cifra recortada para que cupiese o el texto importante tapado por la interfaz en los formatos verticales.

Otros fallos frecuentes cuando se hace a mano:

- Cada medida se diseña desde cero y las piezas de un mismo ángulo no parecen la misma campaña.
- Las variantes cambian visual, titular y formato a la vez, y luego el test no explica nada.
- Los ficheros llegan con nombres como "final_v3_bueno", y el informe no puede atribuir resultados a cada pieza.
- Las referencias son "algo como esto", sin decir qué se toma de cada una.

Con un prompt suelto aparece otro problema: el asistente rellena las medidas de memoria. Las guías de formatos cambian, y un número desfasado en el briefing se convierte en una ronda de cambios.

## Cómo trabaja

La skill sigue un orden que va de lo que bloquea a lo que pule.

Primero revisa que cada ángulo esté cerrado: una sola idea, una frase para la pieza, una prueba y permisos confirmados. Lo que no cumple va a una lista de bloqueos, porque diseñar sobre un copy a medio aprobar es pagar dos veces.

Después monta el inventario de piezas cruzando ángulos, ubicaciones y formatos, pero sin multiplicar por todo: prioriza la ubicación con más presupuesto, agrupa por proporción y define una pieza master de la que salen las adaptaciones. Las medidas salen solo de la especificación que le pasas.

Con el inventario cerrado, escribe la jerarquía de texto de cada pieza (qué se lee primero, segundo y tercero, con el texto exacto y lo que no se puede tocar), la regla de qué cambia en cada variante y la nomenclatura de ficheros. Si vas a probar variantes, conviene tener ya decidido el diseño del test con la skill de [test A/B en paid social](/skills/diseno-test-ab-anuncios-b2b), para que el briefing produzca justo las piezas que ese test necesita.

Cierra con la dirección visual, las referencias comentadas y una checklist de entrega que revisan diseño y quien recibe.

## Un ejemplo

```text
Usa la skill de briefing creativo para diseño de anuncios.

Te pego los cuatro ángulos aprobados para la campaña de
captación de un software de gestión de flotas: cada uno con
su gancho, la frase para la pieza, la llamada a la acción y
la prueba. Publicamos en LinkedIn (feed) y en Meta (feed y
stories), en estático y carrusel, y un vídeo corto solo para
el ángulo de testimonio. Adjunto el manual de marca en PDF y
las especificaciones que he copiado hoy de las guías
oficiales. Lo hace una diseñadora freelance, con entrega el
día 20 y una ronda de cambios.
```

Devuelve un resumen de la campaña, la lista de bloqueos (por ejemplo, un testimonio cuyo permiso no consta), la tabla de inventario con el nombre de fichero, la ubicación, la medida y la prioridad de cada pieza, una ficha por pieza con su texto y su dirección visual, las reglas de marca que aplican, las referencias con lo que se toma de cada una, la checklist de entrega y lo que queda pendiente de comprobar.

## Cuándo no usarla

Si los mensajes no están decididos, esta skill solo ordenará la confusión: cierra antes los ángulos. Si lo que necesitas es un vídeo con guion, plano a plano, usa primero los [guiones de vídeo corto para anuncios B2B](/skills/guion-video-corto-paid-social-b2b) y trae aquí el resultado para la parte de producción y entrega. Tampoco sustituye al criterio de quien diseña: le quita preguntas, no decisiones de composición. Y no te dirá qué pieza va a rendir mejor; eso solo lo sabes publicándolas y midiendo.
