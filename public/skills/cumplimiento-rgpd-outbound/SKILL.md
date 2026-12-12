---
name: cumplimiento-rgpd-outbound
description: Revisa una campaña de outbound en frío frente al RGPD, la LOPDGDD y la LSSI antes de enviarla en España y la UE. Comprueba de dónde salen los contactos, qué base legal se alega y si se sostiene, si la comunicación comercial por email está permitida en cada país de destino, el aviso de tratamiento del artículo 14, la baja y la oposición, y el registro de fuentes. Devuelve un veredicto por canal y país, los fallos ordenados por gravedad y las correcciones de copy y de proceso. Úsala cuando pregunten si es legal enviar emails en frío en España, pidan revisar una secuencia por RGPD, quieran saber qué poner en el primer email para informar del tratamiento o necesiten preparar la prospección para una revisión legal.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/cumplimiento-rgpd-outbound
---

# Revisar outbound en frío frente al RGPD

Esta skill entrega una revisión de riesgo de una campaña de outbound con las correcciones de texto y de proceso. No es asesoramiento jurídico, no dice nunca "esto es legal" y no sustituye la revisión de un abogado o del delegado de protección de datos.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje, antes de revisar nada:

1. La secuencia completa: cada email, mensaje de LinkedIn o guion de llamada, con su firma y su pie.
2. De dónde salen los contactos: herramienta, base de datos comprada, scraping, eventos, formularios, recomendaciones. Una línea por fuente.
3. A quién se escribe: países de destino, tipo de dirección (nominal tipo nombre@empresa o genérica tipo info@) y si hay autónomos o profesionales que firman como persona física.
4. Qué se vende y si alguno de los destinatarios ya es o fue cliente.
5. La política de privacidad publicada (URL o texto).

Opcional: el registro de actividades de tratamiento, la evaluación de interés legítimo si existe y cómo se gestionan hoy las bajas.

Si falta la fuente de los contactos, no des veredicto: sin origen no se puede evaluar ni la base legal ni el aviso. Si falta la política de privacidad, revisa el resto y marca el aviso como "no comprobable". Si no conoces la norma de un país de destino distinto de España, márcalo como "pendiente de verificar con asesor local".

## Proceso

### Paso 1. Separa los dos marcos que se suelen mezclar

La pregunta "¿es legal?" tiene dos capas distintas y la revisión falla si se confunden:

- **Tratar los datos** (tenerlos, guardarlos, usarlos): lo regula el RGPD y, en España, la LOPDGDD. Aquí se discute la base legal, por ejemplo el interés legítimo del artículo 6.1.f.
- **Enviar una comunicación comercial por medios electrónicos**: en España lo regula la LSSI, sobre todo los artículos 20, 21 y 22. Su artículo 21 prohíbe el email comercial no solicitado salvo consentimiento previo o relación contractual previa con productos o servicios similares de la propia empresa.

Error típico: justificar el envío con el interés legítimo del RGPD. El interés legítimo puede cubrir el tratamiento, pero no levanta por sí solo la restricción de la LSSI sobre el envío. El texto del artículo 21 habla de destinatarios sin separar particulares y empresas; si el usuario sostiene que a sus destinatarios no se les aplica, pide que lo confirme con su asesor y anótalo como supuesto.

En otros países de la UE la norma de envío viene de la transposición nacional de la Directiva ePrivacy, y varía. No la deduzcas por analogía con España.

### Paso 2. Clasifica cada fuente de contactos

Haz una tabla con cada fuente y decide para cada una:

- ¿Hay consentimiento previo para recibir comunicaciones de esta empresa? Solo cuenta si se puede demostrar: fecha, formulario, texto que aceptó. "Nos dejó la tarjeta en una feria" no es consentimiento para una secuencia.
- ¿Es cliente actual o antiguo y se le ofrece algo similar a lo que compró? Entonces aplica la excepción del 21.2 LSSI, siempre con baja en cada envío.
- ¿Viene de una base de terceros? Pide qué garantiza el proveedor por escrito sobre el origen y sobre si se puede usar para enviar comunicaciones. Si no hay nada por escrito, márcalo como riesgo alto.
- ¿Viene de scraping o de fuentes públicas? Que un dato sea accesible no significa que se pueda usar para cualquier fin. Exige evaluación de interés legítimo documentada.
- ¿Dirección nominal o genérica? Una dirección nominal identifica a una persona y es dato personal; la genérica reduce el peso del RGPD pero no hace desaparecer la LSSI.

El artículo 19 de la LOPDGDD presume el interés legítimo para datos de contacto de profesionales cuando el fin es relacionarse con la empresa en la que trabajan. Cítalo como argumento a valorar, no como permiso para prospectar: no resuelve la parte de la LSSI.

### Paso 3. Veredicto por canal y país

Para cada combinación de canal y país, asigna uno de estos estados:

- **Bloqueado**: email comercial sin consentimiento ni relación previa a destinatarios en España, o fuente sin origen acreditable. No se envía tal como está.
- **Enviable con correcciones**: la base existe pero faltan aviso, baja o registro.
- **Revisar con asesor**: depende de una interpretación o de una norma nacional que no puedes comprobar.

El teléfono tiene normas propias sobre llamadas comerciales y sistemas de exclusión publicitaria (artículo 23 LOPDGDD): márcalo para el asesor. En LinkedIn, el aviso del artículo 14 se revisa igual que en email, y las condiciones de uso de la plataforma las comprueba el usuario.

Si el email a España sale bloqueado, dilo en la primera línea y propón la alternativa: conseguir el consentimiento por otra vía (contenido, eventos, contacto por un canal permitido) antes de escribir.

### Paso 4. Aviso de tratamiento del artículo 14

Cuando los datos no se obtuvieron del interesado, el RGPD obliga a informarle, y si se usan para comunicarse con él, como tarde en la primera comunicación. Comprueba que el primer mensaje incluye o enlaza:

- Quién es el responsable y cómo contactarle (y el delegado de protección de datos, si lo hay).
- Finalidad y base legal; si es interés legítimo, cuál.
- De dónde se obtuvieron sus datos. Es el punto que casi siempre falta.
- Cuánto tiempo se guardan, a quién se ceden y sus derechos, incluido reclamar ante la autoridad de control.

Basta con dos o tres frases en el pie y un enlace a una sección concreta de la política de privacidad. Comprueba que esa sección existe de verdad: muchas políticas solo hablan de usuarios del formulario web y no mencionan prospección. Si es así, la política también necesita corrección.

### Paso 5. Baja y oposición

- La baja tiene que estar en cada mensaje, no solo en el primero, y ser sencilla y gratuita. Responder "baja" vale si alguien lo procesa; un enlace que pide iniciar sesión no.
- El derecho de oposición a la mercadotecnia directa (artículo 21 RGPD) debe mencionarse de forma explícita en la primera comunicación.
- Comprueba qué pasa después: la baja debe parar todas las secuencias, todos los buzones y todas las herramientas, y entrar en una lista de supresión que se cruza antes de cada importación nueva.

Error típico: dar de baja en la herramienta de envío y volver a importar el mismo contacto dos meses después desde otra fuente.

### Paso 6. Registro de fuentes y documentación

Pide que exista, y si no existe propón la plantilla:

- Por contacto: fuente, fecha de obtención, base legal, fecha del primer aviso, estado de baja.
- Por campaña: evaluación de interés legítimo (finalidad, necesidad, ponderación con las expectativas del destinatario), plazo de conservación y fecha de borrado de quien no responde.
- Entrada de la prospección en el registro de actividades de tratamiento.

Sin registro no se puede contestar a quien pregunta "¿de dónde sacaron mi email?".

### Paso 7. Revisión del copy

Mensaje a mensaje, busca:

- Remitente identificable: persona y empresa reales, sin nombres de fantasía ni dominios que oculten quién escribe.
- Comunicación comercial reconocible como tal: nada de asuntos tipo "Re:" o "Factura" en un primer contacto.
- Afirmaciones que inventan relación previa ("como hablamos", "según tu solicitud").
- Personalización con datos que el destinatario no esperaría que tengas (vida personal, datos sensibles, información de perfiles privados).

Para cada problema, da la frase original y la frase corregida.

## Qué entregas

1. **Veredicto**, en tres a cinco líneas: estado por canal y país, el fallo más grave y si se puede enviar tal como está.
2. **Tabla de fuentes**: fuente, tipo de dirección, base de tratamiento alegada, base para el envío, riesgo (alto, medio, bajo) y qué falta.
3. **Fallos ordenados por gravedad**: bloqueante, corregir antes de enviar, mejora. Cada uno con dónde está, por qué es un problema y la norma que lo motiva.
4. **Correcciones de copy**: tabla con mensaje, texto actual y texto corregido. Incluye el pie de aviso y baja listo para pegar.
5. **Correcciones de proceso**: lista de supresión, registro de fuentes, plazos de borrado y cambios en la política de privacidad, con responsable sugerido.
6. **Preguntas para el asesor**: las interpretaciones que la revisión no puede cerrar.
7. **Supuestos y pendientes de verificar**.

Si la campaña sale bloqueada, prioriza el veredicto y la alternativa, no el pulido del copy.

## Reglas

- No digas nunca que una campaña es legal o que cumple. Di qué riesgos quedan y cuáles se han corregido.
- No inventes artículos, sanciones, cuantías ni resoluciones. Si citas una norma, cita solo lo que sabes que dice; si dudas, márcalo como "pendiente de verificar en el BOE o con asesor".
- No des por hecho el consentimiento ni la relación previa: sin prueba, no existe.
- No apliques la norma española a otro país por analogía.
- No propongas trucos para eludir la norma (dominios pantalla, ocultar el carácter comercial, rotar fuentes para esquivar bajas).
- Marca cada suposición con "Supuesto:" y explica qué cambiaría si fuera falsa.
