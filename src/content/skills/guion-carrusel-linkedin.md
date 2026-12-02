---
title: "Plantilla de carrusel para LinkedIn: skill de guion slide a slide"
description: "Skill de IA que convierte un tema o un documento largo en el guion de un carrusel de LinkedIn de 8 a 12 slides, con texto máximo y cierre."
nombre: "Guion de carrusel para LinkedIn"
tema: linkedin
pubDate: 2026-12-02
necesita:
  - "Un tema, artículo, informe o notas de origen"
  - "A quién va dirigido"
  - "Qué quieres que haga quien lo lee"
  - "Número de slides y formato de diseño (opcional)"
entrega: "El guion completo del carrusel slide a slide, con título, cuerpo dentro del límite de palabras, nota de diseño y cierre con llamada a la acción. Incluye el texto del post y lo que se quedó fuera."
herramientas: ["Documento o artículo de origen", "LinkedIn", "Herramienta de diseño (Canva, Figma, Google Slides)"]
preguntas:
  - p: "¿Cuántas slides debe tener un carrusel de LinkedIn?"
    r: "La skill trabaja entre 8 y 12, y usa 10 por defecto. Por debajo de 7 no da tiempo a desarrollar una idea y por encima de 12 mucha gente abandona antes del cierre. Si pides más, te lo entrega, pero propone partirlo en dos."
  - p: "¿La skill diseña las diapositivas?"
    r: "No. Entrega el guion con el texto definitivo de cada slide y una nota de qué elemento visual pide, para que lo maquetes en Canva, Figma o Google Slides. No genera imágenes ni el PDF."
  - p: "¿Sirve para convertir un artículo del blog en carrusel?"
    r: "Sí, es uno de sus usos principales. Pega el texto del artículo y la skill saca una sola tesis, reparte el desarrollo por slides y te dice qué se quedó fuera y si da para un segundo carrusel."
  - p: "¿Dónde va el enlace si quiero que descarguen algo?"
    r: "En el texto del post o en el primer comentario. Dentro de la imagen del carrusel una URL no es clicable, así que la skill solo la menciona en la slide de cierre y avisa de ello en el guion."
---

Esta skill convierte un tema, un artículo o un documento largo en el guion de un carrusel de LinkedIn de 8 a 12 diapositivas, con el título y el texto exacto de cada slide, el orden narrativo y el cierre con llamada a la acción. Le das el material de origen, a quién va dirigido y qué quieres que pase después, y te devuelve una tabla slide a slide lista para maquetar.

Compensa cuando ya tienes el contenido pero no el formato: un informe interno, la transcripción de un webinar, un artículo del blog, las notas de un proyecto. El trabajo que ahorra no es escribir frases bonitas, es decidir qué idea defiende el carrusel, qué cabe en cada diapositiva y qué se queda fuera.

## Para qué sirve

El problema de los carruseles hechos a mano casi nunca es el diseño. Es que intentan contar tres cosas a la vez. Un artículo de 1.500 palabras tiene cuatro argumentos, y al pasarlo a slides se cuelan los cuatro: la slide 2 resume todo, la 5 abre un tema nuevo que no se cierra y la última dice "espero que te haya servido".

El otro fallo típico es el texto que no cabe. Escribes el guion en un documento, donde todo parece corto, y al maquetarlo en formato 4:5 descubres que la slide 6 tiene 70 palabras y hay que bajar la fuente hasta que nadie la lee en el móvil. Entonces recortas a lo bruto, con prisa, y la idea se queda a medias.

Con un prompt suelto tipo "hazme un carrusel sobre X" sale lo previsible: diez slides con títulos genéricos, cero tensión entre una y la siguiente, y un cierre que pide "¿qué opinas?". La skill mete criterio donde el prompt no lo tiene: una tesis discutible, un límite de palabras por formato que se cumple antes de entregar, y una llamada a la acción concreta.

## Cómo trabaja

El orden importa, y es este:

1. **Una sola tesis.** Primero saca del material la afirmación que defiende el carrusel, en menos de 15 palabras y con algo discutible dentro. Si del material salen tres carruseles, lo dice y te propone los otros dos para más adelante en lugar de mezclarlos.
2. **Estructura.** Elige entre problema y método, lista numerada, contraste o caso, según lo que haya en el material. No todas las estructuras valen para todo: una lista necesita puntos ya enumerados, un caso necesita un proyecto real detrás.
3. **Reparto de slides.** Portada, tensión, tesis, desarrollo (una idea por slide), resumen y cierre. Si el número de slides cambia, el reparto se ajusta.
4. **Portada.** Cinco variantes de titular y una elegida, con el motivo. Es la slide que decide si alguien desliza.
5. **Límite de palabras.** Según el formato (1:1, 4:5 o retrato), fija cuántas palabras entran en título y cuerpo, cuenta las de cada slide y recorta antes de entregarte nada.
6. **Encadenado.** Dos comprobaciones: si leyendo solo los títulos seguidos se entiende el argumento, y si las primeras slides dejan algo abierto.
7. **Cierre, post y notas de diseño.** Una sola llamada a la acción, el texto del post con el gancho en las dos primeras líneas y qué elemento visual pide cada slide.

La tesis va primero porque todo lo demás depende de ella, y el límite de palabras va antes del encadenado porque recortar cambia el ritmo. Al revés, acabas puliendo frases que luego hay que tirar.

## Un ejemplo

```text
Usa la skill guion-carrusel-linkedin.

Material: te pego el artículo "Por qué el CPL te engaña en ciclos de
venta largos" (1.400 palabras).
Público: responsables de marketing en SaaS B2B de 20 a 200 empleados,
que reportan CPL a dirección cada mes.
Quiero que: comenten con el CPL que están reportando ahora.
Slides: 10. Formato: 4:5. Firma: perfil personal, tono directo.
```

Te devuelve la ficha con la tesis elegida, el titular ganador y las cuatro variantes descartadas, y la tabla con las diez slides: papel, título, cuerpo, recuento de palabras y nota de diseño. Debajo, el texto del post, el texto alternativo de la portada, las ideas del artículo que no entraron y una lista de lo que tienes que verificar antes de publicar. Si el artículo citaba una cifra, la skill no la da por buena: la marca para que la confirmes.

Encaja bien con otras dos skills: [ganchos para posts de LinkedIn](/skills/ganchos-post-linkedin) si quieres probar más variantes de primera línea, y [convertir un caso de cliente en post](/skills/post-linkedin-desde-caso) cuando el material es un proyecto real y no un artículo.

## Cuándo no usarla

- **Si no tienes material de origen.** Con un tema de tres palabras saldrá un carrusel genérico, y eso lo hace cualquier prompt. La skill rinde cuando le das algo que leer.
- **Si lo que necesitas es el diseño.** Esto es texto y notas visuales. La maquetación la haces tú o tu diseñador.
- **Si el contenido es confidencial a medias.** Si hay cifras de cliente que no puedes publicar, resuélvelo antes: la skill no decide por ti qué es público.
- **Si el formato correcto es otro.** Un anuncio de producto, una oferta o una noticia funcionan mejor como post de texto. El carrusel pide desarrollo, y si no hay recorrido se nota en la slide 4.
- **Si vas a promocionarlo con inversión.** Ahí el criterio cambia y conviene revisar antes [cómo promocionar la publicación de un empleado en LinkedIn Ads](/blog/promocionar-publicacion-de-un-empleado-linkedin-ads).
