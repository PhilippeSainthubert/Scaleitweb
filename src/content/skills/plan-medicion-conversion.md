---
title: "Cómo configurar eventos de conversión en GA4: skill para tu web"
description: "Skill que recorre tu web por plantillas y define qué conversiones medir en GA4, cómo detectar que se completaron y el panel mínimo para leerlas."
nombre: "Plan de medición de conversiones web"
tema: cro
pubDate: 2026-12-12
necesita:
  - "El mapa del sitio o la lista de secciones y plantillas"
  - "Los objetivos de negocio de la web en una o dos frases"
  - "Las acciones posibles: formularios, reservas, teléfono, chat, descargas"
  - "Qué hay montado en GA4 y Google Tag Manager y quién publica"
entrega: "Un inventario de puntos de conversión por plantilla, la tabla de conversiones principales y secundarias con su método de detección, su comprobación y su fiabilidad, y el panel mínimo para leerlas."
herramientas: ["GA4", "Google Tag Manager", "Mapa del sitio"]
preguntas:
  - p: "¿Qué diferencia hay entre una conversión principal y una secundaria?"
    r: "La principal genera trabajo comercial: una solicitud de contacto, una reunión reservada o un alta en prueba. La secundaria es una señal de interés, como una descarga o un clic en el teléfono, que sirve para audiencias y diagnóstico pero no se marca como evento clave."
  - p: "¿Vale medir el clic en el botón de enviar como conversión?"
    r: "No para una conversión principal. El clic cuenta intentos, incluidos los envíos con errores, y la skill lo descarta en favor de métodos que confirmen el envío real, como un evento del dataLayer o el mensaje de éxito."
  - p: "¿Esta skill configura GA4 y Tag Manager por mí?"
    r: "No. Entrega qué medir y cómo detectar cada conversión. Los nombres de eventos, la configuración del contenedor y su publicación salen de un plan de medición completo y los ejecuta una persona con acceso."
---

Para configurar eventos de conversión en GA4 primero hay que saber qué acciones de tu web cuentan como conversión y cómo detectar que se completaron de verdad; esta skill hace ese trabajo recorriendo el sitio plantilla a plantilla. Te devuelve cada punto de conversión con su método de detección, si es principal o secundaria, su fiabilidad y un panel mínimo para leerlas.

Compensa cuando vas a montar la medición de una web nueva, cuando has rediseñado y los formularios han cambiado, o cuando miras el número de conversiones de GA4 y no te fías de él. Es la capa del sitio: no nombra eventos ni escribe la configuración de Tag Manager, sino que entrega la tabla de la que parte el plan de medición que sí lo hace.

## Para qué sirve

La mayoría de webs B2B no tienen un problema de falta de eventos, sino de eventos que no significan lo que parece. Las causas se repiten: se cuenta el clic en "enviar" en vez del envío confirmado, la reserva de reunión ocurre en un calendario externo que GA4 no ve, la página de gracias se puede abrir sin rellenar nada, o se marcan como evento clave la descarga de un PDF y el clic en el teléfono junto a la solicitud de demo. El total sube, la tasa deja de ser comparable y nadie sabe cuántos contactos reales trajo la web.

Hecho a mano, se suele trabajar formulario a formulario y se olvidan los que viven en landings antiguas o en subdominios. Con un prompt suelto sale una lista genérica de eventos recomendados, sin decir cómo se detecta cada uno ni qué hacer cuando el formulario es de una herramienta externa.

## Cómo trabaja

Empieza por la estructura del sitio, no por los eventos. Agrupa las URLs en plantillas, porque un formulario que aparece en veinte páginas de servicio es un solo punto de conversión con un parámetro que diga desde dónde se envió. En ese paso salen también los dominios externos donde se completa parte del proceso, que son el agujero más habitual.

Después inventaría cada acción posible y qué pasa justo tras completarla, y la clasifica con un filtro simple: si genera trabajo comercial es principal y va como evento clave; si es una señal de interés es secundaria y se mide aparte; si no responde a ningún objetivo, se descarta por escrito.

El paso que más pesa es elegir el método de detección. La skill ordena las opciones de más a menos fiable (evento del dataLayer confirmado por el servidor, aviso de la herramienta externa, página de gracias protegida, mensaje de éxito, detección automática de envíos) y marca la fiabilidad de cada conversión, con la comprobación que la sostiene: la señal tiene que aparecer tras un envío correcto y no tras uno con errores. Al final define el panel mínimo.

El orden importa porque nombrar eventos antes de saber cómo se detectan produce justo lo que se quería evitar: una tabla bonita que cuenta intentos.

## Un ejemplo

```text
Usa la skill de plan de medición de conversiones web.

Te pego el sitemap. Somos una consultora de ciberseguridad para
empresas medianas. El objetivo de la web es conseguir solicitudes
de evaluación y reuniones con el equipo comercial.

Acciones: formulario de contacto nativo del CMS en servicios,
formulario de una herramienta externa en dos landings de campaña,
calendario externo incrustado en /reunion, descarga de una guía
con formulario, teléfono y email en el pie.

Tenemos GA4 y Google Tag Manager. Publica el desarrollador.
```

Devuelve el inventario por plantilla con lo que pasa tras cada acción, la tabla de conversiones con su jerarquía, el método elegido, cómo comprobarlo y su fiabilidad, y un panel de una pantalla con las principales separadas de las secundarias. Lo que no puede saber desde el sitemap, como si el calendario avisa a la página al confirmar, lo deja marcado como pendiente de comprobar.

## Cuándo no usarla

Si necesitas el plan completo del funnel, con preguntas de negocio, la nomenclatura de los eventos y sus parámetros, la configuración de Tag Manager, la validación, la unión con el CRM y las fases de implementación, usa el [plan de medición GA4 para B2B](/skills/plan-medicion-ga4-b2b); esta skill solo cubre encontrar los puntos de conversión del sitio y detectar bien su éxito, y no decide qué conversiones se envían a las plataformas de anuncios. Si lo que tienes es una propiedad con eventos duplicados o mal nombrados, empieza por la [auditoría de eventos de GA4](/skills/auditoria-eventos-ga4) antes de definir nada nuevo.

Tampoco resuelve qué pasa con el lead después del formulario: saber si era bueno y si acabó en venta vive en el CRM, y llevar ese dato a GA4 o a los anuncios es otro proyecto. Y no sustituye a la persona que implementa: si aún no está claro quién publica en el contenedor, resuélvelo antes con [los permisos de Google Tag Manager](/blog/dar-acceso-google-tag-manager).
