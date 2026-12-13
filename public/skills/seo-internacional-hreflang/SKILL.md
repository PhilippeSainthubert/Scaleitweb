---
name: seo-internacional-hreflang
description: Convierte el listado de URLs de un sitio por idioma o país y sus mercados objetivo en un plan de SEO internacional. Decide la estructura (dominios por país, subcarpetas o subdominios), agrupa las versiones equivalentes de cada página, genera las etiquetas hreflang por URL con su x-default y detecta los conflictos que hacen que Google muestre la versión equivocada o trate dos versiones como duplicadas. Úsala cuando pidan cómo implementar hreflang correctamente, revisar el hreflang de una web, montar la versión en inglés o para otro país, arreglar que Google enseñe la página de otro país o planificar el SEO internacional de una web B2B.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/seo-internacional-hreflang
---

# SEO internacional y plan de hreflang

Esta skill entrega la estructura internacional recomendada, la tabla de equivalencias entre versiones, las etiquetas hreflang de cada URL y la lista de conflictos con su arreglo. No traduce contenido ni implementa nada en el CMS: deja el plan listo para que desarrollo lo aplique.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Listado de URLs por idioma o país: export del CMS, del crawler o los sitemaps. Si ya hay hreflang, que el export incluya las etiquetas actuales y la canonical de cada URL.
2. Mercados objetivo: qué países e idiomas quiere atacar la empresa y cuál es el principal.
3. Estructura actual: si usa dominios por país, subcarpetas, subdominios o parámetros, y qué se puede cambiar y qué no.

Opcional y muy útil:

- Rendimiento de Search Console filtrado por país y página, para ver qué versión aparece en cada mercado.
- Si el sitio redirige o cambia el contenido según la IP o el idioma del navegador.
- Qué páginas existen solo en un idioma.

Si falta el listado de URLs, no hay plan posible: dilo y pídelo. Si faltan los mercados, trabaja con los idiomas que ya existen y marca la estructura como "pendiente de validar con negocio". Si no hay datos de Search Console, haz el plan igual y marca como "sin verificar" todo diagnóstico de qué versión rankea dónde.

## Proceso

### Paso 1. Separar idioma de país

Para cada mercado, decide si lo que cambia es el idioma o también la oferta. Señales de que hace falta una versión por país y no solo por idioma: precios en otra moneda, condiciones legales distintas, teléfonos o direcciones locales, catálogo diferente, casos de cliente del país.

- Si el español de España y el de México dicen lo mismo, con una versión `es` basta. Duplicarla por país sin cambiar nada crea páginas casi idénticas que no aportan.
- Si cambian precio o condiciones, sí: `es-ES` y `es-MX`.

Error típico: crear versiones por país con el mismo texto y esperar que el hreflang lo arregle. El hreflang indica qué versión mostrar; no convierte contenido duplicado en contenido útil.

### Paso 2. Elegir la estructura

Compara las opciones contra los recursos reales de la empresa:

- **Dominio por país** (`ejemplo.de`): señal geográfica más clara, pero cada dominio empieza su autoridad casi de cero y multiplica el mantenimiento. Solo compensa con equipo y presupuesto por mercado.
- **Subcarpetas** (`ejemplo.com/de/`): comparten la autoridad del dominio y son lo más barato de mantener. Es la recomendación por defecto para la mayoría de webs B2B.
- **Subdominios** (`de.ejemplo.com`): tienen sentido si cada mercado va en una plataforma o servidor distinto.
- **Parámetros** (`?lang=de`): desaconséjalos siempre. Son frágiles y fáciles de romper.

Si el problema es solo de etiquetas, no propongas migrar: es caro y arriesgado. Recomiéndalo solo si la estructura actual impide el plan, y avisa de que exige un mapa de redirecciones completo.

Si hay redirecciones automáticas por IP o por idioma del navegador, recomienda sustituirlas por un aviso o selector visible: el rastreador puede no llegar nunca a algunas versiones.

### Paso 3. Agrupar las versiones equivalentes

Construye una tabla donde cada fila es una página y cada columna es una versión: la home en español, inglés y alemán en la misma fila; el servicio A en las suyas.

Cómo emparejar:

- Por un identificador común del CMS si existe; si no, por traducción del slug, del title o del H1, nunca por posición en el sitemap.
- Una página solo es equivalente si responde a la misma intención. Un artículo del blog español y uno inglés con tema parecido pero contenido distinto no son la misma página: van sin emparejar.

Marca las páginas que existen en un solo idioma. No necesitan hreflang con otras versiones y nunca se enlazan a la home de otro idioma como "equivalente": eso es una señal falsa.

### Paso 4. Escribir las etiquetas

Para cada grupo de equivalentes, genera el bloque de hreflang con estas reglas:

- Código de idioma en ISO 639-1 y, si hace falta país, código ISO 3166-1 alfa-2 detrás: `es`, `en-GB`, `pt-BR`. El país solo nunca vale: `ES` no es un hreflang válido.
- Errores clásicos a buscar: `en-UK` (el código correcto es `en-GB`), guion bajo en lugar de guion, códigos de país usados como idioma.
- Cada versión incluye una etiqueta que apunta a sí misma.
- Cada versión enlaza a todas las demás del grupo, y todas le devuelven el enlace. Sin reciprocidad, el par se ignora.
- URLs absolutas, con protocolo, y exactamente la URL final: sin redirección, sin parámetros, con la misma barra final que la canonical.
- `x-default` apunta a la versión para quien no encaje en ningún mercado: un selector de idioma o la versión principal. Una por grupo.

Elige un único método de implementación y recomiéndalo: etiquetas `<link>` en el `<head>`, cabeceras HTTP (para PDFs y otros ficheros que no son HTML) o el sitemap. Con muchos idiomas, el sitemap suele ser más fácil de mantener que el `<head>`. Mezclar métodos con valores distintos genera contradicciones; si ya conviven, señálalo.

### Paso 5. Cruzar con canonical, indexación y Search Console

Aquí aparecen los conflictos que de verdad hacen daño. Revisa URL por URL:

- **Canonical cruzada**: la versión alemana tiene canonical hacia la española. Así le dice a Google que la alemana es un duplicado y el hreflang queda anulado. Cada versión lleva canonical a sí misma.
- **Hreflang hacia URLs que no responden 200**: redirigidas, 404, con noindex o bloqueadas en robots.txt. Se sustituyen por la URL final o se quitan.
- **Versiones casi idénticas**: dos países con el mismo texto. Si en Search Console una de ellas no aparece como indexada o Google ha elegido como canonical la otra versión, es la señal. Arreglo: diferenciarlas de verdad (precio, moneda, datos locales) o fusionarlas en una versión por idioma.
- **Versión equivocada por país**: con el rendimiento por país, busca URLs que reciben impresiones en un mercado que no es el suyo, por ejemplo la versión de México con impresiones en España por consultas que tienen versión española. Si es un caso puntual, no es un problema; si es el patrón dominante, revisa reciprocidad, canonical y enlazado interno de ese grupo.
- **Enlazado interno**: el selector de idioma debe enlazar a la página equivalente, no a la home de cada idioma. Y los menús de cada versión deben enlazar a páginas de su mismo idioma.

Cuando no puedas comprobar algo con los datos recibidos (si una URL responde 200, qué canonical elige Google), no lo des por hecho: déjalo en la lista de comprobaciones.

### Paso 6. Priorizar

Ordena los arreglos así:

1. Lo que anula el hreflang entero: canonical cruzada, redirecciones automáticas por IP, URLs no indexables dentro de los grupos.
2. Lo que rompe grupos concretos: falta de reciprocidad, códigos no válidos, falta de autorreferencia.
3. Lo que mejora sin urgencia: x-default, selector de idioma, enlazado interno.

Para cada arreglo indica a cuántas URLs afecta, porque una plantilla mal configurada se arregla una vez y corrige cientos de páginas.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Veredicto**, en tres o cuatro líneas: estructura recomendada, si hace falta migrar o no, método de implementación elegido y el conflicto más grave.
2. **Mapa de mercados**: tabla con las columnas Mercado | Código hreflang | Carpeta o dominio | Motivo de tener versión propia.
3. **Tabla de equivalencias**: una fila por página, una columna por versión, y una última columna con las páginas sin equivalente.
4. **Etiquetas por URL**: el bloque listo para pegar de cada grupo, en el método elegido. Si hay más de 20 grupos, entrega el patrón por plantilla y cinco ejemplos completos.
5. **Conflictos**: tabla con las columnas URL | Tipo de conflicto | Evidencia | Arreglo | Prioridad (1, 2 o 3) | URLs afectadas.
6. **Comprobaciones pendientes**: lo que desarrollo o SEO tiene que verificar antes y después de publicar, con dónde mirarlo.

## Reglas

- No inventes URLs, versiones ni equivalencias. Si no estás seguro de que dos páginas sean equivalentes, ponlas en la tabla con la marca "por confirmar".
- No afirmes qué versión rankea en un país sin datos de Search Console de ese país. Sin datos, escribe "sin verificar".
- No prometas que el hreflang mejora posiciones. Su función es que se muestre la versión correcta en cada mercado.
- No recomiendes una migración de dominio o estructura si el problema se arregla con etiquetas.
- No uses noindex para "resolver" duplicados entre idiomas: una versión con noindex sale de su mercado.
- No describas menús concretos de un CMS o de Search Console: di qué dato hace falta.
- Marca cada suposición con "(suposición)" junto a la frase, y recógelas todas en las comprobaciones pendientes.
