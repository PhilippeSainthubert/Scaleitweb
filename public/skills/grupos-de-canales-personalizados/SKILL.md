---
name: grupos-de-canales-personalizados
description: Convierte un export de adquisición (origen, medio, campaña y sesiones) en una agrupación de canales propia para empresas B2B. Decide qué canales merecen fila propia, escribe las condiciones exactas de cada regla y su orden, las prueba en seco sobre el export para ver cuántas sesiones caen en cada canal y cuántas quedan sin capturar, y entrega la guía para leer el informe resultante sin sacar conclusiones falsas. Úsala cuando pidan grupos de canales personalizados en GA4, una agrupación de canales propia, separar el tráfico de pago por fase, distinguir el email de marketing del outbound comercial, sacar partners o boletines patrocinados del saco de referencia, o cuando el grupo de canales predeterminado no refleje cómo se trabaja de verdad.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/grupos-de-canales-personalizados
---

# Grupos de canales personalizados

Esta skill entrega una agrupación de canales hecha a medida del negocio: qué canales existen, con qué condición exacta se define cada uno, en qué orden van y cómo se lee el informe que sale. No arregla el etiquetado roto, no cambia los datos ya recogidos y no toca la cuenta.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El export de adquisición de los últimos 90 días**: origen, medio, campaña y sesiones, con la fila cruda de cada combinación, incluidas las de directo y sin asignar. Si puedes traer también eventos clave o leads por fila, mucho mejor.
2. **Los canales y plataformas en los que se invierte de verdad**, y quién monta los enlaces de cada uno (equipo, agencia, partner, comerciales, herramienta de email).
3. **Qué decisiones se toman mirando el informe de adquisición**, quién lo lee y cada cuánto.
4. **Qué vende la empresa y qué cuenta como lead o conversión**, en dos frases.
5. **Si hay una convención de UTM escrita** y si se cumple en la práctica.

Opcional y muy útil: el gasto por plataforma del periodo, los leads u oportunidades por canal del CRM, el export por grupo de canal predeterminado para comparar, la lista de dominios de partners, boletines y comunidades, y los nombres de campañas de ABM, retargeting o marca.

Si no hay export, no diseñes la agrupación a ciegas: explica en un mensaje corto qué informe hace falta y espera. Si al mirar los datos ves el etiquetado roto (el mismo canal repartido en varias filas, medios con nombre de plataforma, más del 10 por ciento sin asignar), dilo antes de seguir: una agrupación montada sobre datos sucios solo ordena el desorden en cajas nuevas. Puedes proponer la taxonomía igualmente, marcando que las cifras no son fiables hasta limpiar el etiquetado.

## Proceso

### Paso 1. Una decisión por canal

Antes de escribir ninguna condición, lista las decisiones que se toman mirando adquisición: dónde se sube o se baja presupuesto, si el contenido trae negocio, si los partners aportan algo, si el trabajo de los comerciales genera visitas al sitio.

Para cada canal candidato escribe la frase "si este canal sube o baja, hacemos X". Si no puedes escribirla, no es un canal: es una fila de curiosidad y resta claridad al informe.

Dos criterios para que un canal se sostenga: que tenga una decisión asociada y que mueva volumen suficiente para que un cambio se note, en vez de ser ruido de una semana. Como referencia de partida, un canal propio por debajo del 2 por ciento de las sesiones del periodo y sin leads rara vez aguanta, salvo que sea estratégico y esté arrancando (ahí se mantiene aparte a propósito, y se dice).

El número razonable suele estar entre 8 y 12 canales. Por debajo de 6 no estás separando nada; por encima de 15, nadie lee la tabla entera.

Error típico: coger el grupo predeterminado y añadirle tres canales al final. Lo que suele hacer falta es al revés, fusionar lo que no decide nada y partir lo que sí.

### Paso 2. Inventario de lo que existe

Monta la tabla de pares de origen y medio con sesiones y porcentaje acumulado, y marca la línea del 95 por ciento. Lo que queda por debajo es cola larga: entra en reglas generales, no en canales propios.

Para cada par con volumen apunta dos cosas: en qué canal cae hoy y en cuál debería caer. Con eso salen tres listas: los que caen bien, los que caen en un canal demasiado amplio (el caso habitual: todo el email junto, todo el social junto, partners dentro de referencia) y los que caen en directo, referencia o sin asignar.

Esa tercera lista es la que decide si se puede seguir. Si lo mal clasificado es sobre todo falta de etiquetado, ninguna regla lo arregla.

### Paso 3. Diseña la taxonomía por capas

Trabaja por capas y quédate solo con lo que exista de verdad en el export:

- **Pago por intención o fase**: búsqueda de pago de marca contra genérica, social de pago de captación contra retargeting, campañas de ABM.
- **Orgánico**: buscadores, asistentes de IA si llegan identificables como referencia, vídeo, perfiles de empresa y publicaciones de empleados si se distinguen.
- **Medios propios**: email de marketing, emails de producto o de ciclo de vida, outbound comercial (lo mandan personas, se gestiona con otro equipo y otro criterio), notificaciones.
- **Prescripción de terceros**: partners e integraciones, boletines patrocinados, comunidades y foros, prensa, eventos y webinars.
- **Marca y residuo**: directo, búsqueda de marca y sin asignar, que se deja a la vista porque funciona como indicador de calidad del etiquetado.

Regla de partición: parte un canal en dos solo si las dos mitades se gestionan por separado, es decir, si tienen presupuesto, responsable o mensaje distinto. Marca contra genérica en búsqueda de pago casi siempre lo cumple. Separar formatos de una misma plataforma casi nunca: eso es un informe de creatividades, no un canal.

Pon a cada canal el nombre que el equipo usa en las reuniones, no el de la plataforma.

### Paso 4. Condiciones exactas y orden

Para cada canal escribe la condición completa: campo, operador, valor y cómo se combinan las partes. Criterios:

- **La primera condición que encaja es la que manda.** Ordena de más específica a más general y deja, al final de cada familia, una regla ancha que recoja lo que no encaje.
- **Prioriza el medio** como campo principal, usa el origen para distinguir plataforma y recurre a la campaña solo si la nomenclatura está escrita y se cumple. Una regla que depende de que alguien nombre bien la campaña dura lo que dure la disciplina del equipo.
- **Comprueba solapamientos par a par.** Si dos reglas capturan lo mismo, la de abajo no se ejecuta nunca y tendrás un canal vacío que parecerá un canal muerto.
- **Elige el operador con cuidado**: "contiene" para familias de valores, coincidencia exacta cuando el valor es uno y lo conoces. Con "contiene", verifica que no se cuele un valor más largo que lo incluya.
- Cada regla se documenta con una línea de qué captura y una de qué no debería capturar.

Pide al usuario que compruebe en su propiedad cuántos grupos y canales puede crear, qué operadores tiene disponibles y desde qué fecha se aplican los grupos nuevos a los informes.

### Paso 5. Prueba en seco antes de configurar

Aplica las reglas a mano sobre el export, en una columna nueva, antes de que nadie toque la herramienta. Mide sesiones y porcentaje por canal, pares que no captura ninguna regla y pares que capturan dos.

Señales de que hay que rediseñar:

- Un canal por encima del 40 por ciento que no sea el que esperabas: la regla es demasiado ancha.
- Canales por debajo del 1 por ciento de forma sostenida: fúndelos con su familia.
- Más del 5 por ciento sin capturar: falta una regla o falta etiquetado, y conviene saber cuál de las dos.
- Un canal cuyo volumen cambia al mover el orden: hay solape sin resolver.

### Paso 6. Contraste con el gasto y con los leads

Cruza el reparto con lo que se invierte y, si lo tienes, con leads u oportunidades. Un canal de pago con muchas menos sesiones de las que corresponden a su gasto apunta a etiquetado, no a agrupación. Un canal con muchas sesiones y ningún lead puede ser un canal de descubrimiento, y se lee en informes de asistencia, no de último clic.

### Paso 7. Guía de lectura

Entrega el informe con sus advertencias, porque una agrupación nueva cambia todas las cifras de golpe y lo primero que hace alguien es compararlas con las del mes pasado. Cubre: desde cuándo se aplica y qué pasa con el histórico, por qué no se comparan periodos a caballo de la fecha de cambio sin recalcular, qué modelo y qué ventana de atribución está mirando quien lee, qué significa que el crédito vaya al último canal no directo, qué pregunta responde cada canal y cuál no.

### Paso 8. Mantenimiento

Cierra con una ficha de una página: la tabla de canales y condiciones, quién la mantiene, qué se hace cuando entra una plataforma nueva (primero el valor en la convención de UTM, después la regla), cada cuánto se revisa y un registro de cambios con fecha. Cada cambio de regla parte la serie histórica, así que se anota.

## Qué entregas

1. **Veredicto en cinco líneas**: cuántos canales propones, qué separa que hoy no está separado, qué porcentaje de sesiones cambia de canal [estimado], si el etiquetado aguanta y si habrá comparación con el histórico.
2. **Tabla de canales**: nombre, decisión que informa, orden, condición exacta, pares que captura, sesiones y porcentaje [estimado].
3. **Lista ordenada de reglas**, numerada, con una línea de qué captura y otra de qué no debe capturar.
4. **Tabla de lo no cubierto**: pares sin regla y sesiones en sin asignar, con causa probable y acción.
5. **Antes y después**: reparto con el grupo predeterminado frente al propuesto, con el delta por canal, marcado como estimación.
6. **Guía de lectura**: entre 6 y 10 advertencias concretas para quien abra el informe.
7. **Ficha de mantenimiento** con responsable, criterio de alta de canales y registro de cambios.
8. **Supuestos y pendiente de comprobar**, cada línea con su motivo.

## Reglas

- No inventes filas, sesiones, pares de origen y medio ni porcentajes que no estén en el export. Si falta un dato, pídelo o márcalo como no auditado.
- No inventes nombres de menús, operadores disponibles, límites de canales ni fechas de retroactividad de la herramienta. Describe la condición en términos de campo, operador y valor, y pide al usuario que compruebe en su propiedad qué le deja configurar.
- Marca con "[supuesto]" toda conclusión deducida y con "[estimado]" cualquier cifra calculada por ti sobre el export. El reparto después de aplicar la agrupación va siempre marcado como estimación.
- No propongas un canal que no puedas justificar con una decisión concreta. Si lo mantienes por petición del usuario, dilo y explica qué cuesta.
- No digas que la agrupación nueva arregla el etiquetado ni que recupera tráfico. Reparte lo que ya hay; lo que llegó sin información sigue sin ella.
- No afirmes que los informes históricos se recalculan. Si el usuario quiere comparar con periodos anteriores, el camino es recalcular a mano sobre exports, y se avisa del trabajo que eso supone.
- No toques ni propongas cambiar el grupo de canales predeterminado de pasada: es un cambio de efectos amplios y va avisado aparte, con su riesgo.
- Si al inventariar detectas que tráfico de pago está cayendo en directo, referencia o sin asignar, ponlo lo primero aunque hayan preguntado por la agrupación: ninguna regla arregla eso.
