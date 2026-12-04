---
title: "Mejorar el nivel de calidad en Google Ads: skill de diagnóstico"
description: "Cómo mejorar el nivel de calidad en Google Ads: una skill que cruza CTR esperado, relevancia y experiencia de página y entrega el plan por grupo."
nombre: "Diagnóstico de nivel de calidad"
tema: google-ads
pubDate: 2026-12-04
necesita:
  - "Export de palabras clave de búsqueda con el nivel de calidad y sus tres componentes"
  - "Impresiones, clics, coste y conversiones del mismo periodo"
  - "El periodo del export, con fecha de inicio y de fin"
  - "Las URLs de destino de cada grupo o la lista de landings"
  - "Qué cuenta como conversión y cuál es el objetivo de coste"
entrega: "Un diagnóstico de las keywords que concentran el coste, con la causa detrás de cada componente bajo, y un plan de arreglo ordenado por grupo de anuncios y por landing, con coste en juego, esfuerzo y cómo se lee el resultado."
herramientas: ["Informe de nivel de calidad", "Google Ads", "URLs de destino", "Informe de términos de búsqueda"]
preguntas:
  - p: "¿Por qué una keyword tiene el nivel de calidad bajo?"
    r: "Depende de cuál de los tres componentes falla. Relevancia baja apunta a que el grupo mezcla temas y los anuncios no hablan de esa keyword; experiencia de página baja apunta a la landing; CTR esperado bajo con el resto correcto suele ser la oferta o la intención de la consulta. La skill asigna la causa combinación a combinación."
  - p: "¿Cuánto tarda en subir el nivel de calidad tras un cambio?"
    r: "No se mueve al día siguiente, porque se apoya en actividad acumulada. Por eso la skill fija la revisión por volumen y no por calendario: cuando las keywords afectadas hayan acumulado un volumen parecido al del periodo analizado."
  - p: "¿Hay que arreglar todas las keywords con puntuación baja?"
    r: "No. La skill trabaja sobre las que concentran el 80% del coste y las que convierten. Una keyword con puntuación 3 que ha gastado cuatro euros no es un problema; una con puntuación 6 que se lleva un tercio del presupuesto sí lo es."
  - p: "¿Sirve si no tengo acceso a la landing?"
    r: "Sirve a medias y la skill lo deja marcado. Podrás diagnosticar relevancia, estructura de grupos y concordancias, pero la parte de experiencia de página se queda como hipótesis pendiente de comprobar."
---

Esta skill coge tu export de palabras clave de las campañas de búsqueda, con el nivel de calidad y sus tres componentes, y devuelve un plan de arreglo ordenado por grupo de anuncios. Para mejorar el nivel de calidad en Google Ads no sirve mirar la puntuación global keyword a keyword: lo que dice qué hacer es la combinación de CTR esperado, relevancia del anuncio y experiencia de la página de destino, y cuánto dinero mueve cada caso.

Compensa cuando una cuenta tiene el CPC alto y nadie sabe por dónde empezar, cuando heredas campañas con puntuaciones bajas repartidas sin patrón claro, o cuando hay que decidir entre reescribir anuncios, partir grupos o pedirle una landing nueva a otro equipo.

## Para qué sirve

El problema de este informe es que invita a leerlo como un boletín de notas. Se ordena por puntuación de menor a mayor, se hace una lista de las que están en 3 y 4, y se acaba dedicando una tarde a keywords que entre todas han gastado treinta euros. Mientras tanto, la keyword que se lleva un tercio del presupuesto con un 6 y una experiencia de página por debajo de la media no sale en la lista, porque un 6 no parece una urgencia.

El segundo error es tratar la puntuación como objetivo. Es un indicador intermedio: lo que se optimiza es el coste por conversión. Hay keywords con puntuación media que convierten a buen precio y a las que no hay que tocar nada, y conviene dejarlo escrito para que nadie las "mejore" el mes siguiente.

El tercero es confundir una celda vacía con un suspenso. Si la keyword no ha acumulado actividad suficiente, no hay dato, y pausarla por eso es tirar información que todavía no has recogido.

Con un prompt suelto sale una lista de consejos genéricos: mete la keyword en el titular, mejora la landing, sube la relevancia. Eso ya lo sabes. Lo que falta es el cruce entre los tres componentes, el coste y la estructura, que es donde está [la parte del nivel de calidad sobre la que de verdad se puede actuar](/blog/mejorar-nivel-calidad-google-ads).

## Cómo trabaja

El orden está pensado para no gastar esfuerzo donde no hay dinero ni datos.

Primero comprueba qué se puede leer: cuántas keywords traen puntuación, qué periodo cubre el export y qué filas hay que sacar. Después pondera por coste, no por número de keywords, y fija dos cortes explícitos que quedan escritos en la entrega: qué porcentaje del coste se cubre y qué volumen mínimo hace falta para juzgar una keyword.

Solo entonces lee los componentes, y los lee combinados. Relevancia baja junto a CTR esperado bajo apunta a un grupo que mezcla temas. Experiencia de página baja en solitario apunta a la landing y no al anuncio. CTR esperado bajo con todo lo demás correcto suele ser la oferta o la intención real de la consulta, y ahí cambiar titulares ayuda poco.

El último paso sube el diagnóstico al nivel donde se ejecuta. El nivel de calidad se mide por keyword pero se arregla por grupo y por página, así que agrupa los grupos que comparten landing: cuando la misma URL aparece en varios con la experiencia por debajo de la media, un solo arreglo levanta a todos y eso cambia el orden del plan. Cierra con el reparto por esfuerzo y con la foto de partida que hace falta para poder leer el resultado más tarde.

## Un ejemplo

```text
Usa la skill de diagnóstico de nivel de calidad.

Adjunto el export de palabras clave de las tres campañas de
búsqueda, del 1 de septiembre al 30 de noviembre, con nivel
de calidad, los tres componentes, impresiones, clics, coste
y conversiones. Te paso también la URL de destino de cada
grupo y el informe de términos de búsqueda del mismo
periodo. La conversión es solicitar una demo y el CPA
objetivo está en el documento. En octubre cambiamos los
anuncios de la campaña genérica.
```

Lo que devuelve es el resumen con el componente que falla en más coste, la tabla de keywords de la lista corta con su causa asignada, la ficha de cada grupo, el cruce de landings compartidas, el plan ordenado por coste en juego y esfuerzo, y lo que queda fuera de alcance.

## Cuándo no usarla

No la uses con un export de pocos días o de una cuenta recién lanzada: la mayoría de las keywords no tendrán dato y el diagnóstico será ruido. Tampoco si el problema es que las campañas no traen oportunidades aunque el CPC esté bien: eso no se arregla por aquí.

Si el diagnóstico concluye que varios grupos mezclan intenciones, el arreglo ya no es de nivel de calidad sino de arquitectura, y lo cubre [la skill de reestructura de cuenta de Google Ads](/skills/reestructura-cuenta-google-ads). Y si lo que se cuela son consultas que no te interesan, empieza por [limpiar los términos de búsqueda](/skills/limpieza-terminos-busqueda-b2b) antes de tocar nada más.
