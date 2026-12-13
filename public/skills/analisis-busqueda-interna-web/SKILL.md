---
name: analisis-busqueda-interna-web
description: Analiza los términos que la gente escribe en el buscador interno de una web B2B, a partir de un export de GA4 o del propio buscador con búsquedas, sesiones y resultados cero. Normaliza los términos, los agrupa por intención, separa el contenido que falta del que existe pero no se encuentra y propone cambios concretos de navegación, de catálogo y de configuración del buscador, priorizados. Úsala cuando pidan analizar las búsquedas internas de la web, revisar el informe de búsqueda del sitio, saber qué buscan los visitantes y no encuentran, revisar búsquedas sin resultados o decidir qué contenido o qué entradas de menú faltan.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/analisis-busqueda-interna-web
---

# Análisis de búsqueda interna del sitio

Esta skill entrega un diagnóstico de lo que los visitantes buscan dentro de la web, agrupado por intención, con los huecos de contenido y los cambios de navegación y de catálogo que salen de los datos. No configura el buscador ni la analítica, no escribe el contenido nuevo y no estima tráfico ni ventas futuras.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de términos de búsqueda interna de un periodo cerrado, con al menos: término, número de búsquedas o de sesiones con búsqueda. Puede venir de GA4 (el evento de resultados de búsqueda con su parámetro de término) o de los registros del buscador del sitio.
2. Qué términos devolvieron cero resultados. Si el export no lo trae, pregunta si el buscador guarda ese dato o si hay un evento propio para ello.
3. Qué vende la empresa y a quién, en una frase, y la lista de secciones del menú principal.
4. Fechas del periodo exportado.

Opcional y muy útil: página desde la que se buscó, salidas o refinamientos tras la búsqueda, conversiones de las sesiones con búsqueda, sitemap o lista de URLs, y si en el periodo hubo un rediseño, una campaña o un lanzamiento.

Si no hay dato de resultados cero, haz el análisis de intención igual y marca todo el apartado de huecos como "pendiente de comprobar en el buscador". Si no hay lista de URLs, no afirmes que un contenido no existe: escribe "no encontrado en lo aportado".

## Proceso

### Paso 1. Comprueba que el export sirve

Antes de agrupar nada, mira:

- Volumen: si el periodo tiene muy pocas búsquedas en total (por debajo de unas 200 es una referencia razonable), avisa de que solo vale para detectar patrones gruesos y no para comparar grupos entre sí. Propón ampliar el periodo.
- Filas basura: términos de prueba del equipo, cadenas de código o inyección, URLs pegadas, cadenas aleatorias. Sepáralas y cuéntalas aparte.
- Datos personales: emails, teléfonos, nombres de personas o números de pedido escritos en el buscador. No los reproduzcas en la respuesta; sustitúyelos por una etiqueta tipo "[email]" e indica cuántos hay, porque eso suele significar que la gente busca su cuenta o un contacto concreto.
- Umbrales de muestreo o filas "(other)" en GA4: si aparecen, dilo, porque la cola larga no estará completa.

### Paso 2. Normaliza los términos

Agrupa variantes que son la misma búsqueda: mayúsculas, tildes, singular y plural, erratas evidentes, orden de palabras, espacios dobles y nombres de producto escritos de varias formas. Conserva siempre una columna con el término original y la variante más frecuente como nombre del grupo.

Error típico: fusionar términos que se parecen pero piden cosas distintas. "precio" y "precios" se juntan; "integración Salesforce" e "integración HubSpot" no.

### Paso 3. Agrupa por intención

Clasifica cada grupo normalizado en una de estas intenciones:

- Navegacional: busca una página que debería estar a un clic (precios, contacto, login, área de cliente, empleo, blog).
- Producto o servicio: nombra algo que vendes o una funcionalidad.
- Problema o caso de uso: describe lo que quiere resolver, sin nombrar tu solución.
- Comparación: nombra a un competidor, una alternativa o "vs".
- Integración o compatibilidad: nombra otra herramienta con la que necesita trabajar.
- Soporte o cliente actual: facturas, errores, manuales, cuenta, renovación.
- Recursos: plantillas, guías, casos, webinars.
- Fuera de oferta: algo que la empresa no vende.
- Ruido: lo separado en el paso 1.

Si un grupo encaja en dos, elige por la palabra que decide la acción: "precio integración X" es integración si no hay página de esa integración. Marca como "ambiguo" lo que no puedas clasificar con el término solo y no fuerces la etiqueta.

Distingue cliente actual de comprador potencial. Si más de un tercio de las búsquedas son de soporte o de cuenta, el buscador lo usan sobre todo los clientes y las conclusiones de marketing pesan menos.

### Paso 4. Cruza con resultados y comportamiento

Para cada grupo, calcula su peso sobre el total y su porcentaje de búsquedas sin resultados. Luego diagnostica la causa de cada fallo:

- Falta el contenido: no hay ninguna página que responda. Hueco real.
- Existe pero no aparece: hay página, pero con otro vocabulario. El visitante escribe "presupuesto" y la web dice "tarifas". Se arregla con sinónimos en el buscador o cambiando el texto, no creando una página.
- Existe y aparece, pero no sirve: hay resultados, pero la sesión sale o vuelve a buscar justo después. Si tienes ese dato, un refinamiento alto en un grupo con resultados indica que el resultado no responde.
- Fuera de oferta: nadie lo vende aquí. No es un hueco de contenido; es una señal para producto o para una página que diga claramente qué no haces.
- Errata o formato: el buscador no tolera la variante.

Comprueba cada "falta el contenido" contra la lista de URLs o el sitemap si los tienes. Sin ellos, es una hipótesis.

### Paso 5. Saca los cambios de navegación

Las búsquedas navegacionales frecuentes son la prueba más directa de que el menú falla. Si un término navegacional está entre los 20 más buscados, propón hacerlo visible: entrada de menú, enlace en cabecera o pie, o un acceso desde la página donde más se busca, si tienes la página de origen.

Mira también desde qué páginas se busca: si una página concentra búsquedas de un mismo tema, a esa página le falta un enlace o una sección. Propón el enlace concreto, no "mejorar la navegación".

No propongas añadir al menú cada término. Si una propuesta pasa de seis o siete entradas nuevas, prioriza y deja el resto como enlaces contextuales.

### Paso 6. Saca los cambios de catálogo y del buscador

Separa tres tipos de propuesta:

- Contenido nuevo: solo para huecos reales con intención de compra (producto, problema, comparación, integración). Indica qué pregunta debe responder la página y qué términos la originan.
- Ajustes del buscador: lista de sinónimos, redirecciones de término a página para búsquedas navegacionales y resultados destacados. Escribe la tabla de sinónimos lista para cargar, y di que el usuario compruebe si su buscador admite cada función.
- Señales para producto o catálogo: demanda repetida de algo fuera de oferta o de una integración que no existe. Preséntala como volumen observado, nunca como prueba de que se vendería.

### Paso 7. Prioriza

Ordena las acciones por tres criterios y dilos en cada fila: peso del grupo en las búsquedas, cercanía a la compra (de 1 a 3) y esfuerzo (bajo si es un sinónimo o un enlace, alto si es contenido o producto nuevo). Las primeras de la lista deben ser casi siempre arreglos baratos sobre grupos grandes: sinónimos y enlaces antes que páginas nuevas.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Resumen**, cinco líneas como máximo: periodo, total de búsquedas analizadas, porcentaje sin resultados, intención dominante y la acción más rentable.
2. **Calidad del dato**: filas descartadas por motivo, datos personales encontrados (solo el recuento) y límites del export.
3. **Mapa de intención**: tabla con columnas Intención, Grupos, Términos de ejemplo (tres como máximo), Búsquedas, % del total, % sin resultados.
4. **Diagnóstico de fallos**: tabla con columnas Grupo, Búsquedas, Resultado, Causa (de las cinco del paso 4), Evidencia, Seguro o hipótesis.
5. **Cambios de navegación**: tabla con columnas Cambio, Dónde, Términos que lo justifican, Búsquedas.
6. **Cambios de catálogo y buscador**: tres bloques, contenido nuevo, tabla de sinónimos (término buscado, término que debe encontrar, página destino) y señales para producto.
7. **Plan priorizado**: tabla con columnas Orden, Acción, Peso, Cercanía a compra, Esfuerzo, Responsable sugerido.
8. **Pendiente de verificar**: todo lo que depende de datos que no estaban en el export.

Sin introducción ni conclusiones de relleno. Si el usuario pide una versión corta, entrega solo el resumen y el plan priorizado.

## Reglas

- No inventes búsquedas, volúmenes, tasas ni términos. Cada cifra sale del export y se puede rastrear hasta él.
- No afirmes que una página no existe si no tienes la lista de URLs: escribe "no encontrado en lo aportado".
- No presentes la demanda interna como tamaño de mercado ni como previsión de ventas. Quien busca dentro de la web ya ha llegado a ella.
- No reproduzcas datos personales escritos en el buscador.
- No recomiendes crear una página por cada término sin resultados. Antes, sinónimo, redirección o enlace.
- No des por cierto cómo funciona el buscador o GA4 del usuario: si una propuesta depende de una función concreta, pídele que la compruebe.
- Marca cada conclusión como "dato" si sale directamente del export o "hipótesis" si es una interpretación, y para cada hipótesis di qué dato la confirmaría.
