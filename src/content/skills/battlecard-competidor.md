---
title: "Plantilla de battlecard de competencia: la skill para ventas"
description: "Plantilla de battlecard de competencia para ventas: una skill que convierte la web del competidor, sus precios públicos y tus llamadas perdidas en una página útil."
nombre: "Battlecard frente a un competidor"
tema: ventas
pubDate: 2026-12-03
necesita:
  - "La web y las páginas públicas del competidor"
  - "Precios públicos de los dos, si existen"
  - "Notas de llamadas donde haya salido, ganadas y perdidas"
  - "Qué vendes, a quién y quién firma"
  - "Quién va a usar la battlecard"
entrega: "Una battlecard interna de una página con el posicionamiento del competidor, cuándo gana él y cuándo ganas tú, los diferenciadores con su prueba, las preguntas que dejar puestas, las respuestas literales a lo que dicen de ti y la comparación de modelos de precio. Más la hoja de evidencias que respalda cada afirmación."
herramientas: ["Web y precios públicos del competidor", "Notas y transcripciones de llamadas", "Motivos de pérdida del CRM"]
preguntas:
  - p: "¿Puedo enviarle la battlecard al cliente?"
    r: "No, y la skill lo avisa. Es un documento interno: su tono, sus preguntas incómodas y su sección de dónde pierdes están escritos para el equipo. Si lo que necesitas es material público, lo que toca es una página de comparativa, que es otra cosa."
  - p: "¿Y si no tengo notas de llamadas, solo las dos webs?"
    r: "La skill lo dice antes de empezar y entrega una versión provisional marcada como tal. Sin oportunidades reales no hay forma de saber qué argumentos mueven la decisión, y lo que sale es una comparativa de funcionalidades que nadie usa en una llamada."
  - p: "¿Cada cuánto hay que actualizarla?"
    r: "La battlecard sale con fecha, versión y responsable, y cualquier evidencia de más de seis meses se baja a supuesto. Los precios y las funcionalidades del competidor cambian, y afirmar algo que ya corrigieron quema la credibilidad del resto de la llamada."
  - p: "¿Sirve si competimos sobre todo contra el 'no hacer nada'?"
    r: "Solo en parte, y la skill te lo señala en el primer paso. Si la mayoría de las pérdidas son contra seguir con la hoja de cálculo o aplazar el proyecto, el problema no es el competidor y una battlecard contra él no lo resuelve."
---

Esta skill convierte la web de un competidor, sus precios públicos y lo que oyes de él en las llamadas en una battlecard interna de una página: dónde gana él, dónde ganas tú, qué preguntas puede hacerle el comprador y qué responder, palabra por palabra, cuando alguien suelta "ellos son más baratos". Es material para el equipo de ventas, no para enviar al cliente.

Compensa cuando un competidor concreto aparece una y otra vez en las operaciones que importan y cada comercial responde lo que buenamente se le ocurre.

## Para qué sirve

La mayoría de las battlecards que circulan por un equipo de ventas son una tabla de funcionalidades con muchos ticks verdes en la columna propia. Nadie la abre antes de una llamada porque no contesta la única pregunta que se hace un comercial en ese momento: qué digo cuando el prospecto me suelte que el otro cuesta la mitad.

Hecho a mano pasan tres cosas. La primera, que se escribe mirando la web del competidor y no las llamadas, así que los ejes elegidos no son los que deciden la compra. La segunda, que se cuela como hecho lo que un prospecto contó de oídas: se repite en una llamada, el comprador sabe que es falso y se lleva por delante todo lo demás. Y la tercera, que no tiene un solo punto en el que el competidor sea mejor opción, y un comercial que no concede nada deja de ser creíble enseguida.

Con un prompt suelto el resultado es peor: una comparación simétrica y educada entre dos webs, sin tus precios reales, sin los motivos de pérdida y sin una sola frase que alguien pueda decir en voz alta.

## Cómo trabaja

Empieza comprobando si la battlecard hace falta. Cuenta en qué porcentaje de oportunidades aparece ese competidor y en qué fase: si nunca llega a la final, no es un rival; si la mayoría de las pérdidas son contra no hacer nada, el problema está en otro sitio y lo dice.

Después clasifica cada afirmación en tres niveles: publicado, con URL y fecha; oído en una llamada, que vale como señal pero no como dato; y supuesto. Esa separación es la que decide qué puede decir un comercial en voz alta y qué tiene que convertirse en pregunta.

Solo entonces filtra las ventajas. Si el competidor puede escribir lo mismo en su web, si el comprador no puede comprobarlo antes de firmar o si no le cambia nada a quien decide, no es un diferenciador. Lo que queda, rara vez más de tres cosas, va con su prueba. Y antes de cerrar, escribe dónde pierdes y comprueba que cada pregunta incómoda que propone contra el competidor la contestas tú bien, porque si no es un bumerán.

## Un ejemplo

```text
Usa la skill de battlecard frente a un competidor.

Competidor: [nombre y URL]. Te pego el texto de su
página de producto, la de precios y la de integraciones.

Nosotros vendemos software de gestión de mantenimiento
a plantas industriales de 50 a 300 empleados, de 8.000
a 20.000 euros al año, con implantación de seis semanas.

Te paso 11 oportunidades del último año donde salió:
7 perdidas, 4 ganadas, con cuatro líneas de notas cada
una y quién lo mencionó. También el motivo de pérdida
que puso el comercial en el CRM.

Decide el director de planta y firma el director
financiero. La usarán los comerciales en fase final.
```

Devuelve el veredicto sobre si ese competidor decide operaciones de verdad, la battlecard de una página lista para imprimir, la hoja de evidencias con el nivel y la fecha de cada afirmación, lo que no se puede decir en voz alta reformulado como pregunta, y el plan de revisión.

## Cuándo no usarla

No sirve como contenido público. Si lo que quieres es captar búsquedas con el nombre del competidor, eso es una [página de alternativas](/skills/pagina-alternativas-a), que se escribe con otro tono y otras reglas.

No es un ejercicio de estrategia. Para decidir en qué ejes quieres diferenciarte frente a todo el mercado, el sitio es el [mapa de posicionamiento](/skills/mapa-posicionamiento-competencia), y conviene hacerlo antes.

No cubre las objeciones que no son un competidor. Si lo que frena la operación es el presupuesto, el momento o el miedo a la implantación, eso se trabaja con la skill de [respuestas a objeciones](/skills/manejo-objeciones-ventas).

Y no inventa lo que no le das. Sin llamadas reales la battlecard queda marcada como provisional, que es justo lo que es.
