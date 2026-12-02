---
title: "Prompt para anuncios RSA de Google Ads: una skill de titulares"
description: "Cómo escribir los titulares y descripciones de un anuncio RSA de Google Ads: una skill que reparte ángulos, cuenta caracteres y evita repeticiones."
nombre: "Variantes de títulos y descripciones RSA"
tema: google-ads
pubDate: 2026-12-02
necesita:
  - "Texto de la landing de destino, pegado o con la URL"
  - "Notas de propuesta de valor, diferenciadores y objeciones"
  - "Grupo de anuncios y las keywords que lo forman"
  - "Los límites de caracteres y de campos que muestra tu cuenta"
  - "Idioma, país y restricciones legales o de marca"
entrega: "El juego completo de titulares y descripciones, cada línea con su recuento de caracteres, el papel que cumple y de dónde sale lo que promete, más la prueba de combinaciones, el control de repeticiones y qué conviene fijar."
herramientas: ["Texto de landing", "Notas de propuesta de valor", "Google Ads"]
preguntas:
  - p: "¿Por qué no basta con pedirle 15 titulares a ChatGPT?"
    r: "Porque salen quince formas de decir lo mismo, con la palabra clave repetida en casi todas y promesas que la landing no sostiene. El trabajo no es generar líneas, es repartir ángulos distintos y comprobar que cualquier combinación de tres se lee bien."
  - p: "¿Hay que fijar titulares en una posición?"
    r: "Lo mínimo. Fijar reduce las combinaciones que el sistema puede probar, así que solo compensa cuando algo tiene que salir siempre: una obligación legal, la marca en una campaña de marca o un dato obligatorio. Si hay que fijar, mejor dos o tres variantes a la misma posición que una sola."
  - p: "¿Cómo sé los límites de caracteres que tengo que respetar?"
    r: "La skill te los pide a ti: los copias de la pantalla de creación del anuncio o de la ayuda oficial de Google Ads. No se dan por sabidos, y cada línea entregada lleva su recuento al lado para que puedas comprobarlo."
  - p: "¿Sirve si la landing está a medias o es genérica?"
    r: "Se nota enseguida, porque la mitad de los ángulos se quedan sin respaldo. La skill los recoge en un apartado aparte, el de lo que falta en la landing, en vez de prometerlos en el anuncio."
---

Esta skill convierte el texto de tu landing y tus notas de propuesta de valor en el juego completo de titulares y descripciones de un anuncio adaptable de búsqueda, con el recuento de caracteres de cada línea y el ángulo que cubre cada una. Es el prompt para anuncios RSA de Google Ads que no se limita a generar variantes: reparte los papeles antes de escribir, comprueba que ninguna combinación se repita o se contradiga y marca qué prometes sin tener con qué respaldarlo.

Compensa cuando hay que montar anuncios para varios grupos, cuando los que hay llevan meses sin tocarse o cuando el copy sale de la cabeza de quien lo escribe y no de la página a la que lleva el clic.

## Para qué sirve

Un anuncio adaptable no es un texto, es un juego de piezas que se van a combinar en órdenes que tú no controlas. Eso cambia el trabajo: cada línea tiene que funcionar sola, en cualquier posición, y al lado de cualquier otra.

A mano se falla por dos sitios. El primero es la repetición: salen diez titulares que dicen lo mismo con sinónimos, la palabra clave aparece en casi todos y el anuncio suena a eco cuando se combinan. El segundo es el despegue entre anuncio y landing: se promete una prueba gratis que luego no existe, o un precio desde X que la página no menciona. El clic se paga igual y el formulario se queda vacío.

Con un prompt suelto el resultado es peor todavía, porque llega rápido y parece correcto: quince líneas simétricas, todas dentro del límite, todas intercambiables y ninguna con un argumento propio. Y la coherencia entre keyword, anuncio y página de destino no es un detalle de estilo: es parte de [lo que determina el nivel de calidad de la cuenta](/blog/mejorar-nivel-calidad-google-ads).

## Cómo trabaja

El orden importa porque evita escribir dos veces.

Primero hace el inventario de lo que la landing permite prometer, con su fuente, y apunta aparte lo que la página no dice. Nada entra en un titular si no tiene respaldo ahí.

Después fija el tema del grupo mirando las keywords. Si en el mismo grupo conviven tres intenciones distintas, lo dice antes de escribir: ningún juego de titulares arregla un grupo mezclado.

Solo entonces reparte los roles, y cada titular nace con un trabajo asignado: tema, beneficio, diferenciador, prueba, objeción, público, llamada a la acción y marca. Escribir primero y clasificar después es lo que produce los juegos redundantes. Si un rol no tiene materia prima real, se entregan menos líneas en lugar de rellenar.

Al escribir cuenta los caracteres línea a línea contra los límites que tú le has dado, y luego hace la prueba que casi nadie hace: leer combinaciones de tres titulares del tirón para detectar repeticiones y contradicciones. Al final decide qué fijar, que es casi siempre nada, y deja un banquillo de variantes descartadas con su motivo para cuando toque sustituir las que rindan peor.

## Un ejemplo

```text
Usa la skill de variantes de títulos y descripciones RSA.

Pego el texto de la landing de destino y mis notas de
propuesta de valor. El grupo se llama "software mantenimiento
industrial" y lleva estas keywords: [lista]. Vendemos a
fábricas de más de 50 empleados en España. La conversión es
solicitar una demo. Límites que me muestra la cuenta:
[número de titulares y descripciones y caracteres de cada uno].
Legal no deja decir "el más rápido del mercado".
```

Lo que devuelve es la tabla de titulares con su recuento, su rol y de dónde sale lo que prometen, la tabla de descripciones, cinco combinaciones leídas con los pares que no deben convivir, el control de palabras repetidas, el banquillo de descartes y la lista de afirmaciones que mejorarían el anuncio pero que hoy la landing no sostiene.

## Cuándo no usarla

Si no tienes el texto de la landing, no la uses: sin él, todo lo que escribas es una promesa sin respaldo. Si al leer la página ves que el problema está ahí y no en el anuncio, antes conviene pasar [una auditoría de la landing B2B](/skills/auditoria-landing-b2b). Y si los anuncios flojos son el síntoma de una cuenta con grupos mezclados y campañas sin criterio, esto es solo una pieza dentro de [un orden más amplio para optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b): un buen titular no salva una oferta que no interesa.
