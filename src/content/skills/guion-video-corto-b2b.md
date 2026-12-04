---
title: "Guion para vídeo corto de LinkedIn B2B: skill de IA"
description: "Skill que convierte una idea o un artículo en el guion de un vídeo de 30 a 90 segundos para LinkedIn, con gancho, apoyos visuales y texto en pantalla."
nombre: "Guion de vídeo corto para LinkedIn"
tema: contenido
pubDate: 2026-12-04
necesita:
  - "Una idea, un artículo o notas del portavoz"
  - "Quién sale en cámara y en qué papel"
  - "A quién le hablas y en qué momento está"
  - "Qué quieres que pase después del vídeo"
  - "Qué se puede afirmar: cifras, casos, nombres"
entrega: "El guion completo bloque a bloque con lo que se dice, lo que se ve, el texto en pantalla y la nota de grabación, más cinco ganchos, el cierre con una sola acción y el texto del post."
herramientas: ["Artículo, post o notas de origen", "LinkedIn", "Móvil o cámara del portavoz", "Herramienta de subtitulado"]
preguntas:
  - p: "¿Cuánto debe durar un vídeo corto de LinkedIn en B2B?"
    r: "La skill trabaja entre 30 y 90 segundos y usa 60 por defecto. Elige la duración según lo que haya que demostrar: 30 para una sola afirmación, 60 para idea, causa y solución, y 90 solo si hay pasos, un caso o una pantalla que enseñar."
  - p: "¿Sirve para convertir un artículo del blog en vídeo?"
    r: "Sí. Pega el artículo y la skill saca una sola idea defendible, descarta el resto, lo reparte en bloques con sus apoyos visuales y te dice qué se quedó fuera y si da para un segundo vídeo."
  - p: "¿El guion viene escrito palabra por palabra para leerlo?"
    r: "No, y es a propósito. La voz va como idea en cada bloque, salvo lo que tiene que ser literal (nombre de producto, una cifra publicada, un descargo legal), que viene marcado. Un portavoz leyendo un texto cerrado suena a anuncio."
  - p: "¿Hace falta un equipo de grabación?"
    r: "No. La skill solo propone apoyos que el portavoz pueda grabar con lo que te haya dicho que tiene: plano medio con el móvil, captura de pantalla, un gráfico, papel y rotulador. Si no puedes grabar algo, lo sustituye."
---

Esta skill convierte una idea, un artículo o las notas de un portavoz en el guion de un vídeo de entre 30 y 90 segundos para LinkedIn: el gancho de los tres primeros segundos, el desarrollo bloque a bloque con lo que se dice y lo que se ve, el texto en pantalla, el cierre con una sola acción y el texto del post que lo acompaña. Le das el material y quién sale en cámara, y te devuelve algo que esa persona puede grabar con su móvil en una sesión.

Compensa cuando tienes el contenido y el portavoz, pero no el formato: un fundador que explica bien su tema en una llamada y se bloquea delante de la cámara, un artículo que funcionó y quieres repetir en vídeo, una objeción de ventas que se repite cada semana.

## Para qué sirve

El fallo típico de un vídeo corto B2B no es la calidad de imagen. Es que tarda veinte segundos en llegar a algo. Empieza con un "hola, soy X y hoy os traigo un tema muy interesante", sigue con la justificación de por qué el tema importa y, cuando por fin dice lo que tenía que decir, ya no hay nadie mirando.

El segundo fallo es intentar contar el artículo entero. Un texto de 1.200 palabras tiene cuatro argumentos; en sesenta segundos cabe uno con su prueba. Si entran los cuatro, el vídeo se convierte en un índice hablado y no se defiende ninguno.

Y el tercero es olvidar que el vídeo arranca sin sonido en un feed mezclado. Si los tres primeros segundos no tienen nada escrito en pantalla ni nada que ver, el vídeo depende de que alguien suba el volumen por fe. Un prompt suelto tipo "hazme un guion sobre X" devuelve exactamente eso: párrafos para leer, sin plano, sin rótulo y sin cronómetro.

## Cómo trabaja

El orden es este, y cada paso condiciona al siguiente:

1. **Una idea defendible**, en menos de veinte palabras y con algo que se pueda discutir. Si del material salen tres, elige una y lista las otras como vídeos futuros.
2. **La duración**, decidida por lo que hay que demostrar: 30 para una afirmación, 60 para idea, causa y qué hacer, 90 solo si hay pasos, caso o pantalla.
3. **Los tres primeros segundos**: cinco ganchos de ángulo distinto, con lo que se oye y lo que se ve a la vez, y uno elegido con su motivo.
4. **La estructura del desarrollo**: tesis y prueba, error y corrección, método en pasos, caso, o antes y después en pantalla.
5. **El guion bloque a bloque**: tiempo, qué se dice, qué se ve, texto en pantalla y nota de grabación.
6. **La versión muda**: subtítulos aparte, rótulos de refuerzo y una comprobación leyendo solo los rótulos seguidos.
7. **Cierre, post y cronómetro**: una sola acción, las dos primeras líneas del post trabajadas, y el guion leído en voz alta con reloj antes de entregarlo.

La idea va primero porque la duración depende de ella, y el cronómetro va al final porque recortar obliga a quitar ideas, no a leer más rápido.

## Un ejemplo

```text
Usa la skill guion-video-corto-b2b.

Material: te pego el artículo "Por qué el CPL te engaña en ciclos de
venta largos" (1.200 palabras).
Portavoz: nuestro responsable de marketing, sale a cámara, puede
compartir pantalla con el panel de campañas.
Público: directores de marketing en SaaS B2B que reportan CPL
mensual a dirección.
Quiero que: comenten con el CPL que están reportando ahora.
Duración: 60 segundos. Graba con el móvil, sin apuntador.
```

Te devuelve la cabecera con la idea elegida, la tabla de cinco ganchos con el ganador y su motivo, el guion bloque a bloque con los tramos de tiempo y lo que aparece en pantalla en cada uno, el cierre, el texto del post, la lista de apoyos que hay que preparar antes de grabar y los pendientes. Si el artículo citaba una cifra, no la da por buena: la marca para que la confirmes antes de decirla en cámara.

Encaja bien con [escribir ganchos para posts de LinkedIn](/skills/ganchos-post-linkedin) si quieres más variantes de primera línea, y con [repurposing de un artículo a varios canales](/skills/repurposing-articulo-a-multicanal) cuando el mismo material tiene que salir también en post y newsletter.

## Cuándo no usarla

- **Si el vídeo es un anuncio de producto para campañas de pago.** Ahí el criterio cambia y encaja mejor [guion de vídeo UGC por formato](/skills/guion-ugc-por-formato).
- **Si no tienes material ni portavoz.** Con un tema de tres palabras sale un guion genérico, y eso ya lo hace cualquier prompt.
- **Si lo que necesitas es edición o diseño.** Esto es texto, apoyos y notas de grabación. El montaje, los subtítulos y los rótulos los pones tú.
- **Si el contenido no cabe en 90 segundos.** Un método de siete pasos o una demo completa piden otro formato, y la skill te lo dirá en lugar de comprimirlo.
- **Si lo que falta es constancia, no guiones.** Un vídeo suelto no cambia nada. El problema está en el calendario, y eso no lo arregla este guion.
