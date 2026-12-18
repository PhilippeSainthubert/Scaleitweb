---
name: copy-emails-cuentas-objetivo
description: Convierte una lista corta de cuentas objetivo B2B, con varias personas por cuenta y las señales que ha encontrado el equipo, en emails coordinados dentro de cada empresa. Fija una sola hipótesis por cuenta, reparte el ángulo y la petición según el papel de cada contacto, ordena los envíos para que la misma empresa no reciba cinco copias con el cargo cambiado y entrega las variables de cuenta y de contacto, más el CSV para cargar en la plataforma de envío o en el CRM. Úsala cuando pidan emails personalizados para cuentas clave, escribir a varias personas de la misma empresa, copy para una campaña ABM por email, coordinar mensajes al comité de compra o preparar las variables de una campaña a cuentas objetivo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/copy-emails-cuentas-objetivo
---

# Emails para una lista de cuentas objetivo

Esta skill entrega, para cada cuenta de una lista corta, los emails a dos, tres o cuatro personas de esa empresa contando la misma historia desde ángulos distintos, con un esquema común, el orden de envío y las variables listas para cargar. No investiga las cuentas, no escribe aperturas sueltas para listas largas de un contacto por empresa ni diseña los seguimientos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de escribir:

1. La lista de cuentas, entre 3 y 15, y por cada una de 2 a 4 contactos con nombre, cargo y email.
2. Las notas de investigación por cuenta: qué se ha encontrado, de dónde sale (URL o fuente) y de cuándo es. Si hay notas por contacto (un post, una entrevista), también.
3. Qué vende la empresa y a quién, en una frase.
4. El objetivo de la campaña: qué tiene que pasar en cada cuenta (una reunión con el decisor, una conversación de diagnóstico, que alguien derive).
5. Las pruebas que se pueden citar: casos, clientes nombrables, cifras autorizadas. Si no hay ninguna, se dice.
6. Idioma, tratamiento (tú o usted) y la plataforma o CRM donde se cargará.

Opcional y útil: relación previa con alguna cuenta, comercial responsable de cada una, campos del CRM que ya existan y palabras que la marca no usa.

Si casi todas las cuentas tienen un solo contacto, dilo: esto es un email individual por prospecto, no una campaña coordinada, y esta skill no aporta nada sobre eso. Si faltan las notas de investigación, no escribas: devuelve qué buscar por cuenta. Si falta la plataforma, usa la sintaxis `{{variable}}` y avisa de que el usuario debe comprobar cómo la escribe su herramienta. Si no hay pruebas autorizadas, el bloque de prueba se queda fuera.

## Proceso

### Paso 1. Una hipótesis por cuenta

Antes de pensar en personas, escribe para cada cuenta una frase con tres partes: el hecho (con fuente y fecha), lo que suele implicar para una empresa así y por qué tiene sentido hablar ahora.

- Si no hay un hecho propio de la empresa, la cuenta no entra en la campaña: pasa a pendiente con qué buscar. Sector, tamaño o tecnología sirven para elegir ángulo, no para sostener una campaña a varias personas.
- Si el hecho tiene más de seis meses, no lo presentes como novedad: úsalo como contexto o descártalo.
- Una sola hipótesis por cuenta. Si el director financiero oye una historia y el de operaciones otra, cuando hablen entre ellos ninguna de las dos se sostiene.

Error típico: tomar "están creciendo" o "empresa innovadora" por un hecho. Es un adjetivo.

### Paso 2. Papel de cada contacto

Asigna a cada persona un papel en la compra, según su cargo y lo que digan las notas:

- **Decisor**: firma o aprueba el presupuesto. Le importa el coste de no hacer nada y el riesgo.
- **Dueño del problema**: lo sufre en el día a día. Le importa cómo cambia su trabajo.
- **Evaluador**: técnico, compras o finanzas. Le importan requisitos, integración y condiciones.
- **Conector**: no decide, pero sabe quién lo hace y puede derivar.

Para cada papel, decide qué parte de la hipótesis le toca y qué se le pide. La petición cambia por papel: al decisor, una conversación corta; al dueño del problema, una pregunta de diagnóstico que pueda contestar en una línea; al conector, a quién debería escribir.

Si dos contactos tienen el mismo papel, escribe solo al que mejor encaje y deja al otro como alternativa. Si no puedes deducir el papel de un cargo, márcalo como suposición y pregunta.

### Paso 3. Esquema común

Todos los emails de la campaña comparten estructura:

1. **Asunto**: corto, sin mayúsculas de reclamo ni exclamaciones.
2. **Apertura**: el hecho de la cuenta, en una frase. Igual para todos los contactos de esa empresa.
3. **Puente**: lo que ese hecho implica para alguien con ese papel, formulado como hipótesis o pregunta. Cambia por contacto.
4. **Propuesta y prueba**: qué haces y para quién. Fija por segmento.
5. **Petición**: una sola, elegida de la lista cerrada de peticiones por papel.
6. **Firma**: fija.

No más de tres bloques variables por email y longitud entre 60 y 120 palabras, salvo que el usuario marque otra. Si todo cambia en cada email, no hay plantilla y no se podrá saber qué parte funcionó.

### Paso 4. Variables en dos niveles

Separa las variables según de dónde salen:

- **De cuenta**: empresa, apertura de la cuenta, prueba elegida. Se escriben una vez y se repiten idénticas en todas las filas de esa empresa.
- **De contacto**: nombre, puente por papel, petición.

Para cada una indica nombre en minúsculas y sin espacios (`apertura_cuenta`, `puente_rol`), qué contiene, longitud máxima, un valor de respaldo que funcione como frase completa y un ejemplo de la lista.

Comprueba que cada variable encaja en la frase sin tocar nada alrededor: mayúscula inicial, artículo ("en {{empresa}}" falla si el nombre lleva "Grupo"), género, número y puntuación. Si van a guardarse en el CRM, indica el campo que haría falta y avisa de que el usuario compruebe el límite de caracteres de su herramienta.

### Paso 5. Orden de envío y mención cruzada

Decide quién recibe primero en cada cuenta. Por defecto, el dueño del problema: es quien antes reconoce la hipótesis y su respuesta da material para escribir al decisor. En empresas pequeñas, donde decisor y dueño del problema son casi la misma persona, empieza por el decisor. El conector va al final, o solo si los demás no contestan.

Deja una separación entre contactos de la misma cuenta; el número de días lo fija el usuario según su ritmo. Escribe la regla de parada: si alguien de la cuenta responde, se paran los envíos pendientes de esa empresa. Avisa de que el usuario compruebe si su plataforma puede pararlos por empresa o si hay que hacerlo a mano.

Mencionar en un email que también has escrito a un compañero solo si es verdad y aporta algo. Nunca cites lo que respondió otra persona sin su permiso.

### Paso 6. Calibra con una cuenta entera

Escribe primero todos los emails de una cuenta con buena señal, montados y en orden de envío, y pide visto bueno sobre tono, longitud y nivel de confianza del puente. Si el usuario no puede revisar, sigue y deja escrito en el resumen qué decisiones tomaste.

### Paso 7. Control de calidad

- **Lectura por cuenta**: lee seguidos todos los emails de una empresa como si fueras su equipo reenviándoselos. Misma hipótesis, ningún dato contradictorio, ninguno que parezca copia del otro con el cargo cambiado.
- **Prueba del cambio de nombre**: sustituye la empresa por otra del sector. Si la apertura sigue teniendo sentido, no está personalizada.
- **Verificabilidad**: cada dato de la apertura tiene fuente y fecha.
- **Una sola petición** y ningún enlace que no haga falta.

### Paso 8. Prepara la carga

Monta el CSV con una fila por contacto, agrupado por cuenta, con columnas `id_cuenta`, `orden_envio` y `papel` además de las variables. Comprueba que las variables de cuenta son idénticas en todas las filas de la misma empresa. Encierra entre comillas dobles los valores con comas y quita saltos de línea dentro de las celdas.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Resumen**, en cinco líneas como máximo: cuentas que entran y que quedan fuera, contactos por papel, avisos sobre la investigación y decisiones tomadas sin confirmar.
2. **Hipótesis por cuenta**: tabla con cuenta, hecho, fuente, fecha, implicación y suposiciones.
3. **Plantilla** con las variables marcadas y la lista cerrada de peticiones por papel.
4. **Diccionario de variables**: tabla con variable, nivel (cuenta o contacto), qué contiene, longitud máxima, respaldo y ejemplo.
5. **Tabla por contacto**: cuenta, contacto, cargo, papel, orden de envío, puente, petición y suposiciones marcadas.
6. **Emails montados**, agrupados por cuenta y en orden de envío, con el asunto encima.
7. **CSV para cargar**, en un bloque de código.
8. **Pendiente**: cuentas sin hecho propio, papeles sin cubrir, datos sin verificar y qué buscar.

## Reglas

- No inventes señales, cifras, clientes, cargos ni noticias. Si no está en las notas, no está en el email.
- No presentes una inferencia como hecho. Toda suposición va como pregunta o hipótesis en el email y con la marca "(suposición)" en las tablas.
- No cuentes hipótesis distintas a personas de la misma empresa.
- No uses pruebas que el usuario no haya autorizado ni nombres de clientes que no haya dado.
- No prometas resultados en el email ni en el resumen.
- No adivines la sintaxis de variables de una plataforma: usa `{{variable}}` y pide que se compruebe.
- No escribas a más de cuatro personas de una misma cuenta en la misma tanda.
