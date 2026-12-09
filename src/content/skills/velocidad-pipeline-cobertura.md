---
title: "Cómo calcular la velocidad del pipeline de ventas: skill"
description: "Skill que calcula la velocidad del pipeline en euros por día desde tu export de oportunidades y mide la cobertura del objetivo con lo que llega a tiempo."
nombre: "Velocidad del pipeline y cobertura del objetivo"
tema: crm
pubDate: 2026-12-09
necesita:
  - "Export de oportunidades de 12 a 18 meses con fechas, estado e importe"
  - "Objetivo del periodo y sus fechas de inicio y fin"
  - "Qué etapa marca la entrada al pipeline"
  - "Qué parte del objetivo es negocio nuevo"
  - "Opcional: segmento, origen y comercial por fila"
entrega: "La velocidad del pipeline en euros por día con sus cuatro piezas y su serie por periodos, la cobertura del objetivo contando solo el pipeline que puede cerrar a tiempo, el hueco en euros y la palanca con más recorrido demostrado."
herramientas: ["Export de oportunidades del CRM", "Objetivos de ventas del periodo", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se calcula la velocidad del pipeline de ventas?"
    r: "Se multiplican las oportunidades creadas en el periodo por el ticket medio y por la tasa de cierre, y se divide entre los días de ciclo de venta. El resultado son euros por día. Lo difícil no es la fórmula, es que las cuatro piezas se midan desde la misma etapa y con la misma cohorte."
  - p: "¿Cuánta cobertura de pipeline hace falta para llegar al objetivo?"
    r: "La que diga tu tasa de cierre: 1 dividido entre esa tasa. Con un 25% de cierre necesitas 4 veces el objetivo abierto, y con un 40%, 2,5 veces. El 3x genérico no significa nada sin saber a qué ritmo cierras."
  - p: "¿En qué se diferencia de una previsión de ventas?"
    r: "La previsión estima qué operaciones concretas van a cerrar. La velocidad mide la capacidad del motor comercial en euros por día, sin mirar operación a operación. Una sirve para comprometerse con una cifra y la otra para decidir dónde intervenir."
  - p: "¿Por qué no cuenta todo el pipeline abierto como cobertura?"
    r: "Porque una oportunidad creada hace diez días con un ciclo mediano de 80 no cierra en los 40 días que quedan de trimestre. La skill calcula la cobertura dos veces, con todo el abierto y solo con lo que llega a tiempo, y la segunda es la que manda."
---

Si buscas cómo calcular la velocidad del pipeline de ventas, la fórmula es corta: oportunidades por ticket medio por tasa de cierre, dividido entre los días de ciclo. El problema nunca es la fórmula, es que cada una de esas cuatro piezas se suele medir desde una etapa distinta, con una cohorte distinta y con el stock en vez del flujo, y entonces el número que sale no se puede comparar ni consigo mismo del mes anterior.

Esta skill hace las cuatro cuentas desde tu export de oportunidades con reglas fijas, las combina en euros por día, las convierte en una serie de varios periodos y mide la cobertura del objetivo contando solo el pipeline que puede cerrar dentro del plazo. Termina diciendo qué variable mover primero y por qué.

## Para qué sirve

Hay un momento concreto en el que hace falta: a mitad de trimestre, cuando alguien pregunta si se llega y la respuesta disponible es una suma de importes abiertos. Esa suma no distingue entre una oportunidad que lleva dos semanas y una que lleva tres meses, y con ciclos largos esa diferencia lo es todo.

Lo que suele salir mal al hacerlo a mano es casi siempre lo mismo. Se cuentan como oportunidades del periodo las que están abiertas hoy, así que cualquier limpieza del CRM mueve la métrica sin que cambie nada en la realidad. La tasa de cierre se calcula metiendo en el denominador operaciones que todavía no se han resuelto, y sale hundida. El ciclo se calcula con la media, y una operación de dos años lo desfigura. Y la cobertura se compara con un 3x que alguien leyó en algún sitio, en lugar de con la que pide la tasa de cierre propia.

Con un prompt suelto aparece un fallo añadido: el modelo rellena con tasas de sector lo que falta en el export y devuelve una velocidad con dos decimales que nadie puede auditar. Qué métricas de ventas merecen seguimiento y cuáles son ruido lo tienes en [qué KPIs de ventas B2B importan de verdad](/blog/kpis-ventas-b2b).

## Cómo trabaja

Primero fija el corte: desde qué etapa cuenta una oportunidad, qué importe se usa y qué periodos se comparan. Ese paso va antes de cualquier cuenta porque es lo que hace que las cuatro piezas hablen del mismo embudo.

Después calcula cada pieza por cohorte de entrada, anotando la muestra y si el dato es calculado o declarado: oportunidades creadas en el periodo, ticket medio de las ganadas con media y mediana, tasa de cierre sobre resueltas y mediana del ciclo. Solo entonces aplica la fórmula, y no una vez, sino en cuatro a seis periodos iguales, descomponiendo cuánto de la variación viene de cada variable.

La cobertura va al final porque necesita la tasa de cierre y el ciclo ya calculados. Con la tasa sale cuánta cobertura hace falta, y con el ciclo sale qué parte del pipeline abierto llega a tiempo. Para la palanca no se fía de la aritmética: como la velocidad es lineal en tres variables, un 10% en cualquiera de ellas da lo mismo. La recomendación sale del recorrido ya demostrado en un corte propio con muestra, y avisa del acoplamiento entre variables, porque subir el volumen aflojando el filtro suele bajar la tasa y alargar el ciclo. Si el export llega con fechas irreales e importes dudosos, conviene pasar antes la [revisión de higiene del pipeline abierto](/skills/higiene-pipeline-oportunidades).

## Un ejemplo

```text
Usa la skill de velocidad del pipeline y cobertura. Te paso el export de
oportunidades de los últimos 18 meses (id, fecha de creación, fecha de
entrada en Cualificada, etapa, estado, fecha de cierre, importe, origen,
comercial). Contamos oportunidad desde la etapa Cualificada y el importe
es valor de primer año. Objetivo del trimestre actual: 600.000 euros,
del 1 de enero al 31 de marzo, todo negocio nuevo. Quiero la velocidad
por trimestre de los últimos seis y saber si llegamos.
```

Lo que recibes: la ficha de definiciones, las cuatro piezas con su muestra, la serie de velocidad por trimestre con la descomposición de cada cambio, la velocidad por origen y por comercial donde haya muestra, la cobertura bruta frente a la necesaria según tu tasa de cierre, la cobertura contando solo lo que llega a tiempo, la fecha límite de entrada, el hueco en euros y la palanca recomendada con la simulación de las cuatro variables.

## Cuándo no usarla

No la uses si cierras menos de treinta operaciones al año: con esa muestra las cuatro piezas se mueven solas y la serie por periodos es ruido. Tampoco si el CRM no registra fechas de cierre fiables, porque el ciclo es la pieza que sostiene el filtro de la cobertura.

Si lo que necesitas es comprometerte con una cifra concreta del trimestre, el trabajo es otro y lo hace la [previsión de ventas por ponderación y escenarios](/skills/prevision-ventas-ponderada). Y si el objetivo es anual y lo que falta es saber cuántos leads hacen falta para llegar, esta skill te mide el motor actual, pero no dimensiona la captación.
