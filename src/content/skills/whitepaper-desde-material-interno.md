---
title: "Cómo hacer un whitepaper B2B con tu material interno: skill para IA"
description: "Skill que convierte presentaciones, documentos de producto y notas de tu equipo en un whitepaper B2B con tesis, índice, capítulos y conclusiones."
nombre: "Whitepaper desde material interno"
tema: contenido
pubDate: 2026-12-10
necesita:
  - "Presentaciones, documentos, artículos y notas del equipo"
  - "A quién va dirigido y qué sabe ya del tema"
  - "Para qué se publica: captar, apoyar a ventas o posicionar"
  - "Qué vende la empresa, en una frase"
  - "Qué no puede salir: clientes, precios, cifras internas"
entrega: "Un whitepaper o guía descargable redactado, con ficha, índice, capítulos y conclusiones, cada afirmación ligada a su fuente y la lista de huecos y preguntas para el equipo."
herramientas: ["Presentaciones internas", "Documentos de producto", "Artículos propios"]
preguntas:
  - p: "¿Qué diferencia hay entre un whitepaper y una guía descargable?"
    r: "Un whitepaper defiende un punto de vista con evidencia: tiene una tesis que alguien del sector podría discutir. Una guía explica cómo se hace algo paso a paso. La skill decide cuál de los dos sostiene tu material y te lo dice antes de escribir."
  - p: "¿Puede la skill completar lo que falta con datos de internet?"
    r: "No por defecto. Trabaja con tu material y marca los huecos; si usa conocimiento general, lo señala como aporte externo pendiente de verificar. Así sabes qué parte del documento es tuya y cuál hay que comprobar."
  - p: "¿Y si casi todo mi material es comercial?"
    r: "La skill te dirá que con eso sale un folleto, no un whitepaper, y te dará las preguntas concretas para sacar al equipo los casos, datos y método que faltan."
  - p: "¿La skill maqueta el documento?"
    r: "No. Entrega el texto completo y estructurado, con tablas y listas donde tocan. La maqueta la hace tu diseñador o tu herramienta a partir de ahí."
---

Para hacer un whitepaper B2B no necesitas empezar de cero: casi siempre el contenido ya está repartido entre las presentaciones de ventas, los documentos de producto, los artículos del blog y las notas de las reuniones. Esta skill reúne ese material, comprueba si da para un whitepaper de verdad y lo convierte en un documento con tesis, índice, capítulos redactados y conclusiones, con cada afirmación ligada a la fuente de la que sale.

Compensa cuando tienes un tema en el que el equipo sabe mucho, el conocimiento está disperso y nadie tiene tiempo de sentarse a escribir cuarenta páginas desde una hoja en blanco.

## Para qué sirve

El problema de un whitepaper hecho con material interno no es la falta de contenido, es el contenido equivocado. Las presentaciones de ventas dicen lo bueno que es el producto, los documentos de producto dicen qué hace, y el razonamiento que convence a un comprador (por qué pasa el problema, qué cuesta, cómo se resuelve con o sin ti) suele estar en la cabeza de dos personas y en algunas notas de reunión.

Cuando se hace a mano o pegando todo en un chat con un prompt suelto, se repiten los mismos fallos. El documento acaba siendo un folleto largo, con el producto en cada capítulo. Las slides se copian como bullets y nadie explica el porqué. Aparecen cifras sin origen que alguien dijo una vez en una reunión, o que el asistente se inventa para redondear un capítulo flojo. Se cuela el nombre de un cliente que no ha dado permiso. Y las conclusiones resumen lo que el lector acaba de leer en vez de decirle qué hacer.

## Cómo trabaja

Empieza por un inventario: numera cada fuente y clasifica lo que aporta en datos con origen, afirmaciones internas, experiencia y producto. Esa clasificación decide todo lo demás, porque un whitepaper se sostiene con datos y experiencia propia, no con argumentos de venta.

Con el inventario hecho, da un veredicto antes de escribir una línea: si hay tesis y suficiente sustancia propia, whitepaper; si hay método pero no tesis, guía práctica; si casi todo es producto, folleto, y te dice qué falta. Ese orden evita el error más caro, que es invertir semanas de diseño en un documento que no convence a nadie.

Después fija la tesis en una frase, ajusta el nivel al lector y monta un índice de cuatro a siete capítulos en el que cada uno tiene su pregunta, su idea principal y sus fuentes. Los capítulos sin fuentes sólidas se marcan como huecos en lugar de rellenarse. La redacción abre cada capítulo con la respuesta, en bloques que se entienden solos, la misma lógica de [escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite). Al final, conclusiones accionables y una revisión de confidencialidad que anonimiza lo que no tiene permiso.

## Un ejemplo

```text
Usa la skill whitepaper-desde-material-interno.

Material adjunto: la presentación comercial de 2026, el
documento de producto del módulo de planificación, tres
artículos de nuestro blog y las notas de dos talleres
con clientes.
Lector: director de operaciones de empresas industriales
de 100 a 500 empleados, sabe del tema pero no de software.
Objetivo: descargable con formulario en la web.
Vendemos software de planificación de mantenimiento.
No pueden salir nombres de clientes ni precios.
```

Lo que devuelve: el veredicto sobre si el material da para un whitepaper, la ficha con título, tesis y lector, la tabla de fuentes con sus alertas, el índice con el estado de cada capítulo, el texto completo con las marcas de fuente y de verificación, lo que se anonimizó y la lista de preguntas para que el equipo cierre los huecos. Si el material es extenso, entrega primero la ficha y el índice, y los capítulos en tandas.

Con el documento cerrado, el siguiente paso suele ser [el formulario y los emails de captación del recurso](/skills/formulario-y-email-captacion), y después [repartir el contenido en otros canales](/skills/repurposing-articulo-a-multicanal).

## Cuándo no usarla

Si no tienes material, esta skill no lo crea: no hace investigación de mercado ni entrevistas. Si lo que tienes es una tabla de datos y quieres publicar los hallazgos, te conviene más una skill pensada para datos propios que un whitepaper.

Tampoco es la herramienta para un documento técnico de producto, como un manual o una ficha de especificaciones: ahí no hay tesis que defender. Y no sustituye la revisión de alguien que conozca el tema a fondo. La skill te dice qué afirmaciones dependen de una sola fuente o están sin verificar, pero alguien del equipo tiene que confirmarlas antes de publicar.
