---
title: "Cuánto tarda en cerrarse un lead B2B: skill de ciclo de venta"
description: "Skill que calcula con tu CRM cuánto tarda un contacto B2B en ser lead, oportunidad y cliente por segmento, y qué ventana de atribución usar."
nombre: "Análisis de ciclo y ventana de conversión"
tema: analitica
pubDate: 2026-12-14
necesita:
  - "Export de oportunidades del CRM con sus fechas"
  - "Fecha de primer contacto o de creación del contacto"
  - "Estado e importe de cada oportunidad"
  - "Un campo de segmento: tamaño, sector, origen o ticket"
  - "Qué informes y campañas vas a ajustar"
entrega: "Los tiempos reales a lead, a oportunidad y a cliente por segmento en percentiles, la curva acumulada por cohorte y la ventana de atribución y el periodo de lectura de cada informe."
herramientas: ["CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuánto tarda en cerrarse un lead B2B?"
    r: "Depende tanto del ticket, el segmento y el origen que cualquier cifra general sirve de poco. Lo útil es medir el tuyo con el CRM: la mediana y el percentil 90 de días desde el primer contacto hasta el cierre, separados por segmento, contando también las oportunidades que siguen abiertas."
  - p: "¿Por qué no usar la media de días hasta el cierre?"
    r: "Porque en B2B unas pocas operaciones de muchos meses la disparan y deja de describir a la operación típica. La mediana dice cuánto tarda la mitad, y el percentil 90 marca hasta dónde tiene que llegar la ventana para no perder casi nada."
  - p: "¿Qué ventana de atribución debo poner en mis campañas?"
    r: "Una que cubra al menos el percentil 75 del tiempo entre el primer contacto y la conversión que mides, mejor el 90. Si tu ciclo supera la ventana máxima de la plataforma, conviene optimizar a un hito anterior; ese máximo compruébalo en su documentación oficial."
  - p: "¿Me sirve si tengo pocas oportunidades?"
    r: "Con menos de 30 casos por grupo la skill solo da la mediana y un rango marcado como orientativo, y con menos de 10 no da cifra. En ese caso agrupa segmentos y se apoya en la curva acumulada por cohorte."
---

Un lead B2B tarda en cerrarse lo que diga tu propio CRM, y esta skill lo mide: con un export de oportunidades y sus fechas, calcula cuántos días pasan del primer contacto a lead, a oportunidad y a cliente en cada segmento, en mediana y percentil 90. Con esos tiempos decide qué ventana de atribución poner en las campañas y cuándo se puede leer cada informe sin sacar conclusiones antes de tiempo.

Compensa cuando el informe mensual dice que una campaña no genera ventas y sospechas que es pronto para saberlo, cuando vas a subir conversiones del CRM a las plataformas de anuncios, o cuando dirección pregunta cuál es el ciclo de venta y nadie tiene una cifra defendible.

## Para qué sirve

La pregunta "cuánto tarda en cerrarse un lead" suele responderse con una media sacada de memoria o de las operaciones ganadas del último trimestre. Las dos cosas fallan por el mismo lado: dan un ciclo más corto que el real. Las operaciones recientes que ya se han cerrado son, por definición, las rápidas; las lentas siguen abiertas y no entran en la cuenta.

Ese error tiene consecuencias. Una ventana de atribución corta deja fuera las conversiones que llegan tarde, y la campaña parece peor de lo que es. Un informe que juzga el mes pasado por oportunidades castiga siempre al último mes, y se recorta presupuesto en el canal que estaba madurando. Es la misma trampa que explica por qué [el CPL engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

Con un prompt suelto, el asistente suele calcular medias, sumar medianas de tramos y no revisar si las fechas significan lo que dicen. Una migración que dejó miles de contactos con la misma fecha de creación basta para que el resultado no valga nada.

## Cómo trabaja

La skill sigue un orden que va de lo que puede invalidar el cálculo a lo que se decide con él:

1. Revisa las fechas: importaciones masivas, cierres anteriores a la creación, fechas de cierre editadas en bloque, renovaciones mezcladas con nueva captación.
2. Fija qué cuenta como lead, oportunidad y cliente, y calcula cada intervalo de fecha a fecha.
3. Da percentiles (P50, P75, P90) en lugar de medias, con un mínimo de casos por grupo para que la cifra sea fiable.
4. Corrige el sesgo de las abiertas con cohortes maduras y una curva acumulada que cuenta también lo que sigue en curso.
5. Separa segmentos solo cuando su tiempo cambia de verdad la decisión.
6. Traduce los tiempos en ventanas de atribución y periodos de lectura por informe.

El orden importa porque una fecha mal interpretada contamina todo lo que viene después, y porque la ventana solo se puede fijar cuando se sabe qué percentil del ciclo se quiere cubrir. Si después necesitas ver en qué etapa se pierden las oportunidades, eso lo hace el [análisis de conversión y fugas por etapa](/skills/analisis-conversion-por-etapa).

## Un ejemplo

```text
Te paso el export de oportunidades de los dos últimos años de nuestro
CRM (fecha de creación del contacto, fecha de oportunidad, fecha de
cierre, estado, importe, origen y número de empleados). Exportado hoy.
Queremos saber cuánto tarda de verdad un lead en cerrarse por origen
y por tamaño de empresa, qué ventana poner en las campañas de LinkedIn
y Google y cuándo podemos juzgar una campaña en el informe mensual.
En marzo del año pasado migramos de CRM.
```

La skill devuelve un veredicto corto con el ciclo total en mediana y percentil 90, una tabla de calidad de datos que explica qué filas de la migración se apartaron y por qué, los tiempos por origen y tamaño con su nivel de confianza, la curva acumulada por cohorte mensual, una tabla de ventanas y periodos por informe, y un calendario de qué indicador mirar cada semana, cada mes y con cuánto retraso. Todo lo que se apoya en un supuesto, como usar la creación del contacto en lugar del primer contacto real, va marcado.

## Cuándo no usarla

- Si tienes muy pocas oportunidades cerradas, la skill te dirá que no hay cifra fiable por segmento. Mejor esperar o agrupar que decidir con tres casos.
- Si el CRM no guarda la fecha de oportunidad o se sobreescribe al cambiar de etapa, primero hay que arreglar el registro; sin fechas fiables, el cálculo no aguanta.
- No sirve para repartir el mérito entre canales. Para eso está la [atribución multicanal pragmática](/skills/atribucion-multicanal-pragmatica); esta skill solo te dice cuánto esperar antes de leer el resultado.
- No sustituye la comprobación de los límites de cada plataforma de anuncios: recomienda la ventana que necesitas, pero el máximo disponible lo confirmas tú en su documentación.
