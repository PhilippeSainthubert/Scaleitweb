---
title: "Cómo hacer test A/B en LinkedIn orgánico: skill de pruebas"
description: "Skill que monta un test A/B de posts orgánicos de LinkedIn: una variable, pares de variantes, hoja de registro y umbral fijado antes de publicar."
nombre: "Plan de pruebas A/B para posts de LinkedIn"
tema: linkedin
pubDate: 2026-12-18
necesita:
  - "Export de analítica de posts de 3 a 6 meses"
  - "Texto o primeras líneas de esos posts"
  - "Quién publica y con qué frecuencia real"
  - "Objetivo del canal: alcance, conversación o demanda"
  - "Opcional: ideas de prueba y semanas atípicas previstas"
entrega: "Un plan de tres a ocho semanas, según cuánto publiques, con la variable elegida, las variantes como reglas repetibles, el calendario por pares, la hoja de registro y la regla de decisión escrita antes de empezar, más la cola de pruebas siguientes."
herramientas: ["Histórico de posts", "Hoja de registro", "Métricas nativas de LinkedIn"]
preguntas:
  - p: "¿Se puede hacer un test A/B de verdad en LinkedIn orgánico?"
    r: "No en el sentido clásico: no puedes enseñar dos versiones del mismo post a dos mitades del público. Lo que sí puedes es comparar pares de posts parecidos publicados en condiciones iguales, y eso es lo que organiza la skill."
  - p: "¿Cuántos posts hacen falta para sacar una conclusión?"
    r: "La skill pide entre 6 y 8 pares, es decir, de 12 a 16 posts dentro de la prueba. Con menos, una diferencia puede ser pura casualidad y el plan lo marca como sin diferencia demostrada."
  - p: "¿Qué variable conviene probar primero?"
    r: "La que cambiaría lo que publicas si gana y que se puede aislar sin tocar nada más. Suele ser el tipo de gancho o el formato, pero la skill lo decide mirando tu histórico y tus ideas, no con una lista fija."
---

Esta skill te dice cómo hacer un test A/B en LinkedIn orgánico sin engañarte con los resultados: elige una sola variable, la prueba por pares de posts comparables durante tres a ocho semanas, según tu frecuencia, y fija antes de publicar cuántos pares tiene que ganar una variante para darla por buena. Parte de tu histórico de publicaciones para saber cuánto varían tus posts de forma natural, que es lo que decide qué diferencia merece la pena tomarse en serio.

Compensa cuando publicas con cierta regularidad, tienes dudas concretas (si funcionan mejor los ganchos con cifra, si el carrusel rinde más que el texto, si sacar el enlace del post cambia algo) y quieres dejar de decidir por intuición o por el último post que salió bien.

## Para qué sirve

En LinkedIn orgánico no hay botón de test A/B. Lo que hace casi todo el mundo es cambiar algo, mirar el siguiente post y sacar conclusiones. El problema es que dos posts iguales en todo pueden tener resultados muy distintos por el día, el tema o un compartido que nadie apuntó, así que una diferencia entre dos publicaciones no dice nada.

Hecho a mano se repiten varios errores. Se cambian dos cosas a la vez, el formato y el tema, y luego no sabes cuál funcionó. Se mira el post a las pocas horas y se decide con datos a medio madurar. Se elige la métrica después de ver los resultados, y como siempre hay alguna que sube, siempre hay un ganador. Y se para la prueba en cuanto parece que una variante va delante.

Con un prompt suelto, el asistente suele proponer diez ideas de prueba a la vez, inventarse una tasa de interacción "normal" para el sector y dar por ganadora cualquier diferencia. Sale un plan que suena bien y no puede fallar, que es justo lo que lo hace inútil.

## Cómo trabaja

Empieza por el histórico porque sin línea base no hay forma de saber si un resultado es raro o normal. Aparta los posts promocionados y los demasiado recientes, calcula la mediana y la dispersión de tu métrica principal y te dice si tu ruido es bajo, medio o alto.

Después fija una sola métrica para decidir, según tu objetivo: impresiones si buscas alcance, comentarios por mil impresiones si buscas conversación, clics o mensajes si buscas demanda. Con la métrica cerrada elige la variable, priorizando la que cambiaría tu forma de publicar si gana y la que se puede aislar sin tocar nada más.

El núcleo es el calendario por pares: dos posts del mismo autor, con tema parecido, la misma semana y a la misma hora, uno con cada variante, alternando cuál va primero. Como hacen falta de 6 a 8 pares y cada par va en la misma semana, la duración depende de cuánto publicas: seis a ocho semanas con dos posts por semana, o tres a cuatro con cuatro posts por semana. Con tres posts por semana sale un par por semana, igual que con dos. Todo se mide a la misma edad y se apunta en una hoja con una columna para lo que pueda contaminar el resultado.

La regla de decisión se escribe antes del primer post: una variante gana si se impone en al menos 5 de 6 pares (o 7 de 8) y además la diferencia de medianas es clara. La skill te explica en palabras cuánta seguridad da cada corte, y separa un ganador real de un "a favor, pequeño" o un "sin diferencia demostrada". Si ya tienes [ganchos alternativos escritos](/skills/ganchos-post-linkedin), son buena materia prima para las variantes.

## Un ejemplo

```text
Usa la skill de plan de pruebas A/B para posts de LinkedIn.

Te paso el export de publicaciones de mi perfil de junio a
noviembre y un documento con las primeras líneas de cada post.
Publico tres veces por semana, martes, miércoles y jueves.
Vendo consultoría de compras a industria mediana.

Mi objetivo es conversación con directores de compras: quiero
más comentarios de gente del sector. Tengo la duda de si los
posts que empiezan con una pregunta funcionan mejor que los que
empiezan con una cifra. En la semana del 12 de enero estoy de
feria.
```

Lo que devuelve es un resumen con la variable (gancho de pregunta frente a gancho de cifra), la métrica principal, la duración y el número de pares (con tres posts por semana sale un par por semana, así que el plan va a seis a ocho semanas más la de feria, y el tercer post de cada semana queda fuera de la prueba); tu línea base con los posts descartados y el motivo; las dos variantes definidas como reglas con ejemplos sobre tus temas; el calendario semana a semana sin la semana de feria; la hoja de registro con sus columnas; la regla de decisión lista para pegar y una cola con las siguientes pruebas.

## Cuándo no usarla

Si publicas menos de dos veces por semana, en ocho semanas no reúnes pares suficientes: la skill lo dirá y te propondrá alargar, pero quizá te sirva más un [análisis de rendimiento de tus posts](/skills/analisis-rendimiento-posts-linkedin) para sacar hipótesis del histórico. Si tu alcance acaba de caer en picado, primero hay que entender por qué con un [diagnóstico de alcance](/skills/diagnostico-alcance-linkedin); probar variantes sobre una cuenta que está cayendo mezcla dos efectos.

Tampoco sirve para anuncios: los tests de pago se diseñan de otra forma, con reparto de presupuesto y audiencias. Y no te dirá cuántas oportunidades trae cada variante: mide lo que se ve en LinkedIn, no lo que pasa después en el CRM.
