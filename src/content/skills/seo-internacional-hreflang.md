---
title: "Cómo implementar hreflang correctamente: skill de SEO internacional"
description: "Skill que convierte tus URLs por idioma o país en estructura internacional, etiquetas hreflang por URL y conflictos de duplicado entre versiones."
nombre: "SEO internacional y plan de hreflang"
tema: seo
pubDate: 2026-12-13
necesita:
  - "Listado de URLs por idioma o país, con canonical y hreflang actuales si los hay"
  - "Mercados objetivo y cuál es el principal"
  - "Estructura actual: dominios, subcarpetas o subdominios"
  - "Rendimiento de Search Console por país y página, si lo tienes"
entrega: "La estructura internacional recomendada, la tabla de equivalencias entre versiones, el bloque de hreflang de cada grupo de URLs y la lista de conflictos priorizada, con su arreglo y las URLs afectadas."
herramientas: ["Export de URLs por idioma", "Google Search Console por país", "Sitemaps XML"]
preguntas:
  - p: "¿Qué es lo que más rompe un hreflang?"
    r: "La falta de reciprocidad y las canonical cruzadas. Si la versión inglesa enlaza a la española pero la española no le devuelve el enlace, el par no se tiene en cuenta. Y si la versión alemana tiene canonical hacia la española, le estás diciendo a Google que es un duplicado, diga lo que diga el hreflang."
  - p: "¿Es mejor poner el hreflang en el head o en el sitemap?"
    r: "Las dos opciones son válidas, igual que las cabeceras HTTP para ficheros que no son HTML. Con muchos idiomas, el sitemap suele ser más fácil de mantener. Lo que no conviene es mezclar métodos con valores distintos, y la skill elige uno y lo justifica."
  - p: "¿Hace falta una versión por país si todos hablan el mismo idioma?"
    r: "Solo si cambia algo más que el idioma: precios, moneda, condiciones o casos locales. Si el texto es el mismo, una versión por idioma basta, y duplicarla por país crea páginas casi idénticas que el hreflang no convierte en útiles."
  - p: "¿El hreflang mejora el posicionamiento?"
    r: "No es su función. Sirve para que Google muestre a cada mercado la versión que le corresponde. Lo que sí hace es evitar que la versión equivocada ocupe el sitio de la buena."
---

Implementar hreflang correctamente es agrupar las versiones equivalentes de cada página, darle a cada una su código de idioma y país, y conseguir que todas se enlacen entre sí y a sí mismas sin que la canonical lo contradiga. Esta skill hace ese trabajo a partir de tu listado de URLs y tus mercados: decide la estructura internacional, escribe las etiquetas por URL y detecta los conflictos de duplicado entre versiones.

Compensa cuando vas a abrir la web en inglés o en otro país, cuando ya tienes varias versiones y Google enseña la que no toca, o cuando has heredado un hreflang que nadie sabe si funciona.

## Para qué sirve

El hreflang es de las piezas técnicas que más fallan en silencio. Nada se rompe a la vista: la web carga, las versiones existen, pero en México aparece la página de España, la versión alemana no termina de indexarse y nadie sabe por qué.

Hecho a mano, los fallos son casi siempre los mismos. Se emparejan páginas por su posición en el sitemap y no por lo que dicen. Se escribe `en-UK` en lugar de `en-GB`. Se olvida la etiqueta que apunta a la propia página. Se deja una canonical heredada de la versión original que anula todo lo demás. Y se crean versiones por país con el mismo texto, esperando que la etiqueta resuelva un problema que es de contenido.

Con un prompt suelto, el asistente suele devolver un bloque de etiquetas de ejemplo que parece correcto pero no está cruzado con tus canonical, ni con qué URLs responden de verdad, ni con lo que dice Search Console por país. Es decir, código bonito que no comprueba nada.

## Cómo trabaja

La skill sigue el orden en que se toman las decisiones, de la más estratégica a la más técnica:

1. **Idioma o país.** Primero decide si cada mercado necesita versión propia o le basta la de su idioma. Sin este paso, el resto se monta sobre duplicados.
2. **Estructura.** Compara dominios por país, subcarpetas y subdominios con los recursos reales de la empresa. Por defecto se inclina por subcarpetas, y no propone migrar si el problema se arregla con etiquetas. Si la migración hace falta, el mapa de redirecciones es otro trabajo: el del [plan de migración SEO](/skills/plan-migracion-seo).
3. **Equivalencias.** Construye la tabla de qué página corresponde a cuál en cada idioma, por intención y no por parecido de título, y aparta las que solo existen en un idioma.
4. **Etiquetas.** Escribe cada bloque con códigos válidos, autorreferencia, reciprocidad, URLs finales y x-default, en un único método de implementación.
5. **Conflictos.** Cruza todo con canonical, indexabilidad, enlazado interno y el rendimiento por país de Search Console.
6. **Prioridad.** Ordena los arreglos: primero lo que anula el hreflang entero, luego lo que rompe grupos concretos, y al final lo que mejora sin urgencia.

El orden importa porque una etiqueta perfecta sobre una estructura mal elegida o sobre versiones duplicadas no arregla nada. Para la parte de cómo se organizan secciones y rutas dentro de cada idioma, sirve de base la [arquitectura web para SEO en B2B](/blog/arquitectura-web-seo-b2b).

## Un ejemplo

```text
Usa la skill de SEO internacional y hreflang.

Adjunto el export de nuestro crawler con URL, canonical y hreflang
actual, y el rendimiento de Search Console por país y página de los
últimos 3 meses. Vendemos software de gestión de flotas a empresas
de logística. Tenemos /es/, /en/ y /pt/ en ejemplo.com. Queremos
atacar España, Reino Unido, Portugal y Brasil. En Brasil los precios
van en reales y hay un equipo comercial propio.
```

Lo que devuelve es un veredicto corto con la estructura y el método recomendados, un mapa de mercados que justifica, por ejemplo, separar `pt-PT` de `pt-BR` por el cambio de precios y equipo, la tabla de equivalencias con las páginas que no tienen pareja, los bloques de hreflang listos para pegar y una tabla de conflictos con su evidencia y las URLs afectadas. Cierra con las comprobaciones que desarrollo tiene que hacer antes y después de publicar, y todo lo que no se pudo verificar con los datos recibidos va marcado como tal.

## Cuándo no usarla

Si tu web tiene un solo idioma y un solo mercado, no necesitas hreflang. Si lo que quieres es traducir o adaptar textos, esta skill no lo hace: para eso está la [adaptación de contenido entre español e inglés](/skills/traduccion-adaptada-es-en). Y si las versiones existen pero el problema es que no se indexan por motivos que no tienen que ver con el idioma (rastreo, calidad, render), empieza por una auditoría técnica general antes de tocar las etiquetas.
