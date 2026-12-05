---
title: "Flujo automatizado para una demo no completada: la skill"
description: "Cómo montar el flujo de email para formularios a medias, pruebas sin activar y demos sin celebrar: una skill que define señal, tiempos y mensajes."
nombre: "Flujo de formularios y demos sin cerrar"
tema: email
pubDate: 2026-12-05
necesita:
  - "El embudo paso a paso y dónde se cae la gente"
  - "Qué datos tienes en el momento del abandono"
  - "Volumen aproximado por punto de abandono"
  - "Las herramientas de formulario, agenda, CRM y envío"
  - "Qué puede hacer ventas y en cuánto tiempo"
entrega: "El flujo completo de recuperación: inventario de puntos de abandono, tabla de disparadores con sus exclusiones, mapa de mensajes con tiempos, los textos redactados, las reglas de parada y supresión, y los arreglos de fricción que hay que hacer antes."
herramientas: ["HubSpot", "Calendly", "Customer.io"]
preguntas:
  - p: "¿Cuánto hay que esperar para escribir a alguien que no completó una demo?"
    r: "Menos de lo que se suele esperar. En un formulario a medias o una reserva sin cerrar el aviso va el mismo día, mientras la persona recuerda qué estaba haciendo. En un no presentado, también el mismo día y con el enlace para reagendar."
  - p: "¿Puedo escribir a quien empezó el formulario y no lo envió?"
    r: "Solo si tienes un email identificable que te dejó esa persona y un consentimiento que puedas demostrar. La skill no decide eso por ti: te pide que confirmes qué guarda tu herramienta y qué dice tu aviso de privacidad antes de usar esos datos."
  - p: "¿Cuántos emails debe tener el flujo?"
    r: "De uno a tres por abandono, nunca más. La intención se enfría rápido y lo que queda después es ruido. Si el contacto vuelve al embudo, el flujo se para en ese momento."
  - p: "¿Sirve si todavía no tengo eventos ni integraciones montadas?"
    r: "Sirve para diseñarlo, pero la skill no da por hecho que el disparador existe. Si la señal no está, la marca como requisito previo y deja ese flujo bloqueado hasta que se pueda detectar el abandono de verdad."
---

Esta skill monta el flujo automatizado para los contactos que empezaron algo contigo y no lo terminaron: un formulario a medias, una prueba gratuita que nunca se activó, una reserva de demo que se quedó en la página de la agenda o una reunión a la que nadie se presentó. Devuelve qué señal dispara cada aviso, cuánto se espera, qué dice cada mensaje y cuándo se para todo.

Compensa cuando ya hay tráfico suficiente para que el goteo de abandonos sea un número con el que se pueda trabajar, y cuando esos contactos hoy simplemente desaparecen sin que nadie vuelva a tocarlos.

## Para qué sirve

Son los contactos más calientes que tienes y los peor atendidos. Alguien que abrió tu agenda y no cerró hueco quería hablar contigo hace diez minutos. Alguien que no se presentó a la reunión no es un desinteresado: la mayoría de las veces se le cruzó algo y le da apuro escribir. Si nadie hace nada, ese contacto no vuelve, y encima no aparece en ningún informe porque nunca llegó a ser un lead.

Hecho a mano, lo normal es que no se haga. Los no presentados se quedan en el calendario con el hueco en gris, las pruebas sin activar se miran una vez al trimestre y los formularios a medias no se miran nunca. Y cuando se intenta montar algo, suele fallar por el otro lado: se diseñan cinco emails sobre un evento que no existe en el CRM, o se dispara con un dato poco fiable y acaba recibiendo el aviso de "te dejaste algo a medias" gente que ya había comprado.

Con un prompt suelto salen tres emails correctos de carrito abandonado de ecommerce, con su descuento y su urgencia, que en una venta B2B con comité de compra no pegan ni con cola. Lo que falta siempre es lo de antes: qué abandono se puede detectar de verdad, cuál es fricción del formulario y cuál es falta de intención, y qué pasa cuando a ese mismo contacto le está escribiendo ya otro flujo.

## Cómo trabaja

Primero separa los tres abandonos, porque no son el mismo problema: proceso a medias, registro sin activar y reunión sin celebrar. Cada uno tiene su señal, su urgencia y su mensaje.

Después comprueba que la señal existe. Escribe el disparador como "ocurrió X y no ocurrió Y en N tiempo" y te hace confirmar que ese evento, ese estado de la agenda o ese campo del producto están y llegan al sitio. Lo que no existe no se da por hecho: se queda como requisito previo. Y repasa los falsos positivos que queman la lista, desde el duplicado con otro email hasta la reunión que sí se celebró y nadie marcó.

Luego mira la caída por paso antes de escribir nada, porque si la mitad de la gente se cae en el mismo campo eso no se arregla con un email. De ahí salen dos entregables en paralelo: los arreglos de fricción y el flujo. Solo entonces fija las ventanas de tiempo, ancladas al calor de la intención, redacta de uno a tres mensajes por abandono, y cierra con lo que casi nadie escribe: las reglas de prioridad entre flujos para que nadie reciba cuatro automatismos el mismo martes.

## Un ejemplo

```text
Usa la skill de flujo de formularios y demos sin cerrar.

Vendemos un software de gestión de flotas a empresas de transporte
de 20 a 200 vehículos. La acción que queremos es la demo con un
comercial.

El embudo: landing, formulario de 7 campos, y al enviarlo se abre
la página de agenda para elegir hueco.

Dónde se cae: unas 120 personas al mes empiezan el formulario y
lo envían 45. De esas 45, reservan hueco 28. Y de las 28 reuniones,
se presentan unas 20.

Datos en el abandono: el formulario pide el email en el campo 2,
pero solo se guarda al enviar. De la agenda sí tenemos email.

Herramientas: formularios y CRM en HubSpot, agenda con Calendly,
envíos con Customer.io. No sé qué eventos están montados.

Ventas: dos comerciales, pueden llamar a unos 10 contactos al día.
```

Lo que devuelve es el inventario de puntos de abandono con cuáles tienen señal fiable y cuáles no, la tabla de disparadores con sus exclusiones y lo que falta implantar, el mapa de mensajes con su momento y su salida, los textos redactados, las reglas de supresión frente a los demás envíos y la lista de arreglos de fricción ordenada por esfuerzo.

## Cuándo no usarla

No sustituye al arreglo del formulario. Si la caída se concentra en un paso concreto, lo que toca es [optimizar el formulario de captación](/skills/optimizar-formulario-captacion), y el flujo recupera solo lo que quede después.

No vale para escribir a quien nunca te dejó sus datos. Eso es contacto en frío y va por otro camino, con otras reglas de volumen y de [entregabilidad](/blog/entregabilidad-email-frio).

Tampoco es un diagnóstico del embudo entero. Si lo que quieres es saber en qué escalón se pierde más valor antes de decidir dónde intervenir, eso lo hace el [mapa de fugas del embudo](/skills/embudo-conversion-fugas), y conviene hacerlo primero.

Y con muy poco volumen, mejor una persona que un flujo: si se caen tres demos al mes, que las llame alguien. Automatiza el aviso, no el mensaje.
