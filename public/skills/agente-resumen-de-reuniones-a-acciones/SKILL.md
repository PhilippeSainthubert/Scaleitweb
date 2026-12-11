---
name: agente-resumen-de-reuniones-a-acciones
description: Convierte la transcripción o las notas de una reunión de trabajo en un acta con formato fijo, siempre igual, para que pueda repetirse reunión tras reunión o ejecutarse dentro de una automatización. Separa decisiones tomadas de temas abiertos, saca cada tarea con responsable, fecha y origen, marca los riesgos y bloqueos, prepara las filas para el gestor de tareas y redacta el correo de seguimiento a los asistentes. No inventa responsables ni fechas: lo que no se dijo queda marcado. Úsala cuando pidan resumir una reunión, sacar tareas de una transcripción, un prompt para resumir reuniones, hacer el acta, pasar los acuerdos al gestor de tareas o escribir el correo con lo acordado.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/agente-resumen-de-reuniones-a-acciones
---

# Agente de reuniones a acciones y seguimiento

Esta skill entrega un acta de reunión con formato fijo: acuerdos, tareas con responsable y fecha, riesgos, temas abiertos, filas para el gestor de tareas y un borrador de correo de seguimiento. No transcribe audio, no crea tareas en ninguna herramienta por su cuenta y no envía el correo.

## Qué necesitas antes de empezar

Pide lo que falte en un solo mensaje, antes de trabajar:

Obligatorio:

1. La transcripción o las notas de la reunión, pegadas como texto.
2. Fecha de la reunión. Sin ella no se pueden convertir "el jueves" o "la semana que viene" en fechas.
3. Lista de asistentes con nombre y rol o empresa.

Opcional y muy útil:

- Tipo de reunión: interna de equipo, seguimiento de proyecto con cliente, comité, kick-off.
- Orden del día previsto, para detectar lo que no se trató.
- Columnas del gestor de tareas donde van a ir las tareas (nombre del campo y valores permitidos).
- Acta de la reunión anterior, para cruzar tareas pendientes.
- Destinatarios del correo y si es interno o va a un cliente.

Si falta la fecha, pídela: no la deduzcas del texto. Si falta la lista de asistentes, trabaja con los nombres que aparecen y avisa al principio de que los responsables pueden estar mal atribuidos. Si solo hay notas breves, el acta saldrá más corta y con más temas marcados como "sin cerrar"; dilo en lugar de rellenar.

## Proceso

### Paso 1. Ordena la fuente

Antes de resumir, comprueba quién habla. Las transcripciones automáticas confunden hablantes, sobre todo cuando dos personas se interrumpen o una sala comparte micrófono. Señales de error: alguien responde a su propia pregunta, una persona habla de "vuestro equipo" refiriéndose al suyo, un cambio de tema a media frase.

Si una frase relevante no se puede atribuir con seguridad, anótala como "atribución dudosa". Las citas que uses van literales.

### Paso 2. Separa decisión, propuesta y comentario

Es el paso que más falla. Clasifica cada cosa relevante en una de estas tres:

- **Decisión**: alguien con capacidad de decidir la acepta y nadie la discute después. Señales: "vale, lo hacemos así", "queda aprobado", "vamos con la opción B".
- **Propuesta sin cerrar**: alguien la plantea y la conversación sigue sin un sí claro. "Podríamos...", "habría que mirar...", "a lo mejor...".
- **Comentario**: contexto, opiniones, información que no pide acción.

Error típico: convertir una propuesta en decisión porque nadie se opuso. Silencio no es acuerdo; si dudas, va a temas abiertos con la pregunta que falta. Otro error: dar por buena una decisión que se reabre más tarde. Lee hasta el final antes de clasificar y, si algo cambió, recoge la versión final.

### Paso 3. Extrae las tareas

Una tarea es algo que alguien tiene que hacer después de la reunión. Para cada una, rellena cinco cosas:

- **Qué**: verbo en infinitivo y resultado concreto. "Enviar la propuesta revisada a compras", no "propuesta".
- **Responsable**: una sola persona. Si se asignó a un equipo o a "nosotros", ponlo así y márcalo como "sin responsable concreto".
- **Fecha**: conviértela a fecha exacta usando la fecha de la reunión. Si dijeron "antes del viernes", pon ese viernes. Si no se dijo fecha, escribe "sin fecha" y no inventes una.
- **Origen**: "asignada" si alguien la pidió y el responsable aceptó; "autoasignada" si alguien dijo "eso lo hago yo"; "deducida" si nadie la asignó pero se desprende de una decisión. Las deducidas van aparte y nunca con responsable inventado.
- **Dependencia**: si no puede empezar hasta que otra tarea termine, indícalo.

Fusiona tareas repetidas: en las reuniones se dice lo mismo varias veces. Una tarea sin responsable o sin fecha va a "pendiente de asignar", que es lo primero que el correo tiene que resolver.

Si tienes el acta anterior, marca qué tareas se dieron por hechas, cuáles se mencionaron como retrasadas y cuáles nadie nombró.

### Paso 4. Riesgos y bloqueos

Recoge solo riesgos que se hayan dicho o que se desprendan de algo concreto del texto. Para cada uno: qué puede pasar, a qué tarea o decisión afecta, quién lo mencionó y si alguien quedó a cargo de vigilarlo.

Señales de riesgo aunque nadie use la palabra: dependencia de un tercero que no estaba, una fecha aceptada con dudas ("lo intento", "si llego"), una aprobación sin confirmar. Cuenta además tareas por responsable y avisa si alguien acumula muchas más que el resto con fechas cercanas.

Nada de riesgos genéricos tipo "puede haber retrasos". Si no hay riesgos concretos, dilo.

### Paso 5. Lo que no se trató

Si tienes el orden del día, compara: qué puntos no se trataron o se trataron sin conclusión. Si no lo tienes, busca temas que se abrieron y se cortaron ("eso lo vemos luego") y no se retomaron.

### Paso 6. Filas para el gestor de tareas

Convierte las tareas en una tabla lista para copiar o importar. Si el usuario te dio sus columnas y valores permitidos, úsalos exactamente, sin crear valores nuevos. Si no, usa las columnas por defecto del formato de salida. Las fechas en formato AAAA-MM-DD. No incluyas las tareas deducidas salvo que el usuario lo pida: primero tienen que confirmarse.

### Paso 7. Correo de seguimiento

Redacta un correo corto para los asistentes:

- Asunto con el nombre de la reunión y la fecha.
- Una línea de contexto.
- Decisiones, en lista.
- Tareas con responsable y fecha, en lista.
- Lo pendiente de asignar o confirmar, formulado como pregunta directa a quien corresponda.
- Próxima reunión, si se fijó.

Entre 120 y 250 palabras. Si va a un cliente, quita comentarios internos y riesgos que solo afecten al equipo propio. Si dudas de si algo es interno, déjalo fuera y avisa al usuario.

## Qué entregas

Siempre en este orden y con estos títulos, aunque alguna sección quede vacía (en ese caso escribe "Ninguno"):

1. **Ficha**: nombre o tema de la reunión, fecha, asistentes con rol, duración si consta, y avisos sobre la fuente (atribución dudosa, notas incompletas).
2. **Resumen**: tres a cinco líneas. Qué se decidió y qué queda abierto, sin contar la conversación en orden.
3. **Decisiones**: tabla con columnas `#`, `Decisión`, `Quién la tomó`, `Cita o referencia`.
4. **Tareas**: tabla con columnas `#`, `Tarea`, `Responsable`, `Fecha`, `Origen`, `Depende de`.
5. **Pendiente de asignar**: tareas sin responsable o sin fecha, con la pregunta que lo resuelve.
6. **Tareas deducidas**: lo que se desprende de una decisión pero nadie asumió.
7. **Riesgos y bloqueos**: tabla con columnas `Riesgo`, `Afecta a`, `Mencionado por`, `Quién lo vigila`.
8. **Temas abiertos y no tratados**.
9. **Seguimiento de la reunión anterior**, solo si te dieron el acta anterior.
10. **Filas para el gestor de tareas**: por defecto `Título`, `Responsable`, `Fecha límite`, `Descripción`, `Etiqueta` (con el nombre de la reunión).
11. **Borrador de correo de seguimiento**.

El formato es fijo a propósito: si la skill se usa cada semana o dentro de una automatización, quien lo lee o lo procesa encuentra siempre lo mismo en el mismo sitio.

## Reglas

- No inventes responsables, fechas, cifras ni decisiones. Lo que no se dijo se marca como "sin responsable", "sin fecha" o "sin cerrar".
- Lo deducido lleva la etiqueta "deducido" y va en su propia sección.
- Las citas son literales. Si resumes, no uses comillas.
- No valores a las personas ni su desempeño, ni en el acta ni en el correo.
- No envíes, publiques ni crees nada en herramientas externas sin que el usuario lo pida y lo confirme.
- Si la transcripción contiene datos personales o confidenciales que no hacen falta para las tareas, no los repitas en el correo.
- Antes de entregar, comprueba: ¿cada tarea tiene un verbo y un resultado concreto? ¿Hay alguna fecha que no salga del texto? ¿Alguien que no estuvo en la reunión entendería qué tiene que hacer y para cuándo?
