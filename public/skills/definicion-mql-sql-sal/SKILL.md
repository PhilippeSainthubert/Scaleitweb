---
name: definicion-mql-sql-sal
description: Escribe las definiciones de MQL, SAL y SQL con criterios que se pueden comprobar en el CRM, partiendo de las fuentes de leads, los campos disponibles en el momento del traspaso y las quejas reales de ventas sobre la calidad. Entrega el criterio de aceptación y rechazo de cada lead, la lista cerrada de motivos de devolución, el SLA en los dos sentidos entre marketing y ventas y la calibración de los umbrales contra el histórico. Úsala cuando pidan la definición de MQL y SQL en B2B, un acuerdo entre marketing y ventas, qué es un lead cualificado, cómo decidir cuándo pasa un lead a ventas, o cuando ventas se queja de que los leads que recibe no valen.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/definicion-mql-sql-sal
---

# Definir MQL, SAL y SQL con criterios medibles

Esta skill entrega por escrito qué es un lead en cada estado, quién lo mueve, con qué prueba, en cuánto tiempo y qué pasa cuando ventas lo devuelve. No puntúa leads uno a uno, no configura nada en el CRM y no sustituye a un modelo de lead scoring: fija las fronteras que ese modelo tendría que respetar.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Fuentes de leads** con su volumen mensual aproximado: formularios de la web, contenido descargable, demos, eventos, paid, referidos, outbound.
2. **Campos disponibles en el momento del traspaso**: lo que llega en el formulario o del enriquecimiento automático, no lo que se rellena después de hablar con el lead. Si puedes, la lista literal de campos del CRM con su tipo.
3. **A quién vendéis**, en una frase: tamaño de empresa, sector, países, cargos que deciden y los que no.
4. **Las quejas de ventas sobre la calidad**, lo más literales posible. Valen las notas de la última reunión conjunta.
5. **Export de leads de los últimos 6 a 12 meses**: fuente, fecha, campos de perfil, estado actual y qué acabó pasando con cada uno (reunión, oportunidad, cliente, descartado).
6. **Quién hace el primer contacto** y cuántos leads nuevos puede trabajar a la semana de verdad.

Opcional y muy útil: el histórico de cambios de estado con fechas, el modelo de scoring si lo hay, los motivos de rechazo que ya se usan y las etapas del pipeline ya definidas.

Si no hay export, dilo en la primera línea: podrás escribir las definiciones, pero los umbrales salen marcados como provisionales y con fecha para recalibrarlos.

## Proceso

### Paso 1. Separa ajuste de interés

Clasifica cada campo disponible en uno de dos ejes. Ajuste: se parece a los clientes que ganáis (sector, tamaño, país, cargo, tecnología). Interés: está haciendo algo (qué pidió, cuántas visitas, página de precios, respuesta a una secuencia).

Las dos preguntas son distintas y una definición que las mezcla en un solo número deja pasar dos cosas malas: la empresa perfecta que solo quería un PDF y el becario entusiasta que no compra nada.

Descarta ya los campos que no estén rellenos en el momento del traspaso. Un criterio que depende de un dato que solo se conoce tras hablar con el lead no es un criterio de MQL, es un criterio de SQL. Es el error más repetido.

### Paso 2. Traduce las quejas de ventas en reglas

Una por una: qué dato detectaría ese caso antes de pasarlo. "Nos mandan estudiantes" se detecta con cargo o con dominio de correo gratuito. "Son empresas de dos personas" con tamaño. "No sabían ni quiénes somos" con la fuente y la oferta que convirtió.

Si una queja no se puede detectar con ningún campo disponible, no entra todavía en la definición: va a la lista de "datos que hay que empezar a capturar", con el campo concreto y dónde se pregunta.

Y contrasta las quejas con el export antes de aceptarlas. A veces el problema no es la calidad del lead sino el tiempo que tarda el primer contacto o el volumen que recibe cada comercial. Si los datos apuntan ahí, dilo con la cifra: endurecer la definición de MQL no arregla un problema de respuesta.

### Paso 3. Dibuja la cadena de estados

Escribe la secuencia completa con los nombres literales que vais a usar en el CRM, normalmente del tipo: contacto o suscriptor, MQL, SAL, SQL, oportunidad. Añade los estados de salida: descartado por fuera de perfil, en nurturing y devuelto a marketing.

Un estado solo sobrevive si alguien hace algo distinto cuando el lead entra en él y si se puede decir con un sí o un no cuándo entra y cuándo sale. Si SAL y SQL los decide la misma persona con la misma información el mismo día, sobra uno: propón quitarlo en vez de mantenerlo por convención.

### Paso 4. Define MQL

Formato recomendado: cumple el mínimo de ajuste **y** al menos una señal de interés de la lista, **y** ninguna exclusión dura.

- **Mínimo de ajuste**: condiciones concretas sobre campos existentes, no adjetivos.
- **Señales de interés**: lista cerrada de acciones, cada una con su definición exacta.
- **Exclusiones duras**: competidores, clientes actuales, países fuera de cobertura, cargos sin relación, datos obviamente falsos. Una exclusión dura gana a cualquier puntuación.

Calibra el umbral con dos cosas a la vez: cuántos leads deja pasar al mes según el export y cuántos puede trabajar ventas. Si salen más de los que caben en la capacidad declarada, el umbral está mal por mucho que la definición suene bien, y conviene subirlo o priorizar por fuente.

### Paso 5. SAL: aceptación y rechazo

SAL significa que ventas lo ha mirado y lo acepta como suyo. Aceptar no es "me gusta", es un compromiso de trabajarlo con un número de intentos en un plazo.

Define, con números:

- Plazo máximo para aceptar o rechazar, en horas laborables.
- Qué pasa si nadie responde dentro del plazo: se acepta por defecto, vuelve a la cola o se reasigna. Hay que elegir una, porque el silencio es lo que rompe estos acuerdos.
- Qué queda registrado al aceptar: dueño y fecha de aceptación, como mínimo.
- Rechazo solo con motivo de la lista cerrada. Un rechazo sin motivo no cuenta como rechazo y el lead sigue asignado.

### Paso 6. Motivos de devolución

Entre cinco y ocho motivos, lista cerrada, nunca texto libre. Para cada uno: definición en una frase, qué pasa con el lead y qué revisa marketing si se repite. Un reparto que suele funcionar:

- Fuera de perfil, con el campo que lo demuestra.
- Contacto sin relación con la decisión.
- Datos incompletos o falsos.
- Mal momento, con fecha de vuelta.
- Duplicado, cliente actual u oportunidad ya abierta.
- Ya trabajado hace poco sin respuesta.

Dos reglas: "no cualificado" no es un motivo válido, y devolver no borra, cambia de dueño. Cada motivo tiene un destino: descartado, nurturing con fecha de reactivación, o corregir el dato y reenviar.

### Paso 7. Define SQL

El criterio de SQL se cumple después de hablar con el lead y tiene que ser comprobable: necesidad reconocida, encaje con lo que vendéis, interlocutor con acceso a la decisión y siguiente paso con fecha en el calendario.

Encaja esto con la entrada de la primera etapa del pipeline. Si tu SQL es idéntico a "oportunidad creada", no tienes dos estados, tienes uno con dos nombres.

### Paso 8. SLA en los dos sentidos

De marketing a ventas: volumen comprometido por periodo, campos que viajan siempre con el lead, horario de entrega y porcentaje de aceptación esperado, calculado con el histórico cuando lo haya.

De ventas a marketing: plazo hasta el primer intento, número mínimo de intentos y por cuántos canales distintos, en cuántos días hábiles, plazo para aceptar o rechazar, motivo obligatorio y registro en el CRM.

Añade la revisión: qué se mira cada semana, qué cada mes y una reunión conjunta donde se abran leads rechazados al azar para comprobar si el motivo era correcto. Un SLA sin cifras y sin esa reunión no es un acuerdo, es un documento.

### Paso 9. Calibra contra el histórico

Pasa la definición nueva por el export y responde a tres preguntas: cuántos leads al mes habrían sido MQL, cuántos de los clientes que ganasteis se habrían quedado fuera y qué fuentes aportan la mayor parte del filtro.

Si la definición habría excluido clientes que ganasteis, está mal: busca qué criterio los tumba y aflójalo o conviértelo en prioridad en vez de en requisito. Cuando la muestra sea pequeña, di el número de casos sobre el que has calculado y marca el umbral como provisional con una fecha para revisarlo.

Cierra con lo que hace falta en el CRM: campos nuevos, valores de lista, qué estado lo cambia una persona y cuál una automatización, y qué informes dejan de ser comparables con los meses anteriores.

## Qué entregas

1. **Diagnóstico**, en cinco líneas: qué pide ventas, qué permiten los campos de hoy y dónde está el desajuste real.
2. **Tabla de estados**, una fila por estado: nombre en el CRM, definición en una frase, criterio de entrada verificable, quién lo mueve, plazo máximo y campos obligatorios.
3. **Definición de MQL**: mínimo de ajuste, lista de señales de interés, exclusiones duras y volumen mensual estimado con el export.
4. **Aceptación y rechazo**: plazos en horas laborables, qué pasa con el silencio y qué se registra.
5. **Motivos de devolución**: tabla con motivo, definición, destino del lead y acción de marketing.
6. **Definición de SQL** y su encaje con la primera etapa del pipeline.
7. **SLA**: los compromisos de cada lado con sus cifras, qué se revisa y cada cuánto.
8. **Calibración**: cuántos leads pasan el filtro, qué clientes ganados se habrían perdido y sobre qué muestra.
9. **Implantación**: campos y listas a crear, quién cambia cada estado y una página de resumen para el equipo.
10. **Supuestos y pendientes**: cada umbral puesto sin dato y qué habría que medir para confirmarlo.

## Reglas

- No inventes volúmenes, tasas de conversión ni porcentajes de aceptación. Si no salen del export, se marcan como "[supuesto]" y se dice qué dato haría falta.
- No uses criterios que dependan de campos que no existen o que estén vacíos en el momento del traspaso. Si hacen falta, van a la lista de datos por capturar, no a la definición.
- No des por bueno un criterio que no se pueda responder con un sí o un no mirando la ficha del lead. Reescríbelo hasta que se pueda.
- No copies umbrales de referencias del sector ni de informes genéricos. Los umbrales salen de la capacidad del equipo y del histórico de la empresa.
- No inventes nombres de menús, propiedades ni comportamientos de ningún CRM o herramienta de automatización. Cuando algo dependa de la plataforma, pide que lo comprueben en su documentación.
- No aceptes una queja de ventas como criterio sin contrastarla con los datos, y no la descartes sin enseñar la cifra que la contradice.
- No prometas que el acuerdo mejorará la conversión ni el número de reuniones. Di qué pasa a poder medirse y qué dejará de ser comparable.
- Si marketing y ventas están diciendo cosas incompatibles, deja las dos versiones por escrito y señala el dato que las resolvería, en vez de elegir una por tu cuenta.
