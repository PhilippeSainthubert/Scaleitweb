---
title: "Cómo puntuar cuentas según el ICP: skill de scoring de encaje"
description: "Cómo puntuar cuentas según el ICP: una skill que puntúa tu export de empresas por sector, tamaño, tecnología y geografía y las reparte en tramos A, B y C."
nombre: "Scoring de ajuste al ICP para cuentas"
tema: crm
pubDate: 2026-12-03
necesita:
  - "Export de empresas del CRM con nombre y dominio"
  - "Datos firmográficos disponibles: sector, tamaño, país, tecnología"
  - "El ICP escrito, aunque sea en cuatro líneas"
  - "Clientes ganados y operaciones perdidas de los últimos meses"
  - "Cuántas cuentas puede trabajar el equipo a la semana"
entrega: "La rúbrica de puntuación con sus pesos y la evidencia de cada uno, el fichero de cuentas puntuadas con nota, fiabilidad y tramo A, B o C, y la acción comercial de cada tramo con su cupo."
herramientas: ["HubSpot", "Salesforce", "Pipedrive", "CSV", "Hoja de cálculo"]
preguntas:
  - p: "¿En qué se diferencia del lead scoring?"
    r: "El lead scoring puntúa a una persona por lo que hace: formularios, clics, demos. Este puntúa a la empresa por lo que es: sector, tamaño, tecnología y geografía. Uno mide interés y el otro mide encaje, y conviene no sumarlos en un único número."
  - p: "¿Qué pasa con las cuentas a las que les faltan datos?"
    r: "No puntúan cero. La skill descuenta ese peso del cálculo y añade una columna de fiabilidad con el porcentaje de criterios cubiertos con datos reales. Una cuenta con nota alta y fiabilidad baja no entra en el tramo A: entra en B, pendiente de enriquecer."
  - p: "¿Cuántas cuentas hacen falta para que el scoring tenga sentido?"
    r: "Para puntuar, las que sea. Para que los pesos salgan de evidencia y no de opinión, cada valor que quieras premiar necesita al menos 10 cuentas y 3 cierres detrás. Por debajo de eso, la skill lo marca como hipótesis en lugar de presentarlo como un dato."
  - p: "¿Sirve si mi CRM tiene el campo de sector hecho un desastre?"
    r: "Sirve, pero el primer paso es auditar la cobertura y la normalización de cada columna. Si un campo está por debajo del 50% de relleno o lleno de valores sueltos, no entra en el scoring y pasa a la cola de enriquecimiento."
---

Esta skill coge tu export de empresas y puntúa el encaje de cada cuenta con tu cliente ideal por sector, tamaño, tecnología y geografía, y te devuelve los tramos A, B y C con qué hacer con cada uno. No ordena por intuición: reparte los pesos con lo que dicen tus cierres, puntúa con una rúbrica de valores literales y comprueba el corte contra tus clientes actuales antes de darlo por bueno.

Compensa cuando tienes una lista de cientos o miles de cuentas y un equipo que puede trabajar bien unas pocas decenas a la semana, o cuando cada comercial decide por su cuenta a quién llamar primero.

## Para qué sirve

El problema no es tener pocas cuentas, es tener demasiadas y ninguna forma defendible de ordenarlas. Un export del CRM con 3.000 empresas y dos comerciales no es una oportunidad, es una excusa para que cada uno elija lo que le suena mejor.

Cuando se hace a mano aparecen siempre los mismos fallos. Se usan diez criterios porque todos parecen importantes, y al diluirse los pesos acaba puntuando todo igual en la zona media. Se da por bueno el campo de sector del CRM, que rellenó a mano quien creó el registro. Se premia un patrón que viene de tres clientes concretos y se confunde con una tendencia. Y lo más caro: las cuentas a las que les falta el dato de plantilla se puntúan con cero, así que el modelo acaba castigando los huecos de tu base en lugar de las empresas que no encajan.

También falta el paso final. Mucha gente llega a la nota y no llega a la acción, con lo que la clasificación no cambia nada del día a día. El punto de partida de todo esto es tener claro a quién vendes, y ahí ayuda [cómo definir tu ICP en B2B sin inventártelo](/blog/definir-icp-b2b).

## Cómo trabaja

El orden existe para no puntuar sobre datos que no aguantan.

Primero audita el fichero: cobertura de cada columna, normalización de dominios, sectores, tamaños y países, y duplicados por dominio. Una columna con menos de la mitad de las filas rellenas no entra en el scoring, va a la cola de enriquecimiento. Luego traduce el ICP a cuatro o seis criterios que se puedan leer en una columna, y separa los descartes duros, que no son un cero sino una salida de la lista.

Después reparte los pesos, por orden de preferencia: evidencia de cierre, importe o permanencia, y solo al final el criterio declarado, marcado como hipótesis. Con los pesos fijados escribe la rúbrica con valores literales, no con adjetivos, y define qué pasa con el dato ausente, que nunca puntúa cero.

El corte de tramos llega al final y responde a dos cosas a la vez: la capacidad real del equipo para las próximas semanas y una comprobación contra el histórico. Si puntúas a tus clientes ganados con la misma rúbrica y no caen casi todos en A, el modelo describe tu opinión, no tu negocio. Cada tramo sale con su acción, su cupo y su responsable.

## Un ejemplo

```text
Usa la skill de scoring de ajuste al ICP para cuentas.

Te paso el export de empresas de HubSpot: nombre, dominio,
sector, plantilla, país, provincia, tecnología detectada y
estado en el CRM. Son unas 2.400 cuentas.

Vendemos software de mantenimiento a empresas industriales
en España y Portugal. Te paso también los clientes ganados
y las oportunidades perdidas de los últimos dos años con
sector, tamaño e importe.

Somos tres comerciales y abrimos unas 40 cuentas nuevas
a la semana.
```

Lo que devuelve es la auditoría de qué columnas eran usables, la tabla de criterios con su peso y la evidencia de cada uno, la rúbrica con los valores literales de cada nivel, el fichero puntuado con nota, fiabilidad y tramo, la comprobación contra los clientes ganados, las acciones por tramo con su cupo y la cola de enriquecimiento. Si lo que necesitas es construir la lista desde cero en lugar de ordenar la que ya tienes, antes va la [skill para construir lista de cuentas objetivo](/skills/lista-cuentas-objetivo).

## Cuándo no usarla

Si tu fichero solo tiene nombre y dominio, no hay nada que puntuar. La skill te lo dirá y te devolverá la lista de campos que necesitas antes que un scoring de adorno. Lo mismo si tu mercado es muy pequeño: con 80 cuentas posibles en total, no hace falta un modelo, hace falta abrirlas todas.

Tampoco sirve para decidir a quién llamar hoy. El encaje dice si una cuenta merece esfuerzo, no si es buen momento; para eso están las señales y los contactos concretos. Y si lo que quieres es puntuar el comportamiento de los leads que entran por la web, ese es otro eje y lo cubre el [modelo de lead scoring con datos reales](/skills/modelo-lead-scoring-b2b).

Una advertencia honesta: un modelo que aprende de tus cierres hereda tus sesgos. Un segmento que nunca has tocado sale mal valorado porque no hay datos, no porque no compre. Por eso conviene dejar un cupo fijo para cuentas de tramo C, o el scoring se convierte en una profecía que se cumple sola.
