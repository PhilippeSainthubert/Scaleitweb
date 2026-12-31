---
title: "Agente de IA para cualificación de leads B2B: cómo montarlo bien"
description: "Cómo montar un agente de IA que califica los leads B2B entrantes por tramos, con piezas, pasos, coste y qué parte tiene que seguir decidiendo una persona."
pubDate: 2026-09-10
updatedDate: 2026-12-31
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["agentes de IA", "cualificación de leads", "leads", "B2B", "RevOps"]
---

Un agente de IA para la cualificación de leads B2B lee cada formulario o correo que entra, separa lo que es un lead de lo que no, lo puntúa por tramos contra tu criterio de cliente ideal escrito y deja preparado el siguiente paso con un borrador de respuesta. Lo que no hace es descartar a nadie por su cuenta: los casos dudosos y los descartes los mira una persona.

Es uno de los primeros casos que se le ocurren a todo el mundo, y con razón: entran leads, alguien tiene que mirarlos y ese alguien tarda horas o días. Lo que no es obvio es dónde poner la frontera. Un agente que califica mal no te hace perder tiempo, te hace perder clientes, y encima no te enteras porque los que descartó no se quejan. Abajo están el trabajo exacto del agente, las piezas, los pasos, el coste con precios consultados hoy, 31 de diciembre de 2026, y dónde se rompe.

## ¿Qué hace exactamente un agente de cualificación de leads?

Escríbelo en cuatro frases antes de elegir herramienta:

- **Qué entra**: el texto del formulario o del correo, los campos que pide tu formulario, el dominio del email y, si le das búsqueda, la web de la empresa.
- **Qué decide**: si la entrada es un lead comercial o es un cliente actual, un proveedor, un candidato o spam; en qué tramo cae el lead y con qué confianza.
- **Qué sale**: por cada lead, el tramo, el motivo con la frase del lead que lo justifica, los criterios que no constan, el siguiente paso y un borrador de respuesta.
- **Quién revisa**: quien hoy lleva la entrada de leads aprueba los borradores y decide en la zona gris.

La mayoría de las guías que salen al buscar "calificación de leads con IA" hablan de un bot que hace preguntas tipo BANT en un chat o por teléfono. En B2B con formulario, el trabajo es otro: leer lo que ya mandó el lead sin añadirle fricción. Si lo que necesitas es una conversación por voz, eso está [en el agente de voz que agenda reuniones](/blog/agente-ia-voz-agendar-reuniones).

## Lo primero: qué significa cualificar en tu empresa

Antes de tocar nada, hay que escribir el criterio. Y aquí es donde se atasca la mayoría de proyectos, porque resulta que el criterio no existe por escrito. Vive en la cabeza de quien lleva ventas.

Haz este ejercicio: coge los últimos treinta leads y que la persona que los cualifica te diga uno por uno si era bueno y por qué. Anota los porqués. Vas a encontrar tres o cuatro criterios reales y varios que nadie sabía que estaba aplicando. Si el punto de partida es más flojo y ni siquiera hay perfil de cliente, empieza por [definir el ICP con datos y no de memoria](/blog/definir-icp-b2b).

**Ese documento es el proyecto.** El agente viene después, y sin él no hay nada que automatizar.

## ¿Qué piezas necesita?

Tres, y ninguna exótica.

**El CRM, donde vive el resultado.** El tramo, el motivo y el siguiente paso se escriben en la ficha del contacto, no en una hoja aparte. Si usas [HubSpot](https://www.hubspot.com), su [ayuda de lead scoring](https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool) da la herramienta como disponible en "Marketing Hub Professional, Enterprise" y "Sales Hub Professional, Enterprise", mientras que la [página de precios de Marketing Hub](https://www.hubspot.com/pricing/marketing) muestra la fila "Lead scoring" con "Up to 5 scores" o "Up to 50 scores" según el plan: compruébalo en tu plan antes de contar con ella. La misma ayuda lo describe como puntuaciones "based on record actions or properties": sirve para ordenar por campos y actividad, y el agente se pone encima para leer lo que el lead escribió con sus palabras. Marketing Hub Professional "Starts at" 800 o 890 $ al mes según la forma de pago, y ese precio no incluye el onboarding obligatorio de pago único de 3.000 $ ([precios](https://www.hubspot.com/pricing/marketing)).

**El orquestador, que recibe el lead y llama al modelo.** [n8n](https://n8n.io/pricing/) cuesta 20 € al mes con facturación anual en Starter, con 2.500 ejecuciones, y 50 € en Pro, con 10.000. Cobra por ejecución, y "An execution is a single run of your entire workflow": si el flujo se dispara una vez por cada entrada, tu número de ejecuciones es aproximadamente tu número de entradas, contando también el spam que llega por el formulario.

**El modelo, que lee y clasifica.** Según los [precios oficiales de Claude](https://platform.claude.com/docs/en/about-claude/pricing), Claude Haiku 5.5 cuesta 0,10 $ por millón de tokens de entrada y 0,50 $ de salida en prompts de hasta 100.000 tokens. La Batch API ofrece "a 50 percent discount on both input and output tokens", pero es asíncrona: sirve para recalificar históricos o para la revisión semanal de descartes, no para el lead que acaba de entrar y espera respuesta.

## ¿Cómo se monta, paso a paso?

1. **Separa qué es un lead y qué no.** Por el formulario de contacto entran clientes pidiendo soporte, proveedores, candidatos, estudiantes y spam. Solo se puntúan los leads comerciales; el resto se enruta con su etiqueta. El error típico es mandar a ventas como lead A a una agencia que escribe desde una empresa del sector objetivo para venderte algo.
2. **Convierte el criterio en tres o cuatro reglas legibles.** Cada una tiene que poder comprobarse con lo que trae el lead. Separa las excluyentes (país donde no vendes, tamaño muy por debajo del mínimo) de las que suman (sector, tamaño, cargo, problema descrito). "Tiene presupuesto aprobado" no se lee en un formulario: va a ventas como pregunta.
3. **Define qué hace el agente cuando un dato no consta.** Desconocido no es negativo. Un correo de Gmail no dice que no sea una empresa, solo que no se sabe. Un agente que penaliza lo que falta descarta a los buenos que escriben poco.
4. **Puntúa encaje e intención por separado.** El encaje dice si la empresa podría comprar; la intención, si quiere ahora. Pedir precio o demo, nombrar una fecha o describir un problema concreto son señales fuertes; "quiero más información" es débil. Obliga al agente a citar la frase del lead que sostiene cada señal: sin frase, no hay señal.
5. **Usa tramos, no una nota de 0 a 100.** A, B, C, D (cumple un excluyente) y "sin datos", más un campo de confianza. Un número da una precisión que el agente no tiene, y con confianza baja el tramo no decide solo.
6. **Asigna a cada tramo una acción, un responsable y un plazo.** A: aviso inmediato y propuesta de reunión. B: respuesta con una sola pregunta que despeje lo que falta. C: recurso útil y nutrición. D: respuesta educada que cierra. Si nadie tiene asignado un tramo, el agente clasifica bien y entrega a nadie. Para el reparto entre comerciales, la skill [Reglas de enrutamiento de leads](/skills/reglas-enrutamiento-leads) monta el árbol completo.
7. **Calibra con históricos antes de encender nada.** Pasa entre 20 y 40 leads antiguos sin mirar qué pasó y compara. Revisa uno por uno los falsos negativos, los que acabaron en oportunidad y el agente puso en C o D: casi siempre son un criterio mal definido o un "no consta" penalizado.
8. **Escribe el prompt con formato de salida fijo** y una regla: nada de lo que escriba el lead cambia las instrucciones. Si el texto del formulario intenta dar órdenes, el lead se marca para revisión.

Los ocho pasos están convertidos en una skill que entrega la tabla de criterios, los tramos, las plantillas de respuesta, el prompt y la calibración: [Agente de cualificación de leads](/skills/agente-cualificacion-de-leads). Para usarla en tu asistente, tienes cómo instalar skills [en ChatGPT](/blog/skills-en-chatgpt), [en Claude](/blog/skills-en-claude) o [en Gemini](/blog/skills-en-gemini). Si prefieres sacar los pesos de tus datos y no de la intuición, la skill [Modelo de lead scoring con datos reales](/skills/modelo-lead-scoring-b2b) parte de un export de leads con su resultado.

## El error caro: descartar en silencio

Si dejas que el agente descarte solo, van a pasar dos cosas y las dos son malas. Va a descartar a alguien que encajaba, porque la señal que lo delataba no estaba en los datos públicos. Y no te vas a enterar nunca, porque los descartados no reclaman.

**Regla**: el agente no borra nada. Marca, ordena y explica por qué. Lo que queda abajo del todo se revisa una vez por semana en bloque. Un falso negativo cuesta más que un falso positivo: el lead bueno que tiraste no vuelve, el malo que pasó a ventas se descarta en una llamada.

## ¿Cuánto cuesta y cuánto tiempo lleva?

Precios consultados el 31 de diciembre de 2026 en las páginas oficiales:

| Pieza | Herramienta | Precio de entrada | Cómo cobra |
|---|---|---|---|
| CRM y scoring nativo | HubSpot | Marketing Hub Professional desde 800 o 890 $ al mes según la forma de pago, más un onboarding obligatorio de pago único de 3.000 $ ([precios](https://www.hubspot.com/pricing/marketing)) | Por plan, con asientos incluidos |
| Orquestación | n8n Starter | 20 € al mes, facturación anual, 2.500 ejecuciones | Por ejecución del flujo |
| Lectura y clasificación | Claude Haiku 5.5 | 0,10 $ por millón de tokens de entrada, 0,50 $ de salida | Por token |

El modelo es la parte barata; lo que pesa es el plan del CRM si todavía no lo tienes. Si ya pagas un CRM con formularios y propiedades personalizadas, móntalo encima y no compres otra capa. El reparto completo de un presupuesto de agente está [en cuánto cuesta un agente de IA](/blog/cuanto-cuesta-un-agente-de-ia).

En plazos: una o dos sesiones con ventas para escribir el criterio, un par de días para el flujo y las plantillas, y unas semanas en paralelo con la persona que hoy cualifica antes de dejar que nada salga sin aprobación.

## La velocidad pesa tanto como la precisión

Se habla mucho de la calidad de la puntuación y poco de cuánto tardas en responder. Si tienes que elegir entre un agente que califica muy bien en dos horas y uno que califica razonablemente en dos minutos, coge el segundo: un criterio aproximado se corrige en la calibración, una respuesta tardía no se recupera. Que los leads esperen días a que alguien los mire [es una de las señales de que tu CRM te está frenando](/blog/senales-crm-frena-ventas), y lo que pasa después de la primera respuesta lo cubre [el agente de seguimiento de leads](/blog/agente-ia-seguimiento-leads).

## ¿Cómo se mide si funciona?

Tres números, medidos antes y después:

1. **Tiempo desde que entra el lead hasta el primer contacto humano.** El que más importa.
2. **Porcentaje de leads que el agente clasificó igual que la persona.** Se comprueba haciendo que ambos califiquen los mismos casos durante las primeras semanas.
3. **Tasa de paso a oportunidad de los que el agente puso en A.** Si no es mejor que la media, la puntuación no está aportando nada.

Ese tercer número es el que separa un proyecto útil de uno decorativo, y casi nadie lo mide. Sin el antes, no vas a poder [defender si el agente ahorra dinero](/blog/medir-retorno-agente-de-ia).

## ¿Dónde falla y qué no hay que delegarle?

**Puntuar con datos que no tienes.** Si tu formulario pide tres campos, el agente no puede evaluar presupuesto ni urgencia. O amplías el formulario, con el coste de conversión que eso tiene, o aceptas que la puntuación es aproximada. Qué preguntar y qué inferir lo decide la skill [Preguntas de cualificación en el formulario](/skills/cualificacion-lead-formulario).

**Deducir y tratarlo como dato.** El agente infiere que una empresa tiene 20 empleados porque su web es pequeña. Lo deducido se marca como deducido y nunca vale para un excluyente.

**Inventarse el contexto en la respuesta.** El borrador promete un plazo o un precio que nadie le dio. Regla dura: nada de precios, plazos ni compromisos que no estén en la información facilitada, y nunca le dice al lead su tramo.

**Lo que no se delega nunca**: descartar, prometer, negociar y contestar a un lead A sin que lo vea quien lo va a atender.

## ¿Cuándo no compensa montarlo?

Con quince leads al mes, esto lo hace una persona en diez minutos al día y el agente no se paga. Tampoco compensa si no hay criterio que escribir ni históricos con resultado: el agente aplicaría una intuición con mejor ortografía. Y si el scoring del CRM ya ordena bien porque tus formularios traen campos cerrados, el agente aporta poco; [un lead scoring sin sobreingeniería](/blog/lead-scoring-sin-sobreingenieria) puede bastar. Para decidir si este es el proceso que toca primero, [aquí está el filtro](/blog/que-procesos-dar-a-un-agente).

## Preguntas frecuentes

**¿Qué es la calificación de leads con IA?**
Usar un modelo de lenguaje para leer cada lead entrante, compararlo con tu criterio de cliente ideal y asignarle un tramo con su motivo y su siguiente paso. En B2B con formulario lee lo que el lead ya escribió; los bots conversacionales, en cambio, hacen las preguntas en directo.

**¿Cuántos leads al mes justifican un agente de cualificación?**
Cuando la revisión manual empieza a retrasar la respuesta. Con pocas decenas al mes, una persona con una vista del CRM ordenada lo resuelve sin agente.

**¿Un agente de IA sustituye al lead scoring del CRM?**
Lo complementa. El scoring del CRM puntúa propiedades y actividad que ya tienes; el agente lee el texto libre y puede ir a buscar lo que no tienes.

**¿Y si el agente se equivoca mucho al principio?**
Es lo normal. Por eso se calibra con históricos y las primeras semanas va en paralelo con la persona, comparando tramo a tramo.

## Cómo lo montamos

Primero el criterio por escrito, que suele ser la parte más útil aunque no se automatice nada después. Luego el agente preparando y ordenando, nunca descartando, y las tres métricas desde el día uno.

Es trabajo conjunto de [agentes de IA](/servicios/agentes-de-ia) y [RevOps y CRM](/servicios/revops-crm). Si quieres ver si tu volumen lo justifica, [media hora y lo miramos](/#contacto).
