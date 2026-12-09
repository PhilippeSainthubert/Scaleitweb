---
title: "Reutilizar contenido para LinkedIn con IA: skill de repurposing"
description: "Skill de IA que convierte un artículo, un webinar o un informe en cinco a diez posts de LinkedIn de formatos distintos, cada uno con su gancho."
nombre: "Reciclar contenido largo en posts de LinkedIn"
tema: linkedin
pubDate: 2026-12-09
necesita:
  - "El artículo, la transcripción del webinar o el informe pegado"
  - "Quién firma los posts y a quién le habla"
  - "Cuántos posts quieres y en cuánto tiempo"
  - "Pilares de contenido y formatos preferidos (opcional)"
entrega: "Entre cinco y diez posts de LinkedIn listos para revisar, cada uno con un formato distinto, su gancho separado del cuerpo y su cierre. Incluye el reparto por pilares, el orden de publicación, los descartes y lo que hay que verificar antes de publicar."
herramientas: ["Artículo o post de blog", "Transcripción de webinar o charla", "Informe o estudio", "LinkedIn", "Pilares de contenido"]
preguntas:
  - p: "¿Cuántos posts salen de un artículo?"
    r: "Depende de cuántas ideas aguanten solas, no de la longitud del texto. La skill cuenta primero las unidades con sustancia y, si salen tres, entrega tres y te lo dice en vez de estirarlas hasta diez."
  - p: "¿Sirve con la transcripción de un webinar?"
    r: "Sí, y suele dar mejor material que un artículo. La parte de preguntas es la que más posts produce, porque ahí están las dudas reales y las respuestas sin pulir."
  - p: "¿Los posts se pueden publicar tal cual?"
    r: "Vienen listos para revisar, no para publicar a ciegas. Quien firma tiene que leerlos, confirmar los datos marcados como pendientes de verificar y quitar lo que no suene suyo."
  - p: "¿En qué se diferencia de pedirle a ChatGPT diez posts sobre un artículo?"
    r: "En el reparto. La skill asigna una idea distinta y un formato distinto a cada post, limita cuántas veces se repite un formato y comprueba que ninguno repite frases ni ejemplos de los demás."
---

Esta skill convierte un contenido largo que ya tienes, un artículo, la transcripción de un webinar, un informe o una charla, en un paquete de cinco a diez posts de LinkedIn. Le pegas el texto, le dices quién firma y a quién le habla, y te devuelve cada post con su formato, su gancho y su cierre, escrito para entenderse sin haber visto el original.

Compensa cuando el trabajo caro ya está hecho. Ese webinar costó tres semanas de preparación y lo vieron cuarenta personas. El informe se descargó bien y lleva meses parado. Mientras tanto, el calendario de LinkedIn se llena los martes por la mañana con lo primero que se le ocurre a alguien.

## Para qué sirve

El problema no es la falta de material, es que el material está en el formato equivocado. Un artículo de 2.000 palabras tiene dentro seis o siete ideas que aguantarían un post, pero están trenzadas: cada una se apoya en la anterior y ninguna se sostiene si la sacas sola.

Cuando esto se hace a mano o con un prompt suelto tipo "sácame diez posts de este artículo", sale siempre lo mismo. Diez versiones del resumen, con el mismo ejemplo repetido en cuatro, todas con la misma estructura de apertura y todas terminando en la misma pregunta. Quien te sigue ve tres en una semana y entiende que estás reciclando. El otro fallo típico es el copiar y pegar: frases escritas para leerse con dos párrafos delante que, sueltas en un post, empiezan por "esto" sin que se sepa qué es esto.

Y luego está el número. Pedir diez posts garantiza diez posts, aunque el contenido solo dé para cuatro. Los seis que faltan salen de estirar una idea, y estirar se nota más que publicar menos.

## Cómo trabaja

El orden está pensado para que lo que se decide mal se arregle antes de escribir, no después:

1. **Unidades con sustancia.** Primero lista las ideas que se entienden solas, que alguien podría discutir y que tienen algo concreto detrás. Las demás se descartan con su motivo a la vista.
2. **Descarte explícito.** Fuera lo que necesita tres párrafos de contexto, lo que no cambia ninguna decisión y las obviedades del sector.
3. **Un formato por post.** Cada formato tiene criterio de entrada: la lista operativa pide de tres a cinco elementos accionables, el mito contra realidad pide una creencia extendida de verdad, el dato con lectura pide una cifra con fuente y fecha. Ningún formato se repite más de dos veces en el paquete.
4. **Ganchos primero y todos juntos.** Las dos o tres primeras líneas se escriben aparte y se leen seguidas, porque la repetición entre posts se ve antes en las aperturas que en el cuerpo.
5. **Cuerpos cortos, una idea cada uno**, con cierres distintos y con el enlace al original solo en la mitad del paquete.
6. **Prueba de autonomía y no repetición**, orden de publicación y lista de lo que falta por verificar.

Los formatos se asignan antes de escribir porque es la decisión que más se nota y la más cara de corregir. Si dos posts acaban siendo la misma lista con distinto título, no se arregla editando: se arregla tirando uno.

## Un ejemplo

```text
Usa la skill repurpose-contenido-a-linkedin.

Contenido: te pego la transcripción del webinar "Cómo elegir un ERP
sin quedarte atrapado tres años" (55 minutos, con turno de preguntas).
Firma: nuestra directora de operaciones. Te paso tres posts suyos
para el tono.
Público: directores financieros de industriales de 50 a 300 empleados.
Quiero: 8 posts en un mes.
Pilares: errores de implantación, criterios de decisión, casos.
Formatos vetados: nada de "pregunta al sector".
No se puede contar: nombres de los clientes del caso.
```

Te devuelve la ficha con la tesis del webinar y cuántos posts aguanta de verdad, la tabla de reparto de idea a formato y a pilar, los ocho posts con el gancho separado del cuerpo, el calendario con la fecha relativa de cada uno, los descartes con su motivo y la lista de cifras y nombres que hay que confirmar antes de publicar.

Si todavía no tienes los pilares definidos, antes va [definir pilares de contenido de LinkedIn](/skills/pilares-contenido-linkedin). Si un post concreto te deja frío en la primera línea, [la skill de ganchos](/skills/ganchos-post-linkedin) genera variantes de esa apertura. Y si lo que quieres es llevar ese contenido también a newsletter, vídeo o soporte, eso lo cubre [el repurposing a varios canales](/skills/repurposing-articulo-a-multicanal).

## Cuándo no usarla

- **Si el contenido original es flojo.** Sin datos, sin ejemplos y sin opinión no hay nada que repartir. La skill te lo dirá, pero el arreglo está antes.
- **Si lo que buscas es volumen.** Entrega los posts que el material aguanta. Para llenar tres meses de calendario hacen falta varias fuentes, no una.
- **Si quieres un carrusel o un vídeo.** Esta skill escribe posts de texto. El guion de carrusel y el de vídeo corto son otra cosa.
- **Si nadie va a revisar antes de publicar.** Los posts van firmados por una persona y hay afirmaciones marcadas como pendientes de verificar. Publicar sin leerlos es exponer a quien firma.
- **Si el contenido tiene datos de clientes sin permiso.** Decide tú qué es publicable antes de empezar: la skill respeta lo que le marques, pero no sabe qué firmaste.
