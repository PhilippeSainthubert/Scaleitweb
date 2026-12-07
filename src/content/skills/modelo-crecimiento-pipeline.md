---
title: "Cómo calcular los leads necesarios para tu objetivo: skill"
description: "Skill que calcula cuántos leads y reuniones hacen falta para tu objetivo de ventas con tus tasas reales por etapa, y señala el cuello de botella."
nombre: "Modelo de crecimiento de pipeline"
tema: estrategia
pubDate: 2026-12-07
necesita:
  - "Objetivo de ingresos y periodo con fechas"
  - "Embudo del CRM con entradas y salidas por etapa"
  - "Ticket medio de las operaciones ganadas"
  - "Ciclo de venta en días"
  - "Qué parte del objetivo es negocio nuevo"
  - "Opcional: embudo por canal y número de comerciales"
entrega: "El volumen necesario en cada etapa del embudo para llegar al objetivo, repartido por meses según el ciclo de venta, con la prueba de capacidad del equipo y la etapa que hace de cuello de botella."
herramientas: ["Embudo exportado del CRM", "Ticket medio y ciclo de venta", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántos leads necesito para llegar a mi objetivo de ventas?"
    r: "Se calcula hacia atrás: objetivo de negocio nuevo entre ticket medio da los clientes, y de ahí se sube dividiendo entre la tasa de cada etapa hasta llegar a los leads. La clave está en descontar antes el recurrente y el pipeline ya abierto, porque si no pides leads para ingresos que ya tienes."
  - p: "¿En qué se diferencia de una previsión de ventas?"
    r: "Una previsión estima lo que va a cerrar el pipeline que ya tienes. Este modelo va al revés: parte del objetivo y calcula el volumen que haría falta. Uno responde qué va a pasar y el otro qué tendría que pasar."
  - p: "¿Sirve si solo tengo una conversión global de lead a cliente?"
    r: "Sirve a medias. Con una sola tasa sale el número de leads, pero no se puede señalar el cuello de botella ni dimensionar las reuniones. La skill lo entrega igual y avisa de que el embudo es de dos escalones."
  - p: "¿Por qué el reparto mensual no es el total entre los meses del periodo?"
    r: "Porque un lead que entra hoy cierra dentro de un ciclo de venta. Si el ciclo es de 90 días, los leads de los últimos tres meses del año facturan al año siguiente, así que el volumen mensual hay que repartirlo solo entre los meses útiles."
---

Si buscas cómo calcular los leads necesarios para un objetivo de ventas, la cuenta no es dividir el objetivo entre el ticket medio y multiplicar por una conversión de internet. Esta skill monta el modelo completo: parte del objetivo de ingresos, descuenta lo que ya está firmado, invierte tu embudo real etapa por etapa y te dice cuántos leads, reuniones y oportunidades hacen falta cada mes, con el desfase del ciclo de venta ya aplicado.

Trabaja con lo que exportas del CRM y con tus propias tasas. Además de los números, entrega el veredicto incómodo: si el volumen que pide el modelo no cabe en la capacidad del equipo ni en los canales actuales, lo dice en la primera línea.

## Para qué sirve

El objetivo del año llega cerrado desde dirección y alguien tiene que traducirlo a trabajo. Hecho a ojo, el resultado es una hoja con tres celdas: objetivo, ticket medio y una conversión redonda. De ahí sale un número de leads que nadie cuestiona hasta que en septiembre se ve que no se llega.

Hay tres fallos que se repiten siempre. El primero es convertir el objetivo entero en leads sin restar las renovaciones, el recurrente ya firmado y el pipeline que ya está abierto: el modelo pide captar ingresos que ya tienes. El segundo es repartir el volumen entre los doce meses del año olvidando que un lead tarda un ciclo de venta en facturar, así que los últimos meses de captación ya no cuentan para ese periodo. El tercero es dar por bueno el número sin comprobar si las reuniones semanales que exige caben en la agenda del equipo.

Con un prompt suelto aparece un cuarto: el modelo se inventa tasas de conversión que suenan plausibles y devuelve un plan con dos decimales. Por qué el coste por lead engaña cuando el ciclo es largo lo tienes explicado en [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

## Cómo trabaja

Primero aísla el hueco de negocio nuevo, porque es la única cifra que se convierte en leads. Después mide el embudo por cohortes de entrada, comprobando la muestra de cada etapa, la recencia de las tasas y si la media del ticket está distorsionada por operaciones grandes.

Solo entonces invierte el embudo, redondeando hacia arriba en cada escalón, y lo reparte en el tiempo usando la mediana del ciclo para calcular la fecha límite a partir de la cual un lead nuevo ya no cierra dentro del periodo. Ese orden importa: calcular el volumen antes de aplicar el desfase es lo que deja los planes anuales cortos en el último trimestre.

Para el cuello de botella no usa la aritmética, y esto es lo que la separa de una hoja de cálculo. Como las tasas se multiplican, mejorar un 10% relativo cualquier etapa reduce exactamente lo mismo los leads necesarios. Así que la etapa que decide no es la que pierde más volumen, sino la que tiene más recorrido demostrado dentro de tu propia casa: un comercial, un canal o un segmento que ya convierte mejor con muestra suficiente. Para que las etapas signifiquen lo mismo al contarlas conviene tener claras las [definiciones de MQL, SAL y SQL](/skills/definicion-mql-sql-sal).

## Un ejemplo

```text
Usa la skill de modelo de crecimiento de pipeline. Objetivo 2026:
2.400.000 euros, del 1 de enero al 31 de diciembre. De eso, 900.000
son renovaciones de contratos ya firmados. Te paso el embudo de los
últimos 12 meses con entradas y salidas por etapa (Lead, Reunión
agendada, Reunión hecha, Propuesta, Ganada) y el export de operaciones
ganadas con importe y fechas de creación y cierre. Ticket medio de
primer año: 18.000 euros. Ciclo mediano: 85 días. Hoy entran unos 120
leads al mes y somos 4 comerciales, uno entra en marzo.
```

Lo que recibes: el hueco de negocio nuevo ya descontado, la tabla del embudo actual con la muestra de cada tasa, el embudo invertido con el volumen mensual sobre los meses útiles, la fecha límite de entrada de leads, la prueba de capacidad por comercial con la rampa del nuevo descontada, la etapa que hace de cuello de botella con su recorrido demostrado y tres escenarios comparables: más volumen, mejor conversión o más ticket.

## Cuándo no usarla

No la uses si no tienes ni tasas por etapa ni una conversión global propia. Sin eso el modelo se construye sobre números inventados y es peor que no tenerlo. Tampoco si cierras menos de veinte operaciones al año: con esa muestra las tasas no son estables y conviene planificar cuenta a cuenta.

Si lo que necesitas es saber si llegas al trimestre con lo que ya tienes abierto, el trabajo es otro y lo hace la [previsión de ventas por ponderación y escenarios](/skills/prevision-ventas-ponderada). Y si el objetivo ya está fijado y lo que falta es decidir el reparto de presupuesto entre canales, este modelo te da el volumen necesario, pero no el precio de conseguirlo.
