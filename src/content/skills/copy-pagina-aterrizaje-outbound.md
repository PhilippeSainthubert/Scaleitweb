---
title: "Landing page para campaña de email en frío: skill de outbound"
description: "Skill que escribe la página a la que llevan los enlaces de tu secuencia en frío B2B: promesa del email, prueba, objeciones, agenda y medición por paso."
nombre: "Página de aterrizaje para tráfico de outbound"
tema: outbound
pubDate: 2026-12-18
necesita:
  - "El copy de la secuencia, email a email, con dónde va el enlace"
  - "El segmento y por qué recibe la campaña"
  - "Qué vendes y qué pasa en la reunión que pides"
  - "La prueba real que puedes enseñar"
  - "Las respuestas y objeciones que ya han llegado, si las hay"
entrega: "El texto completo de la página bloque a bloque, con dos variantes del primer pantallazo, la tabla de continuidad entre emails y página, el mapa de objeciones, la configuración de la agenda y el etiquetado para medir reuniones por paso y segmento."
herramientas: ["copy de la secuencia", "agenda online", "analítica web"]
preguntas:
  - p: "¿Hace falta una landing en una campaña de email en frío?"
    r: "No siempre. Si el enlace va después de una respuesta positiva, basta con la agenda y dos líneas de contexto. La página compensa cuando el enlace aparece en el primer email o en un seguimiento y la persona necesita resolver dudas antes de aceptar una reunión con alguien que no conoce."
  - p: "¿Puedo llevar los enlaces de la secuencia a la home?"
    r: "La home está escrita para quien ya te conoce y tiene menú, blog y muchas salidas. Quien viene de un email en frío espera que la página siga la conversación del mensaje, con las mismas palabras y una sola acción. La skill escribe una página sin menú ni enlaces al blog, con una sola acción principal y la respuesta al email como alternativa."
  - p: "¿Hay que hacer una página por cada empresa de la lista?"
    r: "Casi nunca. La skill propone una variante por segmento solo cuando cambia el problema, el vocabulario o la prueba que convence. Personalizar con el nombre de la empresa o de la persona tiene riesgos de privacidad y queda raro cuando falla."
  - p: "¿Cómo sé qué email de la secuencia trae las reuniones?"
    r: "Etiquetando el enlace de cada paso y cada segmento por separado y midiendo reuniones agendadas y celebradas, no visitas. La skill deja el esquema de etiquetado hecho y avisa de que parte de los clics de email en frío pueden ser de filtros de seguridad."
---

Esta skill escribe la landing page de una campaña de email en frío: la página que abre quien pincha el enlace de tu secuencia de outbound, partiendo del copy de los emails y del segmento al que se envía. Lo que decide si esa visita acaba en reunión no es el diseño, sino que la página continúe la conversación del email con sus mismas palabras y resuelva las dudas que alguien tiene antes de dar media hora a un desconocido.

Devuelve el texto completo bloque a bloque, la tabla que comprueba que cada promesa del email está en la página, las objeciones respondidas, la agenda con sus preguntas previas y el etiquetado para saber qué paso de la secuencia trae reuniones.

## Para qué sirve

Quien llega desde un email en frío está en un sitio raro. No te buscaba, como el tráfico de buscador, pero tampoco te ha visto de pasada, como el de un anuncio: ha leído un mensaje que parecía escrito para él. Si la página que abre es la home corporativa, con otro tono y otro problema, la sensación de conversación se rompe y se va.

Hecho a mano suele fallar por los mismos sitios. Los enlaces de toda la secuencia llevan a la misma página, aunque el primer email y el tercero pidan cosas distintas. El titular no recoge lo que prometía el email. La prueba es la de siempre, logotipos de otro sector que no dicen nada a este segmento. No se explica qué pasa en la reunión, que es justo lo que frena a la mayoría. Y la medición cuenta visitas, sin saber de qué email vienen ni si acabaron en una reunión celebrada.

Con un prompt suelto sale una landing correcta y genérica, con beneficios en lista, un testimonio inventado y ninguna relación con el email concreto que trae a la gente.

## Cómo trabaja

Empieza por mirar en qué email va el enlace, porque eso decide qué puede pedir la página. En el primer contacto la persona sabe muy poco y conviene explicar el problema y ofrecer algo de menor compromiso; en un seguimiento se va a la reunión; tras una respuesta positiva, a veces no hace falta página y la skill lo dice.

Después saca el inventario literal de la secuencia: el problema que nombra, la cifra o el caso que cita y el verbo de la petición. Es el contrato contra el que se escribe el primer pantallazo. Decide si hace falta una variante por segmento y solo entonces escribe: titular, subtítulo, prueba y botón con las mismas palabras del email.

Luego asigna cada bloque de prueba a una duda concreta del segmento y responde las objeciones, empezando por las que ya han llegado como respuesta. Incluye quién firma la secuencia, porque en outbound la persona importa tanto como la empresa. Al final deja la agenda, una salida para quien prefiere contestar al email y el etiquetado por paso y segmento.

Si la secuencia en sí tiene problemas, como enlaces en todos los emails o promesas que la empresa no puede sostener, los señala aparte. Para revisar el riesgo de los enlaces en la entrega, encaja leer [por qué los emails fríos acaban en spam](/blog/entregabilidad-email-frio).

## Un ejemplo

```text
Usa la skill de página de aterrizaje para outbound.

Vendemos un servicio de externalización de nóminas a
empresas industriales de 50 a 300 empleados en España.
La lista son responsables de RR. HH. de empresas que
han publicado ofertas de técnico de nóminas.

Te pego la secuencia de cuatro emails. El enlace va en
el segundo y en el cuarto. La reunión es de 20 minutos
con un consultor y revisamos cómo cierran la nómina hoy.

Tenemos dos clientes del sector que podemos nombrar y
un caso con antes y después. Te pego también las tres
respuestas negativas que han llegado.
```

Lo que devuelve es un veredicto corto sobre el papel de la página, la tabla de continuidad con cada promesa de los emails y dónde la recoge la página, el texto completo con dos variantes del primer pantallazo, el mapa de objeciones marcando cuáles vienen de respuestas reales y cuáles son suposición, la configuración de la agenda y el esquema de etiquetado. Donde falta prueba, deja el hueco marcado en lugar de rellenarlo.

## Cuándo no usarla

No escribe la secuencia. Si todavía no tienes los emails, empieza por [diseñar la secuencia multicanal en frío](/skills/secuencia-multicanal-frio) y vuelve después con el copy cerrado.

No arregla una campaña con mala lista o mal mensaje. Si casi nadie pincha o las respuestas son de gente que no encaja, la página no es el problema; antes conviene [analizar las métricas de la campaña](/skills/metricas-campana-outbound) por paso y segmento.

Y no es para tráfico de anuncios ni para la web general. Quien llega de un anuncio viene con menos contexto y otra expectativa, y la página se escribe de otra forma.
