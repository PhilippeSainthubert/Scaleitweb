---
title: "Cómo escribir una nota de prensa B2B con IA: skill con kit para medios"
description: "Skill que convierte un anuncio interno de tu empresa B2B en una nota de prensa con formato de medio español, citas, boilerplate y correo para periodistas."
nombre: "Nota de prensa y kit para medios"
tema: contenido
pubDate: 2026-12-14
necesita:
  - "El anuncio interno: correo, documento o notas"
  - "Fecha de publicación y embargo, si lo hay"
  - "Cifras publicables y las que no lo son"
  - "Portavoces con cargo y sus citas, si existen"
  - "Descripción de la empresa y contacto de prensa"
  - "Opcional: tipo de medio objetivo y materiales gráficos"
entrega: "Una nota de prensa completa con titular, entradilla, citas, boilerplate y contacto, el correo de presentación para periodistas con su seguimiento y la lista de lo que falta aprobar antes de enviar."
herramientas: ["Anuncio interno", "Datos de la empresa", "Citas de directivos"]
preguntas:
  - p: "¿Qué estructura tiene una nota de prensa en España?"
    r: "Titular informativo, subtítulo, entradilla que empieza con ciudad y fecha y responde quién, qué, cuándo, dónde y por qué, cuerpo de más a menos importante con citas, un párrafo sobre la empresa y el contacto de prensa. La skill sigue ese orden."
  - p: "¿La IA se inventa las citas de los directivos?"
    r: "No las da por dichas. Si no le pasas citas, escribe una propuesta marcada como pendiente de aprobación de esa persona, y la incluye en la lista de pendientes antes de enviar."
  - p: "¿Garantiza que un medio publique la nota?"
    r: "No. La skill mejora lo que depende de ti: que la noticia se entienda en el primer párrafo, que haya un dato y que el correo al periodista sea útil. Si el anuncio no es noticia, te lo dice antes de redactar."
  - p: "¿Sirve para enviar a medios de distintos tipos?"
    r: "Sí. Prepara una nota base y una variante de titular y entradilla por tipo de medio, por ejemplo prensa económica, medios del sector y prensa local, con el primer párrafo del correo adaptado a cada uno."
---

Para escribir una nota de prensa B2B con IA, lo que funciona es darle al asistente el anuncio interno tal cual, las cifras que se pueden publicar y las citas de quien habla, y pedirle que primero decida si hay noticia. Esta skill hace ese recorrido: comprueba si el anuncio interesa a alguien de fuera, elige el ángulo según el tipo de medio y redacta la nota con formato de medio español, más el correo con el que se presenta a periodistas.

Compensa cuando tienes algo concreto que contar (una ronda, un lanzamiento, un fichaje, un acuerdo, una apertura) y no hay un equipo de comunicación que lo convierta en noticia, o cuando lo hay pero quieres un primer borrador sólido en el que solo queden por cerrar aprobaciones.

## Para qué sirve

El problema habitual no es la redacción, es que el texto sale escrito para la propia empresa. Empieza con la historia de la compañía, el titular lleva "líder" o "revolucionario", la cifra que importa aparece en el cuarto párrafo y las citas dicen "estamos muy orgullosos". Un periodista que recibe decenas de correos al día lee el asunto y la entradilla, y ahí decide.

Con un prompt suelto pasa algo peor: el asistente rellena lo que falta con datos plausibles. Te da un porcentaje de crecimiento del mercado sin fuente, una cita del CEO que nadie ha dicho o una cifra de clientes redondeada. Si eso se envía, el error ya está publicado con tu nombre.

La skill evita las dos cosas. Ordena la nota de más a menos importante, elimina los adjetivos que un periodista borraría y deja un marcador visible entre corchetes en cada hueco: cifra pendiente, cita pendiente, aprobación del socio pendiente.

## Cómo trabaja

Sigue ocho pasos, en este orden:

1. **Comprueba si hay noticia**: qué cambia para alguien de fuera, qué dato publicable hay y por qué ahora. Si no hay ninguna de las tres, propone otro formato, como un post o un correo a clientes.
2. **Elige el ángulo** según el tipo de anuncio (en una ronda importa el importe y el destino del dinero; en un fichaje, qué va a cambiar) y según el medio.
3. **Titular y subtítulo**, con tres propuestas y una recomendada.
4. **Entradilla** con ciudad y fecha que se sostiene sola.
5. **Cuerpo** en pirámide invertida, con el contexto solo si tiene fuente.
6. **Citas** que aportan opinión, nunca el mismo dato repetido.
7. **Boilerplate y contacto**, con embargo arriba si lo hay.
8. **Correo para periodistas** y un seguimiento que solo se envía si aporta algo nuevo.

El orden importa porque cada decisión condiciona la siguiente. Si el ángulo no está claro, el titular sale genérico; si el titular no lleva el dato, la entradilla tampoco; y sin una entradilla clara, el correo al periodista no tiene qué resumir. Empezar por el veredicto de noticia ahorra redactar algo que no va a salir de tu web.

Al final entrega una tabla con todo lo que falta antes de enviar y quién tiene que aprobarlo, porque una nota con citas de terceros o cifras sensibles casi nunca está lista en el primer borrador.

## Un ejemplo

```text
Usa la skill nota-de-prensa-b2b. Te pego el correo interno
donde anunciamos el acuerdo con un distribuidor en Portugal.
Fecha de publicación: el lunes. Se puede decir que abrimos
mercado y que contrataremos personal allí, pero no el número
de clientes. Habla nuestra directora general; te paso su
nota de voz transcrita. Queremos llegar a prensa económica
y a medios del sector logístico. Contacto de prensa: [datos].
```

Con esto, la skill devuelve un veredicto breve (si hay noticia y en qué medios tiene más recorrido), tres titulares con el recomendado, la nota completa lista para copiar, una variante de titular y entradilla para cada tipo de medio, el correo de presentación con su seguimiento y la tabla de pendientes. En este caso marcaría como pendiente, por ejemplo, la cita del distribuidor y el número de puestos, si no se ha dado.

## Cuándo no usarla

- Si el anuncio es interno de verdad (un cambio de logo, una web nueva, un premio menor), la skill te dirá que no es nota de prensa. Para contarlo en redes encaja mejor la [serie de posts de lanzamiento en LinkedIn](/skills/serie-posts-lanzamiento-linkedin), y para tus clientes, la [campaña de email de lanzamiento](/skills/email-lanzamiento-producto).
- No sustituye a un plan de relación con medios: no te da listas de periodistas ni sabe qué ha publicado cada uno. Eso lo investigas tú.
- Si el anuncio tiene implicaciones legales o bursátiles (cotizadas, operaciones con información privilegiada, temas regulatorios), el texto lo tiene que revisar alguien con criterio legal antes de salir.
- Si lo que buscas es que la IA cite a tu empresa, una nota de prensa ayuda poco por sí sola; tiene más sentido trabajar las [fuentes que citan los asistentes](/skills/plan-presencia-en-fuentes-citadas).
