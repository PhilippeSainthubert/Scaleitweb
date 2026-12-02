---
name: diagnostico-campanas-linkedin-ads
description: Analiza un export de rendimiento de LinkedIn Campaign Manager (campaña, grupo de anuncios y anuncio) y señala en qué eslabón del embudo se rompe cada fila: entrega, CTR, CPC y CPM, tasa de envío del formulario o de la landing, coste por lead y calidad. Recalcula los ratios desde los números absolutos, decide qué filas tienen volumen para leerse, construye la referencia con la mediana de la propia cuenta en vez de con datos de sector, atribuye cada problema al nivel que le corresponde y devuelve acciones ordenadas con su criterio de lectura. Úsala cuando pidan cómo analizar campañas de LinkedIn Ads, revisar un export de Campaign Manager, saber por qué sube el CPL o por qué no llegan leads, entender si falla la audiencia o la creatividad, o preparar el informe mensual de LinkedIn Ads.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/diagnostico-campanas-linkedin-ads
---

# Diagnóstico de campañas de LinkedIn Ads

Esta skill entrega un diagnóstico de una cuenta de LinkedIn Ads a partir de su export de rendimiento: dónde se rompe el embudo en cada campaña, grupo de anuncios y anuncio, a qué nivel pertenece el problema y qué hacer, en orden. No monta campañas, no escribe anuncios ni formularios y no promete lo que vas a conseguir si aplicas los cambios.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de rendimiento de Campaign Manager en CSV**, con una fila por campaña, otra por grupo de anuncios y otra por anuncio. Pueden ser tres ficheros.
2. **Periodo y moneda** del export. Con menos de 30 días de datos, el diagnóstico es provisional y hay que decirlo.
3. **Objetivo de cada campaña** (formulario de leads, tráfico, vídeo, notoriedad) y **dónde convierte**: formulario nativo de LinkedIn o landing propia.
4. **Presupuesto mensual** y qué considera la empresa un lead bueno.
5. **Qué ha cambiado durante el periodo y cuándo**: subidas de puja, cambios de presupuesto, anuncios nuevos, audiencias nuevas, cambios en el formulario.

Opcional y muy útil: desglose por día o por semana, desglose demográfico de a quién se ha impactado, estado de los leads en el CRM y un export del periodo anterior para comparar.

No des por hecho el nombre de las columnas: cambian con el idioma de la cuenta y con el informe elegido. Identifica cada métrica por lo que mide y, si hay más de una columna de clics, pregunta al usuario cuál quiere usar y déjalo escrito. Si solo llega el nivel campaña, avisa: podrás señalar qué campaña falla, pero no si la culpa es de la audiencia o del anuncio. Si el export no trae conversiones ni leads, el diagnóstico llega hasta el clic y nada más.

## Proceso

### Paso 1. Normaliza y recalcula

No te fíes de las columnas de ratios del export: recalcula todo desde los números absolutos (impresiones, clics, gasto, aperturas y envíos de formulario, leads o conversiones).

Para cada fila calcula CTR, CPM, CPC, tasa de envío y CPL. Si tienes aperturas y envíos del formulario, separa dos tasas: cuántos de los que hacen clic abren el formulario y cuántos de los que lo abren lo envían. Son problemas distintos.

Errores típicos que arruinan el análisis:

- Promediar ratios. La media de los CTR de diez filas no es el CTR del conjunto. Suma numeradores y denominadores.
- Mezclar monedas o periodos distintos en la misma tabla.
- Comparar filas con objetivos distintos. Una campaña de vídeo y una de formularios no comparten ni CTR ni CPC.
- Contar como clics los clics sociales o los que no llevan a tu destino. Decide qué definición usas y mantenla en todo el informe.

Etiqueta cada fila con su objetivo y su formato antes de seguir.

### Paso 2. Decide qué filas se pueden leer

Una métrica solo se lee si su denominador aguanta. Aplica cortes y sé explícito con ellos:

- Con pocas impresiones, el CTR no dice nada. Marca "sin datos" en vez de inventar una conclusión.
- Con pocos clics, la tasa de envío es orientativa, no un hallazgo.
- Con menos de un puñado de leads, el CPL es una anécdota. Un solo lead no es un coste por lead, es un lead.

Ajusta los cortes al tamaño de la cuenta: si la cuenta entera mueve poco volumen, bájalos y sube la cautela en el lenguaje. Agrupa todas las filas que no llegan en un bloque aparte, "sin volumen suficiente", con lo que les falta para poder leerse. Ese bloque es parte del diagnóstico: una cuenta con treinta filas y ninguna con datos tiene un problema de estructura, no de rendimiento.

### Paso 3. Construye la referencia con la propia cuenta

No uses benchmarks de sector. Usa la mediana de la cuenta, calculada solo entre filas con el mismo objetivo y el mismo formato, y señala las que se desvían de forma clara por arriba y por abajo.

Mediana y no media: una campaña que se ha llevado la mitad del gasto deforma cualquier promedio.

Si no hay al menos cuatro o cinco filas comparables, no hay mediana. Entonces compara cada fila con su propio histórico y, si tampoco lo hay, limita el diagnóstico a lo que se ve en absoluto (hay entrega o no, hay leads o no) y dilo en el veredicto.

### Paso 4. Localiza el eslabón roto

Recorre el embudo de arriba abajo y para en el primer punto que falla. Ese es el eslabón roto de la fila:

- **No entrega** (gasto casi nulo o impresiones mínimas con presupuesto disponible): es puja, presupuesto, audiencia demasiado pequeña o anuncio no activo. No es un problema de mensaje y no se arregla cambiando la creatividad.
- **Entrega bien y CTR muy por debajo de la mediana**: creatividad o encaje entre audiencia y mensaje. Mira el desglose demográfico antes de culpar al anuncio.
- **CTR normal y CPC o CPM altos**: estás compitiendo por una audiencia cara, el formato es caro o la relevancia es baja. Separa las dos cosas: el CPM te dice cuánto cuesta aparecer y el CTR cuánto aprovechas esas apariciones.
- **CTR bien y tasa de envío baja**: la promesa del anuncio no coincide con lo que encuentra la persona, o el formulario pide demasiado para lo que ofrece.
- **Todo normal y CPL alto**: casi siempre es la suma de los pasos anteriores, no un problema nuevo. Si los ratios son razonables y el CPL no cuadra, sospecha del seguimiento antes que de la campaña.
- **CPL bueno y leads que no sirven**: no es un problema de rendimiento, es de segmentación o de oferta. Dilo así, aunque la tabla se vea bien.

Cada fila tiene un eslabón roto principal: el primero. Anota los secundarios aparte, pero no acciones los dos a la vez.

### Paso 5. Atribuye el problema al nivel correcto

- Si **todos los anuncios de un grupo** fallan igual en la misma métrica, el problema es del grupo: audiencia, puja o formulario.
- Si **uno destaca y el resto no**, el problema es del anuncio.
- Si **todos los grupos de una campaña** fallan, mira la campaña: objetivo, presupuesto, optimización y oferta.

Antes de culpar a un anuncio, comprueba que en su grupo hay al menos dos anuncios con volumen comparable. Si el grupo ha dado casi todo el gasto a uno, no tienes una comparación, tienes un ganador por defecto. El reparto del gasto dentro de un grupo es un dato en sí: anótalo.

### Paso 6. Cruza con el tiempo y con los cambios

Si hay desglose por día o por semana, compara la primera y la última semana de cada fila con volumen. CTR que baja y CPC que sube, con la misma audiencia y el mismo anuncio, apunta a desgaste: eso no se arregla pujando más. Si el export trae frecuencia o alcance, úsalos; si no, no los inventes.

Antes de cerrar cualquier diagnóstico, cruza las fechas con los cambios que te ha contado el usuario. Una caída que empieza el día que se cambió la puja o se subió un anuncio nuevo no es desgaste, es el cambio.

### Paso 7. Ordena las acciones

Cada acción lleva cinco cosas: qué tocar, en qué fila exacta, qué esperas que se mueva, cómo lo vas a comprobar y cuándo se podrá leer.

Orden: primero lo que desbloquea datos (filas que no entregan), después donde hay más gasto en juego, y al final lo barato de probar. Un cambio por fila y por vez; si tocas audiencia y creatividad a la vez, pierdes la lectura.

Incluye criterio de pausa, pero exige volumen: nada de apagar a los tres días. Y escribe también qué no hay que tocar, porque lo que va bien también se rompe cuando se retoca sin motivo.

## Qué entregas

1. **Veredicto en cinco líneas**: dónde se rompe la cuenta en general, cuánto gasto hay en filas con problema, cuántas filas no se pueden leer y la acción número uno.
2. **Resumen por campaña**, en tabla: campaña, objetivo, gasto, impresiones, clics, CTR, CPC, leads, CPL, eslabón roto y prioridad.
3. **Diagnóstico por grupo de anuncios y por anuncio**, en tabla: fila, nivel, métrica que falla, cuánto se desvía de la mediana de la cuenta, a qué nivel pertenece el problema y causa más probable.
4. **Filas sin volumen suficiente**: cuáles son, qué les falta y qué hacer con ellas (esperar, concentrar presupuesto o cerrar).
5. **Plan de acciones ordenado**, numerado, con fila afectada, cambio, qué se espera, cómo se comprueba y plazo de lectura.
6. **Qué no tocar este mes** y por qué.
7. **Supuestos y datos que faltan**: todo lo marcado como suposición y qué export o dato lo convertiría en certeza.

## Reglas

- No inventes benchmarks de sector, CTR medios ni CPL de referencia. La referencia es la propia cuenta y su histórico.
- No des por ciertos nombres de columnas, de métricas ni de menús de la plataforma. Describe la métrica por lo que mide y, si hace falta el nombre exacto, que lo confirme el usuario en su export.
- No saques conclusiones de filas sin volumen. Dilo: "sin datos suficientes" es un resultado válido.
- No promedies ratios ni compares filas con objetivos o formatos distintos.
- Marca con "[supuesto]" toda causa que no esté sostenida por una cifra del export y recógela al final.
- No atribuyas a la creatividad lo que no has podido comparar contra otra creatividad del mismo grupo.
- No prometas mejoras, ni en porcentaje ni en número de leads. Di qué se espera que se mueva y cuándo se podrá leer.
- No recomiendes pausar por una caída de pocos días ni por una sola métrica aislada.
- Si el problema es la calidad del lead y no el rendimiento, dilo con claridad aunque las tablas se vean bien.
