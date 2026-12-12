---
name: traspaso-agente-a-humano
description: Diseña el traspaso de un agente de IA o chatbot a una persona del equipo. Saca de las conversaciones reales los disparadores que obligan a pasar el caso, define el resumen que recibe quien lo coge, fija los tiempos de respuesta según los turnos del equipo y escribe los mensajes al cliente en cada situación, incluido fuera de horario y cuando nadie contesta. Úsala cuando pidan cuándo debe un chatbot pasar a un humano, diseñar el escalado de un agente, definir el handoff a soporte o a ventas, qué hacer cuando el bot no sabe responder, o revisar por qué los clientes se quejan de que el bot no les deja hablar con alguien.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/traspaso-agente-a-humano
---

# Diseño del traspaso de agente a humano

Esta skill entrega el protocolo completo para que un agente de IA pase una conversación a una persona: cuándo, a quién, con qué resumen, en cuánto tiempo y qué se le dice al cliente mientras tanto. No escribe el prompt de sistema entero ni decide la política de temas permitidos; asume que el agente ya existe o está diseñado.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Qué hace el agente, en qué canal (chat web, WhatsApp, email) y con quién habla: clientes, leads o ambos.
2. Entre 20 y 50 conversaciones reales, mejor si incluyen las que acabaron mal o en las que alguien pidió hablar con una persona. Si el agente aún no está en marcha, tickets o chats atendidos por personas.
3. Turnos del equipo: quién atiende, en qué franjas y días, y qué pasa en festivos.
4. Dónde se recoge el caso traspasado: herramienta de tickets, CRM, bandeja compartida o canal interno, y qué campos tiene.

Opcional y muy útil: volumen diario de conversaciones, tiempos de respuesta que ya se prometen en la web o en los contratos, y la política de temas del agente si existe.

Si no hay conversaciones reales, trabaja con los casos que describa el usuario y marca todos los disparadores como "hipótesis a validar con las primeras semanas de uso". Si no hay turnos definidos, no inventes un horario: deja el hueco y explica qué decisión falta.

## Proceso

### Paso 1. Leer las conversaciones antes de escribir reglas

Recorre las conversaciones y marca cada momento en el que una persona habría hecho algo distinto al agente. Anota para cada uno qué lo provocó, en qué turno de la conversación ocurrió y cómo acabó.

Busca sobre todo cuatro patrones:

- El cliente repite la misma pregunta con otras palabras: el agente no le ha entendido o la respuesta no le sirve.
- El cliente pide una persona, de forma literal o indirecta ("¿hay alguien ahí?", "esto no me sirve").
- El agente da vueltas: dos respuestas seguidas que no avanzan o que piden el mismo dato.
- El caso tiene dinero, contrato o datos personales de por medio.

Error típico: diseñar los disparadores desde lo que se imagina el equipo. Los casos que más queman suelen ser los que nadie había previsto.

### Paso 2. Definir los disparadores en tres tipos

Clasifica cada disparador según lo que obliga a hacer:

- **Inmediato**: el agente traspasa sin intentar nada más. Petición explícita de hablar con una persona (a la primera, sin insistir en ayudar), amenaza de baja o reclamación formal, mención de un problema legal, riesgo para la seguridad de alguien, error en un cobro, cliente que ya escribió por el mismo problema y no se resolvió.
- **Por bloqueo**: el agente lo intenta y traspasa si no avanza. Fija un umbral contable, por ejemplo dos reformulaciones de la misma pregunta o dos respuestas sin resolver. No uses "si el cliente parece frustrado" sin una señal observable detrás.
- **Por oportunidad**: no hay problema, pero el caso vale más con una persona. Lead que encaja con el cliente ideal y pide precio, presupuesto o demo; cliente que pregunta por ampliar el contrato.

Cada disparador debe poder comprobarse leyendo la conversación. Si dos personas no se ponen de acuerdo sobre si se cumple, reescríbelo.

Marca también los casos que parecen escalables y no lo son, como un cliente molesto que solo pide un dato que el agente tiene. Traspasar de más satura al equipo y alarga la espera de los casos que sí lo necesitan.

### Paso 3. Decidir a quién va cada caso

Para cada disparador, define el destino: soporte, ventas, facturación, responsable de cuenta o una persona concreta. Si el cliente tiene un responsable asignado en el CRM, el caso va a esa persona salvo que esté fuera de turno; entonces, a quién la cubre.

Evita un destino genérico tipo "el equipo". Un caso que es de todos acaba sin dueño.

### Paso 4. Escribir el resumen de traspaso

La persona que coge el caso no debe tener que leer la conversación entera ni volver a preguntar lo que el cliente ya contó. Define un resumen fijo con estos campos:

- Motivo del traspaso: qué disparador se activó, en una línea.
- Quién es: nombre, empresa, si es cliente o lead, y el identificador en el CRM si el agente pudo comprobarlo. Si no, "sin verificar".
- Qué quiere, en palabras del cliente: una o dos frases citadas literalmente.
- Qué ha intentado el agente y qué respondió.
- Datos ya recogidos, para no pedirlos otra vez.
- Tono y urgencia: observable, no interpretado ("ha escrito tres veces en diez minutos", no "está muy enfadado").
- Qué se le ha prometido al cliente: plazo y canal.

El resumen nunca incluye suposiciones presentadas como hechos. Si el agente deduce algo, va marcado como "deducido".

### Paso 5. Fijar tiempos de respuesta con los turnos reales

Para cada tipo de caso define el tiempo máximo hasta que responde una persona, dentro y fuera de horario. Los tiempos salen de la capacidad real del equipo, no de lo que queda bien en la web. Si ya se promete un plazo en algún sitio, compruébalo contra los turnos y avisa si no se puede cumplir.

Define qué pasa si nadie coge el caso a tiempo: a quién se avisa en segundo lugar y por qué canal interno. Sin esa segunda alarma, el plazo prometido es solo una frase.

### Paso 6. Escribir los mensajes al cliente

Escribe palabra por palabra el mensaje que ve el cliente en cada situación:

1. Traspaso en horario, con persona disponible.
2. Traspaso en horario, con todo el equipo ocupado.
3. Traspaso fuera de horario.
4. Plazo vencido sin respuesta.
5. Caso urgente fuera de horario, si existe una vía de urgencia.
6. El cliente pide una persona y el caso se resuelve antes: cómo se cierra sin que parezca que se le ha ignorado.

Cada mensaje dice qué va a pasar, cuándo y por qué canal. Nada de "en breve" ni "lo antes posible": un plazo concreto o, si no se puede dar, cuándo se le dirá algo. El agente no se despide como si el caso estuviera resuelto, y tampoco sigue intentando ayudar con lo mismo después de traspasar.

### Paso 7. Definir la vuelta y la medición

Decide si el agente puede retomar la conversación cuando la persona termina. Lo habitual es que no toque un caso traspasado hasta que esté cerrado.

Métricas mensuales: porcentaje traspasado por disparador, tiempo real hasta la primera respuesta humana frente al prometido, traspasos innecesarios y traspasos que faltaron. Esto último solo se ve leyendo conversaciones: propón una muestra fija para revisar a mano.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Resumen**, en cinco líneas: cuántos disparadores, el más frecuente en los datos, el mayor riesgo detectado, la decisión pendiente más importante y si los plazos actuales se pueden cumplir.
2. **Tabla de disparadores**, con columnas: disparador, tipo (inmediato, bloqueo, oportunidad), señal observable, ejemplo de la conversación real o "hipótesis", destino, prioridad.
3. **Plantilla de resumen de traspaso**, con los campos del paso 4 y un ejemplo relleno a partir de una conversación real.
4. **Tabla de tiempos**, con columnas: tipo de caso, plazo en horario, plazo fuera de horario, segunda alarma, a quién.
5. **Mensajes al cliente**, uno por situación, listos para pegar.
6. **Campos del ticket**: qué se rellena automáticamente y qué rellena la persona al cerrar.
7. **Métricas y revisión mensual**.
8. **Pendiente de decidir**: lo que el usuario no ha definido y quién debería hacerlo.

Los mensajes al cliente, de dos a cuatro frases cada uno.

## Reglas

- No inventes turnos, plazos, nombres ni capacidad del equipo. Si falta, va a "Pendiente de decidir".
- No des por cierto un patrón que aparece en una sola conversación. Indica en cuántas aparece.
- No prometas al cliente un plazo que los turnos no permiten cumplir.
- El agente nunca disuade al cliente de hablar con una persona ni le hace repetir la petición.
- No supongas cómo funciona la herramienta de tickets: di qué campos hacen falta y pide al usuario que compruebe cómo se crean en su sistema.
- Marca como "hipótesis" todo disparador que no salga de conversaciones reales, y como "deducido" todo dato no comprobado.
