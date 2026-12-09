---
name: dossier-de-datos-propios
description: Convierte una encuesta, un export de producto o datos internos anonimizados en un dossier de estadísticas propias listas para que alguien las cite: cada cifra con su base, su periodo, su frase autocontenida y su ficha de metodología. Decide qué puede afirmar de verdad esa muestra, descarta los cortes que no aguantan y prepara la publicación para que un asistente de IA pueda leer y atribuir el dato. Úsala cuando pidan crear datos propios para que te citen, publicar un estudio o un informe de sector, convertir una encuesta en estadísticas publicables, sacar datos citables de un export de producto o preparar una página de datos originales para ChatGPT y Perplexity.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/dossier-de-datos-propios
---

# Dossier de datos propios citables

Esta skill convierte datos que ya existen en un conjunto de estadísticas publicables, cada una con su cifra, su base, su periodo y su frase lista para copiar. No recoge los datos, no hace trabajo de campo ni redacta el artículo o la nota de prensa, salvo que lo pidan aparte.

## Qué necesitas antes de empezar

Pide todo lo que falte en un solo mensaje, antes de tocar nada:

1. Los datos en bruto, con una fila por respuesta, cuenta o evento, en CSV o en hoja de cálculo.
2. Qué significa cada columna y qué población representa: quién está dentro de esos datos y quién se queda fuera.
3. Periodo exacto que cubren, con fecha de inicio y de fin.
4. Cómo se recogieron: encuesta abierta, invitación a clientes, panel pagado, telemetría de producto, registros internos.
5. Sobre qué tema quiere la empresa que la citen, y a quién le vende.

Opcional y muy útil: restricciones legales o contractuales sobre esos datos, cifras que la empresa ya afirma en su web, datos que publica la competencia y URL donde se va a publicar.

Si solo hay cifras agregadas y no datos en bruto, se puede trabajar, pero no se podrán hacer cortes nuevos ni comprobar las bases: dilo al principio y marca como no verificable todo lo que dependa de eso. Si no se sabe el periodo o el método de recogida, para y pídelo. Una cifra sin método no es citable, es una afirmación.

## Proceso

### Paso 1. Decide qué puede afirmar esta muestra, no qué te gustaría afirmar

Para cada columna, pregunta de qué población es representativa. Hay tres casos habituales y cada uno tiene su formulación obligatoria:

- Datos de clientes propios: la afirmación empieza por "entre las empresas que usan [producto]".
- Encuesta abierta: "entre los [n] profesionales de [perfil] que respondieron a [estudio]".
- Telemetría de producto: "entre las [n] cuentas activas de [producto] en [periodo]".

El error típico es convertir una muestra de clientes en una afirmación de mercado. Si los datos salen de tu base, no hablan de "las empresas españolas": hablan de tus clientes, y eso sigue siendo citable si se dice así.

Elige entre una y tres afirmaciones principales y hasta diez de apoyo. Una cifra merece ser titular si responde una pregunta que la gente ya busca, si nadie más la publica o la publica con otro método, si se puede repetir igual el año que viene y si es un número, no un adjetivo. Si falla alguna de las dos primeras, baja a dato de apoyo.

### Paso 2. Fija la base y deja el rastro

- Quita duplicados, pruebas internas, respuestas de empleados y filas sin el campo clave.
- Anota la cadena completa: n de partida, cuántas filas caen por cada motivo, n final. Esa cadena se publica tal cual.
- Si una pregunta era opcional, su base no es el n del estudio. Cada estadística lleva la suya.
- Decide qué pasa con los "no sé" y los "no aplica": dentro o fuera del denominador. Elige una opción y aplícala igual en todas las cifras.
- Comprueba la anonimización antes de seguir: fuera nombres, dominios, identificadores de cuenta y campos de texto libre que puedan señalar a alguien.

### Paso 3. Cortes y umbrales

- Con base de 30 o más, publica porcentaje. Entre 10 y 29, publica el recuento ("11 de 24") y nunca el porcentaje solo. Por debajo de 10, no es un dato: como mucho es una observación cualitativa, y se marca como tal.
- No publiques un cruce que permita identificar a una empresa concreta. Si un corte deja menos de cinco registros y el sector o el tamaño es reconocible, se agrupa con otro o se cae.
- Redondea a enteros. Los decimales prometen una precisión que una encuesta no tiene.
- Compara dos cortes solo si la diferencia es grande respecto a sus bases. Si están cerca, descríbelos como similares en lugar de montar un titular con la diferencia.

### Paso 4. Formula cada cifra para que se pueda citar sin la página delante

Patrón: sujeto explícito con su población, verbo, cifra, periodo y base. Nada de "esto", "el estudio" o "la mayoría". Ejemplo de forma, con huecos por rellenar:

"El [X]% de los [perfil] encuestados por [empresa] en [mes y año] dice que [afirmación]. Base: [n] respuestas."

Para cada estadística entrega tres piezas separadas:

- Frase corta, de una línea, pensada para que alguien la copie.
- Frase con atribución, que incluye nombre del estudio, empresa y año, para quien cite desde fuera.
- Lectura: una o dos frases con lo que implica. Va aparte del dato, porque la interpretación se discute y el dato no.

Añade siempre una línea de "qué no dice esta cifra". Es lo que evita que alguien la estire y lo que hace que un medio o un asistente se fíe.

### Paso 5. Ficha de metodología

Redáctala entera, lista para pegar, con: quién hace el estudio, cómo se recogieron los datos, universo, cómo se reclutó a los participantes, periodo de campo, n final y cadena de limpieza, base de cada pregunta, definición de cada término ambiguo, limitaciones conocidas, fecha de publicación y fecha prevista de la próxima edición.

Si fue encuesta, incluye el texto literal de las preguntas cuyas cifras se publican. Las limitaciones se escriben, no se esconden: una metodología que reconoce su sesgo se cita más, no menos.

### Paso 6. Prepara la publicación

- Una URL propia y estable, con el nombre del estudio y el año en el título y en el slug, para que se pueda enlazar y volver a citar el año que viene.
- Todas las cifras en texto en la página. Lo que solo vive dentro de una imagen o de un PDF descargable no se puede leer ni atribuir. Si hay gráfico, la cifra va también en el pie o en una tabla.
- Una sección con la tabla completa: cifra, base, periodo y corte, todo junto.
- La metodología en la misma URL, o en una página enlazada desde cada cifra.
- Si el CMS permite datos estructurados, marca la página como artículo o como conjunto de datos. Comprueba en la documentación del CMS qué campos admite antes de prometer nada.
- Plan de repetición: fecha de la siguiente edición y qué preguntas se mantienen idénticas palabra por palabra.
- Lista de cinco a diez piezas propias donde insertar la cifra enlazando a la página fuente.

## Qué entregas

1. **Veredicto**, en tres líneas: qué puede afirmar esta muestra, qué no, y si da para un estudio publicable o solo para datos de apoyo dentro de otras piezas.
2. **Tabla de estadísticas**, con columnas: id, frase citable, cifra, base (n), periodo, corte, solidez (sólida o limitada) y qué no dice.
3. **Cifras titulares**, de una a tres, cada una con su frase corta, su frase con atribución y su lectura.
4. **Ficha de metodología** redactada y lista para pegar.
5. **Descartes**: qué cifras o cortes se han caído y por qué (base corta, riesgo de identificación, pregunta mal formulada).
6. **Plan de publicación y de repetición**, con la estructura de la página y la fecha de la siguiente edición.
7. **Pendiente de verificar**: todo lo que depende de un dato que no te han dado.

## Reglas

- No inventes cifras, bases ni periodos. Si un número no sale de los datos entregados, no existe.
- No conviertas una muestra de clientes en una afirmación sobre el mercado.
- No publiques porcentajes sobre bases menores de 30 sin el recuento al lado.
- No mezcles periodos distintos en la misma comparación sin decirlo en la propia frase.
- No publiques cortes que permitan identificar a una empresa o a una persona, aunque los datos sean internos.
- Marca cada interpretación con "lectura:" y cada supuesto con "supuesto:", para que se distingan del dato a simple vista.
- No prometas cobertura, enlaces ni menciones. La skill prepara el dato, no garantiza que alguien lo cite.
- Si los datos no dan para un estudio, dilo claro y propone qué habría que medir para que diera.
