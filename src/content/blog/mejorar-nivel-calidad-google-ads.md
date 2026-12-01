---
title: "Cómo mejorar el nivel de calidad en Google Ads en B2B"
description: "El nivel de calidad no se sube, se diagnostica. Qué componente revisar primero, dónde está en la cuenta, qué señal indica problema y qué hacer si aparece un guion."
pubDate: 2026-12-01
author: "Philippe Saint-Hubert"
cluster: "paid"
tags: ["paid", "google ads", "nivel de calidad", "B2B"]
---

El nivel de calidad se mejora componente a componente, no como número: abre las columnas de relevancia del anuncio, CTR esperado y experiencia en la página de destino, y trabaja solo las palabras clave cuyo estado sea "Media" o "Por debajo de la media". Perseguir la puntuación de 1 a 10 no sirve, porque ese número no entra en la subasta: Google lo llama "una herramienta de diagnóstico útil, no un indicador de rendimiento clave" en su [guía para basarse en el nivel de calidad al optimizar](https://support.google.com/google-ads/answer/6167123?hl=es).

Casi todas las guías en español repiten la misma lista: amplía tipos de concordancia, mete negativas y mejora la landing. La primera está desmentida por la documentación oficial. Esto es el orden de revisión, con la ruta exacta en la cuenta y la señal que indica problema.

## ¿En qué orden hay que revisar el nivel de calidad?

| Orden | Qué revisas | Dónde se mira | Señal de que hay problema |
|---|---|---|---|
| 1 | Si la palabra clave tiene nivel de calidad | Columna Nivel de calidad | Un guion en lugar de un número |
| 2 | Experiencia en la página de destino | Columna del mismo nombre | Estado "Media" o "Por debajo de la media" |
| 3 | Relevancia del anuncio | Columna Relevancia del anuncio | El mismo estado |
| 4 | CTR esperado | Columna CTR esperado | El mismo estado |
| 5 | Tendencia tras tus cambios | Columnas con "(historial)" y segmentación por día | El estado empeora después de que tocaras algo |

Google ordena sus [cinco formas de usar el nivel de calidad](https://support.google.com/google-ads/answer/6167130?hl=es) de otra manera: relevancia, CTR y página de destino. Aquí va primero la página de destino por aritmética: una landing la comparten decenas de palabras clave, así que arreglarla mueve muchas filas a la vez, mientras que reescribir un anuncio mueve solo su grupo. El criterio de fondo es el de la propia guía de optimización: "Centra tus esfuerzos en las áreas de alto valor donde se puedan llevar a cabo cambios".

Cadencia en B2B: los componentes, una vez al mes; la tendencia, solo cuando hayas cambiado anuncios o páginas. Y cuenta con el retraso de los datos, que la ayuda fija así: "los datos completos de un día determinado no estarán disponibles hasta las 15:00 PT del día siguiente".

## ¿Sirve de algo mejorar el nivel de calidad si no entra en la subasta?

Sí, pero no por el número. Lo que entra en la subasta son los tres componentes evaluados en tiempo real: "Las evaluaciones en tiempo real de estos tres componentes se usan en la subasta de anuncios, pero el nivel de calidad, no". La página [Acerca del nivel de calidad](https://support.google.com/google-ads/answer/6167118?hl=es) lo repite: "El nivel de calidad no es un factor que condicione la subasta de anuncios".

La calidad real sí se nota, y en tres sitios documentados:

- **El coste por clic.** En [Acerca de la calidad de los anuncios](https://support.google.com/google-ads/answer/156066?hl=es), Google dice que "los anuncios de mayor calidad suelen tener un coste por clic inferior al de los anuncios de menor calidad", y añade que con anuncios de baja calidad el CPC real puede quedar muy cerca del CPC máximo incluso con poca competencia en esos términos.
- **Si puedes competir.** El [ranking de anuncio mínimo](https://support.google.com/google-ads/answer/7634668?hl=es) "determina tu capacidad para competir en una subasta de anuncios" y se fija de forma dinámica en cada una: "los anuncios con la calidad más baja tienen un ranking de anuncio mínimo más alto".
- **La posición y los recursos.** En los seis factores del [ranking del anuncio](https://support.google.com/google-ads/answer/1722122?hl=es), la calidad va justo detrás de la puja, y el ranking decide si el anuncio se muestra con recursos como los enlaces de sitio.

Lo que no hay en ninguna de esas páginas es una cifra que traduzca puntos de nivel de calidad en ahorro de CPC. Si lees que subir de 5 a 7 recorta el CPC un 28 %, ese dato no sale de la documentación de Google.

## ¿Dónde se mira el nivel de calidad en la cuenta?

En el informe de palabras clave, con columnas que no vienen puestas. La ruta oficial: menú Campañas, Palabras clave, icono de columnas, "Modificar columnas de palabras clave", "Todas las columnas", sección "Nivel de calidad" y Aplicar. Ahí eliges las cuatro columnas actuales y sus cuatro versiones históricas, las que llevan "(historial)" o "(hist.)".

Dos atajos que casi nadie usa. El primero, segmentar la tabla por día: la documentación indica que así se ve el cambio en los niveles de calidad diarios, y es la única forma honesta de saber si tu cambio de anuncio hizo algo. El segundo, el diagnóstico de palabras clave, que en bloque se genera desde Palabras clave, pestaña Buscar palabras clave, icono de tres puntos bajo el gráfico, "Diagnosticar palabras clave" y "Generar ahora", según la [guía de medición de palabras clave de búsqueda](https://support.google.com/google-ads/answer/2453974?hl=es).

## ¿Por qué el nivel de calidad aparece como un guion en mi cuenta?

Porque no hay suficientes búsquedas que coincidan exactamente con esa palabra clave para calcularlo. Es el estado normal de media cuenta B2B, no un error: el nivel de calidad se basa en el historial de impresiones de las búsquedas exactas, y con 40 búsquedas al mes de "software de trazabilidad alimentaria" no hay con qué puntuar.

Aquí está el consejo que más se repite mal. La documentación dice literalmente que "cambiar los tipos de concordancia con palabras clave no mejorará el nivel de calidad". Lo que sí propone para salir del guion es usar el Planificador de palabras clave para encontrar términos con más volumen y ampliar los tipos de concordancia para entrar en más subastas, aclarando que eso no cambia la forma en que se calcula la puntuación. Son dos cosas distintas: más subastas, no más calidad.

Un detalle con poco volumen: una palabra clave de concordancia amplia puede tener nivel de calidad sin registrar impresiones si existe la exacta correspondiente en el mismo grupo con impresiones en los últimos 90 días, y entonces se registra el mismo nivel de calidad para las dos. Si tu cuenta es solo de amplia, no tienes dato de calidad que leer.

La conclusión práctica: en B2B el nivel de calidad sirve para auditar el puñado de palabras clave con volumen, no para gobernar la cuenta. El resto del trabajo está en el [orden de optimización de una cuenta de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b), que empieza por la medición.

## ¿Qué hacer con cada componente que esté por debajo de la media?

Primero, el umbral correcto. Google no dispara sus recomendaciones solo con "Por debajo de la media": la fórmula que usa en los tres componentes es "Por debajo de la media" o "Media". Y la comparación no es contra un ideal, es contra "los anuncios de otros anunciantes que se han mostrado con la misma búsqueda en los últimos 90 días". Estar en la media de tu subasta ya es una oportunidad.

### Experiencia en la página de destino

Las prácticas oficiales: dar al usuario lo que busca, mantener la coherencia del mensaje desde el anuncio hasta la página, asegurarse de que la página ofrece lo que promete la llamada a la acción, optimizar para móviles y mejorar la velocidad de carga. Y un aviso que ahorra reescrituras inútiles: "no es necesario que tu página de destino incluya la frase exacta de un término de búsqueda". Qué se evalúa, según la página del ranking del anuncio: la utilidad y relevancia de anuncios y página, las expectativas que crea la creatividad en la que se hizo clic, y lo fácil que es desplazarse por la página. En B2B el fallo típico es mandar una búsqueda concreta a la home.

### Relevancia del anuncio

Tres acciones oficiales: cambiar el texto del anuncio para que coincida de forma más directa con los términos de búsqueda, localizar grupos con muchas palabras clave distintas y dividirlos, y agrupar palabras clave por temas. Con volumen B2B hay que frenar aquí: dividir en grupos de tres palabras clave sube la relevancia y hunde los datos de conversión de cada grupo. Divide por intención, no por sinónimo.

### CTR esperado

Google propone hacer la oferta más atractiva, alinear la información del anuncio con la intención de la palabra clave, destacar una ventaja exclusiva y probar llamadas a la acción distintas. El matiz que conviene leer dos veces está en su propia guía: "Es posible que, en ocasiones, un anuncio más específico proporcione CTRs más bajos, pero tasas de conversión más altas". Eso coloca el CTR esperado en su sitio: es el componente que menos conviene maximizar cuando vendes a 300 empresas y no a 300.000 consumidores.

## ¿Qué no mejora el nivel de calidad aunque te lo hayan dicho?

| Lo que no afecta | Frase oficial |
|---|---|
| La puja | "el importe de la puja puede afectar al ranking del anuncio, pero no a la evaluación de la calidad del anuncio" |
| La estructura de la cuenta | Mover un grupo de anuncios a otra campaña o cuenta con los mismos anuncios y palabras clave no cambia la calidad |
| La frecuencia de los anuncios | "viene determinada por las pujas, el presupuesto y la competencia de palabras clave, pero no afecta a la calidad" |
| Las conversiones registradas | "las conversiones que se registran no afectan a la calidad de los anuncios" |

Con un matiz en la segunda fila: mover una palabra clave a un grupo nuevo con texto de anuncio distinto sí puede cambiar la calidad, porque cambia la experiencia del usuario. Hay además una lista de factores que el nivel de calidad puede no tener en cuenta: "Dispositivos utilizados en la búsqueda", "Ubicación del usuario", "Hora del día" y "Recursos". De ahí que Google avise de que "la calidad del anuncio varía en función del contexto de cada búsqueda" y recomiende usar la puntuación para diagnosticar anuncios de baja calidad en lugar de intentar optimizar el número.

Los errores que más se repiten en cuentas B2B:

- **Pausar palabras clave con nivel de calidad bajo.** No hay ningún umbral oficial, y en B2B esa palabra clave puede ser la que trae las tres oportunidades del trimestre. Mira su coste por oportunidad antes de tocarla.
- **Promediar el nivel de calidad de la cuenta.** La documentación dice que no se debe optimizar ni agregar con el resto de los datos. Un promedio ponderado por impresiones te habla de tu marca, no de tu cuenta.
- **Confundirlo con el nivel de optimización.** Uno es diagnóstico de calidad por palabra clave; el otro, una lista de recomendaciones de Google sobre la cuenta.

## ¿Qué ha cambiado en el último año que afecte al nivel de calidad?

Lo confirmado por fuente oficial, y es un cambio de contexto más que de métrica:

| Cambio | Qué implica | Fuente |
|---|---|---|
| IA Max sale de beta | Google lo anuncia como "moving out of beta", con mejoras en segmentación y creatividades | [Blog de Google, 15 de abril de 2026](https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/) |
| Las campañas de búsqueda nuevas lo traen activado | "Las nuevas campañas de búsqueda tienen activada la función IA Max de forma predeterminada" | [Ayuda de Google Ads](https://support.google.com/google-ads/answer/15909989?hl=es) |
| Actualización automática de recursos creados automáticamente y concordancia amplia a nivel de campaña | Desde septiembre de 2026, con la coincidencia de términos de búsqueda activada por defecto | Blog de Google, actualización del 11 de junio de 2026 |
| Los anuncios dinámicos de búsqueda se retiran y migran a IA Max | La fecha se retrasó: empieza en febrero de 2027 | Misma fuente |

Por qué importa: con IA Max, según la página de [cómo funciona IA Max para campañas de búsqueda](https://support.google.com/google-ads/answer/15910187?hl=es), "puedes ampliar tus palabras clave usando la concordancia amplia y la tecnología sin palabras clave", mientras el nivel de calidad sigue midiéndose a nivel de palabra clave sobre el historial de búsquedas exactas. Las páginas de ayuda de IA Max no mencionan el nivel de calidad en ningún punto. El reparto que queda es este: cuanto más tráfico llegue por esa vía, menos te explica la columna de nivel de calidad y más peso tienen el informe de términos de búsqueda y el de páginas de destino.

Sobre la cifra del anuncio, la letra pequeña: el 7 % más de conversiones o de valor de conversión compara el paquete completo de IA Max frente a usar solo la coincidencia de términos de búsqueda, con nota al pie "Google internal data, 2026; for non-Retail advertisers". Es una media, no una previsión para tu cuenta.

Si lo que tienes delante es una cuenta que llevaba años sin tocar, antes de esto va el recorrido de [auditar una cuenta de Google Ads heredada](/blog/auditar-cuenta-google-ads-heredada). Y si quieres delegar la revisión a un asistente de IA con un guion fijo, el proceso está en nuestra [skill de paid media para IA](/blog/skill-paid-media-para-ia). Mantener este trabajo mes a mes es lo que hacemos en [paid media](/servicios/paid).

## Preguntas frecuentes

**¿Cuál es un buen nivel de calidad en Google Ads?**
Google no publica ningún umbral de "bueno" ni "malo": la escala va de 1 a 10, donde 1 es el nivel más bajo y 10 el más alto, y la puntuación compara tu rendimiento con el de otros anunciantes. Lo accionable no es el número, son los tres estados de componente.

**¿Cuánto tarda en subir el nivel de calidad?**
La documentación no da un plazo. Lo que publica es que cada componente se compara con los anuncios de otros anunciantes mostrados en la misma búsqueda en los últimos 90 días, así que esa es la ventana con la que trabajas. Segmenta por día para ver el movimiento.

**¿El nivel de calidad afecta al CPC?**
El número, no: no es un factor que condicione la subasta. La calidad real sí, y Google lo dice: los anuncios de mayor calidad suelen tener un coste por clic inferior, y con calidad baja el CPC real puede quedar pegado al CPC máximo.

**¿Ampliar los tipos de concordancia mejora el nivel de calidad?**
No. La ayuda de Google Ads dice que cambiar los tipos de concordancia no mejorará el nivel de calidad, porque se calcula sobre el historial de impresiones de las búsquedas exactas. Ampliarlos sirve para entrar en más subastas, que es otro objetivo.

**¿Hay nivel de calidad en Performance Max?**
La página oficial se titula "Acerca del nivel de calidad de las campañas de búsqueda" y la métrica se mide a nivel de palabra clave, así que en campañas sin palabras clave no hay columna que leer. Ahí el diagnóstico pasa por otras señales, empezando por el informe de términos de búsqueda y las conversiones que mandas.
