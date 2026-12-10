---
title: "Cómo medir conversiones de LinkedIn Ads y Meta: skill de medición"
description: "Skill que define qué conversiones medir en LinkedIn Ads y Meta, con valor, ventanas, UTM y campos ocultos para que el CRM sepa de dónde viene cada lead."
nombre: "Plan de medición de conversiones en paid social"
tema: paid-social
pubDate: 2026-12-10
necesita:
  - "Plataformas en las que te anuncias"
  - "Acciones de conversión que existen hoy"
  - "Etapas del CRM y cómo entran los leads"
  - "Ciclo de venta aproximado"
  - "Export de leads con origen y etapa (opcional)"
entrega: "Un plan de medición con la tabla de eventos por plataforma, su valor y su ventana, la plantilla de UTM, el mapa de campos ocultos hacia el CRM, las etapas que vuelven a la plataforma y la prueba para validarlo todo."
herramientas: ["Píxel y etiquetas de conversión", "UTM", "Formularios", "CRM"]
preguntas:
  - p: "¿Qué conversión debería usar LinkedIn Ads para pujar en B2B?"
    r: "La más cercana a la venta que tenga volumen suficiente para que la plataforma aprenda, normalmente la solicitud de demo o de contacto. Si no llega a ese volumen, la skill propone un evento secundario de calidad como solución temporal y deja fijada la fecha de revisión."
  - p: "¿Por qué el CRM no sabe de qué campaña viene cada lead?"
    r: "Casi siempre porque las UTM se pierden cuando el usuario navega antes de enviar el formulario, o porque el formulario no tiene campos ocultos que las recojan. La skill define cómo guardarlas al aterrizar y a qué propiedades del CRM deben llegar."
  - p: "¿Qué valor pongo a cada conversión?"
    r: "El valor esperado: importe medio de las oportunidades ganadas por la tasa histórica de paso de ese evento a cliente, calculada solo con leads ya resueltos. Si no tienes esos datos, la skill deja la fórmula con huecos en lugar de inventar una cifra."
  - p: "¿La skill instala el píxel o la Insight Tag?"
    r: "No. Entrega el plan y la checklist de implementación con responsables. La instalación la hace quien tenga acceso a la web, al gestor de etiquetas y a las cuentas publicitarias."
---

Esta skill te dice cómo medir las conversiones de LinkedIn Ads, Meta y el resto de tu paid social en B2B: qué eventos registrar en cada plataforma, cuál guía la puja, qué valor llevan y con qué ventana de atribución. Además fija las UTM y los campos ocultos del formulario para que cada lead entre en el CRM con su campaña y su anuncio, y para que luego puedas devolver a la plataforma qué leads acabaron en oportunidad. Compensa antes de lanzar campañas, al heredar una cuenta o cuando el CRM no sabe decirte qué campaña trae clientes.

## Para qué sirve

El problema habitual no es que falte medición, es que hay demasiada y no cuadra. LinkedIn cuenta una cifra de leads, Meta otra, el CRM una tercera, y nadie sabe cuál creerse. Al montarlo a mano se repiten los mismos fallos: la conversión se dispara al cargar una página de gracias que cualquiera puede visitar, la misma acción se cuenta dos veces, se marcan como conversión todos los clics de la web y la plataforma optimiza una mezcla sin sentido.

Del lado del CRM es peor. Las UTM viajan en la URL de aterrizaje, el usuario visita dos páginas más y cuando envía el formulario ya no están. Los leads de formularios nativos se descargan en un CSV cada semana, sin campaña. Y el campo "origen" lo rellena el comercial de memoria. Con eso no hay forma de saber qué campaña trae oportunidades, que es justo lo que explica [por qué el CPL engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

Un prompt suelto te devuelve una lista genérica de eventos. La skill parte de tus etapas reales, de tu volumen y de cómo entran hoy los leads en tu CRM, y te marca el agujero que hay que tapar primero.

## Cómo trabaja

Empieza por el inventario: cada acción de conversión, quién la registra, cómo llega al CRM y si conserva el origen. Si el lead llega sin campaña, ese es el primer arreglo y el plan lo dice antes de hablar de pujas.

Después clasifica los eventos en tres niveles: el primario de negocio, que es candidato a guiar la puja; los secundarios de intención, que sirven para audiencias y lectura; y las etapas del CRM, que se devuelven a la plataforma más tarde. Calcula el valor de cada uno con tus tasas de paso reales y propone las ventanas de atribución a partir del tiempo que tarda de verdad un lead en convertir.

Con eso claro, fija la plantilla de UTM con valores cerrados y el mapa de campos ocultos: primer contacto que no se sobrescribe, último contacto que sí, e identificador de clic copiado del contacto a la oportunidad. El orden importa porque los valores y las ventanas no sirven de nada si el CRM no puede atribuir el lead. Cierra con las etapas que vuelven a la plataforma, en la línea de [las conversiones desde servidor en B2B](/blog/conversiones-desde-servidor-b2b), y con una prueba de extremo a extremo.

Todo lo que depende de cómo funciona cada plataforma, como los valores por defecto o los umbrales de volumen recomendados, la skill te manda a comprobarlo en la documentación oficial en lugar de dar una cifra que puede haber cambiado.

## Un ejemplo

```text
Usa la skill medicion-conversiones-paid-social. Nos anunciamos en
LinkedIn Ads y empezamos en Meta el mes que viene. Vendemos software
de gestión a empresas industriales, el ciclo es de unos cuatro meses.
Tenemos formulario de demo en la web y lead gen forms en LinkedIn que
bajamos a mano. El CRM tiene las etapas lead, MQL, SQL, oportunidad y
cliente. Te adjunto el export de leads del último año.
```

Lo que devuelve: un veredicto corto con el mayor agujero (en un caso así, probablemente la descarga manual de los formularios nativos), la tabla de eventos por plataforma con nivel, uso, valor y ventanas, el cálculo de cada valor con los datos en que se apoya, la plantilla de UTM con URLs de ejemplo, el mapa de campos ocultos hacia el CRM, las etapas que conviene devolver a cada plataforma y la prueba para validarlo. Lo que no se puede comprobar con lo que le diste aparece marcado como supuesto.

## Cuándo no usarla

No la uses para decidir cuánto invertir en cada red ni para juzgar qué campañas funcionan: eso es otra tarea, y para leer la calidad de los leads que ya tienes está [la skill de calidad de leads de paid social](/skills/calidad-leads-paid-social).

Tampoco sustituye la implementación técnica. Deja el plan y la checklist, pero alguien tiene que instalar las etiquetas, configurar los formularios y probarlos. Y si todavía no tienes CRM o los leads viven en una hoja sin etapas, el plan se quedará a medias: la parte de UTM y eventos sirve, la de valores y devolución a la plataforma tendrá que esperar.

Por último, no resuelve las dudas legales. Si el plan implica guardar identificadores o casar por datos de contacto, la base legal y el consentimiento los tiene que validar quien lleve la privacidad en tu empresa.
