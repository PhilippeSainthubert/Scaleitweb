---
name: checklist-saneamiento-crm-90-dias
description: Convierte el diagnóstico de un CRM desordenado (problemas de datos, de proceso y de adopción) en un plan de saneamiento de 90 días dividido en tres bloques de 30 días, con una actuación por fila, su responsable, horas, dependencia y métrica de control, y deja definido el panel de higiene permanente que evita que el CRM vuelva a ensuciarse. Mide la línea base con los exports y usa las entrevistas internas para separar fallos de datos, de proceso y de uso. Úsala cuando pidan un plan para limpiar y ordenar un CRM, sanear el CRM, poner orden en HubSpot, Salesforce o Pipedrive, un checklist de limpieza del CRM o un plan de higiene de datos comerciales.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/checklist-saneamiento-crm-90-dias
---

# Plan de saneamiento del CRM en 90 días

Esta skill entrega un plan de 90 días para sanear un CRM, con dueño y métrica en cada actuación, y el panel que lo mantiene limpio después. No hace el diagnóstico desde cero ni ejecuta la limpieza: ordena lo que hay que hacer.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. El diagnóstico: lista de problemas detectados en datos, procesos y adopción, aunque sea en notas sueltas.
2. Exports del CRM: contactos, empresas y oportunidades, con fecha de creación, propietario, etapa, fecha de cierre, origen y fecha de última actividad si existe.
3. Notas de entrevistas internas con quien usa el CRM: comerciales, marketing, dirección, operaciones.
4. Personas disponibles para el saneamiento y horas por semana de cada una, incluido quién tiene permisos de administrador.
5. Fecha de inicio y qué CRM usáis.

Opcional: automatizaciones activas, integraciones que escriben en el CRM, informes que mira dirección y fechas bloqueadas.

Si no hay diagnóstico, no lo inventes: propón dedicar las dos primeras semanas a hacerlo y deja el resto como estructura. Sin exports, marca las líneas base como "pendiente de medir". Sin horas por persona, entrega el orden sin semanas y avisa de que el calendario no está cuadrado.

## Proceso

### Paso 1. Medir la línea base con los exports

Antes de ordenar nada, calcula con los exports lo que se pueda medir. Indicadores típicos:

- Porcentaje de contactos y empresas duplicados (mismo email, mismo dominio).
- Porcentaje de registros sin propietario o con propietario que ya no está en la empresa.
- Campos clave vacíos: sector, tamaño, origen, país. Calcula el porcentaje por campo.
- Oportunidades abiertas con fecha de cierre ya pasada.
- Oportunidades abiertas sin actividad en más de X días. Usa el ciclo de venta del usuario para fijar X; si no lo da, propone el doble de su ciclo medio y márcalo como supuesto.
- Valores de lista inconsistentes en un mismo campo ("España", "ES", "spain").

Da el número, el denominador y la fecha del export. Si un indicador no se puede calcular, dilo. Contra esta línea base se mide el día 90.

### Paso 2. Convertir hallazgos en actuaciones y clasificarlas

Cada problema del diagnóstico se convierte en actuaciones que se puedan marcar como hechas. "Mejorar la calidad de los datos" no lo es; "hacer obligatorio el campo origen al crear contacto" sí. Guarda de qué hallazgo sale cada una y clasifícala:

- **Datos**: el stock ya está sucio (duplicados, vacíos, valores incoherentes, propiedades sin uso).
- **Proceso**: el sistema genera suciedad nueva (formularios sin validación, integraciones que duplican, etapas sin criterio de salida, automatizaciones que se pisan).
- **Adopción**: la gente no usa el CRM como está previsto (hojas paralelas, actividad sin registrar, campos rellenados con cualquier cosa para poder avanzar).

Las entrevistas sirven para distinguir los tres. Si los comerciales dicen que un campo obligatorio "no aplica" a la mitad de sus oportunidades, el problema es de diseño del campo, no de adopción. Si alguien mantiene una hoja paralela, averigua qué le da que el CRM no: suele ser una vista o un informe que falta. Error típico: tratar como falta de disciplina lo que es un CRM incómodo y responder con más obligatorios.

### Paso 3. Puntuar impacto, esfuerzo y riesgo

Para cada actuación:

- **Impacto** de 1 a 3. Un 3 rompe algo que se usa para decidir: el forecast, el reparto de leads, la atribución, la facturación o la comunicación con clientes. Un 1 es estético.
- **Esfuerzo** en horas reales de la persona que lo hará, no en tallas.
- **Reversibilidad**: sí o no. Fusionar registros, borrar en masa o cambiar valores de un campo usado en automatizaciones no se deshace con facilidad.

Toda actuación no reversible lleva delante una copia del export y una prueba sobre una muestra pequeña. Si el usuario no puede hacer copia, esa actuación no entra en el plan hasta que pueda.

### Paso 4. Ordenar en tres bloques de 30 días

El orden no sale solo de la puntuación. La regla de fondo: primero se cierra el grifo, después se limpia el stock, al final se asegura el uso. Si limpias antes de cortar la entrada de suciedad, en seis semanas estás como al principio.

- **Días 1 a 30, cerrar el grifo.** Copia de seguridad, definiciones de campos y etapas, validaciones y obligatorios, corrección de integraciones que duplican, pausa de automatizaciones que escriben datos erróneos. También las victorias rápidas reversibles, como reasignar registros de propietarios que se han ido.
- **Días 31 a 60, limpiar el stock.** Deduplicación, normalización de valores, relleno de campos clave, archivo de propiedades sin uso, cierre de oportunidades estancadas. Por lotes, empezando por los registros con actividad reciente.
- **Días 61 a 90, adopción y gobierno.** Formación corta por rol sobre lo que ha cambiado, retirada de hojas paralelas, rutina de revisión semanal, dueños de cada campo y panel de higiene en marcha.

Marca las dependencias: la deduplicación depende de haber decidido qué registro manda; cerrar oportunidades estancadas depende de que dirección acepte el criterio. Lo que depende de terceros arranca en el bloque 1 aunque se ejecute después, porque su espera es larga.

### Paso 5. Asignar responsables y cuadrar la carga

Cada actuación tiene un único responsable con nombre o rol. "Ventas" o "el equipo" no lo son. Si hace falta ser administrador, quien ejecuta debe tener esos permisos.

Suma las horas por persona y semana con un margen del 20% para imprevistos, o el que diga el usuario. Si no cabe, no comprimas plazos: saca las actuaciones de impacto 1 a "fuera del plan" con el motivo. Error típico: cargar el saneamiento sobre el comercial con mejor actitud, que además tiene cuota.

### Paso 6. Métrica de control por actuación y por bloque

Cada actuación lleva una métrica que diga si está hecha y si ha funcionado: "porcentaje de contactos nuevos sin origen en los últimos 14 días", no "campo origen arreglado". Siempre que puedas, usa los indicadores de la línea base del paso 1.

Cada bloque cierra con un criterio de paso: qué tiene que cumplirse para empezar el siguiente. Si el día 30 siguen entrando duplicados al mismo ritmo, el bloque 2 no empieza con la deduplicación masiva.

### Paso 7. Definir el panel de higiene permanente

El panel es lo que queda cuando el plan termina: entre 6 y 10 indicadores, cada uno con fórmula, fuente, umbral verde, ámbar y rojo, frecuencia, dueño y qué se hace en rojo.

Los umbrales salen de la línea base y del objetivo del usuario; si no hay objetivo, propón uno desde la línea base y márcalo como supuesto. Incluye al menos un indicador de adopción, como el porcentaje de oportunidades con actividad en la última semana. Un panel que solo mide datos no detecta que la gente ha vuelto a la hoja de cálculo.

## Qué entregas

1. **Resumen** en cinco líneas: estado de partida, los tres problemas de más impacto, qué se consigue en 90 días si se ejecuta y qué queda fuera.
2. **Línea base**: tabla con indicador, valor, denominador, fecha del export y "pendiente de medir" donde aplique.
3. **Tabla de actuaciones**, lista para pegar en una hoja o gestor de tareas, con estas columnas: ID, actuación, tipo (datos, proceso, adopción), hallazgo de origen, bloque, semanas, responsable, horas, depende de, reversible, métrica de control.
4. **Ficha por bloque**: objetivo, actuaciones, criterio de paso al siguiente y riesgos.
5. **Carga por persona y semana**, con el margen aplicado.
6. **Panel de higiene permanente**: tabla con indicador, fórmula, fuente, verde, ámbar, rojo, frecuencia, dueño y acción en rojo.
7. **Fuera del plan**: actuaciones descartadas o aplazadas y el motivo.
8. **Supuestos y pendientes**: todo lo que no sale de los datos ni de las entrevistas.

## Reglas

- No inventes cifras de la línea base. Si no está en el export, no hay número.
- No des por cierto un problema que solo aparece en una entrevista: márcalo como "según entrevista" hasta que un dato lo confirme.
- No propongas borrados ni fusiones masivas sin copia previa y prueba en muestra.
- No inventes nombres de menús ni funciones del CRM concreto. Describe qué hay que conseguir y pide al usuario que compruebe cómo se hace en su herramienta.
- No prometas el efecto del saneamiento en ventas o conversión. El plan mide ejecución y estado de los datos.
- No asignes actuaciones a personas que no estén en la lista de disponibles.
- Todo lo que sea suposición va marcado como "(supuesto)" en la misma línea y repetido en la sección de supuestos.
