---
name: especificacion-looker-studio
description: Traduce lo que un equipo dice que quiere ver en un documento de especificación listo para construir en Looker Studio. Define las preguntas que responde cada página, las fuentes de datos y su granularidad, los campos calculados con su fórmula, las combinaciones de datos, los filtros, los controles y la maqueta de cada página, con lo que falta para que funcione. Sirve para informes con GA4, hojas de cálculo, CRM o plataformas de anuncios. Úsala cuando pidan cómo hacer un dashboard en Looker Studio, preparar un informe de Looker Studio, especificar un cuadro de mando antes de montarlo, pasar a quien lo construye qué tiene que hacer o reordenar un informe que nadie entiende.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/especificacion-looker-studio
---

# Especificación de informe en Looker Studio

Esta skill entrega una especificación que quien construye el informe puede ejecutar sin volver a preguntar: páginas, fuentes, campos calculados, filtros y controles. No construye el informe ni decide la estrategia de medición, y no interpreta los datos de ningún periodo.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Para quién es el informe y qué decisiones toma con él (dirección, equipo de marketing, ventas, un cliente).
2. Las peticiones del equipo tal como las dicen, aunque sean vagas: "quiero ver los leads por canal", "saber qué campaña funciona".
3. Las fuentes disponibles: GA4, hojas de cálculo, exports del CRM, plataformas de anuncios, y si hay algún conector o almacén de datos de por medio.
4. Cada cuánto se mira y con qué comparativa natural (mes contra mes, contra objetivo, contra año anterior).

Opcional y muy útil: la lista de eventos clave de GA4, las columnas de las hojas que se van a conectar (basta con la cabecera y tres filas), los objetivos numéricos del periodo y capturas del informe actual si existe.

Si falta el punto 1 o el 3, no inventes: pregunta. Si falta el resto, trabaja con supuestos razonables y márcalos como "supuesto" en la especificación. Si no conoces las columnas reales de una fuente, escribe los campos con nombres provisionales y márcalos como "nombre por confirmar".

## Proceso

### Paso 1. De peticiones a preguntas

Reescribe cada petición del equipo como una pregunta que se pueda contestar con un número o un gráfico, y añade qué decisión cambia según la respuesta. "Quiero ver los leads por canal" pasa a "¿Qué canal trae más leads cualificados este mes y a qué coste?", decisión: mover presupuesto.

Aparca por escrito las peticiones que no cambian ninguna decisión y fusiona las que son la misma pregunta. Error típico: aceptar "quiero verlo todo" y diseñar una página por fuente en lugar de una página por pregunta.

### Paso 2. Inventario de fuentes y granularidad

Para cada fuente, anota qué es una fila (una sesión, un día por campaña, un lead, una oportunidad), qué campo de fecha tiene, qué clave la podría unir con otras y quién es su responsable.

Criterios que deciden:

- Si un dato se usa en el informe, tiene una sola fuente que manda. Los leads de GA4 y los del CRM no van a cuadrar: elige cuál manda en cada métrica y escríbelo. De lead en adelante, normalmente manda el CRM.
- En GA4, comprueba que las dimensiones y métricas que se quieren cruzar son compatibles en ámbito (usuario, sesión, evento). Si una combinación no tiene sentido o da error, cámbiala en la especificación, no la dejes para quien construye.
- Si una hoja de cálculo se rellena a mano, señala el riesgo: formatos de fecha mezclados, filas vacías, columnas renombradas. Pide una pestaña con cabecera fija y una fila por registro.
- Si el usuario ve lentitud o errores de cuota con algún conector, propón extraer los datos a una hoja o a un almacén y conectar eso. No cites límites concretos de ningún conector: que el usuario los compruebe en la documentación oficial.

### Paso 3. Campos calculados

Lista solo los campos que hacen falta para responder las preguntas del paso 1. Para cada uno: nombre, fuente, fórmula en lenguaje claro, fórmula propuesta y formato (número, porcentaje, moneda).

Reglas:

- Los ratios se calculan como suma de numerador entre suma de denominador, nunca como media de ratios por fila. Una tasa de conversión media de campañas con volúmenes distintos da un número falso.
- Protege las divisiones entre cero: que la fórmula devuelva vacío, no un error ni un infinito.
- Las agrupaciones de canal o de campaña se hacen con condiciones explícitas y una rama final de "Otros". Si el tráfico cae en "Otros" por encima de lo razonable, es un problema de etiquetado y se anota como pendiente.
- Escribe la fórmula con funciones habituales de Looker Studio (CASE WHEN, condiciones con expresiones regulares, SUM) y añade la nota: "comprobar la sintaxis en la documentación de funciones de Looker Studio antes de pegarla".

### Paso 4. Combinaciones de datos

Combina fuentes solo cuando una pregunta lo exija, por ejemplo gasto de anuncios con oportunidades del CRM por campaña. Para cada combinación: fuentes, clave de unión, tipo de unión, granularidad resultante y qué se pierde.

Señales de peligro: claves que no coinciden en mayúsculas o espacios (normalízalas antes, en un campo calculado o en la fuente), uniones de una fila con muchas que duplican importes, y fuentes con calendarios distintos. Si la clave no existe de forma fiable, no la inventes: deja la pregunta como "pendiente de dato" y explica qué campo habría que guardar.

### Paso 5. Páginas y componentes

Una página por grupo de preguntas, no por fuente. Orden de lectura: arriba los números de resultado con su comparativa, en medio la evolución, abajo el detalle en tabla.

Para cada componente: tipo (cuadro de resultados, serie temporal, barras, tabla, tabla dinámica), dimensión, métrica, comparativa, orden, filtro propio si lo tiene y la pregunta que responde. Si un componente no responde a ninguna pregunta, fuera.

Evolución, serie temporal; comparar categorías, barras ordenadas; detalle para actuar, tabla de pocas columnas.

### Paso 6. Filtros y controles

Separa tres cosas que se confunden:

- Filtros fijos: excluyen datos siempre (tráfico interno, pruebas, campañas cerradas). Van a nivel de fuente o de informe y se documentan, porque nadie los ve.
- Controles: lo que el lector cambia (periodo, canal, país, segmento). Como norma, un control de periodo en todas las páginas y como mucho dos o tres controles más por página.
- Ámbito: decide si cada control afecta a todo el informe, a una página o a un grupo de componentes. Error típico: un control de canal que filtra la tabla pero no los cuadros de arriba, y nadie entiende por qué los números no suman.

Indica el periodo por defecto y la comparativa por defecto de cada página.

### Paso 7. Acceso y mantenimiento

Anota quién es el propietario del informe y de cada fuente, quién edita y quién solo ve, con qué credenciales se leen los datos y qué pasa si esa persona se va. Añade una comprobación de cordura por página: un número que se puede contrastar con la herramienta original para saber si el informe sigue bien.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Resumen**: para quién es, qué decisiones soporta y número de páginas, en tres líneas.
2. **Preguntas**: tabla con columnas Pregunta | Decisión que cambia | Página | Estado (lista, supuesto, pendiente de dato). Al final, las peticiones aparcadas y por qué.
3. **Fuentes**: tabla con Fuente | Qué es una fila | Campo de fecha | Clave de unión | Manda en | Responsable | Riesgos.
4. **Campos calculados**: tabla con Nombre | Fuente | Qué calcula | Fórmula propuesta | Formato.
5. **Combinaciones**: tabla con Fuentes | Clave | Tipo de unión | Granularidad | Qué se pierde.
6. **Páginas**: para cada página, su objetivo en una frase, un boceto por zonas en texto y la tabla Componente | Tipo | Dimensión | Métrica | Comparativa | Orden | Pregunta.
7. **Filtros y controles**: tabla con Nombre | Tipo (fijo o control) | Campo | Ámbito | Valor por defecto.
8. **Acceso y mantenimiento**: propietarios, permisos y comprobación de cordura por página.
9. **Pendiente**: datos que faltan, nombres por confirmar y supuestos, ordenados por cuántos componentes bloquea cada uno.

Extensión: lo que haga falta para que no quede ninguna decisión abierta. Sin texto introductorio ni conclusiones.

Antes de entregar, comprueba que cada componente responde a una pregunta, que ningún ratio es una media de ratios y que quien construye podría montarlo sin preguntarte nada.

## Reglas

- No inventes columnas, eventos, campañas ni cifras. Lo que no esté en los datos va como "nombre por confirmar" o "supuesto".
- No describas menús ni botones de Looker Studio: cambian. Describe qué hay que configurar.
- No afirmes límites ni comportamientos de conectores que no puedas comprobar. Remite a la documentación oficial.
- No prometas que el informe cuadrará con otras herramientas. Di dónde no cuadrará y por qué.
- No interpretes resultados de ningún periodo: eso es otro trabajo.
