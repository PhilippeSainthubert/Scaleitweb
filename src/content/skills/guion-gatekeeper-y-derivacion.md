---
title: "Cómo pasar el filtro de la secretaria en llamada fría: skill"
description: "Skill que escribe qué decir a recepción y asistentes en una llamada en frío B2B, la petición de derivación, el correo de rebote y la llamada de vuelta."
nombre: "Pasar el filtro de recepción y conseguir derivación"
tema: outbound
pubDate: 2026-12-14
necesita:
  - "Cargo o área a la que quieres llegar"
  - "Qué vendes y el motivo de la llamada en una frase"
  - "Qué pides cuando llegues al decisor"
  - "Las frases que te dicen hoy en recepción, si las tienes"
  - "Tu registro de llamadas, si quieres ajustar"
entrega: "Apertura y motivo para recepción y asistente, tabla de respuestas a cada frase del filtro, petición de derivación, tres correos de rebote, llamada de vuelta y plantilla de registro."
herramientas: ["Centralita", "Listado de contactos", "Guiones de llamada"]
preguntas:
  - p: "¿Cómo se pasa el filtro de la secretaria sin mentir?"
    r: "Diciendo a quién buscas, por qué en una frase sobre un problema de su negocio y que es una llamada comercial si lo es. La skill no propone trucos como fingir que te esperan, porque la asistente lo recuerda y la cuenta queda cerrada."
  - p: "¿Qué hago cuando me dicen que lo mande a info@?"
    r: "Aceptarlo y pedir el nombre de la persona a la que va dirigido, para escribir a su atención. La skill incluye ese correo y la llamada de vuelta que se hace cuando ya ha llegado."
  - p: "¿En qué se diferencia del guion de llamada en frío?"
    r: "El guion de llamada en frío trabaja la conversación con el decisor. Esta skill cubre lo que pasa antes: recepción, asistentes, la persona equivocada y cómo volver a llamar con una referencia."
---

Esta skill te dice qué decir cuando en una llamada en frío B2B no contesta el decisor sino recepción, una asistente o alguien que no lleva el tema. Para pasar el filtro de la secretaria sin trucos, escribe la apertura, la respuesta a "¿de qué se trata?", lo que contestas a cada frase típica del filtro, la petición de derivación, el correo de rebote y la llamada de vuelta a la persona correcta.

Compensa cuando llamas a empresas medianas o grandes y la mayoría de tus llamadas mueren en la centralita, o cuando consigues que te deriven pero luego no sabes cómo retomar el contacto sin empezar de cero.

## Para qué sirve

La parte de la llamada que más se repite es la que menos se prepara. Los guiones suelen empezar en el momento en que contesta el decisor, y todo lo anterior se improvisa: cuando la recepcionista pregunta "¿de qué se trata?", quien llama suelta una descripción del producto que nadie sabría repetir, y la llamada termina en "mándelo a info@".

Cuando se hace a mano o con un prompt suelto, salen dos tipos de error. Uno es el de los trucos: "dígale que es personal", "haz como si te esperara". Funcionan alguna vez y después cierran la cuenta, porque quien filtra tiene memoria. El otro es tratar el no como final: se cuelga tras "no está" sin pedir nombre, extensión ni horario, y la llamada no deja nada aprovechable.

## Cómo trabaja

Primero separa a quién tienes al otro lado: centralita, asistente, persona que no decide o correo genérico. Cada uno quiere algo distinto y no se les habla igual: la recepción quiere saber en segundos a quién va la llamada, la asistente protege una agenda y la persona que no decide es la mejor fuente de contexto que vas a tener.

Después fija la escalera de lo que se puede ganar en cada llamada: que te pasen, el nombre y la extensión, el mejor momento, el correo o al menos quién lleva el tema. Cada respuesta del guion termina pidiendo el siguiente escalón, para que ninguna llamada acabe en nada.

Con eso escribe la apertura y el motivo, que es la frase que decide casi todo: tiene que hablar de un problema de su negocio y poder repetirla un tercero sin deformarla. Luego, la tabla de respuestas a las frases del filtro, la petición de derivación con permiso para citar a quien te ayudó, tres correos de rebote y la llamada de vuelta. Si le pasas tu registro, cuenta en qué escalón terminan las llamadas y reescribe solo la pieza que falla.

El orden es ese porque cada pieza depende de la anterior: sin un motivo claro no hay derivación, y sin derivación el correo de rebote es un correo frío más. Lo que dices al decisor cuando por fin te pasan es otra conversación, que trabaja el [guion de llamada en frío y buzón de voz](/skills/guion-llamada-fria).

## Un ejemplo

```text
Usa la skill de pasar el filtro de recepción.

Quiero llegar al director de operaciones de empresas
logísticas de 100 a 500 empleados en España. En la lista
tengo el nombre en la mitad de los casos.

Vendemos un software de planificación de rutas. El motivo
de la llamada: muchas planifican rutas a mano cada mañana
y pierden horas cuando falla un conductor.

Pido 20 minutos para ver cómo planifican ahora.
Llamo yo, que soy comercial.

Lo que más me dicen en recepción: "¿de parte de quién y
de qué se trata?", "no está, mande un correo" y "aquí no
pasamos llamadas comerciales".
```

Devuelve los supuestos que ha tenido que hacer, la escalera de premios para ese caso, la apertura con dos versiones del motivo (recepción y asistente), una tabla con cada frase del filtro, qué suele significar, la respuesta literal y qué pedir después, la frase para pedir la derivación, tres correos de rebote con su asunto, la llamada de vuelta con el decisor y con el mismo filtro, y la plantilla para registrar cada intento.

## Cuándo no usarla

No sirve para la conversación con el decisor ni para sus objeciones: cuando te pasan, toca otro guion. Si tu equipo trabaja con una tarjeta de nodos en pantalla, la [tarjeta de llamada en frío](/skills/guion-llamada-en-frio-telefono) cubre ese tramo.

No arregla una lista mala. Si llamas al área equivocada o a empresas que no encajan, ninguna frase en recepción lo compensa; antes conviene saber [quién decide en la cuenta](/skills/mapa-comite-compra).

No busca saltarse el filtro con engaños, y no promete una tasa de pase ni de reuniones. Te da piezas honestas y un registro para ver dónde se quedan tus llamadas. Con menos de 20 llamadas con contacto, lo que salga del registro es solo un indicio.
