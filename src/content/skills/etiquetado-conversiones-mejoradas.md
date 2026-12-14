---
title: "Conversiones mejoradas en Google Ads: skill para configurarlas"
description: "Skill que revisa etiquetado, consentimiento y campos del formulario para implantar conversiones mejoradas de leads y detectar fugas de medición en B2B."
nombre: "Conversiones mejoradas y consentimiento"
tema: google-ads
pubDate: 2026-12-14
necesita:
  - "Lista de formularios de lead con su URL y cómo están hechos"
  - "Cómo se mide hoy la conversión y el JSON de GTM si lo hay"
  - "Qué gestor de consentimiento usa la web"
  - "Export del CRM de leads de 90 días con origen e identificador de clic"
  - "Conversiones de Google Ads del mismo periodo"
entrega: "Un diagnóstico de fugas de medición por causa y el plan para implantar las conversiones mejoradas de clientes potenciales, con mapa de campos, revisión del consentimiento y checklist de validación."
herramientas: ["Google Ads", "Google Tag Manager", "gestor de consentimiento", "CRM"]
preguntas:
  - p: "¿Qué diferencia hay entre conversiones mejoradas para web y para clientes potenciales?"
    r: "Las de web envían el email o el teléfono con hash junto a la conversión del formulario. Las de clientes potenciales capturan ese dato al enviar y después se sube desde el CRM una etapa posterior, como lead cualificado, casando por el dato en vez de por el identificador de clic. En B2B con ciclo largo suele interesar la segunda."
  - p: "¿Funcionan las conversiones mejoradas si el usuario rechaza las cookies?"
    r: "Depende de cómo esté configurado el modo de consentimiento y de las señales que se envíen. La skill revisa qué se manda en cada caso y qué deja de medirse, pero la decisión de qué modo usar corresponde al responsable de privacidad."
  - p: "¿Por qué Google Ads cuenta menos leads que mi CRM?"
    r: "Las causas habituales son cookies rechazadas, identificadores de clic que se pierden por el camino, formularios incrustados que la etiqueta no ve y bloqueadores. La skill separa la diferencia por causa e indica cuáles se pueden medir y cuáles solo estimar."
---

Esta skill te dice cómo configurar las conversiones mejoradas de Google Ads en una web B2B: revisa qué formularios pueden capturar el email, cómo llega ese dato a la etiqueta y al CRM, y si el gestor de consentimiento lo deja pasar. A la vez localiza dónde se pierden conversiones por cookies rechazadas, bloqueo o identificadores que no sobreviven, y te deja un plan de implantación con su checklist de validación.

Compensa cuando Google Ads cuenta bastantes menos leads que el CRM, cuando quieres pujar por leads cualificados y no por envíos de formulario, o cuando has activado las conversiones mejoradas y el diagnóstico de la acción sigue diciendo que algo no funciona.

## Para qué sirve

Activar las conversiones mejoradas parece una casilla. En la práctica depende de tres piezas que suelen estar en manos distintas: el formulario (desarrollo o la herramienta del formulario), la etiqueta (quien publica en GTM) y el consentimiento (quien gestiona el banner y la privacidad). Si una falla, la función queda activa y no hace nada.

Hecho a mano, lo habitual es configurar la etiqueta, ver que dispara en vista previa y darlo por cerrado. No se comprueba que el formulario incrustado de la herramienta externa no deja leer el email, que la conversión salta en la página de gracias donde el dato ya no existe, o que el gestor de consentimiento no envía la señal de datos de usuario. Tampoco se cuadra el email que captura la etiqueta con el que luego se sube desde el CRM, y si alguien lo corrige a mano en el CRM, la coincidencia se pierde.

Con un prompt suelto sale el tutorial general de Google, sin mirar tus formularios ni tus datos. Y sin comparar con el CRM no sabes si el problema es de etiquetado, de consentimiento o de bloqueo, que se arreglan de formas muy distintas.

## Cómo trabaja

Primero decide qué variante toca. En B2B con ciclo largo suele ser la de clientes potenciales, porque permite subir después desde el CRM la etapa que de verdad importa. Si no vas a subir nada desde el CRM, te lo dice antes de empezar.

Luego hace el inventario de formularios: cómo están hechos, cuándo dispara la conversión, si la etiqueta puede leer el email y si hay disparos duplicados. Va antes que nada porque mejorar una conversión duplicada solo la duplica mejor.

Después fija el mapa de campos: qué dato se envía, cómo se normaliza, quién hace el hash y qué campo del CRM le corresponde. Las reglas de normalización y hash las manda comprobar en la documentación oficial, en lugar de darlas de memoria.

El consentimiento va a continuación: si el estado por defecto se fija antes de cargar las etiquetas, si se envían todas las señales y qué etiquetas pueden mandar datos antes de que el usuario decida. Describe qué implica cada modo para la medición, pero la decisión la deja al responsable de privacidad.

Por último compara semana a semana los leads de pago del CRM con las conversiones de Google Ads y reparte la diferencia por causa, separando lo que se puede medir (identificador de clic perdido, formularios sin medir) de lo que solo se puede estimar (bloqueadores). Si quieres ir más allá de la etiqueta del navegador, el artículo sobre [conversiones desde servidor en B2B](/blog/conversiones-desde-servidor-b2b) explica cuándo compensa.

## Un ejemplo

```text
Usa la skill de conversiones mejoradas y consentimiento.

Tenemos tres formularios: contacto (HTML propio), demo (formulario
del CRM incrustado) y descarga de un informe. La conversión de
Google Ads se mide con una etiqueta en GTM; te adjunto el JSON.
El banner es de una herramienta externa conectada a GTM.

Te paso el export del CRM de los últimos 90 días con origen y el
campo donde guardamos el gclid, y las conversiones semanales de
Google Ads. Queremos pujar por lead cualificado.
```

Devuelve un veredicto breve con la variante recomendada y el bloqueo principal, una tabla por formulario con lo que falla y su arreglo, el mapa de campos del formulario a la etiqueta y al CRM, la revisión del consentimiento con cada comprobación marcada como correcta, fallo o sin verificar, y la tabla de fugas con su nivel de confianza. Cierra con el plan por fases, quién hace cada cosa y lo que queda pendiente de confirmar en vista previa.

## Cuándo no usarla

Si lo que necesitas es decidir qué etapas del CRM subir como conversión, con qué valor y en qué ventana, eso lo resuelve el [mapa de conversiones offline](/skills/mapa-conversiones-offline); esta skill deja lista la captura del dato que esa subida necesita. Si el contenedor de GTM es un caos de etiquetas heredadas, empieza por la [auditoría de GTM y consentimiento](/skills/auditoria-consentimiento-gtm-b2b) y vuelve aquí después.

No sustituye una revisión legal del banner ni de la política de privacidad. No publica cambios en GTM ni sube conversiones: alguien con permisos tiene que hacerlo y probarlo. Y si la web casi no genera leads, el problema no es de medición: con pocos datos, ninguna mejora de coincidencia va a dar a la puja señal suficiente.
