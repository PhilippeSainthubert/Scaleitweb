---
title: "Cómo evitar leads basura en Google Ads: skill para filtrarlos"
description: "Skill que detecta en tus formularios y términos de búsqueda los leads de estudiantes, candidatos, particulares y proveedores, y te da cómo filtrarlos."
nombre: "Bloqueo de leads de estudiantes, empleo y proveedores"
tema: google-ads
pubDate: 2026-12-13
necesita:
  - "Export de leads del formulario con todos sus campos"
  - "Campaña, término o UTM de origen de cada lead"
  - "Informe de términos de búsqueda del mismo periodo"
  - "Qué vendéis, a quién y qué es un lead bueno"
  - "Estado y motivo de descarte en el CRM, si existe"
entrega: "Los leads clasificados por perfil con la señal que lo justifica, dónde se concentran, y tres capas de filtro: negativas probadas contra tus términos, cambios en la conversión que usa la puja y reglas de cualificación para formulario y CRM."
herramientas: ["Google Ads", "Informe de términos de búsqueda", "Formularios", "CRM"]
preguntas:
  - p: "¿Por qué me llegan currículums por el formulario de contacto de Google Ads?"
    r: "Porque alguna keyword en concordancia amplia está sirviendo búsquedas de empleo, o porque la landing no da otra salida a quien busca trabajo. Casi siempre son las dos cosas, y si el envío del formulario es tu conversión, la puja aprende a traer más."
  - p: "¿Bloqueo los emails de Gmail en el formulario?"
    r: "Solo si has comprobado que tus clientes buenos no los usan. En empresas pequeñas es habitual que el gerente escriba desde una cuenta gratuita, así que la skill propone marcarlos para revisión antes que rechazarlos."
  - p: "¿Las negativas sirven para frenar a los proveedores que me intentan vender?"
    r: "Casi nunca. Los proveedores rara vez se delatan en el término de búsqueda y muchos ni siquiera llegan por pago. Se filtran mejor con un campo en el formulario que los mande a otra página y con un motivo de descarte en el CRM."
---

Esta skill sirve para evitar leads basura en Google Ads cuando la basura no son bots, sino personas reales que nunca van a comprar: estudiantes, gente que busca trabajo, particulares y proveedores que quieren venderte algo. Parte de los leads que ya te han llegado, encuentra qué términos y campañas los traen y te da negativas, exclusiones y reglas de cualificación para que dejen de entrar.

Compensa cuando el equipo comercial se queja de que la mitad de los contactos de la web no son clientes, el coste por lead parece razonable pero el coste por oportunidad no, o las campañas usan puja automática optimizando al envío del formulario.

## Para qué sirve

El problema de estos leads no es solo el tiempo que hacen perder a ventas. Si cada envío del formulario cuenta como conversión, Google Ads aprende de ellos y busca más gente parecida. Un currículum que entra hoy es una señal que la puja usará mañana. Por eso el coste por lead puede mejorar mientras el negocio empeora, algo que pasa mucho cuando se mira [el CPL en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

Hecho a mano suele fallar en el orden. Se abre el informe de términos, se añaden "empleo" y "curso" como negativas y se da por resuelto. Pero los proveedores no se delatan en el término, los particulares a menudo usan las mismas palabras que el comprador y la conversión sigue contando a todo el mundo. Con un prompt suelto sale lo contrario: reglas demasiado duras, como rechazar cualquier email gratuito, que dejan fuera a gerentes de empresas pequeñas que sí compran.

## Cómo trabaja

Empieza por los leads, no por los términos. Clasifica cada envío en candidato a empleo, estudiante, particular, proveedor, bueno o dudoso, y escribe al lado la señal concreta que lo justifica: el mensaje, el dominio del email, la empresa vacía, el adjunto. Sin señal fuerte, el lead va a dudoso y no genera ninguna regla.

Después mide dónde se concentra. Si un perfil sale casi entero de dos o tres términos, la solución es una negativa. Si está repartido por todas las campañas, el problema está en la landing, el formulario o la conversión, y las negativas apenas ayudan.

Con eso monta las tres capas, en este orden:

1. **Negativas por perfil**, probadas contra tu informe de términos para ver qué bloquean y si se llevan algo que trajo un lead bueno. Solo las que explican leads reales: la limpieza completa del informe es otro trabajo, el de la [skill de limpieza de términos de búsqueda B2B](/skills/limpieza-terminos-busqueda-b2b).
2. **Exclusiones**: que la puja deje de aprender de estos perfiles, optimizando con el lead cualificado del CRM si puedes subirlo, y que la web dé una salida clara a quien busca empleo o quiere ofrecerte algo.
3. **Reglas de cualificación** en el formulario y en el CRM, cada una con el riesgo que tiene para los leads buenos.

El orden importa porque cada capa tapa un hueco distinto. Las negativas cortan el tráfico que se puede identificar por lo que se busca, las exclusiones evitan que el problema se reproduzca y las reglas recogen lo que se escapa.

## Un ejemplo

```text
Usa la skill de bloqueo de leads de estudiantes, empleo y proveedores.

Adjunto el export de leads del formulario de contacto de los
últimos 120 días, con campaña y término de origen, y el informe
de términos del mismo periodo. Vendemos mantenimiento de
climatización a naves y oficinas. Lead bueno: empresa que pide
visita o presupuesto. También atendemos a autónomos con local.
La puja optimiza al envío del formulario.
```

Lo que devuelve es un resumen con el peso de cada perfil, la tabla de leads clasificados con su señal y su origen (con los datos personales ocultos), qué campañas y términos concentran los irrelevantes, las negativas con lo que bloquea cada una, el cambio propuesto en la conversión que usa la puja, las reglas para el formulario y los motivos de descarte para el CRM, y cuándo leer el efecto. En un caso como este, la regla sobre el email gratuito saldría marcada como arriesgada, porque los autónomos con local son clientes.

## Cuándo no usarla

Si lo que te llega son envíos automáticos, emails inventados o formularios rellenados en segundos, eso son bots y se trata con la [skill de filtrado de tráfico basura y bots](/skills/trafico-basura-y-bots). Si apenas tienes leads, la clasificación será anecdótica: con una docena de envíos se puede revisar a mano. Y si los leads son de empresas reales pero no compran, el problema no es de filtro sino de oferta, de segmento o de seguimiento comercial, y ninguna negativa lo arregla.
