---
title: "Cómo escribir en LinkedIn con tu propia voz: skill de estilo"
description: "Skill que analiza de 10 a 20 textos tuyos y saca una guía de voz y estilo para LinkedIn, con reglas comprobables y la lista de tics que debes evitar."
nombre: "Guía de voz y estilo para LinkedIn"
tema: linkedin
pubDate: 2026-12-10
necesita:
  - "Entre 10 y 20 textos escritos por ti, pegados"
  - "Cuáles no te convencen y tus favoritos (opcional)"
  - "Tu cargo y a quién escribes"
  - "Posts ajenos que te gustan (opcional)"
  - "Palabras vetadas (opcional)"
entrega: "Una guía de estilo personal con rasgos medidos sobre tus textos, de 8 a 12 reglas con ejemplo, vocabulario propio, tics a evitar con su sustituto y un bloque de instrucciones listo para pegar en cualquier asistente de IA."
herramientas: ["Textos y posts previos", "Ejemplos que gustan", "Palabras vetadas"]
preguntas:
  - p: "¿Cómo consigo que ChatGPT o Claude escriban en LinkedIn con mi voz?"
    r: "Dándoles reglas sacadas de tus propios textos, no adjetivos. La skill mide cómo abres, cuánto escribes, qué palabras repites y qué no haces nunca, y lo resume en un bloque de instrucciones de menos de 300 palabras que pegas antes de pedir cualquier post."
  - p: "¿Cuántos textos míos hacen falta?"
    r: "Entre 10 y 20, mejor si mezclan posts, comentarios y emails. Si después de apartar los ajenos y los que no te convencen quedan menos de 8 para medir, la guía sale igual, pero marcada como provisional, y los rasgos que se apoyan en pocos ejemplos se señalan."
  - p: "¿Sirven posts que me escribió otra persona o una IA?"
    r: "No como muestra de tu voz. La skill los aparta y mide solo lo que escribiste tú; si no queda nada propio, te pide tres textos de tu puño y letra antes de hacer la guía."
  - p: "¿En qué se diferencia de una guía de tono de marca?"
    r: "Esta describe cómo escribe una persona concreta en su perfil. Una guía de tono de marca describe cómo suena la empresa en todos sus canales, y pueden no coincidir."
---

Para escribir en LinkedIn con tu propia voz necesitas saber primero cómo escribes, con datos, y no con una lista de adjetivos. Esta skill lee entre 10 y 20 textos tuyos, mide tus patrones de longitud, apertura, vocabulario y estructura, y te devuelve una guía de estilo personal con la lista de tics que conviene evitar.

Compensa cuando ya escribes en LinkedIn (o quieres empezar) con ayuda de una IA o de otra persona y el resultado no suena a ti. También cuando notas que te repites y no sabes exactamente en qué.

## Para qué sirve

El problema típico es este: pides un post a un asistente, le dices "escribe como yo, cercano y directo", y te devuelve un texto correcto que podría firmar cualquiera. Frases de una línea encadenadas, una pregunta retórica al principio, "no es X, es Y" dos veces y una moraleja al final. No es tu voz, es la voz media de LinkedIn.

Hacerlo a mano tampoco suele salir bien. Cuando alguien describe su propio estilo, describe el que le gustaría tener, no el que tiene. Y cuando lo intenta deducir de sus posts, mezcla los que le gustan con los que le dan vergüenza, o los que retocó otra persona, y la descripción acaba siendo un promedio.

Con un prompt suelto ("analiza mi estilo") el modelo devuelve etiquetas sin pruebas: "tono cercano, profesional, con toques de humor". Eso no se puede aplicar ni comprobar.

Si lo que te preocupa es que tus textos huelan a IA, la guía cubre esos tics en su lista, y para revisar un texto concreto encaja mejor el [detector de texto que suena a IA](/skills/detector-texto-que-suena-a-ia).

## Cómo trabaja

Primero separa tus textos en tres pilas: los de referencia (todos los tuyos salvo los que marcas que no te convencen), los tuyos que no te convencen y los ajenos (retocados, generados o de otras personas). Solo mide sobre la primera; tus favoritos están dentro y sirven para dar énfasis o desempatar. La segunda sirve para encontrar tus tics. La tercera, para comparar.

Después mide rasgos con número sobre los textos de referencia: longitud, frases cortas por texto, cómo abres y cómo cierras, persona gramatical, emojis, hashtags, exclamaciones, cuántas cifras y nombres concretos usas. Un rasgo entra como regla solo si aparece en al menos la mitad de esos textos y en no menos de cuatro. Si quedan menos de 8 textos de referencia, la guía sale marcada como provisional.

Luego saca tu vocabulario propio y lo separa de las muletillas, construye la lista de tics (los tuyos, los típicos de texto generado y las palabras que vetes), cada uno con su sustituto, y compara con los posts ajenos que te gustan. Lo que esos posts hacen y tú no queda como "rasgo a probar", no como parte de tu voz.

Por último escribe entre 8 y 12 reglas comprobables y las prueba reescribiendo un párrafo tuyo que no te gustaba. Si la reescritura necesita algo que la guía no dice, falta una regla.

El orden importa porque evita lo de siempre: decidir cómo quieres sonar antes de mirar cómo suenas.

## Un ejemplo

```text
Usa la skill de guía de voz y estilo para LinkedIn.

Te pego 14 textos: 9 posts míos, 3 comentarios largos y
2 emails a clientes. El 4 y el 7 los retocó una agencia
y no me suenan a mí; el 11 no me convence. Mis favoritos
son los posts 2, 5 y 8.

Soy director de operaciones en una consultora de
logística y escribo para responsables de almacén y de
cadena de suministro.

También te pego dos posts de otra persona que me gustan
por lo cortos que son. Vetadas: "sinergia", "disruptivo"
y cualquier emoji de cohete.
```

Lo que devuelve es un resumen de tu voz en tres frases, la tabla de textos usados y descartados, los rasgos medidos con su frecuencia y una cita de cada uno, las reglas numeradas, tu vocabulario propio, la tabla de tics con lo que hacer en su lugar, los rasgos a probar sacados de los posts ajenos, un antes y después de un párrafo, un bloque de instrucciones listo para pegar en ChatGPT, Claude o el asistente que uses, y las decisiones que tus textos no resuelven, con la pregunta concreta.

Con la guía hecha, escribir posts es otro paso: si alguien escribe por un directivo a partir de entrevistas o notas de voz, la skill de [posts de LinkedIn para un directivo](/skills/post-linkedin-perfil-directivo) parte de un material distinto y la complementa.

## Cuándo no usarla

Si no has escrito casi nada, no hay voz que medir. La skill te pedirá tres textos tuyos antes de empezar, y lo honesto es hacerlo.

No sirve para definir cómo suena tu empresa. Tu perfil y la página de la marca pueden y suelen sonar distinto; para eso está la [guía de tono de marca B2B](/skills/guia-tono-de-marca-b2b).

Tampoco decide de qué escribir ni promete más alcance. La guía hace que lo que publiques suene a ti, que es una condición para que te lean, no una garantía de que lo hagan.

Y si quieres sonar como otra persona, esta skill te va a decir que eso no es tu voz. Puedes probar rasgos ajenos, pero la guía los dejará separados hasta que los hayas usado y te encajen.
