---
name: dashboard-direccion-una-pagina
description: Define el cuadro de mando de marketing de una sola página para dirección a partir del negocio descrito, su ciclo de venta y los datos que de verdad tiene. Decide qué métricas entran y cuáles no, en qué orden se leen, contra qué se compara cada una, qué gráfico lleva y de qué fuente sale, y deja escritas las definiciones para que nadie discuta qué significa cada número. Úsala cuando pidan qué métricas poner en un dashboard de marketing, diseñar un cuadro de mando para dirección, montar un dashboard en Looker Studio, simplificar un informe que nadie lee o decidir los KPIs de marketing que ve el comité.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/dashboard-direccion-una-pagina
---

# Dashboard de una página para dirección

Esta skill entrega el diseño de un cuadro de mando de marketing que cabe en una página: métricas, orden, comparativas, gráfico, fuente y definición de cada una. No construye el dashboard en la herramienta ni analiza los resultados de un mes concreto.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Qué vende la empresa, a quién y cómo se cierra la venta (autoservicio, demo, comercial, licitación).
2. Ciclo de venta habitual y ticket medio aproximado, aunque sea un rango.
3. Objetivo de negocio del año que marketing tiene que mover (ingresos nuevos, pipeline, clientes, entrada en un segmento).
4. Quién lee el dashboard y cada cuánto: comité semanal, consejo mensual, CEO.
5. Fuentes disponibles: analítica web (por ejemplo GA4), CRM, plataformas de anuncios, hojas de cálculo. Y si el CRM guarda el origen del lead y lo conserva hasta la oportunidad.

Opcional y muy útil: el informe o dashboard actual, los objetivos numéricos del trimestre, las preguntas que dirección hace siempre en las reuniones y la herramienta donde se va a montar.

Si falta el punto 1 o el 3, no diseñes: pregunta otra vez, porque sin eso cualquier selección de métricas es genérica. Si falta el resto, sigue y marca como "supuesto" lo que hayas deducido.

## Proceso

### Paso 1. Las preguntas de dirección antes que las métricas

Escribe entre tres y cinco preguntas que dirección necesita responder al mirar la página. Ejemplos de forma: "¿Vamos a llegar al pipeline del trimestre?", "¿Qué canal nos da clientes y a qué coste?", "¿Dónde se atasca el embudo?".

Cada métrica que entre tiene que responder a una de esas preguntas. Si una métrica no responde a ninguna, fuera. Si el usuario pasó las preguntas que se repiten en el comité, parte de ellas y no de las tuyas.

Error típico: empezar por lo que la herramienta ofrece por defecto (sesiones, usuarios, rebote) y acabar con una página que describe la web y no el negocio.

### Paso 2. Elegir la métrica norte y el embudo según el modelo de venta

Fija una métrica principal, la que más se acerca al objetivo del punto 3 y que marketing puede influir. Criterio por modelo:

- Venta con comercial y ciclo de más de un mes: pipeline cualificado generado (importe u oportunidades) por origen. Los leads son una métrica intermedia, no la principal.
- Venta corta o autoservicio: clientes nuevos o ingresos nuevos del periodo, con el coste de adquisición al lado.
- Ciclos muy largos (más de seis meses) o tickets muy grandes: pipeline generado y avance de cuentas objetivo, porque los cierres del trimestre reflejan trabajo de hace un año.

Después define el embudo de cuatro o cinco escalones como máximo, desde la primera señal de interés hasta cliente, con los nombres que usa la empresa. Si en el CRM no existe una etapa intermedia fiable, no la pongas: un escalón sin dato limpio rompe la lectura de todos los ratios.

### Paso 3. Seleccionar entre 8 y 12 métricas en tres niveles

Reparte las métricas así:

- Nivel 1, resultado (2 o 3): la métrica norte y lo que dirección asocia al dinero (pipeline, ingresos nuevos, coste de adquisición).
- Nivel 2, embudo (3 o 4): volumen y conversión entre escalones.
- Nivel 3, palancas (3 a 5): canal, inversión, coste por resultado cualificado, y una sola métrica de actividad si de verdad explica algo.

Filtros para descartar:

- Métricas de vanidad (impresiones, seguidores, sesiones totales) solo entran si dirección decide algo con ellas. Casi nunca.
- Coste por lead sin calidad al lado: no entra solo. Si no hay forma de saber qué leads pasan a oportunidad, dilo y propón coste por oportunidad como métrica pendiente.
- Dos métricas que se mueven juntas y responden lo mismo: quédate con la más cercana al negocio.

Si después de filtrar salen más de 12, la página no se leerá. Manda las sobrantes a un anexo o a la vista del equipo.

### Paso 4. Comparativa de cada métrica

Una métrica sin referencia no dice si algo va bien. Asigna a cada una su comparativa principal y como mucho una secundaria:

- Contra objetivo: para todo lo que tiene meta (pipeline, clientes, inversión). Es la comparativa por defecto del nivel 1.
- Contra mismo periodo del año anterior: cuando hay estacionalidad y al menos 13 meses de datos fiables.
- Contra periodo anterior: solo para métricas con poca estacionalidad y volumen suficiente.
- Tendencia de las últimas 12 semanas o 6 meses: para ratios con base pequeña, donde una comparación puntual es ruido.

Regla de volumen: si un ratio se calcula sobre menos de 30 casos en el periodo, no lo compares mes a mes. Muestra el acumulado móvil de tres meses y dilo en la definición.

Para ciclos largos, avisa de que el pipeline del mes y los cierres del mes no tienen relación directa: los cierres vienen de cohortes anteriores.

### Paso 5. Gráfico de cada métrica

Elige según la pregunta, no según lo que queda bonito:

- Valor contra objetivo: tarjeta con el número, la meta y la diferencia en porcentaje. Barra de progreso si es acumulado del trimestre.
- Evolución en el tiempo: línea, con la meta o el año anterior como segunda línea.
- Embudo y conversión: barras horizontales por escalón con el ratio entre ellos. Evita el gráfico de embudo con forma de trapecio, que deforma las proporciones.
- Reparto por canal: barras ordenadas de mayor a menor. Nada de tartas con más de tres porciones.
- Comparar canales en dos variables (coste y calidad): tabla con formato condicional o dispersión, nunca dos gráficos separados que obligan a cruzar a ojo.

Una métrica, un gráfico. Sin 3D, sin dobles ejes salvo que sea imprescindible y esté rotulado.

### Paso 6. Maquetar la página

Orden de lectura de arriba abajo y de izquierda a derecha:

1. Franja superior: las tarjetas del nivel 1 con su comparativa.
2. Centro: el embudo y la evolución de la métrica norte.
3. Parte inferior: canales y palancas.
4. Pie: periodo, fecha de actualización de cada fuente y avisos de calidad de datos.

Filtros globales mínimos: periodo y, si aplica, segmento o país. Cada filtro extra es una forma más de que dos personas lean números distintos.

### Paso 7. Definiciones y fuentes

Para cada métrica escribe: definición en una frase, fórmula, fuente, campo o evento del que sale, frecuencia de actualización y responsable del dato. Marca dónde la cifra de la analítica web y la del CRM no van a cuadrar (leads en GA4 frente a leads en CRM, por ejemplo) y di cuál manda. Normalmente manda el CRM para todo lo que es lead en adelante.

Si una métrica depende de un dato que hoy no existe (origen que se pierde al convertir, oportunidades sin importe), no la quites en silencio: márcala como "pendiente de dato" y di qué hay que arreglar.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Preguntas que responde la página**: de tres a cinco, una línea cada una.
2. **Métrica norte**: cuál, por qué esa y no otra, en tres líneas como máximo.
3. **Tabla de métricas**, con columnas: Nivel, Métrica, Pregunta a la que responde, Comparativa principal, Comparativa secundaria, Gráfico, Fuente, Estado (disponible, pendiente de dato, supuesto).
4. **Boceto de la página**: la maqueta por zonas en texto o en una cuadrícula simple, con qué va en cada hueco.
5. **Diccionario de métricas**: definición, fórmula, fuente y campo, frecuencia y responsable de cada una.
6. **Lo que se ha quedado fuera**: métricas descartadas con el motivo en una línea.
7. **Pendiente para que funcione**: datos que faltan o están sucios, ordenados por cuántas métricas bloquean.

Extensión total: lo que quepa en dos pantallas. Si el diccionario es largo, va al final.

## Reglas

- No inventes cifras, objetivos ni datos de ejemplo presentados como reales. Si hace falta un ejemplo numérico, di que es ilustrativo.
- No des por hecho que un campo, evento o informe existe en la herramienta del usuario. Pídele que lo compruebe o márcalo como "supuesto".
- No prometas que el dashboard mejorará resultados: ordena la conversación, no la sustituye.
- No pases de 12 métricas en la página principal aunque el usuario pida más. Explica qué sacrificarías y propón un anexo.
- No mezcles en una misma tarjeta datos de fuentes distintas sin decirlo.
- Todo lo deducido sin datos va marcado como "supuesto" en la tabla, con lo que habría que confirmar.
