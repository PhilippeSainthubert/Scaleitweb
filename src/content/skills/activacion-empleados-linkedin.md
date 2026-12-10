---
title: "Cómo activar a los empleados en LinkedIn: skill de plan por persona"
description: "Skill que convierte los temas de tu empresa y los perfiles del equipo en un plan de LinkedIn por empleado, con calendario, posts base y reglas."
nombre: "Activación de empleados en LinkedIn"
tema: influencers
pubDate: 2026-12-10
necesita:
  - "Qué vende la empresa y a quién"
  - "De tres a seis temas que la empresa quiere trabajar"
  - "Rol, día a día y perfil de cada persona que participa"
  - "Tiempo semanal que puede dedicar cada una"
  - "Qué no se puede contar"
entrega: "Una ficha y un ritmo por persona, la matriz de temas, el calendario cruzado de seis semanas, las publicaciones base de las dos primeras con huecos para la experiencia propia y las reglas de participación del equipo."
herramientas: ["LinkedIn", "Calendario de contenidos"]
preguntas:
  - p: "¿Cuántas veces a la semana debería publicar cada empleado en LinkedIn?"
    r: "Las que pueda sostener seis semanas seguidas. La skill calcula el ritmo con el tiempo que cada persona dice tener, y en el arranque nunca pasa de dos posts semanales. Para quien tiene poco tiempo, un post cada dos semanas y comentarios a compañeros."
  - p: "¿La skill escribe los posts de los empleados?"
    r: "Escribe publicaciones base con huecos entre corchetes que solo la persona puede rellenar: su ejemplo, lo que hizo, el dato que puede dar. No inventa anécdotas ni cifras, porque un post que se puede publicar sin tocar suena a la empresa con otra firma."
  - p: "¿En qué se diferencia de montar un programa de employee advocacy?"
    r: "El programa fija objetivos, niveles, política y métricas de adopción. Esta skill trabaja después, con personas concretas: qué tema lleva cada una, cuándo publica, con qué base y quién comenta a quién."
---

Para activar a los empleados en LinkedIn hace falta algo más concreto que pedirles que publiquen: cada persona necesita saber qué temas le tocan, cuándo y con qué punto de partida. Esta skill cruza los temas de tu empresa con los perfiles reales del equipo y entrega un plan por empleado, con calendario de seis semanas, publicaciones base y reglas de participación entre compañeros.

Compensa cuando ya tienes a varias personas dispuestas a publicar y temas claros, pero cada una se queda delante de la página en blanco, o cuando las pocas que publican acaban hablando de lo mismo la misma semana.

## Para qué sirve

El problema habitual no es la voluntad, es que el encargo es demasiado vago. "Publicad más sobre lo que hacemos" deja a cada persona decidiendo sola qué contar, y casi todas eligen lo mismo: la noticia de la empresa de esa semana. El resultado son cinco perfiles con el mismo tema en tres días, que la misma red ve seguidos y lee como lo que es.

Hecho a mano, quien coordina suele asignar temas por cargo. Pero dos personas con el mismo cargo pueden saber cosas muy distintas, y un tema asignado a quien no lo vive produce un post que no aguanta la primera pregunta en comentarios.

Con un prompt suelto, el fallo es el contrario: posts terminados, redondos y publicables sin tocar. Parecen un ahorro, pero suenan igual en todos los perfiles, no tienen nada que la persona haya visto y a veces le atribuyen experiencias que no ha tenido. Además, nadie decide el ritmo, y el plan se cae en la cuarta semana.

## Cómo trabaja

Empieza por las personas, no por el calendario. Para cada participante saca lo que sabe de primera mano, a quién le habla su red y cómo escribe. Después cruza los temas de la empresa con esas fichas en una matriz de 0 a 2: cada persona recibe los temas que puede defender con ejemplos propios, y los temas que nadie puede contar con credibilidad quedan señalados en lugar de repartirse a la fuerza.

Con eso calcula el ritmo de cada uno a partir del tiempo que dice tener, no del que le gustaría tener. Solo entonces monta el calendario cruzado, con la regla de que dos personas no tocan el mismo tema el mismo día. El orden importa: si el calendario va primero, se rellena con quien esté libre y no con quien tiene algo que decir.

Las publicaciones base de las dos primeras semanas llevan huecos entre corchetes para la experiencia propia, y el plan se cierra con las reglas de participación: quién comenta a quién y cómo, quién revisa y en qué plazo, y qué no se hace, como pedir reacciones en masa por el chat interno.

Si aún no tienes las reglas generales ni los objetivos del programa, empieza por el [programa de employee advocacy](/skills/employee-advocacy-linkedin) y usa esta skill después. Y si quieres que las publicaciones base suenen a cada persona desde el primer día, saca antes su guía con la skill de [voz y estilo para LinkedIn](/skills/voz-y-estilo-linkedin).

## Un ejemplo

```text
Usa la skill de activación de empleados en LinkedIn.

Somos una consultora de software de gestión para despachos
de abogados y asesorías en España.

Temas de la empresa: digitalizar sin parar el despacho,
errores al migrar datos, cumplimiento y seguridad,
cómo elegir proveedor.

Participan:
- Laura, jefa de proyectos de implantación. 1 hora a la semana.
- Marcos, comercial. 30 minutos. Pego su perfil abajo.
- Inés, soporte. Dice que tiene "poco tiempo".
- El socio fundador, quiere 2 posts por semana.

No podemos nombrar despachos clientes ni dar cifras de facturación.
Adjunto tres artículos del blog y un webinar de octubre.
```

Devuelve una ficha por persona con su tema fuerte y su ritmo, la matriz de temas con "cómo elegir proveedor" repartido entre comercial y fundador desde ángulos distintos, y el calendario de seis semanas sin coincidencias de tema. Probablemente avisará de que el ritmo del fundador es alto para el arranque si no ha dicho cuánto tiempo tiene, y de que el tiempo de Inés es una suposición. Cierra con las bases de las dos primeras semanas, con huecos del tipo `[un error de migración que hayas visto sin nombrar al despacho]`, y las reglas de participación.

## Cuándo no usarla

Si nadie se ha ofrecido a publicar, no la uses: un plan bien hecho no arregla la falta de ganas, y los posts por obligación se notan. Tampoco sirve si la empresa no permite contar nada del trabajo real, porque los huecos para la experiencia propia se quedan vacíos.

No sustituye a una política de redes sociales ni a una revisión legal en sectores regulados. No mide resultados ni promete alcance: ordena quién dice qué y cuándo. Y si lo que buscas es que un post concreto de un empleado llegue a más gente pagando, eso es [promocionar la publicación de un empleado en LinkedIn Ads](/blog/promocionar-publicacion-de-un-empleado-linkedin-ads).
