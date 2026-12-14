---
name: analisis-ventana-conversion-b2b
description: Calcula cuánto tarda de verdad un contacto B2B en pasar a lead, a oportunidad y a cliente, por segmento, a partir de un export del CRM con fechas de primer contacto, de oportunidad y de cierre. Corrige el sesgo de las oportunidades abiertas, trabaja con percentiles y no con medias, y traduce los tiempos en la ventana de atribución y el periodo de lectura que debe usar cada informe. Úsala cuando pregunten cuánto tarda en cerrarse un lead B2B, cuál es el ciclo de venta real, qué ventana de conversión poner en las campañas, cuándo se puede juzgar una campaña o por qué los informes del mes dicen que marketing no genera ventas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/analisis-ventana-conversion-b2b
---

# Análisis de ciclo y ventana de conversión

Esta skill entrega los tiempos reales de primer contacto a lead, a oportunidad y a cliente por segmento, y con ellos fija qué ventana de atribución y qué periodo de lectura usar en cada informe. No diagnostica las fugas entre etapas ni hace el forecast de ventas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de calcular:

1. Export de oportunidades del CRM, una fila por oportunidad, con: fecha de primer contacto (o de creación del contacto), fecha de conversión a lead si existe, fecha de creación de la oportunidad, fecha de cierre, estado (abierta, ganada, perdida) e importe.
2. Al menos un campo de segmento: tamaño de empresa, sector, origen (inbound, outbound, paid, partner) o tramo de ticket.
3. Fecha del export.
4. Para qué informes se va a usar: informe mensual de marketing, conversiones subidas a plataformas de anuncios, comité de ventas, etc.

Opcional y muy útil: fechas de migraciones o importaciones masivas al CRM, cambios de definición de lead o de etapas, y qué ventanas tienen configuradas hoy las plataformas de anuncios.

Si no hay fecha de primer contacto, usa la de creación del contacto y avisa de que el ciclo saldrá más corto que el real. Si solo hay oportunidades ganadas, calcula igualmente pero marca todo el resultado como "sesgado a la baja": faltan las lentas que siguen abiertas.

## Proceso

### Paso 1. Comprobar que las fechas significan lo que dicen

Antes de calcular nada, revisa cada columna de fecha:

- Fechas idénticas en muchas filas: si un solo día concentra más del 5% de las fechas de primer contacto, casi siempre es una importación o una migración. Esas filas no sirven para medir el primer contacto; sepáralas.
- Orden imposible: cierre antes de creación, oportunidad antes del primer contacto. Cuéntalas y exclúyelas.
- Fechas de cierre futuras en oportunidades ganadas o perdidas, o fechas de cierre que coinciden con el último día del trimestre en bloque: señal de que el comercial edita la fecha a mano. Avisa, porque estira o encoge el ciclo.
- Oportunidades que no son de nueva captación (renovaciones, ampliaciones): fuera, o en un grupo aparte. Mezclarlas acorta el ciclo de forma artificial.

Si más del 20% de las filas cae en exclusiones, dilo en el veredicto: el resultado describe a una parte del negocio, no al negocio.

### Paso 2. Definir los hitos

Fija con el usuario qué cuenta como cada hito y escríbelo en el entregable:

- Lead: primera conversión identificada (formulario, respuesta a outbound, reunión pedida).
- Oportunidad: creación de la oportunidad en el CRM.
- Cliente: cierre ganado.

Calcula tres intervalos: primer contacto a lead, lead a oportunidad, primer contacto a cliente. El de oportunidad a cierre también, porque es el que suele preguntar ventas. No sumes medianas de tramos para obtener el ciclo total: la mediana de una suma no es la suma de las medianas. Calcula el total directamente de fecha a fecha.

### Paso 3. Percentiles, no medias

Para cada intervalo da P50 (mediana), P75 y P90 en días. La media en B2B la arrastran unas pocas operaciones de un año y no describe a nadie. Da la media solo como referencia, y si supera la mediana en más del 50%, explica que hay una cola larga.

Tamaño mínimo:

- 30 o más casos en el grupo: percentiles completos.
- Entre 10 y 29: solo P50 y rango, marcado como "orientativo".
- Menos de 10: no hay cifra; agrupa con un segmento vecino o dilo.

### Paso 4. Corregir el sesgo de las abiertas

Es el error más común. Si solo mides las oportunidades ya cerradas, las cohortes recientes solo contienen las rápidas, y el ciclo parece más corto de lo que es.

Haz dos cosas:

- Cohortes maduras: para el cálculo de percentiles, usa solo cohortes de primer contacto con antigüedad mayor que el P90 provisional. Itera una vez si el P90 cambia.
- Curva acumulada: por cohorte mensual de primer contacto, el porcentaje que ha llegado a oportunidad y a cliente a los 30, 60, 90, 180 y 365 días, con las abiertas en el denominador. Esta curva es la que justifica las ventanas del paso 6.

Si con las cohortes maduras quedan menos de 30 casos, dilo y trabaja con la curva acumulada, que aprovecha también los datos recientes.

### Paso 5. Segmentar solo donde cambia la decisión

Calcula los percentiles por cada segmento disponible. Un segmento merece su propia ventana si su P50 difiere más de un 30% del global y tiene al menos 30 casos. Si no, agrúpalo: tres ventanas que nadie aplica valen menos que una bien elegida.

Patrones a comprobar, sin darlos por supuestos: si outbound tarda más en llegar a oportunidad que inbound, si el ticket alto alarga el tramo de oportunidad a cierre, si algún origen tiene un P90 desproporcionado (suele indicar oportunidades que nadie cierra como perdidas).

### Paso 6. Traducir tiempos en ventanas y periodos de lectura

Para cada uso que pidió el usuario:

- Ventana de atribución de conversiones de lead en plataformas de anuncios: la que cubra al menos el P75 del tramo de primer contacto a lead, mejor el P90. Si el P90 supera la ventana máxima que permite la plataforma, indícalo y pide que el usuario compruebe ese máximo en la documentación oficial; no lo afirmes de memoria.
- Conversiones de oportunidad o cierre subidas desde el CRM: compara el tiempo de clic a oportunidad con la ventana disponible. Si el P50 ya la supera, la plataforma no verá la mayoría y conviene optimizar a un hito anterior.
- Periodo de lectura de cada informe: un mes de campaña no se juzga por oportunidades hasta que su cohorte cumple el P75 del tramo correspondiente. Antes de esa fecha, el dato es "provisional" y debe aparecer marcado así.
- Comparativas entre meses: compara cohortes a la misma edad (por ejemplo, porcentaje a oportunidad a los 60 días), nunca un mes maduro con uno recién cerrado.

### Paso 7. Proponer el calendario de lectura

Con lo anterior, monta qué se mira y cuándo: qué indicador se lee semanalmente, cuál al cerrar el mes, cuál con retraso y cuánto retraso. Si un indicador solo madura después del plazo de decisión del presupuesto, dilo: habrá que decidir con un indicador adelantado y explicar cuál.

## Qué entregas

1. **Veredicto**, en cuatro líneas: ciclo total P50 y P90, segmento más lento, ventana recomendada principal y cuántas filas se excluyeron.
2. **Calidad de los datos**: tabla con Problema | Filas afectadas | Qué se hizo.
3. **Tiempos por segmento**: tabla con Segmento | Intervalo | n | P50 | P75 | P90 | Media | Confianza (alta, orientativa, sin cifra).
4. **Curva acumulada**: tabla con Cohorte | n | % a oportunidad a 30, 60, 90, 180 días | % a cliente a 90, 180, 365 días | Abiertas.
5. **Ventanas y periodos**: tabla con Informe o uso | Hito | Ventana o periodo | Percentil en que se basa | Qué queda fuera.
6. **Calendario de lectura**: lista de indicadores con frecuencia y retraso.
7. **Supuestos y pendientes de verificar**.

Longitud: lo que quepa en dos páginas. Las cifras de días, redondeadas a la semana si pasan de 60.

## Reglas

- No inventes fechas, tiempos ni benchmarks del sector. Si no hay datos de un segmento, no hay cifra.
- No afirmes límites de ventanas de ninguna plataforma sin que el usuario los haya comprobado; escribe "comprobar máximo en la documentación de la plataforma".
- No presentes un percentil calculado solo con cerradas como ciclo real sin la advertencia del sesgo.
- Marca cada suposición con "Supuesto:" y su motivo, por ejemplo usar la creación del contacto como primer contacto.
- No prometas que alargar una ventana mejore los resultados de las campañas: solo cambia lo que se ve.
- Si los datos no permiten responder, dilo antes de entregar tablas vacías.
