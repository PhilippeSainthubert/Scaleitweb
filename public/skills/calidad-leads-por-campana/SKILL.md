---
name: calidad-leads-por-campana
description: Cruza un export de leads del CRM con el informe de campañas de Google Ads y calcula, por campaña, el coste por lead cualificado, el coste por oportunidad y, si hay datos, el coste por cliente. Separa los leads que aún no han tenido tiempo de madurar, comprueba si el problema es de medición o de seguimiento comercial antes de culpar a la campaña, y decide qué campañas cortar, cuáles escalar y cuáles dejar como están. Úsala cuando pidan medir la calidad de los leads de Google Ads, saber qué campañas traen leads buenos, calcular el coste por lead cualificado o por oportunidad, decidir qué campañas pausar o a cuáles subir presupuesto, o resolver la discusión entre marketing y ventas sobre si los leads de Google valen.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/calidad-leads-por-campana
---

# Calidad de leads por campaña

Esta skill entrega una tabla por campaña de Google Ads con el coste por lead cualificado y por oportunidad, y una decisión de cortar, escalar, mantener o arreglar medición para cada una. No toca la cuenta, no reestructura campañas ni reescribe anuncios.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de leads del CRM del periodo: fecha de creación, email o ID, campaña de origen (UTM, GCLID o campo de fuente), etapa actual y, si existe, motivo de descarte.
2. Informe de campañas de Google Ads del mismo periodo: campaña, tipo de campaña, coste, clics y conversiones.
3. Qué cuenta en la empresa como lead cualificado y qué como oportunidad, en una frase cada uno.
4. Duración habitual del ciclo de venta, aunque sea aproximada.

Opcional y muy útil: importe de las oportunidades y si se ganaron, cuota de impresiones perdida por presupuesto de cada campaña, coste por oportunidad objetivo (o ticket medio y tasa de cierre para calcularlo), y fecha del primer contacto comercial de cada lead.

Si falta el punto 1 o el 2, no hay análisis: dilo y para. Si falta el 3, propón una definición (cualificado = no descartado como basura y con encaje mínimo; oportunidad = reunión celebrada o etapa equivalente), márcala como supuesto y sigue. Si falta el 4, estímalo en el paso 3 con los propios datos.

## Proceso

### Paso 1. Atribuir cada lead a una campaña

Lee cómo guarda el CRM el origen. Lo habitual es una de estas tres cosas: `utm_campaign`, un GCLID guardado en un campo oculto del formulario, o un campo de fuente escrito a mano.

- Normaliza los nombres de campaña (minúsculas, sin espacios dobles) y empareja con los del informe de Google Ads. Enseña la tabla de equivalencias cuando no sea obvia.
- Si solo hay GCLID, el CRM no te dice la campaña por sí solo. Pide al usuario el cruce GCLID a campaña o trabaja a nivel de canal y dilo.
- Calcula la tasa de atribución: leads de Google Ads con campaña identificada sobre el total de leads de Google Ads. Por debajo del 70 %, avisa de que el reparto por campaña puede estar sesgado. Por debajo del 50 %, para: el problema es de etiquetado y la entrega se reduce a cómo arreglarlo.

Error típico: dar por buenos los leads con fuente "Google" sin campaña y repartirlos a ojo. Van en una fila aparte, "sin campaña", nunca prorrateados.

### Paso 2. Comparar con lo que dice Google Ads

Compara, por campaña, los leads del CRM con las conversiones del informe.

- Si Google Ads cuenta bastante más que el CRM (más del doble), sospecha de conversiones duplicadas, de acciones secundarias contadas como principales o de clics en teléfono o email contados como lead. Señálalo: esa campaña está pujando hacia algo que no es un lead.
- Si el CRM tiene más que Google Ads, puede haber leads que llegan por otra vía con la misma UTM, o conversiones sin consentimiento que no se registran. Anótalo, no lo corrijas.

Este paso no cambia las cifras del análisis, que salen siempre del CRM. Sirve para saber en qué campañas la puja automática está aprendiendo de una señal falsa.

### Paso 3. Apartar los leads que no han madurado

Con los leads que sí llegaron a oportunidad, calcula la mediana de días entre creación del lead y paso a oportunidad. Si no hay fecha de oportunidad, usa el ciclo que dio el usuario.

- Los leads creados hace menos de esa mediana van a una cohorte "en curso". Cuentan para coste por lead y por lead cualificado, no para coste por oportunidad.
- Si más de la mitad de los leads de una campaña están en curso, esa campaña no se puede juzgar por oportunidades todavía. Dilo en su fila.

Error típico: comparar una campaña lanzada hace tres semanas con otra de hace seis meses y concluir que la nueva no genera oportunidades.

### Paso 4. Traducir las etapas del CRM

Agrupa cada etapa y motivo de descarte en cuatro estados:

- **Oportunidad**: llegó a la etapa definida como oportunidad o más allá.
- **Cualificado**: cumple la definición de lead cualificado pero no ha llegado a oportunidad.
- **No cualificado válido**: persona real de una empresa real que no encaja (tamaño, presupuesto, momento).
- **Basura**: spam, estudiantes, buscadores de empleo, proveedores, datos falsos, duplicados.

Enseña el mapeo etapa a estado en una tabla para que el usuario lo corrija. Si un motivo de descarte es ambiguo ("no interesado"), va a no cualificado válido y se marca.

La basura dice cosas distintas según la campaña: en búsqueda suele apuntar a términos de búsqueda sin negativizar, en Performance Max o Demand Gen a inventario y ubicaciones que no controlas bien.

### Paso 5. Descartar el problema comercial

Antes de culpar a la campaña, mira por campaña:

- Porcentaje de leads sin ninguna actividad comercial registrada.
- Mediana de horas hasta el primer contacto, si hay dato.

Si una campaña tiene más de un 30 % de leads sin tocar, o un primer contacto claramente más lento que el resto, su tasa a oportunidad no mide calidad. Su decisión pasa a "revisar seguimiento" y no se corta. Si el CRM no registra actividad, dilo y sigue, avisando de que este sesgo no se ha podido descartar.

### Paso 6. Calcular métricas por campaña

Para cada campaña, con el coste del periodo:

- Coste por lead (CPL).
- Coste por lead cualificado (CPLC).
- Tasa de lead a oportunidad, solo con la cohorte madura.
- Coste por oportunidad: coste imputable a la cohorte madura entre sus oportunidades. Si no puedes separar el coste por cohorte, usa coste total entre oportunidades y avisa de que favorece a las campañas antiguas.
- Si hay datos de cierre: coste por cliente e importe ganado por euro invertido.

Umbral de volumen: calcula la tasa media de lead a oportunidad de toda la cuenta. Una campaña solo se interpreta si tiene al menos tres veces los leads maduros necesarios para esperar una oportunidad a esa tasa (con un 10 %, 30 leads maduros). Por debajo, la fila sale como "sin datos suficientes" y no lleva decisión de cortar ni de escalar.

### Paso 7. Decidir

Fija el coste por oportunidad de referencia: el objetivo del usuario, o ticket medio por tasa de cierre por la fracción de ese margen que el usuario quiera gastar en captación. Si no hay ninguno, usa la mediana de las campañas con volumen y márcalo como referencia relativa.

- **Escalar**: coste por oportunidad por debajo de la referencia, tasa a oportunidad igual o superior a la media y margen para crecer (cuota perdida por presupuesto apreciable o límite de presupuesto). Si la campaña ya no pierde cuota por presupuesto, subir presupuesto apenas trae volumen: dilo.
- **Mantener**: dentro de la referencia sin margen claro, o caro pero con oportunidades de importe alto.
- **Cortar o reducir**: coste por oportunidad por encima del doble de la referencia con volumen suficiente, o más del 40 % de basura. Indica la palanca probable: términos de búsqueda, tipo de concordancia, tipo de campaña, oferta o formulario.
- **Arreglar medición**: atribución pobre o conversiones infladas según el paso 2.
- **Revisar seguimiento**: según el paso 5.
- **Sin datos suficientes** o **en curso**: esperar, con fecha aproximada en la que habrá datos.

Un CPL bajo nunca justifica escalar por sí solo. Es la métrica que más engaña en este análisis.

## Qué entregas

1. **Veredicto** en cinco líneas como máximo: qué campañas escalar, cuáles cortar, cuánto gasto del periodo fue a campañas que cortarías y si los datos son fiables.
2. **Fiabilidad del análisis**: tasa de atribución, diferencia CRM frente a Google Ads por campaña, leads en curso y supuestos tomados.
3. **Mapeo de etapas**: etapa o motivo del CRM, estado asignado.
4. **Tabla por campaña** con estas columnas: campaña, tipo, coste, leads, % basura, leads cualificados, CPLC, leads maduros, oportunidades, tasa a oportunidad, coste por oportunidad, (coste por cliente si hay), decisión, motivo en una frase.
5. **Fila "sin campaña"** con sus totales, aparte.
6. **Plan**: esta semana (cortes y negativas evidentes), este mes (escalados y pruebas), medición (lo que hay que arreglar para que el siguiente análisis sea mejor, como guardar el GCLID o importar las oportunidades a Google Ads como conversión).

Todo en una sola respuesta. Las tablas son la pieza central; el texto, corto.

## Reglas

- No inventes leads, etapas, costes ni tasas. Si un dato no está en los exports, la celda dice "sin dato".
- No rellenes campañas sin campaña identificada repartiendo leads a ojo.
- No decidas cortar ni escalar una campaña por debajo del umbral de volumen.
- No juzgues por oportunidades una campaña cuyos leads están mayoritariamente en curso.
- No prometas cuánto bajará el coste por oportunidad al cortar o escalar. Puedes decir hacia dónde se movería el gasto, no qué resultado dará.
- Marca cada supuesto con "(supuesto)" en la tabla o el texto donde se usa, y recógelos todos en la sección de fiabilidad.
- Si la conclusión es que el problema es de medición o de seguimiento comercial y no de campañas, dilo así aunque no sea lo que preguntaron.
