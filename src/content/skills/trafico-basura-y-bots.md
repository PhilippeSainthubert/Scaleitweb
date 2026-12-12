---
title: "Quitar tráfico spam y bots de GA4: skill de filtrado"
description: "Cómo quitar el tráfico spam de GA4: una skill que detecta bots, spam de referencia, tráfico interno y herramientas, y te da los filtros a aplicar."
nombre: "Filtrado de tráfico basura y bots"
tema: analitica
pubDate: 2026-12-12
necesita:
  - "Export de GA4 de 30 a 90 días con origen, medio, hostname, página de destino, ubicación, interacción y eventos clave"
  - "Tus dominios y subdominios, incluidos los de pruebas"
  - "Las IP de oficina, agencia y desarrollo, si las tienes"
  - "Las herramientas que visitan tu web por su cuenta"
entrega: "Una tabla con cada grupo de tráfico sospechoso, sus sesiones, sus señales y su nivel de confianza, y la lista ordenada de exclusiones, filtros de datos y correcciones a aplicar, con el antes y después estimado."
herramientas: ["GA4", "Export de adquisición", "Lista de IP internas"]
preguntas:
  - p: "¿GA4 no filtra ya los bots solo?"
    r: "Excluye los bots y arañas conocidos de forma automática, sin opción de desactivarlo ni de ver cuánto quitó. Lo que ves en tus informes es lo que se escapó de ese filtro, y eso es lo que revisa la skill."
  - p: "¿Puedo quitar el spam de los datos que ya tengo en GA4?"
    r: "No se borra ni se reescribe. Los filtros de datos solo actúan desde que los creas. Para el histórico, la skill te da las condiciones para excluirlo en informes y exploraciones."
  - p: "¿Por qué no activar directamente el filtro de tráfico interno?"
    r: "Porque lo que un filtro de datos activo excluye no se recupera nunca. La skill propone dejarlo primero en prueba, comprobar que solo marca lo que debe y activarlo después."
  - p: "¿Sirve si el equipo teletrabaja y no tiene IP fija?"
    r: "Sí, pero la regla por IP no bastará. La skill propone marcar el tráfico interno desde la etiqueta, por ejemplo con una cookie que cada persona activa una vez, y lo deja como paso a validar con quien gestione la etiqueta."
---

Esta skill revisa un export de GA4 y te dice qué parte de tu tráfico son bots, spam de referencia, visitas de tu propio equipo o de tus herramientas, y cómo quitar ese tráfico spam de GA4 sin llevarte por delante visitas reales. Devuelve cada grupo sospechoso con sus sesiones y sus señales, y la lista de exclusiones y filtros a aplicar en orden, del más reversible al menos.

Compensa cuando la tasa de conversión baja sin que cambie nada en el negocio, cuando aparecen picos de tráfico directo o de un país que no es tu mercado, cuando hay dominios en referencias que nadie reconoce, o antes de presentar datos a dirección y descubrir que la mitad de las visitas a la página de precios son del equipo comercial.

## Para qué sirve

GA4 ya excluye por su cuenta los bots conocidos ([documentación de Google](https://support.google.com/analytics/answer/9888366)), y eso hace que mucha gente dé por limpio lo que queda. No lo está. Se escapan bots que imitan navegadores, aparecen hostnames que no son tu web porque alguien copió tu etiqueta, el entorno de pruebas manda datos a la propiedad buena, la agencia entra veinte veces al día a revisar la landing y el escáner de seguridad del correo de tus contactos abre cada enlace del boletín antes que la persona.

Hecho a mano suele fallar de dos formas. La primera es excluir por una sola señal: "poca interacción, fuera". Así se va también un agregador real o un país donde la web carga lenta. La segunda es ir directo a crear un filtro de datos activo, que es permanente: lo que excluye no se procesa nunca y no vuelve. Con un prompt suelto sale la lista genérica de dominios de spam de hace años, sin mirar tus filas ni decir cuántas sesiones mueve cada cosa.

## Cómo trabaja

Empieza por la línea base: sesiones, interacción y eventos clave por origen y medio. Todo lo que se proponga después se mide contra esa foto, para saber si un cambio mueve un 0,2 % o un 15 % del tráfico.

Luego va de lo más evidente a lo más dudoso. Primero el hostname, porque el tráfico que no ocurre en tu web es basura sin discusión. Después el spam de referencia, que se marca solo cuando se juntan al menos dos señales: dominio sin sentido, interacción cercana a cero, página de destino rara y ningún evento clave. Luego los bots que se escapan, buscados como grupos con un patrón que una persona no repite (misma ciudad, navegador y dispositivo, picos sin campaña), con un umbral mínimo de peso para no perder el tiempo con la cola. Después el tráfico interno, cruzando las IP que tengas con las señales de horario y ubicación, y por último las herramientas propias.

El tratamiento va al final y por orden de riesgo: excluir en informes, que no borra nada y sirve para el histórico; lista de referencias no deseadas para pasarelas y herramientas por las que pasa el usuario; filtros de datos en estado de prueba antes de activarlos ([documentación de Google](https://support.google.com/analytics/answer/10108813)); y corrección en el origen cuando el problema es tuyo, como un entorno de pruebas mal etiquetado o un formulario atacado por bots. Si un grupo sospechoso tiene eventos clave, la skill no lo excluye sin tu confirmación y te avisa de mirar también el CRM.

## Un ejemplo

```text
Usa la skill de filtrado de tráfico basura y bots.

Te paso dos exports de GA4 de los últimos 90 días: uno con
origen, medio, hostname y página de destino, y otro con país,
ciudad, navegador y dispositivo. Los dos con sesiones, sesiones
con interacción, tiempo medio de interacción y eventos clave.

Dominios: la web principal, el blog en un subdominio y un
entorno de pruebas en otro. La oficina tiene IP fija (te la
paso), pero medio equipo teletrabaja. Usamos un monitor de
disponibilidad y mandamos una newsletter cada semana.
El lead es la solicitud de demo.
```

Lo que devuelve es un resumen con el peso de cada tipo de tráfico sospechoso, la tabla de hallazgos con la condición que define cada grupo, sus señales y su confianza, la lista ordenada de acciones con dónde se hacen y su estado inicial, una estimación de cómo quedarían sesiones y conversión sin los grupos de confianza alta, y lo que queda pendiente de confirmar.

## Cuándo no usarla

No limpia el pasado. Lo recogido se puede excluir en los informes, pero no borrarse ni recuperarse si un filtro se equivoca.

No sustituye a una protección del formulario. Si los bots están enviando leads, la skill lo detecta y lo señala, pero el arreglo está en la web y en el CRM, y para ver cuánto se ha colado allí sirve el [cuadre de leads entre GA4 y el CRM](/skills/cuadre-ga4-vs-crm).

Si lo que está mal no es que haya tráfico falso sino que el real cae en el canal equivocado, con el directo inflado y las campañas partidas en varias filas, el problema es de etiquetado: usa la [limpieza de UTMs mal etiquetadas](/skills/limpieza-utms-sucias). Y si lo que buscas es explicar un pico o una caída concreta en el tiempo, empieza por la [detección de anomalías en tráfico y leads](/skills/deteccion-anomalias-trafico) y vuelve aquí si la causa resulta ser basura.
