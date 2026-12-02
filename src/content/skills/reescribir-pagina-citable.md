---
title: "Skill para reescribir una página y que la IA la cite"
description: "Cómo escribir contenido para que lo cite la IA: una skill que reestructura el texto de una página en bloques citables listos para pegar en el CMS."
nombre: "Reescribir una página para ser citada"
tema: geo
pubDate: 2026-12-02
necesita:
  - "El texto completo de la página, con sus encabezados"
  - "La URL y la pregunta que debe responder"
  - "Qué vende la empresa y a quién"
  - "País e idioma del público"
  - "Export de Search Console de esa URL, si lo tienes"
entrega: "La página reescrita en markdown lista para pegar en el CMS, con la respuesta directa en el primer párrafo, definiciones autocontenidas, titulares en forma de pregunta y la tabla de qué ha cambiado en cada bloque y por qué."
herramientas: ["Texto de la página", "CMS", "Google Search Console"]
preguntas:
  - p: "¿Esto es lo mismo que optimizar para SEO?"
    r: "Se solapa, pero no es lo mismo. El SEO clásico pelea por la posición de la página entera; aquí se trabaja para que un fragmento suelto se entienda y se pueda copiar fuera de la página. La skill respeta lo que ya posiciona en vez de sustituirlo."
  - p: "¿Me garantiza que ChatGPT o Perplexity me citen?"
    r: "No, y la skill no lo promete. Lo que controlas es que tu texto responda una pregunta concreta, con el sujeto explícito y datos fechados. Qué fuente elige un modelo depende de muchas más cosas, y cambia."
  - p: "¿Hace falta reescribir la página entera?"
    r: "Casi nunca. La skill audita bloque a bloque y decide: si más de la mitad de los bloques empieza con preámbulo o con un pronombre huérfano, reescribe entero; si no, toca el primer párrafo, los titulares y los bloques marcados."
  - p: "¿Puedo perder tráfico al reescribir?"
    r: "Es el riesgo real, y por eso pide el export de Search Console. Las consultas por las que la página ya entra tienen que seguir en el texto, la URL no se toca y ninguna sección se borra sin mirar los datos antes."
---

Esta skill coge el texto de una página que ya tienes publicada y lo reestructura para que un asistente de IA pueda citarla sin leerla entera: la respuesta directa en el primer párrafo, las definiciones en frases que se entienden solas, cada dato con su cifra y su fecha, y los titulares escritos como la pregunta que haría una persona. Devuelve el markdown listo para pegar en el CMS y la tabla de qué ha cambiado en cada bloque.

Compensa cuando tienes contenido que posiciona razonablemente bien, aparece en los resultados de búsqueda y sin embargo no sale nunca en las respuestas generadas por IA.

## Para qué sirve

Un modelo que responde a una pregunta no cita una página: cita un trozo. Si ese trozo empieza por "esto es especialmente importante hoy en día" o por "como hemos visto antes", fuera de su contexto no significa nada y no sirve como respuesta. La mayoría del contenido B2B está escrito para leerse en orden, de arriba abajo, con el argumento repartido en cinco párrafos. Eso lo hace muy difícil de extraer.

Hecho a mano, la reescritura falla por dos sitios. El primero es quedarse en lo cosmético: partir párrafos, meter viñetas y dejar el mismo preámbulo de tres frases antes de cada respuesta. El segundo es pasarse de frenada y reescribir entera una página que ya traía tráfico, perdiendo por el camino las expresiones por las que entraba.

Con un prompt suelto aparece un tercer problema, peor. El asistente rellena los huecos: le falta una cifra para que el párrafo quede redondo y se inventa un porcentaje, un estudio o una fecha. El texto queda mejor escrito y menos fiable que antes.

## Cómo trabaja

El orden está pensado para no romper lo que funciona.

Primero fija una sola pregunta para la página y comprueba que la respuesta cabe en 50 palabras. Si no cabe, la pregunta es demasiado amplia o la página debería ser dos.

Después audita bloque a bloque y marca señales concretas: preámbulos, pronombres sin antecedente, afirmaciones sin cifra, titulares opacos, bloques que solo se entienden después del anterior. Ese recuento decide si la reescritura es completa o quirúrgica, en vez de decidirlo por intuición.

Solo entonces reescribe: primer párrafo como respuesta, definiciones autocontenidas con el término repetido en lugar de pronombres, datos con cifra, unidad, fecha y fuente, y los H2 formulados como preguntas que no se solapan entre sí. Lo que no tiene dato se marca como hueco, no se rellena.

Al final pasa el control de daños: URL intacta, consultas que ya traían clics presentes en el texto nuevo, enlaces internos revisados, y la lista de dos o tres aportaciones que solo puede poner alguien de la empresa. Si quieres el marco completo de qué cambia y qué no con la IA en medio, está en [GEO y SEO: qué cambia de verdad](/blog/geo-y-seo-que-cambia).

## Un ejemplo

```text
Usa la skill de reescribir una página para ser citada.

Te pego el texto completo de ejemplo.com/blog/lead-scoring con sus
encabezados. La pregunta que quiero que responda es "cómo se monta
un lead scoring". Vendemos un CRM para equipos comerciales B2B de
entre 10 y 50 personas, España y español.

Adjunto el export de Search Console de esa URL de los últimos 6
meses y las tres preguntas que más nos repiten en las demos.
```

Lo que devuelve es el veredicto en cuatro líneas, la página reescrita completa en markdown, la tabla con el problema detectado en cada bloque y qué se hizo, los fragmentos que ya se podrían copiar tal cual como respuesta con la pregunta que contesta cada uno, los huecos marcados como falta de dato, los sitios donde hace falta la opinión o el caso propio, y las notas de publicación.

## Cuándo no usarla

Si la página no responde ninguna pregunta clara, no hay nada que reestructurar: el trabajo es anterior y empieza por el brief. Si quieres saber antes si merece la pena reescribir esta página o aquella, mide primero dónde apareces y dónde no con la [auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca). Y si lo que tienes delante es una página en blanco, esta skill no es la tuya: sirve para arreglar lo publicado, y para lo otro conviene empezar por [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite).
