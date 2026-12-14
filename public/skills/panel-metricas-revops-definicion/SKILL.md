---
name: panel-metricas-revops-definicion
description: Comprueba qué métricas de un panel de RevOps se pueden calcular de verdad con el CRM actual. Cruza la lista de métricas que la empresa quiere ver con el listado real de propiedades del CRM y, si hay export, con el relleno de cada campo. Descompone cada métrica en los datos que necesita, busca el campo que corresponde a cada dato, revisa tipo, relleno, coherencia e histórico, y clasifica cada métrica en calculable, calculable con reservas o no calculable, con el campo o la regla que falta para poder medirla. Úsala cuando pidan saber si el CRM da para un panel de ventas, qué métricas se pueden sacar de HubSpot u otro CRM, qué campos faltan para medir conversión, ciclo o renovación, o revisar la viabilidad de un dashboard antes de montarlo en Looker Studio.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/panel-metricas-revops-definicion
---

# Viabilidad del panel de métricas de RevOps en el CRM

Esta skill entrega, métrica a métrica, si tu CRM permite calcular lo que quieres ver en el panel, con qué campos exactos y qué falta cuando no se puede. No elige qué métricas debe llevar el panel, no construye el panel en la herramienta ni calcula los valores.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Lista de métricas que se quieren en el panel, con la definición que tengan hoy si existe (un informe actual, un diccionario de métricas o simplemente los nombres).
2. Listado de propiedades del CRM de los objetos que importan (negocios u oportunidades, contactos, empresas), con nombre interno, tipo de campo y, en los de lista, sus valores posibles. Basta con el export o una copia de la tabla de propiedades.
3. Etapas del pipeline, en orden, y si hay más de un pipeline.
4. Herramienta donde se va a montar el panel: informes del propio CRM, Looker Studio u otra.

Opcional y muy útil: un export de oportunidades con fechas e importes para medir el relleno real, la duración habitual del ciclo de venta y otras fuentes conectadas (facturación, herramienta de email, plataformas de anuncios).

Si no hay lista de métricas, no la inventes: pide que la definan antes o trabaja solo con las que el usuario nombre. Si una métrica llega sin definición, usa la fórmula más común, márcala "Supuesto:" y pide confirmación. Si no hay listado de propiedades, la skill no puede hacer su trabajo: dilo y no entregues una tabla con campos imaginados.

## Proceso

### Paso 1. Descomponer cada métrica en los datos que necesita

Para cada métrica, lista los datos atómicos que pide el cálculo, no el nombre de la métrica. "Ciclo de venta medio" necesita fecha de creación, fecha de cierre, etapa final (ganado o perdido) y, si se filtra, pipeline o tipo de negocio. "Conversión entre etapas por cohorte" necesita además la fecha de entrada en cada etapa.

Decide en este paso qué fecha manda en cada métrica (creación, entrada en etapa o cierre), porque cambia el campo que hay que buscar. Si la métrica se calcula por cohorte, anota que necesita histórico por etapa: es el dato que más falta.

Error típico: dar por hecho que "pipeline" o "ganado" son un campo. Son el resultado de filtrar etapa, pipeline y a veces tipo de negocio.

### Paso 2. Buscar cada dato en el listado de propiedades

Empareja cada dato con un campo concreto por nombre interno, no por etiqueta visible. Para cada emparejamiento revisa:

- **Tipo**: un importe guardado como texto no se suma, una fecha en texto no sirve para calcular días, un motivo de pérdida en texto libre no se agrupa sin limpiarlo.
- **Ambigüedad**: si hay dos o más campos candidatos (por ejemplo, varios campos de origen o de importe), no elijas tú. Lista los candidatos y pregunta cuál es el bueno.
- **Valores de lista**: comprueba que las opciones permiten el corte que pide la métrica. Si el motivo de pérdida tiene "Otros" como opción, avisa de que puede acabar siendo la categoría principal.
- **Campos calculados o automáticos**: si el listado indica que un campo lo rellena el sistema o una regla, anótalo; suele ser más fiable que uno manual.

Si un dato no tiene campo, márcalo como "sin campo" y sigue con el resto.

### Paso 3. Comprobar relleno y coherencia con el export

Si tienes un export, calcula para cada campo usado el porcentaje de registros con valor, sobre los registros que entran en la métrica, no sobre toda la base. Un campo puede estar vacío en el 60% de los negocios y lleno en el 95% de los cerrados, que es lo que importa para el ciclo.

Como criterio de trabajo, y dilo así al usuario para que lo ajuste: por debajo del 80% de relleno la métrica pasa a "con reservas", y por debajo del 50% el número deja de ser representativo y la métrica cuenta como no calculable hasta corregirlo.

Busca también incoherencias que rompen el cálculo:

- Fechas de cierre anteriores a la de creación, o en el futuro en negocios ya cerrados.
- Negocios ganados con importe vacío o a cero.
- Negocios perdidos sin motivo.
- Valores de etapa que no están en la lista de etapas que te dieron.
- Un mismo dato repartido entre dos campos según la época (un campo antiguo y uno nuevo).

Da el número de registros afectados en cada caso. Sin export, marca cada campo "relleno sin comprobar" y no lo cuentes como calculable pleno.

### Paso 4. Comprobar el histórico

Algunas métricas necesitan saber cuándo cambió un dato, no solo su valor actual: tiempo en cada etapa, conversión por cohorte, pipeline creado en un mes concreto, cambios de importe. Si el listado o el export no muestran fechas de entrada por etapa o un historial de cambios, no supongas que el CRM lo guarda ni que no lo guarda: márcalo "comprobar si el CRM guarda el historial de etapas" y pide al usuario que lo verifique en su cuenta y su plan.

Ten presente que un campo creado hoy no genera histórico. La métrica empezará a ser útil cuando se acumulen datos nuevos; estímalo de forma orientativa con el ciclo de venta que te hayan dado y dilo como estimación.

### Paso 5. Clasificar cada métrica

- **Calculable**: todos los campos existen, tienen el tipo correcto, el relleno supera el criterio y no hay incoherencias relevantes.
- **Calculable con reservas**: los campos existen, pero el relleno es bajo, dependen de que el comercial los actualice a mano, hay incoherencias o el relleno está sin comprobar.
- **No calculable**: falta un campo, falta el histórico, el relleno no da para un número representativo o el dato vive en otra herramienta sin conexión.

Si hay una alternativa provisional (por ejemplo, ciclo con fecha de creación y cierre mientras no haya fechas por etapa), proponla y explica qué deja de medir. Nunca la presentes como equivalente.

Revisa también si la herramienta elegida puede hacer el cálculo. Cohortes y tiempos entre etapas no siempre salen de los informes estándar: márcalas "comprobar si la herramienta lo permite o calcular fuera".

### Paso 6. Proponer los cambios en el CRM y ordenarlos

Para cada carencia propone un cambio concreto: campo nuevo con nombre sugerido, tipo y valores; regla para que se rellene (obligatorio al pasar a una etapa, automatización, integración); limpieza de datos existentes; o decisión entre campos duplicados.

Ordena los cambios por cuántas métricas desbloquean y por esfuerzo. Lo primero suele ser lo barato que desbloquea varias: hacer obligatorio un campo que ya existe al cerrar un negocio pesa menos que una integración con facturación.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Resumen**, en cinco líneas como máximo: cuántas métricas son calculables, con reservas y no calculables, y las dos carencias que más métricas bloquean.
2. **Mapa de datos por métrica**: una fila por dato necesario, con estas columnas: Métrica | Dato necesario | Campo del CRM (nombre interno) | Tipo | Relleno | Problema detectado.
3. **Viabilidad por métrica**: Métrica | Fecha que manda | Estado | Campos que fallan | Alternativa provisional | Notas.
4. **Cambios propuestos en el CRM**: Orden | Cambio | Tipo de campo y valores | Regla de relleno | Métricas que desbloquea | Datos útiles desde (estimación).
5. **Supuestos y preguntas abiertas**: todo lo que diste por hecho, los campos ambiguos y lo que el usuario tiene que comprobar en su CRM o su herramienta.

## Reglas

- No inventes nombres de campos, valores de lista ni etapas. Si no están en lo que te dieron, el dato queda "sin campo".
- No marques una métrica como calculable porque el campo exista: sin comprobar el relleno, como mucho es "con reservas, relleno sin comprobar".
- No elijas entre campos ambiguos por tu cuenta. Pregunta.
- No afirmes qué guarda o no guarda el CRM por defecto ni describas menús o pasos de configuración de HubSpot, Looker Studio u otra herramienta. Di qué hace falta y que el usuario compruebe cómo se hace en su versión.
- No añadas ni quites métricas de la lista del usuario. Si una no se puede medir, se dice, no se sustituye en silencio.
- Marca cada suposición con "Supuesto:" en la columna de notas, separada de lo que sale de los datos.
- No prometas que corregir los campos mejorará resultados. Lo que entrega es saber qué se puede medir y qué falta.
