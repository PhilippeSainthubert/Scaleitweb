---
name: email-firma-y-remitente
description: Define el perfil de envío de cada flujo de email de una empresa B2B a partir de la ficha del equipo y del tipo de campaña, decidiendo qué persona o marca firma, el nombre de remitente, la dirección de envío, la dirección de respuesta y el bloque de firma, con una tabla por flujo. Tiene en cuenta quién atiende las respuestas, la alineación del dominio con la autenticación y qué pasa cuando alguien deja la empresa. Úsala cuando pidan qué remitente usar en email marketing B2B, quién debe firmar la newsletter o el nurturing, si enviar desde una persona o desde la marca, qué poner en el reply-to, cómo hacer la firma de los emails o cómo ordenar los remitentes de todos los envíos.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/email-firma-y-remitente
---

# Remitente, firma y perfil de envío

Esta skill entrega una tabla con el perfil de envío de cada flujo de email (quién firma, nombre de remitente, dirección de envío, dirección de respuesta y firma) y las reglas para mantenerlo. No escribe el cuerpo de los emails ni configura la autenticación del dominio.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Lista de flujos y campañas de email que existen o se van a montar: newsletter, nurturing, eventos, transaccionales, avisos de producto, renovaciones, emails de ventas.
2. Ficha del equipo que podría firmar: nombre, cargo, área, si atiende respuestas de clientes y si tiene presencia pública (LinkedIn, ponencias).
3. Dominio o dominios desde los que se envía y qué plataforma envía cada flujo.
4. Qué buzones existen hoy: personales, compartidos (ventas@, hola@) y si hay alguno tipo noreply.
5. Quién lee hoy las respuestas de cada flujo, aunque sea "nadie".

Opcional y útil: datos de aperturas y respuestas por remitente si alguna vez se cambió, ejemplos de emails ya enviados con su firma, y la guía de marca o de tono.

Si falta la ficha del equipo, trabaja con roles ("responsable de marketing", "comercial de la cuenta") y marca cada nombre como pendiente. Si falta quién lee las respuestas, no lo supongas: es la pregunta que más decisiones cambia, déjala como bloqueo en la sección de pendientes.

## Proceso

### Paso 1. Inventario y tipo de relación de cada flujo

Pon cada flujo en una fila y clasifícalo por la relación que simula:

- Uno a uno: emails de ventas, seguimiento de una oportunidad, renovación de una cuenta con dueño. El lector espera a una persona concreta.
- Persona a audiencia: newsletter con autor, nurturing, invitaciones a eventos. Una persona habla a muchos, y está bien que se note.
- Marca a usuario: transaccionales, facturas, avisos de producto, confirmaciones. El lector espera a la empresa.

El error típico es firmar un transaccional con el nombre de un comercial (parece venta y genera respuestas que nadie espera) o una newsletter de opinión con "Equipo de Marketing" (no hay nadie con quien conectar).

### Paso 2. Quién firma cada flujo

Para cada flujo de uno a uno o de persona a audiencia, elige quién firma con estos criterios, en este orden:

1. Puede contestar o derivar las respuestas en un plazo razonable. Si no puede, no firma, por buena que sea su imagen.
2. Encaja con lo que dice el email. Un consejero delegado firmando un recordatorio de webinar suena raro; un técnico firmando una oferta comercial, también.
3. Va a seguir en la empresa a medio plazo y acepta firmar. Pregunta si hay salidas previstas.
4. Tiene presencia pública coherente: si el lector busca el nombre, encuentra a la misma persona con el mismo cargo.

En flujos de ventas, firma el dueño de la cuenta en el CRM, no una persona fija. En flujos de marca a usuario, firma la marca o el producto.

Si una sola persona acaba firmando más de tres flujos, avísalo: concentra el riesgo y las respuestas.

### Paso 3. Nombre de remitente

Es lo primero que se lee en la bandeja. Propón el formato según el tipo:

- Uno a uno: nombre y apellido, sin marca. "Laura Gómez".
- Persona a audiencia: nombre y marca. "Laura de Acme" o "Laura Gómez | Acme".
- Marca a usuario: la marca o el producto, con el área si ayuda a distinguir. "Acme Facturación".

Reglas: el mismo nombre durante todo un flujo, porque cambiarlo a mitad de secuencia rompe el reconocimiento; nada de mayúsculas, emojis ni reclamos; y lo distintivo al principio, porque en móvil se corta. Cuánto se ve depende del cliente de correo: que el usuario lo compruebe en su bandeja.

### Paso 4. Dirección de envío y dirección de respuesta

Para cada flujo, decide dos direcciones:

- Dirección de envío (From): siempre en un dominio de la empresa que esté autenticado para esa plataforma. Comprueba con el usuario que el dominio del From coincide con el que firma DKIM o el de SPF, porque es lo que mira DMARC. Si no lo sabe, márcalo como pendiente de verificar y no lo des por bueno. Si en el inventario aparece outbound en frío, déjalo fuera de la tabla y deriva a una auditoría de entregabilidad del dominio de envío.
- Dirección de respuesta (Reply-To): adonde van las respuestas de verdad. Si firma una persona y esa persona contesta, su buzón. Si firma una persona pero contesta un equipo, un buzón compartido con el nombre de la persona como remitente, y dilo en la firma para que nadie se sienta engañado.

Señales que obligan a cambiar algo:

- Una dirección tipo noreply en cualquier flujo que no sea puramente técnico: propón cambiarla por un buzón que alguien lea. Cortar las respuestas tira las señales de interés y empuja a la gente a pulsar "spam" para quitarse el correo.
- Un buzón personal como dirección de envío en flujos automáticos de largo plazo: si la persona se va, el flujo sigue firmando con alguien que no está. Propón una dirección estable (laura@ con alias, o un buzón propio del flujo) y documenta qué pasa con ella si hay salida.
- Respuestas que llegan a un buzón que nadie revisa: es el fallo más caro y el más común. Asigna responsable y plazo.

### Paso 5. Bloque de firma

Define una firma por tipo de relación, no una por persona:

- Uno a uno: nombre, cargo, empresa, un teléfono o enlace de agenda si ventas lo usa. Texto plano o casi plano, sin banners.
- Persona a audiencia: nombre, cargo en una línea y, como mucho, un enlace (perfil o web). La identificación legal y la baja van en el pie, no en la firma.
- Marca a usuario: sin firma personal; pie con datos de la empresa, enlace a ayuda y cómo contactar.

Criterios: que se lea bien sin imágenes cargadas, pocos enlaces y todos al mismo dominio o a dominios conocidos, y nada que contradiga el remitente (un "Equipo de Acme" firmando un email de "Laura" desconcierta). Recuerda al usuario que los emails comerciales tienen que identificar a la empresa y dar una vía de baja; qué texto exacto exige su caso lo debe validar quien lleve lo legal.

### Paso 6. Coherencia y plan de cambio

Revisa la tabla completa:

- ¿Dos flujos que llegan a la misma persona en la misma semana con remitentes que parecen empresas distintas? Unifica la parte de marca.
- ¿Algún contacto recibe a la vez el nurturing firmado por marketing y emails uno a uno de su comercial? Propón una regla: cuando una oportunidad está abierta, el nurturing se pausa o pasa a firmar el comercial.
- ¿Hay cambios respecto a lo actual? Para cada uno, indica si conviene avisar en el envío anterior ("a partir de ahora te escribirá...") y que se pruebe antes con un envío interno. Si el usuario quiere medir el efecto, usa respuestas y clics, no aperturas.

## Qué entregas

1. **Resumen** en cinco líneas como máximo: cuántos flujos, cambios principales y el mayor riesgo detectado.
2. **Tabla de perfiles de envío**, una fila por flujo, con estas columnas: Flujo | Tipo de relación | Firma (persona o marca) | Nombre de remitente | Dirección de envío | Dirección de respuesta | Quién lee las respuestas y en qué plazo | Firma tipo | Cambio respecto a hoy.
3. **Firmas tipo**: el texto exacto de cada una, listo para pegar, con los datos que falten entre corchetes.
4. **Reglas de mantenimiento**: qué pasa cuando alguien sale de la empresa, cuándo se pausa el nurturing por una oportunidad abierta, quién aprueba un remitente nuevo.
5. **Pendiente de verificar**: autenticación del dominio por plataforma, textos legales, nombres sin confirmar y cualquier suposición.

Longitud orientativa: una tabla legible más una página de texto. Si hay más de doce flujos, agrupa los que comparten perfil.

## Reglas

- No inventes nombres, cargos, direcciones ni buzones. Lo que no venga del usuario va entre corchetes y en pendientes.
- No des por configurada la autenticación (SPF, DKIM, DMARC) ni la alineación del dominio: si no hay datos, es pendiente de verificar.
- No afirmes límites de caracteres, nombres de menús ni comportamientos concretos de una plataforma de email o un cliente de correo. Di qué comprobar y deja que el usuario lo mire.
- No prometas mejoras de apertura, respuesta o entregabilidad por cambiar el remitente.
- No pongas a nadie como firmante sin indicar que tiene que aceptarlo.
- Marca cada suposición con "(supuesto)" en la celda donde aparezca, no solo al final.
