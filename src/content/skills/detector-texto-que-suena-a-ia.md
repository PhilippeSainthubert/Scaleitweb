---
title: "Skill para que un texto no parezca escrito por IA"
description: "Cómo hacer que un texto no parezca escrito por IA: una skill que marca los patrones de generación automática y propone una reescritura concreta para cada uno."
nombre: "Detector de texto que suena a IA"
tema: contenido
pubDate: 2026-12-02
necesita:
  - "El texto completo, con sus encabezados, listas y negritas"
  - "Qué es, dónde se publica y quién lo lee"
  - "Dos o tres textos escritos por alguien de la empresa, para calibrar"
  - "El material propio disponible: cifras, casos, opiniones del experto"
entrega: "Una tabla de marcas con la cita literal, el patrón que la delata y la reescritura propuesta, los tres a cinco párrafos peores reescritos enteros, el diagnóstico de ritmo y simetría, y las preguntas que solo puede contestar el autor."
herramientas: ["Borrador generado con IA", "Texto a revisar", "Guía de tono de marca"]
preguntas:
  - p: "¿Esta skill dice si un texto lo escribió una IA?"
    r: "No, y no debería hacerlo ninguna. No se puede saber leyendo un texto, y los detectores automáticos fallan en las dos direcciones. Lo que hace es marcar los patrones concretos que hacen que un texto suene a plantilla, lo haya escrito quien lo haya escrito."
  - p: "¿Sirve para pasar un detector de IA?"
    r: "No lo promete y no trabaja para eso. Corrige lo que hace que un texto sea intercambiable con el de cualquier competidor: fórmulas vacías, adjetivos de catálogo, simetría y falta de datos propios. Si además mejora la nota de algún detector, es un efecto colateral, no el objetivo."
  - p: "¿En qué se diferencia de pedirle a ChatGPT que humanice el texto?"
    r: "Humanizar con un prompt suelto suele añadir coloquialismos, exclamaciones y a veces datos inventados. Aquí cada marca se cita literalmente, se clasifica y recibe una reescritura que o borra, o concreta con información real, o se convierte en una pregunta para ti."
  - p: "¿Qué pasa si el texto no tiene ningún dato propio?"
    r: "La skill lo dice en la primera línea del informe. Cuando faltan las cifras, los nombres y los límites declarados, el problema no es el estilo: reescribir el vocabulario de un texto vacío da un texto vacío mejor escrito."
---

Esta skill coge un texto y marca, con la cita literal delante, cada sitio donde suena a generación automática: la apertura de "en el mundo actual", el "es importante destacar que", los adjetivos de catálogo que valdrían para cualquier producto, las tríadas de tres elementos, la simetría de párrafos todos iguales y el ritmo de frase sin variación. Para cada marca entrega una reescritura concreta, y reescribe enteros los tres a cinco párrafos peores.

Lo que no hace, a propósito: no dictamina si el texto lo escribió una máquina ni promete que ningún detector deje de señalarlo. Compensa cuando tienes un borrador que se lee bien, no tiene errores y aun así podría ser de cualquiera.

## Para qué sirve

El problema del texto que suena a IA no es que lo haya escrito una IA. Es que suena a plantilla, y quien lo lee lo nota en los primeros dos párrafos. Si tu página de servicio dice que tu plataforma es robusta, potente y escalable, el lector ya ha visto esa frase en las cinco pestañas que tiene abiertas, y la conclusión que saca no es que no la hayas escrito tú: es que no tienes nada específico que contar.

Hecho a mano, el repaso falla porque esos patrones son invisibles cuando llevas media hora leyendo el mismo texto. Suenan normales. Nadie detecta que lleva once párrafos de la misma longitud, ni que ninguna frase baja de diez palabras, ni que el texto entero no menciona una sola cifra, una herramienta ni un sitio concreto.

Con un prompt suelto del tipo "haz que esto suene más humano" pasa otra cosa. El asistente devuelve el mismo texto con coloquialismos pegados por encima, algún signo de exclamación y preguntas retóricas, que son otro patrón igual de reconocible. Y cuando le pides concreción, a veces se la inventa: aparece un porcentaje que nadie ha medido.

## Cómo trabaja

Primero calibra contra tus propios textos, los que ya ha escrito alguien de la casa y a la empresa le gustan. Así la vara de medir es tu voz y no un ideal genérico de buena escritura.

Después pasa el texto ocho veces, una por cada familia de patrones, en vez de buscarlo todo a la vez: aperturas y cierres prefabricados, metadiscurso, vocabulario de catálogo, contrastes de molde, tríadas, generalidad sin agente, simetría y tics de formato. Mide el ritmo contando palabras por frase y calcula la densidad de marcas por cada 100 palabras, que es lo que decide si hay que corregir o reescribir desde el guion.

El paso que cambia el resultado va después y busca otra cosa: la falta de fricción. Cifras propias, nombres concretos, alguna afirmación discutible, algún límite declarado, un ejemplo que no sirva para cualquier sector. Si faltan tres de esos cinco, lo dice en la primera línea, porque arreglar el estilo no arregla un texto que no afirma nada. Solo entonces reescribe: cada marca se borra, se concreta con información real o se convierte en una pregunta para ti.

## Un ejemplo

```text
Usa la skill de detector de texto que suena a IA.

Te pego el borrador de la página de servicio de nuestra
consultoría de ciberseguridad, 900 palabras. Lo generamos con un
asistente y lo hemos retocado. Lo leen responsables de IT de
empresas de 50 a 300 empleados.

Te paso también dos posts de LinkedIn que escribió nuestro CTO y
que nos gustan cómo suenan, para que compares.

Datos propios que puedo usar: hacemos unas 20 auditorías al año
y tenemos los plazos medios de respuesta a incidentes de 2026.
```

Lo que devuelve es el veredicto con la densidad de marcas y su color, la tabla de marcas con la cita literal y la reescritura de cada una, los párrafos peores reescritos enteros al lado del original, el diagnóstico de ritmo con los sitios donde partir o unir frases, la lista de tics de formato y las preguntas que solo puedes contestar tú.

## Cuándo no usarla

Si lo que te sobra es longitud y no genericidad, el trabajo es otro: ahí encaja la [edición anti relleno](/skills/edicion-anti-relleno), y conviene pasarla antes que esta. Si el problema se repite en todo lo que publica el equipo, no lo arregles texto a texto: monta primero la [guía de tono de marca](/skills/guia-tono-de-marca-b2b) y úsala como referencia de calibración aquí. Y si el texto está por escribir, empieza por [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite) en lugar de generar mil palabras para luego desmontarlas.

Tampoco es la herramienta si lo que buscas es un certificado de que un texto es humano. Eso no existe, ni aquí ni en las herramientas que lo venden.
