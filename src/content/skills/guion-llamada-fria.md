---
title: "Guion de llamada en frío B2B: la skill con buzón de voz"
description: "Guion de llamada en frío B2B: una skill que escribe apertura, permiso, preguntas de diagnóstico, cierre a reunión, respuestas a los cortes y buzón."
nombre: "Guion de llamada en frío y buzón de voz"
tema: outbound
pubDate: 2026-12-09
necesita:
  - "A quién llamas: cargo, sector, tamaño y país"
  - "Qué vendes y a qué sustituye"
  - "El motivo por el que llamas a esa lista ahora"
  - "Qué pides al final: reunión de cuántos minutos"
  - "Las frases con las que te cortan, si las tienes"
entrega: "Un guion de llamada en frío por bloques con el texto literal y su tiempo, el árbol de la conversación, la tabla de cortes con su respuesta, dos mensajes de buzón de voz y el email de refuerzo."
herramientas: ["Notas de ICP", "Objeciones y cortes recogidos", "Notas o grabaciones de llamadas anteriores"]
preguntas:
  - p: "¿Sirve si llamo yo mismo y no tengo equipo comercial?"
    r: "Sí, y conviene decírselo: la skill pregunta quién llama porque un fundador puede decir cosas que un comercial contratado no, y el tono cambia. El guion que sale es más corto y se apoya más en tu criterio que en una presentación de empresa."
  - p: "¿No se nota que estoy leyendo un guion?"
    r: "Se nota si lo escribes para leer. Por eso el último paso es cronometrarlo en voz alta, bajar las frases a doce o quince palabras y marcar las que no dirías nunca hablando. El guion está para que no improvises la apertura ni el cierre, no para recitarlo entero."
  - p: "¿Qué diferencia hay entre un corte y una objeción?"
    r: "El corte es un reflejo y llega antes de saber de qué va la llamada: \"estoy reunido\", \"mándame un email\". La objeción llega cuando ya te ha escuchado y tiene contenido. Esta skill cubre los cortes de los primeros treinta segundos; las objeciones de una oportunidad abierta son otro trabajo."
  - p: "¿De verdad sirve de algo dejar mensajes en el buzón?"
    r: "No para que te devuelvan la llamada, que es lo que casi nunca pasa. Sirve para que tu nombre resulte reconocible en el email que mandas después y en el siguiente intento, y por eso la skill escribe los dos con el mismo motivo y las mismas palabras."
---

Esta skill escribe un guion de llamada en frío B2B completo y listo para usar: apertura de diez segundos, petición de permiso, el puente al motivo, dos preguntas de diagnóstico, el cierre hacia la reunión, las respuestas a los cortes que te van a soltar para colgar y dos mensajes de buzón de voz con su email de refuerzo. Todo redactado palabra por palabra, con el tiempo de cada bloque.

Compensa cuando vas a atacar una lista nueva, cuando entra alguien al equipo y no quieres que improvise los primeros segundos, o cuando llamas y notas que la conversación se muere siempre en el mismo punto.

## Para qué sirve

Una llamada en frío se decide en los diez primeros segundos, y es justo la parte que nadie prepara. Lo habitual es tener claro el pitch de producto y no tener ni una frase pensada para el momento en el que alguien descuelga sin esperarte y quiere saber en dos segundos si esto le sirve o le está robando la mañana.

Hecho a mano pasan tres cosas. La primera, que la apertura se convierte en una presentación de empresa de cuarenta segundos y el prospecto deja de escuchar antes de la primera pregunta. La segunda, que los cortes se improvisan: a "mándame un email" se contesta "vale, perfecto", y ese email no lo abre nadie porque no lleva nada dentro. La tercera, que el buzón de voz se graba sobre la marcha, con un pitch acelerado y el teléfono dicho una sola vez y deprisa.

Con un prompt suelto sale un script de manual, con sus "espero que estés teniendo un buen día" y su propuesta de valor genérica. No tiene tu motivo para llamar, no tiene tus cortes reales y no te dice en qué momento conviene colgar.

## Cómo trabaja

Empieza por el motivo, no por la frase de apertura, y lo clasifica en tres niveles: una señal fechada de esa cuenta, un patrón del segmento que has visto en tus clientes, o una simple hipótesis de lo que preocupa a ese cargo. Ese nivel decide cómo se pide el permiso y, si solo hay hipótesis, la skill lo dice en lugar de inventarse un "he visto que estáis...".

Después monta la llamada por bloques con su tiempo: quién eres, por qué le llamas a él, permiso, y solo entonces el problema, nunca el producto. El diagnóstico se queda en dos o tres preguntas abiertas, porque una llamada en frío no es un discovery y el presupuesto o el proceso de compra se preguntan en la reunión.

La parte que más cambia el resultado es la tabla de cortes: cada corte literal con su respuesta en tres piezas, un máximo de dos intentos y el criterio de cuándo cerrar bien y colgar. Y al final, el cronómetro: se lee en voz alta, se recortan las frases que nadie diría hablando y se fija qué mirar por lotes de llamadas, no llamada a llamada.

## Un ejemplo

```text
Usa la skill de guion de llamada en frío y buzón de voz.

Llamo a responsables de logística de empresas de
distribución alimentaria de 50 a 300 empleados en España.

Vendemos software de planificación de rutas. Hoy lo hacen
con hojas de cálculo y la cabeza del jefe de tráfico.

El motivo: filtro empresas que han publicado ofertas de
conductor en las últimas tres semanas, porque suele ir
con una ampliación de flota o de zona.

Pido una reunión de 20 minutos conmigo para ver cómo
cuadran las rutas hoy.

Llamo yo, que soy el fundador, unas dos horas al día.

Lo que más me dicen: "mándame un email", "ya tenemos
un sistema" y "ahora estoy liado".
```

Lo que devuelve es la ficha de la llamada, el guion bloque a bloque con sus segundos, el árbol con las bifurcaciones más frecuentes, la tabla de cortes con la respuesta de cada uno, los dos mensajes de buzón, el email de refuerzo y qué mirar cada cincuenta llamadas para saber si falla la apertura o falla la lista.

## Cuándo no usarla

No arregla una lista mala. Si llamas a gente que no tiene el problema, el mejor guion del mundo solo consigue que te digan que no más rápido. Eso se resuelve antes, construyendo la [lista de cuentas objetivo](/skills/lista-cuentas-objetivo).

No es un guion de discovery. Cuando ya hay una reunión agendada y toca calificar en serio, el trabajo es otro y está en el [guion de discovery consultivo](/skills/guion-discovery-consultivo).

No cubre las objeciones de una oportunidad abierta. "Es caro" después de una demo no es un corte de llamada fría, y se trabaja con las [respuestas a objeciones de venta](/skills/manejo-objeciones-ventas).

Y no promete reuniones. Un guion bien montado mejora lo que pasa en los primeros treinta segundos; cuántas veces descuelgan y cuántas aceptan depende de la lista, del canal y de la insistencia.
