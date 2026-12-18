---
title: "Revisar el SLA entre marketing y ventas con datos: skill para IA"
description: "Skill que revisa el SLA entre marketing y ventas con tus datos: cumplimiento de plazos, veredicto de cada queja, devoluciones y cifras de la nueva versión."
nombre: "Revisión del acuerdo de servicio entre marketing y ventas"
tema: crm
pubDate: 2026-12-18
necesita:
  - "El acuerdo vigente, aunque sean notas"
  - "Export de leads de 3 a 6 meses con fechas de contacto"
  - "Quejas literales de marketing y de ventas"
  - "Tamaño, horario y capacidad del equipo comercial"
entrega: "El cumplimiento medido de cada compromiso, el veredicto de cada queja, la auditoría de devoluciones y la propuesta de la siguiente versión del acuerdo con la plantilla de revisión mensual."
herramientas: ["Datos de leads", "Tiempos de respuesta", "CRM"]
preguntas:
  - p: "¿Cómo se mide si se cumple el SLA entre marketing y ventas?"
    r: "Convirtiendo cada compromiso en una métrica con su fórmula y su campo del CRM, y calculándola sobre el export de leads: porcentaje contactado dentro del plazo, intentos frente al mínimo, aceptación frente a lo prometido. Lo que no tiene métrica se marca como no medible y se reescribe."
  - p: "¿Qué hago si el plazo de respuesta del acuerdo no lo cumple nadie?"
    r: "Mirar primero si el volumen cabe en la capacidad del equipo y si el retraso está en el enrutamiento o en el comercial. La skill propone un plazo alcanzable partiendo de cómo se responde hoy y fija la fecha en la que se endurece."
  - p: "¿En qué se diferencia de la skill de definir MQL, SAL y SQL?"
    r: "Aquella escribe las definiciones de cada estado, los motivos de devolución y el SLA en los dos sentidos. Esta parte de un acuerdo ya en marcha y lo revisa con datos: mide el cumplimiento, da veredicto a las quejas, audita las devoluciones hechas y propone las cifras de la siguiente versión."
  - p: "¿Sirve si el CRM no registra bien las llamadas?"
    r: "Sí, pero lo dice al principio. Si muchos leads no tienen registrado el primer intento, las cifras de tiempo salen como provisionales y el primer cambio propuesto pasa a ser registrar cada contacto."
---

Esta skill revisa con datos el acuerdo de servicio que ya tenéis entre marketing y ventas: mide cuánto se cumple cada compromiso, qué quejas de los dos equipos sostienen los números y qué cifras hay que cambiar en la siguiente versión. No escribe el SLA desde cero: parte del que existe, aunque sean unas notas, y lo contrasta con el export de leads del CRM.

Compensa cuando hay un acuerdo firmado hace meses que nadie mira, cuando marketing dice que las demos se llaman tarde y ventas dice que los leads no valen, o cuando la reunión mensual se va en discutir de quién es cada número.

## Para qué sirve

El problema habitual no es que falte un acuerdo, es que el que existe no se puede medir. "Ventas contactará los leads con rapidez" y "marketing enviará leads de calidad" son frases que cada equipo interpreta a su favor. Cuando los resultados no llegan, cada uno saca su versión y no hay un número que la resuelva.

Revisado a mano, se suele mirar la media del tiempo de respuesta, que esconde los leads que nadie toca, o se aceptan las devoluciones sin abrir ninguna. Con un prompt suelto sale una lista de recomendaciones genéricas sin cifra detrás. Y casi nunca alguien comprueba lo básico: si el CRM registra de verdad cuándo se llama a cada lead, o si la hora que aparece es la de una tarea automática.

También es frecuente confundir problemas. Una fuente que convierte poco puede tener leads malos o puede estar contactándose tarde, y endurecer el filtro de calidad no arregla lo segundo.

## Cómo trabaja

Empieza por traducir el acuerdo a métricas: cada compromiso recibe su fórmula y el campo del CRM del que sale, y los que no se pueden medir quedan señalados con una redacción alternativa. Después comprueba si el export sirve: qué parte de los leads tiene registrado el primer intento, qué actividades son automáticas y hay que excluir, y si el reloj debe empezar en la creación del lead o en su asignación.

Con eso calcula la línea base y el cumplimiento por fuente y por persona: mediana y percentil 90 del tiempo hasta el primer intento, porcentaje dentro de plazo, leads sin ningún contacto, intentos y aceptación. Contrasta cada queja y le da un veredicto con su cifra: confirmada, contradicha o no comprobable. Revisa las devoluciones para ver si el motivo tenía prueba y si se respetaron intentos y plazos, y compara el volumen con la capacidad del equipo.

Solo al final propone cambios, cada uno con el dato que lo justifica y preferiblemente uno por métrica, para que en la revisión siguiente se pueda leer su efecto. Ese orden evita lo más común: cambiar plazos sin saber si el fallo era del comercial, del enrutamiento o de la capacidad.

Si todavía no tenéis claro qué es un MQL o un SQL ni existe acuerdo escrito, empieza por la skill para [definir MQL, SAL y SQL](/skills/definicion-mql-sql-sal), que escribe estados, devoluciones y SLA. Esta viene después, cuando el acuerdo ya lleva un tiempo funcionando.

## Un ejemplo

```text
Usa la skill de revisión del acuerdo entre marketing y ventas.

Vendemos un software de control horario a empresas de 50 a
500 empleados. Tres comerciales hacen el primer contacto, de
9 a 18, y cada uno dice poder trabajar unos 25 leads nuevos
a la semana.

Adjunto el acuerdo que firmamos hace un año y el export de
leads de los últimos cinco meses con creación, fuente, dueño,
primer intento registrado, número de intentos y resultado.

Ventas dice: "los de los webinars no saben quiénes somos" y
"nos llegan sin teléfono". Marketing dice: "las demos se
llaman a los tres días" y "nunca sabemos por qué se descarta
un lead".
```

Lo que devuelve es un diagnóstico corto, el mapa de compromisos con los que no se pueden medir, la tabla de cumplimiento con el número de leads detrás de cada cifra, la tabla de quejas con su veredicto, la auditoría de devoluciones por motivo, la propuesta de la siguiente versión con el dato que justifica cada cambio, la plantilla de la revisión mensual y la lista de cifras provisionales con el dato que las confirmaría.

## Cuándo no usarla

Si no hay ningún acuerdo, la skill solo puede darte un diagnóstico: primero hay que escribirlo. Si lo que falla es el reparto de leads entre comerciales, la asignación por zona o qué pasa cuando alguien está de vacaciones, el trabajo son las [reglas de enrutamiento y reparto de leads](/skills/reglas-enrutamiento-leads). Si quieres ordenar la cola puntuando cada lead, eso es lead scoring.

Tampoco sustituye la conversación entre los dos equipos. La skill deja los números y las discrepancias por escrito, pero la nueva versión vale cuando la aceptan las personas que tienen que cumplirla. Y si no hay datos de contacto fiables, la primera revisión servirá sobre todo para empezar a medir. Para decidir qué métricas comerciales seguir más allá del acuerdo, mira [qué KPIs de ventas B2B importan](/blog/kpis-ventas-b2b).
