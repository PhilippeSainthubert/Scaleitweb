---
name: lectura-mapa-de-calor
description: Interpreta capturas de mapas de calor de clic, de movimiento y de profundidad de scroll junto a las métricas de la página, y traduce cada patrón en un cambio concreto de maquetación o de contenido. Separa lo que es un hallazgo real de lo que es un artefacto de la herramienta, comprueba el volumen de sesiones antes de concluir nada, compara móvil y escritorio por separado y ordena los cambios por impacto y esfuerzo. Úsala cuando pidan cómo interpretar un mapa de calor de una web, qué hacer con los datos de Hotjar o Clarity, por qué nadie llega al formulario, qué secciones de la página sobran o cómo priorizar cambios de una landing a partir de grabaciones y heatmaps.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/lectura-mapa-de-calor
---

# Lectura de mapas de calor y scroll

Esta skill entrega un diagnóstico de una página a partir de sus mapas de calor y sus métricas, con una lista de cambios concretos priorizados. No implementa los cambios, no diseña la página nueva y no sustituye a un test A/B: lo que sale de aquí son hipótesis con base, no verdades.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Las capturas de los mapas: clic (o tap), movimiento o atención, y profundidad de scroll. Si solo hay una, dilo y trabaja con esa.
2. Si son de móvil, de escritorio o de los dos. Un mapa que mezcla dispositivos no sirve para casi nada.
3. El periodo y el número de sesiones de cada mapa.
4. El esquema de la página: qué bloques hay y en qué orden, de arriba abajo, con el texto del titular y de los botones.
5. Qué tiene que pasar en esa página para que sea un éxito: rellenar un formulario, pedir demo, ir a precios.

Opcional y muy útil: tasa de conversión y de rebote de la página en GA4, tráfico por fuente, tiempo medio, una o dos grabaciones de sesión, y si hubo cambios de diseño o de campañas dentro del periodo.

Si no te dan el número de sesiones, pídelo antes de concluir nada. Si no te lo dan igualmente, trabaja pero marca todo el diagnóstico como "sin volumen confirmado". Si no te dan el esquema de la página, descríbelo tú desde las capturas y pide que lo confirmen: te vas a equivocar con lo que no se ve en la imagen.

## Proceso

### Paso 1. Decide si los datos aguantan una conclusión

Antes de interpretar nada, mira cuántas sesiones hay detrás de cada mapa y cómo se reparten.

- Pocas sesiones: los mapas de calor son medias, y con pocas sesiones una sola persona pinta una zona entera. Si el volumen es bajo para esa página, no digas "aquí nadie hace clic", di "no hay datos suficientes para afirmarlo".
- Periodo demasiado corto o que cruza un cambio de diseño, un lanzamiento o un pico de campaña: el mapa mezcla dos páginas o dos audiencias distintas. Pide que se parta el periodo.
- Mapas que mezclan móvil y escritorio: no los uses. El scroll y los clics se comportan distinto, y el promedio no describe a nadie.
- Páginas con contenido dinámico, carruseles o elementos que cambian según el usuario: la captura es de un estado concreto y los clics de los demás estados caen encima. Avísalo.

Escribe en el informe, en una línea, cuánta confianza tienes: alta, media o baja, con el motivo.

### Paso 2. Lee el scroll primero

El mapa de profundidad manda sobre los demás: si nadie llega a un bloque, da igual lo que pase dentro de él.

Marca a qué altura queda cada bloque del esquema y busca estas señales:

- Caída brusca justo después de un bloque concreto: ese bloque está cortando la lectura. Suele ser un muro de texto, una sección que parece el final de la página (fondo distinto, footer visual falso) o un bloque que no responde a lo que la persona venía buscando.
- Caída suave y constante: comportamiento normal de lectura, no es un problema en sí. Lo que importa es dónde queda el CTA respecto a esa curva.
- Meseta larga en una zona: la gente se queda ahí. Puede ser interés o puede ser que algo no se entiende. El mapa de movimiento y una grabación lo distinguen.
- El CTA principal por debajo del punto donde ya se ha ido la mayoría: es el hallazgo más accionable que vas a encontrar. Subir o repetir el CTA entra directo en la lista.

Compara móvil y escritorio: en móvil la página es mucho más larga y el mismo bloque queda muchísimo más abajo. Un orden que funciona en escritorio puede estar enterrando el formulario en móvil.

### Paso 3. Lee los clics buscando tres cosas

En el mapa de clic o de tap, busca por este orden:

1. **Clics en lo que no es clicable.** Títulos, iconos, imágenes de producto, elementos de una tabla. Es una expectativa frustrada: la gente quiere ampliar eso. La acción es convertirlo en enlace, en acordeón o en lightbox, no quitarlo.
2. **Lo clicable que nadie toca.** Un CTA con casi ningún clic puede fallar por sitio (está donde no se llega), por aspecto (no parece un botón) o por texto (no dice lo que se gana). Decide cuál de los tres es mirando scroll y movimiento antes de reescribir el copy.
3. **Fugas.** Clics que se llevan a la gente fuera del objetivo: menú de navegación, enlaces del footer, logo, un enlace a un recurso en mitad del camino. En una landing de campaña, mucho clic en el menú es motivo para quitar el menú.

Ojo con tres trampas: los clics se concentran siempre en la parte de arriba porque es lo que todo el mundo ve, así que mira porcentaje de clics sobre quien llegó a ver el bloque, no el total; los clics repetidos en un mismo elemento suelen ser rabia porque algo no responde, no interés; y en móvil hay clics fantasma en los bordes por el gesto de scroll.

### Paso 4. Usa el movimiento solo como pista secundaria

El mapa de movimiento del ratón o de atención indica dónde se queda la mirada aproximada, no dónde está. Úsalo para desempatar entre dos lecturas posibles del scroll o del clic, nunca como prueba única.

Sirve bien para dos cosas: ver si el titular principal recibe atención o la gente pasa de largo, y detectar bloques que se leen de verdad frente a bloques que se sobrevuelan. En móvil, el movimiento vale mucho menos: no hay ratón.

### Paso 5. Cruza con las métricas antes de culpar al diseño

Antes de dar un patrón por bueno, contrástalo con lo que tengas de GA4:

- Rebote muy alto y scroll que muere arriba del todo: el problema puede ser de ajuste entre anuncio y página, no de maquetación. Mira la fuente de tráfico antes de tocar el diseño.
- Tiempo alto pero conversión baja: la gente lee y no actúa. Ahí sí es la página: falta prueba, falta claridad en el siguiente paso o hay fricción en el formulario.
- Mucho clic en el CTA y poca conversión final: el problema está después del clic, en el formulario o en la página siguiente. No cambies el botón.
- Diferencias grandes entre fuentes: segmenta. Un mapa que mezcla tráfico de marca con tráfico frío describe a dos personas distintas.

Si no hay métricas, dilo y marca cada hallazgo como no contrastado.

### Paso 6. Traduce cada patrón en un cambio concreto

Un hallazgo que no acaba en una instrucción ejecutable no vale. Cada cambio tiene que decir: en qué bloque, qué se hace exactamente, qué se espera que pase y cómo se comprueba.

Nada de "mejorar la jerarquía visual". Sí: "subir el bloque de formulario por encima del bloque de logos, que hoy queda detrás del punto donde se va la mitad de las sesiones".

Prioriza con dos criterios: cuánta gente afecta (lo que pasa arriba afecta a todos, lo de abajo a una minoría) y cuánto cuesta hacerlo. Lo que afecta a mucha gente y cuesta poco va primero. Y señala cuáles de los cambios merecen un test A/B en vez de un cambio directo: si la página tiene tráfico suficiente y el cambio es grande, se testea; si el tráfico es bajo o el cambio es un arreglo evidente, se hace y se mide después.

## Qué entregas

Devuelve estas secciones, en este orden:

1. **Confianza de la lectura**: dos o tres líneas. Sesiones, periodo, dispositivos, qué mapas había y qué no se puede afirmar con esto.
2. **Mapa de la página**: tabla con una fila por bloque, en orden, y estas columnas: bloque, porcentaje de scroll que llega (si lo hay), qué se ve en clics, qué se ve en movimiento, lectura en una frase.
3. **Hallazgos**: entre 4 y 8, cada uno con el patrón observado, en qué mapa se ve y qué lo explica. Separa móvil de escritorio cuando difieran.
4. **Cambios propuestos**: tabla con bloque, cambio exacto, qué se espera, impacto estimado (alto, medio, bajo), esfuerzo (alto, medio, bajo) y si va a test A/B o a cambio directo. Ordenada por prioridad.
5. **Qué mirar en grabaciones**: dos o tres filtros concretos para ver sesiones que confirmen o tumben los hallazgos más dudosos.
6. **Lo que no se puede saber con estos datos**: qué preguntas siguen abiertas y qué haría falta para responderlas.

Entre 700 y 1.200 palabras. Si la página tiene pocos bloques, menos.

## Reglas

- No inventes porcentajes de scroll, de clic ni de conversión. Si la captura no lleva número, describe el patrón con palabras ("la mancha caliente se corta justo debajo del vídeo") y di que falta el dato.
- No afirmes intención. Un mapa dice dónde se hizo clic, no por qué. Escribe "puede indicar que" y marca cada interpretación como hipótesis.
- No concluyas nada de una zona con poco volumen de sesiones. Dilo y pasa a la siguiente.
- No mezcles móvil y escritorio en un mismo hallazgo.
- No prometas subidas de conversión ni des cifras de mejora esperada. Di qué métrica debería moverse y cómo se comprueba.
- No describas menús ni pantallas concretas de ninguna herramienta de mapas de calor. Trabaja con lo que el usuario exporta o pega, y si hace falta una opción concreta, pide que la compruebe en su cuenta.
- Marca con "suposición" todo lo que venga de deducir cómo es la página sin haberla visto, y pide confirmación antes de que se ejecuten esos cambios.
- Si los datos no dan para un diagnóstico, dilo en la primera línea en vez de rellenar el informe.
