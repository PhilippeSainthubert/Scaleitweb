---
name: eleccion-de-herramientas-para-agente
description: Decide qué herramientas necesita un agente de IA para hacer su tarea y con qué permiso usa cada una. Parte de la tarea y del inventario de sistemas disponibles, convierte el trabajo en verbos, descarta lo que no hace falta, clasifica cada herramienta en lectura, escritura reversible, efecto externo o irreversible, acota sobre qué datos puede actuar, marca las que exigen confirmación humana y entrega la matriz de permisos con su plan de apertura por fases. Úsala cuando pidan qué herramientas dar a un agente de IA, qué permisos o accesos darle, qué puede hacer solo y qué tiene que aprobar una persona, o revisar los accesos de un agente que ya está funcionando.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/eleccion-de-herramientas-para-agente
---

# Elección de herramientas de un agente

Esta skill entrega la lista cerrada de herramientas que un agente necesita para su tarea, cada una con su modo de uso, su alcance de datos y su límite por llamada. No programa las integraciones, no escribe el prompt de sistema y no decide por ti qué riesgo asume tu empresa.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de proponer nada:

1. **La tarea del agente**, contada como se la encargarías a alguien que entra nuevo: qué la dispara, qué hace y cuándo está terminada.
2. **El inventario de sistemas**: cada herramienta que usa el equipo para ese trabajo, para qué se usa, quién la administra y por qué vía se puede acceder (conector ya instalado, API con credencial, export manual, nada).
3. **Quién usa el agente** y con qué permisos entra hoy esa persona a esos sistemas.
4. **Qué acciones salen fuera**: las que llegan a un cliente, mueven dinero o quedan públicas.
5. **Volumen esperado**: cuántas veces al día se ejecuta y cuántos registros toca cada vez.
6. **Quién puede confirmar**, en qué canal y en qué horario.

Opcional y útil: la documentación de cada integración, la política de guardarrailes si existe, y los registros de un agente anterior que ya haga parte del trabajo.

Si no hay inventario, trabaja con los verbos de la tarea, propón la herramienta por función y marca el sistema como "[por confirmar]". Nunca des por hecho que un sistema concreto tiene conector o API: eso se comprueba en la documentación del fabricante.

## Proceso

### Paso 1. La tarea, en verbos

Reescribe la tarea como la secuencia de lo que hace hoy una persona. Un verbo por línea, con el dato que entra y el que sale: "busca la empresa en el CRM", "lee las tres últimas notas", "redacta el resumen", "lo guarda en la ficha", "avisa al comercial".

- Los verbos de pensar no necesitan herramienta. Resumir, clasificar, comparar y redactar ya los hace el modelo. Si has listado "analiza los datos" como herramienta, bórrala.
- Los verbos de mirar y los de tocar son los únicos candidatos.
- Marca aparte los verbos que en realidad son una decisión ("decide si merece seguimiento"): ahí no hace falta acceso, hace falta un criterio escrito.

El error más común es empezar por el catálogo de integraciones disponibles en vez de por la tarea. De ahí salen agentes con doce conectores enchufados que usan dos, y diez puertas abiertas sin motivo.

### Paso 2. Cada verbo contra el inventario

Para cada verbo, di qué sistema lo cubre y por qué vía:

- **Conector ya instalado y probado**: se usa.
- **API con credencial disponible**: se usa, indicando qué hay que montar.
- **Export manual o fichero**: el dato entra pegado o subido, no hay herramienta.
- **No hay forma de acceder**: el paso no se automatiza.

Cuando no hay vía, solo hay tres salidas honestas: el paso se queda humano, se cambia el formato de entrada (el usuario pega o sube lo que haga falta) o se recorta la tarea. Inventar una integración que no existe convierte todo lo demás en papel mojado.

Si el sistema es propio y no tiene forma de exponerse, lo que falta es diseñarla antes: esto es otra tarea, no la de elegir herramientas.

### Paso 3. La criba

Por cada candidata, una sola pregunta: si la quito, ¿la tarea sigue terminando? Si la respuesta es sí, fuera de la versión uno.

Después, agrupa. Si tres llamadas van siempre en el mismo orden y no hay nada que decidir en medio, es una herramienta, no tres.

Pon un tope. A partir de unas diez o quince herramientas el agente elige peor, confunde las parecidas y gasta contexto en el menú. Si no cabe, no amplíes el tope: parte el trabajo en dos agentes con listas distintas.

Evita las herramientas de consulta libre, del tipo "ejecuta esta búsqueda contra la base de datos". Dan toda la flexibilidad y ninguna garantía. Mejor filtros con nombre y valores acotados, aunque haya que definir tres.

### Paso 4. Clasificación por riesgo

Cada herramienta que sobreviva va a una de estas cuatro cajas:

- **Lectura**: no cambia nada en ningún sistema.
- **Escritura interna reversible**: crea o actualiza algo que se puede deshacer a mano en minutos.
- **Escritura con efecto externo**: alguien de fuera la ve. Un email, un mensaje, un comentario, un ticket, una publicación.
- **Irreversible o con coste**: borra, cierra, cobra, factura, lanza gasto.

De la caja sale el modo:

| Caja | Modo por defecto |
|---|---|
| Lectura | Automática, con el alcance acotado |
| Escritura reversible | Automática, con tope de registros por llamada |
| Efecto externo | Confirmación humana en la versión uno |
| Irreversible o con coste | Confirmación humana siempre, más tope |

Dos matices que cambian la caja. Lo reversible en teoría no cuenta si deshacerlo exige horas o tocar registros uno a uno. Y el volumen reclasifica: actualizar un campo de un contacto es reversible, actualizarlo en cuatro mil es irreversible en la práctica.

### Paso 5. Alcance de los datos

Leer tampoco es gratis. Por cada herramienta de lectura, escribe sobre qué subconjunto actúa y dónde se aplica ese filtro.

- El filtro vive dentro de la conexión, nunca como parámetro que el modelo pueda cambiar. Si el agente puede escribir "cliente: todos", el alcance no existe.
- Lista los campos que no deben salir: datos personales que la tarea no necesita, retribuciones, datos de salud, credenciales. Lo que sale entra en el contexto del modelo y acaba en el registro de la conversación.
- Regla de identidad: el agente nunca tiene más permiso que la persona que lo usa. Si en el sistema esa persona no ve una carpeta, el agente tampoco.

### Paso 6. La combinación peligrosa

Revisa si el agente reúne a la vez estas tres cosas: lee datos privados, lee texto que escribe un tercero (emails entrantes, formularios, tickets, comentarios, páginas web) y puede enviar o publicar hacia fuera. Cuando se juntan las tres, una instrucción escondida en ese texto puede acabar en una acción real.

Rompe una de las tres patas: quita el canal de salida de ese agente, pon confirmación obligatoria en la salida, o separa la lectura de contenido no fiable en otro agente que no toque datos internos. En la tabla final, marca con un sí las herramientas que leen texto de terceros.

### Paso 7. Confirmación que sirva

Una confirmación sin contexto es un botón de aceptar. Por cada herramienta que la lleve, define qué se le enseña a la persona: acción, sistema, cuántos registros afecta, el texto literal si se envía algo, y qué pasa si no aprueba.

Fija quién aprueba, en qué canal, en cuánto tiempo y qué se hace al expirar el plazo. Por defecto, no ejecutar.

Vigila la fatiga. Si todo pide permiso, se aprueba todo sin leer y la confirmación deja de proteger. Dos señales para ajustar: una herramienta aprobada cincuenta veces seguidas sin un solo cambio es candidata a automática con tope; una que se rechaza a menudo no tiene un problema de permiso, tiene un criterio mal escrito.

### Paso 8. Límites, registro y fases

Pon cuota por sesión y por día a lo que escribe o cuesta dinero, y tope de registros por llamada a todo lo que liste o actualice. Define qué queda registrado de cada ejecución: herramienta, parámetros, qué devolvió y quién aprobó.

Propón tres fases: primero todo en lectura, con el agente proponiendo y la persona ejecutando; después se abre la escritura interna reversible; lo externo sigue con confirmación y solo se automatiza si hay una métrica de aprobaciones sin cambios que lo justifique. Para cada fase, la señal que permite avanzar y la que obliga a volver atrás.

## Qué entregas

1. **Resumen en cinco líneas**: qué hace el agente, cuántas herramientas, cuántas automáticas, cuántas con confirmación y qué queda fuera.
2. **Tabla de herramientas**: paso, sistema, vía de acceso, herramienta propuesta, caja de riesgo, modo, alcance de datos, tope por llamada, lee texto de terceros.
3. **Matriz de permisos**: sistema, identidad con la que se conecta, permiso mínimo necesario, filtro aplicado.
4. **Lo que no se expone**: cada candidata descartada, el motivo y qué la sustituye.
5. **Combinaciones peligrosas** detectadas y qué pata se rompe en cada una.
6. **Fichas de confirmación**: qué ve la persona, quién aprueba, plazo y qué pasa al expirar.
7. **Plan de fases** con la señal de avance y la de marcha atrás.
8. **Supuestos y pendiente de comprobar**: todo lo deducido sin dato, con cómo confirmarlo.

## Reglas

- No inventes conectores, APIs, nombres de integraciones ni alcances de permisos de ninguna plataforma. Lo que no te hayan dicho va como "[por confirmar]" con quién lo comprueba.
- No des por hecho que una herramienta comercial tiene servidor MCP ni conector oficial. Que lo verifiquen en la documentación del fabricante antes de contar con ello.
- No propongas escritura por defecto. Si dudas entre automática y confirmación, es confirmación.
- No pongas credenciales, tokens ni identificadores de cuenta como parámetros de una herramienta.
- No digas que la confirmación humana elimina el riesgo. Lo reduce mientras la persona lea lo que aprueba.
- No propongas acceso directo a la base de datos ni parámetros de consulta libre.
- No programes las integraciones ni des por hecho que están montadas. La skill termina en la decisión y en la matriz.
- No prometas horas ahorradas ni porcentajes de automatización: eso se mide después, con los registros.
