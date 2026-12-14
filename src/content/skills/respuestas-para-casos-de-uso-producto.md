---
title: "Páginas de casos de uso para SEO y ChatGPT: skill de respuestas"
description: "Skill que reescribe la respuesta directa, los criterios de encaje y los límites de tus páginas de casos de uso B2B para que buscadores e IA las usen."
nombre: "Respuesta directa y límites de páginas de caso de uso"
tema: geo
pubDate: 2026-12-14
necesita:
  - "Texto y URL de tus páginas de caso de uso"
  - "Qué hace el producto y qué no"
  - "Perfiles de cliente"
  - "Notas de ventas y motivos de pérdida"
  - "Consultas de Search Console de cada URL (opcional)"
entrega: "Una ficha por página con la respuesta directa nueva frente a la actual, los criterios de encaje, los límites con su alternativa y las frases de la página que hay que corregir."
herramientas: ["web de producto", "entrevistas de ventas", "Search Console"]
preguntas:
  - p: "¿Qué diferencia hay entre una página de caso de uso y una de funcionalidad?"
    r: "La de funcionalidad explica qué hace una parte del producto. La de caso de uso parte de una situación del comprador, quién es y qué necesita resolver, y explica cómo encaja el producto ahí y cuándo no. Esta skill trabaja la segunda."
  - p: "¿Por qué incluir cuándo no encaja el producto?"
    r: "Porque es lo que permite al lector decidir y lo que hace creíble el resto de la página. Además le da a un buscador o a un asistente un criterio concreto que puede repetir, en vez de una promesa genérica."
  - p: "¿Puedo usarla sin datos de Search Console?"
    r: "Sí. Las consultas de cada página se redactan con las palabras de las llamadas de ventas y quedan marcadas como derivadas de ventas, no como búsquedas reales."
---

Para que tus páginas de casos de uso sirvan en SEO y en ChatGPT, cada una tiene que abrir con una respuesta corta que se entiende sola, decir para quién encaja con criterios comprobables y reconocer cuándo no encaja. Esta skill toma las páginas de caso de uso que ya tienes, la descripción del producto, tus perfiles de cliente y lo que se oye en ventas, y te devuelve esos tres bloques reescritos para cada página, listos para pegar.

Compensa cuando ya tienes páginas por caso de uso publicadas o escritas, pero abren con un eslogan, prometen que sirven para todo y los prospectos siguen llegando con la duda de "¿esto sirve para lo mío?".

## Para qué sirve

Cuando alguien le pregunta a un asistente de IA qué herramienta le sirve, rara vez escribe el nombre de una categoría. Cuenta su situación: el tamaño del equipo, lo que hace hoy a mano, la herramienta que ya usa. Una página de caso de uso solo es útil para esa pregunta si en las primeras líneas dice qué hace el producto en esa situación y para quién, sin depender del resto de la página.

Hecho a mano, lo habitual es que el primer párrafo hable de la marca, use "nuestra solución" sin decir cuál y valga igual para cualquier otro caso de uso cambiando una palabra. Casi ninguna página dice para quién no es el producto, así que todas suenan a anuncio.

Con un prompt suelto pasa algo peor: el modelo pule el texto, añade una cifra de mejora sin fuente y escribe límites de compromiso como "puede no encajar en todos los casos", que no ayudan a decidir a nadie.

## Cómo trabaja

Primero fija el escenario que ya promete cada página, quién, en qué momento y qué trabajo necesita resolver, sin cambiarlo. Después escribe las dos consultas que la página tiene que contestar: la conversacional, como se la contaría alguien a un asistente, y la corta del buscador, sacada de Search Console cuando existe o marcada como derivada de ventas cuando no.

Con esas consultas como prueba, diagnostica el primer párrafo actual y redacta la respuesta directa de 40 a 80 palabras, con el sujeto explícito y una condición de encaje, siguiendo la lógica de [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite). Luego fija de tres a cinco criterios de encaje comprobables y de dos a cuatro límites con su alternativa, sacados de los motivos de pérdida. Al final relee la página y señala las frases que ahora contradicen lo nuevo.

El orden importa: sin las consultas no hay forma de saber si la respuesta contesta algo, y sin los límites los criterios se quedan en promesas que nadie puede usar para decidir.

## Un ejemplo

```text
Usa la skill de respuesta directa y límites de páginas de caso de uso.

Vendemos un software de gestión documental para asesorías y
despachos en España. Te paso:
- El texto de nuestras cuatro páginas de caso de uso, con su URL.
- Qué hace y qué no hace el producto.
- Perfiles: asesorías de 5 a 50 personas, despachos de abogados
  y departamentos financieros de pymes.
- Notas de 15 llamadas de ventas y los motivos de pérdida del
  último semestre.
- Las consultas de Search Console de esas cuatro URLs.
```

Devuelve un resumen con el fallo más repetido, una tabla con el escenario y las consultas de cada página, y una ficha por página con la respuesta actual frente a la nueva, los criterios de encaje, los límites con su fuente y las frases que hay que cambiar. Es un ejemplo ilustrativo: lo que salga depende de tus páginas y de tus llamadas.

## Cuándo no usarla

Si todavía tienes que decidir qué páginas por sector o caso de uso crear, empieza por el [plan de páginas por sector y caso de uso](/skills/plan-paginas-sectoriales). Esta skill da por buenas las páginas que ya existen y no propone crear, fusionar ni borrar ninguna.

Si lo que necesitas es reestructurar una página entera en bloques citables, sección por sección, usa la skill para [reescribir una página para ser citada](/skills/reescribir-pagina-citable). Esta solo toca la respuesta de arriba, los criterios de encaje y los límites.

Tampoco sirve si aún no hay clientes ni llamadas de ventas: los criterios y los límites quedarán como hipótesis y conviene validarlos con las primeras conversaciones antes de publicarlos.
