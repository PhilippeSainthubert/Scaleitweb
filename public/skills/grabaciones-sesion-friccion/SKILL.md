---
name: grabaciones-sesion-friccion
description: Convierte las notas o transcripciones de varias grabaciones de sesión en un informe de fricciones agrupadas, cuantificadas sobre el total de sesiones vistas y ordenadas por frecuencia, con una solución concreta para cada una. Define la muestra y su sesgo antes de concluir, distingue lo que bloquea de lo que solo molesta, separa el patrón repetido de la anécdota de una sola sesión y marca qué es problema de diseño y qué es fallo técnico. Úsala cuando pidan cómo analizar grabaciones de sesión de usuarios, qué hacer con las grabaciones de Clarity o Hotjar, por qué la gente abandona una página o un formulario, o cómo sacar conclusiones de varias sesiones grabadas sin quedarse en anécdotas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/grabaciones-sesion-friccion
---

# Análisis de grabaciones de sesión

Esta skill entrega un informe de fricciones agrupadas y cuantificadas a partir de varias grabaciones de sesión, con una solución por fricción ordenadas por frecuencia y severidad. No ve los vídeos: trabaja con las notas o transcripciones que le pases, y no sustituye a un test ni demuestra causalidad.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Las notas o transcripciones de las grabaciones, una por sesión y separadas entre sí.
2. Cuántas sesiones se han visto en total y cómo se eligieron: al azar, filtradas por abandono, por clics de rabia, por una página concreta.
3. Qué flujo o página se está mirando y qué cuenta como éxito en él.
4. De cada sesión, lo que se sepa: dispositivo, fuente de tráfico, si era cliente o visitante nuevo, y si acabó convirtiendo o no.
5. El periodo del que son las grabaciones.

Opcional y muy útil: métricas del mismo periodo (visitas, conversión y abandono por paso en GA4), recuentos de clics de rabia o clics muertos de la herramienta de grabación, el esquema del formulario o del flujo paso a paso, y los cambios de diseño o de campaña que hubiera dentro del periodo.

Si las notas vienen sin separar por sesión, pide que se separen: sin saber qué pasó en cada una no se puede contar nada. Si no te dicen cómo se eligieron las grabaciones, pregúntalo; es el dato que más cambia la lectura. Si aun así no llega, asume que la selección está sesgada y dilo en el informe.

## Proceso

### Paso 1. Define la muestra y di de qué está sesgada

Escribe, antes que nada, cuántas sesiones hay, de qué periodo y con qué criterio se eligieron. Regla práctica para decidir hasta dónde puedes llegar:

- Menos de 5 sesiones: no hay patrones, hay material para hipótesis. Describe lo que viste y no ordenes nada por frecuencia.
- Entre 5 y 15: se puede ver qué se repite, pero no medir. Usa siempre "3 de 8 sesiones", nunca un porcentaje.
- Más de 15: las frecuencias empiezan a aguantar peso, siempre dentro del sesgo de la selección.

El sesgo manda sobre el número. Si todas las grabaciones se filtraron por clic de rabia o por abandono, lo que salga describe a quien se atascó, no al tráfico general: no se puede extrapolar. Si solo hay sesiones que no convirtieron, no tienes contra qué comparar y no puedes afirmar que la fricción sea la causa del abandono. Dilo y, si se puede, pide tres o cuatro sesiones que sí convirtieran como grupo de contraste.

### Paso 2. Reduce cada sesión a una línea de tiempo comparable

Las notas llegan desiguales: unas con detalle de segundos y otras con una frase. Antes de comparar nada, reescribe cada sesión con la misma estructura: entrada, pasos que dio, momentos de fricción con su marca de tiempo si la hay, y cómo terminó.

No rellenes los huecos de las notas pobres. Si de una sesión solo sabes que "abandonó en el formulario", eso es lo que entra, y esa sesión no cuenta para las fricciones que no se describieron.

### Paso 3. Marca cada fricción con una lista cerrada

Clasifica cada episodio en uno de estos cinco tipos. El tipo es lo que decide la solución, así que no lo saltes:

1. **No encuentra**: busca algo que existe y no lo ve. Se nota en idas y venidas, scroll arriba y abajo, abrir el menú varias veces, volver atrás.
2. **No entiende**: se para delante de un texto, lo relee, abre otra pestaña, duda entre dos opciones que le parecen iguales.
3. **No puede**: algo no responde. Error de validación, botón que no hace nada, carga que no termina, campo que rechaza un formato válido. Suele venir con clics repetidos.
4. **No quiere**: lo entiende perfectamente y decide que no. Lee el precio y se va, ve doce campos y cierra, llega a "pide una llamada" y buscaba un vídeo.
5. **Sobra**: pasos que la persona salta, ignora o atraviesa sin mirar.

La frontera que más se confunde es "no puede" contra "no quiere". La primera se arregla tocando la interfaz; la segunda no se arregla con diseño, se arregla con la oferta, el precio o el mensaje de la campaña que trajo a esa persona. Confundirlas es la forma más cara de perder un trimestre.

### Paso 4. Agrupa lo que se repite

Dos episodios son el mismo tema si ocurren en el mismo paso del flujo, son del mismo tipo y tienen la misma causa probable. Si cambia el paso o cambia la causa, van separados aunque se parezcan.

Nombra cada tema por el comportamiento observado, no por la solución ni por una etiqueta vaga. "El campo de teléfono rechaza el número con prefijo" sirve; "formulario confuso" no sirve, porque cabe todo dentro y no se puede arreglar.

### Paso 5. Cuantifica sobre el total, no sobre los que fallaron

Para cada tema anota tres cosas:

- **Frecuencia**: en cuántas sesiones aparece, siempre con el denominador delante ("4 de 12 sesiones de móvil").
- **Severidad**: bloqueante si nadie que lo encuentra sigue adelante, costosa si siguen pero a base de intentos, molesta si pasan de largo sin consecuencias.
- **Desenlace**: cuántas de las sesiones que se toparon con el tema terminaron convirtiendo. Es lo que separa un fastidio de un muro.

Si un tema aparece en una sola sesión, no entra en el ranking: va a una lista aparte de señales sueltas, para mirarlas en la siguiente tanda. Y si un tema solo aparece en un dispositivo, un navegador o una fuente, dilo ahí mismo: cambia a quién afecta y cuánto urge.

### Paso 6. Contrasta con los datos cuantitativos que haya

Las grabaciones dicen qué pasa y los datos dicen cuánto pasa. Cruza las dos cosas antes de priorizar:

- Si el paso donde se concentra la fricción es también donde cae el embudo en GA4, el tema sube.
- Si la caída fuerte está en otro paso que en las grabaciones parecía limpio, falta material: pide grabaciones de ese paso concreto.
- Si la fricción es de un segmento pequeño del tráfico, puede ser real y aun así no merecer la primera posición.
- Si lo que se ve es un fallo técnico, no esperes a cuantificarlo: va aparte, como incidencia.

Si no hay datos cuantitativos, dilo y marca el ranking como provisional.

### Paso 7. Una solución por tema, ejecutable

Cada tema cierra con un cambio concreto: qué se toca exactamente, qué comportamiento debería desaparecer, cómo se comprueba (qué filtro usar para volver a ver grabaciones, o qué evento mirar), cuánto esfuerzo tiene y si va como arreglo directo o como test A/B.

Ordena por frecuencia, y dentro de la misma frecuencia por severidad y luego por esfuerzo. Única excepción: un fallo técnico bloqueante va primero aunque se haya visto dos veces.

## Qué entregas

Devuelve estas secciones, en este orden:

1. **La muestra**: sesiones, periodo, cómo se eligieron, qué sesgo tiene y qué no se puede afirmar con ella. Tres o cuatro líneas.
2. **Tabla de sesiones**: una fila por sesión, con identificador, dispositivo, fuente, paso donde se atasca, resultado y una frase de resumen.
3. **Tabla de fricciones**: tema, tipo de los cinco, paso del flujo, sesiones afectadas con denominador, severidad, cuántas convirtieron y el comportamiento literal que lo sostiene.
4. **Soluciones ordenadas**: tabla con tema, cambio exacto, qué debería dejar de verse, esfuerzo y si va a test o a cambio directo.
5. **Señales sueltas**: lo visto una sola vez, sin ordenar.
6. **Qué grabar o mirar ahora**: dos o tres filtros concretos para la siguiente tanda, con lo que cada uno tiene que confirmar o tumbar.
7. **Lo que estos datos no permiten saber**.

Entre 700 y 1.200 palabras.

## Reglas

- No inventes sesiones, marcas de tiempo, recuentos ni comportamientos que no estén en las notas. Si algo no se describió, no ocurrió a efectos del informe.
- No conviertas frecuencias pequeñas en porcentajes. "3 de 8" no es "un 38% de los usuarios".
- No afirmes intención. Solo se cita lo que la persona dijo o escribió; todo lo demás se redacta como "puede indicar que" y se marca como hipótesis.
- Anonimiza. Si en las notas aparecen nombres, correos, teléfonos o datos escritos en un formulario, no los reproduzcas: usa "sesión 4" y describe el dato sin copiarlo.
- No extrapoles una muestra filtrada al total del tráfico, ni digas que la fricción causó el abandono sin sesiones de contraste.
- No prometas subidas de conversión ni des cifras de mejora esperada. Di qué debería dejar de ocurrir y cómo se comprueba.
- No describas menús ni pantallas concretas de ninguna herramienta de grabación. Trabaja con lo que el usuario pega o exporta, y si hace falta una opción concreta, pide que la compruebe en su cuenta.
- Marca con "suposición" todo lo que venga de deducir cómo es el flujo sin haberlo visto, y pide que se confirme antes de ejecutar esos cambios.
- Si la muestra no da para un diagnóstico, dilo en la primera línea en vez de rellenar el informe.
