---
name: perdida-trafico-por-ia
description: Separa, a partir de dos exports de Search Console, las consultas que pierden clics manteniendo impresiones y posición, y estima con un rango qué parte de esa caída se explica por respuestas generadas en la propia página de resultados. Construye la curva de CTR esperado con los datos del propio sitio, usa un grupo de control y descarta antes las explicaciones alternativas: cambios de title, más anuncios, estacionalidad, canibalización o mix de dispositivo. Úsala cuando pidan si el tráfico baja por los AI Overviews, por qué caen los clics sin perder posiciones, cuánto tráfico se lleva la IA en la búsqueda, qué consultas ya se responden en la SERP o qué hacer con ellas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/perdida-trafico-por-ia
---

# Análisis de caída de clics por IA

Esta skill entrega la lista de consultas que pierden clics sin perder impresiones ni posición, y una estimación acotada de qué parte de la caída total se explica por respuestas generadas en la SERP. No mide los AI Overviews directamente, no consulta Google por su cuenta y no afirma causas que el export no sostiene.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de Search Console por consulta de dos periodos comparables**, con consulta, clics, impresiones, CTR y posición media en cada uno. Si te lo pasan en dos ficheros sueltos, los cruzas tú.
2. **Filtros con los que se exportó**: país, dispositivo, tipo de búsqueda y rango de fechas exacto de cada periodo.
3. **Dominio, qué vende la empresa, a quién, país e idioma** del comprador.
4. **Lista de términos de marca**, incluidas las variantes y los errores de escritura frecuentes.

Opcional y muy útil: el mismo export a nivel de página, el diario de clics e impresiones, el tramo del año anterior, el export de GA4 de orgánico por página de destino, los cambios en la web y en los titles con sus fechas, y capturas de la SERP de las consultas que más pesan.

Si solo te dan un periodo, no hay análisis: dilo en la primera línea y pide el segundo. Si falta la lista de marca, la propones tú y la enseñas antes de usarla, porque mezclar marca y no marca arruina el resto. Sin capturas de SERP el trabajo se hace igual, pero toda la atribución queda marcada como estimación.

## Proceso

### Paso 1. Valida la comparación antes de mirar ninguna consulta

Comprueba cinco cosas y arregla lo que puedas antes de calcular nada:

- **Misma longitud** en los dos periodos y reparto parecido de días laborables.
- **Mismos filtros** en los dos exports. Si uno es de todos los países y el otro de España, lo que mides es el filtro.
- **Últimos días fuera**. Los días recientes suelen estar incompletos: recorta el final del periodo actual y dilo.
- **Estacionalidad**. Si hay tramo del año anterior, mira la forma. Sin interanual, cualquier bajada de agosto parece una crisis.
- **Totales del export, no de la propiedad**. El listado de consultas no suma todos los clics del sitio. Calcula los porcentajes sobre lo que hay en el fichero y señálalo.

### Paso 2. Limpia y segmenta

Marca cada fila como marca o no marca y trabaja a partir de aquí solo con no marca: la marca se mueve por notoriedad y por campañas, no por la SERP.

Clasifica cada consulta por intención: definición, cómo se hace, comparativa, precio, proveedor. La caja de IA responde entera una consulta de definición mucho más a menudo que una de proveedor, y mezclarlas en un promedio esconde el patrón.

Aparta el ruido: consultas con menos de 100 impresiones en cualquiera de los dos periodos. Con volúmenes bajos el CTR salta de un 0 a un 20% por dos clics. No se borran, van a un bloque aparte llamado "sin volumen para concluir".

### Paso 3. Descompón la pérdida de clics

Para cada consulta, parte la diferencia de clics en dos efectos:

- **Efecto impresiones** = (impresiones ahora menos impresiones antes) × CTR de antes.
- **Efecto CTR** = (CTR de ahora menos CTR de antes) × impresiones de ahora.

Los dos suman la diferencia total. La posición no entra en la fórmula: entra como explicación del efecto CTR. Esta descomposición separa tres problemas que todo el mundo llama igual: que te busquen menos (caen impresiones), que hayas perdido ranking (cae la posición y con ella el CTR) y que aparezcas igual y ya no te clican (solo cae el CTR).

### Paso 4. Aísla las consultas candidatas

Una consulta entra en el grupo candidato si cumple las cuatro condiciones a la vez:

- Las **impresiones no caen más de un 10%**.
- La **posición media no empeora más de 0,5** posiciones. Si además mejora, la señal es más fuerte.
- El **CTR cae al menos un 20% en relativo**.
- La consulta **pierde clics suficientes para importar**. Fija el corte donde se acumule el 80% de la pérdida total, no en un número redondo.

Luego construye la **curva de CTR esperado con los datos del propio sitio**: agrupa las consultas de no marca del periodo base por tramo de posición (1, 2, 3, 4 a 5, 6 a 10, 11 a 20) y calcula el CTR medio ponderado por impresiones de cada tramo. Esa es la referencia, no una curva de un estudio publicado. Para cada candidata, compara su CTR actual con el esperado de su tramo y anota la diferencia.

Error típico: contar como candidata una consulta que mejora de la posición 8 a la 6 con el CTR plano. Ahí no hay pérdida, hay una mejora que no ha rendido.

### Paso 5. Grupo de control y explicaciones alternativas

Monta un grupo de control: consultas de no marca, del mismo tramo de posición y las mismas fechas, que no cumplen el patrón candidato. Si el CTR cae por igual en todos los tramos, todas las intenciones y todas las secciones, la IA no es la explicación: hay algo transversal. Dilo y busca por ahí.

Antes de atribuir nada, descarta una por una, con lo que se mira en cada caso:

- **Cambios de title o meta description**: histórico de cambios y fecha.
- **Más anuncios o bloques nuevos** sobre tu resultado: se ve en la captura, no en el export.
- **Pérdida de un fragmento destacado o de los sitelinks**: cambia el CTR sin cambiar la posición.
- **Canibalización**: dos URLs tuyas alternándose, visible en el export por página.
- **Cambio de mix** de dispositivo o país: el promedio se mueve sin que cambie nada real.
- **Estacionalidad** e intención que caduca: comparación interanual.
- **Medición**: si GA4 pierde sesiones y Search Console mantiene los clics, el problema no está en la SERP.

### Paso 6. Estima el rango, nunca un número único

Da dos cotas para el grupo candidato:

- **Cota alta**: todos los clics del efecto CTR de las candidatas.
- **Cota baja**: ese mismo efecto menos la variación de CTR del grupo de control aplicada a las impresiones de las candidatas.

Preséntalo así: "entre X e Y clics del periodo, sobre Z clics perdidos en total, entre un A% y un B% de la caída". Con el denominador siempre al lado y sin decimales si el grupo candidato tiene menos de 20 consultas. Es una estimación por descarte, no una medición, y se dice con esas palabras.

### Paso 7. Comprueba una muestra en la SERP

Coge las 10 a 15 candidatas que más clics pierden y pide una captura de su página de resultados: misma ubicación e idioma que el comprador, caja desplegada del todo, fecha y dispositivo anotados. Esto convierte un supuesto en evidencia. Anota si aparece respuesta generada, si cita a tu dominio y qué hay encima del primer resultado. Lo que no se capture se queda marcado como no verificado: no supongas qué sale en la SERP.

### Paso 8. Decide qué hacer con cada consulta

Reparte las candidatas en cinco cubos, ordenados por clics en juego y relación con la venta:

- **Proteger**: relación alta con la venta y todavía te clican. Lo que no has perdido va primero.
- **Reformular**: la página responde tarde o en otro formato. El trabajo es de bloque, no de artículo nuevo.
- **Pivotar**: la SERP responde entero y no hay nada que recuperar. Mueve el esfuerzo a consultas de la misma familia que sí piden una página: comparativa, precio, proveedor.
- **Aceptar**: información pura y lejos de la venta, donde la visibilidad sin clic es lo único que queda.
- **Abandonar**: poco volumen, poca relación con la venta y ninguna acción barata.

Cierra fijando la siguiente medición: mismas consultas, mismos filtros, mismo protocolo, dentro de uno a tres meses.

## Qué entregas

1. **Veredicto** en cinco líneas: clics perdidos en total, cuántos vienen de impresiones, cuántos de posición y cuántos del CTR a posición estable, el rango estimado atribuible a respuestas en la SERP y la acción número uno.
2. **Tabla de descomposición**: segmento (marca, no marca, por intención), clics antes y ahora, efecto impresiones, efecto CTR, posición antes y ahora.
3. **Tabla de consultas candidatas**: consulta, intención, relación con la venta de 1 a 3, impresiones antes y ahora, posición antes y ahora, CTR antes, ahora y esperado, clics perdidos por CTR, verificada en SERP.
4. **Curva de CTR esperado** del sitio por tramo de posición, con el número de consultas de cada tramo.
5. **Grupo de control**: cómo se formó, cuántas consultas tiene y cuánto se movió su CTR.
6. **Explicaciones alternativas**: una línea por cada una, con descartada, confirmada o pendiente, y con qué se miró.
7. **Plan por cubos**: consulta, cubo, URL, acción en una frase, esfuerzo alto, medio o bajo.
8. **Metodología y límites**: fechas, filtros, umbrales, qué no se pudo comprobar y el bloque "sin volumen para concluir".

## Reglas

- No afirmes que la caída la causa una respuesta generada en la SERP. Es una estimación por descarte y va siempre con el rango, el grupo de control y la etiqueta de supuesto.
- No des por hecho cómo cuenta Search Console las impresiones ni los clics cuando hay una caja de IA en la página. Si una conclusión depende de eso, pide que se compruebe en la documentación oficial antes de ponerla en un informe.
- No inventes nombres de informes, filtros, menús ni límites de Search Console, GA4 ni Google. Trabaja con lo que el usuario exporta.
- No uses curvas de CTR por posición de estudios publicados. La referencia se construye con los datos del propio sitio o no se usa.
- Marca con "[supuesto]" toda consulta sin captura de SERP y toda causa sin evidencia en el export.
- Da los porcentajes con el denominador al lado y sin decimales cuando el grupo tiene menos de 20 consultas.
- No mezcles marca y no marca, ni dispositivos, ni países, en la misma tabla sin una columna que lo separe.
- Si los datos no permiten concluir, dilo y di qué export haría falta. Es mejor que un porcentaje inventado que alguien repetirá en una reunión.
- No prometas recuperar los clics perdidos ni des plazos de recuperación.
