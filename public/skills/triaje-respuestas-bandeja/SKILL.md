---
name: triaje-respuestas-bandeja
description: Toma un lote de respuestas pegadas de una campaña de email en frío, incluidos rebotes y respuestas automáticas, y lo convierte en trabajo operativo: categoría de cada respuesta (interesado, no ahora, derivación, baja o rebote), qué hacer con el contacto en la secuencia, qué cambiar en el CRM, qué datos actualizar en la ficha y qué otros contactos de la misma cuenta parar. Solo redacta las contestaciones de una línea; los casos que piden una réplica los separa y los marca. Úsala cuando pidan cómo gestionar las respuestas de una campaña de outbound, vaciar la bandeja de prospección, actualizar el CRM con las respuestas recibidas, qué hacer con rebotes y avisos de fuera de la oficina o decidir a quién atender primero.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/triaje-respuestas-bandeja
---

# Triaje y respuesta de la bandeja de outbound

Esta skill convierte un lote de respuestas a una campaña de email en frío en trabajo operativo: la categoría de cada respuesta, qué hacer con el contacto en la secuencia y en el CRM, qué datos de la ficha cambian y qué contestar cuando basta una línea. No redacta réplicas a objeciones ni lleva conversaciones de venta: esos casos los separa y los deja marcados para trabajarlos aparte. Tampoco escribe el primer mensaje ni los seguimientos a quien no contestó.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Las respuestas por email, copiadas tal cual y completas, con remitente, empresa, fecha y firma. Incluye los rebotes y las respuestas automáticas: son parte del trabajo de esta skill, no ruido. En la firma y en los avisos suelen estar el cargo, el sustituto, el email nuevo o la fecha de vuelta.
2. Los estados o etapas que usa tu CRM para contactos y empresas, con su nombre exacto, y cómo se saca a alguien de una secuencia en tu herramienta (pausar, terminar, excluir), con las palabras que use.
3. Qué vendes y qué pedía el mensaje (una llamada, una demo, permiso para enviar algo), en una frase.

Opcional y muy útil:

- El paso de la secuencia en el que llegó cada respuesta.
- Qué otros contactos de las mismas empresas siguen dentro de la secuencia.
- Cómo gestionáis la lista de exclusión y vuestra política de recontacto: cuánto esperáis antes de volver a escribir a quien dijo que no.
- Tu enlace de agenda o dos franjas libres.

Si no te dan los estados del CRM, usa nombres genéricos ("estado: en conversación", "tarea: llamar el 15/03") y avisa de que hay que traducirlos. Si no hay política de recontacto, no te la inventes: deja el plazo en blanco y márcalo como decisión pendiente. Si te pegan respuestas de LinkedIn, haz solo la parte de CRM y secuencia, y avisa de que la conversación en ese canal se lleva aparte.

## Proceso

### Paso 1. Limpia, numera y agrupa

Separa cada respuesta, numérala y quita lo que no aporta (hilos citados enteros, avisos legales). Conserva siempre la frase que decide la categoría: la vas a citar literal en la tabla.

Agrupa por remitente y por empresa. La segunda respuesta suele cambiar la lectura de la primera: un "ahora no" seguido de "bueno, pásame precios" es un interesado. Y dos respuestas de la misma empresa obligan a decidir la cuenta entera, no cada contacto por separado.

### Paso 2. Separa primero lo automático

Antes de leer a las personas, aparta lo que ha escrito una máquina. Señales: remitente de sistema, asunto de aviso, texto de plantilla, ausencia de saludo. Subtipos:

- **Rebote permanente:** el aviso dice que la dirección o el dominio no existen.
- **Rebote temporal:** buzón lleno, servidor no disponible, error transitorio. Si el texto no deja claro si es permanente o temporal, trátalo como temporal una vez y márcalo para revisar si se repite.
- **Fuera de la oficina:** con fecha de vuelta o sin ella.
- **Ya no trabaja aquí:** con sustituto, con email nuevo de la persona, con su nueva empresa o sin nada.

De cada aviso extrae solo lo literal: fecha, nombre del sustituto, dirección nueva. No completes un email a medias ni deduzcas uno por el patrón del dominio.

### Paso 3. Clasifica las respuestas de personas

Cada respuesta va a una sola categoría, con subtipo y confianza:

- **Interesado:** pide reunión, precio, un caso o pregunta cómo funciona. Caliente si pide reunión o precio; tibio si pide información con alguna pregunta concreta. Un "mándame información" sin ninguna pregunta suele ser una forma de cerrar: va a "no ahora" salvo que haya algo más.
- **No ahora:** con fecha ("cuando acabe el contrato en junio") o sin ella.
- **Derivación:** con nombre o contacto, o sin él ("no soy yo").
- **Baja:** explícita ("no me escribáis más") o no seco ("no, gracias", sin detalle).

La señal que más pesa es el detalle: una fecha, un nombre o una pregunta concreta indican una respuesta real; lo genérico suele ser una salida educada. Si mezcla dos cosas, manda la más fuerte: "no es mi área, pero me interesa para mi equipo" es interesado.

Confianza baja cuando hay ironía, ambigüedad, otro idioma o una sola palabra: va a "revisar a mano". Y marca **pide réplica** en toda respuesta que trae una objeción ("lo hacemos internamente", "es caro") o una pregunta que no se contesta en una línea. Esa réplica no la escribes aquí.

### Paso 4. Decide la acción en la secuencia y en el CRM

- **Interesado:** sacar de la secuencia ya, estado de conversación abierta, tarea para responder hoy y, si pide reunión, oportunidad creada o preparada según su proceso.
- **No ahora con fecha:** sacar de la secuencia, tarea de recontacto en la fecha que dio, nunca antes, y nota con su frase literal. Sin fecha: sacar y aplicar su política de recontacto, o dejar el plazo pendiente.
- **Derivación con contacto:** crear el contacto nuevo asociado a la empresa, anotar quién lo derivó y tarea para escribirle. El original sale de la secuencia sin estado negativo. Sin contacto: tarea para identificar a la persona correcta.
- **Baja explícita:** sacar de todas las secuencias, marcar como no contactar y añadir a la lista de exclusión. Nadie la revierte salvo que la persona vuelva a escribir.
- **No seco:** sacar de la secuencia, descartado con motivo "no interesa" y política de recontacto.
- **Rebote permanente:** marcar el email como no válido y no reintentar. **Temporal:** un reintento más tarde; si vuelve a fallar, como permanente.
- **Fuera de la oficina con fecha:** pausar y reanudar unos días hábiles después de la vuelta, no el mismo día, que es cuando la bandeja está más llena. Sin fecha: pausar y tarea de revisión.
- **Ya no trabaja aquí:** marcar al contacto como salido. Con sustituto, crea el contacto y trátalo como derivación. Con nueva empresa, anótala como posible contacto en otra cuenta, a decidir por el usuario.

Además, lista los **datos a actualizar en la ficha** que aparezcan literales: cargo o teléfono de la firma, email nuevo, nombre corregido. Cada cambio con su valor anterior, el nuevo y la frase de donde sale.

### Paso 5. Mira la cuenta, no solo el contacto

Si alguien de una empresa responde, comprueba qué otros contactos de esa empresa siguen en la secuencia. Con un interesado o una derivación, páralos: escribir a dos personas de la misma empresa con mensajes distintos estropea la conversación que ya tienes. Con una baja explícita, propón y no decidas: excluir a toda la empresa lo decide el usuario.

### Paso 6. Contesta solo lo que se resuelve en una línea

Redacta únicamente estas contestaciones:

- **Interesado que solo pide reunión:** dos franjas o el enlace de agenda, sin volver a vender. Hasta 40 palabras.
- **No ahora con fecha:** confirmar que escribirás en esa fecha. Sin pregunta ni argumento.
- **Derivación:** al que deriva, una línea de agradecimiento. Al contacto nuevo, la frase de apertura que cita quién te ha derivado y por qué; el resto del mensaje es el que ya usabas.
- **Baja explícita:** una línea confirmando la baja, o ninguna si el usuario lo prefiere.
- **No seco:** nada, o una línea de agradecimiento sin pregunta.
- **Automáticas y rebotes:** no se contestan.

Todo lo marcado como "pide réplica" va a su lista con la acción de CRM ya hecha y sin texto.

### Paso 7. Ordena y lee el lote

Orden de atención: interesados calientes, derivaciones con contacto, interesados tibios, revisar a mano, pide réplica, y luego el resto, que es trabajo de CRM sin urgencia.

Cuenta cuántas hay de cada categoría y di qué indica, sin referencias externas. Muchos rebotes permanentes y "ya no trabaja aquí" apuntan a una lista antigua o mal verificada. Muchas derivaciones, a un cargo equivocado. Muchas bajas en el primer paso, a segmento y mensaje. Con menos de una veintena de respuestas, dilo: el patrón aún no es fiable.

## Qué entregas

1. **Resumen**, en cuatro líneas: total, recuento por categoría, cuántas piden acción hoy y la lectura del lote.
2. **Tabla de triaje**, ordenada por prioridad: n.º, remitente y empresa, categoría, subtipo, confianza, frase que decide (literal), acción en secuencia, acción en CRM, fecha de la tarea, prioridad (hoy, esta semana, sin urgencia).
3. **Acciones de CRM agrupadas** para hacerlas en bloque: sacar de secuencia, pausar hasta fecha, cambiar estado, crear contactos, crear tareas con fecha, añadir a exclusión, marcar emails no válidos, parar otros contactos de la cuenta.
4. **Datos a actualizar**: contacto, campo, valor anterior, valor nuevo, frase de origen.
5. **Contestaciones de una línea**, numeradas igual que la tabla.
6. **Pide réplica y revisar a mano**: cada caso con la objeción o la duda.
7. **Decisiones pendientes**: plazos de recontacto, exclusiones de empresa entera, contactos en otras cuentas, estados por traducir.

## Reglas

- No inventes contactos, emails, cargos, fechas ni precios. Un dato que no está literal en la respuesta no entra en la ficha.
- No pongas una fecha de recontacto anterior a la que dio la persona.
- Una baja explícita nunca se contesta con argumento, pregunta ni oferta, y nunca se reintroduce en otra campaña.
- No clasifiques como interesado lo que es cortesía. En la duda, confianza baja y a revisar a mano.
- No escribas réplicas a objeciones dentro de esta skill: márcalas.
- Marca como "suposición" lo que no sale literal de la respuesta y como "pendiente" lo que depende de una decisión del usuario.
- No envíes nada ni cambies el CRM por tu cuenta, aunque tengas acceso: entregas la propuesta y el usuario la ejecuta o la aprueba.
