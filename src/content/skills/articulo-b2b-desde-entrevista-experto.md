---
title: "Skill para convertir una entrevista en un artículo B2B con IA"
description: "Cómo convertir una entrevista a un experto en un artículo B2B con IA: una skill que saca la tesis, elige las citas textuales y monta la estructura."
nombre: "Artículo B2B desde entrevista a un experto"
tema: contenido
pubDate: 2026-12-01
necesita:
  - "La transcripción o las notas de la entrevista, sin resumir"
  - "Nombre y cargo exactos del experto"
  - "Qué puesto lee el artículo y qué decide"
  - "Qué vende la empresa y a quién"
  - "Dónde se publica y qué no se puede contar"
entrega: "El artículo redactado con su tesis en una frase, las citas textuales atribuidas y una tabla que las localiza en la transcripción, más los huecos del argumento con las preguntas de seguimiento para el experto."
herramientas: ["Transcripción de entrevista", "Notas de reunión", "Grabación transcrita"]
preguntas:
  - p: "¿Cómo convierto una entrevista en un artículo con IA sin que suene a acta de reunión?"
    r: "Reordenando por argumentos en lugar de por preguntas. El orden en el que alguien habla casi nunca es el orden en el que se entiende, así que la skill primero hace inventario de todo lo que el experto afirma, elige la tesis y después monta las secciones alrededor del argumento, no de la conversación."
  - p: "¿Puede la IA inventarse las citas?"
    r: "Puede, y es el riesgo principal de hacer esto con un prompt suelto. Por eso la skill entrega una tabla con cada cita publicada, el fragmento original y su localización en la transcripción: si una cita no está en la tabla, no entra en el artículo."
  - p: "¿Sirve si solo tengo notas y no una transcripción literal?"
    r: "Sí, pero sin citas textuales. Con notas se trabaja con paráfrasis atribuida al experto, y la skill lo avisa en lugar de fabricar frases entre comillas que nadie dijo."
  - p: "¿Cuánto tiene que durar la entrevista para que salga un artículo?"
    r: "No depende de los minutos, depende de cuántas afirmaciones discutibles haya. Si tras descartar el relleno quedan menos de cinco, la skill lo dice y devuelve las preguntas de seguimiento en vez de rellenar con generalidades."
---

Esta skill convierte la transcripción o las notas de una entrevista a un experto interno en un artículo B2B publicable: con una tesis propia, citas textuales atribuidas y una estructura ordenada por argumentos. El trabajo que hace de verdad es el de edición, decidir qué de todo lo que se dijo sostiene una idea, qué va entre comillas y en qué orden se entiende.

Compensa cuando tienes dentro de la empresa a alguien que sabe mucho y media hora de su tiempo, y lo que te falta es el proceso para que esa media hora acabe siendo un artículo que no podría haber escrito un competidor.

## Para qué sirve

La entrevista interna es la fuente de contenido más desaprovechada en B2B. El material está ahí, pero se queda en un documento de 6.000 palabras que nadie vuelve a abrir, porque convertirlo en artículo da más trabajo que escribir otra pieza genérica desde cero.

Hecho a mano o con un prompt suelto, se cae por cuatro sitios. El primero es el orden: se respeta la secuencia de las preguntas y sale un acta de reunión con subtítulos, no un artículo. El segundo es la falta de tesis: se resume todo lo que dijo el experto con el mismo peso y el lector acaba sin saber qué se defendía. El tercero es el relleno, esas frases que dice cualquiera y que se cuelan porque suenan bien. Y el cuarto, el grave: las citas inventadas. Un modelo al que le pides un artículo con citas te las da, y algunas no están en la transcripción o están "mejoradas", que es peor, porque se publican con el nombre y el cargo de una persona real debajo.

## Cómo trabaja

El orden está pensado para que las decisiones difíciles se tomen antes de redactar.

Primero el inventario: cada afirmación del experto, con su localización en la transcripción y etiquetada como opinión, dato, caso, explicación de proceso o relleno. El relleno se descarta ahí mismo.

Después la tesis, buscada entre las opiniones y sobre todo en los momentos en los que el experto corrige o se sale del guion. Tiene que pasar tres pruebas: que alguien competente pueda discutirla, que algo de la entrevista la sostenga y que cambie una decisión de quien lee. Una sola por artículo.

Luego las citas, entre cuatro y ocho, solo donde la paráfrasis mataría la voz o donde conviene atribuir una opinión a una persona y no al blog. Con reglas explícitas de qué se puede limpiar (muletillas, titubeos) y qué no se toca nunca (el sentido, las cifras, los matices).

Con eso montada la estructura, por argumentos y con los H2 formulados como preguntas, de forma que cada bloque se entienda aislado. Es la misma lógica de [escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite), y aquí sale casi gratis porque el material propio ya lo tienes.

Al final, los huecos marcados en el borrador y las preguntas de seguimiento para taparlos. La skill no rellena un hueco con una generalidad: lo deja visible y te dice qué preguntar.

## Un ejemplo

```text
Usa la skill de artículo B2B desde entrevista a un experto.

Te adjunto la transcripción de 40 minutos con nuestra
responsable de implantación. El artículo va a nuestro blog,
lo lee un director de operaciones de una empresa industrial
de 200 a 1.000 empleados que está evaluando cambiar de
sistema.

Vendemos software de planificación de producción. No se
pueden nombrar clientes ni dar cifras de contratos.
```

Lo que devuelve es la tesis en una frase, el artículo en markdown con sus secciones y sus citas atribuidas, la tabla que localiza cada cita en la transcripción, los huecos del argumento con las preguntas concretas para la siguiente conversación, los datos on-page si la pieza va al blog y tres frases para LinkedIn sacadas del propio texto.

## Cuándo no usarla

No decide qué artículo escribir ni si el tema tiene búsqueda detrás. Si lo que necesitas es eso, el orden correcto empieza por el brief: [skill de SEO para IA](/blog/skill-seo-para-ia).

No sustituye a la entrevista. Si la transcripción es de media hora de lugares comunes, lo que sale es la lista de preguntas que había que hacer, no un artículo. Y no sirve para encadenar piezas: para decidir cómo se relacionan entre ellas, mira [qué es un cluster de contenido y cómo se monta](/blog/clusters-de-contenido-b2b).

Tampoco la uses si el experto no va a revisar lo que se le atribuye. La tabla de citas existe para que ese repaso lleve diez minutos, pero alguien tiene que hacerlo antes de publicar.
