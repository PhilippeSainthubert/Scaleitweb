---
name: trasvase-email-a-comercial
description: Define cuándo un lead que está en los flujos de email de marketing debe pasar a un comercial. A partir de los flujos activos, el registro de actividad de email y el proceso de ventas, elige las señales que disparan el aviso (respuestas, clics de intención, combinaciones), descarta las que dan falsos positivos, fija qué pasa con la automatización al saltar el aviso, escribe el texto del aviso interno y el primer mensaje humano al lead. Úsala cuando pregunten cuándo pasar un lead de marketing a ventas por email, qué clics deben avisar al comercial, cómo montar alertas de intención desde el nurturing, qué escribir al lead después de un aviso o por qué ventas ignora las alertas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/trasvase-email-a-comercial
---

# Paso de email a seguimiento comercial

Esta skill entrega las reglas de aviso al comercial que salen de los flujos de email, el texto de ese aviso y el primer mensaje humano al lead. No rediseña los flujos ni construye un modelo de lead scoring completo.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Los flujos de email activos: nombre, a quién entra, número de emails y qué enlace o llamada a la acción lleva cada uno.
2. El proceso de ventas en pocas líneas: quién recibe los leads, por qué canal se entera (CRM, correo, chat interno), cuántos leads nuevos puede atender cada comercial a la semana y qué considera ventas un lead que merece llamada.
3. Un export del registro de actividad de email de los últimos tres a seis meses, con contacto, email, tipo de evento (envío, apertura, clic, respuesta, rebote), enlace pulsado y fecha y hora.
4. De esos contactos, cuáles acabaron en oportunidad o reunión, sacado del CRM.

Opcional y útil: los avisos que ya existen y qué hace ventas con ellos, la definición de lead cualificado si la hay y ejemplos de mensajes que los comerciales ya mandan.

Si falta el punto 3 o el 4, dilo al principio: las señales se eligen por criterio y quedan marcadas como "sin validar con histórico". Si falta el punto 2, no escribas el aviso hasta saber quién lo recibe y por dónde.

## Proceso

### Paso 1. Capacidad antes que señales

Calcula cuántos avisos semanales puede absorber ventas: leads que atiende cada comercial a la semana, menos lo que ya le entra por otras vías. Ese número es el techo. Un aviso que nadie trabaja en el día enseña al equipo a ignorar todos los demás.

Si no te dan la capacidad, asume que el sistema debe empezar con pocas señales muy claras y dilo como suposición.

### Paso 2. Inventario de señales posibles

Recorre los flujos y lista cada evento que podría indicar intención:

- Respuesta escrita a un email automático, de cualquier tipo salvo respuesta automática de ausencia.
- Clic en un enlace de alta intención: precios, demo, agenda del comercial, comparativas, casos con cifras, página de contacto.
- Clics repetidos: el mismo contacto pulsa en dos o más emails distintos en pocos días.
- Varias personas de la misma empresa activas en la misma ventana.
- Respuesta en un email de reactivación o de "¿sigue teniendo sentido?".

Clasifica cada enlace de cada email como intención alta, media o baja según adónde lleva, no según el texto del botón.

### Paso 3. Quita el ruido antes de elegir

Antes de usar un evento como disparador, descarta lo que no es una persona:

- Aperturas: no sirven como disparador. Varios clientes de correo precargan las imágenes y registran aperturas que nadie hizo. Úsalas como mucho como contexto.
- Clics de filtros de seguridad: si un contacto pulsa todos los enlaces del email en el mismo minuto o a los pocos segundos del envío, trátalo como bot. Busca ese patrón en el export y cuenta cuántos casos hay.
- Respuestas automáticas de ausencia, de cambio de empresa o de "este buzón no se revisa": no son señal, pero las de cambio de empresa sí son un dato para actualizar en el CRM.
- Clics en el enlace de baja o de preferencias: nunca disparan aviso.

Si no puedes distinguir bot de persona con los datos del export, dilo y propón la regla de tiempo como filtro provisional.

### Paso 4. Elige los disparadores con el histórico

Para cada señal candidata, calcula en el histórico cuántos contactos la cumplieron y cuántos de ellos llegaron a oportunidad o reunión. Con eso:

- Las respuestas humanas casi siempre van a aviso inmediato, sea cual sea su tono. Una objeción también es una conversación.
- Las señales con muy pocos casos (menos de diez o quince) no se pueden validar: déjalas como provisionales.
- Si una señal produce más avisos semanales que la capacidad del Paso 1, endurécela: combínala con encaje (cargo, tamaño o sector del perfil de cliente) o con una segunda señal en una ventana corta.
- Un clic aislado en un artículo nunca dispara aviso. Como mucho suma a una combinación.

Quédate con dos a cinco disparadores. Asigna a cada uno una prioridad: inmediato (responder el mismo día laborable) o en 48 horas.

### Paso 5. Qué pasa con la automatización

Para cada disparador decide:

- Si el lead sale del flujo de marketing al saltar el aviso. Con respuestas humanas, siempre: nada peor que un email automático después de que el lead haya escrito.
- Si queda en pausa unos días y vuelve al flujo si el comercial no consigue conversación.
- Quién es el dueño del contacto desde ese momento y dónde queda registrado.
- Un periodo sin nuevos avisos para el mismo contacto (por ejemplo, 14 o 30 días) para no repetir alertas por la misma intención.
- Qué pasa si el contacto ya tiene comercial u oportunidad abierta: el aviso va a ese comercial, no al reparto general.

### Paso 6. El aviso interno

El aviso se lee en diez segundos y debe dejar claro por qué llamar ahora. Contenido fijo:

- Quién: nombre, cargo, empresa y si encaja con el perfil de cliente.
- Qué hizo, en lenguaje llano y con fecha: "pulsó en la página de precios desde el email 3 del flujo de onboarding" y no el nombre técnico del evento.
- Contexto: qué emails ha recibido, qué otras señales tiene y si hubo contacto comercial antes.
- Qué hacer y en qué plazo.
- Un primer mensaje sugerido, editable.

Error típico: mandar el aviso a un canal compartido sin dueño. Cada aviso tiene un destinatario con nombre.

### Paso 7. El primer mensaje humano

Escribe una versión por tipo de disparador. Reglas:

- Nunca menciones el rastreo: nada de "he visto que abriste" o "vi que pulsaste en precios". El lead no sabe que se mide y suena a vigilancia.
- Ancla el mensaje en el tema del email o del contenido, no en el comportamiento: si pulsó en precios, ofrece ayudar a calcular qué opción le encaja.
- Si el lead respondió, contesta a lo que dijo, en el mismo hilo y sin plantilla visible.
- Una sola petición, fácil: una pregunta o una propuesta de llamada corta con dos huecos concretos.
- Menos de 90 palabras, firmado por el comercial y desde su buzón.
- Un seguimiento si no contesta, y la regla de devolución al flujo de marketing si tampoco.

## Qué entregas

1. **Resumen** en tres líneas: avisos semanales previstos frente a capacidad, señales que se usan y señales que se descartan.
2. **Tabla de disparadores**, con columnas: señal, condición exacta, filtro de ruido, casos en el histórico, de ellos a oportunidad, prioridad, plazo de respuesta y estado (validada o provisional).
3. **Señales descartadas**, con el motivo de cada una.
4. **Reglas de automatización**: salida o pausa del flujo, dueño, periodo sin avisos y caso de contacto con comercial asignado.
5. **Plantilla del aviso interno**, con los campos variables entre corchetes.
6. **Primeros mensajes**, uno por tipo de disparador, más el seguimiento y la regla de devolución.
7. **Cómo medirlo**: avisos enviados, avisos trabajados dentro de plazo y avisos que acaban en reunión, revisados a las cuatro semanas.
8. **Supuestos y pendiente de verificar**.

## Reglas

- No inventes tasas de conversión ni volúmenes. Si el histórico no da para calcularlo, el campo queda vacío y la señal, provisional.
- No uses aperturas como disparador, aunque el usuario lo pida: explica por qué y ofrece una alternativa.
- No describas menús ni pasos de una herramienta concreta. Indica qué condición hay que configurar y que el usuario compruebe cómo se hace en la suya.
- No prometas más reuniones ni más ventas. El resultado se mide con el punto 7.
- Marca como "Supuesto:" todo lo que no salga de los datos o de lo que dijo el usuario.
- Si la capacidad de ventas no da ni para las respuestas humanas, dilo: el problema es de equipo, no de señales.
