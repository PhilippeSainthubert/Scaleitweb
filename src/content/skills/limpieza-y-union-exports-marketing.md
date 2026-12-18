---
title: "Unir datos de varias plataformas de marketing: skill de limpieza"
description: "Skill que une exports de Google Ads, LinkedIn Ads y GA4 en una tabla única con nombres, tipos, divisas y periodos alineados y los totales cuadrados."
nombre: "Unión y normalización de exports de marketing"
tema: analitica
pubDate: 2026-12-18
necesita:
  - "Los exports de cada plataforma, tal y como salen"
  - "El periodo y la granularidad que quieres analizar"
  - "La divisa de cada cuenta y la de destino"
  - "Para qué vas a usar la tabla"
  - "La convención de nombres de campaña, si existe"
entrega: "Una tabla única en formato largo con fechas, números, divisas y campañas normalizados, más el diccionario de columnas, la correspondencia de campañas, el cuadre de totales contra los originales y el registro de cada cambio y supuesto."
herramientas: ["Google Ads", "LinkedIn Ads", "GA4", "Hoja de cálculo"]
preguntas:
  - p: "¿Puedo sumar las conversiones de Google Ads, LinkedIn Ads y GA4 para tener el total de leads?"
    r: "No. Cada plataforma cuenta conversiones con su propio modelo y su ventana, y el mismo lead puede aparecer en varias. La skill las deja en la tabla con su definición, pero nunca las suma en un total; el número real de leads sale del CRM."
  - p: "¿Por qué no se importan el CTR o el CPC directamente del export?"
    r: "Porque al unir filas de plataformas o días distintos, promediar ratios da un resultado falso. La skill importa los numeradores y denominadores (clics, impresiones, coste) y recalcula los ratios después de unir."
  - p: "¿Qué pasa si mis campañas no siguen ninguna convención de nombres?"
    r: "La skill deduce el patrón dominante, agrupa solo lo evidente y deja lo ambiguo como pendiente de confirmar. Para que el problema no se repita el mes siguiente, conviene fijar después una nomenclatura común."
  - p: "¿Necesito saber programar para usarla?"
    r: "No. Si el asistente puede leer los ficheros y ejecutar código, te devuelve el CSV unido. Si no, trabaja con una muestra y te entrega las reglas y fórmulas para aplicarlas en tu hoja de cálculo."
---

Esta skill sirve para unir datos de varias plataformas de marketing en una sola tabla: toma los exports de Google Ads, LinkedIn Ads, GA4 u otras fuentes, los pasa al mismo formato y cuadra los totales contra los originales. Te devuelve una tabla lista para analizar, con los nombres de campaña normalizados, las fechas y los números con un solo formato, una divisa y un periodo común, más el registro de todo lo que se ha tocado.

Compensa cuando preparas un informe multicanal, cuando quieres comparar canales con el mismo criterio o cuando vas a cruzar el gasto con el CRM y cada export llega con su formato.

## Para qué sirve

El problema no es juntar ficheros, es juntarlos sin que las sumas mientan. Cada plataforma exporta a su manera: una usa coma decimal y otra punto, una pone la fecha con el día delante y otra con el mes, una añade filas de total al final, otra viene por anuncio en vez de por campaña. Los nombres de campaña tampoco ayudan: la misma campaña aparece con tres escrituras, y la de GA4 sale de una UTM que no se parece al nombre que tiene en la plataforma.

Hecho a mano, los errores no dan aviso. Se suma una fila de total como si fuera un dato y el coste sale duplicado. "1.234" se lee como uno coma dos. Se promedian los CTR de cada fila. Se crea una columna de leads sumando las conversiones de cada plataforma, cuando el mismo lead lo reclaman dos o tres, que es la misma trampa que explica [por qué el último clic te miente](/blog/atribucion-ultimo-clic-miente).

Con un prompt suelto suele salir una tabla que parece limpia, pero sin cuadre: nadie comprueba que el coste total siga siendo el del export, y las decisiones dudosas (qué campañas son la misma, qué tipo de cambio se usó) quedan sin anotar.

## Cómo trabaja

Empieza por el inventario: qué trae cada fichero, a qué nivel, en qué periodo, con qué formato de número y de fecha, y qué filas no son datos. De ahí saca los totales de control antes de tocar nada.

Después fija el esquema de destino, en formato largo, con una regla: dos métricas solo comparten columna si significan lo mismo. Clics y sesiones van separados, las conversiones de cada plataforma llevan su definición y lo que no existe en una fuente queda vacío, no a cero.

Con el esquema claro, normaliza tipos de dato, recorta todos los ficheros al mismo periodo y granularidad, y convierte divisas guardando siempre el coste original. Los ratios no se importan: se recalculan al final.

Los nombres de campaña van después, con una tabla de correspondencia donde solo se agrupa lo evidente y lo ambiguo queda pendiente. Si ya tenéis una [nomenclatura de campañas](/skills/nomenclatura-campanas-ads), se aplica esa.

Cierra con el cuadre fichero a fichero. El orden importa: si mapeas campañas antes de limpiar formatos, agrupas filas con números mal leídos, y si no cuadras al final, no sabes si la tabla dice lo mismo que los originales.

## Un ejemplo

```text
Usa la skill de unión y normalización de exports de marketing.

Te adjunto cuatro ficheros del último trimestre: Google Ads por
campaña y día, LinkedIn Ads por campaña y día (la cuenta está en
dólares), GA4 con sesiones y eventos clave por campaña de UTM y
día, y el informe de envíos de la newsletter.

Quiero la tabla en euros y por semana, empezando en lunes, para
montar el informe trimestral. No tenemos una convención de nombres
cerrada. Finanzas usa el tipo de cambio medio mensual del banco.
```

Lo que devuelve es un resumen corto con los avisos que cambian la lectura, el inventario de los cuatro ficheros con sus problemas de formato, el diccionario de columnas indicando qué se puede sumar entre plataformas, la correspondencia de campañas con su estado, la tabla unida, el cuadre de cada total contra su export y la lista de lo que necesita tu confirmación. Con esa tabla ya puedes montar el [informe mensual de marketing](/skills/informe-mensual-marketing) sin rehacer sumas.

## Cuándo no usarla

No interpreta los resultados ni dice qué canal funciona mejor. Su trabajo acaba cuando los datos están limpios y cuadrados.

No resuelve la atribución. Puede poner las conversiones de cada plataforma una al lado de otra, pero no decide cuál tiene razón ni cuántos leads reales hubo: eso sale del CRM.

No reconstruye datos que no están. Si un export llega recortado, o una cuenta está en otra zona horaria y solo tienes datos diarios, la skill lo avisa pero no lo puede arreglar.

Tampoco es para limpiar listas de contactos ni ficheros que vas a importar al CRM: esa tarea tiene otras reglas (duplicados de personas, emails, campos obligatorios) y otra skill.
