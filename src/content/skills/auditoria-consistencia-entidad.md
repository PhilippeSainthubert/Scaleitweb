---
title: "Skill para encontrar incoherencias de datos de tu empresa"
description: "Cómo encontrar las incoherencias de datos de tu empresa en internet: una skill que compara web, LinkedIn y directorios y da la corrección de cada sitio."
nombre: "Auditoría de consistencia de la entidad"
tema: geo
pubDate: 2026-12-02
necesita:
  - "Nombre comercial, dominio y países donde operas"
  - "Los datos que hoy das por buenos: razón social, año, sede, teléfono, categoría, equipo"
  - "La lista de perfiles y directorios donde sabes que apareces"
  - "Nombres antiguos, rebrandings, direcciones y teléfonos anteriores"
entrega: "El mapa de los sitios donde se describe tu empresa, la tabla de contradicciones por campo con su gravedad, el origen probable de los errores que se copian de un sitio a otro y el plan de corrección sitio por sitio con el texto a publicar y la vía para hacerlo."
herramientas: ["Web propia", "LinkedIn", "Google Business Profile", "Directorios sectoriales", "Notas de prensa"]
preguntas:
  - p: "¿Por qué importa que los datos de mi empresa coincidan en todas partes?"
    r: "Porque cuando dos fuentes publican versiones incompatibles, quien lee (una persona o un modelo) tiene que elegir una, y nadie te avisa de cuál eligió. Si el año, la sede o la categoría cambian según el sitio, pierdes el control de cómo te describen."
  - p: "¿En qué se diferencia de la ficha de entidad de marca?"
    r: "La auditoría mira hacia fuera: busca dónde apareces y qué dice cada sitio. La ficha mira hacia dentro: fija un valor por dato y escribe los textos y el marcado. Lo normal es auditar primero y cerrar la ficha después, aunque se pueden hacer en cualquier orden."
  - p: "¿Puedo corregir todos los sitios donde aparezco mal?"
    r: "No. Hay perfiles que gestionas tú, otros donde se puede pedir una corrección y otros donde no hay vía conocida. La skill separa los tres casos para que no pierdas tiempo con lo que no depende de ti."
  - p: "¿Cada cuánto conviene repetirla?"
    r: "Una vez al año basta en una empresa estable, y siempre después de un cambio de nombre, sede, equipo u oferta. Entre barridos, basta con vigilar los cinco sitios que más se ven al buscar tu marca."
---

Esta skill encuentra las incoherencias de los datos de tu empresa en internet y te dice qué corregir en cada sitio. Compara lo que dicen tu web, tu LinkedIn, tu ficha de negocio, los directorios donde apareces, las notas de prensa y los perfiles de terceros, campo a campo, y devuelve las contradicciones ordenadas por gravedad junto con el texto exacto que hay que publicar en cada sitio.

Compensa cuando llevas años acumulando fichas que nadie ha vuelto a tocar, cuando has cambiado de nombre, de sede o de oferta, o cuando sospechas que lo que se dice de ti fuera no cuadra con lo que dice tu web.

## Para qué sirve

El problema real no es que falte información sobre tu empresa, es que sobra en versiones distintas. El año de fundación cambia según dónde mires, la dirección de la oficina de hace tres mudanzas sigue en cuatro directorios, LinkedIn dice una categoría y la home dice otra, y en un par de sitios te mezclan con una empresa homónima de otro país. Quien lo lea, persona o modelo, tiene que decidir, y decide sin consultarte.

Hecho a mano falla casi siempre por lo mismo. Se revisan los cuatro perfiles que uno recuerda y se dan por buenos los veinte que no, porque el barrido se hace buscando el nombre de la marca y ya está, no el teléfono viejo ni la razón social ni el nombre anterior. Se corrigen las copias y no el origen, así que el dato malo reaparece solo cuando otro agregador vuelve a copiarlo. Y se mezclan en la misma lista una contradicción de identidad con una diferencia de mayúsculas, con lo que nadie sabe por dónde empezar.

Con un prompt suelto sale aún peor: el asistente te devuelve una lista de directorios plausibles donde "seguramente" apareces, sin haberlos mirado. Fichas inventadas, en resumen.

## Cómo trabaja

El orden está pensado para no desperdiciar trabajo.

Primero fija la columna de referencia, los valores que la empresa da por buenos, y la fecha de comprobación. Sin referencia no hay auditoría, hay una lista de versiones.

Después diseña el barrido con consultas que encuentran lo que no recuerdas: razón social completa, teléfono con y sin prefijo, dirección anterior, dominio escrito como texto, nombre del fundador junto al de la marca, nombre antiguo. Y para cuando dos búsquedas seguidas no traen nada nuevo.

Luego captura los mismos campos en todos los sitios y los normaliza antes de comparar, para que un "www" o un punto en "S.L." no se cuelen como contradicciones. Cada divergencia recibe un tipo (contradicción, desactualización, ausencia, confusión con otra entidad o eco) y una gravedad, de bloqueante a cosmética.

El paso que más tiempo ahorra viene después: rastrear el origen de los ecos. Si el mismo error aparece con la misma redacción en seis fichas, es uno copiado seis veces, y se corrige primero la fuente.

Y cierra con la parte accionable: qué se cambia en cada sitio, con qué texto, por qué vía (editas, lo solicitas o no hay forma), quién lo hace y en qué orden, más la lista de perfiles zombi y duplicados con el riesgo de cerrarlos.

## Un ejemplo

```text
Usa la skill de auditoría de consistencia de la entidad.

Somos ejemplo.com, software de gestión de almacén para industria,
España y Portugal. Razón social Ejemplo Soluciones S.L., constituida
en 2017, oficina en Zaragoza desde 2022 (antes Madrid). Hasta 2021
nos llamábamos Almacenia.

Te paso el texto de la home y del aviso legal, nuestro LinkedIn y
los seis directorios donde sé que estamos. Gestionamos la ficha de
Google y el LinkedIn; del resto no tengo accesos.
```

Lo que devuelve es el mapa de sitios encontrados con su fecha, la tabla maestra de qué dice cada uno campo a campo, las divergencias ordenadas por gravedad, el origen probable de los datos antiguos que se repiten, el plan de corrección con el texto a publicar y la vía de cada sitio, y los perfiles del nombre anterior que siguen vivos.

## Cuándo no usarla

No sirve para saber qué dice de ti un asistente de IA. Eso es medir menciones, y va antes o en paralelo: [auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca).

Tampoco fija los valores correctos ni escribe los textos y el marcado de identidad. Si al terminar la auditoría descubres que ni vosotros tenéis claro cuál es el año bueno o cómo se describe la empresa, el trabajo siguiente es la [ficha de entidad de marca para modelos](/skills/ficha-entidad-marca).

Y no esperes de ella un efecto medible en tráfico. Limpiar contradicciones no es una palanca de crecimiento: es quitar el ruido que hace que te describan mal. Lo que mueve la aguja en visibilidad va por otro lado, el de [aparecer en ChatGPT siendo una empresa B2B](/blog/aparecer-en-chatgpt-b2b).

Si la empresa es nueva, tiene dos perfiles y los creó la misma persona el mes pasado, no hay nada que auditar todavía.
