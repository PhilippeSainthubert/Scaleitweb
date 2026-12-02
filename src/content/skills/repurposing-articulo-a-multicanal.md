---
title: "Reutilizar un artículo en varios formatos: skill de repurposing"
description: "Skill de IA que convierte un artículo largo en posts de LinkedIn, newsletter, guion de vídeo corto y respuestas de soporte, sin repetir frases."
nombre: "Repurposing de un artículo a varios canales"
tema: contenido
pubDate: 2026-12-02
necesita:
  - "El artículo completo pegado o su URL"
  - "A quién va dirigido"
  - "Qué canales quieres y quién firma cada uno"
  - "Preguntas reales de clientes y qué no se puede contar (opcional)"
entrega: "Un paquete de piezas derivadas del artículo: dos posts de LinkedIn, una newsletter con asunto, uno o dos guiones de vídeo corto plano a plano y de tres a cinco respuestas de soporte. Cada pieza se entiende sin haber leído el original, con su orden de publicación y lo que queda por verificar."
herramientas: ["Artículo publicado", "URL de blog", "LinkedIn", "Herramienta de email marketing", "Centro de ayuda o respuestas guardadas de soporte"]
preguntas:
  - p: "¿En qué se diferencia esto de pedirle a la IA que resuma el artículo?"
    r: "Un resumen da la misma idea cuatro veces con distinta longitud. La skill reparte: asigna cada argumento a un solo canal, le da un ángulo de entrada distinto y comprueba que ninguna pieza repite frases del original ni de las demás."
  - p: "¿Qué pasa si el artículo no da para todos los canales?"
    r: "Lo dice y salta el canal. Cada formato tiene su criterio de entrada: si no hay nada que se pueda enseñar en 45 segundos, no hay vídeo, y rellenarlo con un resumen hablado no ayuda a nadie."
  - p: "¿Puedo usarla con un artículo de hace un año?"
    r: "Sí, pero marca las cifras y las afirmaciones que dependen de la fecha en el apartado de pendiente de verificar. No actualiza datos por su cuenta ni busca fuentes nuevas."
  - p: "¿Las respuestas de soporte se pueden publicar tal cual?"
    r: "Las que salen de preguntas reales que le pases, casi siempre. Las que la skill deduce del artículo van marcadas como supuesto para que alguien de soporte las valide antes de meterlas en el centro de ayuda."
---

Esta skill convierte un artículo largo ya publicado en un paquete de piezas para otros canales: dos posts de LinkedIn, una newsletter, uno o dos guiones de vídeo corto y entre tres y cinco respuestas de soporte. Le pegas el artículo, le dices a quién va dirigido y quién firma, y te devuelve cada pieza escrita para su canal, con su ángulo propio y sin repetir frases del original.

Compensa cuando ya has hecho el trabajo caro. El artículo te costó investigación, entrevistas o una semana de calendario, y acaba viviendo solo en el blog mientras los demás canales se alimentan de ideas improvisadas el martes por la mañana.

## Para qué sirve

El repurposing hecho a mano casi siempre acaba en lo mismo: cuatro versiones del mismo resumen. El post de LinkedIn cuenta las siete ideas del artículo en siete líneas, la newsletter repite las mismas siete con más palabras, y el vídeo lee la introducción en voz alta. Quien te sigue en dos canales lee dos veces lo mismo y deja de abrir uno.

El segundo problema es el copiar y pegar. Se nota enseguida: frases que estaban escritas para leerse con los dos párrafos anteriores delante, y que sueltas en un post empiezan por "esto" sin que se sepa qué es esto. La pieza depende del artículo y pierde a quien no lo ha leído, que son casi todos.

Con un prompt suelto tipo "sácame contenido de este artículo" sale exactamente eso: el mismo texto en cuatro longitudes, con las mismas frases y el mismo ejemplo repetido. La skill mete criterio donde el prompt no lo tiene. Decide qué idea merece cada canal, reparte los argumentos para que ninguno sea el eje de dos piezas y hace una comprobación explícita de repeticiones antes de entregar.

## Cómo trabaja

El orden es el que evita reescribir:

1. **Inventario.** Primero saca las piezas sueltas del artículo (tesis, argumentos, datos, ejemplos, pasos, objeciones) y marca cada una como reutilizable, reutilizable con comprobación o no reutilizable. Lo que necesita contexto previo no vale tal cual.
2. **Reparto por canal.** Cada canal tiene un criterio de entrada: LinkedIn pide una afirmación discutible, la newsletter una decisión que tomar esta semana, el vídeo algo que se pueda enseñar en 45 segundos y soporte una pregunta que ya hacen los clientes. Lo que no cumple el criterio no entra.
3. **Ángulo de entrada.** Antes de escribir, fija por dónde empieza cada pieza: el error, la consecuencia, el dato, la pregunta del cliente. Dos piezas con el mismo ángulo se parecen aunque las palabras sean distintas.
4. **Escritura por canal**, con las reglas de cada formato: longitud, gancho, dónde va el enlace, plano a plano en el vídeo, versión corta para chat en soporte.
5. **Prueba de no repetición y de autonomía.** Ninguna secuencia de más de ocho palabras se repite, ningún ejemplo aparece en más de dos piezas y cada texto se lee como si el artículo no existiera.
6. **Orden de publicación** y lista de lo que queda por verificar.

El inventario va primero porque sin él se escribe desde la memoria del artículo, que es como se cuelan las repeticiones. Y los ángulos van antes que el texto porque arreglarlos después significa tirar piezas enteras.

## Un ejemplo

```text
Usa la skill repurposing-articulo-a-multicanal.

Artículo: te pego el texto completo de "Cómo preparar el onboarding
de un cliente nuevo sin reuniones eternas" (1.800 palabras).
Público: responsables de operaciones en agencias de 10 a 50 personas.
Canales: LinkedIn (firma el fundador), newsletter (firma la marca),
vídeo corto y soporte.
Objetivo: menos preguntas repetidas en el chat y respuestas en LinkedIn.
Preguntas que ya nos llegan: te paso cinco del chat de soporte.
No se puede contar: nombres de clientes.
```

Te devuelve la ficha con la tesis y los canales descartados si los hay, el inventario del artículo en tabla, el mapa de reparto de idea a canal, y después las piezas: los dos posts, la newsletter con asunto y preencabezado, el guion en tabla de segundo, imagen, voz y texto en pantalla, y las respuestas de soporte con su versión corta. Cierra con el calendario, las ideas que sobraron para más adelante y lo que tienes que confirmar antes de publicar.

Si quieres probar más variantes de primera línea en los posts, encaja bien con [escribir ganchos para posts de LinkedIn](/skills/ganchos-post-linkedin). Y si el artículo da para un formato largo en redes, [el guion de carrusel](/skills/guion-carrusel-linkedin) cubre lo que esta skill no hace.

## Cuándo no usarla

- **Si el artículo es flojo.** Si no tiene datos, ejemplos ni una opinión, no hay nada que repartir. La skill te lo dirá, pero el arreglo está antes: en el artículo.
- **Si lo que quieres es volumen.** Esto entrega unas pocas piezas que se sostienen, no treinta variaciones para llenar un calendario.
- **Si el contenido tiene datos sensibles.** Decide tú qué es publicable antes de empezar: la skill respeta lo que le marques, pero no sabe lo que firmaste con un cliente.
- **Si el artículo necesita actualizarse.** Reutilizar un texto con cifras viejas multiplica el error por cuatro canales. Actualiza primero.
- **Si el resultado va a salir tal cual.** Las piezas vienen listas para revisar, no para publicar a ciegas. Una lectura de quien firma sigue haciendo falta, y si el texto suena plano, [la edición anti relleno](/skills/edicion-anti-relleno) ayuda más que pedir otra versión.
