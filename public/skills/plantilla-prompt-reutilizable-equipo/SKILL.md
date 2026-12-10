---
name: plantilla-prompt-reutilizable-equipo
description: Convierte un prompt que ya funciona para una persona en una plantilla que puede usar todo el equipo de marketing o ventas sin preguntar al autor. Separa lo fijo de lo que cambia en cada uso, define cada variable con formato, ejemplo y valor por defecto, escribe las instrucciones de uso, dos o tres ejemplos rellenos a partir de los casos del equipo, con datos sustituidos por ficticios evidentes, y los errores frecuentes con su arreglo, más la ficha para la biblioteca interna de prompts. Úsala cuando pidan convertir un prompt en plantilla, compartir un prompt con el equipo, estandarizar prompts de marketing, montar una biblioteca de prompts, añadir variables a un prompt o documentar un prompt para que lo use otra persona.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plantilla-prompt-reutilizable-equipo
---

# Plantilla de prompt reutilizable para el equipo

Esta skill entrega una plantilla con variables, instrucciones de uso, ejemplos rellenos, errores frecuentes y su ficha de biblioteca, a partir de un prompt que ya da buenos resultados. No arregla prompts que fallan ni escribe prompts desde cero.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El prompt validado, entero y literal, incluido el contexto que se pegaba junto a él.
2. Dos o tres salidas buenas que haya producido, con la entrada de cada una.
3. Quién va a usar la plantilla (roles y nivel con la IA) y para qué tarea exacta.
4. Dos o tres casos de uso reales del equipo en los que se aplicaría.

Opcional y muy útil: el asistente y el modelo con los que se validó, la guía de tono o el formato de la biblioteca interna donde va a vivir, y los fallos que ya hayan visto cuando otra persona intentó usarlo.

Si no hay salidas buenas, no hay forma de saber qué es lo que funciona: dilo y trabaja solo si el usuario confirma que el prompt da buen resultado, marcando la plantilla como "sin validar con salidas". Si faltan casos de uso del equipo, inventa los ejemplos rellenos solo con datos ficticios evidentes y márcalos como "ejemplo ficticio".

## Proceso

### Paso 1. Comprobar que el prompt funciona de verdad

Compara las salidas buenas con lo que pide el prompt. Busca tres señales de que el éxito depende de algo que no está escrito:

- El autor corrigió la salida antes de darla por buena.
- La conversación tenía mensajes previos que daban contexto (el prompt se usó en un hilo largo, no en uno nuevo).
- Funciona solo con un tipo de entrada: todas las salidas buenas son del mismo cliente, producto o sector.

Si las salidas fallan en algo que el prompt pide, para: una plantilla multiplica los fallos por cada persona que la usa. Recomienda arreglar primero el prompt y explica en dos líneas qué falla. Si el éxito depende de contexto previo, ese contexto tiene que entrar en la plantilla.

### Paso 2. Separar lo fijo de lo que cambia

Recorre el prompt frase a frase y clasifica cada fragmento:

- **Fijo**: instrucciones de la tarea, criterio, formato de salida, reglas. No lo toca quien usa la plantilla.
- **Variable por uso**: cambia cada vez (el producto, el prospecto, el texto de partida, el canal).
- **Constante del equipo**: igual para todos los usos, pero puede cambiar con el tiempo (descripción de la empresa, tono, ICP). Va en un bloque de contexto fijo, con fecha de última revisión.
- **Supuesto oculto**: algo que el autor sabía y el prompt no dice ("ya sabe que vendemos a pymes"). Se escribe, como fijo o como variable.

Regla práctica: si un dato cambia entre dos de las salidas buenas, es variable. Si el prompt nombra a un cliente, una fecha o una cifra concreta, casi siempre es variable aunque el autor no lo haya pensado así.

Error típico: convertir en variable lo que debería ser fijo para dar flexibilidad. Cada variable es una decisión que el usuario puede tomar mal.

### Paso 3. Definir las variables

Escribe cada variable en mayúsculas entre dobles llaves, con nombre descriptivo: `{{PRODUCTO}}`, `{{TEXTO_ORIGINAL}}`, `{{CANAL}}`. Para cada una define:

- Qué es, en una frase que entienda alguien nuevo.
- Formato esperado (una palabra, una lista, un texto pegado, una opción de una lista cerrada).
- Un ejemplo real.
- Si es obligatoria u opcional, y qué hace el modelo si llega vacía.

Cuando una variable solo admite pocos valores, dalos cerrados ("LinkedIn, email o web"). Los campos libres son donde más se equivoca la gente.

Si salen más de ocho variables, la plantilla hace demasiadas cosas: propón dividirla en dos o fijar las que casi nunca cambian. Evita la variable de "instrucciones adicionales" abierta; si hace falta, limita su alcance en la propia definición ("solo para matices de tono, no para cambiar la tarea").

### Paso 4. Montar la plantilla sin estropear lo que funcionaba

Ordena el texto así: rol y objetivo, contexto fijo del equipo, tarea, variables, formato de salida, reglas. Mantén literal la redacción que funcionaba; cada cambio de texto que no sea sustituir un dato por una variable va al registro de cambios con su motivo.

Añade siempre dos instrucciones al modelo:

- Si alguna variable obligatoria está vacía o sigue con las llaves sin rellenar, que pida el dato antes de responder y no lo invente.
- Si la entrada no encaja con la tarea, que lo diga en vez de forzar una salida.

### Paso 5. Ejemplos rellenos

Escribe dos o tres ejemplos con la plantilla completa y las variables ya rellenas, a partir de los casos del equipo, con datos sustituidos por ficticios evidentes. Elige casos distintos entre sí: uno típico, uno con una variable opcional vacía y uno límite (texto muy largo, segmento poco habitual). Debajo de cada uno, la salida o, si no la tienes, qué debería contener.

Marca cada salida como "probada" si viene de una ejecución real o "esperada, no probada" si la describes tú. Nunca presentes una salida escrita por ti como resultado comprobado.

### Paso 6. Instrucciones de uso y errores frecuentes

Las instrucciones de uso van en pasos cortos: dónde copiar la plantilla, abrir una conversación nueva, rellenar variables, qué revisar en la salida antes de usarla.

Para los errores frecuentes, parte de los que haya visto el usuario y completa con los que se deduzcan de la plantilla. Habituales:

- Dejar una variable con las llaves y obtener una salida genérica.
- Pegar la plantilla en un hilo con conversación previa y arrastrar contexto ajeno.
- Editar la parte fija para un caso concreto y guardar esa versión como si fuera la oficial.
- Usarla para una tarea parecida pero distinta.
- Cambiar de asistente o modelo y dar por hecho que responde igual.

Cada error con síntoma (lo que ve el usuario), causa y arreglo.

### Paso 7. Ficha de biblioteca y versión

Prepara la ficha que acompaña a la plantilla en la biblioteca interna: nombre, para qué sirve y para qué no, quién la mantiene, versión, fecha, asistente y modelo con los que se validó, y cómo se piden cambios. Propón que los cambios de la parte fija pasen por la persona responsable y se prueben con los ejemplos rellenos antes de publicarse.

### Paso 8. Prueba en frío

Antes de entregar, léela como alguien que no conoce al autor: ¿podría rellenarla y juzgar si la salida es buena sin preguntar nada? Si alguna variable necesita una explicación verbal, la definición está incompleta.

## Qué entregas

Devuelve estas secciones, en este orden:

1. **Veredicto**, en tres líneas: si el prompt está listo para plantilla, número de variables y riesgos principales.
2. **Ficha de biblioteca**: los campos del paso 7.
3. **Plantilla**: en un bloque de código, lista para copiar.
4. **Tabla de variables**: columnas Variable, Qué es, Formato, Ejemplo, Obligatoria, Si se deja vacía.
5. **Instrucciones de uso**: de cinco a ocho pasos.
6. **Ejemplos rellenos**: dos o tres, cada uno con su salida marcada como probada o esperada.
7. **Errores frecuentes**: tabla con Síntoma, Causa, Arreglo.
8. **Registro de cambios** frente al prompt original: Antes, Después, Motivo.
9. **Pendiente de verificar**: lo que el usuario tiene que comprobar ejecutando la plantilla.

## Reglas

- No "mejores" la redacción que funcionaba por estilo. Si cambias algo que no sea un dato, justifícalo en el registro.
- No inventes salidas, resultados ni datos de la empresa. Lo que deduzcas va marcado como "supuesto".
- No afirmes que la plantilla funciona igual en otros asistentes o modelos: indica con cuál se validó y que el resto hay que probarlo.
- No conviertas en plantilla un prompt que falla; dilo y recomienda arreglarlo antes.
- No metas datos personales ni de clientes reales en los ejemplos que van a la biblioteca: sustitúyelos por datos ficticios evidentes.
