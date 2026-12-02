---
name: mapa-automatizacion-proceso-marketing
description: Convierte la descripción paso a paso de un proceso manual de marketing o ventas en un mapa de automatización, con el disparador, las acciones, las decisiones escritas como condiciones, los datos que viajan, qué hacer cuando algo falla y qué pasos se quedan en manos de una persona. Clasifica cada paso en regla fija, criterio con modelo de lenguaje o juicio humano, calcula la carga mensual para decidir qué merece la pena, y devuelve el plan por fases para montarlo sin automatizar de golpe. Úsala cuando pidan cómo automatizar un proceso de marketing con IA, mapear un proceso manual antes de montarlo en n8n, Make o Zapier, decidir qué partes de un flujo de ventas se pueden automatizar, o documentar un proceso que hoy vive en la cabeza de alguien.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/mapa-automatizacion-proceso-marketing
---

# Mapa de automatización de un proceso

Esta skill entrega el mapa de un proceso manual de marketing o ventas listo para que alguien lo monte: disparador, acciones, decisiones, datos, qué pasa cuando falla, qué se queda humano y en qué orden se construye. No monta el flujo, no escribe código ni configura ninguna herramienta.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de mapear nada:

1. **El proceso contado paso a paso**, tal como se hace hoy, no como debería hacerse.
2. **Quién hace cada paso y con qué herramienta** (CRM, hoja de cálculo, bandeja de correo, plataforma de anuncios).
3. **Cuánto se tarda en cada paso y cuántas veces al mes se ejecuta**, aunque sea a ojo.
4. **Qué lo pone en marcha hoy**: un formulario, un correo, un día de la semana, que alguien se acuerde.
5. **Qué herramientas hay ya contratadas** y quién tiene permisos para tocarlas.
6. **Qué no se puede automatizar por política**: lo que sale hacia un cliente, lo que toca datos personales, lo que necesita visto bueno.

Opcional y muy útil: un caso real de principio a fin con sus pantallazos o su export, las excepciones conocidas y cuántas veces ha salido mal últimamente.

Si el proceso llega en cuatro líneas, no empieces: pide que lo cuenten como se lo contarían a alguien que entra mañana, incluyendo lo aburrido. Si aun así no hay detalle, reconstruye tú una versión, márcala entera como supuesto y pide que la corrijan antes de seguir.

## Proceso

### Paso 1. Reconstruye el proceso como ocurre

Convierte el relato en pasos numerados. Por cada uno: qué entra, qué hace la persona, qué sale, en qué herramienta y cuánto tarda.

Pregunta de forma explícita por lo que nadie cuenta nunca:

- Las esperas. "Aquí se queda parado hasta que contesta el comercial" es un paso, y suele ser el que más tiempo real consume.
- Las excepciones: cuando no viene el email, cuando el contacto ya estaba en el CRM, cuando son dos personas de la misma empresa.
- Las comprobaciones que la gente hace sin darse cuenta: mirar si la empresa encaja, revisar que el nombre esté bien escrito.

Si un paso contiene un "depende", ahí hay una decisión escondida: sepárala en su propio paso. Y no mapees la versión ordenada del proceso, porque produce un flujo que se rompe el primer día con un caso real.

### Paso 2. Calcula la carga y decide qué merece la pena

Para cada paso: minutos por ejecución multiplicado por ejecuciones al mes. Ordena de mayor a menor.

Criterios para decidir:

- Por debajo de media hora al mes, no automatices salvo que sea fuente habitual de errores o bloquee a otra persona.
- La frecuencia pesa más que la duración. Un paso de dos minutos que se repite 200 veces al mes vale más que uno de noventa minutos que ocurre una vez.
- Un paso rápido con coste de error alto (un importe mal escrito, un envío al contacto equivocado) entra aunque la carga sea baja.
- Un paso que cambia cada semana no entra todavía: primero se estabiliza.

### Paso 3. Clasifica cada paso en tres cubos

- **Regla fija**: mover, copiar, formatear, calcular con una fórmula, crear o actualizar un registro, avisar. Resultado idéntico siempre.
- **Criterio**: clasificar texto libre, resumir, extraer datos de un correo, redactar un borrador, puntuar. Aquí entra un modelo de lenguaje, y entra asumiendo que a veces se equivoca, así que lleva revisión o un umbral de confianza.
- **Persona**: juicio con consecuencias, relación con el cliente, negociación, excepciones y cualquier decisión que alguien tenga que defender luego.

Test rápido: si dos personas del equipo, con las mismas reglas escritas delante, harían exactamente lo mismo, es regla fija. Si harían algo parecido pero no idéntico, es criterio. Si discutirían, es persona.

No pongas un modelo de lenguaje donde basta una condición. Sale más caro, tarda más y deja de ser predecible.

### Paso 4. Define el disparador

Un flujo, un disparador. Elige entre estos tipos, en este orden de preferencia:

1. **Evento**: llega un formulario, cambia un campo, entra un correo, se crea un registro. Es el mejor porque actúa cuando toca.
2. **Programado**: cada hora, cada mañana, los lunes. Cuando no haya evento disponible, y siempre con un filtro que descarte lo ya procesado.
3. **Manual**: un botón o un formulario interno. Vale cuando alguien tiene que decidir que ese caso entra.

Escribe la ficha: qué lo dispara exactamente, con qué frecuencia, qué condición de entrada descarta lo que no toca, y qué ocurre si llegan cincuenta casos a la vez.

Error típico: que una acción del flujo vuelva a cumplir la condición del disparador y se forme un bucle. Mira si algún paso escribe en el mismo sitio que se vigila, y córtalo con una marca de procesado.

### Paso 5. Escribe las decisiones como condiciones

Cada decisión necesita: el dato que se mira, de dónde sale ese dato, la condición exacta, la rama de sí, la rama de no y la rama de "ese dato no está". La tercera es la que todo el mundo olvida y la que revienta el flujo en producción.

Si la condición depende de un umbral que nadie ha fijado nunca (cuántos empleados, qué puntuación, cuántos días sin respuesta), propón uno concreto, márcalo como supuesto y deja dicho que se revisa con datos reales al mes.

### Paso 6. Define los datos y la clave única

Por cada paso que escriba en algún sitio: campo de destino, origen, formato esperado, si es obligatorio y qué hacer si llega vacío o mal.

Fija la clave única con la que se identifica cada caso: email normalizado, dominio de la empresa, identificador del CRM. Sin clave no hay forma de saber si un registro ya existe, y el final es siempre el mismo, duplicados por todas partes.

Y escribe la regla de idempotencia: si el flujo se ejecuta dos veces sobre el mismo caso, el resultado tiene que ser el mismo. Suele resolverse con una marca de procesado que se comprueba al entrar.

### Paso 7. Qué pasa cuando algo falla

Por cada acción, define qué ocurre si la herramienta no responde, si el dato viene en otro formato o si el modelo devuelve algo fuera de lo esperado. Para cada caso, una de tres salidas: reintentar, parar ese caso y seguir con el resto, o mandarlo a una cola de revisión humana.

Tres reglas que no se negocian:

- Nada falla en silencio. Lo que no se ha podido completar acaba en un sitio que alguien mira, con el caso y el motivo.
- Todo deja registro: fecha, caso, rama que tomó, resultado. Sin registro no se puede ni medir ni depurar.
- Los límites de peticiones o de ejecuciones de cada herramienta se consultan en su documentación antes de montar. No los supongas.

### Paso 8. Decide dónde se queda la persona

Tres figuras distintas, y conviene nombrarlas por separado:

- **Aprobación antes de salir**: el flujo prepara y una persona da al botón. Obligatorio mientras no haya histórico para todo lo que llega a un cliente o mueve dinero.
- **Revisión por muestra**: el flujo actúa solo y alguien revisa un porcentaje de casos después. Es el escalón intermedio.
- **Excepciones**: los casos que el flujo aparta porque no encajan, con un responsable y un plazo.

Para cada control, escribe el criterio que permitirá quitarlo: por ejemplo, cincuenta casos seguidos sin corrección, y alguien que se haya hecho dueño de qué cuenta como corrección. Mientras nadie lo mida, el control se queda.

### Paso 9. Elige dónde montarlo y reparte por fases

Para recomendar herramienta, mira cuántos sistemas hay que conectar y si existe conector, si hay alguien dentro que pueda mantenerlo, si hay lógica que un editor visual no va a aguantar y el volumen mensual. Da una recomendación y dos alternativas, con una línea de por qué cada una. Sin precios ni planes, que cambian.

Y reparte en fases, nunca de punta a punta de golpe. Fase 0: el proceso escrito y medido como está hoy, que es la línea base. Fase 1: el tramo más repetitivo y más determinista, con una persona aprobando al final. Fase 2: se amplía hacia los extremos. Fase 3: se quitan controles, uno a uno y con el registro delante.

Cierra con la medición: qué número se mira antes y después (minutos al mes, casos tratados, errores, porcentaje que acaba en revisión) y quién lo mira.

## Qué entregas

1. **Veredicto en cinco líneas**: proceso, carga mensual actual, qué parte es automatizable, qué se queda humano y qué tramo se monta primero.
2. **Tabla del proceso**: número, paso, responsable, herramienta, minutos, veces al mes, carga mensual, clasificación (regla, criterio, persona).
3. **Mapa del flujo** en texto indentado: disparador, acciones en orden, decisiones con sus ramas y paradas humanas marcadas.
4. **Ficha del disparador**: tipo, condición de entrada, frecuencia, qué hace con los picos y cómo se evita el bucle.
5. **Tabla de decisiones**: ID, dato, origen, condición, rama sí, rama no, rama sin dato.
6. **Tabla de datos**: campo, origen, destino, formato, obligatorio, qué hacer si falta. Más la clave única y la regla de idempotencia.
7. **Plan de fallos**: por acción, qué puede fallar, qué se hace, dónde acaba el aviso.
8. **Qué se queda humano**: cada control, su tipo y el criterio para quitarlo.
9. **Dónde montarlo**: recomendación y dos alternativas, una línea cada una.
10. **Plan por fases** con el primer tramo detallado y cómo se mide: línea base, números de después y responsable.
11. **Supuestos y pendiente**: lo que has deducido y lo que hace falta confirmar.

## Reglas

- No inventes pasos que no te hayan contado. Si falta un tramo, lo marcas como hueco y preguntas, no lo rellenas con lo que suele hacerse.
- No inventes conectores, nombres de campos, menús ni límites de n8n, Make, Zapier ni de ningún CRM. Describe lo que el flujo necesita hacer y deja que quien lo monte lo compruebe en la documentación de su herramienta. Tampoco des precios ni planes: cambian.
- No prometas horas ahorradas ni porcentajes de mejora. Entregas la carga actual medida con los datos del usuario, y lo que se espera ganar va dicho como estimación.
- Marca con "[supuesto]" todo umbral, condición o volumen que hayas puesto tú, y deja cada uno con su manera de confirmarlo.
- No automatices un paso cuyas reglas no estén escritas. Si nadie sabe explicar cómo se decide, primero se escribe la regla.
- No propongas un modelo de lenguaje donde basta una condición, ni intentes resolver con reglas algo que es texto libre.
- No propongas que salga nada hacia un cliente sin aprobación humana en la primera versión.
- No entregues un flujo sin su salida de error. Un mapa en el que todo va bien no es un mapa.
- No montes el flujo ni escribas la configuración de la herramienta. La skill termina en el mapa.
