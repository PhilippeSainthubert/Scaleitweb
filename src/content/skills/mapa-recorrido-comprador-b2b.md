---
title: "Mapa del customer journey B2B: plantilla y skill para IA"
description: "Skill que mapea el recorrido del comprador B2B etapa a etapa: preguntas, canales, contenidos y fricción con su fuente, y los huecos priorizados."
nombre: "Mapa del recorrido del comprador"
tema: estrategia
pubDate: 2026-12-12
necesita:
  - "Qué vendes, a quién y el ticket aproximado"
  - "Cómo compran hoy tus clientes, contado por ventas"
  - "Notas de ventas, entrevistas o respuestas de clientes"
  - "La lista de contenidos y materiales que ya tienes"
  - "Opcional: export de analítica y del CRM con fechas por etapa"
entrega: "Un mapa del recorrido con preguntas, canales, contenidos y fricción en cada etapa, cada dato con su fuente, y los cinco huecos prioritarios con la acción y el responsable de cada uno."
herramientas: ["notas de ventas", "analítica del sitio", "entrevistas a clientes", "CRM"]
preguntas:
  - p: "¿Qué etapas tiene el customer journey B2B?"
    r: "Las que tenga tu compra, no las de un manual. La skill parte de cómo compran tus clientes y suele acabar entre cuatro y siete etapas, cada una con una señal de entrada que puedas observar en tus datos."
  - p: "¿Puedo hacer el mapa solo con lo que sabe el equipo de ventas?"
    r: "Sí, pero la skill te avisará de que refleja cómo ve la compra ventas y no el comprador. Si no hay ninguna fuente de voz del cliente, en vez del mapa te devuelve un plan de entrevistas para conseguirla."
  - p: "¿En qué se diferencia de una plantilla de customer journey?"
    r: "Una plantilla te da casillas para rellenar. La skill exige una fuente en cada casilla, separa la fricción confirmada de las hipótesis y deja vacío lo que no se sabe en lugar de rellenarlo."
---

Esta skill construye el mapa del customer journey B2B de tu empresa a partir de lo que ya sabes de tus clientes, no de una plantilla genérica. Para cada etapa real de tu ciclo de compra recoge las preguntas del comprador, los canales donde se informa, el contenido que las responde y dónde se atasca, y termina con los huecos que conviene cubrir primero.

Compensa cuando tienes contenido y campañas pero no sabes bien qué parte de la compra cubren, cuando ventas repite las mismas explicaciones en cada llamada o cuando las oportunidades se quedan paradas en un punto y nadie sabe por qué. Trabaja con notas de ventas, entrevistas a clientes, analítica del sitio y, si lo tienes, el export del CRM.

## Para qué sirve

El problema que resuelve es concreto: saber qué le falta al comprador en cada momento para seguir avanzando, y quién en tu empresa debería dárselo.

Hecho a mano, el mapa suele salir de un taller interno con pósits. El resultado se parece demasiado a cómo le gustaría al equipo que comprasen sus clientes: etapas de conciencia, consideración y decisión copiadas de un manual, casillas rellenas por simetría y preguntas que nadie ha oído nunca a un cliente. Queda bonito en una presentación y no cambia ninguna decisión.

Con un prompt suelto pasa algo parecido, pero más rápido. El asistente rellena todas las celdas con frases plausibles, mezcla lo que dijo un cliente con lo que opina un comercial y no distingue entre un patrón y un caso llamativo. Lo peor es que no te dice qué casillas están inventadas.

## Cómo trabaja

Primero fija las etapas por lo que hace el comprador, no por lo que hace tu equipo, y exige para cada una una señal de entrada que puedas ver en los datos. Si una etapa no se puede observar, lo dice.

Después clasifica tus fuentes por peso. Las entrevistas y las citas literales cuentan como voz del comprador; la analítica y el CRM dicen qué pasa pero no por qué; las notas de ventas son una interpretación útil, filtrada por quien las escribe. Cada dato del mapa lleva su fuente marcada.

Con eso rellena el mapa etapa a etapa: preguntas que cambian una decisión, separadas por rol si compra un comité; canales donde está el comprador frente a canales donde está la empresa; contenido que responde cada pregunta, con su estado (respondida, parcial, solo en llamada o sin respuesta). Luego busca la fricción y la marca como confirmada solo si aparece en fuentes distintas o se repite en varios casos.

Termina con los huecos, priorizados por cercanía a la decisión y por frecuencia, y con un máximo de cinco prioridades. El orden importa: si empiezas por los contenidos que tienes, acabas mapeando tu web en lugar de la compra de tu cliente.

## Un ejemplo

```text
Usa la skill de mapa del recorrido del comprador.

Vendemos un software de control horario y turnos a cadenas de
hoteles y restaurantes, con contratos anuales. Normalmente nos
llega alguien de RR. HH., luego entra el director de operaciones
y al final el de finanzas revisa el precio.

Te pego:
- Notas de las últimas 20 llamadas de descubrimiento.
- Transcripciones de 4 entrevistas a clientes del año pasado.
- Las 30 páginas más vistas de la web y las páginas de entrada
  de quienes pidieron demo.
- La lista de artículos, casos y presentaciones que tenemos.
```

Con algo así, la skill devuelve una tabla de etapas con sus señales de entrada, el mapa por etapa con preguntas, canales, contenidos y fricción, cada dato marcado con su fuente, y una tabla de huecos. Un hueco típico de este tipo de caso sería una pregunta de finanzas sobre el retorno que ventas contesta en cada llamada y que no está escrita en ningún sitio. También devuelve lo que no se sabe, con las preguntas que habría que hacer en las próximas entrevistas; si te faltan, puedes prepararlas con el [guion de entrevistas a clientes](/skills/guion-entrevista-clientes).

## Cuándo no usarla

No sirve si no tienes ninguna fuente de lo que dice el comprador. En ese caso la skill no inventa el mapa: te devuelve un plan de entrevistas, y es lo que conviene hacer primero.

No sustituye al análisis de un comité concreto. Si lo que necesitas es entender qué quiere y qué teme cada rol que decide, el [mapa del comité de compra](/skills/mapa-comite-de-compra) entra más a fondo en eso.

Tampoco mide conversiones. Si quieres saber con números en qué etapa del pipeline se pierden más oportunidades y cuánto tardan, usa el [análisis de conversión por etapa](/skills/analisis-conversion-por-etapa) y trae su resultado aquí como fuente.

Y no escribe los contenidos que faltan ni promete que cubrir los huecos vaya a mejorar las ventas: te dice qué falta, dónde y con qué evidencia, para que decidas qué hacer primero.
