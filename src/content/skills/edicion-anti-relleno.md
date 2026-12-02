---
title: "Skill para quitar el relleno a un texto con IA"
description: "Cómo quitar el relleno a un texto con IA: una skill que etiqueta frase por frase el relleno, las obviedades y lo que no tiene prueba, y recorta entre un 30 y un 50%."
nombre: "Edición anti relleno de un texto"
tema: contenido
pubDate: 2026-12-02
necesita:
  - "El texto completo, pegado con sus encabezados"
  - "Qué es, para quién y qué tiene que conseguir"
  - "Cuánto recorte quieres, si tienes una cifra"
  - "Qué partes son intocables: citas, cifras, avisos legales"
  - "Los datos propios con fuente y fecha, si los tienes"
entrega: "El texto recortado entre un 30 y un 50 por ciento, el mapa de qué se quitó en cada bloque y por qué, la lista de afirmaciones sin prueba con el dato que les falta y la comprobación hecho a hecho de que no se ha perdido información."
herramientas: ["Borrador de texto", "Artículo publicado", "Guía de tono de marca"]
preguntas:
  - p: "¿Cómo sabe la skill qué es relleno y qué no?"
    r: "Etiqueta cada frase con una de seis categorías: núcleo, apoyo, obviedad, relleno, repetida y sin prueba. El criterio de obviedad depende de la audiencia que le hayas dicho, no del público general, así que lo que sobra en un texto para especialistas puede ser imprescindible en uno de divulgación."
  - p: "¿Se puede recortar la mitad sin perder información?"
    r: "Depende del texto, y la skill lo mide antes de prometerlo. Cuenta qué porcentaje de palabras es información única: si pasa del 70 por ciento, avisa de que el objetivo que has pedido implica tirar contenido y propone el recorte que sí sale limpio."
  - p: "¿Sirve para que un texto deje de sonar a IA?"
    r: "Ayuda, porque la mayor parte de ese efecto son transiciones vacías, obviedades y afirmaciones rotundas sin dato. Pero la skill no promete que nadie detecte nada: quita relleno y marca lo que no tiene prueba, y la voz propia la pones tú."
  - p: "¿Qué hace con las afirmaciones que no puede comprobar?"
    r: "Nunca las sustituye por una cifra inventada. Cada una acaba en uno de tres sitios: con el dato real si se lo has dado, reescrita diciendo solo lo que sí se sabe, o fuera. Si el dato era el argumento del párrafo, lo marca como hueco."
---

Esta skill coge un texto que ya tienes escrito y lo recorta entre un 30 y un 50 por ciento sin perder información: etiqueta frase por frase lo que es núcleo, apoyo, obviedad, relleno, repetición o afirmación sin prueba, corta de párrafo entero a palabra suelta y después comprueba, hecho a hecho, que todo lo que decía el original sigue dentro. Devuelve el texto nuevo, el mapa de cortes con su motivo y la lista de lo que no tiene dato detrás.

Compensa cuando el borrador está terminado y se lee largo, cuando un artículo publicado tarda cuatro párrafos en decir algo, o cuando lo que ha salido de un asistente suena bien y no dice nada.

## Para qué sirve

El relleno no es un problema de estilo, es un problema de confianza. Quien lee una página de servicio con tres párrafos de contexto antes del primer dato concreto deduce, con razón, que no hay mucho más que contar. Y en un texto largo el relleno esconde el otro problema: las frases rotundas sin nada detrás. "La mayoría de las empresas", "se estima que", "los expertos coinciden". Nadie las comprueba porque van mezcladas con cincuenta frases de transición.

Hecho a mano, la edición falla casi siempre por el mismo sitio: se empieza por las palabras. Se quitan adverbios, se cambia alguna pasiva, se deja el texto un 12 por ciento más corto y exactamente igual de vacío, porque los dos párrafos de introducción que no aportan nada siguen ahí.

Con un prompt suelto del tipo "acorta esto a la mitad" pasa algo peor. El asistente entrega un texto más corto en el que faltan tres datos, y no sabes cuáles. O conserva la estructura y comprime la información, que es justo lo contrario de lo que querías. Y cuando quita una frase con una cifra dudosa, a veces la sustituye por otra cifra que se acaba de inventar.

## Cómo trabaja

El orden está pensado para que el recorte sea verificable.

Primero escribe la tesis del texto y hace el inventario de hechos: la lista numerada de todo lo que el original afirma de verdad. Ese inventario es el contrato que se comprueba al final, y es lo que convierte "sin perder información" en algo que se puede revisar en lugar de una promesa.

Después etiqueta frase por frase y cuenta el reparto de palabras por etiqueta. De ahí sale si el objetivo que has pedido es realista: con poco núcleo, el 50 por ciento se queda corto; con mucho, recortar un 30 por ciento ya implica tirar contenido, y la skill lo dice en vez de obedecer.

Solo entonces corta, y de grande a pequeño: secciones enteras, luego frases, y al final el preámbulo dentro de la frase. Las afirmaciones sin prueba van por su propio camino, con tres destinos posibles y ninguno es inventar una cifra. Al cerrar, recorre el inventario hecho a hecho y marca cada uno como sigue, fusionado o eliminado con su motivo. Si el recorte pasa del 55 por ciento, revisa: suele significar que se ha ido información.

## Un ejemplo

```text
Usa la skill de edición anti relleno.

Te pego el borrador de nuestro artículo "cómo elegir un ERP para
una pyme industrial", 2.100 palabras. Es para directores de
operaciones que ya tienen un ERP viejo, así que de qué es un ERP
no hay que explicar nada. El objetivo es que pidan la auditoría
gratuita del final.

Quiero recortarlo un 40 por ciento. Intocables: el testimonio de
la sección 4 y los plazos de implantación. Los únicos datos
propios que tengo son los de nuestras 14 implantaciones de 2025.
```

Lo que devuelve es el veredicto con las palabras antes y después y el reparto de etiquetas, el texto recortado completo en markdown, el mapa de cortes bloque a bloque con el motivo de cada uno, la tabla de afirmaciones sin prueba con el dato que haría falta para recuperarlas, la comprobación hecho a hecho de que no falta nada y las frases dudosas que solo el autor puede decidir.

## Cuándo no usarla

Si el texto no tiene tesis, recortarlo no lo arregla: te quedas con un texto vacío más corto, y el trabajo es anterior. Si lo que quieres no es acortar sino reestructurar para que un asistente pueda citar fragmentos sueltos, eso lo hace [reescribir una página para ser citada](/skills/reescribir-pagina-citable), y conviene pasar esta skill antes que aquella. Tampoco es la herramienta para fijar cómo escribe tu empresa: para eso está la [guía de tono de marca](/skills/guia-tono-de-marca-b2b), y tenerla hecha mejora bastante el resultado del recorte. Y si el texto está por escribir, empieza por [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite) en lugar de generar mil palabras para luego quitar cuatrocientas.
