---
title: "Por qué ha bajado el alcance en LinkedIn: skill de diagnóstico"
description: "Skill que compara dos periodos de métricas y tus posts de LinkedIn para aislar por qué ha caído el alcance y te da hipótesis ordenadas con su prueba."
nombre: "Diagnóstico de caída de alcance en LinkedIn"
tema: linkedin
pubDate: 2026-12-12
necesita:
  - "Métricas por post de dos periodos, no solo totales"
  - "Fechas exactas de cada periodo"
  - "Texto, formato y enlaces de cada post"
  - "Qué cambió entre un periodo y otro"
  - "Opcional: seguidores, posts promocionados y eventos"
entrega: "Un veredicto sobre si la caída es real y de qué tipo, la comparación limpia de los dos periodos, el inventario de cambios, las hipótesis ordenadas por evidencia y un plan de pruebas con su criterio de decisión."
herramientas: ["Métricas de LinkedIn por periodo", "Histórico de posts", "Cambios de rutina o formato", "Hoja de cálculo"]
preguntas:
  - p: "¿Puede decirme si LinkedIn ha cambiado el algoritmo?"
    r: "No. Eso no se ve en tus datos. La skill solo lo menciona al final y por eliminación, cuando nada de lo que controlas explica la caída, y no recomienda acciones basadas en esa suposición."
  - p: "¿Qué diferencia hay con analizar el rendimiento de mis posts?"
    r: "El análisis de rendimiento mira un periodo y te dice qué formatos y temas funcionan. Esta skill compara dos periodos para explicar una caída concreta: separa volumen, alcance por post e interacción y contrasta cada cambio que hiciste."
  - p: "¿Cuántos posts necesito para que el diagnóstico sirva?"
    r: "Cuantos más mejor, pero la regla de la skill es no sacar conclusiones de grupos con menos de 3 posts. Con menos, describe lo que ve y lo convierte en una prueba a ejecutar."
---

Esta skill responde a la pregunta de por qué ha bajado el alcance de tus posts en LinkedIn comparando las métricas de dos periodos con lo que publicaste en cada uno. Te devuelve hipótesis ordenadas por la evidencia que hay en tus propios datos y, para cada una, la prueba que la confirma o la descarta.

Compensa cuando notas que tus publicaciones llegan a menos gente o que ya casi nadie comenta, y en el equipo circulan tres teorías distintas sin que nadie haya mirado los números con calma.

## Para qué sirve

Una caída de alcance casi nunca tiene una sola causa evidente. Entre un periodo y otro suelen cambiar varias cosas a la vez: se publica menos, cambia el horario, se deja de responder comentarios, entran más posts con enlace, el equipo deja de compartir. Hecho a mano, lo normal es quedarse con la teoría más llamativa y empezar a cambiar cosas sin saber si eran el problema.

Hay errores que se repiten. Comparar sumas en lugar de medianas, de modo que un solo post que se disparó en el mes anterior fabrica una caída que no existe. Comparar periodos que no son equivalentes, como agosto contra septiembre. Mezclar posts promocionados con orgánicos. Y, sobre todo, culpar al algoritmo, que es la explicación que no se puede comprobar y que deja la conversación donde estaba.

Con un prompt suelto el resultado suele ser una lista de consejos genéricos sobre LinkedIn y alguna afirmación sobre lo que la plataforma premia o castiga, sin que nada de eso salga de tus datos.

## Cómo trabaja

El orden importa porque cada paso elimina ruido antes del siguiente.

Primero comprueba que la caída es real: periodos comparables, posts sin madurar fuera, el post atípico apartado y lo pagado en otra tabla. Si tras limpiar la diferencia es pequeña para el número de posts, te lo dice y no fabrica causas.

Después descompone la caída en tres posibilidades que piden respuestas distintas: publicaste menos, cada post llega a menos gente, o llega a la misma gente y reacciona menos. También mira si la caída es pareja en todos los posts o si lo que falta son los posts altos.

Con eso hecho, monta el inventario de cambios entre periodos (frecuencia, horario, formatos, temas, ganchos, enlaces, autor, rutina de comentarios) y tacha lo que no cambió, porque lo que no cambió no puede explicar nada. Para cada cambio que queda busca un control dentro del propio periodo reciente: si los posts que mantuvieron lo de antes también cayeron, ese cambio no es la causa.

Al final ordena las hipótesis por evidencia y por la parte de la caída que explicarían, y diseña una prueba por hipótesis con duración, métrica y criterio de decisión escrito antes de empezar.

Si después quieres saber qué formatos y temas funcionan en general, no solo qué ha cambiado, eso es el [análisis de rendimiento de posts de LinkedIn](/skills/analisis-rendimiento-posts-linkedin). Y si el diagnóstico apunta a que el problema es la rutina de interacción, el [plan de comentarios en LinkedIn](/skills/comentarios-estrategicos-linkedin) es el siguiente paso natural.

## Un ejemplo

```text
Usa la skill de diagnóstico de caída de alcance en LinkedIn.

Te paso dos exports de analítica de mi perfil, de seis
semanas cada uno: del 8 de septiembre al 19 de octubre y del
20 de octubre al 30 de noviembre. Vendo consultoría de
procesos a empresas industriales.

En el segundo periodo pasé de tres posts a la semana a dos,
dejé los carruseles porque me llevaban mucho tiempo y empecé
a poner el enlace del blog en el propio post. También dejé
de responder comentarios el mismo día. En septiembre
promocioné un post con dinero. Te pego el texto de todos.
```

Lo que devuelve es un veredicto sobre si la caída se sostiene tras apartar el post promocionado y los posts sin madurar, la tabla comparativa con medianas por post, el inventario de cambios con los que pueden y no pueden explicar la caída, las hipótesis con lo que hay a favor y en contra de cada una, y dos o tres pruebas de 3 a 4 semanas con qué cambiar, qué mantener y qué resultado decide.

## Cuándo no usarla

Si llevas pocas semanas publicando o tienes muy pocos posts por periodo, no hay base para comparar: la skill lo dirá, pero mejor esperar a tener más histórico.

Tampoco sirve para explicar una caída en campañas de pago: eso pide mirar segmentación, puja y creatividades, y es otro diagnóstico. Y no te va a confirmar qué ha cambiado dentro de LinkedIn: trabaja con lo que tú controlas y con lo que se ve en tus datos.

Si lo que buscas es organizar qué publicar a partir de ahora, el punto de partida es un [calendario editorial de LinkedIn](/skills/calendario-editorial-linkedin), idealmente después de entender qué ha pasado.
