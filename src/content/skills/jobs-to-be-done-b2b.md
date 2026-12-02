---
title: "Jobs to be done B2B: skill de IA con ejemplos y plantilla"
description: "Cómo sacar los jobs to be done de un comprador B2B: una skill que convierte entrevistas, tickets y notas de ventas en jobs con su situación desencadenante."
nombre: "Jobs to be done del comprador B2B"
tema: estrategia
pubDate: 2026-12-02
necesita:
  - "Entrevistas, tickets o notas de ventas, aunque sean de fuentes mezcladas"
  - "Quién habla en cada pieza: cargo, segmento y fecha"
  - "Qué vendéis y contra qué alternativas competís de verdad"
  - "Para qué vas a usar los jobs: web, discovery, campañas"
  - "Motivos de cierre del CRM y textos actuales de la web, si los tienes"
entrega: "Una lista de jobs to be done escritos como cuando, quiero y para poder, con su situación desencadenante, sus dimensiones funcional, emocional y social, el nivel al que pertenecen, las cuatro fuerzas del cambio, los criterios de éxito del cliente y la traducción de cada job prioritario en titular, pregunta de discovery, prueba y objeción."
herramientas: ["Entrevistas a clientes", "Tickets de soporte", "Notas de descubrimiento de ventas", "Motivos de cierre del CRM"]
preguntas:
  - p: "¿Qué diferencia hay entre un job to be done y un buyer persona?"
    r: "La persona describe a quién le vendes: cargo, sector, tamaño. El job describe la situación en la que alguien decide cambiar algo y el progreso que busca. Dos personas muy distintas pueden tener el mismo job, y la misma persona puede tener jobs distintos según el momento."
  - p: "¿Sirven los tickets de soporte para sacar jobs de compra?"
    r: "Sirven para jobs de uso, no de compra. En un ticket se ve qué intenta hacer alguien que ya es cliente, pero rara vez aparece el evento que disparó la contratación. La skill lo avisa y marca esa parte como hueco."
  - p: "¿Cuántas entrevistas o notas hacen falta?"
    r: "Con cuatro o cinco piezas que incluyan la historia de la decisión ya se ven repeticiones. Con menos, la skill trabaja igual pero etiqueta todo como hipótesis en vez de como patrón."
  - p: "¿Un job to be done dice qué funcionalidades construir?"
    r: "No. Dice contra qué compites de verdad y cómo hablar de ello. Convertir jobs en hoja de ruta de producto es el atajo que acaba en una lista de peticiones disfrazada de investigación."
---

Esta skill coge tus entrevistas, tickets y notas de ventas y devuelve los jobs to be done del comprador B2B: para qué te contrata de verdad, en qué situación aparece esa necesidad y qué tendría que pasar para que considere que el trabajo quedó bien hecho. Cada job sale escrito como "cuando pasa esto, quiero este progreso, para poder conseguir esto", con su dimensión funcional, la emocional y la social, y con las citas que lo sostienen.

Compensa cuando tienes material acumulado, conversaciones grabadas o un histórico de llamadas, y el mensaje de la web sigue hablando de funcionalidades mientras que en las llamadas la gente cuenta otra cosa.

## Para qué sirve

El problema no es que no sepas a quién vendes, es que lo que sabes está descrito en atributos. Sector, tamaño, cargo. Eso te ayuda a segmentar una campaña, pero no te dice por qué alguien que llevaba dos años igual decidió moverse un martes de marzo. Y esa es la información que hace falta para escribir un titular, preparar un discovery o decidir contra qué te comparan.

Hecho a mano se cuela casi siempre lo mismo. Se escriben jobs con el nombre de la categoría dentro ("quiero un CRM que me avise"), que no son jobs, son el producto disfrazado. Se escriben a una altura imposible ("quiero hacer crecer mi negocio"), que vale para cualquier empresa del planeta. Se parte del día que alguien rellenó el formulario, cuando a esas alturas la decisión de cambiar ya estaba tomada semanas antes. Y la parte emocional y social se rellena de memoria, porque siempre suena verosímil y nadie la comprueba.

Con un prompt suelto sobre unas transcripciones salen seis frases bonitas en formato JTBD, sin una sola situación concreta detrás y sin saber cuántas conversaciones las sostienen.

## Cómo trabaja

Empieza eligiendo bien la unidad: no la persona, sino cada cambio concreto que alguien hizo. Después reconstruye la línea de tiempo de ese cambio, desde el primer pensamiento hasta el juicio sobre si valió la pena, buscando el evento que lo convirtió en problema y el que disparó la búsqueda activa.

Solo entonces extrae las situaciones, y solo después de tenerlas escribe los jobs funcionales. Ese orden es el que evita las frases genéricas: si escribes el job antes de tener la situación, acabas con una declaración de intenciones. La dimensión emocional y la social se añaden después, y únicamente si hay una frase del material que las sostenga.

Luego separa el job de quien usa, el de quien firma y el de la organización, porque en B2B chocan entre sí y esa tensión explica buena parte de los procesos que se alargan. Pesa las cuatro fuerzas del cambio (lo que empuja, lo que atrae, el hábito y la ansiedad), prioriza por frecuencia, intensidad e insatisfacción con la solución actual, y traduce cada job del corte en titular, pregunta de discovery, prueba y objeción.

## Un ejemplo

```text
Usa la skill de jobs to be done del comprador B2B.

Te paso material mezclado: 5 entrevistas a clientes,
2 llamadas con oportunidades que perdimos y unos 40
tickets de soporte del último trimestre. Cada bloque
va separado por --- con el cargo y la fecha arriba.

Vendemos software de gestión documental a despachos
profesionales de 10 a 80 personas. Competimos sobre
todo con carpetas compartidas y con "lo llevamos así
de siempre".

Lo quiero para reescribir la home y para montar el
guion de discovery del equipo comercial.
```

Lo que devuelve es la tabla de fuentes, el mapa de situaciones desencadenantes, la tabla de jobs con su nivel, una ficha por job prioritario con sus tres dimensiones y sus citas, el balance de fuerzas, las tensiones entre niveles, la priorización con el corte marcado y la traducción accionable de cada job, además de los huecos del material.

## Cuándo no usarla

No sustituye a hablar con clientes. Si no tienes material, lo primero es conseguirlo con un [guion de entrevistas](/skills/guion-entrevista-clientes), y volver aquí después.

No es un análisis general de entrevistas. Si lo que buscas son patrones, dolores ordenados y el vocabulario literal del cliente, eso lo hace el [análisis de entrevistas de clientes](/skills/analisis-entrevistas-clientes), que mira el mismo material con otra lente.

No es una segmentación. Para decidir a qué empresas te diriges, con qué filtros y por qué, está [definir el ICP](/skills/definir-icp-b2b). Los jobs explican el porqué de la compra, no a quién meter en la lista.

Y no responde preguntas de cuántos. Diez conversaciones te dicen qué trabajos existen y cómo se cuentan, no qué porcentaje del mercado los tiene.
