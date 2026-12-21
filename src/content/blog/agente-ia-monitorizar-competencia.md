---
title: "Agente de IA para monitorizar a la competencia en B2B: cómo montarlo"
description: "Monta un agente que vigila precios, web y ofertas de empleo de tu competencia: piezas, pasos, coste con Firecrawl, Apify, treg y Claude, y dónde falla."
pubDate: 2026-12-21
author: "Philippe Saint-Hubert"
cluster: "agentes-de-ia"
tags: ["agentes de IA", "competencia", "Firecrawl", "Apify", "B2B"]
---

Un agente de IA para monitorizar a la competencia vuelve cada día a las páginas de precios, producto y empleo de tus competidores, detecta qué cambió frente a la última visita y te avisa solo cuando el cambio toca una decisión tuya, con la frase de antes y la de después. Lo que no hace es decidir cómo respondes: el aviso lo lee una persona que sabe qué significa para tu negocio.

Casi todo lo que sale hoy en los primeros resultados de esta búsqueda son listas de herramientas de seguimiento de precios pensadas para tiendas online. En B2B el problema es otro: los precios cambian poco, muchos no están publicados y la señal útil está en el mensaje de la home, en un plan nuevo o en cinco ofertas de empleo de preventa en un país donde no estaban. Abajo están las piezas, los pasos, el coste con precios sacados hoy, 21 de diciembre de 2026, de las webs oficiales, y dónde se rompe.

## ¿Qué trabajo hace exactamente el agente?

Escríbelo en cuatro frases antes de elegir herramienta.

- **Qué entra**: de tres a ocho competidores con su dominio, la lista de URLs que se vigilan de cada uno (precios, home, producto, integraciones, clientes, empleo, blog) y las decisiones que un cambio puede disparar en tu empresa.
- **Qué decide**: si un cambio es real o ruido de plantilla, de qué tipo es (precio, producto, mensaje, mercado, contratación, financiación), qué impacto tiene para tu cliente ideal y si está confirmado o es un indicio.
- **Qué sale**: un aviso inmediato solo para lo de impacto alto y confirmado, y un resumen semanal con una tabla de competidor, cambio, antes y después, impacto, confianza y responsable.
- **Quién revisa**: quien es dueño de cada decisión. Precios, dirección; battlecards, ventas; mensaje de la web, marketing.

Ojo con la frontera: descargar páginas y compararlas es una automatización. Lo que pide modelo es distinguir que una home que deja de hablar a pymes para hablar a equipos de más de 200 personas es un cambio de segmento, y que un nuevo testimonio en la home no significa nada. La diferencia y lo que cambia en el presupuesto están [explicadas aquí](/blog/agente-o-automatizacion).

## ¿Qué piezas necesita?

Cuatro capas. Una herramienta por capa basta para empezar.

### Detectar el cambio en cada página: Firecrawl

[Firecrawl](https://www.firecrawl.dev) convierte una página en texto limpio y, lo que aquí importa, trae la comparación hecha. Según su [documentación de change tracking](https://docs.firecrawl.dev/features/change-tracking), "Change tracking compares the current content of a page against the last time you scraped it", y devuelve un estado `new`, `same`, `changed` o `removed`, con el diff por líneas (`git-diff`) o por campos (`json`, con un esquema). La comparación es "against the most recent scrape of the same URL scraped by your team", así que la primera pasada de cada URL sale como `new`: esa es tu línea base. En coste, la misma página dice que "Basic change tracking and `git-diff` mode have no additional cost", mientras que el modo JSON "costs 5 credits per page".

En su [página de precios](https://www.firecrawl.dev/pricing), el scrape cuesta "1 credit" por página. El plan Free da "1,000 per month" créditos, suficiente para probar, y el Hobby, el más barato de pago, cuesta "$19/month" con "5,000 per month".

### Recorrer secciones enteras con calendario: Apify

Cuando no quieres vigilar seis URLs sino todo el blog o todo el directorio de integraciones de un competidor, [Apify](https://apify.com) tiene un rastreador ya hecho, el [Website Content Crawler](https://apify.com/apify/website-content-crawler), que se describe como "Crawl websites and extract text content to feed AI models, LLM applications, vector databases, or RAG pipelines" y se cobra en modalidad "Pay per usage": no pagas el actor, pagas el uso de la plataforma. Además resuelve el disparador: "Schedules allow you to run your Actors and tasks at specific times. You schedule the run frequency using cron expressions" ([documentación de schedules](https://docs.apify.com/platform/schedules)).

En su [página de precios](https://apify.com/pricing), el plan Free incluye "$5" de uso al mes y Starter cuesta "$19" con "$19" de uso incluido, a "$0.2 / CU". La unidad de cobro es la unidad de cómputo, no la página, y su FAQ avisa de que "unused usage credits are not rolled over to the next billing cycle".

### Las señales que no están en su web: treg

Las contrataciones y la financiación de un competidor dicen hacia dónde va antes que su home. [treg](https://treg.to/pricing) es un catálogo de APIs con un solo saldo: "A prepaid balance, metered per call at the provider's own rate, with no markup", y "The first $1.00 is free". En su [catálogo de empresas](https://treg.to/catalog/companies), el endpoint enrutado `treg.companies.jobs`, que devuelve "One company's current open job postings", figura como free, y `theirstack.companies.buying_intents`, para "Find technology buying signals in a company's recent hiring activity.", está a $0.06/success. Se conecta a un asistente por MCP en `https://treg.to/mcp` ([documentación](https://treg.to/docs)). Lo usamos en Scale It para esta capa.

### El juicio y la redacción: Claude

[Claude](https://www.anthropic.com/claude) clasifica cada cambio y redacta el aviso. Según su [documentación de precios](https://platform.claude.com/docs/en/about-claude/pricing), Haiku 5.5 cuesta "$0.10 / MTok" de entrada y "$0.50 / MTok" de salida en prompts de hasta 100.000 tokens, y Sonnet 5.5, "$2 / MTok" y "$10 / MTok". Haiku filtra el ruido; Sonnet escribe el resumen semanal, que es lo que lee dirección.

Lo que une las capas es un orquestador que corre a diario. Si dudas entre n8n y escribirlo en código, [la comparación está aquí](/blog/n8n-make-o-codigo).

## ¿Cómo se monta, paso a paso?

1. **Escribe las decisiones antes que las fuentes.** De tres a seis: revisar precios, actualizar la battlecard, tocar el mensaje de la home, avisar a cuentas en riesgo. Cada tipo de cambio que vigiles tiene que alimentar al menos una. Lo que no alimenta ninguna, fuera. La especificación completa, con matriz de impacto y prompt de sistema, está publicada en la skill [agente-de-escucha-de-la-competencia](/skills/agente-de-escucha-de-la-competencia/SKILL.md).
2. **Haz el inventario de URLs por competidor.** Precios y planes, home, dos o tres páginas de producto, integraciones, clientes, empleo y el RSS del blog si lo tiene. Nada que pida iniciar sesión y nada cuyas condiciones de uso prohíban el acceso automatizado: compruébalo antes de conectar.
3. **Configura la frecuencia.** Precios y home a diario; blog y producto, cada pocos días. En Apify, un schedule con su expresión cron; si llamas a Firecrawl desde un orquestador, un disparador programado.
4. **Lanza la línea base sin avisos.** La primera pasada solo guarda. En Firecrawl todas las URLs saldrán `new`, y eso no es un cambio.
5. **Normaliza antes de comparar.** Quita banners de cookies, fechas del pie, contadores y testimonios rotativos, y compara texto, no diseño. Si en la primera semana más de un tercio de los avisos son ruido, la normalización está mal y se corrige antes de seguir.
6. **Pasa solo lo cambiado al modelo.** Lo que llega como `same` no gasta un token. A Claude le llega el diff, la URL y la lista de decisiones, y devuelve tipo, impacto, confianza y una frase de por qué importa. Formato fijo: frase de antes, frase de después, URL y fecha. Si no puede decir qué cambió en concreto, no es un aviso.
7. **Cruza con las señales de treg una vez por semana.** Ofertas de empleo nuevas por competidor y, si te interesa, señales de compra tecnológica. Una oferta suelta es un indicio; dos señales independientes en la misma dirección empiezan a ser un patrón.
8. **Ponlo en sombra de dos a cuatro semanas.** Un canal privado donde una persona marca cada aviso como útil, ruido o mal clasificado. Al canal del equipo solo pasa cuando el ruido es minoritario. Para la lectura mensual con hipótesis y decisiones, usa la skill [seguimiento-movimientos-competencia](/skills/seguimiento-movimientos-competencia/SKILL.md), y para trasladar lo que cambie a ventas, [battlecard-competidor](/skills/battlecard-competidor/SKILL.md).

## ¿Cuánto cuesta y cuánto tiempo lleva?

| Pieza | Herramienta | Precio publicado el 21 de diciembre de 2026 | Unidad de cobro |
|---|---|---|---|
| Cambios por página | Firecrawl | Free con "1,000 per month" créditos; Hobby a "$19/month" con "5,000 per month" | 1 crédito por página; el diff `git-diff` sin coste extra, el modo JSON a 5 créditos |
| Rastreo y calendario | Apify | Free con "$5" de uso; Starter a "$19" con "$19" de uso | Unidad de cómputo, "$0.2 / CU" en Starter |
| Empleo y señales | treg | Saldo prepago sin markup, el primer dólar gratis | Por llamada: `treg.companies.jobs` free, buying intents a $0.06/success |
| Juicio y redacción | Claude | Haiku 5.5 a "$0.10 / MTok" entrada; Sonnet 5.5 a "$2 / MTok" entrada y "$10 / MTok" salida | Por token, solo de las páginas que cambiaron |

Lo que mueve la factura no es el modelo, porque solo lee diffs. La [documentación de web fetch](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool) da como referencia "Average webpage (10 kB): ~2,500 tokens": aunque pasaras cien páginas cambiadas enteras al mes por Sonnet 5.5, serían 250.000 tokens de entrada, 0,50 $. Lo que pesa es cuántas URLs vigilas y con qué frecuencia, porque cada scrape se paga aunque la página no haya cambiado. Recorta URLs antes que frecuencia en precios. El reparto completo de un presupuesto de agente está [aquí](/blog/cuanto-cuesta-un-agente-de-ia).

En plazos: una mañana para las decisiones y el inventario de URLs, uno o dos días para dejar el flujo en pie, y de dos a cuatro semanas en sombra hasta que los avisos se lean sin que nadie los corrija.

## ¿Dónde falla y qué no hay que delegarle?

**El cambio de plantilla vendido como movimiento.** El primer día salen veinte cambios que en realidad son un carrusel de logos o una fecha en el pie. Si no se normaliza, el canal se llena y a la tercera semana nadie lo abre.

**Confundir sin cambios con sin datos.** Si una web bloquea el rastreo o cambia de URL, eso es una incidencia de la fuente, no un competidor quieto. El agente tiene que registrarlo aparte y decirlo en el resumen. Lo mismo con treg, que avisa en su documentación de que "it does not route between providers automatically and does not fail over": si un endpoint falla, el resumen sale sin ese apartado y lo dice.

**El indicio presentado como estrategia.** Una oferta de empleo de comercial para un país nuevo es un indicio de expansión, no la prueba. El agente etiqueta confirmado o indicio, y un indicio solo nunca es impacto alto.

**La reacción.** Qué precio pones, qué funcionalidad aceleras o qué le dices a una cuenta en riesgo no se delega. El agente te da el qué y el cuándo; el porqué y la respuesta son tuyos. Copiar la hoja de ruta de un rival porque salió en un aviso es el error caro.

**Lo que no se ve desde fuera.** Precios negociados, descuentos de cierre y lo que cuentan los prospectos en las llamadas no está en ninguna web. Esa parte sale de tus llamadas de ventas, y para eso hay [otro agente que las analiza](/blog/agente-ia-analizar-llamadas-ventas).

**Personas.** Cargos y lo que publican como profesionales, sí. Datos personales de empleados del competidor, no.

## ¿Cuándo no compensa montarlo?

Si tienes dos competidores y su web cambia dos veces al año, basta con un recordatorio mensual y quince minutos de alguien que mire. Si nadie es dueño de las decisiones que alimentaría, los avisos no tienen a quién llegar. Si tu mercado se decide en licitaciones o por relación, lo que vale es lo que cuentan los clientes, no la home del rival. Y si lo que quieres es un informe puntual, no un sistema, te sirve una skill en el asistente que ya usas: [así se instalan en Claude](/blog/skills-en-claude) y [así funcionan en ChatGPT](/blog/skills-en-chatgpt). El filtro general está en [qué procesos conviene dar a un agente](/blog/que-procesos-dar-a-un-agente), y el patrón por el que estos proyectos se apagan, en [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia).

## Preguntas frecuentes

**¿Cómo monitorizar a la competencia con IA?**
Con un flujo diario que descarga las páginas que te importan de cada competidor, las compara con la versión anterior y pasa solo lo que cambió a un modelo que lo clasifica y redacta el aviso. La detección del cambio la hace la herramienta de scraping; el modelo solo juzga.

**¿Qué herramientas sirven para vigilar la web de la competencia?**
Firecrawl para comparar páginas concretas, porque trae el change tracking incluido; Apify para rastrear secciones enteras con calendario; treg para ofertas de empleo y señales que no están en su web, y Claude para clasificar y redactar.

**¿Cuánto cuesta monitorizar a la competencia con un agente?**
Para probar, los planes gratuitos: 1.000 créditos al mes en Firecrawl, 5 $ de uso en Apify y el primer dólar de treg. En producción, los planes de entrada son 19 $ al mes en Firecrawl Hobby y 19 $ en Apify Starter, y el modelo son céntimos porque solo lee los cambios.

**¿Es legal hacer scraping de la web de la competencia?**
Depende de las condiciones de uso de cada web y de qué datos tomes, así que no hay respuesta general. Vigila solo páginas públicas sin inicio de sesión, revisa sus condiciones antes de conectarlas y no recojas datos personales.

**¿Puedo hacerlo con ChatGPT sin montar nada?**
Para un repaso puntual, sí. Para comparar cada día las mismas URLs contra su versión anterior y avisar solo de lo que cambió, necesitas guardar una línea base, y eso es lo que hace el flujo.

## Cómo lo montamos

Primero las decisiones, después las URLs, la herramienta al final. En Scale It usamos Firecrawl y Apify para leer webs, treg para las señales de empresa y Claude como modelo, con la regla de que ningún aviso sale sin la frase de antes, la de después y su enlace. Si lo que quieres es preparar una reunión con una cuenta concreta en vez de vigilar a un rival, está [el agente que investiga empresas antes de una reunión](/blog/agente-ia-investigar-cuentas).

Es trabajo de [agentes de IA](/servicios/agentes-de-ia). [Media hora y lo vemos con tu caso](/#contacto).
