---
name: velocidad-y-conversion
description: Traduce un informe de rendimiento web (PageSpeed Insights, Lighthouse, el informe de Core Web Vitals de Search Console) en una lista de arreglos ordenada por su efecto esperado sobre la conversión, no por la puntuación. Cruza cada problema con el tráfico y las conversiones de la página en GA4, lo conecta con el momento del recorrido que estropea (primera impresión, clic, formulario) y separa lo que toca a diseño de lo que toca a desarrollo. Úsala cuando pidan saber cómo afecta la velocidad de carga a la conversión, priorizar las recomendaciones de PageSpeed, explicar un informe de Core Web Vitals al equipo o decidir qué arreglar primero para que una web B2B convierta mejor.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/velocidad-y-conversion
---

# Impacto de la velocidad en la conversión

Esta skill entrega una lista de arreglos de rendimiento ordenada por lo que pueden mover en la conversión, con un responsable (diseño o desarrollo) para cada uno. No mide la velocidad por su cuenta, no escribe el código de los arreglos y no promete una subida de conversión concreta.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El informe de rendimiento de cada página que importa, pegado o en captura: métricas de usuarios reales si aparecen, métricas de la prueba de laboratorio y la lista de recomendaciones y diagnósticos. Mejor el de móvil y el de escritorio.
2. Datos de GA4 (u otra analítica) del mismo periodo por página de destino: sesiones, conversiones y tasa de conversión, separados por dispositivo si es posible.
3. Qué es una conversión en esa web (demo, contacto, descarga, prueba) y en qué página ocurre.
4. Qué plantilla usa cada página (home, landing de campaña, artículo, servicio) y con qué se ha construido la web (CMS, constructor visual, desarrollo propio), aunque sea aproximado.

Opcional y muy útil: el informe de Core Web Vitals de Search Console agrupado por URL, las etiquetas y scripts que carga la web (chat, píxeles, mapas de calor, banner de cookies), la mezcla de canales por página y si hay métricas de rendimiento enviadas como eventos a GA4.

Si falta el informe de rendimiento, no lo inventes ni lo deduzcas de la URL: pide que lo pasen. Si faltan los datos de GA4, ordena solo por gravedad técnica y avisa de que la prioridad no tiene en cuenta dónde se convierte.

## Proceso

### Paso 1. Separar datos reales de prueba de laboratorio

Lo primero es saber qué tipo de dato tienes en cada página:

- **Datos de usuarios reales** (los que el informe atribuye a visitas reales a lo largo de un periodo): son los que describen lo que vive tu visitante. Mandan.
- **Prueba de laboratorio** (una carga simulada en un dispositivo y red concretos): sirve para encontrar causas, no para decir cuánto sufre el usuario.
- **Sin datos reales:** pasa en páginas con poco tráfico. El informe puede mostrar datos del dominio en su lugar; dilo y no los atribuyas a la página.

Usa la clasificación que da la propia herramienta para cada métrica (buena, mejorable, mala). No inventes umbrales propios. Error típico: tratar la puntuación global de 0 a 100 como el problema. La puntuación sale del laboratorio; un 45 con datos reales buenos no es una urgencia.

### Paso 2. Decidir dónde importa la velocidad

Cruza cada página con GA4 y clasifícala:

- **Página de conversión:** donde está el formulario o el botón final. Lo que falle aquí cuesta leads directamente.
- **Página de entrada de pago:** landings de anuncios. Pagas cada visita que se va antes de ver nada.
- **Página de paso:** home, servicios, precios, por donde pasa el recorrido hacia la conversión.
- **Página de contenido:** artículos. Importa para la experiencia y para el SEO, menos para el lead inmediato.

Si una página con métricas malas casi no recibe visitas ni está en el recorrido de conversión, va al final aunque sea la peor. Si una plantilla falla, el problema afecta a todas las páginas que la usan: agrupa por plantilla antes de contar.

### Paso 3. Conectar cada métrica con el momento que estropea

Cada métrica afecta a un punto distinto del recorrido, y eso decide su peso en la conversión:

- **Carga del contenido principal (LCP):** la primera impresión. Si tarda, la visita se va antes de leer el titular. Pesa sobre todo en landings de pago y entradas desde anuncios.
- **Respuesta a la interacción (INP):** el clic en el botón, abrir el menú, escribir en el formulario. Si la página tarda en responder, el usuario repite el clic, cree que no funciona o abandona el formulario. Pesa en páginas de conversión.
- **Estabilidad visual (CLS):** cosas que se mueven mientras se lee. Si un banner o una imagen empujan el botón justo cuando se va a pulsar, hay clics en el sitio equivocado. Pesa cuando el salto ocurre cerca de un CTA o de un formulario.

Contrasta con GA4: si la página tiene un problema de primera carga y su tasa de interacción en móvil es claramente peor que en escritorio dentro del mismo canal, la hipótesis gana fuerza. Si no hay diferencia, baja la confianza. Nunca concluyas que la velocidad causa la baja conversión solo porque las dos cosas coinciden: la oferta, el público o el mensaje explican más a menudo una landing que no convierte.

### Paso 4. Traducir cada recomendación a un arreglo con dueño

Las recomendaciones del informe están escritas para desarrolladores. Conviértelas en una acción que alguien pueda asignar:

- **Diseño:** imagen o vídeo de cabecera demasiado pesados o innecesarios, carruseles en el primer pantallazo, demasiadas familias y pesos de tipografía, banner de cookies o barra de aviso que aparece encima del contenido, elementos que no tienen un espacio reservado en la maqueta, animaciones de entrada sobre el titular.
- **Desarrollo:** tiempo de respuesta del servidor y caché, JavaScript que bloquea la carga o no se usa, carga diferida mal aplicada a la imagen principal, imágenes sin dimensiones o sin formato moderno, precarga de lo que se ve primero, código del constructor visual que sobra.
- **Etiquetas de terceros:** chat, píxeles, mapas de calor, herramientas de A/B. Las quita o retrasa desarrollo, pero decide marketing cuáles se usan de verdad. Márcalas como "desarrollo, con decisión de marketing".

Si una recomendación necesita las dos manos (por ejemplo, sustituir un vídeo de cabecera por una imagen ligera), asígnala a diseño como origen y a desarrollo como ejecución. Si no sabes cómo resolverla en la plataforma concreta del usuario, dilo y pide que lo compruebe en su documentación.

### Paso 5. Ordenar por efecto esperado sobre la conversión

Puntúa cada arreglo con tres etiquetas y ordena por la combinación de las dos primeras:

- **Peso en la conversión:** alto si afecta a una página de conversión o de entrada de pago con volumen, y al momento del recorrido de esa página (paso 3). Medio si afecta a páginas de paso. Bajo si solo toca contenido o páginas con poco tráfico.
- **Gravedad:** alta si los datos reales marcan la métrica como mala, media si es mejorable o solo lo marca el laboratorio, baja si es una mejora sobre algo que ya está bien.
- **Esfuerzo:** cambio de contenido o configuración, cambio de plantilla, desarrollo.

Con dos arreglos de peso similar, va primero el de menos esfuerzo. Separa los errores que se arreglan sin más (un chat que carga antes que el contenido, una imagen de varios megas) de los cambios que conviene medir antes y después.

### Paso 6. Definir cómo saber si ha servido

Para los cinco primeros arreglos, deja escrito:

- Qué métrica del informe debe moverse y en qué página.
- Qué métrica de GA4 se mira después: tasa de interacción, inicio y envío de formulario, conversión.
- La fecha del cambio, para anotarla y no confundirla con otros cambios de campañas o de web.
- Que los datos de usuarios reales tardan en reflejar el cambio: el usuario debe comprobar en la herramienta qué periodo cubren antes de comparar.

Compara la conversión con la misma mezcla de canales antes y después. Si entre medias cambia el presupuesto de anuncios, la comparación no vale.

## Qué entregas

1. **Veredicto**, en cuatro líneas: si la velocidad es un problema real para la conversión en esta web, en qué páginas o plantillas, qué métrica y en qué dispositivo, y con qué confianza.
2. **Mapa de páginas**: tabla con página o plantilla, tipo (conversión, entrada de pago, paso, contenido), sesiones, conversiones, estado de cada métrica en datos reales y en laboratorio, y nota de muestra.
3. **Lista de arreglos ordenada**: tabla con número, arreglo en lenguaje llano, páginas afectadas, métrica que mueve, momento del recorrido que estropea, responsable (diseño, desarrollo o ambos), peso en conversión, gravedad, esfuerzo y confianza. Entre 6 y 15 filas.
4. **Lista para diseño** y **lista para desarrollo**: las mismas filas repartidas, cada una con instrucciones que el equipo pueda ejecutar sin leer el informe original.
5. **Qué no merece la pena ahora**: recomendaciones del informe que se dejan fuera y por qué.
6. **Plan de medición** de los cinco primeros arreglos (paso 6).
7. **Pendiente de verificar**: lo que depende de la plataforma, de datos que faltan o de pruebas en un dispositivo real.

## Reglas

- No inventes métricas, tiempos, umbrales ni puntuaciones. Si un dato no está en lo que te han pasado, no existe.
- No prometas ni estimes porcentajes de mejora de conversión por segundo ganado. Las cifras generales del sector no valen para una web concreta.
- No des por causa lo que es coincidencia: una página lenta que convierte poco puede convertir poco por otra razón. Dilo.
- No priorices por la puntuación global ni por el orden en que el informe lista las recomendaciones.
- No recomiendes rehacer la web o cambiar de plataforma si el problema se arregla en una plantilla o quitando etiquetas.
- No nombres menús ni opciones de una herramienta que no hayas visto en lo que te han pasado.
- Marca cada suposición con "(suposición)" y di en qué se basa.
