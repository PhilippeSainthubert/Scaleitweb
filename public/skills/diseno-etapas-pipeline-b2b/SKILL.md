---
name: diseno-etapas-pipeline-b2b
description: Rediseña las etapas del pipeline de ventas B2B a partir de la descripción del ciclo de venta y del export de oportunidades. Propone entre cinco y siete etapas con definición de entrada, criterio de salida verificable, campos obligatorios, dueño y duración esperada, calcula la probabilidad de cada etapa con el histórico en lugar de inventarla y entrega el mapa de migración desde las etapas actuales. Úsala cuando pidan cómo definir las etapas del pipeline de ventas, rediseñar el embudo comercial en HubSpot, Salesforce o Pipedrive, poner criterios de salida a cada fase, revisar las probabilidades del forecast o arreglar un pipeline donde las oportunidades se atascan y nadie sabe en qué punto están.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/diseno-etapas-pipeline-b2b
---

# Rediseño de etapas del pipeline B2B

Esta skill entrega un pipeline nuevo: las etapas, qué significa entrar y salir de cada una, el criterio de salida que se puede comprobar, los campos obligatorios, la probabilidad calculada con tu histórico y el mapa para mover las oportunidades abiertas. No configura nada en el CRM y no inventa tu proceso comercial: lo pone por escrito de forma que dos comerciales clasifiquen igual la misma oportunidad.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Cómo vendéis hoy**, en diez líneas: desde que un lead se convierte en oportunidad hasta la firma. Quién interviene, qué reuniones hay, qué se envía, quién decide.
2. **Las etapas actuales**, con el nombre literal del CRM y lo que cada una significa para el equipo, aunque no esté escrito en ningún sitio.
3. **El export de oportunidades** de los últimos 12 a 24 meses: identificador, etapa, fecha de creación, fecha de cierre, importe, estado (abierta, ganada, perdida) y motivo de pérdida.
4. **Qué vendéis y a quién**, en una frase, con el ticket medio.
5. **Cuántos pipelines hay**: uno solo o varios por producto, mercado o tipo de venta.

Opcional y muy útil: el histórico de cambios de etapa con sus fechas (sin él no se puede medir el tiempo en cada una), las probabilidades que usáis ahora y los informes o automatizaciones que dependen de la etapa.

Si no hay export, dilo en la primera línea y trabaja solo con la descripción del proceso. En ese caso las probabilidades salen marcadas como provisionales, nunca como un cálculo.

## Proceso

### Paso 1. Reconstruye el ciclo de venta real

Escribe el recorrido tal y como ocurre, no como aparece en el manual. Para cada momento: quién hace algo, qué pasa en la empresa del comprador y qué queda registrado.

Lo que buscas son los puntos donde el comprador cambia de estado: acepta una reunión, reconoce un problema, te presenta a alguien nuevo, pide precio, mete el proyecto en un presupuesto, pasa por legal. Esos saltos son los candidatos a etapa. Lo que hace el vendedor (llamar, mandar la propuesta, hacer seguimiento) no es un salto, es trabajo dentro de una etapa.

Error típico: montar el pipeline sobre las tareas del comercial. Da un embudo que avanza aunque el comprador no se haya movido.

### Paso 2. Diagnostica las etapas actuales con los datos

Para cada etapa en uso, calcula lo que el export permita: cuántas oportunidades han pasado por ella, tasa de paso a la siguiente, tasa de ganado desde ella, tiempo mediano de permanencia y cuántas abiertas están ahí ahora.

Señales de que una etapa sobra o está mal definida:

- **Pasa casi todo**: por encima del 95% la cruzan sin filtrar nada. No decide, decora.
- **Pasa casi nada**: por debajo del 10%, o se la saltan a menudo.
- **Etapa aparcadero**: concentra buena parte de las abiertas y su tiempo medio se dispara frente al resto. Suele llamarse "seguimiento" o "propuesta enviada", y lo que guarda son oportunidades muertas sin enterrar.
- **Dos etapas con la misma tasa de ganado y el mismo tiempo**: son la misma etapa con dos nombres.
- **Retrocesos frecuentes**: el criterio de entrada se está aplicando antes de que se cumpla.

Sin histórico de cambios de etapa, limítate al reparto de abiertas y a la tasa de ganado. No estimes tiempos.

### Paso 3. Fija el número de etapas

Propón entre cinco y siete etapas abiertas, más las salidas. Menos de cuatro no deja ver dónde se rompe la venta; más de siete nadie las mantiene.

Una cosa merece etapa propia solo si al cruzarla cambia la probabilidad de cerrar y existe una prueba observable de que se ha cruzado. Si no mueve la probabilidad, es un campo o una tarea.

Si el ciclo es muy distinto por producto o tipo de cliente (venta autoservicio frente a licitación, por ejemplo), no fuerces un pipeline común: propón dos y dilo.

### Paso 4. Escribe entrada y salida de cada etapa

Para cada etapa define:

- **Nombre**, en lenguaje del comprador y con el mismo formato en todas.
- **Definición de entrada**: qué tiene que haber pasado para que la oportunidad aparezca aquí, en una frase.
- **Criterio de salida verificable**: el hecho que permite moverla a la siguiente. Tiene que responderse con sí o no mirando el CRM. "El cliente está interesado" no vale; "hay fecha y hora de la reunión técnica con asistentes confirmados" sí.
- **Evidencia**: dónde queda registrado (campo, nota, documento, reunión en el calendario).
- **Dueño**: quién mueve la oportunidad.
- **Duración esperada**: la mediana real del histórico, no la deseable. Sin histórico se deja en blanco.
- **Motivos típicos de atasco** y qué hacer con ellos.

Prueba cada criterio con tres oportunidades reales del export. Si en alguna no puedes decidir con un sí o un no, el criterio sigue siendo una opinión.

### Paso 5. Campos obligatorios por etapa

Pocos y con razón. Para cada campo que propongas como obligatorio, responde a dos preguntas: qué decisión o informe se rompe si está vacío, y si el comercial puede saberlo de verdad en ese momento. Un obligatorio que no sostiene ni una decisión ni un informe solo genera datos rellenados a lo loco.

Reparto: los campos que identifican la oportunidad, pronto; los de importe y fecha, cuando el comprador ya ha dado cifra o plazo; los de cierre (motivo de pérdida, competidor, descuento), al salir. Marca también los que hoy son obligatorios y deberían dejar de serlo porque siempre llevan el mismo valor.

### Paso 6. Probabilidad por etapa, calculada

La probabilidad de una etapa es el porcentaje de oportunidades que pasaron por ella y acabaron ganadas, en un periodo cerrado. Calcúlala y enséñala con su muestra.

- Usa solo oportunidades resueltas. Las abiertas inflan el número.
- Por debajo de unas 30 oportunidades cerradas en una etapa, marca el porcentaje como orientativo.
- Redondea a múltiplos de 5 o 10. Un 37,4% transmite una precisión que no existe.
- La probabilidad tiene que subir en cada etapa. Si una baja respecto a la anterior, el orden está mal o esa etapa no filtra nada: dilo en vez de maquillar el número.
- Con varios pipelines o segmentos de ciclo distinto, calcula por separado cuando haya muestra.

Sin datos suficientes, entrega una escala provisional, márcala como supuesto y di en qué fecha habría que recalcularla.

### Paso 7. Salidas, motivos y reglas de higiene

Define lo que no es una etapa abierta:

- **Ganada** y **perdida**, con motivo obligatorio y lista cerrada de cinco a ocho opciones (precio, sin presupuesto, competidor, sin decisión, mal encaje, timing, silencio). En texto libre no se podrá agrupar después.
- **Sin decisión o aplazada**: la salida que evita el aparcadero. Define cuándo una abierta pasa aquí.
- **Descalificada**: nunca debió ser oportunidad, y no contamina el forecast.

Añade las reglas de higiene: cuántos días sin actividad convierten una oportunidad en estancada, qué se hace cuando la fecha de cierre ya pasó, y quién revisa esa lista y cada cuánto. Sin esto, el pipeline se ensucia otra vez en un trimestre.

### Paso 8. Mapa de migración

- Tabla de etapa actual a etapa nueva, una fila por etapa.
- Qué hacer con las abiertas que no cumplen el criterio de entrada de su etapa destino: bajan una etapa o salen a "sin decisión". Se decide antes de migrar.
- Qué informes, automatizaciones, secuencias y objetivos usan el nombre o la probabilidad de la etapa.
- Aviso: tras el cambio, las tasas no son comparables con periodos anteriores sin recalcular el histórico.
- Qué se le explica al equipo: una página con los criterios de salida y tres ejemplos resueltos.

## Qué entregas

1. **Diagnóstico**, en cinco líneas: etapas actuales, cuáles sobran o se solapan, dónde se atascan las oportunidades y el problema principal.
2. **Tabla del pipeline nuevo**, una fila por etapa: nombre, entrada, criterio de salida verificable, evidencia, campos obligatorios, dueño, duración esperada y probabilidad con su muestra.
3. **Campos obligatorios**: lista por etapa con la decisión o el informe que sostiene cada uno, y los que dejan de ser obligatorios.
4. **Salidas del pipeline**: ganada, perdida con su lista cerrada de motivos, sin decisión y descalificada, con el criterio de cada una.
5. **Reglas de higiene**: días sin actividad, fechas de cierre vencidas y quién revisa.
6. **Mapa de migración**: tabla de etapa vieja a nueva y tratamiento de las oportunidades abiertas.
7. **Qué se rompe**: informes, automatizaciones y objetivos a revisar antes de aplicar el cambio.
8. **Supuestos y pendientes**: cada decisión tomada sin dato y qué habría que medir para confirmarla.

## Reglas

- No configures ni simules cambios en el CRM. Esta skill entrega un diseño; la ejecución es de una persona.
- No inventes tasas de conversión, tiempos de ciclo ni probabilidades. Si no salen del export, se marcan como "[supuesto]" y se dice qué dato haría falta.
- No des por bueno un criterio de salida que no se pueda responder con sí o no mirando el CRM. Reescríbelo hasta que se pueda.
- No inventes nombres de menús, límites de etapas ni comportamientos de HubSpot, Salesforce, Pipedrive ni de ningún otro CRM. Cuando algo dependa de la plataforma, pide que lo comprueben en su documentación.
- No propongas etapas basadas en actividades del vendedor ni etapas que no cambien la probabilidad de cerrar.
- No añadas campos obligatorios sin decir qué decisión o informe los necesita.
- No prometas que el nuevo pipeline mejorará la conversión ni el forecast. Di qué pasa a verse con claridad y qué dejará de ser comparable.
- Si los datos contradicen lo que cuenta el equipo sobre su proceso, enséñalo con la cifra en vez de elegir una versión por tu cuenta.
