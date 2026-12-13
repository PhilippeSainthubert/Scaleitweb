---
title: "Prompt para escribir anuncios de LinkedIn: skill de variantes"
description: "Skill que convierte tu copy base o tu oferta en variantes de anuncio de LinkedIn por formato, con titular, texto, CTA y caracteres contados."
nombre: "Variantes de copy para anuncios de LinkedIn"
tema: paid-social
pubDate: 2026-12-13
necesita:
  - "Copy base o URL de la oferta"
  - "Formatos que vas a usar"
  - "Cargo, sector y momento de la audiencia"
  - "Qué acción tiene que hacer la persona"
  - "Restricciones legales y de marca"
entrega: "Variantes de copy por formato (imagen única, documento, vídeo y conversation ad) con texto introductorio, titular y CTA, cada campo con su recuento de caracteres, su ángulo y de dónde sale lo que promete."
herramientas: ["LinkedIn Campaign Manager", "Página de la oferta"]
preguntas:
  - p: "¿Qué límites de caracteres respeta la skill?"
    r: "Los que confirmes en la pantalla de creación de tu cuenta. Como referencia trae las longitudes recomendadas para que el texto no se corte según las fichas oficiales de LinkedIn, y los máximos solo donde la ficha los da; los del conversation ad se confirman siempre en tu cuenta. La entrega dice qué límites se usaron."
  - p: "¿Por qué no basta con pedir diez anuncios de LinkedIn a ChatGPT?"
    r: "Porque suelen salir diez versiones del mismo mensaje, con la idea importante escondida detrás del 'ver más' y promesas que la oferta no sostiene. La skill asigna un ángulo distinto a cada variante antes de escribir y comprueba cada afirmación contra la oferta."
  - p: "¿Escribe también el flujo de un conversation ad?"
    r: "Sí: el mensaje de apertura, los botones dentro del límite y el texto y destino de cada rama. Te pregunta quién firma el mensaje, porque cambia el tono de toda la conversación."
---

Esta skill toma un copy base o la página de una oferta y devuelve variantes de anuncio de LinkedIn listas para pegar en Campaign Manager, separadas por formato: imagen única, documento, vídeo y conversation ad. Es el prompt para escribir anuncios de LinkedIn que cuenta los caracteres de cada campo, reparte ángulos distintos entre variantes y marca qué se promete sin tener con qué respaldarlo.

Compensa cuando vas a lanzar la misma oferta en varios formatos, cuando necesitas variantes para un test o cuando los anuncios de una campaña llevan meses sin cambiar y nadie quiere reescribirlos desde cero.

## Para qué sirve

Un anuncio de LinkedIn se lee en un feed lleno de publicaciones de gente que la persona conoce. Lo que no se entiende en la primera línea no se lee, y lo que queda detrás del "ver más" casi no cuenta. Y cada formato tiene sus campos y sus límites: lo que sirve para una imagen no sirve tal cual para un documento o un mensaje privado.

A mano suelen fallar tres cosas. La primera, que se escribe un texto y se recorta para cada formato, en vez de escribir para cada formato. La segunda, que las variantes de un test se diferencian en un adjetivo, así que el test no enseña nada. La tercera, que el anuncio promete algo que la página no entrega: una plantilla que resulta ser un PDF de lectura, una demo que es una llamada comercial.

Con un prompt suelto llega rápido algo que parece correcto, pero con titulares que repiten el texto introductorio, botones que no corresponden a lo que pasa tras el clic y caracteres sin contar. El copy es la última pieza: si la oferta no interesa, ninguna variante lo arregla, y conviene trabajarla antes con [la skill de ángulos y copies para creatividades B2B](/skills/angulos-creatividades-paid-social-b2b).

## Cómo trabaja

Empieza por los límites. Trae como referencia las longitudes recomendadas de las fichas oficiales de LinkedIn y te pide que confirmes en tu cuenta los máximos, sobre todo los del conversation ad, porque cambian. Escribe para que la idea y la acción quepan en la parte visible del texto introductorio, aunque el campo admita más.

Después hace el inventario de lo que la oferta permite prometer: promesa, beneficios, pruebas, qué se entrega exactamente y qué dice el botón de la página. Todo lleva su fuente, y lo que no la tiene se marca como supuesto.

Con eso asigna un ángulo a cada variante antes de escribir: dolor, resultado, prueba, objeción, dato o identidad. Ese orden evita el problema clásico de escribir diez textos y descubrir luego que son el mismo.

Luego escribe por formato. En imagen única, la primera línea tiene que funcionar sola y el titular complementa al texto en vez de repetirlo. En documento, el texto vende abrir el documento. En vídeo, da el motivo para verlo sin contar lo que ya dice el vídeo. En conversation ad, escribe un mensaje que suene a una persona, con pocos botones y una rama escrita para cada uno.

Por último elige el CTA según lo que pasa de verdad tras el clic y revisa todo: campos dentro del límite, variantes que de verdad se diferencian y ninguna promesa sin respaldo.

## Un ejemplo

```text
Usa la skill de variantes de copy para anuncios de LinkedIn.

Oferta: [URL de la landing de nuestra guía sobre cierre
contable mensual]. Formatos: imagen única y documento,
tres variantes de cada uno. Audiencia: directores
financieros de empresas de 50 a 250 empleados en España
que no nos conocen. Acción: descargar la guía con el
formulario nativo. Tratamos de tú. Legal no deja decir
"sin errores".
```

Lo que devuelve es una tabla por formato con el ángulo, el texto introductorio, el titular, el CTA y el recuento de cada campo, la parte visible estimada de cada texto, de dónde sale cada promesa, un banquillo de variantes descartadas con su motivo, lo que falta en la página para que los anuncios prometan más y la lista de límites y botones que tienes que comprobar en tu cuenta. Los números de un ejemplo así serían solo los caracteres contados, no resultados esperados.

## Cuándo no usarla

No la uses si todavía no tienes oferta ni página de destino: escribirá sobre el vacío. Tampoco si el problema de la campaña está en la audiencia o en el presupuesto y no en el texto; para eso conviene antes [revisar las campañas de LinkedIn Ads en el orden correcto](/blog/optimizar-campanas-linkedin-ads). No diseña la imagen ni el vídeo, no elige la segmentación y no dice qué variante va a ganar: eso solo lo dice un test bien montado, y si vas a lanzarlo, prepara antes [el diseño del test A/B](/skills/diseno-test-ab-anuncios-b2b) para saber cuántos días y qué volumen necesitas para leerlo.
