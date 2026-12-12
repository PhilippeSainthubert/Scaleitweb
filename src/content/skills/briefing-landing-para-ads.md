---
title: "Cómo hacer una landing para Google Ads: skill de briefing"
description: "Skill que convierte un grupo de anuncios de Google Ads y sus términos de búsqueda ganadores en el briefing de su landing, con secciones, prueba y formulario."
nombre: "Briefing de landing para una campaña"
tema: google-ads
pubDate: 2026-12-12
necesita:
  - "El export de términos de búsqueda del grupo, con conversiones"
  - "El texto de los anuncios del grupo"
  - "Las keywords y su concordancia"
  - "Qué vendes, a quién y quién decide"
  - "Qué conversión cuenta y qué pasa después del envío"
  - "Leads que pasaron a oportunidad y pruebas disponibles, si las tienes"
entrega: "Un briefing de página de destino con los términos que mandan, la promesa y el primer pantallazo en dos variantes, la estructura de secciones con la prueba de cada una, el formulario mínimo, lo que se quita de la página y los cambios a hacer en el anuncio."
herramientas: ["informe de términos de búsqueda", "texto de anuncios", "documento de briefing", "CRM"]
preguntas:
  - p: "¿Necesito una landing distinta para cada grupo de anuncios?"
    r: "No siempre. Hace falta otra página cuando los términos que convierten piden cosas distintas, por ejemplo quien busca precio y quien busca qué es el servicio. Si solo cambia un matiz, como el sector o la ciudad, basta con una sección o una variante del titular, y la skill lo dice."
  - p: "¿Por qué partir de los términos de búsqueda y no de las keywords?"
    r: "Porque la keyword es lo que compras y el término es lo que la gente escribió. Con concordancia amplia o de frase pueden ser bastante distintos, y la página tiene que responder a lo que se buscó de verdad."
  - p: "¿La skill escribe la landing entera?"
    r: "No. Entrega el briefing que necesitan redacción y diseño: qué secciones, en qué orden, qué mensaje y qué prueba lleva cada una, y qué campos tiene el formulario. Si quieres el texto completo, se lo pides aparte."
  - p: "¿Qué hace si no tengo testimonios ni cifras propias?"
    r: "Deja el hueco marcado como prueba por conseguir y propone suavizar la afirmación que no se puede sostener. No inventa testimonios, logos ni cifras, tampoco como relleno."
---

Esta skill prepara el briefing de la landing de un grupo de anuncios de Google Ads a partir de los términos de búsqueda que de verdad convierten y del texto de los anuncios. Para hacer una landing para Google Ads que funcione, el punto de partida no es la plantilla ni el diseño: es lo que escribió la gente que acabó dejando sus datos, y lo que le prometió el anuncio antes del clic.

Compensa cuando vas a crear o rehacer la página de destino de una campaña de búsqueda B2B y quieres que redacción y diseño trabajen sobre decisiones ya tomadas, y no sobre una idea general de "una landing del servicio".

## Para qué sirve

En búsqueda, la persona llega con una pregunta concreta. Ha escrito "precio", "para constructoras" o "alternativa a" y espera que la página le conteste eso. Si la landing es la página genérica del servicio, la respuesta está enterrada o no está, y se va a buscarla al siguiente resultado.

Hecho a mano, el briefing suele salir de la keyword que se compró, no de las búsquedas reales. Con concordancia amplia, lo que convierte puede ser bastante distinto de lo que se pensó. También es habitual que el titular de la página sea el eslogan de la marca y no repita nada del anuncio, que se meta en el mismo sitio a quien busca precio y a quien busca qué es el servicio, o que el formulario pida datos que nadie usa antes de la primera llamada.

Con un prompt suelto pasa otra cosa: sale una landing correcta y genérica, con beneficios, un testimonio de relleno y ninguna relación con los términos que pagan la campaña. Si antes de nada quieres depurar el informe, sigue sirviendo la [limpieza de términos de búsqueda B2B](/skills/limpieza-terminos-busqueda-b2b).

## Cómo trabaja

Primero decide qué términos son ganadores: los que traen conversiones y, si hay datos del CRM, oportunidades. Un término con muchos leads que nunca pasan a venta no dicta el mensaje de la página. Los términos que no deberían aparecer van a una lista de negativas, no a una sección.

Después agrupa los ganadores por intención (problema, categoría, decisión, proveedor) y anota los modificadores que se repiten, como sector, zona o integración. Ahí se decide si basta una página o hacen falta dos. Ese orden importa: si se diseña la estructura antes de saber qué intención manda, se acaba con una página que intenta contentar a todos.

Con eso claro, saca la promesa literal del anuncio y escribe el primer pantallazo con las palabras de la búsqueda dominante y el mismo verbo del CTA. Luego ordena las secciones de forma que cada una responda a una pregunta que trae algún término ganador; la que no responde a ninguna sobra. A cada afirmación le asigna una prueba, y si no la hay, lo marca. Al final revisa el formulario campo a campo y lista lo que cambia fuera de la página: ajustes al anuncio y negativas.

## Un ejemplo

```text
Usa la skill de briefing de landing para una campaña.

Vendemos un software de gestión de mantenimiento para
plantas industriales en España. Decide el director de
planta, aunque el clic lo suele hacer el jefe de
mantenimiento.

Te paso el export de términos de búsqueda del grupo
"software mantenimiento preventivo" de los últimos
90 días, con clics, coste y conversiones, y los
titulares y descripciones de sus dos anuncios.

La conversión es solicitar demo. Te adjunto también
cuántos leads de este grupo pasaron a oportunidad y la
lista de clientes que podemos nombrar.
```

Devuelve un veredicto en cuatro líneas, la tabla de términos que mandan con lo que exige cada uno a la página, dos variantes del primer pantallazo, la estructura de secciones con la pregunta, el mensaje y la prueba de cada una, el formulario con el motivo de cada campo, lo que se quita y lo que habría que cambiar en el anuncio. Lo que dependa de datos que no pasaste aparece en pendientes, no rellenado.

## Cuándo no usarla

Si la landing ya existe y lo que quieres es saber por qué la relevancia o la experiencia de página fallan frente a cada keyword, te sirve más comparar las tres piezas con la skill de [coherencia entre keyword, anuncio y landing](/skills/coherencia-keyword-anuncio-landing).

Tampoco está pensada para tráfico de redes sociales. Quien llega desde LinkedIn o Meta no estaba buscando nada, y esa página se plantea de otra forma: para eso está la [landing para tráfico de paid social](/skills/landing-para-trafico-paid-social).

Y no sustituye a los datos. Con un grupo recién creado y sin conversiones, el briefing se apoya en las keywords y en supuestos, y lo dice. Sirve para lanzar con criterio, pero conviene repetirlo cuando haya búsquedas reales detrás.
