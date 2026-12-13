---
title: "Plan de posts de LinkedIn para lanzar un producto: skill"
description: "Skill que convierte la ficha y la fecha de tu lanzamiento B2B en una serie de posts de LinkedIn de antes, del día y de después, con ángulo y CTA distintos."
nombre: "Serie de posts para lanzar un producto o servicio"
tema: linkedin
pubDate: 2026-12-13
necesita:
  - "La ficha del producto o servicio"
  - "La fecha de lanzamiento y la de hoy"
  - "La acción que quieres conseguir"
  - "Quién publica y con qué ritmo"
  - "Pruebas, objeciones y tu calendario, si los tienes"
entrega: "Una serie de posts de LinkedIn anclada a la fecha de lanzamiento: calendario con fase, voz, ángulo y llamada a la acción de cada post, todos los textos redactados y qué medir en cada fase."
herramientas: ["Ficha de producto o servicio", "Fechas de lanzamiento", "Calendario propio"]
preguntas:
  - p: "¿Cuántos posts hay que publicar para lanzar un producto en LinkedIn?"
    r: "Depende del tiempo hasta la fecha y de lo que el autor puede sostener. La skill propone de siete a diez posts si quedan entre dos y cuatro semanas, una versión corta si queda menos de una, y si quedan más de cuatro semanas empieza igualmente tres semanas antes de la fecha, porque lo publicado antes se olvida."
  - p: "¿Qué se publica antes del lanzamiento si todavía no se puede enseñar el producto?"
    r: "El problema del cliente, la opinión que justifica el producto y lo que habéis aprendido construyéndolo. La skill no adelanta nada que marques como confidencial."
  - p: "¿Por qué cada post lleva una llamada a la acción distinta?"
    r: "Porque pedir la demo en todos los posts cansa y quien aún no conoce el problema no está listo para pedirla. La skill ordena las peticiones de menos a más compromiso y comprueba que no se repitan dos seguidas."
---

Un plan de posts de LinkedIn para lanzar un producto no es un anuncio y un recordatorio: es una serie con posts de antes, del día y de después, donde cada uno hace un trabajo distinto y pide una cosa distinta. Esta skill toma la ficha de tu producto o servicio B2B y su fecha de lanzamiento, y devuelve esa serie con el calendario, quién publica cada post, el ángulo, la llamada a la acción y todos los textos redactados.

Compensa cuando lanzas algo con novedad real y LinkedIn es donde está tu cliente, y sobre todo cuando quieres que el lanzamiento siga dando conversaciones después del primer día.

## Para qué sirve

Los lanzamientos en LinkedIn suelen fallar de la misma forma. Todo el trabajo va al post del día, que abre con "estamos encantados de anunciar" y habla del producto en vez de del cliente. Antes no hay nada que prepare el terreno, así que el anuncio llega a una red que no sabe qué problema resuelve. Y después, silencio: justo cuando empiezan las preguntas, que es cuando la gente decide si pide una demo.

Con un prompt suelto pasa otra cosa: te devuelve ocho posts correctos que dicen lo mismo con palabras distintas, todos con "pide tu demo" al final. Ninguno sabe qué hizo el anterior ni qué tiene que hacer el siguiente, y nadie ha mirado si el autor puede publicar a ese ritmo.

## Cómo trabaja

Primero cierra la frase del lanzamiento: qué puede hacer ahora el cliente que antes no podía. Si la novedad no da para una serie, lo dice y propone una versión corta en vez de rellenar.

Después fija la fecha como día D y expresa todo en días relativos, para que el plan aguante si la fecha se mueve. Calcula cuántos posts caben según el tiempo que queda y el ritmo real de cada voz, y quita las semanas que tu calendario ya tiene ocupadas.

Con eso reparte los posts por fases. Los previos hablan del problema, de la tesis y de lo que habéis aprendido. El día D va el anuncio, con para quién es y para quién no. Los posteriores enseñan un caso de uso, responden las preguntas que han llegado y, si hay permiso, cuentan el primer cliente.

Las llamadas a la acción se ordenan como una escalera: opinar, pedir aviso, probar o pedir demo, contar la experiencia. La skill comprueba con una matriz que ningún par de posts comparte ángulo y petición. Solo entonces redacta, porque escribir antes de saber qué trabajo tiene cada post es lo que produce ocho anuncios iguales. Si quieres afinar las primeras líneas, la skill de [ganchos para posts de LinkedIn](/skills/ganchos-post-linkedin) genera alternativas para cualquiera de ellos.

## Un ejemplo

```text
Usa la skill de serie de posts para lanzar un producto.

Lanzamos un módulo de conciliación bancaria automática para
nuestro software de facturación. Es para responsables
financieros de pymes de 20 a 200 empleados que hoy concilian
a mano en Excel.

Fecha de lanzamiento: 9 de febrero de 2027. Hoy es 13 de enero.
Objetivo: demos con empresas que ya usan nuestra facturación.
Publican: la CEO (dos veces por semana), la página de empresa
y el responsable de producto (casi nunca).

Tenemos tres clientes en beta, uno ha dado permiso para citarle.
No podemos decir el precio hasta el día del lanzamiento.
Semana del 26 de enero: feria del sector, ya hay posts previstos.
```

Devuelve un resumen con la frase del lanzamiento, la fecha D, el número de posts y el riesgo principal (en este caso, que el responsable de producto apenas publica). Luego el calendario en tabla con día relativo, fase, voz, formato, ángulo, trabajo y llamada a la acción de cada post, todos los textos redactados, la matriz de control, la señal a medir en cada fase y la lista de supuestos y de lo que conviene comprobar en tu cuenta. El precio no aparece en ningún post previo.

## Cuándo no usarla

No decide a qué segmento lanzar, ni el posicionamiento, ni el reparto entre canales. Para eso está el [plan de go to market para un lanzamiento](/skills/plan-go-to-market-lanzamiento), y esta skill puede usarlo después como punto de partida.

No escribe los emails del lanzamiento. Si también avisas por correo, la skill de [campaña de email para un lanzamiento](/skills/email-lanzamiento-producto) monta esa parte, y conviene cruzar los dos calendarios para no duplicar avisos el mismo día.

No sirve para promocionar un webinar o un evento, que tiene su propia lógica de inscripción y recordatorios. Tampoco monta campañas de pago ni promete alcance, demos o ventas: entrega la serie y los textos, y el resultado depende de tu red, de la novedad que lances y de que el plan se publique en las fechas previstas.
