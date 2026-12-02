---
name: auditoria-workflow-heredado
description: Audita una automatización que ya está en marcha y que nadie documentó, a partir del export JSON del workflow o de capturas del editor y del historial de ejecuciones. Reconstruye qué hace de verdad en lenguaje de negocio, saca a la luz pasos duplicados, ramas muertas y solapes con otros flujos, señala los puntos por donde puede romperse y las dependencias de acceso, y decide qué conservar, qué simplificar y qué apagar, con un plan de cambios ordenado por riesgo. Úsala cuando pidan auditar una automatización de Make o n8n, entender un workflow heredado, saber qué hace un flujo que montó otra persona, limpiar automatizaciones antiguas o decidir si una se puede apagar.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-workflow-heredado
---

# Auditoría de una automatización heredada

Esta skill entrega el informe de una automatización que ya existe: qué hace realmente, qué sobra, por dónde se rompe y qué cambiar, en qué orden. No modifica el flujo, no lo reescribe y no diagnostica una caída que esté pasando ahora mismo.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de analizar nada:

1. **El export del workflow** (el fichero JSON que genera la plataforma) o, si no hay forma de sacarlo, capturas del editor donde se vea cada paso abierto con sus parámetros.
2. **Qué se supone que hace**, en una frase, contado por quien lo usa hoy.
3. **El historial de ejecuciones** de las últimas semanas o meses: fecha, resultado y, si lo hay, en qué paso falló.
4. **La lista del resto de automatizaciones activas**, aunque sea solo los nombres y lo que hace cada una en media línea.
5. **Quién depende del resultado**: a quién le falta algo si el flujo deja de ir, y en cuánto tiempo lo nota.
6. **Qué se puede tocar**: si está en producción, quién autoriza un cambio y si hay entorno de pruebas.

Opcional y muy útil: a nombre de quién están las credenciales, qué plan de la plataforma tiene contratado y cuánto consumo lleva, capturas de los destinos donde escribe (hoja, tabla del CRM, canal), y versiones anteriores del flujo si alguien las guardó.

Si solo hay capturas, trabaja igual, pero dilo al principio: sin el export no se ven los mapeos de campos ni los filtros que viven dentro de cada paso, y todo eso queda marcado como no verificado. Si no hay historial de ejecuciones, no afirmes frecuencias ni tasas de error.

## Proceso

### Paso 1. Reconstruye el mapa real, no el que te cuentan

Recorre el export de principio a fin y lista, en orden: el disparador, cada paso, su tipo (lee, escribe, decide, transforma, espera) y a qué paso va después.

Busca a propósito cuatro cosas que no saltan a la vista en el editor:

- **Pasos desconectados**: están ahí pero no les llega nada. Suelen ser restos de pruebas.
- **Ramas muertas**: salen de una condición y terminan sin hacer nada.
- **Pasos desactivados a mano**: alguien los apagó un día para arreglar algo y se quedaron así.
- **Salidas hacia fuera**: llamadas a otros workflows, webhooks que disparan otra cosa, código que escribe en sitios que no aparecen en el dibujo.

Error típico: fiarse del nombre del paso. Una etiqueta que dice "Enviar al CRM" puede estar escribiendo en una hoja desde que alguien la cambió. Mira los parámetros, no la etiqueta.

### Paso 2. Escribe qué hace en una frase y contrástala

Redacta la ficha: qué lo dispara, cada cuánto, qué entra, qué transforma, qué escribe y dónde, y quién consume el resultado.

Compara tu frase con la del usuario. Si no coinciden, esa diferencia es el primer hallazgo del informe y suele ser el más caro: la gente toma decisiones sobre lo que cree que hace el flujo.

### Paso 3. Cruza con el historial de ejecuciones

El export dice lo que puede pasar; el historial, lo que pasa. Mira cinco cosas:

- Cuántas veces se ejecuta de verdad frente a lo que cree el usuario.
- Tasa de ejecuciones fallidas y en qué paso se concentran.
- Cuándo fue la última ejecución correcta.
- Ramas que no se han ejecutado ni una vez en el periodo.
- Ejecuciones que terminan bien sin escribir nada: un filtro las para a todas y el flujo parece sano mientras no hace nada. Es el peor hallazgo posible, porque nadie lo busca.

Umbrales prácticos, para usarlos como señal y no como sentencia: sin ejecuciones en 90 días, candidato a apagar; una rama con cero pasos en 90 días, candidata a borrar. Candidato significa que entra en la tabla de decisiones, no que se borre.

### Paso 4. Dependencias y accesos

Lista todo aquello de lo que depende el flujo y que no está dentro del flujo:

- **Credenciales**: qué cuenta usa cada conexión y de quién es. Una credencial a nombre de alguien que ya no está en la empresa es riesgo alto, aunque hoy funcione.
- **Identificadores escritos a mano** dentro de los pasos: id de hoja, de carpeta, de embudo, de lista, de canal. Si alguien mueve o renombra eso, el flujo se rompe sin avisar.
- **URLs de webhook** que viven pegadas en un formulario o en otro sistema: si el flujo se recrea, cambian.
- **Trozos de código**: qué hacen y qué formato de entrada dan por supuesto.
- **Dependencias entre flujos**: este escribe algo que otro lee después.

No copies claves, tokens ni la URL completa de un webhook en el informe, aunque aparezcan en el export. Nómbralos y di dónde están.

### Paso 5. Duplicados y solapes

Mira en tres niveles:

- **Dentro del flujo**: la misma llamada repetida en dos ramas, el mismo dato pedido dos veces, validaciones calcadas, varios pasos que escriben en el mismo sitio.
- **Entre flujos**: dos automatizaciones que escriben en el mismo destino, dos que avisan al mismo canal del mismo evento, dos que enriquecen el mismo contacto. La señal es destino parecido más disparador parecido.
- **Contra lo que la herramienta ya hace**: pasos que replican algo que el CRM, el formulario o el gestor de correo hacen de serie. Compruébalo con el usuario en su panel antes de afirmarlo.

Por cada duplicado, di cuál se queda, por qué, y qué deja de pasar si se quita el otro.

### Paso 6. Por dónde se rompe

Busca estas señales y ordénalas de más a menos grave:

- Un paso que crea registros sin comprobar antes si ya existen.
- Mapeos por posición (la columna tercera) en lugar de por nombre de campo.
- Pasos que dan por hecho que un campo viene relleno.
- Esperas fijas en vez de comprobar que lo anterior terminó.
- Condiciones que no cubren todos los valores posibles, sin rama por defecto.
- Un único paso del que cuelga todo lo demás.
- Ningún aviso cuando falla: termina en error y nadie se entera.
- Volumen: qué pasa si el disparador trae cientos de registros de golpe. Los límites de la app los confirma el usuario en su documentación.

Puntúa cada punto frágil de 1 a 3 en impacto y de 1 a 3 en probabilidad, y trabaja primero los que suman 5 o 6.

### Paso 7. Decide qué hacer con cada pieza

Cada paso, rama o flujo entero termina en uno de cinco destinos: **conservar**, **simplificar**, **fusionar** con otro, **apagar con observación** o **borrar**.

La regla de apagado seguro: guardar el export como copia, desactivar, esperar un ciclo completo del proceso (si es mensual, un mes), confirmar con la persona que consume el resultado que no lo ha echado de menos y solo entonces borrar. Nunca al revés.

### Paso 8. Ordena los cambios por riesgo

Cuatro tandas, en este orden:

1. **Sin cambio de comportamiento**: guardar copia, renombrar pasos con nombres que digan la verdad, documentar, quitar pasos desconectados y ramas muertas.
2. **Reducir riesgo**: control de duplicados antes de escribir, aviso de fallo, sacar los identificadores fijos a un único sitio, rama por defecto en las condiciones.
3. **Simplificar**: fusionar pasos repetidos, eliminar los que no aportan.
4. **Apagar**: lo que entró en observación en el paso 7.

Un cambio por despliegue, con copia previa y una línea de cómo volver atrás.

## Qué entregas

1. **Veredicto en cinco líneas**: qué hace de verdad, estado (sano, frágil o abandonado), número de pasos, cuántos son eliminables y cuál es el riesgo número uno.
2. **Ficha del flujo**: disparador, frecuencia, entrada, salida, destinos y quién consume el resultado.
3. **Tabla paso a paso**: número, nombre en el editor, qué hace realmente, tipo, si escribe, estado (activo, desconectado, desactivado, rama muerta) y observación.
4. **Mapa de dependencias**: credenciales con su dueño, identificadores fijos, webhooks, código y otros flujos relacionados.
5. **Tabla de duplicados y solapes**: qué se repite, dónde, cuál se queda y qué pasa si se quita el otro.
6. **Tabla de riesgos**: punto frágil, qué pasaría, impacto, probabilidad y arreglo propuesto.
7. **Tabla de decisiones**: pieza, destino de los cinco, motivo y requisito previo.
8. **Plan de cambios** numerado, en las cuatro tandas, con responsable sugerido.
9. **Supuestos y pendiente de comprobar**.

## Reglas

- No inventes nombres de menús, de nodos, de módulos ni de ajustes de ninguna plataforma. Describe la función y di que se confirme en el panel.
- No des por hecho qué hace un paso si no ves sus parámetros. Si trabajas con capturas parciales, marca ese paso como no verificado en la tabla.
- No reproduzcas claves, tokens, URLs completas de webhook ni datos personales que aparezcan en el export.
- No afirmes frecuencias, tasas de error ni costes sin historial delante. Sin él, marca esos datos como estimados.
- No inventes límites de peticiones, cuotas ni precios de ninguna app. Si el análisis depende de un límite, déjalo como dato a consultar en su documentación oficial.
- Marca con "[supuesto]" cada umbral, criticidad o intención que hayas deducido tú, y di cómo confirmarlo.
- No recomiendes borrar nada de forma directa. La secuencia siempre es copia, desactivar, observar, borrar.
- No propongas reescribir el flujo entero por elegancia. Cada cambio va con su motivo: riesgo, duplicidad o coste de mantenimiento.
- No prometas horas ahorradas, reducción de errores ni ahorro de coste.
- La skill termina en el informe y el plan. No modifiques el flujo ni des por hecho que lo has modificado.
