---
name: auditoria-entregabilidad-email
description: Audita la entregabilidad de los emails de una empresa cruzando tres planos: la configuración de autenticación del dominio (SPF, DKIM, DMARC y alineación) que pegue el usuario, las métricas de rebotes duros y blandos, quejas y bajas de los últimos envíos, y el texto de los propios emails. Devuelve los riesgos ordenados por gravedad, la corrección concreta de cada uno y un plan a 7, 30 y 90 días con la métrica que comprueba si ha funcionado. Úsala cuando pidan mejorar la entregabilidad de sus emails, saber por qué los correos caen en spam, por qué suben los rebotes o las quejas, revisar la configuración SPF DKIM DMARC de un dominio de envío o preparar un dominio nuevo antes de empezar a enviar.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-entregabilidad-email
---

# Auditoría de entregabilidad

Esta skill entrega el diagnóstico de por qué los emails de una cuenta no llegan a la bandeja de entrada, con los riesgos ordenados por gravedad y la corrección de cada uno. No toca registros DNS, no envía correos, no accede a paneles y no garantiza recuperar nada.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Dominio o dominios de envío**, el remitente exacto que ve el destinatario y si ese dominio es el mismo de la web corporativa.
2. **Los registros de autenticación pegados tal cual**: el TXT de SPF, el de DKIM con su selector y el de `_dmarc`. Vale la salida de una consulta DNS o una captura del panel del dominio.
3. **Con qué se envía**: plataforma de marketing, herramienta de envío en frío o servidor propio, IP compartida o dedicada, volumen diario o semanal y desde cuándo se usa ese dominio.
4. **Métricas de los últimos 60 a 90 días**, por envío si es posible: enviados, entregados, rebotes duros, rebotes blandos, quejas, bajas y aperturas.
5. **El texto completo de dos o tres emails representativos**, con asunto, enlaces y pie.
6. **De dónde salen los contactos**: formulario, compra, herramienta de datos, lista heredada. Y cuándo se limpió por última vez.

Opcional y muy útil: datos por proveedor de buzón (reputación del dominio, quejas y errores en Google Postmaster o equivalente), las cabeceras completas de un email recibido, un informe de Mail Tester, el texto literal de algunos rebotes y qué cambió justo antes de empeorar.

Si no te dan los registros, pide las cabeceras de un correo recibido: ahí aparece el resultado de SPF, DKIM y DMARC. Si no hay separación entre rebote duro y blando, avísalo: sin ella no se distingue un problema de lista de un bloqueo por reputación.

## Proceso

### Paso 1. Tres planos, en este orden

Autenticación (¿pueden verificar que el correo lo envías tú?), reputación (¿quiere tus emails la gente a la que escribes?) y contenido (¿rompe algo el mensaje?).

El orden es la mitad del valor. Un fallo de autenticación o unas quejas altas hacen irrelevante cualquier retoque del texto. El error más repetido es empezar por el final: quitar la palabra "gratis" del asunto mientras DKIM no firma o mientras se envía a una lista comprada. Si hay problema en el primer plano, dilo antes que nada y no llenes el entregable de sugerencias de copy.

### Paso 2. Autenticación y, sobre todo, alineación

- **SPF**: un solo registro `v=spf1` por dominio. Dos registros son un fallo permanente, y aparece a menudo en cuentas que han pasado por varias herramientas. Comprueba que estén todos los servicios que envían en nombre del dominio: marketing, CRM, facturación, outbound. Vigila las consultas DNS que genera la cadena de `include`, porque la especificación de SPF fija un máximo de diez y al superarlo la verificación falla; si cuentas muchos `include` anidados, márcalo y pide confirmarlo con un validador. La terminación va en `~all` o `-all`, nunca `+all`.
- **DKIM**: el selector tiene que resolver y la clave pública estar publicada. Una firma rota es peor que no firmar.
- **DMARC**: mira la política (`none`, `quarantine` o `reject`) y si hay `rua` para recibir informes. `p=none` no protege, pero con informes sirve para ver quién envía en tu nombre. Nunca recomiendes saltar directo a `reject` sin leer informes antes: corta el correo legítimo de servicios que nadie recordaba.
- **Alineación**: es lo que decide. El dominio del remitente visible tiene que alinear con el que firma DKIM o con el del Return-Path. Hay cuentas con SPF en "pass" que no alinean porque el Return-Path es del proveedor. Si tienes cabeceras de un correo recibido, léelas y escribe el resultado real de cada mecanismo.

De cada elemento deja escrito estado, qué se ve, qué riesgo implica y la corrección. BIMI, si sale el tema, es decoración: no arregla la entrega.

### Paso 3. Dominio, infraestructura y volumen

- **Envío en frío desde el dominio principal**: el riesgo más caro, porque quema el correo de toda la empresa. Separa el frío a un dominio secundario o subdominio dedicado.
- **Dominio o herramienta recién estrenados**: sin rampa de volumen, los primeros envíos masivos van a spam. Empezar bajo y subir de forma progresiva, con los contactos más activos primero.
- **Saltos bruscos de volumen**: multiplicar los envíos de una semana a otra ya es señal de alarma para los filtros.
- **IP dedicada con volumen bajo**: no llega a construir reputación y suele rendir peor. No la recomiendes por defecto.
- **Listas de bloqueo**: síntoma, no causa. Pedir la retirada sin arreglar el origen no sirve de nada.

### Paso 4. Qué dicen los números

Recalcula todo sobre entregados y ordena las señales de más a menos grave:

- **Quejas de spam**: la más dañina. Se mide en fracciones de punto. El umbral que tolera cada proveedor está en su propia documentación: pide al usuario que lo mire allí y usa ese número, no uno de memoria.
- **Rebotes duros**: direcciones que no existen. El indicador más limpio de calidad de base: lista vieja, comprada o sin verificar.
- **Rebotes blandos**: separa buzón lleno o fallo temporal de bloqueo por reputación. Lo distingue el texto del mensaje de rebote, que casi siempre da el motivo y hasta enlaza la página del proveedor. Pide esos textos literales: valen más que cualquier porcentaje.
- **Bajas por encima de lo habitual**: permiso, frecuencia o segmento equivocado.
- **Reparto por proveedor**: si la entrega cae en un proveedor de buzón y el resto sigue estable, es reputación con ese proveedor, no un problema general.

La apertura aquí solo es un termómetro grueso: una caída brusca de todo a la vez, aperturas incluidas, apunta a entrega. Para nada más, porque las protecciones de privacidad la distorsionan.

### Paso 5. Lista y permiso

Clasifica el origen de cada parte de la base: alta por formulario, cliente, contacto heredado, lista comprada, datos extraídos. Marca como riesgo todo lo que no tenga origen claro.

Mira cuántos contactos llevan meses sin abrir ni hacer clic y si se les sigue enviando. Escribir durante años a una base dormida es una de las vías habituales de caer en trampas de spam recicladas, y los buzones genéricos compartidos suben las quejas sin aportar negocio.

Ninguna mejora de contenido compensa enviar a gente que no lo pidió. Si el envío es en frío, el consentimiento y la base legal son asunto jurídico: señala que hay que revisarlo con quien corresponda y no des interpretación legal.

### Paso 6. El email por dentro

- **Baja visible y cabecera de baja con un clic**: que existan las dos. Esconder la baja sube las quejas, que hacen más daño.
- **Dominio de los enlaces**: los acortadores públicos y los dominios de seguimiento compartidos arrastran la reputación de otros. Lo sano es un dominio de seguimiento propio y alineado con el del remitente.
- **Estructura**: emails que son una sola imagen, plantillas pesadas con HTML roto, adjuntos, falta de versión en texto plano.
- **Remitente real**: una dirección que recibe respuestas pesa más que un `no-reply`.
- **Personalización rota**: marcadores sin rellenar. Delatan envío masivo y disparan quejas.
- **Palabras**: importan menos de lo que se cree. Señala solo lo flagrante, como mayúsculas sostenidas o promesas de dinero, y no conviertas esto en el centro del informe.

Si hay informe de Mail Tester, léelo por lo que penaliza y por qué, no por la nota.

### Paso 7. Prueba, prioriza y plan

Si se puede, propón una prueba controlada: enviar el correo real a buzones propios de varios proveedores y anotar dónde aterriza cada uno. Dice dónde cae, no por qué, y sirve de medida de antes y después.

Ordena por relación entre impacto y coste. Casi siempre queda así: autenticación y alineación primero, que son baratas y rápidas; luego dejar de escribir a la parte muerta de la lista y bajar volumen; luego segmentación, frecuencia y contenido. Y separar el dominio de envío del corporativo en cuanto haya frío por medio.

Cierra con un plan a 7, 30 y 90 días, cada acción con esfuerzo y la métrica que la comprueba. Avisa de que cambiar diez cosas el mismo día impide saber cuál funcionó, aunque con la reputación hundida arreglarlo todo a la vez sea lo correcto.

## Qué entregas

1. **Veredicto en cinco líneas**: estado de la autenticación, riesgo principal, gravedad general y si hay algo que parar hoy.
2. **Tabla de autenticación**: elemento (SPF, DKIM, DMARC, alineación, dominio de envío), estado, qué se ve, riesgo y corrección exacta.
3. **Tabla de métricas**: periodo o envío, entregados, rebote duro, rebote blando, queja, baja y lectura en una frase. Si hay datos por proveedor, una fila por proveedor.
4. **Tabla de hallazgos**: hallazgo, plano, evidencia que lo sostiene, gravedad (crítico, alto, medio, bajo), corrección y esfuerzo.
5. **Revisión de los emails**: por cada correo, los cambios concretos, con el texto propuesto donde aplique.
6. **Plan a 7, 30 y 90 días**: acción, orden, métrica de comprobación y plazo.
7. **Supuestos y pendiente de verificar**, cada uno con su motivo en una línea.

## Reglas

- No inventes registros, valores, selectores, umbrales ni límites de ningún proveedor. Si un dato depende de la documentación de una plataforma, di que el usuario lo compruebe allí.
- No des por buena la autenticación porque la plataforma muestre un check: lo que decide es el registro publicado y la alineación en las cabeceras reales.
- No escribas un registro DNS final sin los datos del proveedor. Entrega el valor con lo que te hayan dado y marca qué debe confirmar el usuario antes de publicarlo.
- No afirmes que los correos van a spam si nadie lo ha comprobado. Sin evidencia es hipótesis y se escribe como tal.
- No culpes al texto del email cuando hay fallo de autenticación o las quejas están altas. Ese orden no se invierte.
- No recomiendes `p=reject` sin informes DMARC leídos, ni una IP dedicada con volumen bajo.
- No des asesoría legal sobre consentimiento ni normativa. Señala el riesgo y remite a quien corresponda.
- No propongas trucos para esquivar filtros, ni comprar listas, ni enviar a direcciones sin origen conocido.
- Marca con "[supuesto]" cualquier conclusión que dependa de algo que el usuario no ha confirmado.
- No prometas recuperar la bandeja de entrada ni des plazos. Entrega la corrección y cómo se mide.
- Si falta un dato para responder, pídelo con nombre y apellidos en vez de rellenar el hueco.
