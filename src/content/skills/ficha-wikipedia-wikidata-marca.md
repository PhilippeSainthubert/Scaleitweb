---
title: "Cómo salir en Wikipedia y Wikidata: skill para tu empresa B2B"
description: "Skill que evalúa si tu empresa cumple los criterios de Wikipedia y Wikidata y prepara fuentes, propiedades y borrador para que la IA la reconozca."
nombre: "Preparar la entrada en Wikipedia y Wikidata"
tema: geo
pubDate: 2026-12-14
necesita:
  - "Nombre comercial, razón social, dominio y país"
  - "Fundación, sede, fundadores, director general y sector"
  - "Lista de apariciones en medios con enlace y fecha"
  - "Entradas o borradores que ya existan en Wikipedia o Wikidata"
  - "Quién va a editar y su relación con la empresa"
entrega: "Un veredicto sobre si procede Wikipedia, solo Wikidata o todavía ninguna, con la tabla de fuentes filtradas, las propiedades de Wikidata con su referencia, un borrador neutral citado frase a frase y la declaración de conflicto de interés."
herramientas: ["Wikipedia", "Wikidata", "Hemeroteca de medios"]
preguntas:
  - p: "¿Puedo escribir yo el artículo de Wikipedia de mi empresa?"
    r: "Puedes preparar el borrador, pero tienes conflicto de interés y debes declararlo. Lo recomendable es proponerlo y que lo revise alguien sin vínculo con la empresa, siguiendo las normas de la edición de Wikipedia en la que quieras estar."
  - p: "¿Las notas de prensa cuentan como fuentes para Wikipedia?"
    r: "No como fuentes independientes. Una nota de prensa reproducida en muchos medios sigue siendo lo que dice la empresa de sí misma. Hace falta cobertura que un medio haya decidido escribir por su cuenta y en la que la empresa sea el tema."
  - p: "¿Qué es más fácil, Wikipedia o Wikidata?"
    r: "Wikidata suele tener un umbral de notabilidad más amplio que Wikipedia, así que muchas empresas pueden estar en Wikidata sin tener artículo. Aun así, cada dato necesita referencia y hay que leer su política antes de crear el elemento."
  - p: "¿Estar en Wikidata hace que ChatGPT me reconozca?"
    r: "Ayuda a que exista un registro estructurado y verificable de tu empresa, pero nadie puede garantizar que un modelo lo use. La skill lo plantea como una pieza más de la coherencia de tu entidad, no como un atajo."
---

Para salir en Wikipedia y Wikidata, una empresa necesita antes cobertura independiente que lo sostenga, y esta skill empieza justo por ahí: filtra tus apariciones en medios, te dice si hoy procede un artículo, solo un elemento de Wikidata o ninguno todavía, y prepara el material para proponerlo. Compensa cuando quieres que los asistentes de IA te reconozcan como entidad y no sabes si tu empresa cumple los criterios o si vas a perder el tiempo con un borrador que acabará borrado.

## Para qué sirve

Wikipedia y Wikidata son fuentes estructuradas y muy enlazadas, por eso tantas marcas quieren estar. El problema es que casi todas llegan con lo que no sirve: notas de prensa replicadas, entrevistas al fundador, rankings de pago, perfiles en directorios. Con eso se escribe un artículo que parece completo, lo publica alguien de la empresa y en pocos días está marcado como promocional o propuesto para borrado, con la discusión a la vista de cualquiera.

Con un prompt suelto pasa algo parecido: el asistente redacta un artículo correcto en la forma, con adjetivos de folleto, frases sin fuente y datos deducidos. Y nadie te avisa de lo más importante, que es el conflicto de interés: quien trabaja para la empresa tiene que declararlo y no debería publicar directamente.

## Cómo trabaja

Primero comprueba qué existe ya, porque crear un segundo elemento de Wikidata o reabrir un artículo borrado sin leer por qué se borró es el error más caro.

Después pasa cada aparición en medios por cuatro filtros: independiente, fiable, significativa y sobre la empresa, no sobre su fundador. Solo con esa tabla delante da el veredicto. El orden es deliberado: el borrador se escribe al final porque depende de lo que las fuentes permitan decir, no de lo que a la empresa le gustaría contar.

Luego resuelve quién edita y cómo se declara el vínculo, prepara el elemento de Wikidata con etiqueta, descripción, alias y propiedades, cada una con su referencia, y redacta el borrador en tono enciclopédico con una cita por frase. Cierra con la coherencia: que la web, el marcado Organization, LinkedIn y Wikidata digan lo mismo. Si aún no tienes esos datos unificados, conviene hacer antes la [ficha de entidad de marca](/skills/ficha-entidad-marca).

## Un ejemplo

```text
Usa la skill de preparar la entrada en Wikipedia y Wikidata.

Somos ejemplo.com, software de gestión de almacenes para
industria, con sede en Zaragoza. Te paso razón social, fecha
de fundación y fundadores. Abajo van 14 enlaces a medios
donde hemos salido, con fecha.

No tenemos nada en Wikidata que yo sepa. Editaría yo, que
soy la responsable de marketing.
```

Lo que devuelve es un veredicto en tres líneas, la tabla con cada enlace filtrado y si cuenta o no, una lista de qué tipo de cobertura cambiaría el veredicto, el elemento de Wikidata con su tabla de propiedades y referencias, el borrador del artículo si procede, el texto para declarar el conflicto de interés y la lista de lo que queda por verificar. Si de los catorce enlaces la mayoría son la misma nota de prensa, te lo dirá así.

## Cuándo no usarla

No sirve para conseguir cobertura en medios: si el veredicto es "todavía no", el trabajo está fuera de Wikipedia, en las fuentes donde la IA se informa, y eso lo ordena el [plan de presencia en fuentes citadas](/skills/plan-presencia-en-fuentes-citadas).

No la uses para corregir un artículo que ya existe y no te gusta. Se puede proponer cambios con fuente en la página de discusión, pero borrar críticas publicadas no es una opción y la skill no te va a ayudar con eso.

Tampoco esperes un efecto rápido en las respuestas de los asistentes. Estar en Wikidata es una pieza de la coherencia de tu entidad, no la única; para ver el resto de caminos, lee [cómo aparecer en ChatGPT siendo una empresa B2B](/blog/aparecer-en-chatgpt-b2b).
