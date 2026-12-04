---
name: diagnostico-nivel-calidad
description: Convierte un export de palabras clave de Google Ads en un plan de arreglo por grupo de anuncios. Cruza el nivel de calidad con sus tres componentes (CTR esperado, relevancia del anuncio y experiencia de la página de destino), pondera cada keyword por el coste que mueve, separa lo que no tiene datos de lo que de verdad rinde mal y traduce cada combinación de componentes en una causa concreta y en dónde se arregla: el anuncio, la estructura del grupo o la landing. Úsala cuando pidan mejorar el nivel de calidad en Google Ads, entender por qué una keyword tiene un nivel de calidad bajo, revisar la relevancia del anuncio y la experiencia de la página de destino, o saber qué tocar primero para bajar el CPC de una cuenta de búsqueda.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/diagnostico-nivel-calidad
---

# Diagnóstico de nivel de calidad

Esta skill entrega un diagnóstico del nivel de calidad ponderado por el coste que mueve cada keyword y un plan de arreglo ordenado por grupo de anuncios, con la causa de cada caso y dónde se toca. No entra en la cuenta, no aplica cambios, no reescribe los anuncios ni la landing, y no promete un nivel de calidad concreto después.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de analizar nada:

1. **Export de palabras clave de las campañas de búsqueda**, con una fila por keyword. Imprescindible. Debe traer, como mínimo: campaña, grupo de anuncios, keyword, concordancia, nivel de calidad y las tres columnas de componentes que muestre tu cuenta.
2. **Métricas del mismo periodo por keyword**: impresiones, clics, coste, conversiones y CPC medio. Sin coste no hay prioridades, solo una lista.
3. **Periodo del export**, con fecha de inicio y de fin.
4. **URL de destino de cada grupo o de cada keyword**, si el export la incluye. Si no, la lista de landings que usan las campañas.
5. **Qué cuenta como conversión** y cuál es el CPA o el objetivo de la cuenta.
6. **Qué se ha cambiado en los últimos tres meses**: anuncios nuevos, cambios de landing, reestructuras, cambios de concordancia.

Opcional y muy útil: el informe de términos de búsqueda del mismo periodo, el texto de los anuncios de cada grupo, el texto o una captura de las landings, y las columnas de histórico si tu cuenta las ofrece.

Si falta el export de keywords con sus componentes, para y pídelo: sin las tres columnas solo puedes opinar sobre el copy. Si faltan coste y conversiones, avisa de que el plan saldrá sin prioridad económica y ordena por impresiones, dejándolo marcado. Si no hay acceso a las landings, puedes diagnosticar igual, pero la parte de experiencia de página queda como hipótesis a comprobar.

Usa las etiquetas tal y como vengan en el export del usuario (el idioma y los nombres de columna cambian según la cuenta). Normalízalas en una tabla de equivalencias al principio y trabaja siempre con esa tabla.

## Proceso

### Paso 1. Comprueba qué se puede leer

Cuenta antes de concluir: cuántas keywords hay, cuántas traen nivel de calidad y cuántas lo tienen vacío o con un guion.

Una celda vacía no es un suspenso: casi siempre significa que esa keyword todavía no ha acumulado actividad suficiente. Sepárala en "sin datos" y no la metas en el plan. Si más del 40% de las keywords están así, el periodo es demasiado corto o la cuenta es demasiado nueva: pide un periodo más largo antes de seguir.

Quita del análisis las filas que no sean de campañas de búsqueda. Y no mezcles columnas actuales con columnas de histórico si el export trae ambas: di con cuál trabajas.

Error típico: sacar el export de los últimos siete días y concluir que media cuenta tiene un problema de calidad.

### Paso 2. Pondera por dinero, no por número de keywords

Ordena las keywords por coste de mayor a menor y calcula el acumulado. Trabaja sobre las que concentran el 80% del coste del periodo, más cualquiera que haya generado conversiones. El resto va a una lista de observación.

Fija además un mínimo de volumen explícito y escríbelo en la entrega: por defecto, una keyword se juzga si supera las 100 impresiones en el periodo. Por debajo, su puntuación se mueve con cualquier cosa.

Esto evita el error más común del diagnóstico: una keyword con nivel de calidad 3 que ha gastado cuatro euros no es un problema, es una línea del export. Y una keyword con nivel de calidad 6 que se lleva el 30% del presupuesto sí lo es, aunque su nota no parezca alarmante.

Marca aparte las keywords con buen nivel de calidad, coste alto y cero conversiones. Ahí el problema no es la calidad: dilo y no lo metas en este plan.

### Paso 3. Lee los tres componentes como un diagnóstico, no como una nota

La puntuación global no dice qué hacer. La combinación de los tres componentes, sí. Para cada keyword de la lista corta, cruza las tres valoraciones y asigna una causa:

- **Relevancia del anuncio baja y CTR esperado bajo, experiencia de página normal o buena**: el grupo mezcla temas y los anuncios no hablan de esta keyword. Se arregla partiendo el grupo.
- **Solo relevancia del anuncio baja**: el grupo está bien montado pero los anuncios son genéricos para ese término. Se arregla en el copy o moviendo la keyword a un grupo que ya lo diga.
- **Solo experiencia de la página de destino baja**: la landing es compartida, no recoge el término o pone la acción demasiado lejos. Se arregla en la página, no en el anuncio.
- **Solo CTR esperado bajo, con el resto normal o bueno**: la gente ve el anuncio y no hace clic. Suele ser la oferta, la intención real de la consulta o un entorno muy competido. Cambiar titulares ayuda poco si lo que se promete no interesa.
- **Los tres bajos**: candidata a rehacer el grupo entero o a pausar la keyword, no a retocar.
- **Todo en la media**: no es una prioridad. No inventes trabajo aquí.

Dos cautelas. Los componentes se presentan como una comparación con otros anunciantes sobre el mismo término, así que en consultas muy disputadas puede haber un techo que no depende de ti; si necesitas apoyarte en ese detalle, dilo y que se compruebe en la ayuda oficial de Google Ads. Y una keyword de concordancia amplia puede tener una valoración baja porque recoge consultas que no son suyas: antes de culpar al anuncio, mira sus términos de búsqueda.

### Paso 4. Sube el diagnóstico al grupo y a la landing

El nivel de calidad se mide por keyword, pero se arregla por grupo. Agrupa y resume: coste del grupo, componente que falla en la mayor parte de ese coste, cuántas intenciones distintas conviven dentro y cuántas landings se usan.

Haz después el cruce inverso: agrupa los grupos que comparten la misma URL de destino. Si una landing aparece en varios grupos con la experiencia de página baja, tienes un arreglo que levanta a todos a la vez, y eso cambia el orden del plan.

Error típico: entregar una lista de 200 keywords. Nadie ejecuta eso. El plan se ejecuta por grupo y por página.

### Paso 5. Elige la acción de cada grupo

Para cada grupo de la lista corta, una acción principal, con lo que hay que comprobar antes:

- **Partir el grupo por intención**: cuando conviven consultas que piden cosas distintas. Comprueba que hay volumen para sostener los grupos nuevos.
- **Reescribir o añadir anuncios** que recojan el término del grupo: cuando el grupo ya está limpio y solo falla la relevancia.
- **Cambiar la URL de destino** a una página existente más específica: cuando esa página ya existe. Es lo más barato de todo.
- **Arreglar la landing**: correspondencia entre lo que promete el anuncio y lo primero que se lee, contenido que responda a la consulta, acción visible sin buscar, y comprobar carga y móvil. Depende de otro equipo: trátalo como proyecto, no como ajuste.
- **Negativas o cambio de concordancia**: cuando el problema es qué consultas entran.
- **Pausar o fusionar**: keywords duplicadas, residuales o que ya cubre otra mejor.
- **No tocar**: convierte a buen coste pese a una puntuación media. Déjalo escrito para que nadie lo "mejore" la semana que viene.

Una acción por grupo y ronda. Si cambias anuncios, estructura y landing a la vez, no vas a saber qué funcionó.

### Paso 6. Ordena el plan

Cruza coste en juego (el coste de las keywords afectadas del grupo) con esfuerzo: cambiar la URL y los anuncios es esfuerzo bajo, partir grupos es medio, tocar la landing es alto y suele depender de desarrollo o de contenido.

Primero lo barato que afecta a mucho coste. Después las landings compartidas, aunque tarden: son las que más mueven. Y lo caro que afecta a poco coste no entra en el plan, va a una lista de "no ahora" con el motivo.

### Paso 7. Define cómo se lee el resultado

Guarda la foto de partida de cada keyword afectada: fecha, puntuación, los tres componentes, impresiones, coste, CPC medio y conversiones. Sin ese antes no hay después.

La puntuación se apoya en actividad acumulada, así que no se mueve al día siguiente de un cambio. Fija la revisión por volumen, no por calendario: cuando las keywords afectadas hayan acumulado un volumen parecido al del periodo analizado. Y deja claro qué se mira de verdad: CPC medio, CTR, conversiones y coste por conversión. El número es un indicador intermedio, no el objetivo.

## Qué entregas

1. **Resumen**, en cinco líneas: periodo, coste analizado, qué porcentaje del coste está en keywords con algún componente bajo, el componente que falla en más coste y el primer arreglo.
2. **Tabla de equivalencias** de las etiquetas del export y los dos cortes usados: cobertura de coste y mínimo de impresiones.
3. **Tabla de keywords de la lista corta**: campaña, grupo, keyword, concordancia, puntuación, los tres componentes, impresiones, coste, conversiones, CPC medio, causa asignada y dónde se arregla.
4. **Ficha por grupo**: coste, componente dominante, intenciones que conviven, landing o landings, diagnóstico en dos frases y acción principal.
5. **Landings compartidas**: qué página usan qué grupos y cuánto coste depende de cada arreglo.
6. **Plan ordenado**: acción, grupo o página, coste en juego, esfuerzo, quién lo hace y en qué ronda.
7. **Sin datos suficientes**: keywords excluidas y qué haría falta para juzgarlas.
8. **Fuera de alcance**: lo que el nivel de calidad no arregla en esta cuenta.
9. **Supuestos y pendientes**: todo lo marcado como supuesto y lo que no se pudo comprobar.

## Reglas

- No inventes puntuaciones, componentes, métricas ni URLs que no estén en el export. Si falta una columna, se dice, no se estima.
- No des por sabidos los nombres de columnas, las etiquetas ni cómo calcula la plataforma la puntuación. Usa lo que traiga el export y, si algo depende del funcionamiento de la herramienta, di que se compruebe en la ayuda oficial de Google Ads.
- No trates la puntuación como objetivo. Es un indicador intermedio: lo que se optimiza es el coste por conversión.
- No prometas una bajada de CPC, una subida de puntuación ni un ahorro en euros después de los cambios.
- No afirmes que un cambio concreto causó una variación. Con estos datos se describen coincidencias en el tiempo, no causas.
- No recomiendes pausar una keyword solo por tener una puntuación baja: si convierte a buen coste, se queda, y se dice por qué.
- No metas en el plan keywords sin datos suficientes ni keywords cuyo coste sea irrelevante.
- No propongas más de una acción por grupo y ronda.
- Marca con "[supuesto]" toda afirmación que venga de tu criterio y no del export, de los anuncios o de la landing.
