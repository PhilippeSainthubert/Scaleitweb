---
name: deteccion-solapamiento-audiencias
description: Detecta dónde se solapan las audiencias de una cuenta de paid social (Meta Ads, LinkedIn Ads) a partir de sus definiciones y de los datos de entrega. Separa el solapamiento que no importa del que hace competir a dos conjuntos de anuncios entre sí, del que canibaliza presupuesto o se atribuye conversiones ajenas y del que existe porque falta una exclusión. Devuelve la matriz de exclusiones a aplicar, con el motivo de cada celda y el tamaño que le queda a cada audiencia. Úsala cuando pidan revisar el solapamiento de audiencias en campañas, saber si dos conjuntos de anuncios compiten, ordenar exclusiones entre prospección y retargeting, o entender por qué sube el CPM al lanzar una audiencia nueva.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/deteccion-solapamiento-audiencias
---

# Detección de solapamiento entre audiencias

Esta skill entrega un diagnóstico de qué audiencias se pisan, qué cuesta cada solapamiento y la matriz de exclusiones que lo ordena. No crea audiencias nuevas ni rediseña la estructura de la cuenta, y no aplica cambios en la plataforma.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio:

1. La lista de conjuntos de anuncios (o campañas, en LinkedIn) activos, con su objetivo y la definición de la audiencia: qué incluye, qué excluye, ubicaciones y si la plataforma puede ampliar la segmentación por su cuenta.
2. Qué contiene cada audiencia personalizada o lista: visitantes de qué páginas y en qué ventana, clientes, oportunidades abiertas, leads, lookalikes y de qué lista salen.
3. Export de entrega de las últimas 4 a 8 semanas por conjunto de anuncios y por semana: gasto, impresiones, alcance, frecuencia, CPM, clics, resultados y coste por resultado.

Opcional y muy útil:

- Los porcentajes de la herramienta de solapamiento de audiencias de Meta para los pares que el usuario haya comprobado, pegados tal cual.
- El alcance a nivel de campaña o de cuenta del mismo periodo, para compararlo con la suma del alcance de los conjuntos.
- Tamaño estimado de cada audiencia y de las listas subidas (filas subidas y filas que la plataforma reconoce).
- Leads u oportunidades del CRM con la campaña de origen.

Si falta el export de entrega, trabaja solo con las definiciones y dilo arriba: podrás señalar dónde falta una exclusión, pero no cuánto cuesta. Si faltan las definiciones de las listas, no supongas su contenido: marca esas audiencias como "contenido sin confirmar".

## Proceso

### Paso 1. Inventario de audiencias en una tabla

Para cada conjunto activo anota: plataforma, objetivo, fase (prospección fría, prospección cualificada, retargeting, clientes), audiencia incluida, audiencias excluidas, si hay ampliación automática activa y tamaño estimado.

Errores típicos que aparecen ya aquí:

- Ampliación automática activa en retargeting: la definición deja de limitar a quién se entrega, y cualquier conclusión sobre esa audiencia queda en duda. Que el usuario compruebe la configuración.
- Dos conjuntos con la misma audiencia y objetivos distintos sin razón documentada.
- Listas de clientes u oportunidades que existen en la cuenta y no se excluyen en ningún sitio.

### Paso 2. Solapamiento por definición

Cruza las audiencias por pares y clasifica cada par en uno de estos tipos:

- **Contención**: una audiencia está dentro de la otra por construcción. Los visitantes de la página de precios están dentro de los visitantes de toda la web; un lookalike suele contener parte de su lista de origen si no se excluye.
- **Mismas personas, distinto criterio**: dos segmentaciones por intereses, cargos o sectores que describen a la misma gente con otras palabras.
- **Embudo sin cortar**: la audiencia de prospección incluye a quien ya está en retargeting, en el CRM o ya es cliente.
- **Sin relación real**: comparten alguna condición pero apuntan a públicos distintos.

Solo los tres primeros pasan al paso siguiente. Si no puedes saber si dos segmentaciones por intereses describen a la misma gente, márcalo como "probable" y pide el dato de la herramienta de solapamiento.

### Paso 3. Medir el solapamiento con lo que haya

Usa la mejor fuente disponible, en este orden:

1. **Porcentaje de la herramienta de solapamiento de Meta**, si el usuario lo ha pegado. Pide que indique sobre qué audiencia está calculado: un porcentaje alto sobre la audiencia pequeña dice que está casi dentro de la grande, no que sean iguales.
2. **Alcance duplicado**: suma del alcance de los conjuntos de una campaña menos el alcance de la campaña en el mismo periodo. Como el alcance agregado cuenta a cada persona una vez, la diferencia son personas alcanzadas por más de un conjunto. Si supera una cuarta parte de la suma, merece atención.
3. **Por definición**, cuando no hay números: alto, medio o bajo, marcado como estimación.

Como criterio de trabajo de esta skill, no como regla de ninguna plataforma: por debajo del 20 % de solapamiento no se toca nada salvo que haya contención de embudo; entre el 20 y el 40 % se vigila; por encima del 40 % se decide. Las exclusiones de embudo (clientes, oportunidades, retargeting dentro de prospección) se aplican siempre, sea cual sea el porcentaje.

### Paso 4. Qué cuesta cada solapamiento

Busca en el export semanal la señal que confirma el daño. Clasifica cada par con un solo efecto principal:

- **Competencia en subasta**: los dos conjuntos optimizan al mismo resultado sobre la misma gente. Señales: el CPM de uno sube en las semanas en que el otro arranca o sube presupuesto, la frecuencia de cuenta crece más que la de cada conjunto, o uno de los dos deja de gastar lo asignado.
- **Canibalización de atribución**: prospección se lleva conversiones de gente que ya estaba en el embudo. Señal: un conjunto de prospección con coste por resultado mucho mejor que el resto y leads que, en el CRM, ya existían o venían de retargeting. Sin CRM, déjalo como hipótesis.
- **Gasto en quien no toca**: clientes u oportunidades abiertas recibiendo anuncios de captación. Sin tamaño de lista ni CRM, se señala sin cifra.
- **Sin efecto visible**: hay solapamiento pero las métricas no se mueven. Se documenta y no se toca.

No atribuyas al solapamiento lo que puede venir de otra causa. Si el CPM sube en todos los conjuntos a la vez, incluidos los que no se solapan con nada, es subasta o estacionalidad, no competencia interna.

### Paso 5. Decidir quién se queda a cada persona

Para cada par con efecto, decide qué conjunto conserva a la gente común. Regla general: se queda la audiencia más pequeña y de mayor intención, y la amplia la excluye. El orden de prioridad por defecto:

1. Clientes actuales: fuera de todo lo que sea captación.
2. Oportunidades abiertas: fuera de prospección y de retargeting genérico.
3. Retargeting caliente (páginas de precios, demo, formularios empezados): fuera del retargeting templado.
4. Retargeting templado (visitas al blog, vídeo visto, interacción): fuera de prospección.
5. Prospección.

Si el usuario tiene una razón para otro orden (por ejemplo, una campaña de venta cruzada que busca clientes), respétala y anótala.

### Paso 6. Comprobar que la exclusión no rompe nada

Antes de proponer cada exclusión, revisa:

- **Tamaño resultante**: si la audiencia queda tan pequeña que no puede gastar su presupuesto, propone fusionar los dos conjuntos en lugar de excluir.
- **Listas viejas**: una lista de clientes subida hace meses no excluye a los nuevos. Pide que se actualice.
- **Coincidencia baja**: si la plataforma reconoce pocas filas de una lista, la exclusión protege menos de lo que parece.
- **Ventanas**: excluir de prospección a los visitantes de 30 días no saca a los de 31. Alinea las ventanas.

## Qué entregas

1. **Veredicto** en cuatro líneas: cuántos pares se solapan con efecto, el más caro, exclusiones de embudo que faltan y nivel de confianza (con datos de entrega, con herramienta de solapamiento o solo por definición).
2. **Inventario**: tabla con Conjunto | Plataforma | Fase | Incluye | Excluye hoy | Ampliación automática | Tamaño.
3. **Pares con solapamiento**: tabla con Conjunto A | Conjunto B | Tipo | Solapamiento (número y fuente, o "estimado") | Efecto | Señal en los datos | Decisión.
4. **Matriz de exclusiones**: filas con cada conjunto que recibe la exclusión, columnas con cada audiencia a excluir. Cada celda dice "Excluir", "Ya excluida", "No" o "Revisar", y debajo de la tabla, una nota numerada por cada "Excluir" y cada "Revisar" con el motivo y el tamaño estimado que queda.
5. **Orden de aplicación**: primero las exclusiones de embudo, después las de competencia, una tanda cada vez, y qué métrica mirar en las dos semanas siguientes para saber si funcionó.
6. **Pendiente de verificar**: todo lo que depende de un dato que no estaba en el material.

## Reglas

- No inventes porcentajes de solapamiento, tamaños de audiencia ni tasas de coincidencia. Si no están en los datos, escribe "sin dato".
- Marca cada conclusión como "medido" (sale de los datos), "estimado" (sale de las definiciones) o "hipótesis" (posible, pendiente de comprobar).
- No des por hecho cómo funciona una opción de la plataforma que no puedes ver. Si una conclusión depende de una configuración, pide al usuario que la compruebe.
- No prometas que las exclusiones bajarán el coste. Dicen a quién no pagar dos veces; el efecto se mide después.
- No propongas exclusiones en cadena que dejen audiencias sin capacidad de gasto. Antes que eso, fusiona.
