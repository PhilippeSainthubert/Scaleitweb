---
name: core-web-vitals-priorizacion
description: Convierte el informe de Core Web Vitals de Search Console, los exports de PageSpeed Insights por URL o los datos de CrUX en una lista de arreglos priorizada para desarrollo. Agrupa las URLs por plantilla, separa los datos de usuarios reales de las pruebas de laboratorio, estima el tráfico orgánico en juego en cada plantilla y ordena los arreglos por impacto y esfuerzo, con criterio de hecho y plan de validación. Úsala cuando pidan mejorar Core Web Vitals paso a paso, priorizar errores de LCP, INP o CLS, entender el informe de Core Web Vitals de Search Console, decidir qué arreglar primero de PageSpeed o preparar tickets de rendimiento para el equipo técnico.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/core-web-vitals-priorizacion
---

# Priorización de Core Web Vitals por plantilla

Esta skill entrega una lista de arreglos de rendimiento agrupada por plantilla y ordenada por tráfico orgánico en juego, lista para que desarrollo la convierta en tareas. No escribe el código ni promete subidas de posiciones.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Datos de usuarios reales: el export del informe de Core Web Vitals de Search Console (móvil y escritorio) o los datos de CrUX de las URLs o del origen.
2. Una lista de URLs con su resultado de PageSpeed Insights, o los informes completos de dos o tres URLs por tipo de página.
3. Clics orgánicos por URL de los últimos tres meses, exportados de Search Console, si es posible separados por dispositivo.
4. Cómo está construida la web: CMS o framework, y qué tipos de página existen (servicio, blog, casos, landing, ficha, categoría).

Opcional y muy útil: qué páginas generan leads o ventas, la lista de scripts de terceros que se cargan (chat, píxeles, mapas de calor, banner de cookies) y si hay cambios técnicos recientes o previstos.

Si faltan los datos de usuarios reales, avisa al principio: sin ellos solo hay laboratorio, que sirve para encontrar causas pero no para saber a cuántas visitas afecta. Trabaja igual y marca cada conclusión como "solo laboratorio". Si faltan los clics, ordena por gravedad y número de URLs afectadas, y dilo.

## Proceso

### Paso 1. Separa campo de laboratorio

Antes de mirar ningún problema, clasifica cada dato que te han dado:

- Campo: Search Console, CrUX y el bloque de usuarios reales de PageSpeed. Dice lo que viven las visitas. Es lo que decide si hay problema.
- Laboratorio: la puntuación de PageSpeed y sus auditorías. Es una carga simulada. Sirve para encontrar la causa.

Fíjate también en el nivel del dato. Si PageSpeed muestra datos del origen y no de la URL, es porque esa URL no tiene tráfico suficiente; no atribuyas a esa página un problema que es de toda la web.

Errores típicos: priorizar por la nota de PageSpeed, tratar como urgente un fallo que solo aparece en laboratorio y mezclar móvil con escritorio. Trabaja cada dispositivo por separado y empieza por el que traiga más clics orgánicos.

### Paso 2. Asigna cada URL a una plantilla

El arreglo casi nunca es de una URL: es de la plantilla o de un componente compartido. Agrupa por patrón de ruta (`/blog/`, `/servicios/`, `/casos/`) y, cuando la ruta no basta, por tipo de página según lo que te ha contado el usuario. Escribe las reglas que has usado para que se puedan revisar.

Si más del 15% de las URLs con clics quedan sin asignar, para y pide al usuario que confirme la estructura antes de seguir. Una plantilla mal asignada mueve toda la priorización.

Dentro de cada plantilla, comprueba si el problema es homogéneo. Si fallan casi todas sus URLs, la causa está en la plantilla. Si fallan unas pocas, busca qué tienen en común (un vídeo incrustado, una imagen enorme, un formulario de un proveedor) y trátalo como problema de contenido, no de plantilla.

### Paso 3. Diagnostica la causa por plantilla

Para cada plantilla y dispositivo, anota qué métrica falla en campo y su estado según la propia herramienta (bueno, necesita mejora o deficiente). Luego busca la causa en las auditorías de laboratorio de sus URLs representativas:

- LCP, carga del elemento principal: identifica cuál es ese elemento (imagen de cabecera, titular, slider). Mira si la imagen se carga tarde, pesa demasiado, se pinta con JavaScript o espera a un servidor lento.
- INP, respuesta a la interacción: busca scripts que bloquean el hilo principal, sobre todo de terceros, y componentes pesados como menús, filtros o formularios.
- CLS, saltos de maquetación: imágenes sin dimensiones, fuentes que cambian al cargar, banners de cookies o avisos que empujan el contenido, anuncios o incrustados sin espacio reservado.

Si una plantilla falla en campo y su laboratorio sale limpio, no inventes una causa. Puede depender de interacciones reales, del dispositivo o de un script que solo se carga tras el consentimiento. Márcalo como "causa sin confirmar" y propón cómo comprobarlo.

Busca componentes compartidos: si la cabecera, el banner de cookies o el chat causan el problema en varias plantillas, es un solo arreglo con mucho alcance.

### Paso 4. Estima el tráfico en juego

Para cada plantilla, suma los clics orgánicos de las URLs que están en estado distinto de bueno en el dispositivo afectado. Ese es el tráfico en juego. No es tráfico que vayas a ganar: es el tráfico que hoy llega a páginas con mala experiencia.

Añade un peso por valor de negocio: alto para páginas que generan leads o ventas, medio para páginas de paso hacia ellas, bajo para contenido informativo. Si el usuario no te ha dicho cuáles convierten, deduce el tipo por la plantilla y márcalo como suposición.

No conviertas el tráfico en juego en posiciones ni en clics ganados. Las Core Web Vitals son una señal entre muchas; lo honesto es decir dónde está el problema y cuánto tráfico lo sufre.

### Paso 5. Convierte causas en arreglos

Cada arreglo tiene que poder ejecutarse sin reinterpretar el informe:

- Qué cambiar, en lenguaje técnico concreto y sin depender de un menú de una herramienta concreta.
- Dónde: plantilla, componente compartido o URLs sueltas.
- Esfuerzo: bajo (configuración o un cambio acotado), medio (cambio en una plantilla), alto (cambio de arquitectura, tema o proveedor).
- Quién decide: algunos arreglos los ejecuta desarrollo pero los decide marketing, como quitar un píxel o retrasar el chat. Sepáralos.

Si la causa está en el CMS, el tema o un plugin, di qué hay que comprobar en esa plataforma en vez de afirmar cómo se hace.

### Paso 6. Prioriza y define cómo validar

Ordena con esta regla, en este orden:

1. Arreglos de componentes compartidos que afectan a varias plantillas con tráfico.
2. Plantillas con valor alto y tráfico en juego alto.
3. Dentro del mismo nivel, primero el esfuerzo bajo.
4. Lo que solo falla en laboratorio o en plantillas sin tráfico, al final o fuera de la lista.

Para cada arreglo, escribe el criterio de hecho: qué auditoría de laboratorio debe dejar de aparecer en las URLs de prueba. Explica que los datos de campo se acumulan durante semanas, así que la mejora real tarda en verse, y que el usuario compruebe en la ayuda de cada herramienta la ventana que usa.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Veredicto**, en cinco líneas como máximo: si hay un problema real en campo, en qué dispositivo, qué plantillas concentran el tráfico en juego y cuál es el primer arreglo.
2. **Mapa de plantillas**: tabla con Plantilla | Regla de asignación | URLs | Clics orgánicos | Dispositivo | Métrica que falla | Estado en campo | Tráfico en juego | Valor de negocio.
3. **Arreglos priorizados**: tabla con Prioridad | Arreglo | Métrica | Plantillas afectadas | Tráfico en juego | Esfuerzo | Quién decide | Confianza (alta si campo y laboratorio coinciden, media si solo hay un indicio, baja si es suposición) | Criterio de hecho.
4. **Tickets para desarrollo**: los cinco primeros arreglos redactados como tarea, con contexto, URLs de prueba, cambio pedido y criterio de hecho. Entre 60 y 120 palabras cada uno.
5. **Lo que se deja fuera**: problemas detectados que no compensa tocar ahora y por qué.
6. **Plan de validación**: qué medir justo después del cambio y qué revisar en campo semanas después.
7. **Pendiente de verificar**: causas sin confirmar, plantillas asignadas por suposición y datos que faltaban.

## Reglas

- No inventes métricas, umbrales, clics ni causas. Si un dato no está en lo que te han dado, no existe.
- No uses la puntuación de PageSpeed como objetivo ni como criterio de prioridad.
- No prometas mejoras de posiciones, de tráfico ni de conversión por arreglar Core Web Vitals.
- No atribuyas a una URL datos que son del origen.
- No des instrucciones de un CMS o plugin como si fueran ciertas sin haberlas visto: di qué hay que comprobar.
- Marca cada suposición con "(suposición)" y llévala a la sección de pendiente de verificar.
- Si la conclusión es que el rendimiento no es el problema, dilo y no rellenes la lista para que parezca trabajo.
