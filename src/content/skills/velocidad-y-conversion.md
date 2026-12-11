---
title: "Cómo afecta la velocidad de carga a la conversión: skill"
description: "Skill que convierte tu informe de PageSpeed y tus datos de GA4 en arreglos ordenados por efecto en la conversión, separados para diseño y desarrollo."
nombre: "Impacto de la velocidad en la conversión"
tema: cro
pubDate: 2026-12-11
necesita:
  - "Informe de PageSpeed Insights de las páginas clave"
  - "Sesiones y conversiones por página en GA4"
  - "Qué cuenta como conversión y dónde ocurre"
  - "Plantilla de cada página y plataforma de la web"
  - "Opcional: informe de Core Web Vitals y lista de scripts de terceros"
entrega: "Una lista de arreglos de rendimiento ordenada por lo que pueden mover en la conversión, repartida entre diseño y desarrollo, con lo que se deja fuera y cómo medir si cada cambio ha servido."
herramientas: ["PageSpeed Insights", "Core Web Vitals", "GA4", "Search Console"]
preguntas:
  - p: "¿Cómo afecta la velocidad de carga a la conversión?"
    r: "Depende del momento del recorrido que estropea. Una carga lenta del contenido principal hace que se vayan antes de leer, una respuesta lenta al clic rompe el formulario y los saltos de maquetación provocan clics equivocados cerca del botón. Cuánto pesa en tu web solo se sabe cruzando el informe con tus conversiones por página."
  - p: "¿Tengo que conseguir un 100 en PageSpeed para convertir más?"
    r: "No. La puntuación sale de una prueba de laboratorio y no describe lo que viven tus visitas reales. La skill prioriza por los datos de usuarios reales y por el peso de cada página en la conversión, no por la nota."
  - p: "¿La skill dice cuánto subirá la conversión si arreglo la velocidad?"
    r: "No. Las cifras genéricas de mejora por segundo no valen para una web concreta. Lo que deja es un plan para medir el antes y el después de cada arreglo en GA4."
  - p: "¿Necesito saber programar para usarla?"
    r: "No. La skill traduce cada recomendación técnica a una acción en lenguaje llano y dice si la ejecuta diseño o desarrollo. El código lo escribe después quien mantenga la web."
---

La velocidad de carga afecta a la conversión cuando frena un momento concreto del recorrido: la primera impresión en una landing de pago, el clic en el botón o el relleno del formulario. Esta skill lee tu informe de PageSpeed Insights junto a tus datos de GA4 y te devuelve qué arreglar primero, ordenado por lo que puede mover en tus leads y no por la nota del informe, con una lista para diseño y otra para desarrollo.

Compensa cuando tienes un informe lleno de avisos en rojo y no sabes por dónde empezar, cuando una landing de campaña convierte peor de lo esperado y alguien apunta a la velocidad, o cuando tienes que pasar el trabajo a un diseñador y a un desarrollador sin que cada uno tenga que descifrar el informe.

## Para qué sirve

Un informe de rendimiento te dice qué está lento, no qué te cuesta dinero. Lista recomendaciones técnicas en un orden que no tiene nada que ver con dónde convierte tu web, y mezcla cosas que tocan a la maqueta con cosas que tocan al servidor.

Hecho a mano, se suele fallar de tres maneras. Se persigue la puntuación global, que sale de una carga simulada, y se ignoran los datos de usuarios reales, que son los que importan. Se arregla primero la página con peor nota aunque casi nadie la visite, mientras la landing donde va todo el presupuesto de anuncios sigue igual. Y se da por hecho que una página lenta convierte poco por ser lenta, cuando muchas veces el problema es la oferta o el público.

Con un prompt suelto sale una explicación correcta de cada métrica y una lista de buenas prácticas, pero sin cruzarla con tus conversiones ni repartirla entre equipos. Acaba en un documento que nadie ejecuta.

## Cómo trabaja

Primero separa los datos de usuarios reales de la prueba de laboratorio, porque cambian la conclusión: un problema que solo aparece en laboratorio puede no afectar a nadie. Después cruza cada página con GA4 y la clasifica según su papel: página donde se convierte, landing de pago, página de paso o contenido. Si el fallo está en una plantilla, lo cuenta una vez para todas las páginas que la usan.

Luego conecta cada métrica con el momento que estropea. La carga del contenido principal pesa en la primera impresión, la respuesta a la interacción pesa en el formulario y los saltos de maquetación pesan cuando ocurren cerca del botón. Con eso traduce cada recomendación a un arreglo con dueño: diseño, desarrollo o ambos, con las etiquetas de terceros como caso aparte porque las ejecuta desarrollo pero decide marketing.

Al final ordena por peso en la conversión y gravedad, desempata por esfuerzo y deja escrito cómo medir los cinco primeros arreglos. El orden importa: sin saber dónde se convierte, cualquier prioridad es la del informe.

Si lo que falla es la experiencia en el teléfono más allá de la carga, la [revisión de conversión en móvil](/skills/conversion-movil-b2b) mira tamaños, formularios y elementos fijos. Si no sabes todavía en qué paso del embudo se pierde la gente, empieza por el [mapa de fugas del embudo web](/skills/embudo-conversion-fugas).

## Un ejemplo

```text
Usa la skill de impacto de la velocidad en la conversión.

Te pego el informe de PageSpeed en móvil y escritorio de
la home, la landing de la campaña de Google Ads y la página
de solicitar demo. También el export de GA4 de los últimos
90 días por página de destino y dispositivo, con sesiones
y el evento de envío del formulario.

La conversión es la solicitud de demo. La web está en
WordPress con un constructor visual. Cargamos chat, el
píxel de LinkedIn, un mapa de calor y el banner de cookies.
```

Lo que devuelve es un veredicto corto sobre si la velocidad es un problema real para la conversión y dónde, un mapa de páginas con su papel y el estado de cada métrica, y una tabla de arreglos ordenada con la métrica que mueve, el momento que estropea, el responsable, la gravedad, el esfuerzo y la confianza. Después, la misma lista partida en una parte para diseño y otra para desarrollo, lo que se deja fuera a propósito, el plan para medir los primeros cambios y lo pendiente de comprobar, como qué scripts se pueden retrasar en esa plataforma.

## Cuándo no usarla

Si la página tiene buenos datos de usuarios reales y aun así no convierte, el problema no es la velocidad. La skill lo dirá, pero lo que necesitas es revisar el mensaje, la oferta o el formulario.

Tampoco sirve como auditoría técnica completa del sitio: no mira indexación, enlaces rotos ni rastreo. Para eso está la guía de [auditoría SEO técnica](/blog/auditoria-seo-tecnica).

Y no sustituye a un desarrollador. Dice qué arreglar y en qué orden, pero cómo se implementa cada cambio depende de tu plataforma y hay que comprobarlo ahí. Con muy poco tráfico, ni los datos reales ni la comparación de conversiones antes y después serán fiables: ordena por criterio y asúmelo.
