---
title: "Página de comparativa de software X vs Y desde objeciones: skill"
description: "Skill que redacta tu página X vs Y convirtiendo las objeciones de ventas en secciones con prueba y los precios en escenarios con fórmula."
nombre: "Comparativa X vs Y desde objeciones y precios"
tema: seo
pubDate: 2026-12-10
necesita:
  - "La ficha de tu producto, con planes, precios y límites"
  - "Las páginas públicas del competidor copiadas, con fecha"
  - "Las objeciones de ventas en la frase literal del prospecto"
  - "El tamaño típico de tu cliente, para los escenarios de precio"
entrega: "La página de comparativa directa en markdown, con tabla, escenarios de precio y secciones que responden a las objeciones, más el registro de afirmaciones con fuente y fecha y lo que queda por verificar."
herramientas: ["Fichas de producto", "Webs de competidores", "Notas de ventas", "CRM"]
preguntas:
  - p: "¿En qué se diferencia de la skill de página de alternativas y de la battlecard?"
    r: "La de alternativas reúne varias opciones con una ficha por cada una para quien quiere dejar un producto. La battlecard es un documento interno para el comercial. Esta skill hace una sola página pública 'tu producto vs X', construida desde las objeciones de ventas y con los precios en escenarios calculados."
  - p: "¿Puedo poner los precios del competidor en mi web?"
    r: "La skill solo usa precios que estén publicados, con la URL y la fecha de consulta, y los presenta en escenarios con la fórmula a la vista. Si la página nombra a un competidor, recomienda que la revise quien lleve los temas legales en tu empresa: no da consejo legal."
  - p: "¿Por qué partir de las objeciones de ventas y no de las funcionalidades?"
    r: "Porque las objeciones son las dudas que de verdad frenan la compra frente a ese competidor. Una tabla construida desde tu lista de funcionalidades habla de ti; una construida desde las objeciones responde a lo que el comprador está comparando."
---

Esta skill hace una página de comparativa de software del tipo "tu producto vs competidor": convierte las objeciones que oye tu equipo de ventas en secciones con respuesta y prueba, y los precios públicos de los dos productos en escenarios de coste con la fórmula a la vista. Cada afirmación de la página sale de una fuente con fecha, y la que no tiene fuente no se publica.

Compensa cuando un competidor aparece una y otra vez en tus oportunidades, el comercial responde lo mismo en cada llamada y la web no lo dice en ningún sitio.

## Para qué sirve

Una página comparativa la lee alguien que está a punto de decidir. Por eso es de las páginas más útiles de una web B2B y también de las que más fácilmente se estropean.

Lo que suele salir mal cuando se hace a mano o con un prompt suelto:

- **La tabla sale amañada.** Todo ticks verdes en tu columna, cruces en la otra. El lector deja de fiarse en cuanto encuentra una celda que sabe que es falsa.
- **El asistente rellena huecos.** Si le pides comparar sin darle el material del competidor, completa la columna con precios, límites o integraciones que suenan razonables y no existen. Publicar eso sobre otra empresa es un problema serio.
- **Los precios se comparan mal.** "29 euros frente a 49" no dice nada si uno cobra por usuario y el otro por volumen, o si lo que necesitas solo está en el plan caro.
- **Responde preguntas que nadie hace.** La página repasa funcionalidades y se salta la duda que de verdad frena la venta, que es la que tu comercial oye cada semana.

## Cómo trabaja

El orden pone lo que se puede comprobar antes de lo que se redacta.

Primero decide contra quién hacer la comparativa, por frecuencia en ventas y no por tamaño del competidor, y hace una página por competidor. Solo cubre la comparativa directa entre dos productos. Si lo que necesitas es una lista de varias opciones con una ficha por cada una, usa la [skill de página de alternativas a un competidor](/skills/pagina-alternativas-a).

Después monta el registro de afirmaciones: todo lo que se va a decir de cualquier producto, también del tuyo, clasificado en publicado, interno verificable, inferido o no verificable. Lo no verificable no entra. Lo que falta se formula por lo que consta y su fecha, nunca como "no tiene".

Con eso, convierte cada grupo de objeciones en una sección con la pregunta del comprador, una respuesta corta y su prueba. Si una objeción no tiene prueba, no se responde con un adjetivo: pasa a la lista de lo que tiene que aportar alguien de la empresa. Es el mismo material que alimenta una [battlecard frente a un competidor](/skills/battlecard-competidor), pero escrito para el comprador y no para el comercial.

Luego la tabla, con al menos dos filas en las que el competidor gane o empate, y los precios normalizados en escenarios de cliente típico, con la fórmula de cada coste anual a la vista. Al final, un repaso frase a frase que quita superlativos, comparaciones sin referencia y cualquier afirmación sobre el competidor que no esté en el registro.

La página sigue la estructura de bloques que se entienden solos, con preguntas como H2 y la respuesta al principio, la misma lógica de [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite).

## Un ejemplo

```text
Usa la skill de comparativa X vs Y desde objeciones y precios.

Vendemos un software de gestión de proyectos para agencias, con
planes por usuario. Te pego nuestra ficha y las páginas de producto,
precios e integraciones de nuestro competidor principal, copiadas
hoy. También van las notas de ventas de las últimas oportunidades
en las que salió ese competidor y los motivos de pérdida del CRM.

Nuestros clientes suelen tener entre 8 y 40 usuarios. Público en
España, en español.
```

Devuelve un veredicto con el competidor elegido y el riesgo principal, el title, la meta description, el H1 y el slug, la página completa en markdown, el registro de afirmaciones con fuente y fecha, el cálculo de los escenarios de precio, el mapa que une cada objeción con la sección que la responde y la lista de lo que falta verificar o aportar. Las cifras que aparezcan serán las del material que le pases, nunca estimaciones suyas.

## Cuándo no usarla

Si no tienes el material público del competidor, la columna ajena quedará casi entera en "no publicado" y la página no aportará mucho: primero hay que recoger ese material. Si no tienes ninguna nota de ventas ni motivos de pérdida, la skill funciona, pero los ejes saldrán de tu ficha de producto y la página hablará más de ti que de la decisión del comprador.

Tampoco sustituye una revisión legal cuando nombras a un competidor, ni sirve para posicionarte frente al mercado entero: eso es otra tarea, la de elegir ejes y huecos antes de escribir ninguna página.
