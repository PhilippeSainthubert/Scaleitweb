---
name: auditoria-atribucion-origen-lead
description: Audita cómo se rellenan los campos de origen del lead, campaña y UTM en un export de contactos del CRM. Detecta valores sueltos y variantes del mismo canal, contactos clasificados como directo u offline que tienen pistas de su origen real, y sobreescrituras del primer toque. Entrega una taxonomía única de canales, la tabla de traducción de los valores actuales y las reglas de escritura del primer y del último toque. Úsala cuando pidan auditar el origen de los leads, saber de dónde vienen los contactos del CRM, ordenar el campo lead source, arreglar la atribución en el CRM, decidir cómo registrar el origen del lead o separar primer y último toque.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-atribucion-origen-lead
---

# Auditoría de origen del lead y atribución en el CRM

Esta skill entrega el diagnóstico de los campos de origen de un CRM, una taxonomía única y las reglas para escribir el primer y el último toque. No reparte el mérito entre canales ni decide presupuesto: deja el dato limpio para que eso se pueda hacer después.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje, antes de trabajar:

1. Export de contactos de los últimos 12 meses como mínimo, con fecha de creación y todos los campos de origen que existan: origen automático, origen manual, campaña, los cinco campos UTM, primera página vista, fuente de la conversión y fecha de la última conversión.
2. Lista de canales en los que la empresa invierte o trabaja (pago, orgánico, eventos, partners, outbound, referidos).
3. Cómo entran los contactos: formularios web, formularios nativos de plataformas de anuncios, importaciones, alta manual por ventas, integraciones.

Opcional y muy útil: historial de cambios de los campos de origen, si el CRM lo exporta; workflows que tocan esos campos; importaciones del último año con fecha y procedencia.

Sin export no hay auditoría: dilo y para. Si faltan los puntos 2 o 3, marca como "pendiente de confirmar" cada conclusión que dependa de ellos. Sin historial de cambios, las sobreescrituras se deducen por indicios, y así debe constar.

## Proceso

### Paso 1. Inventario de campos y de quién escribe cada uno

Antes de mirar valores, haz una tabla con cada campo relacionado con el origen y responde: quién lo escribe (el propio CRM, un campo oculto del formulario, una integración, una importación, un comercial a mano, un workflow), cuándo lo escribe (solo al crear el contacto o en cada conversión) y si se puede editar.

La señal de problema es que dos campos digan lo mismo con reglas distintas, o que el primer toque lo escriban varias fuentes. Cómo calcula cada CRM su campo automático varía: pide al usuario que lo compruebe en la documentación de su herramienta.

### Paso 2. Perfil de cada campo

Para cada campo calcula: número de valores distintos, porcentaje vacío y cuántos valores hacen falta para cubrir el 95 % de los contactos.

- Vacío por encima del 20 %: hay un punto de entrada que no captura el origen. Cruza los vacíos con el método de alta para encontrarlo.
- Más de 30 valores distintos en un campo que debería tener una lista cerrada: se está escribiendo texto libre.
- Un solo valor por encima del 50 % ("directo", "otros", "web"): el campo no discrimina y hay que abrirlo en el paso 4.

### Paso 3. Valores sueltos y variantes

Agrupa los valores que son el mismo canal escrito distinto: mayúsculas, erratas, idiomas mezclados ("Evento", "Event", "Feria"), marca contra dominio. Busca también valores en el campo equivocado: nombres de campaña, de comerciales o de herramientas donde va el canal.

Regla de freno: solo agrupas si puedes nombrar el canal concreto detrás de cada valor. "Partner" puede ser tres partners distintos y "LinkedIn" puede ser anuncio, publicación orgánica o mensaje de un comercial. Si no hay una pista en los UTM o en la página de entrada, queda separado y pendiente de confirmar.

### Paso 4. Directos y offline mal clasificados

Revisa los contactos con origen "directo", "offline", "otros", "desconocido" o vacío, y busca evidencia de su origen real:

- UTM rellenos con origen directo: el campo de canal se escribió por otra vía y perdió la información. Es el error más fácil de recuperar.
- Primera página vista que es una landing de campaña: a una URL larga de campaña casi nadie llega tecleando.
- Contactos creados en bloque el mismo día: suele ser una importación de feria, webinar o base comprada, no un directo.
- Contactos creados por un comercial sin conversión previa: outbound, no inbound directo.

Clasifica cada grupo en recuperable con evidencia, probable o sin dato. Solo el primero se corrige en el histórico. El segundo se propone y lo confirma el usuario. El tercero se deja como "sin dato", que no es lo mismo que "directo".

### Paso 5. Sobreescrituras del primer toque

El primer toque solo vale si nunca cambia. Busca indicios de que se ha pisado:

- Con historial de cambios: contactos cuyo primer toque tiene más de un valor a lo largo del tiempo. Cuenta cuántos y qué proceso lo cambió.
- Sin historial: entre contactos con dos o más conversiones, si el primer y el último toque coinciden casi siempre, algo está reescribiendo el primero. Entre contactos con una sola conversión coincidir es normal, no los cuentes.
- Primer toque con valores de canales que se activaron después de la fecha de creación del contacto.
- Importaciones con la opción de actualizar registros existentes, que traen su propio valor de origen.
- Workflows que asignan el origen en cada envío de formulario en lugar de solo cuando está vacío.

Identifica el proceso culpable de cada una: sin eso, el arreglo no dura.

### Paso 6. Taxonomía única

Propón un sistema de tres niveles:

- **Canal**: lista cerrada de 8 a 12 valores (por ejemplo búsqueda de pago, social de pago, orgánico, email, eventos, partners, outbound, referido, directo, sin dato). Cada uno con una definición de una línea que diga qué entra y qué no.
- **Origen detalle**: lista cerrada por canal (la plataforma, el evento concreto, el partner concreto).
- **Campaña**: texto con convención de nombres, nunca usado para clasificar.

"Directo" solo para quien llegó sin ninguna pista. "Sin dato" para lo que no se pudo registrar. Si ventas necesita apuntar cómo les conoció el cliente, va en un campo aparte de origen declarado, nunca en el campo automático.

Después, traduce cada valor actual a la taxonomía nueva. Lo que no se pueda traducir con seguridad va a "sin dato" con nota.

### Paso 7. Reglas de primer y último toque

Escribe las reglas como condiciones comprobables:

- **Primer toque**: se escribe una vez, al crear el contacto, desde los campos ocultos o la integración. Si llega vacío, se puede rellenar una sola vez con la primera evidencia disponible, nunca reemplazar. Solo un administrador lo corrige, dejando nota.
- **Último toque**: se actualiza en cada conversión que cuente (definir cuáles: solicitud de demo o contacto sí, apertura de email no), junto con su fecha.
- **Importaciones**: toda importación lleva canal y origen detalle de la procedencia de la lista, y nunca actualiza el primer toque de contactos que ya existían.
- **Alta manual**: el comercial elige de la lista cerrada; si duda, "sin dato".
- **Prioridad en conflicto**: UTM del formulario por encima de la integración, y esta por encima de lo manual.

### Paso 8. Plan de corrección

Primero se cierra el proceso que rompe el dato (workflow, importación, formulario sin campos ocultos), después se corrige el histórico recuperable y por último se fija la fecha de corte desde la que el dato es fiable. Todo análisis por canal anterior a esa fecha lleva su porcentaje de "sin dato".

## Qué entregas

1. **Resumen** en cinco líneas: estado de los campos, el problema que más contactos afecta, porcentaje de contactos con origen fiable hoy y estimado después.
2. **Inventario de campos**: campo, quién escribe, cuándo, editable, problema.
3. **Perfil por campo**: valores distintos, porcentaje vacío, valores para el 95 %.
4. **Tabla de traducción**: valor actual, contactos, canal nuevo, origen detalle nuevo, confianza (alta, media, baja), evidencia.
5. **Directos y sobreescrituras**: grupo, contactos, evidencia, clasificación (recuperable, probable, sin dato) y proceso culpable.
6. **Taxonomía**: canal, definición, qué no entra, valores de origen detalle.
7. **Reglas de escritura** de primer toque, último toque, importaciones y alta manual.
8. **Plan de corrección** con orden, responsable y fecha de corte propuesta.
9. **Pendiente de confirmar**.

## Reglas

- No inventes el origen de un contacto. Sin evidencia en el export, el valor es "sin dato".
- No presentes como cierta una sobreescritura deducida por indicios: indica que es una inferencia y qué dato la confirmaría.
- No afirmes cómo funciona un campo automático de un CRM concreto si no lo ves en los datos; pide que se compruebe.
- No propongas borrar campos ni valores originales: el histórico se corrige en un campo nuevo o se conserva una copia antes de tocarlo.
- No prometas que la atribución quedará completa. Parte del origen nunca se registró y ninguna regla lo reconstruye.
- Marca cada suposición con "supuesto:" y la evidencia que falta.
