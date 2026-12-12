---
title: "Cómo justificar un presupuesto de marketing: skill de caso de negocio"
description: "Skill que convierte una iniciativa de marketing B2B en un caso de negocio con supuestos, escenarios, retorno, riesgos y argumentario para dirección."
nombre: "Caso de negocio para un presupuesto"
tema: estrategia
pubDate: 2026-12-12
necesita:
  - "La iniciativa y cuánto dinero se pide"
  - "Costes previstos por partida y mes"
  - "Histórico del embudo: leads, oportunidades, clientes y ticket"
  - "Duración del ciclo de venta"
  - "Objetivo de ingresos o pipeline"
  - "Quién decide y qué le preocupa"
  - "Opcional: margen bruto, CAC, pruebas anteriores en el canal"
entrega: "Un caso de negocio de dos o tres páginas con resumen para dirección, tabla de supuestos, coste completo, retorno en escenario bajo, base y alto, punto de equilibrio, riesgos con criterio de parada y las preguntas difíciles con su respuesta."
herramientas: ["Datos históricos de conversión", "Costes previstos", "Objetivos de ingresos", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo justifico un presupuesto de marketing si no tengo datos del canal?"
    r: "Planteándolo como una prueba acotada: poco importe, plazo corto y un criterio de parada fijado antes de empezar. La skill marca cada ratio como supuesto y no proyecta a doce meses algo que nunca se ha medido."
  - p: "¿Qué número convence más a dirección financiera?"
    r: "Suele ser el punto de equilibrio: cuántos clientes hacen falta para recuperar lo invertido y si eso ya ha pasado alguna vez en tu histórico. Es más fácil de discutir que un ROI proyectado."
  - p: "¿En qué se diferencia del cálculo de ROI para un cliente?"
    r: "El cálculo de ROI para el cliente monta el caso económico que presentas a un prospecto en una propuesta comercial. Esta skill es interna: defiende una inversión de tu propio marketing ante tu dirección."
  - p: "¿Por qué incluye el escenario bajo aunque salga en pérdidas?"
    r: "Porque es lo primero que va a buscar quien decide. Enseñarlo tú, con su probabilidad y su criterio de parada, da credibilidad al escenario base."
---

Para justificar un presupuesto de marketing ante dirección necesitas un caso de negocio: qué se pide, cuánto cuesta de verdad, qué retorno es razonable esperar en un rango, de qué supuestos depende y cuándo se para si no funciona. Esta skill convierte una iniciativa concreta (una campaña, un canal nuevo, una contratación, una herramienta) en ese documento, con tus datos de conversión, tus costes previstos y tu objetivo de ingresos.

Compensa cuando tienes una reunión de presupuesto con el CEO o con finanzas, cuando quieres subir la partida de un canal que funciona o cuando te piden recortar algo y tienes que explicar qué se pierde.

## Para qué sirve

La mayoría de peticiones de presupuesto se caen en la primera pregunta. "¿De dónde sale este ratio?", "¿y si funciona la mitad?", "¿cuándo recuperamos el dinero?". El problema no suele ser la iniciativa, sino cómo se presenta: un ROI único, sin rango, calculado sobre facturación, con la inversión en medios como único coste y sin tener en cuenta que en B2B el cliente llega meses después del gasto.

Con un prompt suelto pasa algo peor. El modelo rellena los huecos con ratios de sector que suenan bien, te devuelve un retorno con decimales y no distingue lo que has medido de lo que se ha inventado. En cuanto alguien en la reunión tira de un hilo, el caso entero pierde credibilidad.

Esta skill hace lo contrario: cada número lleva su origen, los supuestos van marcados, el escenario bajo se enseña aunque pierda dinero y el ingreso se coloca en el mes en que realmente entra.

## Cómo trabaja

Empieza por la decisión, no por los números: qué importe, durante cuánto tiempo y con qué punto de revisión. También decide si es escalar algo que ya funciona, probar algo nuevo o defender algo que quieren recortar, porque el listón de cada caso es distinto.

Después separa datos de supuestos en una tabla y suma el coste completo, incluidas las horas del equipo, las herramientas y el tiempo de ventas. Solo entonces recorre el embudo hasta el margen en tres escenarios, cada uno con una regla sacada de tu histórico, y los reparte mes a mes con tu ciclo de venta. Si te falta el dato de coste por canal, el [cálculo de CAC por canal](/skills/modelo-cac-por-canal) te lo da antes.

Con eso calcula el punto de equilibrio y la sensibilidad: qué supuesto mueve más el resultado. Ese es el que dirección va a atacar y el que hay que validar primero. Los riesgos salen con su señal temprana y el criterio de parada se fija con indicadores adelantados, como oportunidades creadas, porque los ingresos llegan tarde.

El argumentario va al final a propósito. Las respuestas a las preguntas difíciles solo son sólidas si salen de los números ya hechos, no al revés.

## Un ejemplo

```text
Usa la skill de caso de negocio para un presupuesto. Quiero pedir
presupuesto para seis meses de LinkedIn Ads dirigidos a directores
de operaciones de empresas industriales. Costes: medios, una
herramienta de automatización y diez horas semanales de una persona
del equipo. Te pego el histórico de 12 meses del CRM por canal:
leads, oportunidades, clientes ganados, ticket medio y fechas, y el
resultado de una prueba de dos meses que hicimos el año pasado. El
ciclo medio es de cuatro meses. El objetivo del año que viene sube
un 25% y decide el director financiero, que ya recortó paid el
año pasado.
```

Lo que recibes: un resumen de una página para el director financiero con el importe, el retorno en rango y el punto de equilibrio; la tabla de supuestos que distingue lo que sale de la prueba anterior de lo que se deduce de otros canales; el calendario de gasto e ingreso que muestra cuánto del retorno cae fuera de los seis meses; los riesgos, con la calidad del lead y la capacidad de ventas en cabeza; un criterio de parada en el mes tres; y las preguntas que probablemente hará alguien que ya recortó ese canal, cada una con su respuesta y su dato.

## Cuándo no usarla

Si tienes diez ideas y necesitas elegir cuáles hacer, primero ordénalas con la skill para [priorizar iniciativas de growth](/skills/priorizar-iniciativas-growth-ice) y después monta el caso de la que gane. Si lo que toca es repartir todo el presupuesto del año entre canales, eso es un [plan de marketing anual](/skills/plan-marketing-anual-b2b), no un caso de negocio.

Tampoco te va a dar un número fiable si no sabes cuánto vale un cliente ni cuánto tarda en cerrar: la skill te dirá qué medir antes. Y no sustituye a la conversación con finanzas sobre caja o financiación: estima el retorno de la iniciativa, no si la empresa puede permitírsela este trimestre.
