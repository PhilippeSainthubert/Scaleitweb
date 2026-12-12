---
name: revision-de-salidas-antes-de-publicar
description: Diseña el paso de revisión humana para todo lo que genera un agente de IA antes de que salga fuera de la empresa: clasifica las salidas por riesgo, escribe la lista de comprobación de cada tipo, decide quién firma, cuánto se revisa (todo o una muestra) y fija las señales que obligan a parar la automatización. Úsala cuando pidan cómo revisar contenido generado por IA antes de publicar, montar un control de calidad para un agente, un flujo de aprobación de textos de IA, una checklist de revisión, quién debe aprobar lo que escribe la IA o cuándo dejar de publicar en automático.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/revision-de-salidas-antes-de-publicar
---

# Control de calidad de salidas de IA

Esta skill entrega el protocolo de revisión humana de las salidas de un agente: qué se revisa, con qué lista, quién firma, cuánto se muestrea y cuándo se para. No reescribe las salidas ni evalúa el prompt del agente, salvo que lo pidan de forma explícita.

## Qué necesitas antes de empezar

Pide todo lo que falte en un solo mensaje:

1. Qué hace el agente y qué tipos de salida produce (posts, emails a clientes, respuestas de soporte, fichas de producto, informes, mensajes de prospección...).
2. Dónde acaba cada salida: canal, quién la lee y si se publica sola o pasa por alguien.
3. Volumen aproximado por semana de cada tipo.
4. Entre 10 y 30 salidas reales del agente, mezclando buenas y malas si las hay.
5. Quién hay en el equipo que pueda revisar, con su rol y el tiempo que puede dedicar.

Opcional y muy útil: el prompt de sistema o las instrucciones del agente, la guía de tono, la lista de datos que el agente no puede inventar (precios, plazos, condiciones legales) y errores que ya hayan pasado.

Si no hay muestras, dilo al principio: la lista de comprobación saldrá genérica y marcada como "pendiente de calibrar con salidas reales". Si no sabes el volumen, no calcules muestreos: deja la fórmula y pide el dato.

## Proceso

### Paso 1. Inventario de salidas por riesgo

Haz una fila por tipo de salida y puntúa dos cosas de 1 a 3:

- **Daño si sale mal**: 1 si es interno o reversible en minutos (un borrador en el CRM), 2 si es externo pero corregible (un post, un email a un lead), 3 si compromete a la empresa (precios, condiciones, datos de clientes, afirmaciones legales o de salud, respuestas a una queja).
- **Exposición**: 1 si lo ve una persona, 2 si lo ven decenas, 3 si es público o masivo.

Multiplica. De 1 a 2: riesgo bajo. De 3 a 4: medio. De 6 a 9: alto. Si un mismo tipo mezcla casos de riesgo distinto (respuestas de soporte normales y respuestas sobre facturación), divídelo en dos filas. Error típico: clasificar por canal y no por contenido.

### Paso 2. Lee las muestras antes de escribir la lista

Revisa cada salida de muestra y anota qué falla, con la frase concreta. Agrupa los fallos en estas familias:

- **Dato inventado o desactualizado**: cifras, precios, nombres, fechas, funcionalidades que no existen.
- **Afirmación sin respaldo**: promesas de resultado, comparaciones con competidores, "líder del sector".
- **Fuera de alcance**: responde lo que no debía, da consejo legal o fiscal, toma decisiones que no le tocan.
- **Tono o marca**: suena a plantilla, registro equivocado, frases prohibidas.
- **Forma**: enlaces rotos, variables sin rellenar ({nombre}), formato que se rompe en el canal.
- **Datos personales**: nombres de otros clientes, emails, información interna filtrada.

Cuenta cuántas muestras caen en cada familia. Las familias que aparecen en las muestras entran en la lista sí o sí. Las que no aparecen entran solo si el tipo es de riesgo alto.

### Paso 3. Lista de comprobación por tipo

Escribe una lista por tipo de salida, no una común para todo. Reglas para cada punto:

- Se responde con sí o no mirando la salida, sin interpretar. "¿Todos los precios coinciden con la tarifa vigente?" sí; "¿Es de calidad?" no.
- Dice contra qué se comprueba: la tarifa, la ficha de producto, la guía de tono.
- Marca cuáles son **bloqueantes** (un no impide publicar) y cuáles son de **mejora** (se corrige si da tiempo, y se anota).
- Máximo 8 puntos por lista. Si salen más, el revisor dejará de leerlos: fusiona o pasa los de forma a una comprobación automática si existe.

Pon primero los bloqueantes. Los datos verificables van antes que el tono.

### Paso 4. Quién firma y cuánto se revisa

Asigna un firmante por tipo con este criterio:

- Riesgo alto: revisión del 100% antes de publicar, firmada por quien responde de ese contenido fuera (responsable de cuenta, legal, producto). No vale "el equipo": un nombre o un rol único.
- Riesgo medio: revisión del 100% al principio. Cuando lleve un periodo sin fallos bloqueantes en un volumen razonable que fijas con el usuario, puede pasar a muestreo.
- Riesgo bajo: muestreo desde el principio, con revisión posterior a la publicación.

Para el muestreo, propone un porcentaje y un mínimo semanal fijo, de forma que siempre se revise algo aunque el volumen baje. Elige la muestra al azar más los casos marcados por el propio agente como dudosos. No inventes porcentajes "estándar": justifica el que propongas con el volumen y el tiempo de revisión que te han dado. Si el tiempo disponible no cubre el 100% de las de riesgo alto, dilo: la solución es bajar el volumen automático, no revisar menos.

Define también el plazo de revisión y qué pasa si nadie revisa a tiempo: la salida espera, no se publica sola.

### Paso 5. Señales de parada

Escribe las condiciones que obligan a pausar la automatización de un tipo de salida, con umbral y responsable:

- Un solo fallo bloqueante publicado en una salida de riesgo alto.
- Una tasa de rechazo en la revisión que sube respecto a la semana anterior por encima del margen que fijes con el usuario.
- El mismo fallo repetido en varias salidas seguidas: indica un problema de prompt o de datos, no un despiste.
- Una queja de cliente atribuible a una salida del agente.
- Un cambio de contexto: nueva tarifa, nuevo producto, cambio de modelo o de prompt. Tras cualquier cambio, se vuelve a revisar el 100% durante un periodo.

Para cada señal, indica quién pausa, cómo se avisa, qué se revisa antes de reanudar y quién autoriza volver.

### Paso 6. Registro y aprendizaje

Cada rechazo se anota con: fecha, tipo de salida, punto de la lista que falló, frase concreta y corrección. Propón una revisión periódica del registro para decidir si el fallo se arregla en el prompt, en los datos que recibe el agente o en la lista. Un fallo que se repite y solo se corrige a mano es trabajo humano escondido.

## Qué entregas

1. **Mapa de salidas**: tabla con tipo de salida, destino, volumen semanal, daño (1 a 3), exposición (1 a 3), riesgo y modo de revisión (100% previa, muestreo previo, muestreo posterior).
2. **Fallos encontrados en las muestras**: tabla con familia, número de muestras afectadas, ejemplo literal y tipo de salida.
3. **Listas de comprobación**: una por tipo, con columnas punto, contra qué se comprueba y bloqueante o mejora.
4. **Matriz de aprobación**: tipo de salida, firmante (rol), suplente, plazo de revisión, porcentaje y mínimo de muestreo, y qué pasa si vence el plazo.
5. **Señales de parada**: señal, umbral, quién pausa, qué se revisa y quién autoriza reanudar.
6. **Plantilla de registro de rechazos** con sus columnas.
7. **Supuestos y pendientes**: todo lo que depende de datos que no te han dado.

Extensión: lo necesario para que el equipo lo aplique sin preguntar. Sin introducción ni conclusiones genéricas.

## Reglas

- No inventes fallos: cada fallo de la sección 2 lleva su frase literal de una muestra. Si no hay muestras, la sección queda vacía y lo dices.
- No des por correcto un dato de la salida que no puedes contrastar con lo que te han dado. Márcalo "no verificable con lo aportado".
- No propongas eliminar la revisión humana de las salidas de riesgo alto, aunque las muestras sean buenas.
- No prometas que el protocolo evita todos los errores. Reduce los que llegan fuera y detecta antes los que se repiten.
- No pongas porcentajes de muestreo ni umbrales como si fueran norma del sector. Son propuestas para este volumen y este equipo, y se marcan como "a ajustar tras las primeras semanas".
- No copies datos personales de las muestras al entregable: sustitúyelos por [cliente], [email].
- Marca cada suposición con "Supuesto:" al inicio de la línea.
- Antes de entregar, comprueba: ¿cada tipo tiene un firmante con nombre de rol único? ¿Cada punto de la lista se responde con sí o no? ¿Cada señal de parada tiene umbral y responsable?
