---
title: "Cómo priorizar cuentas objetivo B2B: skill de ajuste e intención"
description: "Skill que puntúa tus cuentas objetivo B2B por ajuste al ICP y por intención de compra y las reparte en cuatro tramos con la estrategia de cada uno."
nombre: "Segmentación y priorización de cuentas"
tema: estrategia
pubDate: 2026-12-10
necesita:
  - "Lista de cuentas en CSV con nombre y dominio"
  - "Datos firmográficos: sector, tamaño, país, tecnología"
  - "Señales de actividad con su fecha"
  - "El ICP escrito y los descartes duros"
  - "Capacidad semanal de ventas y marketing"
entrega: "El fichero de cuentas con nota de ajuste, nota de intención y tramo, la matriz de cuatro tramos y la estrategia de cada uno con canal, cadencia, responsable y reglas para subir o bajar de tramo."
herramientas: ["CSV", "Hoja de cálculo", "Export del CRM", "Analítica web", "Señales de actividad"]
preguntas:
  - p: "¿Por qué no sumar ajuste e intención en una sola nota?"
    r: "Porque esconden cosas distintas. Una cuenta perfecta sin actividad y una cuenta mediocre muy activa pueden sacar la misma suma y necesitan estrategias opuestas. Con dos ejes ves qué hacer con cada una."
  - p: "¿Qué señales cuentan como intención de compra?"
    r: "Las que tienen fecha y se pueden atribuir a la cuenta: solicitudes de demo, visitas repetidas a precios o producto, asistencia a eventos, ofertas de empleo del rol que usa tu producto o cambios de directivo. Las aperturas de email y las visitas sueltas al blog no cuentan."
  - p: "¿Cada cuánto hay que recalcular los tramos?"
    r: "Depende de lo rápido que lleguen las señales. Si entran a diario, cada semana; si llegan a cuentagotas, cada mes. La intención caduca, así que una matriz de hace tres meses ya no dice a quién llamar."
---

Para priorizar cuentas objetivo en B2B hay que mirar dos cosas por separado: si la empresa se parece a tus buenos clientes (ajuste) y si está dando señales de estar comprando ahora (intención). Esta skill coge tu lista de cuentas con sus datos firmográficos y sus señales de actividad, puntúa cada eje, las cruza en una matriz de cuatro tramos y te devuelve qué hacer con cada tramo, quién lo hace y cuándo mueve una cuenta de sitio.

Compensa cuando tienes cientos de cuentas, un equipo que solo puede trabajar bien unas decenas a la semana y señales repartidas entre la web, el CRM y lo que ve cada comercial, sin un criterio común para decidir por dónde empezar.

## Para qué sirve

El problema habitual no es la falta de datos, es que se mezclan. Una lista ordenada solo por encaje manda a ventas a empresas ideales que no tienen ningún proyecto en marcha. Una ordenada solo por actividad persigue a quien visitó la web, aunque sea una empresa diminuta o de un sector que nunca compra.

Con un prompt suelto o en una hoja hecha a mano suelen pasar las mismas cosas. Se suman ajuste e intención en un único número y se pierde la diferencia entre "nos encaja pero no se mueve" y "se mueve pero no nos encaja". Las aperturas de email cuentan como interés. Una persona que recarga la página de precios diez veces vale más que tres personas distintas de la misma empresa. Las señales de hace seis meses pesan igual que las de ayer. Y las cuentas con oportunidad abierta se cuelan arriba y tapan a las que hay que abrir.

Si todavía no tienes una nota de encaje fiable, el paso previo es la [skill de scoring de ajuste al ICP para cuentas](/skills/icp-scoring-ajuste-cuenta). Esta parte de ahí y añade el segundo eje.

## Cómo trabaja

Primero limpia la lista: deduplica por dominio, asigna cada señal a su cuenta y saca de la matriz a clientes, oportunidades abiertas y descartes duros, porque necesitan otra lógica.

Después puntúa el ajuste, o reutiliza el que ya tengas, con un dato ausente que nunca cuenta como cero y una columna de fiabilidad. Luego clasifica las señales en alta intención, intención media y contexto, y las puntúa con tres correcciones: caducan con el tiempo, cada tipo cuenta una vez por persona y se premia que se mueva más de una persona de la misma cuenta. Si hay histórico de oportunidades, comprueba que la intención de verdad separa a las cuentas que acabaron abriendo oportunidad.

El orden importa porque el corte de la matriz depende de los dos ejes ya limpios. Con ellos fija los umbrales, comprueba que el tramo de arriba cabe en la capacidad real de ventas y escribe la estrategia de cada tramo: objetivo, canal, base del mensaje, cadencia, responsable, cupo y regla de salida. Para entender qué hace que una señal sea útil y no ruido, sirve de contexto [cómo construir una lista de prospección con señales](/blog/lista-prospeccion-con-senales).

## Un ejemplo

```text
Usa la skill de segmentación y priorización de cuentas.

Te paso un CSV con unas 900 cuentas objetivo: nombre,
dominio, sector, plantilla, país y nota de ajuste al ICP.
También un export de señales de los últimos seis meses:
visitas a la web identificadas por empresa, asistentes a
nuestros webinars, formularios y ofertas de empleo
relevantes, todas con fecha.

Vendemos software de planificación a empresas logísticas
en España. Somos dos comerciales que pueden abrir unas
25 cuentas a la semana, y marketing puede lanzar campañas
a listas de empresas en LinkedIn.
```

Lo que devuelve es un veredicto corto con el reparto por tramo y la calidad de las señales, la tabla de criterios de ajuste, la tabla de señales con sus puntos y ventanas, el fichero puntuado con las dos notas, las señales que explican cada una y el tramo, la matriz con el tamaño de cada cuadrante y la estrategia por tramo con su cupo semanal. Aparte, las listas de clientes, oportunidades abiertas, descartes y señales que no se pudieron asignar a ninguna cuenta.

## Cuándo no usarla

Si tus señales no tienen fecha o no se pueden atribuir a una empresa, no hay segundo eje. La skill te lo dirá y te dejará una ordenación por encaje, que es lo honesto con esos datos.

Tampoco tiene sentido con un mercado muy pequeño: si hay 60 cuentas posibles en total, no hace falta una matriz, hace falta trabajarlas todas. Y no sustituye al trabajo sobre una cuenta concreta: decide el orden y el tipo de esfuerzo, no qué decirle a cada decisor ni cómo planificar una cuenta grande. Para eso existe el [account plan de cuenta estratégica](/skills/account-plan-cuenta-estrategica).

Ten en cuenta también que un modelo calibrado con tus oportunidades pasadas hereda sus sesgos. Si nunca has trabajado un sector, saldrá abajo por falta de datos. Mide cuántas oportunidades nuevas salen del tramo 4: si son muchas, el corte está mal.
