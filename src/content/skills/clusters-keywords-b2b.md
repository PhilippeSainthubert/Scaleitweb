---
title: "Skill para agrupar keywords por intención de búsqueda con IA"
description: "Cómo agrupar keywords por intención de búsqueda con IA: una skill que convierte tu export en clusters con etapa de embudo y una página destino por cluster."
nombre: "Clusters de keywords e intención B2B"
tema: seo
pubDate: 2026-12-01
necesita:
  - "La lista o el export de keywords, pegado o en CSV"
  - "Qué vende la empresa y a quién, en una frase"
  - "Dominio, país e idioma del público"
  - "Las páginas comerciales que existen y, si la hay, la lista de URLs del blog"
  - "Un export de Search Console con consulta y página, si lo tienes"
entrega: "El mapa de clusters con su intención, etapa de embudo y relación con la venta, la asignación de cada keyword a su cluster y una página destino por cluster, con la decisión de crearla o ampliar una existente y el orden de ataque en tres olas."
herramientas: ["Export de keywords", "Google Search Console", "Hoja de cálculo"]
preguntas:
  - p: "¿En qué se diferencia agrupar por intención de agrupar por palabras parecidas?"
    r: "En la prueba que se usa. Agrupar por palabras junta todo lo que comparte un término; agrupar por intención junta solo lo que una misma página puede responder bien. Por eso \"qué es X\" y \"X vs Y\" acaban en clusters distintos aunque compartan la palabra principal."
  - p: "¿Hace falta que la lista traiga volúmenes de búsqueda?"
    r: "No para agrupar. El volumen sirve para priorizar al final y para desempatar dentro de cada ola. Si la lista no lo trae, la skill deja esa columna vacía en vez de inventarla, y prioriza por relación con la venta y por lo que ya está posicionando."
  - p: "¿Cuántas keywords debería tener un cluster?"
    r: "Entre 4 y 30 funciona bien. Por debajo suele ser un trozo de otro cluster, y por encima de treinta normalmente hay un modificador que lo parte en dos o tres: sector, tamaño de empresa, caso de uso o formato."
  - p: "¿Crea una página nueva para cada cluster?"
    r: "Solo cuando no hay nada que ampliar. Si cruza la lista con tus URLs o con Search Console y ve que ya hay una página recibiendo impresiones por ese cluster, la decisión por defecto es ampliarla. Publicar encima de lo que ya posiciona es fabricarse una canibalización."
---

Esta skill coge una lista de keywords, la agrupa en clusters por intención de búsqueda y devuelve una página destino por cluster. A cada grupo le asigna intención, etapa del embudo y una nota de relación con la venta de 1 a 3, y decide si hay que crear una página nueva o ampliar una que ya existe.

Compensa cuando tienes un export de cientos o miles de keywords y lo que falta no es investigación, es orden: saber cuántas páginas hacen falta de verdad, cuál ataca qué y por dónde empezar.

## Para qué sirve

El keyword research suele morir en el paso siguiente. Tienes la lista, está bien sacada, y nadie sabe traducirla a un calendario de contenidos. Así que alguien abre la hoja, coge las cincuenta keywords de más volumen y pide cincuenta artículos. El resultado conocido: páginas que se solapan entre sí, consultas comerciales mandadas al blog y temas enteros sin cubrir.

Hecho a mano se cae por dos sitios. El primero es agrupar por palabra en vez de por respuesta: todo lo que contiene "CRM" acaba en el mismo montón, y ahí dentro conviven alguien que quiere saber qué es un CRM y alguien que está comparando precios. El segundo es ignorar lo que ya tienes publicado, que es la vía rápida a la [canibalización](/blog/canibalizacion-de-keywords).

Con un prompt suelto pasa algo distinto pero igual de inútil: el asistente devuelve clusters bonitos y simétricos, con volúmenes inventados y una etapa de embudo puesta a ojo. Bonito de leer, imposible de ejecutar.

## Cómo trabaja

El orden importa porque cada paso depende del anterior.

Primero limpia: duplicados, idiomas, marca y ruido B2B (empleo, formación, "gratis", consultas de consumidor final). Lo descartado queda listado con su motivo, no borrado.

Después agrupa con una sola pregunta: ¿podría una misma página dejar satisfecho a quien busca A y a quien busca B? Si hay que cambiar el enfoque de la página para contestar a los dos, son clusters distintos aunque compartan palabras.

Solo entonces asigna intención, y al cluster entero. Si dentro de un grupo conviven intenciones distintas, el grupo está mal hecho y vuelve atrás a partirlo. De la intención salen la etapa de embudo y el tipo de página, que es justo lo que no se puede decidir antes.

Al final decide el destino de cada cluster, comprueba si ya existe una URL posicionando por esas consultas, dibuja el enlazado entre clusters y ordena el trabajo en tres olas, empezando por lo que está más cerca del ingreso. El método de fondo es el de [los clusters de contenido](/blog/clusters-de-contenido-b2b), aplicado a una lista concreta.

## Un ejemplo

```text
Usa la skill de clusters de keywords e intención B2B.

Pego abajo 620 keywords exportadas, con volumen y dificultad.
Somos una empresa de software de gestión de almacén para
industria y distribución, en España. Vendemos implantación y
licencia anual. Páginas comerciales: /software-almacen,
/precios y /demo. El blog está en /blog y te paso la lista
de URLs. Adjunto también el export de Search Console de los
últimos 6 meses con consulta y página.
```

Lo que devuelve es la tabla de clusters con su keyword principal, intención, etapa, relación con la venta y página destino; la asignación de cada keyword a su cluster; las fichas de las páginas de la primera ola con title, slug y H2 candidatos; el mapa de enlazado hacia la página comercial; y las listas de descartadas y sin agrupar con el motivo de cada una. A partir de ahí, cada ficha se convierte en un [brief listo para redactar](/blog/skill-seo-para-ia).

## Cuándo no usarla

Si no tienes lista de keywords, esta skill no la saca: ordena lo que le das, no investiga. Si la lista son veinte keywords, no hace falta clusterizar nada, hace falta decidir dos o tres páginas y escribirlas. Y si lo que te preocupa es que las páginas que ya tienes publicadas se pisan entre ellas, eso se diagnostica con datos de rendimiento, no con una lista de keywords.
