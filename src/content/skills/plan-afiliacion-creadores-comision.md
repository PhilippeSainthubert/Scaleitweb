---
title: "Programa de afiliados para influencers: cómo funciona, con skill"
description: "Skill que diseña tu programa de afiliados con creadores B2B: comisión según margen, tramos, ventana de atribución, pagos y condiciones para enviar."
nombre: "Plan de afiliación con creadores a comisión"
tema: influencers
pubDate: 2026-12-19
necesita:
  - "Qué vendes y cómo se compra"
  - "Ticket medio, modelo de cobro y margen bruto"
  - "Ciclo de venta: mediana y caso lento"
  - "Devoluciones, impagos o bajas de los primeros meses"
  - "Coste de adquisición actual o máximo aceptable"
  - "Opcional: export de Stripe o del CRM y la herramienta de afiliación"
entrega: "La economía por venta con el techo de comisión, la estructura con tramos, la ventana de atribución, las condiciones de pago, una simulación en tres escenarios y el documento de condiciones listo para enviar a los creadores."
herramientas: ["Google Sheets", "Stripe", "Plataformas de afiliación", "CRM"]
preguntas:
  - p: "¿Cómo funciona un programa de afiliados para influencers?"
    r: "Cada creador recibe un enlace o código propio. Cuando alguien compra a través de él dentro de la ventana de atribución acordada, el creador cobra una comisión, normalmente después de que pase el plazo de devolución. La skill define cuánto, sobre qué importe, durante cuánto tiempo y con qué reglas."
  - p: "¿Qué comisión hay que pagar a un creador afiliado?"
    r: "La que cabe en tu margen. La skill calcula el margen por venta ajustado por bajas y lo compara con lo que ya pagas por un cliente en otros canales; la comisión se fija por debajo de ese techo. Si el techo es demasiado bajo para interesar a un creador, te lo dice."
  - p: "¿Cuánto debe durar la cookie de afiliación en B2B?"
    r: "Al menos lo que tarda en cerrarse una venta lenta en tu negocio. Si vendes con demo y comercial, la cookie no basta: la skill propone guardar el identificador del creador en el formulario para atribuir por el lead en el CRM."
---

Un programa de afiliados para influencers funciona así: cada creador promociona tu producto con un enlace o código propio y cobra una comisión por cada venta que llega por él, sin fijo o con un fijo pequeño. Esta skill diseña ese programa para una empresa B2B a partir de tu margen, tu ticket medio y tu ciclo de venta, y te deja el documento de condiciones listo para enviar a los creadores.

Compensa cuando ya tienes creadores o clientes que hablan de tu producto y quieres pagarles por resultado, o cuando no tienes presupuesto para tarifas fijas y prefieres asumir el coste solo cuando hay venta.

## Para qué sirve

El problema de casi todos los programas de afiliación que se montan deprisa es que la comisión se elige mirando lo que hacen otros, no lo que deja cada venta. Sale un 20 % o un 30 % porque suena bien, y nadie comprueba si, con las bajas del tercer mes y los reembolsos, la empresa gana o pierde dinero con cada cliente afiliado.

En B2B se suman dos fallos más. La ventana de atribución se queda en la duración por defecto de la herramienta, aunque la venta tarde dos meses en cerrarse, y el creador ve cómo sus clientes compran sin que le cuente ninguno. Y cuando la venta pasa por un comercial, nadie conecta el clic del creador con la oportunidad del CRM, así que la comisión se discute caso a caso.

Un prompt suelto te da una tabla de tramos razonable en apariencia, pero sin techo calculado, sin periodo de retención antes de pagar y sin reglas sobre pujar por tu marca o publicar en webs de cupones. Son justo los huecos por los que se escapa el dinero.

## Cómo trabaja

Primero calcula cuánto dinero hay por venta: ticket neto, margen, retención real y lo que ya pagas por captar un cliente en otros canales. De ahí sale el techo de comisión, y todo lo demás tiene que caber debajo.

Después elige el tipo de comisión según cómo vendes: porcentaje sobre la primera venta, recurrente con límite de meses, importe fijo por cliente cerrado o un pago pequeño por lead cualificado cuando el ciclo es largo. Con eso define como mucho tres tramos y comprueba con números que el más alto no rompe el techo.

Luego fija la ventana de atribución con el caso lento de tu ciclo de venta, no con la media, y decide cómo se registra el origen cuando la venta pasa por el CRM. Si te falta ese dato, la skill de [análisis de ventana de conversión](/skills/analisis-ventana-conversion-b2b) lo saca de tus oportunidades. Para los enlaces y códigos de cada creador puedes apoyarte en la de [UTM y códigos para creadores](/skills/utm-y-codigos-seguimiento-creadores).

Cierra con las condiciones de pago (retención, recuperación de comisión, calendario y mínimo), las reglas de promoción, una simulación en tres escenarios y el documento para los creadores. El orden importa: el documento se escribe al final porque resume decisiones ya tomadas con números, no al revés.

## Un ejemplo

```text
Usa la skill de plan de afiliación con creadores a comisión.

Vendemos un software de facturación para despachos
profesionales. Hay plan mensual con tarjeta y plan anual
que se cierra con demo. Ticket medio mensual y anual en el
export adjunto, margen bruto aproximado del 80 %.

Ciclo: el plan mensual se compra en días; el anual tarda
entre tres y ocho semanas. Prueba gratuita de 14 días.
Adjunto export de Stripe con cobros y reembolsos del último
año y el export de oportunidades del CRM.

Queremos empezar con unos diez creadores que hablan de
gestión de despachos en LinkedIn y YouTube.
```

Devuelve una tabla de economía por venta con cada cifra marcada como dato o supuesto, la estructura de comisiones por plan con sus tramos, la ventana de atribución y la regla entre creadores, las condiciones de pago, la simulación para pegar en Google Sheets y un documento de condiciones de una o dos páginas, escrito para el creador, con un ejemplo de cálculo marcado como ilustrativo. Al final, la lista de lo que queda por validar.

## Cuándo no usarla

Si tu margen por venta es pequeño y tu ciclo es largo, lo más probable es que la skill concluya que la afiliación pura no da, y lo dirá. En ese caso te conviene más una colaboración con tarifa: la skill de [tarifas y negociación con creadores](/skills/tarifas-y-negociacion-creadores) te ayuda a fijarla.

No elige a los creadores, no configura tu plataforma de afiliación y no sustituye al contrato. El documento de condiciones es la base para que el creador entienda el programa, pero la parte legal, la fiscal y las normas de publicidad de cada red las tienes que revisar con quien te asesore antes de enviarlo.
