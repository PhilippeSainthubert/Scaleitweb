---
title: "Skill de schema markup JSON-LD por tipo de página B2B"
description: "Cómo generar schema markup JSON-LD para tu web: una skill que marca una página B2B y deja la plantilla con la que el CMS genera las demás del mismo tipo."
nombre: "Schema markup para páginas B2B"
tema: seo
pubDate: 2026-12-09
necesita:
  - "La URL exacta de la página de muestra"
  - "El contenido visible, pegado y con sus encabezados"
  - "Cuántas páginas más hay de ese mismo tipo"
  - "Nombre legal, dirección, contacto y perfiles de la empresa"
  - "El JSON-LD que ya sirve la página, si lo hay"
entrega: "El bloque JSON-LD de la página listo para pegar y la plantilla para las demás del mismo tipo, con la tabla de qué campo sale de dónde en el CMS, qué hace cada uno si viene vacío y qué desactivar en el plugin."
herramientas: ["Contenido de la página", "JSON-LD", "schema.org", "Validador de resultados enriquecidos", "CMS"]
preguntas:
  - p: "¿En qué se diferencia de la skill de schema para respuestas IA?"
    r: "Las dos generan el JSON-LD de una página y el terreno se solapa bastante. Aquella trabaja una página a fondo, trazando cada valor a la frase de la que sale. Esta decide el marcado del tipo de página y lo deja como plantilla del CMS, con el origen de cada campo y la regla de qué hacer cuando viene vacío."
  - p: "¿Qué schema pongo en una página de servicio?"
    r: "Normalmente Service, con provider, serviceType y areaServed, apuntando por identificador a la Organization que se define una sola vez en la plantilla global. Product encaja mal cuando no hay un precio unitario que marcar."
  - p: "Mi plugin de SEO ya mete schema, ¿esto lo sustituye?"
    r: "Es el caso más habitual. La skill compara lo que hay con el contenido real y decide por tipo de página si sustituir, conservar o convivir, diciendo qué desactivar. Si el plugin no se puede desactivar, lo dice: añadir un bloque encima duplica la entidad."
  - p: "¿Me va a dar resultados enriquecidos en Google?"
    r: "La skill no lo promete. Qué tipos generan resultados enriquecidos y con qué requisitos cambia con el tiempo y por país, así que te dice qué comprobar en la documentación oficial en lugar de afirmarlo."
---

Esta skill escribe el schema markup en JSON-LD de una página B2B a partir de su URL y del contenido que le pegas, y cuando hay más páginas de ese mismo tipo deja además la plantilla con la que el CMS las genera solas. Elige la entidad que corresponde al tipo, mapea cada campo a su origen en el gestor de contenidos y define qué hace el marcado cuando un campo viene vacío.

Compensa cuando no tienes una página que marcar, sino treinta: servicios, casos, webinars, ofertas de empleo. Ahí el trabajo no es escribir un bloque bonito, es decidir uno que siga siendo cierto en la página número doce.

## Para qué sirve

El schema es la versión en texto plano de los hechos de una página: qué es, quién la firma, cuánto cuesta, cuándo ocurre. Si no está, el buscador tiene que deducirlo del diseño. Si está mal, le estás dando datos equivocados con una confianza que no se merecen.

Hecho a mano, lo que falla no suele ser el primer bloque, es el despliegue. Alguien pega un JSON-LD impecable en diez páginas y a los seis meses tres tienen el precio viejo, dos apuntan a una URL que ya no existe y una emite un marcador sin sustituir porque nadie rellenó el campo. A eso se suma el marcado que ya emiten el tema y el plugin de SEO, cada uno con su versión del nombre de la empresa, y el tipo mal elegido: páginas de servicio marcadas como Product, casos de éxito marcados como reseña de uno mismo, preguntas frecuentes que no aparecen en la página.

Con un prompt suelto pasa algo peor. El asistente devuelve un bloque válido y rellena lo que no sabe: una fecha de fundación, un rango de precios, una valoración media. Queda en verde en el validador y falso para cualquiera que lo lea.

## Cómo trabaja

El orden va del tipo de página al código, y del código a la plantilla.

Primero cuenta cuántas URLs hay del mismo tipo, porque eso decide el entregable: con una o dos, un bloque a mano; a partir de tres, una plantilla. Después separa las dos capas del grafo: la organización y el sitio se definen una sola vez con un identificador estable, y cada página apunta a ellos en lugar de repetirlos con datos distintos. Es lo que evita el duplicado clásico de plantilla contra plugin.

Luego elige la entidad principal mirando todas las páginas del tipo, no solo la que te han pegado: Service en una página de solución, Product cuando hay plan contratable, Article en casos y guías, Event en un webinar, Course en una formación, Person en una ficha de equipo, JobPosting en una oferta. Si la mitad de las páginas no tienen precio, el bloque de oferta no va fijo, va condicionado.

Después viene la parte que no suele hacerse: mapear cada campo a su origen, distinguiendo lo que sale de un campo del CMS, lo que es fijo de la plantilla y lo que alguien tiene que escribir a mano, y escribir la regla de campo vacío, que es omitir la propiedad entera y no emitir la entidad si falta un obligatorio. Al final, qué hacer con el marcado que ya hay y una prueba sobre tres URLs reales: una completa, una con huecos y una antigua.

Si lo que necesitas es el marcado de una sola página exprimiendo el texto visible frase a frase, ese ángulo está en la skill de [schema markup orientado a respuestas IA](/skills/schema-para-respuestas-ia), que cubre el mismo terreno desde la página concreta en lugar de desde el tipo.

## Un ejemplo

```text
Usa la skill de schema para páginas B2B.

Página de muestra: ejemplo.com/servicios/auditoria-de-datos
Te pego el contenido completo con los encabezados, incluido el
acordeón de preguntas del final.

Es una página de servicio y tenemos catorce más iguales, te paso
dos URLs. Sin precio público. Somos Ejemplo Consultoría SL,
oficina en Valencia, trabajamos en España y Portugal.

El plugin de SEO ya mete algo de schema, aquí va lo que aparece
en el HTML. Podemos tocar la plantilla del CMS.
```

Lo que devuelve es el resumen de entidades elegidas y descartadas, el bloque JSON-LD de esa página, la plantilla con marcadores y condiciones, la tabla de origen de cada campo con su regla de campo vacío, los datos que faltan, qué desactivar en el plugin y las tres URLs con las que probarlo antes de publicar.

## Cuándo no usarla

No sirve para auditar un sitio entero: trabaja tipo a tipo. Si lo que necesitas es el inventario de problemas técnicos de todas las URLs, eso es una [auditoría técnica desde el export del crawler](/skills/auditoria-tecnica-crawl).

Tampoco arregla una página floja. Si hay un titular, tres beneficios y un formulario, no hay hechos que marcar: lo que falta es contenido.

Y no es una palanca de posiciones. El marcado describe lo que ya dice la página, no lo mejora. Si esperabas subir en el ranking solo por pegar un bloque, esta skill te va a decepcionar.
