---
title: "Cómo crear datos propios para que te citen: skill de GEO"
description: "Skill que convierte una encuesta, un export de producto o datos internos en estadísticas propias con metodología, base y frases listas para citar."
nombre: "Dossier de datos propios citables"
tema: geo
pubDate: 2026-12-09
necesita:
  - "Datos en bruto en CSV o en hoja de cálculo"
  - "Qué significa cada columna y a quién representa"
  - "Periodo exacto que cubren los datos"
  - "Cómo se recogieron (encuesta, producto, registros internos)"
  - "El tema por el que quieres que te citen"
entrega: "Un dossier con tus cifras formuladas para ser citadas, cada una con su base, su periodo y lo que no dice, más la ficha de metodología lista para publicar."
herramientas: ["Hoja de cálculo", "Export de encuesta", "CMS"]
preguntas:
  - p: "¿Cuántas respuestas hacen falta para publicar un dato propio?"
    r: "La skill publica porcentajes a partir de 30 respuestas en esa pregunta concreta. Entre 10 y 29 devuelve el recuento (por ejemplo, 11 de 24) en lugar del porcentaje, y por debajo de 10 lo marca como observación cualitativa, no como dato."
  - p: "¿Sirve si mis datos son solo de mis clientes y no del mercado?"
    r: "Sí, siempre que la frase lo diga. Una cifra sobre tu base de clientes es perfectamente citable si se formula como tal: el problema no es la muestra, es presentarla como si hablara de todo el sector."
  - p: "¿La skill publica el estudio o escribe el artículo?"
    r: "No. Entrega las cifras formuladas, la metodología y el plan de página. La redacción del artículo y la publicación en el CMS las haces tú o las pides aparte."
  - p: "¿Qué pasa con los datos sensibles de clientes?"
    r: "La skill exige datos anonimizados antes de empezar y descarta cualquier corte que deje pocos registros en un segmento reconocible. Si un cruce permite identificar a una empresa, lo agrupa o lo elimina."
---

Para que un asistente de IA te cite hace falta que exista un dato que solo tú tienes y que esté publicado de forma que se pueda atribuir: una cifra, con su muestra, su periodo y su método a la vista. Esta skill coge lo que ya tienes (una encuesta, un export de producto, registros internos anonimizados) y lo convierte en un dossier de estadísticas propias formuladas para ser copiadas, con la ficha de metodología que las sostiene.

La mayoría de empresas B2B ya están sentadas sobre datos publicables y no los publican, o los publican de una forma que nadie puede citar: dentro de un PDF descargable, sin indicar sobre cuántas respuestas, o con un titular que la muestra no aguanta.

## Para qué sirve

Resuelve el problema de fondo del contenido B2B: casi todo lo que se publica se puede escribir sin tener ningún dato, así que no hay razón para citarte a ti y no a otro. Un dato original es la única parte de tu contenido que un competidor no puede copiar sin atribuirte.

Cuando esto se hace a mano o con un prompt suelto, suele fallar en tres sitios. El primero, el salto de muestra: 40 clientes se convierten en "las empresas españolas", y en cuanto alguien pregunta por el método la cifra se cae. El segundo, las bases: se publica un 67% calculado sobre nueve respuestas, o se mezcla el n total del estudio con el de una pregunta opcional. El tercero, el formato: la cifra acaba dentro de un gráfico o de un PDF, donde no se puede leer ni enlazar.

## Cómo trabaja

Primero decide qué puede afirmar la muestra, antes de mirar ningún resultado. Ese orden importa: si eliges el titular primero, acabas buscando el corte que lo confirma. Después limpia la base y deja escrito el recorrido (de cuántas filas se parte, cuántas caen y por qué), porque esa cadena es parte de lo que se publica.

Con la base fijada, aplica los umbrales: porcentaje solo a partir de 30 respuestas, recuento entre 10 y 29, nada por debajo, y fuera cualquier cruce que permita identificar a una empresa concreta. Lo que sobrevive se formula con un patrón fijo (sujeto explícito, cifra, periodo y base en la misma frase) para que se entienda sola, fuera de contexto, que es justo como la va a encontrar un modelo. La misma lógica de bloques autocontenidos que usamos al [escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite).

Por último monta la ficha de metodología y el plan de página: URL estable con el año, cifras en texto y no solo en imagen, tabla completa y fecha de la siguiente edición. Un dato que se repite igual cada año deja de ser una pieza y se convierte en una referencia.

## Un ejemplo

```text
Usa la skill dossier-de-datos-propios.

Datos: export de nuestra encuesta anual a responsables de
operaciones logísticas (CSV adjunto, una fila por respuesta).
Campo: del 1 al 30 de octubre de 2026. Invitación por email a
nuestra base de contactos y difusión en LinkedIn.
Columnas: sector, tamaño de empresa, años en el puesto, y
nueve preguntas sobre planificación de rutas.
Vendemos software de planificación de rutas a empresas de
distribución de 50 a 500 empleados.
Queremos que nos citen cuando se hable de costes de última milla.
```

Lo que devuelve: el veredicto de qué puede afirmar esa muestra y qué no, una tabla con cada cifra junto a su base, su periodo y lo que no dice, las dos o tres cifras titulares con su frase corta y su frase con atribución, la metodología redactada y la lista de cortes descartados con el motivo.

## Cuándo no usarla

Si no tienes datos en bruto, solo cifras agregadas: se puede trabajar, pero no se pueden comprobar las bases ni abrir cortes nuevos, y la mitad del valor está ahí. Si tus datos son de menos de 30 registros, lo honesto es publicar observaciones cualitativas o esperar a la siguiente ronda. Tampoco sirve si los datos están bajo acuerdo de confidencialidad con un cliente y no se pueden anonimizar hasta que dejen de ser reconocibles.

Y no es una skill de publicación: no escribe el artículo ni toca tu CMS. Si lo que necesitas es reestructurar una página que ya existe para que se pueda citar, eso es [reescribir una página citable](/skills/reescribir-pagina-citable). Si todavía estás decidiendo por dónde empezar con todo esto, el contexto está en [cómo puede una empresa B2B aparecer en ChatGPT](/blog/aparecer-en-chatgpt-b2b).
