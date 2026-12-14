---
title: "Nomenclatura de campañas y UTMs en paid social: skill por anuncio"
description: "Skill que aplica tu nomenclatura a LinkedIn Ads y Meta Ads anuncio a anuncio: dónde va la UTM en cada formato y la URL final de cada enlace."
nombre: "Nomenclatura y UTMs de paid social, anuncio a anuncio"
tema: paid-social
pubDate: 2026-12-14
necesita:
  - "Tu convención de nombres y UTM vigente"
  - "Anuncios activos con formato, gasto y URLs de destino"
  - "Qué cuenta como conversión"
  - "Export de GA4 de fuente, medio y campaña, si lo tienes"
  - "Cómo llegan al CRM los leads de formularios nativos, si lo sabes"
entrega: "La correspondencia de niveles de cada red con tu convención, el inventario de dónde vive la URL en cada formato y una hoja con la URL final de cada enlace montada por fórmula, más las pruebas en GA4."
herramientas: ["LinkedIn Ads", "Meta Ads", "Hoja de cálculo", "Google Analytics 4"]
preguntas:
  - p: "¿Qué utm_medium uso para los anuncios de LinkedIn y Meta?"
    r: "Uno solo para todo paid social y siempre escrito igual. Antes de fijarlo, comprueba en la documentación de GA4 qué combinaciones de fuente y medio clasifica como Paid Social, o en las reglas de tu grupo de canales personalizado, porque un medio que no encaja manda el tráfico a otro canal."
  - p: "¿Cada tarjeta de un carrusel necesita su propia UTM?"
    r: "Si las tarjetas llevan a URLs distintas, cada una es un enlace aparte y necesita su fila en la hoja. Si quieres saber qué tarjeta funciona, añade un sufijo de posición al código del anuncio en utm_content."
  - p: "¿Por qué no veo en GA4 los leads de los formularios nativos?"
    r: "Porque ese lead se queda en la plataforma y no visita tu web, así que la UTM nunca llega a GA4. Su origen tiene que entrar en el CRM por la integración o el export, con un campo de campaña que use el mismo valor que el utm_campaign."
---

Esta skill aplica la nomenclatura de campañas y la plantilla de UTMs que ya tienes a tus anuncios de LinkedIn Ads y Meta Ads, uno a uno, y te devuelve la URL final de cada enlace. Su trabajo está en lo que una convención general no resuelve: dónde vive la URL en cada formato de anuncio de las redes y cómo se etiqueta cuando no hay una sola, o cuando no hay ninguna.

Compensa cuando ya tienes la convención escrita pero cada vez que se lanza una campaña en redes alguien monta las URLs a mano, cuando trabajas con carruseles, anuncios con varios botones o formularios nativos, o cuando abres GA4 y parte del tráfico de tus anuncios aparece como referencia o como social orgánico.

## Para qué sirve

Una convención de nombres y UTM dice qué valores son los buenos. No dice qué hacer con un carrusel de cinco tarjetas que llevan a cinco páginas, con una publicación ya publicada que ahora se promociona o con un formulario nativo cuyo lead nunca pisa la web. Ahí es donde se cuela el desorden: una tarjeta sin parámetros, un botón con la UTM del anuncio anterior, leads de formulario sin campaña en el CRM.

Hecho a mano falla por tres sitios. Se etiqueta el anuncio pero no cada enlace que contiene. Se ponen parámetros en la URL y también en el campo de parámetros de la plataforma, y la URL final sale duplicada. Y se montan las URLs una a una, con interrogaciones repetidas o parámetros detrás de una almohadilla que GA4 no llega a leer.

Si todavía no tienes convención, empieza por la [nomenclatura de campañas y UTM](/skills/nomenclatura-campanas-ads), que define el patrón por nivel, el vocabulario y el renombrado de la cuenta. Esta skill va después y la da por buena.

## Cómo trabaja

Primero comprueba que tu convención cubre lo que paid social necesita: una fuente por red, un medio que GA4 clasifique como Paid Social, un código de audiencia y uno de anuncio. Si falta algo, propone lo mínimo y lo marca como provisional, sin rediseñar el resto.

Después encaja los niveles de cada red. LinkedIn tiene grupo de campañas, campaña y anuncio; Meta, campaña, conjunto y anuncio. La skill decide cuál hace de iniciativa, cuál de audiencia y cuál de anuncio, y qué parámetro alimenta cada uno.

El paso central es el inventario por formato: cuántos enlaces tiene cada anuncio, dónde se escriben y cómo se etiquetan. Luego decide qué parámetros van fijos y cuáles dinámicos, y te pide que copies la sintaxis de la documentación oficial en vez de escribirla de memoria.

Cierra con la hoja, una fila por enlace y no por anuncio, con la URL final generada por fórmula y validada contra tu lista de valores, y con las pruebas en tiempo real de GA4. Ese orden importa: si montas URLs antes de saber cuántos enlaces tiene cada formato, te dejas tarjetas y botones sin etiquetar.

## Un ejemplo

```text
Usa la skill de nomenclatura y UTMs de paid social.

Te paso nuestra convención de nombres y UTM, y la lista de
anuncios activos de LinkedIn Ads y Meta Ads con formato, gasto
y URLs de destino. También el export de GA4 de fuente, medio y
campaña de los últimos 90 días.

Vendemos software de gestión de flotas a empresas de logística.
En LinkedIn usamos carruseles y formularios nativos; en Meta,
anuncios de enlace único. LinkedIn lo lleva una agencia.
```

Devuelve los huecos que tiene tu convención para paid social, la correspondencia de niveles de cada red, el inventario de formatos con dónde va la URL y cómo se etiqueta, la decisión de parámetros fijos o dinámicos, la hoja con la URL final de cada enlace activo y la fórmula para los siguientes, qué campo del CRM recibe la campaña de los formularios nativos y las comprobaciones antes de lanzar.

## Cuándo no usarla

No sirve para crear la convención desde cero ni para renombrar las campañas de la cuenta: eso va antes y es otro trabajo.

No arregla un histórico sucio. Si GA4 ya está lleno de variantes mal escritas, la [limpieza de UTMs mal etiquetadas](/skills/limpieza-utms-sucias) se ocupa de lo pasado; esta skill, de lo que se lanza a partir de ahora.

No define qué conversiones medir ni con qué valor. Para eso está el [plan de medición de conversiones en paid social](/skills/medicion-conversiones-paid-social).

No mejora el rendimiento de los anuncios ni sustituye la prueba en tu cuenta: la sintaxis de los parámetros dinámicos, el comportamiento de cada formato y las reglas de canales de GA4 las tienes que comprobar tú en su documentación oficial antes de lanzar.
