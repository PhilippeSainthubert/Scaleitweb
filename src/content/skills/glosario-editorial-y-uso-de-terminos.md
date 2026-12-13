---
title: "Plantilla de glosario de términos para contenido B2B: skill"
description: "Skill que saca de tus textos y tu documentación un glosario de términos con definición, forma correcta, variantes a evitar y nombres de funcionalidad."
nombre: "Glosario editorial y uso de términos"
tema: contenido
pubDate: 2026-12-13
necesita:
  - "Entre 8 y 20 textos publicados"
  - "Documentación de producto y nombres de la interfaz"
  - "Qué vendes, a quién y en qué idiomas publicas"
  - "Opcional: tickets de soporte y transcripciones de llamadas"
  - "Opcional: guía de estilo previa"
entrega: "Un glosario en tabla con definición, ejemplo de uso y variantes a evitar por término, la lista de nombres de funcionalidades con los antiguos a retirar y los conflictos pendientes de decidir."
herramientas: ["Artículos publicados", "Documentación de producto", "Notas de soporte"]
preguntas:
  - p: "¿Qué debe incluir un glosario de términos para contenido B2B?"
    r: "Para cada término, la forma correcta, una definición propia de la empresa, un ejemplo de uso y las variantes que no se deben usar. Además conviene separar los nombres de funcionalidades, porque son los que más cambian, y anotar los conflictos que alguien tiene que decidir."
  - p: "¿En qué se diferencia de una guía de tono de marca?"
    r: "La guía de tono dice cómo suena la marca; el glosario dice cómo se llama cada cosa. Se complementan, pero el glosario se puede comprobar término a término y la guía de tono no."
  - p: "¿Cuántos términos debería tener un glosario?"
    r: "Los que generan dudas reales. La skill apunta a entre 25 y 60 entradas en una primera versión, porque un glosario de cientos de palabras no lo consulta nadie."
  - p: "¿Sirve para traductores o para un agente de IA?"
    r: "Sí. Si publicas en varios idiomas, cada entrada lleva su equivalencia, y la tabla se puede exportar en CSV para cargarla en una hoja, en una herramienta de traducción o como contexto de un agente."
---

Una plantilla de glosario de términos para contenido B2B sirve de poco vacía: lo que importa es qué términos entran y qué forma gana cuando conviven tres. Esta skill lee tus textos publicados, tu documentación de producto y, si los tienes, tus tickets de soporte, y devuelve el glosario ya rellenado: definición, uso correcto, variantes a evitar y cómo nombrar cada funcionalidad.

Compensa cuando el blog dice "panel", la web dice "dashboard" y el centro de ayuda dice "cuadro de mando" para lo mismo; cuando entra un redactor o un traductor nuevo; cuando una funcionalidad ha cambiado de nombre y el antiguo sigue por todas partes, o cuando vas a darle tu documentación a un agente de IA y quieres que no mezcle nombres.

## Para qué sirve

La terminología se rompe sin que nadie lo decida. Producto bautiza una funcionalidad, marketing la describe con otras palabras, soporte adopta las del cliente y cada redactor externo trae las suyas. El lector no sabe si "informes" y "reportes" son dos cosas distintas, y el buscador tampoco.

Hacerlo a mano o con un prompt suelto suele fallar de tres formas. La primera, un glosario de diccionario: definiciones genéricas de "CRM" o "lead" que no dicen nada sobre cómo los usa tu empresa. La segunda, elegir la palabra que suena mejor en lugar de la que pone la interfaz, con lo que el texto acaba contradiciendo al producto. La tercera, no contar: sin saber cuántas veces aparece cada variante y dónde, no hay forma de priorizar qué corregir primero.

## Cómo trabaja

La skill sigue seis pasos. Primero extrae candidatos de todo el material y cuenta cada variante con su fuente. Después agrupa las variantes por concepto y separa los falsos sinónimos ("usuario" y "cliente" no siempre son lo mismo) de los términos con dos significados, que trata como conflictos.

Luego elige la forma correcta con un orden fijo de criterio: lo que dice la interfaz, cómo lo dice el cliente, cómo lo busca el comprador si hay datos, la claridad para un no experto y, solo para desempatar, la frecuencia. Ese orden evita el error más común, que es dejar que el gusto del redactor gane a lo que el usuario ve en pantalla.

Los nombres de funcionalidades van en un paso propio: separa el nombre de su descripción, detecta nombres demasiado parecidos, localiza los nombres antiguos que siguen publicados y propone una regla para bautizar las próximas. Por último redacta cada entrada y la prueba contra tres textos de la muestra, para quitar reglas que nadie aplicaría.

Cuando dos fuentes oficiales se contradicen, la skill no elige por su cuenta: lo deja como decisión pendiente con las dos formas y quién debe resolverlo.

## Un ejemplo

```text
Necesito un glosario editorial para nuestro contenido. Somos un software
de facturación para gestorías en España; publicamos en español y en inglés.
Te pego 12 artículos del blog, las páginas de producto, el índice del
centro de ayuda con los nombres de la interfaz y 40 tickets de soporte
del último trimestre. Nos preocupa sobre todo cómo llamamos a los
distintos tipos de factura y a la función de envío automático, que
cambió de nombre hace poco.
```

Lo que devuelve es un resumen corto con los conflictos más urgentes, la tabla del glosario en orden alfabético, la tabla de funcionalidades con los nombres antiguos y las URLs donde siguen apareciendo, las decisiones que tiene que tomar producto y una lista breve de reglas de forma (mayúsculas, anglicismos, siglas). En este caso, por ejemplo, señalaría si los tickets llaman a un tipo de factura de forma distinta a la web y propondría la equivalencia en inglés de cada entrada. Todo lo que no salga del material va marcado como deducido o pendiente de verificar.

Si después quieres revisar un texto concreto con el glosario aplicado, encaja con la [revisión editorial con comentarios](/skills/revision-editorial-con-comentarios). Y si vas a cargar la documentación en un chatbot, el glosario es buen punto de partida para la [base de conocimiento lista para un agente](/skills/base-de-conocimiento-para-agente).

## Cuándo no usarla

Si lo que buscas es cómo debe sonar la marca, con su registro, sus rasgos de voz y las palabras que no encajan con su personalidad, usa la [guía de tono de marca B2B](/skills/guia-tono-de-marca-b2b): el glosario no decide tono.

Tampoco sirve para inventar nombres de producto desde cero. Propone una regla para nombrar funcionalidades futuras, pero no hace naming de marca ni comprueba si un nombre está registrado.

Con muy poco material, menos de cinco textos o sin documentación de producto, el resultado será parcial: los recuentos no serán representativos y los nombres de funcionalidad quedarán pendientes de confirmar. Y si tu empresa publica muy poco y con un solo autor, probablemente no tengas un problema de terminología que justifique un glosario todavía.
