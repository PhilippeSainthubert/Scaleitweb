---
title: "Cómo configurar lead gen forms de LinkedIn: skill de campos"
description: "Cómo configurar un lead gen form de LinkedIn Ads: una skill que define campos, preguntas de cualificación, textos legales y qué hace ventas con cada respuesta."
nombre: "Diseño de lead gen forms de LinkedIn"
tema: paid-social
pubDate: 2026-12-02
necesita:
  - "La oferta exacta y qué recibe la persona al enviarlo"
  - "A quién va dirigida: sector, tamaño y cargos"
  - "Qué pasa después: quién contacta, cuándo y por qué canal"
  - "Criterios de cualificación de ventas, en sus palabras"
  - "URL de la política de privacidad y consentimientos que recoges"
  - "Dónde caen los leads y quién los mira"
entrega: "El formulario nativo listo para montar: campos del perfil en orden, preguntas de cualificación con sus opciones de respuesta, titular, descripción, texto de privacidad, mensaje de agradecimiento y destino del botón, más la tabla de qué hace ventas con cada respuesta y las comprobaciones antes de publicar."
herramientas: ["LinkedIn Campaign Manager", "Lead gen forms de LinkedIn", "Criterios de cualificación de ventas", "CRM donde entran los leads"]
preguntas:
  - p: "¿Cuántos campos debe tener un lead gen form de LinkedIn?"
    r: "Depende de lo que pidas a cambio, no de un número ideal. En una descarga fría, lo mínimo que venga autocompletado del perfil. En una demo o un presupuesto, aguanta dos o tres preguntas de cualificación. La regla de la skill es que un campo solo entra si su respuesta cambia algo que alguien hace después."
  - p: "¿Las preguntas de cualificación reducen el número de leads?"
    r: "Sí, y esa es parte del trabajo: parte de la gente que no encaja deja de enviar el formulario. Lo que hay que mirar no son los envíos, sino cuántos leads acepta ventas. La skill lo deja escrito antes de lanzar para que la bajada no se lea como un fallo."
  - p: "¿Puedo poner lógica condicional o filtrar respuestas en el formulario de LinkedIn?"
    r: "El formulario nativo recoge, no filtra: ninguna respuesta bloquea el envío. La clasificación ocurre después, con la tabla de ruteo que monta la skill. Si necesitas ramas y validaciones de verdad, el sitio es una landing propia."
  - p: "¿Es mejor un formulario nativo de LinkedIn o una landing propia?"
    r: "El nativo gana en volumen porque los datos vienen rellenados del perfil y no hay carga de página. La landing gana cuando necesitas explicar más, validar campos o controlar la entrega. Si la oferta se entiende en dos frases, el nativo suele rendir mejor."
---

Esta skill diseña el lead gen form de LinkedIn para una oferta concreta: qué campos pides, qué preguntas de cualificación añades y con qué opciones de respuesta, qué dicen el titular, el texto de privacidad y la pantalla de agradecimiento, y qué hace ventas con cada respuesta. Para configurar un lead gen form de LinkedIn Ads parte de dos cosas antes que de los campos: lo que la oferta pide a cambio y el criterio real con el que ventas decide a quién llama.

Compensa cuando vas a lanzar una campaña de generación de leads en LinkedIn y no quieres descubrir dentro de tres semanas que la mitad de los contactos no encajan, y también cuando ya tienes el formulario en marcha pero nadie sabe qué hacer con lo que entra.

## Para qué sirve

El formulario nativo es la pieza más barata de cambiar de toda la campaña y la que más decide quién acaba en tu CRM. Está entre el clic que ya has pagado y el comercial que va a llamar, y casi nunca lo diseña nadie: se copia el de la campaña anterior, se quitan dos campos y se publica.

Hecho así falla por los dos extremos. Por un lado, formularios con solo nombre y correo para pedir una demo: entran muchos registros, ventas llama a ciegas y descubre en la llamada lo que se podía haber preguntado antes. Por otro, formularios con cinco preguntas escritas a mano para descargar una guía, cuando quien descarga una guía todavía no sabe si tiene el problema. En medio aparecen los errores de detalle que nadie revisa: preguntas sin una opción honesta para quien no encaja, así que elige cualquiera y el dato llega falso; texto libre que luego no se puede agrupar; una pantalla de agradecimiento que promete el contenido "en minutos" cuando los leads se descargan a mano los lunes; y respuestas de cualificación que nadie mira porque no hay nada escrito sobre qué hacer con cada una.

Con un prompt suelto sale una lista de campos razonable. Lo que no sale es la decisión de cuántos aguanta esa oferta, ni las opciones de respuesta escritas para que el dato sirva, ni el seguimiento asociado a cada una.

## Cómo trabaja

El orden importa porque cada paso descarta opciones del siguiente.

Primero clasifica la oferta por lo que pide a cambio: fría, intención media o alta intención. Ese nivel fija el presupuesto de fricción, es decir, cuántas preguntas escritas a mano puede soportar el formulario sin matar los envíos. Después elige los campos del perfil uno a uno con una sola pregunta: quién usa este dato y para qué. Lo que viene autocompletado casi no cuesta, y ahí está la ventaja real del formulario nativo.

Solo entonces escribe las preguntas de cualificación, y cada una tiene que cambiar una decisión concreta, contestarse en dos segundos y no estar ya en el perfil. Las opciones de respuesta se trabajan tanto como la pregunta: excluyentes, en el lenguaje del comprador y con una salida honesta para quien no encaja. Luego vienen el titular y la descripción, que repiten la promesa del anuncio, el texto de privacidad y los consentimientos, la pantalla final con su entrega real, y la tabla de ruteo: qué grupo, qué acción, quién y en cuánto tiempo. Termina con las comprobaciones antes de publicar, incluida la de mandar un envío de prueba y ver dónde cae.

Si lo que falla está antes del formulario, en a quién impactas, el trabajo es otro: ahí encaja la [skill de segmentación de audiencias en LinkedIn Ads](/skills/segmentacion-linkedin-ads-b2b). Y si quieres el contexto completo de qué mover y en qué orden, [cómo optimizar los Lead Gen Forms de LinkedIn en B2B](/blog/optimizar-lead-gen-forms-linkedin) lo explica entero.

## Un ejemplo

```text
Usa la skill de diseño de lead gen forms de LinkedIn.

Oferta: auditoría gratuita de 30 minutos sobre la logística de
almacén. Público: responsables de operaciones y de logística en
empresas de distribución de más de 100 empleados en España.
Después del formulario llama Marta en menos de 24 horas y manda
un email con el enlace a la agenda. Ventas solo trabaja a quien
gestiona más de un almacén y tiene un proyecto este año; el
resto va a newsletter. Tenemos política de privacidad en
/privacidad y queremos consentimiento de marketing aparte. Los
leads los bajamos en CSV dos veces por semana.
```

Lo que devuelve es la ficha del formulario lista para copiar en Campaign Manager, con los campos en orden y las dos preguntas de cualificación con sus opciones escritas, el texto de privacidad corto, el mensaje de agradecimiento ajustado al plazo real de contacto, la tabla de qué hace ventas con cada combinación de respuestas, y el aviso de que bajar los leads dos veces por semana no encaja con prometer una llamada en 24 horas.

## Cuándo no usarla

Si el formulario es una página propia de tu web y no el nativo de LinkedIn, lo que necesitas es la [skill de optimización de formulario de captación](/skills/optimizar-formulario-captacion), que sí entra en validaciones, errores y lógica condicional. Si los leads llegan bien y el problema es que nadie los llama, esto no lo arregla. Y si todavía no sabes a quién vas a impactar ni con qué oferta, diseñar el formulario es empezar por el final.
