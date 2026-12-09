---
title: "Conversiones offline en Google Ads: skill para configurarlas"
description: "Skill que decide qué etapas del CRM subir como conversiones offline a Google Ads, con qué valor, en qué ventana y con qué identificador."
nombre: "Mapa de conversiones offline"
tema: google-ads
pubDate: 2026-12-09
necesita:
  - "Lista de etapas del CRM y su criterio de entrada"
  - "Export de oportunidades de 12 meses con fechas por etapa"
  - "Qué campo guarda el identificador de clic y dónde vive"
  - "Conversiones actuales de la cuenta y estrategia de puja"
  - "Quién ejecuta la subida y con qué herramienta"
entrega: "El mapa de qué eventos del CRM se suben como conversiones offline, con su valor, su identificador, su ventana de días y su frecuencia, más el mapa de campos hacia la plantilla de importación y el plan de puesta en marcha."
herramientas: ["CRM", "Google Ads", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué etapa del CRM conviene subir como conversión offline?"
    r: "Normalmente dos: una intermedia de calidad, como lead cualificado por ventas o reunión celebrada, que es la que se usa para pujar, y el cierre con su importe, que se sube para medir. La skill descarta las etapas cuya fecha pone una persona a mano, porque la ventana calculada sobre ellas no es fiable."
  - p: "¿Qué pasa si no guardo el identificador de clic en el CRM?"
    r: "La skill lo detecta en el paso 2 y cambia la recomendación: o se arregla la captura antes de nada, o se estudia la vía de casar por datos de contacto cifrados, si el formulario los recoge y el consentimiento lo permite. Sin identificador no hay mapa de valores que sirva."
  - p: "¿Qué valor se le pone a un lead cualificado?"
    r: "El esperado: importe medio de las oportunidades ganadas multiplicado por la tasa histórica de paso de esa etapa a ganada, calculada solo sobre oportunidades ya resueltas. No la probabilidad que el CRM enseña por defecto."
  - p: "¿La skill sube las conversiones por mí?"
    r: "No. Deja el mapa de eventos, los valores, el mapa de campos hacia la plantilla y el plan de carga. La subida y la configuración en la cuenta las hace quien tenga los accesos."
---

Esta skill decide qué eventos de tu embudo B2B subir a Google Ads como conversiones offline, con qué valor, en qué ventana de días y con qué campo de identificador, partiendo de tus etapas del CRM y de un export de oportunidades. Configurar conversiones offline no empieza en la plataforma: empieza comprobando que tus registros se pueden casar con un clic y que la etapa que quieres premiar llega a tiempo.

El resultado es un mapa de dos o tres eventos con su valor calculado, su ventana medida sobre tus fechas reales y el mapa de campos hacia la plantilla de importación, más la lista de lo que hay que arreglar antes de subir nada.

## Para qué sirve

En B2B la plataforma optimiza hacia lo que le cuentas, y lo que le cuentas casi siempre es un formulario. Como no todos los formularios valen lo mismo, la cuenta acaba aprendiendo a traer el lead más barato, no el que firma. Las conversiones offline existen para corregir eso: devolver a la plataforma lo que pasó después, cuando ventas ya sabe si aquel lead valía algo.

Lo que sale mal al montarlo a mano es casi siempre lo mismo. El identificador de clic se guarda en el contacto, la conversión se sube desde la oportunidad y nadie copió el campo, así que casi nada casa. Se suben todas las etapas del embudo y la cuenta optimiza una señal mezclada en la que el CPA ya no significa nada. Se le pone al lead cualificado un valor inventado en una reunión. O se elige como señal de puja una etapa que llega tan tarde que buena parte de los registros se queda fuera de la ventana de importación.

Un prompt suelto no resuelve esto porque ninguno de los problemas se ve sin mirar tus datos: la cobertura del identificador, la tasa de paso real y el desfase en días se calculan sobre el export, no se opinan.

## Cómo trabaja

El orden es deliberado. Primero elige etapas candidatas con cuatro filtros: fecha automática, criterio verificable, volumen suficiente y dirección única. Después mide la cobertura del identificador de clic y dónde se pierde en el recorrido del registro, porque si ahí hay un agujero el resto del trabajo no sirve de nada todavía.

Solo entonces calcula valores, con las tasas de paso sacadas de oportunidades ya resueltas, y mide el desfase en días entre el clic y cada etapa con su mediana y su percentil 75. Ese desfase decide qué evento puede usarse para pujar y cuál se queda solo para informes. El último bloque es mecánica: frecuencia, carga histórica, correcciones cuando una oportunidad ganada se cae, formato de la plantilla y una regla que evita el error más caro, que solo una acción importada cuente para pujar. Si quieres el contexto de por qué esto hace falta, está en [conversiones desde servidor en B2B](/blog/conversiones-desde-servidor-b2b) y en [cómo conectar tu CRM con las plataformas de anuncios](/blog/conectar-crm-con-plataformas).

## Un ejemplo

```text
Usa la skill mapa-conversiones-offline. Te paso las etapas de nuestro
CRM y el export de oportunidades de los últimos 12 meses con las fechas
de cada etapa y el importe. Guardamos el identificador de clic en un
campo oculto del formulario, pero no sé si llega hasta la oportunidad.
Hoy Google Ads solo cuenta el formulario de contacto. Dime qué eventos
subir, con qué valor y cada cuánto.
```

Lo que devuelve: el veredicto en cinco líneas, la tabla de eventos con uso, valor, ventana y frecuencia, la tabla de cobertura del identificador con el punto exacto donde se pierde, el cálculo de cada valor con las oportunidades sobre las que se apoya, el mapa de campos hacia la plantilla y el plan de carga con responsables. Lo que no se pueda comprobar sale marcado como supuesto.

## Cuándo no usarla

No la uses si el CRM no registra fechas por etapa o si las mueve cada comercial cuando se acuerda. Con fechas aproximadas, las ventanas y las tasas salen aproximadas, y la skill te lo va a decir en vez de maquillarlo.

Tampoco es el sitio para decidir cuánto pagar por un lead: eso es un plan de pujas, y lo cubre [la skill de pujas y CPA objetivo](/skills/plan-pujas-cpa-objetivo). Esta solo define qué señal recibe la plataforma. Y no sustituye a la documentación oficial de Google Ads en lo que depende de la propia herramienta: los límites de días, los formatos de fichero y lo que admite cada vía de casar registros hay que comprobarlos en la fuente antes de dar la configuración por cerrada.
