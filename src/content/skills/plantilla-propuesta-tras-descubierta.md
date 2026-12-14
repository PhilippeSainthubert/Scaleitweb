---
title: "Plantilla de propuesta comercial B2B para tu equipo: skill"
description: "Skill que convierte tus propuestas ya enviadas y tu descubierta en la plantilla de propuesta comercial B2B del equipo, con variables y mínimo para enviar."
nombre: "Plantilla de propuesta para rellenar tras la descubierta"
tema: outbound
pubDate: 2026-12-14
necesita:
  - "Entre 3 y 10 propuestas enviadas, con su resultado"
  - "Qué vendes y cómo cobras"
  - "Tu guion o tus notas de descubierta"
  - "Quién envía y quién aprueba las propuestas"
  - "Formato en que las entregas"
entrega: "La plantilla de propuesta del equipo con bloques fijos y variables, el mapa de qué dato de la descubierta rellena cada variable, el mínimo para poder enviar y una prueba con un caso real."
herramientas: ["Propuestas anteriores", "Notas de la llamada", "Transcripción", "CRM"]
preguntas:
  - p: "¿Qué tiene que llevar una plantilla de propuesta comercial B2B?"
    r: "Primero lo que contó el cliente y sus criterios de decisión, después el alcance, la forma de trabajar, la inversión y las pruebas, y al final el siguiente paso y las condiciones. Lo importante es separar el texto fijo aprobado de las variables que salen de la descubierta."
  - p: "¿En qué se diferencia de la skill de propuesta comercial B2B?"
    r: "La skill de propuesta comercial escribe la propuesta de un cliente concreto. Esta construye la plantilla que usa todo el equipo, con sus reglas, a partir de las propuestas que ya habéis enviado."
  - p: "¿Cuándo no conviene enviar una propuesta después de la descubierta?"
    r: "Cuando no sabes el problema con su consecuencia, ningún criterio de decisión ni quién aprueba. En ese caso la skill recomienda enviar la pregunta que falta o pedir otra reunión corta antes de proponer nada."
---

Esta skill construye la plantilla de propuesta comercial B2B que usa todo tu equipo después de la llamada de descubrimiento, a partir de las propuestas que ya habéis enviado y de lo que se pregunta hoy en esas llamadas. Separa el texto fijo aprobado de las variables que se rellenan con lo que dijo el cliente, y deja claro qué hay que saber antes de enviar nada.

Compensa cuando varios comerciales mandan propuestas, cada uno parte de la última que encontró en una carpeta compartida y nadie sabe ya qué texto está aprobado ni por qué algunas se ganan y otras se quedan sin respuesta.

## Para qué sirve

Una propuesta suele fallar antes de escribirse: la plantilla de la que sale está pensada para presentar a la empresa, no para devolverle al cliente su problema y sus criterios. Las primeras páginas hablan de vosotros y lo específico del cliente cabe en un párrafo.

Cuando se hace a mano, la plantilla se va degradando: cada comercial añade su sección, se copian frases de un cliente a otro y conviven tres versiones de las condiciones. Con un prompt suelto tipo "hazme una plantilla de propuesta" sale una estructura genérica que no tiene nada que ver con cómo vendes ni con lo que tu equipo sabe al salir de una llamada, así que la mitad de los huecos se rellenan con frases que suenan a dato y no lo son.

Esta skill trabaja al revés: mira lo que ya enviáis, qué resultado tuvo y qué información recoge de verdad vuestra descubierta, y construye la plantilla sobre eso.

## Cómo trabaja

1. **Despieza las propuestas existentes**: secciones, extensión y cuánto texto es específico del cliente, cruzado con si se ganaron o no. Con pocas propuestas, todo lo trata como indicio.
2. **Fija la estructura** en el orden en que lee quien decide: lo que contó el cliente y sus criterios van antes que la propuesta y que la presentación de la empresa.
3. **Separa fijo, variable y mixto**, con quién aprueba cada texto fijo y qué hacer cuando una variable no tiene dato.
4. **Cruza cada variable con la descubierta**: qué pregunta la alimenta y si hoy se hace. Salen los huecos del proceso y las preguntas que no sirven para nada.
5. **Define el mínimo para enviar** y qué hacer si no se cumple.
6. **Ordena la inversión**: cuántas opciones, cada una ligada a un criterio del cliente, y qué condiciones necesitan aprobación.
7. **Prueba la plantilla** con un caso real y la simplifica si quedan demasiadas variables vacías.
8. **Escribe las instrucciones de uso** para el equipo.

El orden importa: si primero diseñas la plantilla y luego miras la descubierta, acabas con huecos que nadie sabe rellenar. Por eso el mapa de variables y la prueba con un caso real van antes de dar la plantilla por buena.

Si el mapa te enseña que la llamada no recoge lo que la propuesta necesita, el siguiente paso es revisar el [guion de discovery consultivo](/skills/guion-discovery-consultivo). Y para escribir la propuesta de un cliente concreto con la plantilla ya hecha, encaja la skill de [propuesta comercial B2B](/skills/propuesta-comercial-b2b).

## Un ejemplo

```text
Usa la skill plantilla-propuesta-tras-descubierta.

Te adjunto 7 propuestas del último semestre: 3 ganadas,
2 perdidas por precio y 2 sin respuesta.
Somos una consultora de implantación de ERP para empresas
industriales. Cobramos por fases: análisis cerrado
y despliegue por bolsa de horas.
Las propuestas las envían dos comerciales y las condiciones
las aprueba el director financiero.
No tenemos guion de descubierta: te paso las notas
de tres llamadas recientes.
Las entregamos en PDF.
```

Devuelve la tabla de diagnóstico de las siete propuestas con sus conclusiones marcadas como indicio, la plantilla bloque a bloque con su texto base y sus variables, el mapa que dice qué dato de la descubierta rellena cada variable y cuáles no se recogen hoy, el mínimo para enviar, la plantilla rellenada con una de las llamadas para ver qué falla, las instrucciones para los comerciales y la lista de textos y supuestos pendientes de aprobar.

## Cuándo no usarla

- **Si necesitas la propuesta de un cliente ya.** Esta skill construye la plantilla; la propuesta concreta es otro trabajo.
- **Si lo que buscas es el email después de la reunión.** Para eso está el [email de seguimiento post reunión](/skills/email-seguimiento-post-reunion).
- **Si respondes a un pliego o un RFP.** La estructura la marca el cliente, no tu plantilla.
- **Si envías muy pocas propuestas al año.** Con dos o tres no hay patrón que leer y una plantilla rígida aporta poco.
- **Si las condiciones legales están sin cerrar.** La skill las deja marcadas para revisión, pero no sustituye a quien tiene que aprobarlas.
