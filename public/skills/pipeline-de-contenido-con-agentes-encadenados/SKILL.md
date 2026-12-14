---
name: pipeline-de-contenido-con-agentes-encadenados
description: Diseña un pipeline de producción de contenido B2B en el que varios agentes de IA especializados se pasan el trabajo en cadena (investigación, brief, borrador, edición, adaptación por canal), con el contrato de entrada y salida de cada paso, los puntos de revisión humana y los estados de cada pieza hasta el borrador en el CMS. Sirve para montarlo en n8n, Make o a mano. Úsala cuando pidan automatizar la creación de contenido con IA, montar una cadena de agentes para el blog o LinkedIn, dividir la redacción en varios agentes, o decidir dónde tiene que revisar una persona antes de publicar.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/pipeline-de-contenido-con-agentes-encadenados
---

# Pipeline de contenido con agentes encadenados

Esta skill entrega el diseño completo de una cadena de agentes para producir contenido: qué hace cada agente, qué recibe, qué devuelve, dónde revisa una persona y qué pasa cuando algo se rechaza. No monta los flujos en la herramienta ni escribe las piezas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Qué piezas se quieren producir (artículos de blog, posts de LinkedIn, newsletter...) y cuántas al mes.
2. Cómo se hace hoy, paso a paso: quién investiga, quién escribe, quién revisa, quién publica.
3. Dónde se atasca o falla hoy: tiempo de redacción, revisiones eternas, errores de datos, tono que no suena a la marca.
4. Fuentes de las que puede tirar el contenido: guía de tono, casos, datos propios, transcripciones, documentación de producto.
5. Herramientas: orquestador (n8n, Make, ninguno), dónde se revisa (Google Docs u otro) y CMS de destino.
6. Quién puede revisar y cuánto tiempo a la semana tiene de verdad.

Opcional: tres o cuatro piezas publicadas que el equipo considere buenas, y alguna que considere mala.

Si falta el punto 2 o el 6, no diseñes todavía: sin el proceso actual no sabes qué cortar, y sin revisor disponible el pipeline acaba publicando sin control. Si falta el resto, sigue y marca los huecos como "pendiente de confirmar".

## Proceso

### Paso 1. Decide si compensa

Una cadena de agentes cuesta montarla y mantenerla. Compensa cuando hay volumen repetido de piezas parecidas y el cuello de botella está en tareas que la IA hace bien (resumir fuentes, estructurar, primer borrador, adaptar formatos). No compensa cuando el cuello de botella es la falta de ideas propias, de datos o de un experto que hable: ahí la cadena produce más texto intercambiable, más rápido.

Si con dos o tres piezas al mes basta un buen prompt o una skill de redacción, dilo y para. Si el problema real es otro (nadie revisa, no hay fuentes), dilo antes de diseñar.

### Paso 2. Corta el proceso en agentes

Regla: un agente, un trabajo con una salida que se puede comprobar. Corta donde cambia el tipo de trabajo (investigar, decidir, redactar, verificar), donde cambian las fuentes que hacen falta o donde quieres poner una revisión.

Cadena de partida, que se ajusta al caso:

1. **Investigador**: reúne lo que dicen las fuentes internas y externas sobre el tema, con cita y enlace de cada dato.
2. **Estratega o brief**: elige ángulo, público, pregunta principal y estructura.
3. **Redactor**: escribe el borrador solo con el brief y las fuentes aprobadas.
4. **Editor y verificador**: comprueba cada afirmación contra las fuentes, aplica la guía de tono, recorta relleno.
5. **Adaptador por canal**: deriva post, newsletter o resumen desde la pieza aprobada.
6. **Publicador**: crea el borrador en el CMS con sus metadatos. Nunca publica.

Errores típicos: un agente que lo hace todo (imposible saber dónde falla), y lo contrario, ocho agentes para una pieza de 600 palabras, donde cada salto pierde contexto. Si dos agentes siempre se ejecutan seguidos sin revisión entre medias y usan las mismas fuentes, fusiónalos.

### Paso 3. Escribe el contrato de cada agente

Para cada agente define:

- **Entrada**: campos exactos que recibe y de qué paso salen. Nada de "el contexto anterior": el agente solo ve lo que el contrato le pasa.
- **Salida**: formato fijo, con secciones o campos con nombre. Si la salida la lee otra máquina, que sea estructurada (por ejemplo JSON con claves fijas); si la lee una persona, secciones con título fijo.
- **Campos obligatorios** y qué hace el agente si le falta uno: devolver "bloqueado" con el motivo, nunca rellenar inventando.
- **Criterio de aceptación**: dos o tres comprobaciones que dicen si la salida vale (todas las cifras tienen fuente, el borrador sigue el esquema del brief, el post no supera la longitud fijada).
- **Lo que no puede hacer**: el redactor no añade datos que no estén en las fuentes; el editor no cambia el ángulo.

Tres cosas viajan por toda la cadena: un identificador de pieza, la lista de fuentes aprobadas y el registro de afirmaciones (cada dato, su fuente y si está verificado). Sin ese registro, el verificador no tiene contra qué comprobar.

### Paso 4. Coloca los puntos de revisión humana

Pon revisión donde un error es caro de corregir después o tiene riesgo fuera de la empresa:

- **Después del brief**: obligatoria. Cambiar el ángulo aquí cuesta minutos; después del borrador, rehacer la pieza.
- **Antes de publicar**: obligatoria siempre. La persona lee la pieza final y el registro de afirmaciones.
- **Después de la investigación**: solo si el tema es sensible (cifras, legal, clientes, competidores).

Para cada punto define quién revisa, qué ve exactamente, qué opciones tiene (aprobar, pedir cambios con motivo, descartar), a qué agente vuelve un rechazo y qué pasa si nadie revisa en el plazo: la pieza espera, no avanza sola.

Comprueba la carga: piezas al mes por minutos de revisión por punto. Si supera el tiempo que el revisor dijo tener, reduce volumen o simplifica, pero no quites la revisión final.

### Paso 5. Define estados y orquestación

Lista los estados de una pieza (por ejemplo: idea, investigada, brief pendiente, brief aprobado, borrador, en edición, revisión final, aprobada, borrador en CMS, descartada) y qué mueve cada transición. Indica dónde vive el estado: una hoja, una base de datos o el propio orquestador.

Describe la orquestación sin depender de nombres de nodos o módulos concretos: qué dispara cada paso, dónde espera la aprobación (por ejemplo, un comentario o un cambio de estado en el documento de revisión), cómo se reintenta un paso que falla y a quién avisa. Si el usuario usa n8n o Make, que compruebe en su herramienta cómo se implementa la espera de aprobación.

### Paso 6. Plan de prueba antes de activar

Propón pasar por la cadena entre tres y cinco temas reales, con el pipeline en manual (cada paso lanzado a mano). Mide por pieza: tiempo humano total, rechazos por punto de revisión y motivo, y afirmaciones sin fuente que llegaron al editor. El agente con más rechazos es el primero que se ajusta. No se automatiza el encadenado hasta que la cadena manual dé piezas que el revisor aprueba con cambios menores.

## Qué entregas

1. **Veredicto** en tres líneas: si compensa, para qué piezas y el principal riesgo.
2. **Diagrama de la cadena** en texto: agentes en orden, con los puntos de revisión marcados.
3. **Tabla de agentes**: Agente | Trabajo | Entrada (campos y origen) | Salida (formato) | Obligatorios | Criterio de aceptación | No puede.
4. **Contrato detallado** de cada agente, con la plantilla de su salida.
5. **Tabla de revisiones**: Punto | Quién | Qué ve | Opciones | Vuelve a | Plazo | Carga mensual estimada.
6. **Estados de la pieza** y qué dispara cada transición.
7. **Orquestación**: herramienta, disparadores, esperas, reintentos y avisos.
8. **Plan de prueba** con las métricas a registrar.
9. **Pendiente de confirmar**: todo lo que depende de datos que no tienes.

## Reglas

- No inventes volúmenes, tiempos ni ahorros. Si calculas la carga de revisión, usa los datos del usuario y muestra la cuenta.
- No inventes nombres de nodos, módulos ni menús de n8n, Make o el CMS. Describe la función y pide que se compruebe en la herramienta.
- Ningún diseño publica sin aprobación humana final. Si el usuario lo pide, explica el riesgo y deja la revisión.
- Ningún agente añade datos, cifras, clientes ni citas que no estén en las fuentes aprobadas.
- No prometas más tráfico ni más leads: el pipeline cambia el coste de producir, no la demanda.
- Marca como "supuesto" cada decisión tomada sin dato del usuario y explica qué la cambiaría.
