---
title: "Skill para limpiar una base de datos de emails antes de enviar"
description: "Cómo limpiar una base de datos de emails: una skill que marca duplicados, inválidos, genéricos y bajas, y decide qué contacto enviar, suprimir o eliminar."
nombre: "Limpieza y normalización de la lista de contactos"
tema: email
pubDate: 2026-12-12
necesita:
  - "Export de contactos con los nombres de las columnas"
  - "Para qué se va a usar la lista"
  - "Qué campos usa el envío para personalizar o segmentar"
  - "Bajas y quejas, si no vienen en el export"
  - "Opcional: resultado del verificador e historial de rebotes y clics"
entrega: "La lista con una decisión por contacto (enviar, revisar, reactivar, suprimir o eliminar) y su motivo, la lista de supresión, los duplicados resueltos, el log de cambios y las reglas para que la base no se vuelva a ensuciar."
herramientas: ["CSV de contactos", "ZeroBounce", "Google Sheets"]
preguntas:
  - p: "¿La skill verifica si los emails existen?"
    r: "No. Detecta lo que se decide con reglas sobre el fichero, como sintaxis rota, erratas de dominio, buzones genéricos o desechables, y lee el resultado de tu verificador si se lo das. Sin verificador, marca esos contactos como sin verificar en lugar de dar por buena la dirección."
  - p: "¿Es mejor borrar las bajas o suprimirlas?"
    r: "Suprimirlas. Si borras a quien se dio de baja, la siguiente importación puede volver a meterlo y escribirle otra vez. La skill las mueve a una lista de supresión con su motivo y no las elimina."
  - p: "¿Qué hace con los contactos que llevan meses sin abrir?"
    r: "No los mide por aperturas, porque algunos clientes de correo las registran sin que nadie abra. Usa clics, respuestas o actividad en el CRM, y manda a los inactivos a un segmento de reactivación en lugar de borrarlos."
  - p: "¿En qué se diferencia de limpiar una lista de leads para outbound?"
    r: "Aquí la lista es tu base de email marketing, así que mandan las bajas, los rebotes, el verificador y el consentimiento, no el encaje con el ICP. Para preparar una lista de prospección en frío hay otra skill."
---

Esta skill revisa el export de tu base de contactos y decide, fila a fila, si cada contacto se envía, se revisa, se reactiva, se suprime o se elimina, siempre con su motivo. Limpiar una base de datos de emails es eso: normalizar los campos, quitar duplicados, cruzar el verificador con el historial de rebotes, quejas y bajas, y dejar escritas las reglas que impiden que la suciedad vuelva.

Compensa antes de una campaña grande a una base que llevaba tiempo sin tocarse, antes de importar contactos a otra herramienta de email, después de juntar varios ficheros de formularios, eventos y exports antiguos, y cuando los rebotes empiezan a subir sin que nadie sepa de dónde vienen.

## Para qué sirve

Una base de email se ensucia sola. Cada formulario sin validación mete erratas, cada evento añade un Excel con otro formato de país, cada importación duplica a alguien que ya estaba. Y la parte peligrosa no es la que se ve: es la persona que se dio de baja con una dirección y sigue activa con otra copia, o la baja que alguien borró para "limpiar" y que vuelve a entrar en la siguiente importación.

A mano, la limpieza suele quedarse en dos gestos: quitar duplicados exactos con la función de la hoja de cálculo y borrar lo que el verificador marca como inválido. Lo que no se hace es decidir qué pasa cuando dos copias tienen estados distintos, qué hacer con los resultados ambiguos del verificador o qué contactos están inactivos de verdad.

Con un prompt suelto aparecen otros fallos: se descartan contactos por tener un campo vacío, se "corrigen" dominios a ojo, se mide la inactividad por aperturas o se fusionan dos direcciones distintas de la misma persona como si fueran una. Cada uno de esos errores acaba en rebotes, en quejas o en mensajes a quien no debía recibirlos.

## Cómo trabaja

El orden va de lo que no admite discusión a lo que necesita criterio, y nada irreversible ocurre sin dejar rastro.

Primero congela el fichero original, crea un identificador por fila si no lo hay y mide el relleno y los formatos de cada columna. Después normaliza: emails en minúsculas y sin espacios invisibles, nombres con mayúsculas correctas, un único formato para país, idioma y fechas. Cada cambio queda en un log con el valor de antes y el de después.

Luego aplica las reglas que salen del propio fichero: sintaxis, erratas de dominio, buzones genéricos y desechables. Con el email ya normalizado agrupa los duplicados, con una regla fija: si cualquier copia está dada de baja o tiene una queja, el registro final también.

Solo entonces cruza lo que viene de fuera: el resultado del verificador, mapeado a categorías que confirmas tú porque cada herramienta nombra los estados a su manera, y el historial de rebotes, quejas, bajas y clics. Las contradicciones, como un inválido con clics recientes, van a revisión en lugar de resolverse a ciegas.

Cierra con la decisión por fila, la calidad de cada fuente si hay varias y las reglas de mantenimiento, priorizadas según el origen de la suciedad encontrada. Los umbrales que propone, como rebotes blandos seguidos o meses sin clic, los presenta como propuestas para que los fijes tú.

## Un ejemplo

```text
Usa la skill de limpieza y normalización de la lista de contactos.

Adjunto el export de nuestra herramienta de email: id, email,
nombre, empresa, pais, idioma, fecha_alta, origen, estado,
ultimo_clic, rebotes. También el CSV que devolvió ZeroBounce
y la lista de bajas.

La lista se usa para la newsletter mensual y para campañas por
país. Personalizamos con el nombre y segmentamos por país e
idioma. Vamos a migrar a otra herramienta el mes que viene y
queremos importar solo lo que esté limpio.
```

Lo que devuelve es un resumen con el recuento por decisión y lo que impide enviar, si algo lo impide; la tabla de contactos con decisión, motivo, estado del verificador y campos que faltan; los grupos de duplicados con el registro que sobrevive; la lista de supresión para cargar antes que nada en la herramienta nueva; el log de cambios; las reglas de mantenimiento con su disparador y su frecuencia; y lo pendiente de verificar, empezando por el mapeo de estados del verificador.

## Cuándo no usarla

Si la lista va a salir por una secuencia de prospección en frío, el criterio es otro y pasa por el ICP: para eso está [limpiar y deduplicar una lista de leads](/skills/limpiar-deduplicar-lista). Si la base está limpia y lo que quieres es recuperar a los inactivos, el siguiente paso es una [campaña de reactivación de inactivos](/skills/reactivacion-contactos-inactivos). Y si los correos no llegan aunque la lista esté depurada, el problema está en el dominio, la autenticación o el contenido, y lo cubre la [auditoría de entregabilidad de email](/skills/auditoria-entregabilidad-email).

Tampoco sustituye a un verificador ni a una revisión legal: no puede saber si un buzón existe sin una herramienta que lo compruebe, ni decidir si tienes base legal para escribir a un contacto sin origen conocido.
