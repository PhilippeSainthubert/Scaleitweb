---
title: "Usar la voz del cliente para escribir copy: skill de IA"
description: "Cómo usar la voz del cliente para escribir copy: una skill que convierte llamadas, encuestas y tickets en titulares, bullets y objeciones con su cita."
nombre: "Copy a partir de la voz del cliente"
tema: contenido
pubDate: 2026-12-08
necesita:
  - "Transcripciones de llamadas, respuestas de encuesta, tickets o reseñas"
  - "De quién es cada bloque y en qué momento estaba esa persona"
  - "Qué vendéis y a quién, en dos o tres frases"
  - "Para qué pieza es el copy: home, anuncio, email"
  - "Qué podéis demostrar: datos, funcionalidades, garantías"
entrega: "Un banco de copy trazable: las frases literales agrupadas por tema, el diccionario de su vocabulario frente al vuestro, de 8 a 12 titulares con su nivel de edición, bullets con prueba y las objeciones que la gente dijo de verdad, con el id de la frase de la que sale cada pieza."
herramientas: ["Transcripciones de llamadas", "Respuestas abiertas de encuesta", "Tickets de soporte", "Reseñas y motivos de baja"]
preguntas:
  - p: "¿Cuánto material hace falta?"
    r: "Con diez personas distintas ya se puede montar un banco decente, y mejor si vienen de dos fuentes diferentes. Por debajo de eso la skill lo dice y entrega frases candidatas para probar, no mensaje principal."
  - p: "¿Puedo usar las citas textuales en la web?"
    r: "Las que sean literales y atribuidas necesitan permiso de quien las dijo. La skill las marca una a una y entrega también la versión recortada y la reescrita, que no van entrecomilladas."
  - p: "¿Sirven los tickets de soporte para escribir la home?"
    r: "Para objeciones y fricción sí, para el titular casi nunca. Un ticket lo escribe alguien que ya compró y está usando el producto, no quien todavía no sabe que tiene el problema. La skill separa los dos momentos."
  - p: "¿En qué se diferencia de pedirle titulares a ChatGPT?"
    r: "En que cada titular sale de una frase concreta con su identificador y su fuente, y se descarta el que use una palabra que no dijo nadie. Sin esa trazabilidad lo que vuelve es copy genérico con aire de cliente."
---

Esta skill coge el material en bruto que ya tienes dicho por tus clientes (llamadas grabadas, respuestas abiertas de una encuesta, tickets, reseñas) y devuelve un banco de copy listo para montar: titulares, bullets y respuestas a objeciones, cada pieza con la frase literal de la que sale. Usar la voz del cliente para escribir copy no consiste en pedirle titulares a un modelo después de pegarle unas transcripciones, sino en extraer frases con un filtro, agrupar por lo que dicen, contar personas y solo entonces escribir.

Compensa cuando tienes material acumulado y nadie lo ha tocado: veinte llamadas en la carpeta de grabaciones, un campo abierto de la encuesta anual y la bandeja de soporte.

## Para qué sirve

El copy B2B se escribe casi siempre desde dentro. Alguien de marketing redacta la home mirando la web de los competidores, el equipo de producto corrige los términos para que sean "los correctos" y al final la página describe la categoría con un vocabulario que el comprador no usa en ninguna conversación.

Hecho a mano pasan tres cosas. La primera, que se confunde lo que dijo una persona memorable con lo que dice la gente: una llamada intensa se convierte en titular. La segunda, que se usan frases del momento equivocado, porque la cita más bonita suele venir de un cliente encantado que ya lleva un año usando el producto y que, por definición, ya no habla como alguien que todavía no te conoce. Y la tercera, que se cuela la jerga propia disfrazada: el comercial la nombra en el minuto cuatro, el cliente la repite en el minuto veinte y esa frase acaba en la web como prueba de que "ellos lo llaman así".

Con un prompt suelto el resultado es peor, porque suena bien. Salen diez titulares verosímiles, con comillas que nadie puede rastrear, mezclando frases de soporte con frases de venta y prometiendo resultados que no se pueden demostrar.

## Cómo trabaja

Primero ordena el material por fuente y por momento, con un identificador por persona, y marca en qué punto de la llamada el comercial empieza a contaminar el vocabulario. Después extrae frase a frase, con un filtro de seis categorías (problema, consecuencia, apaño actual, disparador, criterio y freno) y descartando adjetivos vacíos, respuestas inducidas y peticiones de funcionalidad.

Luego agrupa y cuenta personas, no menciones: tres personas distintas para llamarlo patrón, y lo demás a un banco de señales débiles que no se borra. Con eso monta el diccionario de vuestro vocabulario frente al suyo, separando el caso peligroso: las palabras que usáis los dos con significados distintos.

Solo al final escribe. Cada titular nace de una frase concreta, lleva su identificador y se marca como literal, recortada o reescrita, y pasa cuatro preguntas antes de entrar: si la palabra que lo carga no la dijo nadie, si lo podría firmar un competidor, si se entiende solo y si promete algo que no hay forma de demostrar. Ese orden importa: generar titulares antes de agrupar es la manera más rápida de escribir con comillas lo que ya pensabas.

## Un ejemplo

```text
Usa la skill de copy a partir de la voz del cliente.

Te paso tres bloques separados por ---: 12 transcripciones
de llamadas de descubrimiento de este trimestre, 40
respuestas al campo abierto de la encuesta ("¿qué te
hizo buscar una solución?") y 25 tickets de soporte del
último mes. Arriba de cada bloque va el cargo, el sector
y la fecha.

Vendemos un software de control de obra para constructoras
de 20 a 200 empleados. Compiten con nosotros dos ERP
sectoriales y el "ya lo llevamos con WhatsApp y Excel".

El copy es para reescribir la home y la página de solución
para jefes de obra.

Podemos demostrar: sincroniza con tres ERP concretos, parte
diario desde el móvil sin cobertura y migración de datos
incluida.
```

Lo que devuelve es la tabla del corpus, el banco de frases con su categoría y cuántas personas dicen algo parecido, el diccionario de vocabulario, entre 8 y 12 titulares con su nivel de edición y su frase origen, los bullets con su prueba, las objeciones literales con respuesta, las señales débiles y la lista de lo que falta: pruebas que no tenéis y permisos que hay que pedir.

## Cuándo no usarla

No es un análisis de investigación. Si lo que necesitas es entender el recorrido de compra, priorizar dolores y decidir el posicionamiento, el sitio es el [análisis de entrevistas de clientes](/skills/analisis-entrevistas-clientes); esta skill empieza donde aquella termina y va directa al material escribible.

No arregla la falta de material. Si solo tienes resúmenes de llamadas sin frases textuales, no hay voz de cliente que extraer, y la skill lo dice en vez de rellenar el hueco con comillas inventadas.

No monta la página. Entrega titulares sueltos, bullets y bloques de objeción; decidir el above the fold es otro trabajo, con la [propuesta de valor del above the fold](/skills/propuesta-valor-above-the-fold), y ordenar las objeciones dentro de la página también, con la skill de [objeciones y respuestas en la landing](/skills/mensajes-objeciones-landing).

Y no valida nada. Que una frase la repitan siete personas significa que es su lenguaje, no que ese titular vaya a convertir mejor. Eso se comprueba publicando y midiendo.
