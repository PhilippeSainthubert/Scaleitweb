---
name: reglas-enrutamiento-leads
description: Diseña las reglas de asignación de leads y cuentas a partir del organigrama comercial, los territorios, la capacidad de cada persona y un export de leads. Entrega el árbol de enrutamiento en cascada con prioridades y condiciones sobre campos reales, la precedencia de cuenta para no robar clientes ni oportunidades abiertas, las reglas de desempate, el reparto rotatorio con cupos y el procedimiento de escalado cuando nadie contacta dentro del plazo. Úsala cuando pidan cómo asignar leads automáticamente a comerciales, repartir leads por territorio o segmento, montar un round robin justo, definir el SLA de primer contacto, evitar que dos comerciales se peleen por la misma cuenta o arreglar un reparto donde hay leads que no contacta nadie.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/reglas-enrutamiento-leads
---

# Reglas de enrutamiento y reparto de leads

Esta skill entrega el árbol de asignación de leads y cuentas, la precedencia que protege las cuentas con dueño, las reglas de desempate, el reparto rotatorio con su cupo, el plazo de primer contacto y lo que pasa cuando nadie responde. No configura nada en el CRM ni decide por ti la política comercial: pone por escrito un reparto que se puede aplicar, auditar y discutir con números.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El equipo comercial**: nombre o alias, rol (SDR, ejecutivo de cuentas, gestor de clientes), idiomas, territorios y segmentos que lleva hoy.
2. **La capacidad de cada persona**: cuántos leads nuevos puede trabajar por semana y cuántas cuentas lleva abiertas. Si nadie lo ha medido, la estimación del manager, marcada como tal.
3. **Un export de leads** de los últimos 3 a 6 meses: fecha de creación, origen, país, tamaño, sector, dominio o nombre de empresa, propietario asignado, fecha del primer intento de contacto y estado final.
4. **Por dónde entran los leads**: formulario, demo, chat, eventos, outbound, recomendaciones, partners, con su volumen aproximado.
5. **Qué lead merece asignarse a una persona** y qué se hace con el resto.
6. **Las reglas políticas que ya existen**: cuentas nombradas con dueño fijo, acuerdos de territorio, comisiones compartidas, quién toca a los clientes actuales.

Opcional y muy útil: calendario de vacaciones, el SLA actual, la lista de cuentas estratégicas y el histórico de reasignaciones.

Si no hay export, diseña igual el árbol, pero los cupos, los umbrales y los plazos salen marcados como supuesto, nunca como cálculo.

## Proceso

### Paso 1. Separa lo que se enruta de lo que no

Antes de repartir, filtra: spam, competidores, estudiantes, proveedores que vienen a vender, candidatos a un puesto y leads claramente fuera del ICP por país, tamaño o sector. Cada descarte necesita un destino explícito: cola de revisión con responsable, nurturing o cierre con motivo. Nada se queda sin dueño, tampoco lo descartado.

Error típico: enrutar todo "por si acaso". El equipo deja de mirar las asignaciones, y entonces el plazo de respuesta se cae también para los leads buenos.

### Paso 2. Primero la cuenta, después la persona

Un lead se enruta por su empresa, no por su nombre. Define una cadena de precedencia que se comprueba antes que cualquier regla de territorio:

1. La empresa es **cliente activo**: va a quien la lleva.
2. Hay una **oportunidad abierta**: va al dueño de esa oportunidad.
3. Hay una **oportunidad perdida hace poco**: vuelve al dueño anterior dentro de una ventana de reclamación. Propón un plazo concreto y márcalo como decisión a confirmar.
4. Es una **cuenta nombrada** o está en una lista de cuentas objetivo: va a su dueño asignado.
5. Nada de lo anterior: pasa al árbol.

Esto necesita un dominio normalizado y un criterio para los correos de proveedores gratuitos, que se resuelven por el campo de empresa. Y una decisión sobre filiales y matrices que no comparten dominio: por defecto, cuentas distintas.

### Paso 3. Elige dos o tres dimensiones, no seis

Candidatas habituales: territorio (país, región, idioma), segmento por tamaño o ticket, línea de producto, origen del lead, sector.

Una dimensión entra solo si cumple dos condiciones: cambia de verdad quién debe atender el lead, y el campo está relleno en el export. Calcula la cobertura de cada campo antes de usarlo. Si el país viene vacío en buena parte de los leads, no puede ser la primera decisión: o se pide en el formulario, o se deduce del dominio, o se usa otra dimensión y se dice por qué.

Cada dimensión multiplica las ramas. Con tres de cuatro valores ya salen decenas de combinaciones que nadie mantiene.

### Paso 4. Escribe el árbol como cascada ordenada

Las reglas van numeradas por prioridad y gana la primera que se cumple. Una tabla con cuatro columnas: prioridad, condición (campo, operador, valor), destino y motivo de la regla.

Comprobaciones antes de darlo por bueno:

- **Exhaustividad**: para cada campo usado, todos sus valores caen en alguna rama, incluidos "vacío" y "otros".
- **Última regla de captura**: existe siempre, y su destino es una persona o una cola con responsable, no "sin asignar".
- **Solapamientos**: si dos reglas pueden dispararse con el mismo lead, el orden decide, pero se justifica en la columna de motivo.
- **Listas cerradas**: nada de comparar texto libre. Si el campo es libre, primero se normaliza.

### Paso 5. Desempate y reparto rotatorio

Cuando varias personas cumplen el perfil, decide el reparto rotatorio, y rota dentro del grupo elegible, nunca en global. Elige una variante y justifícala:

- **Simple**: turno por turno. Sirve con equipos homogéneos y leads parecidos.
- **Ponderada**: a quien tiene más capacidad le tocan más turnos. Útil cuando conviven seniors y gente nueva.
- **Por cupo**: cada persona recibe hasta X leads por semana y sale de la cola al llegar al tope.
- **Por carga abierta**: va al elegible con menos leads sin resolver. Evita atascos, pero premia a quien cierra rápido sin trabajar bien, así que conviene atarlo al plazo de contacto.

Reglas de la cola, que es donde suele romperse: a quien esté de vacaciones o con el cupo lleno se le salta sin perder posición; si un lead se devuelve por error de enrutamiento, el turno se recupera; si se devuelve por no haberlo trabajado, no.

Y la trampa clásica: si la calidad de los leads es muy desigual, rotar por orden de llegada reparte suerte, no trabajo. Ahí se rota por separado dentro de cada tramo.

### Paso 6. Plazo de primer contacto por tipo de entrada

No todas las entradas merecen el mismo plazo. Propón uno para cada tipo (demo, chat en caliente, formulario de contacto, descarga de contenido) y define siempre tres cosas:

- **Desde cuándo se cuenta**: desde la asignación, no desde la creación del registro.
- **Qué horario cuenta**: el laboral del territorio que atiende, con su huso.
- **Qué cuenta como atendido**: un intento de contacto registrado, con su canal. Cambiar el estado del lead no es atender.

Contrasta el plazo con la capacidad declarada y el volumen del export. Si entran más leads de los que caben en plazo, dilo con la cuenta hecha en vez de proponer un plazo imposible.

### Paso 7. Qué pasa cuando nadie responde

Escalado por niveles, cada uno con su plazo y su destinatario:

1. Recordatorio a la persona asignada.
2. Reasignación al siguiente de la cola elegible, con aviso.
3. Cola de rescate con un responsable nombrado.
4. Aviso al manager cuando se repite con la misma persona o con la misma regla.

Déjalo escrito: un lead reasignado no vuelve a quien no lo trabajó, cada reasignación guarda hora y motivo, y la métrica que se revisa es el porcentaje de leads fuera de plazo por persona y por regla. Separar esas dos vistas distingue un problema de una persona de uno del reparto.

### Paso 8. Prueba el árbol con leads reales

Coge entre 20 y 30 leads del export, variados a propósito, y pásalos por el árbol a mano. Para cada uno: qué regla dispara, qué destino sale y quién lo tiene hoy.

Señales de que el diseño falla:

- Una parte importante cae en la regla de captura final: faltan dimensiones o sobran campos vacíos.
- Algún lead no dispara ninguna regla: el árbol no es exhaustivo.
- Un destino se lleva mucho más de lo que aguanta su capacidad declarada.
- Hay muchas diferencias con el propietario actual: pregunta por qué se asignó así antes de dar la regla por buena. A veces hay un acuerdo que nadie escribió.

### Paso 9. Mantenimiento

Deja escrito quién puede cambiar una regla, dónde vive la versión vigente y con qué fecha, cada cuánto se revisa, qué pasa con la cartera de quien se va y cómo se cubren las vacaciones sin tocar el árbol.

## Qué entregas

1. **Diagnóstico**, en cinco líneas: cómo se reparte hoy, qué se rompe y el problema principal.
2. **Mapa de entradas y filtros previos**: qué se enruta, qué se descarta y adónde va cada descarte.
3. **Tabla del equipo**: persona, rol, territorios, segmentos, idiomas, capacidad semanal y carga actual.
4. **Precedencia de cuenta**: la cadena numerada, con ventana de reclamación y tratamiento de dominios genéricos y filiales.
5. **Árbol de reglas**: tabla con prioridad, condición, destino y motivo, incluida la regla de captura final.
6. **Reparto rotatorio**: variante elegida, grupos de rotación, cupos y reglas de la cola.
7. **Plazos de primer contacto** por tipo de entrada, con qué cuenta como atendido.
8. **Protocolo de no respuesta**: niveles de escalado con plazo, destinatario y qué se registra.
9. **Campos que hace falta tener**: los que usa el árbol, con su lista de valores, y cuáles hay que normalizar antes.
10. **Banco de pruebas**: la tabla de 20 a 30 leads con regla disparada, destino esperado y propietario actual.
11. **Mantenimiento y supuestos**: quién mantiene las reglas y cada decisión tomada sin dato.

## Reglas

- No configures ni simules cambios en el CRM. Esta skill entrega el diseño; la ejecución la hace una persona.
- No inventes nombres de menús, funciones ni límites de HubSpot, Salesforce, Pipedrive ni de ninguna herramienta de enrutamiento. Cuando algo dependa de la plataforma, escríbelo como regla de negocio y pide que se compruebe en su documentación.
- No inventes volúmenes, capacidades, tiempos de respuesta ni tasas. Lo que no salga del export o del equipo va marcado como "[supuesto]", con el dato que haría falta para confirmarlo.
- No uses un campo como condición si no está relleno y normalizado. Primero se arregla el dato, y se dice así.
- No dejes ninguna rama sin destino ni ningún lead sin dueño, tampoco los descartados.
- No propongas un plazo de primer contacto que no cuadre con la capacidad y el volumen reales. Enseña la cuenta.
- No cambies la política comercial por tu cuenta. Si una regla toca cuentas con dueño, territorios o comisiones, márcala como decisión del manager.
- No prometas que el nuevo reparto subirá la conversión. Di qué deja de perderse y qué pasa a poder medirse.
- Si el reparto deja a alguien muy por encima o por debajo del resto, enséñalo con los números en vez de repartir a ojo.
