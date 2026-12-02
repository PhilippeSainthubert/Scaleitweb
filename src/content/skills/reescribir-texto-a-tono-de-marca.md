---
title: "Prompt y skill para reescribir un texto con el tono de tu marca"
description: "Prompt para reescribir un texto con el tono de tu marca: una skill que aplica tu guía de tono y justifica cada cambio con la regla que lo motiva."
nombre: "Reescritura de un texto al tono de marca"
tema: contenido
pubDate: 2026-12-02
necesita:
  - "El texto original completo, pegado tal cual"
  - "La guía de tono, o textos tuyos que suenen a la marca"
  - "Canal, formato y quién lo lee"
  - "Qué tiene que seguir haciendo el texto: acción, enlace, keyword, longitud"
  - "De dónde sale el original"
entrega: "El texto reescrito y listo para pegar, más un registro de cambios donde cada decisión va con la regla que la justifica, marcada como obligatoria o discutible, y la lista de lo que no se ha tocado y por qué."
herramientas: ["Guía de tono de marca", "Texto original", "Textos publicados"]
preguntas:
  - p: "¿Qué prompt uso para reescribir un texto con el tono de mi marca?"
    r: "Uno que incluya el texto completo, la guía de tono y las restricciones del encargo (canal, acción que pide el texto, keyword y longitud). La skill ya pide esas cinco cosas en un solo mensaje y reescribe en cuatro pasadas, de la estructura al cierre."
  - p: "¿Hace falta tener ya una guía de tono?"
    r: "Es lo que la skill espera. Si no la hay, sirven de tres a cinco textos publicados que sí suenen a la marca. Sin ninguna de las dos cosas, lo que se hace es edición por claridad, no tono, y la skill lo dice en lugar de disimularlo."
  - p: "¿Cambia lo que dice el texto?"
    r: "No. Cifras, nombres, enlaces, citas y la acción que pide el texto se congelan antes de empezar y se comprueban al final. Si algo no tiene prueba, se marca aparte en vez de reescribirlo para que suene mejor."
  - p: "¿Para qué sirve el registro de cambios?"
    r: "Para que el equipo pueda discutir una frase concreta sin releer las dos versiones enteras. Cada cambio va con su regla y con la etiqueta de obligatorio o discutible, y los discutibles llevan su alternativa al lado."
---

Esta skill reescribe un texto que no suena a tu marca aplicando la guía de tono que ya tienes, y devuelve dos cosas: la versión lista para pegar y un registro donde cada cambio va con la regla que lo justifica. Funciona con borradores de una agencia, textos de un compañero, traducciones o material generado con IA.

Compensa cuando el texto está bien de fondo pero suena a otra persona, y cuando el cambio lo tiene que aprobar alguien. Una reescritura sin explicación se discute a ojo y acaba en una pelea de gustos; con la regla al lado, la conversación es si la regla está bien, que es otra cosa.

## Para qué sirve

El problema típico no es escribir de cero, es lo que llega escrito. Un borrador de agencia que tutea cuando la web habla de usted, un artículo de IA lleno de "soluciones integrales", la traducción de la matriz con frases de cuarenta palabras. Hay guía de tono, pero nadie la aplica línea a línea porque aplicarla bien es lento.

Hecho a mano suele salir mal por tres sitios. Se reescribe por gusto y no por regla, así que la siguiente persona lo vuelve a cambiar. Se pierde contenido por el camino: un matiz, una condición, el enlace del CTA, el "hasta un" delante de un porcentaje. Y se confunde el tono con el fondo, que es el error caro: si una frase no tiene prueba, escribirla mejor la hace más creíble sin ser más cierta.

Con un prompt suelto pasa lo mismo y además no sabes qué ha cambiado. El modelo devuelve un texto distinto, limpio y plausible, y revisarlo cuesta casi lo mismo que haberlo escrito.

## Cómo trabaja

Primero congela lo intocable: cifras, nombres, enlaces, citas, avisos legales, titulares y keyword. Esa lista existe antes de la primera frase reescrita, porque lo que se pierde se pierde ahí.

Después convierte la guía en una lista de comprobación, separando las reglas aplicables de los adjetivos. "Cercano" no es una instrucción; la instrucción es qué persona gramatical se usa y qué palabras se sustituyen.

Luego diagnostica el original frase a frase con etiquetas y cuenta cuántas hay de cada tipo. De ahí sale el nivel de intervención: retoque, reescritura de superficie o reescritura estructural. Decidirlo antes evita el fallo más común, que es devolver un texto nuevo cuando pedían pasar la guía.

Aparta en ese punto lo que no es tono sino contenido flojo, y lo deja marcado con una propuesta: suprimir, pedir el dato o dejar un hueco señalado. Solo entonces reescribe, en cuatro pasadas: estructura, frases, vocabulario y, al final, aperturas y cierres. El orden evita pulir frases que luego hay que tirar.

Cierra con el registro de cambios, la comprobación de fidelidad punto por punto y las preguntas que la guía no resolvía. Esas preguntas son el subproducto útil: contéstalas una vez y el siguiente texto no las repite.

## Un ejemplo

```text
Usa la skill de reescritura de un texto al tono de marca.

Te pego nuestra guía de tono y un artículo de 1.100 palabras
que nos ha entregado la agencia. Va al blog, lo lee un
director de operaciones. La keyword principal es "software
de gestión de almacenes" y los H2 no se tocan. El CTA lleva
a la página de demo. Quiero retoque, no reescritura: el
cliente ya lo ha validado de fondo.
```

Lo que devuelve es el veredicto con el nivel de intervención y las reglas que incumplía, el texto reescrito limpio, la tabla de cambios con su regla y su etiqueta de obligatorio o discutible, los cambios repetidos agrupados, lo que no se ha tocado y por qué, los pasajes sin prueba con su propuesta, las decisiones discutibles con alternativa y la comprobación final de que no hay cifras ni promesas nuevas.

## Cuándo no usarla

No sirve si no tienes guía ni textos propios de referencia. El orden correcto es montar antes [la guía de tono de marca B2B](/skills/guia-tono-de-marca-b2b), que se deduce de lo que ya has publicado, y pasar luego los textos por aquí.

Tampoco es una skill de recorte. Si el problema del borrador es que sobra la mitad, eso es [edición anti relleno](/skills/edicion-anti-relleno), y mezclarlo con el tono hace imposible saber qué se ha quitado por regla y qué por volumen.

No arregla un texto mal planteado. Si el argumento no se sostiene o el orden está mal, la reescritura estructural se avisa, pero la decisión de rehacerlo es de alguien, no de la skill.

Y no tiene sentido para piezas que nadie va a revisar ni discutir. Si escribes tú, publicas tú y ya tienes el tono metido en la cabeza, el registro de cambios es trabajo de más.
