---
title: "Verificar los datos de un artículo con IA: skill de fact-checking"
description: "Skill que revisa un borrador, saca cada cifra, cita y afirmación verificable y te da su fuente, su riesgo, una redacción segura y preguntas al autor."
nombre: "Verificación de datos y citas de un texto"
tema: contenido
pubDate: 2026-12-18
necesita:
  - "El borrador completo, con sus enlaces"
  - "Las fuentes que usó el autor: enlaces, PDF, notas o transcripciones"
  - "Quién lo firma y dónde se publica"
  - "Informes del sector o datos internos, si los hay"
entrega: "Una tabla con cada afirmación verificable del texto, su fuente declarada, si la fuente la respalda, el riesgo y una redacción alternativa segura, más las preguntas para el autor y un veredicto de publicación."
herramientas: ["Borrador del artículo", "Fuentes citadas", "Informes del sector"]
preguntas:
  - p: "¿Puede la IA verificar los datos de un artículo por sí sola?"
    r: "Solo contra fuentes que pueda leer en ese momento. De memoria puede equivocarse con la misma seguridad con la que acierta, así que la skill nunca marca un dato como comprobado si no lo ha visto en la fuente durante la revisión."
  - p: "¿Qué hago si el autor no recuerda de dónde sacó una cifra?"
    r: "Tratarla como no comprobada. La skill propone una redacción que se sostenga sin ese número, o quitar la frase, pero nunca la sustituye por otra cifra que no tenga fuente."
  - p: "¿En qué se diferencia de una revisión editorial?"
    r: "La revisión editorial mira estructura, claridad y estilo. Esta skill solo mira si lo que el texto afirma como hecho está respaldado, y deja el resto como está."
---

Esta skill verifica los datos de un artículo con IA: extrae cada cifra, cita y afirmación comprobable del borrador y la pone en una tabla con la fuente que declara el texto, si esa fuente lo dice de verdad, el nivel de riesgo y una redacción alternativa que se pueda publicar hoy. Además prepara las preguntas concretas para quien lo escribió y da un veredicto: publicar, publicar con cambios o esperar.

Compensa antes de publicar cualquier pieza que se apoye en datos: un artículo de blog con estadísticas del sector, un informe para clientes, un post con una cita de alguien conocido. Y sobre todo cuando el borrador lo ha escrito, o lo ha ayudado a escribir, un asistente de IA.

## Para qué sirve

Un dato falso en un texto B2B no se queda en el texto. Lo copia un comercial en una propuesta, lo repite otro artículo, lo recoge un asistente de IA cuando alguien pregunta por el tema. Rectificar después cuesta más que comprobar antes, y la credibilidad que se pierde no vuelve con una fe de erratas.

Hecho a mano, el problema suele ser de método: se revisan las cifras que llaman la atención y se dejan pasar las afirmaciones que suenan a sentido común, como "cada vez más empresas" o "la mayoría de compradores". Con un prompt suelto del tipo "comprueba si estos datos son correctos" es peor: el modelo responde de memoria, da por buenos datos que no ha visto en ninguna fuente y a veces inventa la fuente que los respalda.

Los fallos más habituales no son datos inventados del todo, sino datos estirados: un "hasta un 40%" que se convierte en "un 40%", un estudio de grandes empresas de otro país aplicado a pymes españolas, una cifra de hace años contada en presente o una cita resumida que aparece entre comillas como si fuera literal.

## Cómo trabaja

Primero extrae, después comprueba. Recorre el texto entero, incluidos título, destacados y pies de gráfico, y anota cada afirmación mínima con su tipo: cifra, cita, hecho, comparativa, causal, dato de producto o plataforma y afirmación sobre la propia empresa. Separarlo así evita que una frase con tres datos se revise como si fuera uno.

Luego registra qué fuente declara el propio texto para cada afirmación, antes de buscar nada. Eso ya da información: una fuente vaga del tipo "según estudios" es un aviso aunque el dato acabe siendo cierto.

Con las fuentes delante, compara cinco cosas: la cifra, la unidad, la base del estudio, la fecha y quién lo dice. Cada afirmación queda como "coincide", "coincide con matiz", "no coincide", "no aparece en la fuente" o "no comprobado". Lo que no ha visto en una fuente durante la revisión nunca pasa a comprobado.

El riesgo se asigna por el daño que haría el dato si fuera falso, no por lo probable que sea: la cifra del titular o una cita con nombre y apellidos pesan más que un dato secundario. Para lo que tiene riesgo medio o alto escribe una alternativa, de más a menos conservadora: atribuir y acotar, rebajar al alcance real, convertir en experiencia propia si el autor lo confirma, quitar la cifra o eliminar la frase.

Si buscas que el texto, además de ser correcto, sea fácil de citar por buscadores y asistentes, encaja con la guía para [escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite).

## Un ejemplo

```text
Usa la skill de verificación de datos y citas.

Te pego el borrador de un artículo para nuestro blog sobre
cómo compran software las empresas medianas. Lo ha escrito
una redactora externa con ayuda de un asistente de IA.

Tiene ocho o nueve estadísticas, una cita de un analista
del sector y dos frases sobre resultados de nuestros clientes.
Te paso los tres enlaces que ella citó. Del resto no sabemos
de dónde salen.

Lo firma nuestro director comercial y sale la semana que viene.
```

El resultado es una tabla con cada afirmación numerada. En un caso así lo esperable es ver estados distintos: alguna estadística que coincide con su fuente, otra que la fuente formula con un "hasta" que el borrador perdió, varias marcadas como no comprobadas por no tener origen, y la cita del analista con riesgo alto hasta que alguien confirme dónde la dijo. Cada fila trae su redacción alternativa. Debajo van las preguntas para la redactora y para el director comercial sobre los datos de clientes, la lista de fuentes revisadas con su fecha de consulta y el veredicto.

## Cuándo no usarla

No es una revisión editorial. Si lo que te preocupa es la estructura, la claridad o el tono, usa la skill de [revisión editorial con comentarios](/skills/revision-editorial-con-comentarios).

Tampoco crea datos. Si el artículo necesita cifras que no tienes, la skill te dirá que faltan, no las va a fabricar. Para convertir tus propios datos en estadísticas que se puedan publicar está el [dossier de datos propios](/skills/dossier-de-datos-propios).

No sustituye la revisión legal en textos sobre competidores, salud, finanzas o temas regulados: los marca con riesgo alto, pero la decisión final no es suya. Y su alcance depende de las fuentes: sin acceso a la web ni documentos, extrae y clasifica, pero no puede comprobar nada.
