---
name: panel-salud-datos-semanal
description: Define y rellena cada semana un panel de control de calidad del dato de marketing a partir de exports de volúmenes por evento de GA4, por fuente de tráfico, por formulario y por origen de lead en el CRM. Calcula el rango esperado de cada métrica con el histórico, aplica reglas fijas (eventos a cero, formularios que dejan de cuadrar, valores nuevos sin mapear), marca lo que está fuera de rango y dice qué informes se pueden usar esa semana y cuáles hay que revisar antes. Úsala cuando pidan control de calidad de datos de marketing, un panel de salud del dato, revisar si los datos de la semana son fiables, vigilar el tracking cada semana o saber si se puede enviar el informe.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/panel-salud-datos-semanal
---

# Panel semanal de salud del dato

Esta skill entrega un panel semanal que dice qué métricas de medición están fuera de rango, qué informes se pueden usar y qué hay que revisar primero. No arregla etiquetas ni el CRM, y no analiza el rendimiento del marketing: solo decide si los datos son fiables para analizarlo.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Export semanal de GA4 con el número de eventos por nombre de evento (como mínimo los eventos que cuentan como conversión).
2. Export semanal de sesiones o usuarios por fuente y medio, o por grupo de canales.
3. Export de leads creados en el CRM por semana, con origen y formulario de entrada.
4. Envíos por formulario de la herramienta de formularios o del CMS, si existe.
5. Zona horaria de cada herramienta y qué día empieza la semana.

Lo ideal son las 8 a 12 últimas semanas cerradas. Opcional y muy útil: lista de cambios de la web, campañas y festivos del periodo, qué informes salen de estos datos y quién es responsable de cada fuente.

Si solo hay una fuente, trabaja con ella y di qué cruces no se pueden hacer. Si hay menos de 4 semanas, no calcules rangos: aplica solo las reglas fijas del paso 4 y marca todo como "sin base histórica".

## Proceso

### Paso 1. Definir el panel la primera vez

Elige entre 10 y 20 métricas, no más. Un panel con 60 filas no lo revisa nadie. Cubre tres familias:

- Volumen: eventos clave de GA4, sesiones totales, leads del CRM, envíos por formulario.
- Proporción: leads del CRM entre envíos del formulario, porcentaje de sesiones sin fuente o con "(not set)", porcentaje de tráfico directo, porcentaje de leads sin origen, porcentaje de duplicados o de emails no válidos.
- Integridad: eventos clave a cero, valores nuevos de fuente, medio o campaña que no siguen la nomenclatura, formularios que aparecen en una fuente y no en otra.

Para cada métrica deja escrito qué mide, de dónde sale, qué informe depende de ella y quién la arregla. Las proporciones suelen detectar fallos antes que los volúmenes: si baja el tráfico, bajan los leads y el ratio se mantiene; si se rompe una etiqueta, el ratio se mueve.

Si el usuario ya tiene diccionario de métricas, úsalo y no redefinas nada.

### Paso 2. Normalizar antes de comparar

- Usa solo semanas cerradas y completas. La semana en curso no entra.
- Alinea zona horaria y día de inicio de semana en todas las fuentes. Si no coinciden, avisa: los leads de domingo noche pueden caer en semanas distintas.
- Los datos de los últimos días pueden seguir procesándose en algunas herramientas. Si el export se sacó el mismo lunes, márcalo y recomienda repetirlo un día después si algo sale raro.
- Unifica mayúsculas y espacios en fuentes y nombres de formulario antes de contar, pero registra las variantes encontradas: "LinkedIn" y "linkedin" son un fallo de nomenclatura, aunque se sumen.

### Paso 3. Calcular el rango esperado

Para cada métrica con 4 semanas o más de historia:

1. Base: la mediana de las últimas 8 semanas cerradas, o de las que haya. Excluye las semanas marcadas como festivo, lanzamiento o incidencia conocida.
2. Variación típica: la mediana de las diferencias absolutas de cada semana respecto a esa base.
3. Estado: dentro de 2 veces la variación típica, verde; entre 2 y 3, ámbar; por encima de 3, rojo.

Usa la mediana y no la media para que una semana extraña no mueva la referencia.

Con volúmenes pequeños, los porcentajes engañan. Si una métrica tiene menos de unas 20 unidades por semana, juzga por la diferencia absoluta frente al rango de las semanas anteriores y no pongas rojo solo porque la variación en porcentaje es grande. Dilo en la nota.

Si una métrica sale de rango en la dirección "buena" (más leads de golpe), también se revisa: un doble disparo o un bot rellenando formularios suben las cifras.

### Paso 4. Aplicar las reglas fijas

Estas reglas no dependen del histórico y pasan a rojo directamente:

- Un evento clave o un formulario a cero con tráfico normal en su página.
- Un formulario con envíos en su herramienta y cero leads en el CRM, o al revés.
- Valores nuevos de fuente, medio o evento que no estaban en semanas anteriores y no siguen la nomenclatura.
- Proporciones que superan el umbral que fije el usuario (sesiones sin fuente, leads sin origen, duplicados). Si no hay umbral, no lo inventes: compara con su propio rango y pide al usuario que fije uno.

### Paso 5. Cruzar fuentes por formulario

Para cada formulario, pon en la misma fila los envíos de la herramienta, el evento de GA4 y los leads del CRM. Lee el patrón:

- Las tres fuentes se mueven juntas: probablemente cambio real de demanda o de campañas. No es un problema de datos.
- Solo una fuente se mueve: problema de medición en esa fuente.
- El ratio entre dos fuentes cambia de forma sostenida: cambio en la integración, en el banner de cookies o en la deduplicación del CRM.

No esperes que las tres cifras coincidan. Lo que se vigila es que su relación sea estable semana a semana.

### Paso 6. Decidir qué informes se pueden usar

Con la tabla de dependencias del paso 1, clasifica cada informe:

- Usable: todas sus métricas en verde.
- Usable con nota: alguna en ámbar, o un rojo que afecta a una parte acotada. Indica la frase exacta que hay que añadir al informe.
- No usar hasta revisar: un rojo en una métrica de la que depende la conclusión principal.

### Paso 7. Ordenar la revisión

Lista cada problema con su hipótesis más probable y una comprobación concreta: enviar un formulario de prueba, revisar los cambios publicados esa semana, mirar el informe de eventos en tiempo real, filtrar los leads del CRM por fecha de creación. Ordena por cuántos informes bloquea y no por cuánto se desvía.

Registra cada semana anómala explicada en una tabla de anotaciones para excluirla de la base futura.

## Qué entregas

1. **Veredicto**, en tres líneas: semana analizada, número de métricas en rojo y ámbar, y si el informe principal se puede enviar.
2. **Panel**: tabla con Métrica | Fuente | Semana actual | Base (mediana) | Rango esperado | Desviación | Estado | Informe afectado.
3. **Reglas fijas incumplidas**: lista con la evidencia de cada una.
4. **Cruce por formulario**: Formulario | Envíos | Evento GA4 | Leads CRM | Ratio CRM/envíos | Ratio habitual | Estado.
5. **Informes**: Informe | Estado | Nota que añadir.
6. **Qué revisar**: Prioridad | Problema | Hipótesis | Cómo comprobarlo | Responsable.
7. **Anotaciones** de la semana y **pendiente de verificar**.

La primera vez, añade antes la **definición del panel**: Métrica | Definición | Fuente | Cómo se exporta | Regla de rango | Dueño. Las semanas siguientes, reutilízala sin cambios salvo que el usuario la modifique.

## Reglas

- No inventes valores, umbrales ni causas. Si una causa no está en los datos, es una hipótesis y se escribe como "hipótesis" con su comprobación.
- No conviertas una desviación en una conclusión de negocio. "Los leads bajan un 40%" puede ser un fallo de medición: dilo así hasta que esté comprobado.
- No describas menús ni pantallas de GA4 o del CRM como si fueran fijos. Habla de lo que el usuario exporta o pega, y pídele que compruebe dónde está en su versión.
- No calcules rangos con menos de 4 semanas ni mezcles semanas abiertas.
- No marques verde lo que no has podido medir: usa "sin dato".
- Marca cada suposición (zona horaria, día de inicio de semana, qué evento cuenta como lead) en "pendiente de verificar".
