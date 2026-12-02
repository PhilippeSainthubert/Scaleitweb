---
title: "Skill para automatizar un proceso de marketing con IA"
description: "Cómo automatizar un proceso de marketing con IA: una skill que convierte tus pasos manuales en un mapa con disparador, decisiones y qué se queda humano."
nombre: "Mapa de automatización de un proceso"
tema: agentes
pubDate: 2026-12-02
necesita:
  - "El proceso contado paso a paso, como se hace hoy"
  - "Quién hace cada paso y con qué herramienta"
  - "Cuánto tarda cada paso y cuántas veces al mes se ejecuta"
  - "Qué pone en marcha el proceso hoy"
  - "Qué herramientas hay contratadas y quién tiene permisos"
entrega: "El mapa de automatización del proceso: tabla paso a paso con su carga y su clasificación, el flujo con disparador, acciones y decisiones, los datos que viajan, el plan de fallos, qué se queda en manos de una persona y en qué fases se monta."
herramientas: ["Notas del proceso", "n8n", "Make", "Zapier"]
preguntas:
  - p: "¿Por dónde se empieza para automatizar un proceso de marketing?"
    r: "Por escribir el proceso tal como se hace hoy, con quién hace cada paso, cuánto tarda y cuántas veces al mes ocurre. Sin eso no hay forma de saber qué tramo compensa automatizar, y lo normal es acabar montando el paso vistoso en vez del que come horas."
  - p: "¿Qué partes de un proceso conviene dejar en manos de una persona?"
    r: "Las decisiones con consecuencias que alguien tendría que defender, la relación con el cliente y las excepciones. Y, durante las primeras semanas, cualquier cosa que salga hacia fuera: el flujo la prepara y una persona la aprueba hasta que haya histórico suficiente."
  - p: "¿Hace falta saber si va en n8n, Make o Zapier antes de usar la skill?"
    r: "No. La skill mapea el proceso y al final recomienda dónde montarlo, con dos alternativas. El mapa es el mismo en cualquiera de las tres: cambia quién lo mantiene y hasta dónde llega la lógica."
  - p: "¿Esta skill construye el flujo?"
    r: "No. Entrega el mapa: disparador, acciones, decisiones, datos, errores y fases. Montarlo es el paso siguiente, y lo hace una persona o un desarrollador con ese mapa delante."
---

Esta skill convierte la descripción paso a paso de un proceso manual de marketing o ventas en el mapa de automatización: qué lo dispara, qué acciones se ejecutan, qué decisiones se toman y con qué condición exacta, qué datos viajan y qué pasos se quedan en manos de una persona. Es el documento que necesitas delante antes de abrir n8n, Make o Zapier.

Compensa cuando hay un proceso que se repite cada semana, lo lleva alguien de cabeza y se nota que consume horas, pero nadie sabe decir qué parte de él se puede automatizar de verdad.

## Para qué sirve

El fallo habitual no es técnico, es de orden. Se empieza por la herramienta, se montan tres cajas conectadas y, al segundo día, aparece el caso que no estaba previsto: el contacto ya existía, falta el email, la empresa está escrita de otra forma. El flujo no se para, que sería lo bueno, sino que sigue y deja registros duplicados o correos mal enviados.

Cuando se hace con un prompt suelto pasan tres cosas. La primera es que se mapea la versión ordenada del proceso, la que uno cuenta cuando le preguntan, no la real con sus esperas y sus excepciones. La segunda es que las decisiones se escriben como intuiciones ("si el lead es bueno") en vez de como condiciones comprobables, así que nadie puede montarlas. Y la tercera es que no se decide qué se queda humano, de modo que o se automatiza todo y hay que deshacerlo, o no se automatiza nada.

También se automatiza lo que no toca. Hay pasos que se repiten mucho pero que cambian cada semana, y hay pasos lentos que ocurren una vez al mes. Sobre qué conviene darle a una máquina y qué no, está [qué procesos conviene dar a un agente de IA](/blog/que-procesos-dar-a-un-agente).

## Cómo trabaja

Primero reconstruye el proceso como ocurre, con las esperas y las excepciones que nadie cuenta, porque el mapa de la versión ideal produce un flujo que se rompe el primer día.

Después mide: minutos por ejecuciones al mes, para cada paso. Ese número es el que decide por dónde empezar, y suele desmontar la intuición del equipo, porque la frecuencia pesa más que la duración.

Luego clasifica cada paso en tres cubos: regla fija, criterio (ahí entra un modelo de lenguaje, asumiendo que a veces se equivoca) y persona. Esta separación es la que evita el error de meter IA donde basta una condición, que sale más caro y deja de ser predecible.

Con eso ya monta el flujo: disparador con su condición de entrada, acciones en orden, decisiones escritas con su rama de sí, su rama de no y su rama de "ese dato no está", que es la que todo el mundo olvida. Añade la clave única con la que se identifica cada caso, para que ejecutar dos veces no duplique nada, y el plan de fallos, para que nada falle en silencio.

Termina por donde hay que terminar: qué controles humanos se quedan, con qué criterio concreto se podrán quitar, dónde montarlo y en qué fases, empezando por el tramo más repetitivo con una persona aprobando al final.

## Un ejemplo

```text
Usa la skill de mapa de automatización de un proceso.

Nuestro proceso de leads de formulario: llega un aviso al
correo, Marta mira la web de la empresa para ver si encaja
con lo que vendemos, busca al contacto en LinkedIn, lo mete
a mano en el CRM, le asigna comercial según el país y le
manda un primer email con una plantilla que adapta un poco.
Si no encaja, lo descarta sin más.

Entran unos 60 al mes y tarda unos 12 minutos en cada uno.
Tenemos HubSpot y una cuenta de Make sin usar.
```

Lo que devuelve es la tabla del proceso con la carga de cada paso y su clasificación, el flujo escrito con el disparador y las decisiones convertidas en condiciones, la tabla de campos con la clave para no duplicar contactos, el plan de qué hacer cuando falte un dato, qué se queda en manos de Marta y el primer tramo a montar.

## Cuándo no usarla

No construye el flujo ni escribe la configuración de ninguna herramienta: entrega el mapa para que lo monte alguien. Si lo que te falta es decidir entre plataforma visual y código, lo trata [n8n, Make o código](/blog/n8n-make-o-codigo).

Tampoco sirve si el proceso no está estabilizado. Si cada semana se hace de una forma, primero hay que escribir cómo se hace y mantenerlo un mes; automatizar algo que cambia solo fija el desorden.

Y no justifica la inversión. El mapa te dice cuánta carga mensual hay y qué tramo se puede quitar de encima, pero si compensa montarlo y mantenerlo es otra cuenta, la de [medir si un agente de IA te ahorra dinero](/blog/medir-retorno-agente-de-ia).
