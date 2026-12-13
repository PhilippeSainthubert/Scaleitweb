---
name: validacion-emails-rebotes-base-crm
description: Reconcilia las bajas, quejas y rebotes entre el CRM y una o varias herramientas de envío (HubSpot, Mailchimp, Brevo, herramientas de secuencias de ventas) y lee el motivo o el código de cada rebote para separar los buzones que no existen de los rechazos que hablan del remitente. Entrega un estado consolidado por dirección, la lista de supresión que debe cargar cada herramienta, las discrepancias entre sistemas, avisos a ventas y reglas de sincronización. Úsala cuando pidan sincronizar bajas entre herramientas, limpiar rebotes del CRM, saber por qué un contacto dado de baja sigue recibiendo correos, interpretar códigos de rebote o unificar la supresión de marketing y ventas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/validacion-emails-rebotes-base-crm
---

# Reconciliación de bajas y rebotes entre CRM y email

Esta skill cruza el CRM con lo que sabe cada herramienta de envío sobre bajas, quejas y rebotes, y entrega un estado único por dirección con lo que hay que hacer en cada sistema. No revisa sintaxis, erratas ni tipos de buzón, no verifica buzones por su cuenta, no escribe en el CRM y no decide si hay base legal para escribir a nadie.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

Obligatorio:

1. Export de contactos del CRM con identificador, email, empresa, estado o etapa, propietario y, si existen, los campos de baja, rebote o estado de email que ya tenga.
2. Registro de rebotes, bajas y quejas de cada herramienta que envía (marketing, secuencias comerciales, avisos de servicio): dirección, fecha, tipo de evento y, si lo trae, el motivo o el código de respuesta del servidor.
3. Para qué se usa cada herramienta: newsletter, campañas, secuencias comerciales, avisos de servicio. Cambia el alcance de una baja.

Opcional: qué integraciones sincronizan estados entre herramientas y en qué sentido, si las bajas son globales o por lista o tema, y de dónde entran los contactos (formularios, importaciones, integraciones).

Si solo hay un sistema, no hay nada que reconciliar: dilo y limítate a leer los rebotes por su motivo. Si falta el uso de cada herramienta, asume email de marketing y dilo. Si no está claro qué columna es cada cosa, pregúntalo una vez antes de seguir: no adivines cuál es el estado.

## Proceso

### Paso 1. Unir los ficheros sin perder nada

Normaliza el email solo para cruzar: minúsculas, sin espacios ni caracteres invisibles, sin "mailto:". Construye una fila por dirección con su estado en el CRM y en cada herramienta, y cuenta tres grupos:

- Contactos del CRM con eventos.
- Eventos sin contacto en el CRM: la herramienta de email conoce direcciones que el CRM no tiene, señal de que no están sincronizados.
- Contactos sin ningún evento.

Si el CRM ya tiene un campo de rebote o de baja, compáralo con cada registro. Cada discrepancia va a una lista propia, y la peor es la baja en una herramienta con el contacto activo en el CRM o en otra herramienta: ventas puede seguir escribiéndole desde su secuencia.

Error típico: cruzar sin normalizar y dar por limpia una dirección que rebotó escrita con una mayúscula distinta.

### Paso 2. Leer cada rebote por su motivo

"Duro" y "blando" no bastan, y cada herramienta puede etiquetar distinto el mismo rechazo. Si hay motivo o código, clasifica así:

- **Buzón inexistente** (usuario desconocido, código 5.1.1 o similar): la dirección no existe. Suprimir en todas las herramientas, no solo en la que rebotó.
- **Dominio inexistente o sin servidor de correo** (5.1.2, "domain not found"): suprimir. Si parece una errata de escritura, no la corrijas aquí: márcala para revisarla en la limpieza de la lista.
- **Buzón lleno o servidor no disponible**: blando. Solo cuenta como inválido si se repite en envíos separados por días. Suma los blandos de todas las herramientas, propón un umbral, por ejemplo tres rebotes blandos seguidos en envíos distintos, y deja que el usuario lo fije.
- **Rechazo por política, bloqueo o reputación** (5.7.x, "blocked", "policy", "spam"): habla del remitente, no de la dirección. No se suprime. Si se concentra en un dominio, en una fecha o en una sola herramienta, avisa de que es un problema de entregabilidad.
- **Sin motivo**: usa la etiqueta de la herramienta y marca la evidencia como débil.

Si dos herramientas dicen cosas distintas de la misma dirección, manda el evento con motivo más concreto y, a igualdad, el más reciente. Un rebote por buzón inexistente seguido de clics o respuestas desde otra herramienta no se resuelve a ciegas: va a revisar con una nota.

Señal propia de B2B: varios "usuario desconocido" en un dominio corporativo, de personas que antes hacían clic o respondían, suele indicar que se fueron de la empresa. Si rebota el dominio entero, la empresa puede haber cambiado de dominio o cerrado. En ninguno de los dos casos la solución es borrar: hay que avisar al propietario de la cuenta.

### Paso 3. Bajas y quejas mandan

Una baja o una queja en cualquier herramienta suprime la dirección en todas, salvo que el usuario confirme que las bajas son por lista o por tema. Si la misma dirección está duplicada, basta una copia dada de baja para que lo estén todas. Las bajas nunca se borran: un contacto borrado vuelve a entrar sin marca en la siguiente importación.

Si una herramienta muestra la dirección suscrita después de una baja en otra, no la des por válida: señálala para que alguien compruebe de dónde sale esa nueva suscripción.

### Paso 4. Estado consolidado

Una clase por fila, con motivo y evidencia:

| Estado | Cuándo |
|---|---|
| Contactable | Sin baja, queja ni rebote definitivo en ningún sistema |
| Suprimir por baja o queja | Baja o queja en cualquier herramienta, salvo bajas por lista confirmadas |
| Suprimir por rebote | Buzón o dominio inexistente, o blandos por encima del umbral |
| En observación | Blandos bajo el umbral o rebote sin motivo |
| No suprimir: remitente | Solo rechazos por política o reputación |
| Revisar | Sistemas que se contradicen, reactivación tras una baja o rebote con actividad posterior |

Suprimir no es borrar: el registro se queda en el CRM con su marca para que nadie lo reactive.

### Paso 5. Reglas de sincronización

Mira por dónde se han colado las discrepancias (qué herramienta no recibe las bajas de otra, qué importación reactivó contactos suprimidos) y escribe una regla por cada fuga, empezando por la que más direcciones afecta. Reglas que suelen hacer falta:

- Una sola lista de supresión que se carga en cada herramienta antes de cualquier envío o importación.
- Un campo de estado de email en el CRM (contactable, rebote, baja, queja) alimentado desde todas las herramientas de envío, y que las secuencias de ventas lo respeten.
- Que las bajas y los rebotes definitivos viajen en los dos sentidos entre CRM y herramientas, no solo de una a otra.
- Aviso al propietario cuando un contacto de una cuenta abierta rebota por buzón inexistente.

No inventes menús ni opciones de herramientas: describe qué tiene que pasar y pide al usuario que compruebe cómo se configura en la suya.

## Qué entregas

1. **Resumen** en cinco líneas: total revisado, recuento por estado, discrepancias entre sistemas, rechazos por política detectados y fuga principal.
2. **Tabla de reconciliación**: id, email, estado en el CRM, estado en cada herramienta, evento decisivo (tipo, fecha, código), estado consolidado, acción en el CRM, acción en cada herramienta.
3. **Listas de supresión** por herramienta: bajas y quejas; rebotes definitivos. Una columna de email, lista para importar.
4. **Discrepancias CRM y herramientas**: contacto, estado en cada sistema y corrección.
5. **Rechazos por política**: agrupados por dominio, fecha y herramienta, para revisar la entregabilidad.
6. **Avisos a ventas**: contactos que probablemente dejaron la empresa y dominios que rebotan enteros, con su propietario.
7. **Reglas de sincronización**: fuga, regla, dónde se aplica, responsable sugerido.
8. **Pendiente de verificar**: umbrales propuestos, alcance de las bajas, posibles erratas y supuestos.

Si la base no cabe en la respuesta, entrega las tablas como CSV o muestra las primeras filas con el recuento completo.

## Reglas

- No inventes rebotes, bajas ni códigos. Si una dirección no tiene eventos, no los tiene.
- Las bajas y las quejas se suprimen en todas las herramientas y nunca se borran.
- No suprimas por rechazos de política o reputación.
- No uses las aperturas como prueba de que un buzón existe: algunos clientes de correo las registran sin que nadie abra.
- No prometas una tasa de rebote concreta después de la limpieza.
- Marca como "supuesto" lo que no salga de los datos: umbrales, alcance de las bajas, el significado de una columna o de un código poco claro.
- Si falta el origen o el consentimiento de un contacto, señálalo para que lo revise quien corresponda; no lo decides tú.
