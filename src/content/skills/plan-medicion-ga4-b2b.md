---
title: "Plan de medición GA4: plantilla en forma de skill para B2B"
description: "Cómo montar un plan de medición de GA4 en B2B: una skill que convierte tu funnel en eventos, parámetros, eventos clave y reparto de implementación."
nombre: "Plan de medición GA4 para B2B"
tema: analitica
pubDate: 2026-12-01
necesita:
  - "Qué vendéis, a quién y cómo se cierra la venta"
  - "El funnel en texto, con los nombres internos de cada etapa"
  - "Qué páginas y qué acciones hay en el sitio (formularios, reuniones, descargas)"
  - "Las preguntas de negocio que hoy no puedes responder"
  - "Qué está montado ya: GA4, Google Tag Manager, CRM y quién publica"
entrega: "Un plan de medición completo: mapa del funnel, tabla de eventos con sus parámetros y responsables, los dos o tres eventos clave, cómo se une GA4 con el CRM, la implementación en tres fases y el plan de validación."
herramientas: ["GA4", "Google Tag Manager", "CRM", "Mapa de funnel en texto"]
preguntas:
  - p: "¿Qué tiene que tener un plan de medición de GA4 para que sirva?"
    r: "La pregunta de negocio que responde cada evento, el nombre exacto del evento, sus parámetros, dónde se dispara, quién lo implementa y cómo se valida. Una lista de eventos sin la decisión que hay detrás ni el responsable no es un plan, es un deseo."
  - p: "¿Cuántos eventos clave conviene marcar en una web B2B?"
    r: "Normalmente dos o tres: envío del formulario de contacto y reunión reservada, poco más. La skill aplica un filtro sencillo: si esa acción no mete a nadie en el CRM ni la toca un comercial, no es evento clave."
  - p: "¿Esta skill configura GA4 o Google Tag Manager por mí?"
    r: "No. Entrega el documento que el implementador ejecuta: qué eventos, con qué parámetros, en qué orden y quién hace cada parte. La configuración y la publicación del contenedor las hace una persona con acceso."
  - p: "¿Sirve si el ciclo de venta es largo y la venta se cierra fuera de la web?"
    r: "Sí, y es justo el caso para el que está pensada. El plan marca de forma explícita dónde acaba GA4 y empieza el CRM, y define qué identificador tiene que viajar en el formulario para poder unir las dos partes después."
---

Esta skill convierte la descripción de tu funnel, tu web y tus objetivos comerciales en un plan de medición de GA4 listo para implementar: eventos con nombre y definición, parámetros, cuáles se marcan como evento clave, cómo se une GA4 con el CRM y quién hace cada cosa. Funciona como plantilla, pero rellenada con tu negocio en lugar de con ejemplos de ecommerce.

Compensa antes de montar la analítica desde cero, cuando heredas una propiedad en la que nadie sabe qué significa cada evento, o cuando llevas meses mirando informes que no contestan ninguna pregunta útil.

## Para qué sirve

El fallo típico en B2B no es que falten datos, es que se midió sin decidir antes qué pregunta había que responder. El resultado se reconoce enseguida: cuarenta eventos recogidos, ocho marcados como conversión (incluida la descarga de un PDF y la visita a la página de precios), nombres en tres idiomas distintos y nadie capaz de decir si `contacto_ok` y `form_submit` son lo mismo.

Hecho a mano, el plan se suele caer por tres sitios. Se copia una plantilla pensada para ecommerce, donde la venta ocurre en la web, y se aplica a un negocio donde la venta ocurre tres meses después en una llamada. Se olvida el reparto de trabajo, y la mitad de los eventos necesitan que toque un desarrollador que nadie ha avisado. Y se da por implementado lo que nunca se validó, así que los datos llevan meses mal y se descubre tarde.

Con un prompt suelto sale algo peor: una lista genérica de eventos recomendados que podría valer para cualquier web del mundo, sin parámetros, sin responsables y sin decir dónde deja de ver GA4. Esa frontera importa mucho, porque [el último clic miente en ciclos largos](/blog/atribucion-ultimo-clic-miente) y el plan tiene que dejar claro qué parte del recorrido vive en el CRM.

## Cómo trabaja

El orden es lo que separa un plan ejecutable de una lista de buenas intenciones.

Empieza por las preguntas de negocio, no por los eventos. Cada objetivo se escribe con la decisión que cambia según la respuesta, y lo que no cambia ninguna decisión se descarta por escrito. Ese filtro es el que impide el plan de sesenta eventos del que nadie mira cincuenta y cinco.

Después marca la frontera: hasta dónde ve GA4, qué pasa en el envío del formulario y qué vive solo en el CRM. Luego inventaría lo que ya se recoge, porque reimplementar lo que ya funciona cuesta semanas de desarrollo.

Solo entonces define eventos, con una nomenclatura única, y parámetros, con el criterio de que un parámetro que no se va a usar en ningún informe no entra. Elige dos o tres eventos clave de verdad, define el identificador que une GA4 y el CRM, reparte el trabajo entre desarrollo, Google Tag Manager y sistemas, y cierra con el plan de validación y las trampas que hay que buscar a propósito: el evento que se dispara dos veces, el que se dispara con el formulario en error, la página de gracias accesible por enlace directo.

## Un ejemplo

```text
Usa la skill de plan de medición GA4 para B2B.

Vendemos software de mantenimiento a plantas industriales,
ticket medio alto y ciclo de 4 a 6 meses. El funnel interno es
visita, lead, lead cualificado, oportunidad y cliente.

La web tiene home, 3 páginas de servicio, precios, blog, casos
y documentación. Hay formulario de contacto, formulario de
descarga de guía, calendario para reservar demo y chat.

Preguntas que no sé responder: qué contenido trae leads que
acaban en oportunidad, si merece la pena la página de precios
y por qué canal entran los leads buenos.

Tenemos GA4 desde hace un año sin tocar, Google Tag Manager
y HubSpot. Publicar en GTM lo hace la agencia.
```

Lo que devuelve es el mapa del funnel etapa a etapa indicando qué es medible en GA4 y qué solo en el CRM, la tabla de eventos con nombre, definición, parámetros, responsable, prioridad y esfuerzo, la tabla de parámetros con cuáles necesitan dimensión personalizada, los eventos clave con su definición exacta, los campos ocultos que tiene que pasar el formulario al CRM, la implementación en tres fases y la comprobación de cada evento antes de darlo por bueno. Y una sección con lo que se queda fuera y por qué, que es la que evita la discusión de dentro de tres meses.

## Cuándo no usarla

No sustituye a la implementación. El plan hay que ejecutarlo, y para eso alguien necesita permisos: si todavía no los tenéis repartidos, empieza por [dar acceso a Google Tag Manager](/blog/dar-acceso-google-tag-manager) con el rol correcto. Tampoco resuelve una propiedad rota: si lo que tienes es un problema de datos sucios ya recogidos, primero hay que auditar lo que hay, y luego replantear.

Si lo que buscas es que las conversiones del CRM lleguen de vuelta a las plataformas de anuncios, esto es el paso previo, no el proyecto: el envío [desde servidor](/blog/conversiones-desde-servidor-b2b) es otra conversación y la skill lo deja marcado como dependencia. Y si vendes online con carrito, el plan te servirá a medias, porque está pensado para negocios donde la venta se cierra fuera de la web.
