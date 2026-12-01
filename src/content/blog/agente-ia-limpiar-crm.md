---
title: "Agente de IA para limpiar y enriquecer tu CRM: cómo montarlo"
description: "Las piezas, los pasos y el coste de un agente que deduplica, normaliza y enriquece registros en HubSpot, con precios de hoy de Clay y n8n."
pubDate: 2026-12-01
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["agentes de IA", "CRM", "HubSpot", "RevOps", "datos"]
---

Un agente de IA para el CRM detecta duplicados, normaliza los campos mal escritos y rellena los que faltan llamando a proveedores de datos, y escribe el resultado en el registro que ya existe. Lo que no hace es fusionar ni borrar nada por su cuenta: eso lo aprueba una persona, porque en HubSpot "it's not possible to unmerge records" ([fusionar registros](https://knowledge.hubspot.com/records/merge-records)).

La parte difícil no es llamar a las APIs, es decidir qué valor gana cuando dos fuentes dicen cosas distintas. Abajo están las piezas, los pasos, el coste con precios sacados hoy, 1 de diciembre de 2026, de las webs oficiales, y los sitios donde esto rompe datos buenos.

## ¿Qué trabajo hace exactamente el agente?

Escríbelo en cuatro frases antes de elegir herramienta.

- **Qué entra**: los contactos y empresas del CRM con sus propiedades actuales, la fecha de última modificación, el origen de cada registro y la lista de campos que tu equipo considera obligatorios.
- **Qué decide**: qué registros están lo bastante incompletos para merecer una llamada de pago, qué pares parecen el mismo contacto, qué valor de dos fuentes en conflicto es el bueno y qué casos pasan a revisión humana.
- **Qué sale**: propiedades rellenadas en el registro original, una cola de pares candidatos a fusión con el motivo y la propiedad que coincide, una lista de conflictos sin resolver y un registro de qué fuente puso cada dato.
- **Quién revisa**: una persona aprueba las fusiones y los conflictos antes de que se ejecuten.

Sé honesto con lo que montas: deduplicar por email exacto es una regla, no un agente. Lo que de verdad necesita modelo es juzgar si "Acme Ibérica SL" y "ACME Iberia" son la misma empresa, o si un cargo en texto libre equivale al que tienes normalizado. Esa distinción cambia el presupuesto y está [explicada aquí](/blog/agente-o-automatizacion).

## ¿Qué piezas necesita?

Seis capas, en este orden.

**Lo que tu CRM ya hace solo, y que casi nadie enciende.** [HubSpot](https://www.hubspot.com) deduplica de entrada por un único identificador: en contactos "HubSpot will look for a matching value in the _Email_ property" y en empresas "HubSpot looks at the primary values for the _Company domain name_ property" ([deduplicación de registros](https://knowledge.hubspot.com/records/deduplication-of-records)). Su gestor de duplicados compara por defecto "First Name, Last Name, Email address, IP country, Phone number, Zip Code, and Company Name" en contactos y "Company Domain Name, Company Name, Country/Region, Phone Number, and Industry" en empresas, y deja crear reglas propias: "Create up to two rules per object and use up to nine properties for comparison". El acceso va por plan: "A _Professional_ or _Enterprise_ subscription is required to manage individual duplicates and display up to 10,000 duplicate pairs", y para gestión masiva y más pares hace falta "A **_Data Hub_** _Professional_ or _Enterprise_ subscription", con 30.000 pares en Professional y 100.000 en Enterprise ([revisar y gestionar duplicados](https://knowledge.hubspot.com/records/manage-duplicate-records)).

**El arreglo de formato y el panel de calidad.** El [centro de calidad de datos](https://knowledge.hubspot.com/data-management/data-quality-command-center) te da el porcentaje de registros aptos para enriquecer y la cobertura por propiedad, y permite dejar reglas puestas: "If a new record is added with the same issue, it will be fixed automatically". Detecta y corrige tres cosas en email, nombre y apellido: capitalización ("_JOHN_ would be updated to _John_"), campos pegados ("_JohnSmith_ would be updated to _John Smith_") y espacios o puntuación raros ([problemas de formato](https://knowledge.hubspot.com/records/manage-property-format-issues)), aunque el arreglo automático pide Data Hub Professional o Enterprise. El enriquecimiento nativo tiene un detalle que conviene saber antes de presupuestar créditos: "Data enrichment does not consume HubSpot Credits", y la actualización continua repasa "previously enriched records monthly when new data becomes available" ([empezar con enriquecimiento de datos](https://knowledge.hubspot.com/ai-tools/get-started-using-breeze-intelligence)). Los créditos, que sí se gastan en otras funciones, cuestan "$0.010 per credit" y se compran en paquetes de "1,000 credits" por "$10 USD" ([créditos de HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits)).

**Los datos de contacto que faltan.** [ContactOut](https://contactout.com) cobra por crédito y solo cuando acierta: su [referencia de API](https://api.contactout.com/) describe cada endpoint con el patrón "Consumes 1 email credit if email is found", y el de enriquecimiento de persona "Consumes 1 search credit if a profile was found". Los límites condicionan el diseño del flujo: "60 requests per minute" en People Search y "20 requests per minute" en el verificador de email individual. Si prefieres preguntarle en conversación, expone un servidor MCP en `https://contactout.com/mcp` ([integración MCP](https://contactout.com/mcp-integration)). Lo usamos en Scale It para esta parte, y el resto de opciones están [comparadas aquí](/blog/mejores-herramientas-encontrar-emails-b2b).

**El enriquecimiento en cascada y la escritura de vuelta.** [Clay](https://www.clay.com/pricing) encadena proveedores hasta que uno responde, y así "you pay for the provider that delivers rather than the ones that missed". Para el CRM tiene tres acciones con nombres distintos y consecuencias distintas: Lookup, que es "read-only" y "pull data from HubSpot into Clay without changing anything"; Update, que la guía pide "use the Update action keyed on the HubSpot record ID so the write lands on the exact existing object", de modo que repetir la pasada refresca el dato en vez de duplicarlo; y Create, que no se usa sobre registros que ya existen. Y una casilla que es la diferencia entre limpiar y destrozar: Ignore blank values, para que "an empty enrichment never overwrites a populated field" ([su guía de enriquecimiento de HubSpot](https://www.clay.com/guides/how-to-enrich-hubspot-records)). En precio, Launch cuesta "$167/mo" y Growth "$446/mo", y aquí está el matiz que decide el presupuesto: la línea "Auto-sync & enrich CRM" aparece en Growth, no en Launch. Con Launch sigues pudiendo escribir en HubSpot desde una tabla, pero el sincronizado automático es del plan de arriba.

**El modelo que juzga y el sitio donde corre.** [Claude](https://claude.com/product/overview) cubre bien las dos tareas con modelos distintos: según su [documentación de precios](https://platform.claude.com/docs/en/about-claude/pricing), Haiku 5.5 cuesta 0,10 $ por millón de tokens de entrada y 0,50 $ de salida en prompts de hasta 100.000 tokens, y Sonnet 5.5 cuesta 2 $ y 10 $. La comparación de nombres y la normalización van con el barato; el conflicto raro, con el bueno. Como esto se procesa por lotes y no urge, la Batch API aplica "a 50 percent discount on both input and output tokens". Desatendido corre en [n8n](https://n8n.io/pricing/): Starter "20€/mo, billed annually" con 2.500 ejecuciones y Pro "50€/mo, billed annually" con 10.000, con duración máxima de ejecución de "5 min" en Starter y "40 min" en Pro, más la edición autoalojada "available on GitHub". Si dudas entre esto y escribirlo en código, [la comparación está aquí](/blog/n8n-make-o-codigo).

**Los límites de la API que marcan el ritmo.** Una app privada tiene "190 / app" peticiones cada 10 segundos y "625,000 / account" al día en Professional, y pasarse devuelve "a `429` error response for all subsequent API calls" ([límites de uso de la API](https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines)). Los endpoints por lotes "are limited to 100 inputs per request" ([usar las APIs de objetos](https://developers.hubspot.com/docs/api-reference/latest/crm/using-object-apis)).

## ¿Cómo se monta, paso a paso?

1. **Escribe el diccionario de campos antes de tocar una API.** Qué propiedades son obligatorias, cuál es el formato correcto de cada una, y qué fuente gana cuando hay conflicto. Sin ese documento el agente automatiza tu desorden actual a más velocidad.
2. **Mide el estado de partida.** Abre el panel de calidad de datos y apunta tres números: pares de duplicados, registros con problemas de formato y cobertura por propiedad. Es tu antes, y sin él no vas a poder [saber si el agente ahorra dinero](/blog/medir-retorno-agente-de-ia).
3. **Enciende primero lo que ya pagas.** El arreglo automático de capitalización y el enriquecimiento nativo no necesitan agente. Lo que quede después es el trabajo de verdad.
4. **Normaliza antes de deduplicar, no al revés.** Si comparas "ACME, S.L." con "acme sl" sin normalizar, el comparador los ve distintos y el duplicado sobrevive. Primero formato, después pares.
5. **Haz que el agente proponga fusiones, nunca que las ejecute.** Crea las reglas propias con las propiedades que de verdad identifican a tu cliente, y manda cada par a una cola con el motivo escrito. El límite de HubSpot es de dos reglas por objeto y nueve propiedades.
6. **Enriquece en cascada y escribe en propiedades tuyas.** Update con el Record ID, Ignore blank values activado, y los valores nuevos a propiedades propias tipo `dato_fuente_x` antes de pisar la oficial. Así puedes revertir una tanda mala con una exportación.
7. **Protege la entrada, que es donde nacen los duplicados.** Ojo con esto: "Companies created through API will not be deduplicated by the _Company domain name_ property" ([deduplicación](https://knowledge.hubspot.com/records/deduplication-of-records)), y eso incluye las apps de sincronización instaladas en HubSpot. Si tu agente crea empresas, tiene que buscar primero o escribir con upsert sobre una propiedad identificadora única, en lotes de 100 como máximo.
8. **Agenda el refresco y la revisión.** Clay cifra la degradación en su propia guía: "Roughly 3 to 5 percent of CRM records go stale every month." Así que una pasada única no sirve de nada: pon una recurrente y una persona que vacíe la cola de propuestas una vez por semana. El criterio que usamos para diagnosticar un CRM está [publicado entero aquí](/blog/skill-crm-revops-para-ia).

## ¿Cuánto cuesta y cuánto tiempo lleva?

Supongamos 20.000 contactos y 5.000 empresas en HubSpot, con una pasada inicial y un mantenimiento mensual.

| Pieza | Montarlo tú | Comprar la capa |
|---|---|---|
| Duplicados | Gestor incluido con una suscripción Professional o Enterprise, hasta 10.000 pares | [Data Hub Professional](https://www.hubspot.com/pricing/data), "Starts at $720/mo", gestión masiva y hasta 30.000 pares |
| Formato | Reglas del propio HubSpot; el arreglo automático pide Data Hub Pro | Incluido en Data Hub Pro |
| Datos de contacto | ContactOut por crédito, "1 email credit if email is found"; el plan Team / API no publica precio | Incluido |
| Enriquecimiento | Clay Launch "$167/mo" | Clay Growth "$446/mo", con "Auto-sync & enrich CRM" |
| Juicio y normalización | Claude Haiku 5.5, 0,10 $ y 0,50 $ por millón de tokens | Enriquecimiento nativo de HubSpot, sin consumir créditos |
| Orquestación | n8n Starter, "20€/mo, billed annually" | Incluida |

El consumo del modelo es calderilla y conviene decirlo: 25.000 registros a unos 1.500 tokens de entrada y 200 de salida cada uno son 37,5 millones de entrada y 5 de salida, que con Haiku 5.5 salen por unos 6,25 $, o unos 3,13 $ por la Batch API con su 50 % de descuento. Lo que pagas son las cuotas fijas y los créditos de datos.

Toma posición: si tienes 8.000 pares de duplicados una sola vez, sale más barato pagar un mes de Data Hub Professional, limpiarlo en masa y darlo de baja. Si el CRM se vuelve a ensuciar cada mes porque entran registros por formulario, por importación y por integración, el agente se paga, porque lo que compras es el mantenimiento, no la limpieza. El reparto completo de un presupuesto de agente está [aquí](/blog/cuanto-cuesta-un-agente-de-ia).

En plazos: una tarde para el diccionario de campos, uno o dos días para montar el flujo y pasarlo sobre 200 registros de prueba, y dos o tres semanas de ciclos hasta que la cola de propuestas no haya que corregirla casi.

## ¿Dónde falla y qué no hay que delegarle?

**La fusión automática.** Es el fallo irreversible: "it's not possible to unmerge records", y además "you cannot merge records if they've been included in a combined total of 250+ merges". Un falso positivo te junta dos cuentas distintas con sus negocios y sus correos, y no hay vuelta atrás.

**Pisar un dato bueno con uno peor.** Pasa cuando el proveedor devuelve vacío, o devuelve el cargo antiguo. Ignore blank values activado, escritura en propiedades propias, y una regla dura en el prompt: si las dos fuentes discrepan y ninguna es claramente más reciente, el valor no se toca y el caso va a la cola.

**Los duplicados que crea el propio agente.** Las empresas creadas por API no se deduplican por dominio. Si tu flujo escribe sin buscar antes, en tres meses tienes el problema que venías a resolver, multiplicado.

**Creer que la pasada entera cabe en una ejecución.** El cuello de botella no es el proveedor de datos: los endpoints de enriquecimiento de ContactOut están en "Other APIs: 1000 requests per minute", así que 25.000 registros son unos 25 minutos de llamadas. El corte lo pone el orquestador, porque n8n limita la ejecución a 5 minutos en Starter y a 40 en Pro. Parte el trabajo en tandas con marca de agua, en lotes de 100 contra HubSpot, y controla los 429, o acabarás con media base procesada y la otra mitad no.

**El dato que no se puede verificar.** Un modelo rellena con total soltura un sector, un tamaño de empresa o un cargo que nadie le ha dado. Regla: si el valor no viene de una fuente identificada, el campo se queda vacío y se marca como no encontrado. Vacío es un dato; inventado es un error que alguien usará para segmentar.

**La base legal.** Enriquecer es tratar datos personales que el interesado no te dio, y eso necesita una de las bases que lista la AEPD: "a) Consentimiento. b) Relación contractual. c) Cumplimiento de una obligación legal para el responsable. d) Intereses vitales del interesado o de otras personas. e) Interés público o ejercicio de poderes públicos. f) Intereses legítimos prevalentes del responsable o de terceros a los que se comunican los datos" ([bases de legitimación](https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/5-bases-legitimadoras-del-tratamiento/FAQ-0214-cuales-son-las-bases-de-legitimacion-para-el-tratamiento-de-datos)). Qué campos se pueden enriquecer y con qué base no lo decide el agente.

**Decidir cuál es la fuente de la verdad.** Esa conversación es de personas, y si no se tiene, el agente va a elegir por su cuenta cada vez de forma distinta.

## ¿Cuándo no compensa montarlo?

Con unos pocos miles de registros y una sola vía de entrada, el gestor de duplicados y las reglas de formato de HubSpot resuelven casi todo en una mañana, y el agente no se paga. Si nadie ha escrito qué campos son obligatorios, el proyecto es ese documento, no el agente. Y si lo que frena a ventas no es el dato sucio sino el proceso, mira primero [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas) y luego [el lead scoring](/blog/lead-scoring-sin-sobreingenieria), porque limpiar un CRM que nadie usa para decidir no cambia nada.

## Preguntas frecuentes

**¿Qué es un agente de IA para CRM?**
Un sistema que lee los registros de tu CRM, decide por su cuenta qué está mal o incompleto, llama a los proveedores de datos que hagan falta y escribe el resultado en el registro original. Se diferencia de una automatización en que el criterio de qué valor gana lo aplica el modelo, no una regla fija.

**¿Cómo elimino duplicados en HubSpot sin pagar Data Hub?**
El gestor de duplicados viene con cualquier suscripción Professional o Enterprise y muestra hasta 10.000 pares, que se resuelven uno a uno. La gestión masiva y los 30.000 o 100.000 pares son de Data Hub Professional y Enterprise. Por API puedes preparar la cola tú mismo y aprobar las fusiones a mano.

**¿Cuánto cuesta un agente de IA para limpiar el CRM?**
Las cuotas fijas son lo que se nota: n8n Starter son 20 €/mes pagando al año y Clay Launch 167 $/mes. El modelo es calderilla, unos 6 $ por una pasada de 25.000 registros con Haiku 5.5, o la mitad por la Batch API. Los créditos de datos de contacto se pagan por acierto.

**¿Puede un agente de IA fusionar duplicados por su cuenta?**
Técnicamente sí, y no deberías dejarle. En HubSpot una fusión no se puede deshacer, así que el agente propone con el motivo escrito y una persona aprueba. Lo que sí puede hacer solo es rechazar pares que claramente no son duplicados.

**¿Cada cuánto hay que volver a enriquecer el CRM?**
El enriquecimiento nativo de HubSpot repasa los registros ya enriquecidos "monthly when new data becomes available", y mensual es una cadencia razonable también para el resto. Una pasada única no sirve: los cargos cambian y los emails caducan.

## Cómo lo montamos

Primero el diccionario de campos, después los tres números del panel de calidad, y la herramienta al final. En Scale It usamos HubSpot como CRM, Clay para el enriquecimiento en cascada, ContactOut para email y teléfono, n8n para el flujo y Claude como modelo, con las fusiones siempre aprobadas por una persona. Si además quieres que los datos limpios lleguen a las plataformas de anuncios, [por aquí se empieza](/blog/conectar-crm-con-plataformas), y si el siguiente paso es el informe, está [el agente de reporting](/blog/agente-ia-reporting-campanas).

Es trabajo conjunto de [agentes de IA](/servicios/agentes-de-ia) y [RevOps y CRM](/servicios/revops-crm). Si quieres, [media hora y lo vemos con tu CRM delante](/#contacto).
