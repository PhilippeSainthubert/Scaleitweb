---
title: "Cómo registrar el origen del lead en el CRM: skill de auditoría"
description: "Skill que audita el origen, la campaña y las UTM de tus contactos del CRM y fija una taxonomía única con reglas de primer y último toque."
nombre: "Auditoría de origen del lead y atribución en el CRM"
tema: crm
pubDate: 2026-12-12
necesita:
  - "Export de contactos de 12 meses con fecha de alta y todos los campos de origen y UTM"
  - "Los canales en los que trabaja la empresa"
  - "Cómo entran los contactos: formularios, importaciones, alta manual, integraciones"
  - "Opcional: historial de cambios de los campos de origen y workflows que los tocan"
entrega: "El diagnóstico de los campos de origen con valores sueltos, directos mal clasificados y sobreescrituras, la taxonomía única de canales con la tabla de traducción de los valores actuales y las reglas de escritura del primer y del último toque, con el plan de corrección."
herramientas: ["Export de contactos con UTM", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué diferencia hay entre el origen de primer toque y el de último toque?"
    r: "El primer toque es el canal por el que el contacto llegó la primera vez y no debería cambiar nunca. El último toque es el canal de su conversión más reciente y se actualiza cada vez que vuelve a convertir. Si guardas los dos en el mismo campo, pierdes uno de ellos."
  - p: "¿Se puede recuperar el origen de los contactos que están como directo?"
    r: "Solo de una parte. Si el contacto tiene UTM rellenos, entró por una landing de campaña o llegó en una importación con fecha conocida, hay evidencia para corregirlo. El resto se marca como sin dato, que es más honesto que dejarlo como directo."
  - p: "¿Puede el comercial poner el origen a mano?"
    r: "Sí, pero en un campo aparte de origen declarado y eligiendo de una lista cerrada. Mezclar lo que escribe ventas con lo que captura el formulario es una de las causas más habituales de que el primer toque quede pisado."
  - p: "¿En qué se diferencia de la skill de limpieza de UTMs?"
    r: "La limpieza de UTMs trabaja sobre los informes de GA4, a nivel de sesión. Esta trabaja sobre los contactos del CRM, que es donde el origen se cruza con oportunidades y clientes, y fija qué campo se escribe, cuándo y quién puede cambiarlo."
---

Esta skill audita cómo se está registrando el origen del lead en tu CRM y te deja las reglas para registrarlo bien a partir de ahora: una taxonomía única de canales, un primer toque que se escribe una vez y no se toca, y un último toque que se actualiza en cada conversión. Parte de un export de contactos con sus campos de origen, campaña y UTM, y devuelve qué valores sobran, qué contactos están mal clasificados y qué procesos están pisando el dato.

Compensa cuando el campo de origen tiene decenas de valores escritos a mano, cuando "directo" u "otros" se llevan una parte grande de los contactos, o cuando alguien pregunta qué canal trae clientes y nadie se fía de la respuesta.

## Para qué sirve

El origen del lead suele romperse sin que nadie lo note. Un formulario sin campos ocultos manda los contactos a vacío. Una importación de feria actualiza registros que ya existían y les cambia el origen. Un workflow asigna el canal en cada envío de formulario, así que el primer toque acaba diciendo lo mismo que el último. Y los comerciales escriben "LinkedIn", "linkedin" y "Linkedin Sales" en el mismo campo.

Hecho a mano, el error típico es normalizar los textos y dar el trabajo por terminado. Los valores quedan bonitos, pero el workflow sigue reescribiendo el primer toque y en tres meses el problema ha vuelto. El otro error es convertir en directo todo lo que no se entiende, cuando una parte tiene pistas claras de su origen real y otra simplemente no tiene dato.

Con un prompt suelto obtienes la explicación genérica de primer y último toque y una lista de canales de manual, sin mirar tus contactos ni encontrar qué proceso rompe el dato. Y sin un origen fiable en el CRM, cualquier lectura de [calidad de lead por fuente](/skills/calidad-de-lead-por-fuente) parte de filas mal sumadas.

## Cómo trabaja

Empieza por el inventario de campos: quién escribe cada uno, en qué momento y si se puede editar. Antes de mirar un solo valor ya suele verse el problema, porque aparecen dos campos que dicen lo mismo con reglas distintas o un primer toque que escriben varios procesos.

Después perfila cada campo (valores distintos, porcentaje vacío, cuántos valores cubren el 95 % de los contactos) y agrupa las variantes del mismo canal, con una regla de freno: si no se puede nombrar el canal concreto detrás de un valor genérico, no se agrupa.

Luego abre los directos y los vacíos buscando evidencia (UTM rellenos, landing de campaña como primera página, altas en bloque el mismo día, altas de un comercial sin conversión previa) y busca sobreescrituras del primer toque, con historial de cambios si lo hay o por indicios si no.

Solo al final propone la taxonomía y las reglas. El orden importa: una lista de canales diseñada antes de saber qué procesos rompen el dato se vuelve a ensuciar en cuanto vuelve a pasar la siguiente importación.

## Un ejemplo

```text
Usa la skill de auditoría de origen del lead y atribución en el CRM.

Te paso el export de contactos de los últimos 12 meses con fecha
de alta, origen automático, origen manual, campaña, los cinco
campos UTM y primera página vista.

Trabajamos con Google Ads, LinkedIn Ads, newsletter, dos ferias
al año, un partner de implantación y outbound de dos comerciales.
Los contactos entran por formularios de la web, por los formularios
nativos de LinkedIn, por importaciones después de cada feria y
porque los comerciales los dan de alta a mano.

No tengo el historial de cambios de los campos.
```

Lo que devuelve es el inventario de campos con su problema, la tabla de traducción de cada valor actual al canal nuevo con su nivel de confianza, los grupos de directos y de sobreescrituras con su evidencia y el proceso que los causa, la taxonomía con la definición de cada canal, las reglas de escritura de primer toque, último toque, importaciones y alta manual, y el plan de corrección con su fecha de corte. Como en el ejemplo no hay historial de cambios, las sobreescrituras salen marcadas como inferencias, con el dato que las confirmaría.

## Cuándo no usarla

No reparte el mérito entre canales ni dice dónde invertir. Deja el dato preparado para eso. Si lo que quieres es una convención de nombres para los enlaces que se crean a partir de ahora, usa el [sistema de nomenclatura de UTMs](/skills/nomenclatura-utm-b2b).

No reconstruye lo que nunca se registró. Una parte de los contactos se quedará en "sin dato", y la skill lo dice en vez de rellenarlo. Para los canales que no dejan clic, como una recomendación o un pódcast, lo que funciona es preguntar al lead con una [pregunta de cómo nos conociste](/skills/encuesta-atribucion-autoreportada).

Tampoco sirve con muy pocos contactos: con unas decenas al año, las reglas sirven igual, pero los porcentajes del diagnóstico no dicen nada.
