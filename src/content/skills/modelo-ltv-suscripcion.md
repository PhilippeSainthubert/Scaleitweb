---
title: "Cómo calcular el LTV de un cliente: skill de IA y ratio LTV CAC"
description: "Skill que estima el valor de vida del cliente por segmento con tu churn, margen y expansión, y devuelve el ratio LTV CAC por canal con lectura de salud."
nombre: "Modelo de LTV y ratio LTV CAC"
tema: analitica
pubDate: 2026-12-05
necesita:
  - "Modelo de cobro y qué cuenta como cliente"
  - "Ticket medio por periodo y margen bruto"
  - "Altas, bajas e ingreso por cliente, o el churn que tengas"
  - "Expansión y contracción de clientes existentes"
  - "Antigüedad de la base de clientes"
  - "CAC por canal, o gasto de captación y clientes nuevos"
entrega: "Un modelo de LTV sobre margen con la tabla de retención por cohortes, el LTV de cada segmento con su método y su horizonte, el ratio LTV CAC por canal con periodos de recuperación y lectura de salud, y el escenario de sensibilidad con el churn peor."
herramientas: ["Facturación", "HubSpot", "Salesforce", "Pipedrive", "Stripe", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se calcula el LTV de un cliente?"
    r: "Se multiplica el ingreso por periodo por el margen bruto y se extiende a lo largo de la vida esperada del cliente, que sale de su churn. La parte delicada no es la fórmula: es usar margen y no facturación, medir el churn sobre cohortes reales y poner un tope al horizonte."
  - p: "¿Cuál es un buen ratio LTV CAC?"
    r: "La convención más usada en suscripción es 3 a 1, pero no es una ley. Por debajo de 1 cada cliente destruye margen. Entre 1 y 3 el negocio funciona en el papel y deja poco para estructura. Por encima de 5 suele haber sitio para invertir más, si el CAC está bien calculado."
  - p: "¿Se puede calcular el LTV con pocos meses de historia?"
    r: "Se puede estimar, pero no se puede proyectar a cinco años. La skill limita el horizonte al doble de la antigüedad de tu cliente más veterano y marca la cifra como proyección, en vez de dar un número que nadie puede sostener."
  - p: "¿Qué pasa si mis clientes gastan más con el tiempo?"
    r: "Si la retención neta de ingreso llega al 100 por cien, la fórmula clásica se va a infinito. En ese caso la skill usa un horizonte limitado y da también el LTV sin expansión, como suelo mínimo."
---

Esta skill calcula el valor de vida de un cliente a partir de tus datos de ticket, margen, churn y expansión, y lo cruza con el CAC de cada canal para devolver el ratio LTV CAC con una lectura de qué hacer en cada caso. Trabaja sobre margen bruto, no sobre facturación, y construye la retención con cohortes reales en vez de con un churn medio inventado.

Compensa cuando hay que decidir cuánto se puede pagar por un cliente nuevo, cuando un canal parece caro y nadie sabe si lo es, o cuando el comité pide el LTV y la única respuesta disponible es una cuota multiplicada por un número de años elegido a ojo.

## Para qué sirve

El LTV es la cifra que más se usa para justificar inversión en captación y la que peor se calcula. Hecho a mano, se repiten cuatro fallos.

El primero es calcularlo sobre ingreso en lugar de sobre margen: con un 60 por ciento de margen, el LTV real es poco más de la mitad del que se presenta. El segundo es tomar el churn de un mes con dos bajas y convertirlo en una vida media de años. El tercero es proyectar diez años de cliente cuando la empresa lleva año y medio vendiendo: eso no es un dato, es un deseo con decimales. El cuarto es dar un LTV medio en una base con planes de 50 y de 5.000 euros, un número que no describe a ningún cliente que exista.

Luego llega el ratio. Dividir un LTV global entre el CAC de cada canal hace que el ranking mida solo el CAC, porque el numerador es idéntico para todos. Y si los canales traen clientes distintos, la comparación miente. Es el mismo problema de fondo que hace que [el CPL te engañe en ciclos largos](/blog/cpl-enganoso-ciclos-largos): se compara una cifra temprana con otra que llega mucho después.

Con un prompt suelto sale un número redondo sin horizonte, sin segmento y sin decir qué pasa si el churn empeora.

## Cómo trabaja

El orden va de lo que invalida el cálculo a lo que lo afina.

Primero fija la unidad, el periodo y la base de margen, porque mezclar churn mensual con ticket anual es lo que multiplica el LTV por doce sin que nadie lo note. Después construye la tabla de retención por cohortes y separa churn de clientes de churn de ingreso: si el de ingreso es mayor, se están yendo los grandes, y esa es la señal más importante del ejercicio.

Solo entonces elige fórmula. Con curva de cohortes, si los datos llegan; con la fórmula simple si no, avisando de que asume un churn constante para siempre. En los dos casos limita el horizonte y lo declara, con un tope de tres años y nunca más del doble de la antigüedad real de la base.

La expansión entra al final y con cuidado, porque en cuanto la retención neta toca el 100 por cien la fórmula clásica se rompe. Y el ratio por canal se calcula mirando antes qué segmento trae cada canal, con los periodos de recuperación al lado, que es lo que afecta a la caja.

## Un ejemplo

```text
Usa la skill de modelo de LTV y ratio LTV CAC.

Vendemos suscripción mensual a empresas. Tres planes: 90, 350
y 1.200 euros al mes. Margen bruto estimado: 75%.

Te pego el export de facturación: cliente, plan, fecha de alta,
fecha de baja si la hay e ingreso de cada mes de los últimos
26 meses. Llevamos vendiendo 26 meses, el cliente más antiguo
es de entonces.

CAC por canal, ya calculado: Google Ads 2.100, LinkedIn Ads
3.400, outbound 1.800, recomendación 300.

Quiero saber en qué canal puedo subir inversión.
```

Lo que devuelve es la tabla de retención por cohortes, el LTV de cada plan con su método y su horizonte (aquí topado por la antigüedad de la base), el ratio y los meses de recuperación de cada canal con el segmento que predomina en cada uno, el escenario con el churn un 20 por ciento peor, y la lista de supuestos. Si un canal solo tiene cuatro clientes, aparece marcado como muestra insuficiente en lugar de con una cifra.

## Cuándo no usarla

Si no hay fechas de baja ni histórico de ingreso por cliente, no hay curva de retención: la skill dará una estimación apoyada en el churn que declares, y eso es un supuesto con forma de número.

Si vendes proyectos de una sola vez sin recurrencia ni repetición, no hay vida de cliente que modelar. Y si el CAC que vas a meter en el ratio es solo gasto en anuncios, el resultado saldrá inflado: conviene calcularlo antes bien, por ejemplo con la [skill de CAC por canal](/skills/modelo-cac-por-canal).
