---
name: catalogo-de-agentes-por-equipo
description: Convierte el organigrama de una empresa y el listado de tareas repetitivas de cada rol en un catálogo de agentes de IA priorizado. Calcula las horas al mes que consume cada tarea, filtra las que un agente puede hacer de verdad, agrupa tareas sueltas en agentes con sentido, estima las horas netas que libera cada uno descontando la revisión humana y los ordena por impacto, esfuerzo y riesgo. Entrega también la lista de lo que no conviene automatizar y lo que hay que arreglar antes. Úsala cuando pidan qué agentes de IA crear en una empresa, por dónde empezar con la IA en un equipo, un plan de agentes por departamento, priorizar casos de uso de IA o estimar cuántas horas liberaría automatizar.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/catalogo-de-agentes-por-equipo
---

# Catálogo de agentes por equipo

Esta skill entrega un catálogo de los agentes de IA que conviene crear en una empresa, en qué orden y qué horas libera cada uno. No construye los agentes ni escribe sus prompts de sistema.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Organigrama o lista de roles del área que quieres cubrir, con cuántas personas hay en cada rol. Vale una lista en texto.
2. Tareas repetitivas de cada rol: qué hacen, cada cuánto y en qué herramienta. Lo que te den, aunque esté desordenado.
3. Qué vende la empresa y a quién, en una frase, para entender qué tarea toca dinero y cuál no.
4. Quién decidiría y mantendría estos agentes, y si hay alguien con tiempo para construirlos.

Opcional y muy útil: minutos estimados por tarea, exports de tickets o del CRM que muestren volúmenes reales, herramientas y accesos disponibles, y restricciones conocidas (datos personales, un sector regulado, una política interna sobre IA).

Si no te dan tiempos, no los inventes: pide un rango por tarea (poco, medio, mucho) y conviértelo en horas con un supuesto escrito a la vista. Si no te dan el organigrama, trabaja por funciones en lugar de por persona y dilo al principio.

## Proceso

### Paso 1. Normaliza el inventario de tareas

Pasa todo lo que te han dado a una línea por tarea con estos campos: rol, tarea en verbo e infinitivo, frecuencia (al día, a la semana, al mes), minutos por vez, personas que la hacen, herramienta de entrada y herramienta de salida.

Parte las tareas que son en realidad tres. "Gestionar leads" no es una tarea: es buscar el contacto, escribir el correo y actualizar el CRM, y cada parte se automatiza distinto. Si una tarea no se puede describir con un disparador claro ("cuando entra un formulario"), márcala para afinar en el paso siguiente.

### Paso 2. Calcula las horas que consume cada tarea

Horas al mes = veces al mes x minutos por vez x personas que la hacen, dividido entre 60. Usa el número de veces al mes real, no el teórico: 4,3 semanas al mes y 20 días laborables si no te dan otro dato, y dilo.

Marca cada cifra con su origen: [dato] si viene de un export o de un registro, [estimado] si viene de la percepción de alguien. Ordena de más a menos horas. Lo normal es que tres o cuatro tareas se coman la mitad del total y que la lista larga pese poco: eso ya es información, porque evita construir cinco agentes para ahorrar dos horas al mes.

Error típico: sumar horas de tareas que se solapan. Si una tarea está dentro de otra, deja solo la de abajo.

### Paso 3. Filtra qué puede hacer un agente

Una tarea es candidata si cumple las cuatro:

- Entrada disponible: lo que necesita para trabajar existe en formato texto o datos a los que se puede acceder. Si vive en la cabeza de alguien o en un PDF escaneado en un cajón, no.
- Salida verificable: alguien puede mirar el resultado y decir si está bien en menos tiempo del que tardaría en hacerlo.
- Criterio estable: la decisión se puede escribir en reglas o ejemplos. Si cada caso se resuelve distinto "según el cliente", primero hay que escribir ese criterio.
- Error reversible: si se equivoca, se arregla. Enviar una factura mal, borrar registros o firmar algo no son reversibles.

Las que no pasen el filtro van a una lista aparte con el motivo. Muchas fallan por el dato, no por la IA: ahí el trabajo previo es ordenar el dato, no construir un agente. Distingue también lo que no necesita un agente: si la tarea es "cuando entra un formulario, crea el registro", eso es una automatización de toda la vida y es más barata y más fiable. Dilo.

### Paso 4. Agrupa tareas en agentes

No hagas un agente por tarea. Agrupa cuando compartan tres cosas: las mismas fuentes de datos, el mismo tipo de salida y el mismo responsable humano. Ejemplo de agrupación buena: preparar la ficha de una cuenta antes de una reunión y resumir la llamada después, porque ambos viven en el CRM y los revisa el mismo comercial.

Ejemplo de agrupación mala: un agente que atiende clientes y además analiza campañas. Distintos datos, distinto revisor, distinto riesgo. Cuando un agente hace demasiadas cosas, nadie sabe por qué falló.

Pon un límite: entre 5 y 12 agentes en el catálogo. Si salen más, estás listando tareas con otro nombre.

### Paso 5. Estima las horas netas que libera cada agente

Tres números por agente:

- Horas brutas: la suma de las tareas que cubre.
- Cobertura: qué parte de la tarea hace el agente de verdad. Lo habitual es un tramo, no todo: redacta el borrador pero no lo envía, propone la clasificación pero alguien la aprueba. Usa un porcentaje con el supuesto escrito al lado.
- Revisión: el tiempo humano que añade. Revisar también cuesta. Si no te dan un dato, usa un porcentaje de las horas cubiertas y márcalo como supuesto.

Horas netas = brutas x cobertura menos revisión. Entrega siempre un rango, no una cifra exacta, y nunca la conviertas en euros salvo que te hayan dado un coste por hora. Una hora liberada no es una hora ahorrada: solo cuenta si ese rato se dedica a otra cosa que importe, y conviene decirlo tal cual.

### Paso 6. Prioriza

Puntúa cada agente de 1 a 5 en cuatro ejes:

- Impacto: horas netas al mes, más lo que mejora en calidad o en tiempo de respuesta.
- Esfuerzo: accesos, integraciones y datos que hay que preparar. Puntúa alto lo fácil.
- Riesgo: qué pasa si se equivoca delante de un cliente. Puntúa alto lo inofensivo.
- Dueño: si hay una persona concreta que lo quiere y lo va a revisar. Sin dueño, un 1.

Suma con los pesos que quiera el usuario; por defecto, impacto y esfuerzo doble que los otros dos. El orden de construcción sale de ahí, con una corrección: el primero debe ser interno, verificable y aburrido, aunque no sea el de más horas. Empezar por un agente que habla con clientes es la forma más rápida de que el proyecto se pare en la semana tres.

### Paso 7. Escribe la ficha de los tres primeros

Para cada uno: nombre, rol al que sirve, dueño, disparador, entradas, qué produce, dónde lo deja, qué decide solo y qué pasa a un humano, cómo se mide que funciona y qué hace falta antes de empezar.

## Qué entregas

1. **Resumen**, cinco líneas: horas repetitivas al mes detectadas, cuántas son automatizables, cuántos agentes propone el catálogo y por cuál empezar.
2. **Inventario de tareas**: Rol | Tarea | Frecuencia | Minutos | Personas | Horas/mes | Origen del dato | Apta (sí / no / automatización simple).
3. **Catálogo de agentes**: Agente | Rol al que sirve | Tareas que cubre | Horas brutas | Cobertura | Horas netas (rango) | Dueño.
4. **Hoja de priorización**: Agente | Impacto | Esfuerzo | Riesgo | Dueño | Total | Orden.
5. **Fichas** de los tres primeros, con el contenido del paso 7.
6. **Lo que no conviene automatizar**: tarea y motivo en una línea.
7. **Antes de empezar**: datos que hay que ordenar, accesos que pedir y criterios que alguien tiene que escribir.
8. **Supuestos**: todo lo marcado como [estimado], con la pregunta que lo confirma.

## Reglas

- No inventes tiempos, volúmenes ni salarios. Si no hay dato, hay supuesto escrito y marcado.
- No sumes la misma hora en dos agentes. Si dos cubren la misma tarea, repártela o fusiónalos.
- No des cifras de ahorro en dinero ni porcentajes de productividad. El rango de horas con sus supuestos es lo máximo que sostienen los datos.
- No recomiendes un agente para una tarea que una automatización simple resuelve mejor.
- No propongas agentes para tareas sin dueño. Un agente sin alguien que lo revise se abandona.
- No nombres herramientas concretas ni des precios si el usuario no te ha dicho con qué trabaja.
- No prometas resultados. El catálogo ordena por dónde empezar, no garantiza que funcione.
