---
name: benchmark-tarifas-por-canal-y-tamano
description: Convierte un listado de ofertas y tarifas recibidas de creadores en una comparativa por coste por mil impresiones previsto. Normaliza lo que incluye cada propuesta, estima las impresiones con las vistas reales de cada perfil, agrupa por canal, formato y tamaño de cuenta, construye el rango de cada grupo con las propias ofertas y las referencias del usuario, y marca qué propuestas quedan por encima, dentro o por debajo, con el precio que las llevaría a la mediana. Úsala cuando pidan comparar tarifas de influencers, saber cuánto cobra un influencer por publicación, ver qué ofertas de creadores son caras, calcular el CPM de una campaña con creadores o hacer un benchmark de precios por red social y tamaño.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/benchmark-tarifas-por-canal-y-tamano
---

# Benchmark de tarifas por canal y tamaño

Esta skill entrega una tabla con el coste por mil impresiones previsto de cada oferta recibida, el rango de su grupo (canal, formato y tamaño) y la posición de cada propuesta dentro de ese rango. No elige creadores, no audita si su audiencia es real y no escribe el guion de negociación: compara precios con un criterio igual para todos.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio, por cada oferta (CSV, hoja de Google Sheets exportada o tabla pegada):

1. Creador y canal (Instagram, TikTok, YouTube, LinkedIn, podcast, newsletter...).
2. Formato y número de piezas: "1 reel + 3 stories" no es "1 reel".
3. Precio y moneda, indicando si lleva impuestos y comisión de agencia.
4. Qué incluye además de publicar: producción para tus canales, derechos de uso en anuncios, exclusividad, duración de cada cosa.
5. Seguidores y vistas de sus últimas 10 a 15 piezas del mismo formato (o la mediana si ya la tienen). Sirven capturas de estadísticas.

Opcional y muy útil:

- Porcentaje de audiencia en tu país o mercado, de las estadísticas del creador.
- Vistas de sus colaboraciones pagadas anteriores.
- Tus referencias: lo que pagaste antes a otros creadores y con qué resultado, o el CPM de tus campañas de pago en el mismo público.
- Tramos de tamaño que ya use tu equipo.

Si falta el dato de vistas de un creador, no lo sustituyas por seguidores: esa oferta sale de la comparativa con la marca "sin dato de alcance" y la incluyes en la lista de datos a pedir. Si faltan los precios desglosados, trabaja con el total y márcalo.

## Proceso

### Paso 1. Normalizar qué se compra

Antes de dividir nada, pon todas las ofertas en la misma unidad:

- Una fila por oferta, con el precio sin impuestos y en una sola moneda. Si unas llevan comisión de agencia y otras no, sepáralo en una columna.
- Separa el precio en tres partes cuando el creador lo desglose: distribución (publicar en su perfil), producción (el vídeo para que lo uses tú) y derechos o exclusividad. El CPM se calcula solo sobre la distribución.
- Si el precio no viene desglosado y la oferta incluye derechos o exclusividad, no inventes el reparto. Calcula el CPM sobre el total y marca la fila como "incluye derechos, CPM inflado". Esa oferta parecerá cara sin serlo.
- Paquetes de varias piezas: suma las impresiones previstas de todas y divide el precio del paquete. No compares un paquete con una pieza suelta sin hacerlo.
- Si el creador no va a publicar (solo produce para tus anuncios), no hay CPM de distribución. Sácala de esta comparativa y dilo.

### Paso 2. Estimar impresiones con vistas, no con seguidores

Por cada creador y formato:

- Impresiones previstas: mediana de vistas de las últimas 10 a 15 piezas del mismo formato. Usa la mediana, no la media: un vídeo viral dispara la media y no se repite.
- Descarta las piezas publicadas hace muy pocos días, que aún no han acumulado sus vistas.
- Impresiones prudentes: percentil 25 de esas mismas vistas.
- Si tienes vistas de sus colaboraciones pagadas, usa esa mediana como prevista: lo patrocinado suele rendir distinto de lo orgánico y es lo que vas a comprar.
- Si el perfil tiene menos de 6 piezas del formato, márcalo "estimación débil".
- Impresiones útiles: prevista por el porcentaje de audiencia en tu mercado, si lo tienes. Si no, deja la columna vacía, no supongas un porcentaje.

Señal de alerta: si las vistas medianas superan con mucho a los seguidores de forma habitual, o si caen a una fracción mínima, anótalo. No decides tú si la audiencia es falsa; dices que hay que auditarlo antes de pagar.

### Paso 3. Calcular el CPM previsto

Para cada oferta:

- CPM previsto = precio de distribución / impresiones previstas × 1.000.
- CPM prudente = precio de distribución / impresiones prudentes × 1.000.
- CPM útil = precio de distribución / impresiones útiles × 1.000, si hay dato.

Si el usuario trabaja en Google Sheets, dale las fórmulas para su hoja (MEDIAN, PERCENTILE o QUARTILE sobre el rango de vistas, y la división del precio) con las columnas que use su fichero.

### Paso 4. Formar grupos comparables

Agrupa por canal y formato, y dentro de cada uno por tramo de tamaño. Si el usuario no trae tramos, usa esta convención y di que es ajustable: hasta 10.000 seguidores, de 10.000 a 50.000, de 50.000 a 250.000 y más de 250.000.

- No mezcles canales ni formatos en un mismo rango. Una vista de story, una de reel y una de vídeo largo no son la misma impresión.
- Un grupo necesita al menos 4 ofertas con dato de alcance para tener rango propio. Con menos, únelo al tramo contiguo del mismo canal y formato, y dilo. Si aun así no llega, ese grupo solo se compara con las referencias del usuario y se marca "sin rango propio".
- Las referencias del usuario (colaboraciones pagadas antes, CPM de sus anuncios en el mismo público) van al lado del rango como contraste, no dentro del cálculo.

### Paso 5. Construir el rango y situar cada oferta

En cada grupo calcula, sobre el CPM previsto: percentil 25, mediana y percentil 75. Ese es el rango, y sale de las ofertas que ha recibido el usuario, no del mercado.

Posición de cada oferta:

- Por debajo: CPM menor que el percentil 25.
- Dentro: entre el percentil 25 y el 75.
- Por encima: mayor que el percentil 75.
- Atípica: mayor que el percentil 75 más 1,5 veces la distancia entre percentil 25 y 75. Revisa primero si es un error de datos o un paquete mal normalizado.

Para cada oferta por encima, calcula el precio que la llevaría a la mediana del grupo: mediana del CPM × impresiones previstas / 1.000. Es una referencia para negociar, no una contraoferta cerrada.

Antes de dar por buena una posición:

- Una oferta muy barata puede venir de vistas infladas o de una muestra corta. Si además lleva "estimación débil", no la recomiendes sin auditar.
- Una oferta cara puede incluir derechos, exclusividad o producción. Si es el caso, dilo en la fila.
- Si el CPM prudente de una oferta "dentro" queda por encima del percentil 75, el precio depende de que acierte el escenario bueno. Márcala "riesgo de alcance".

### Paso 6. Leer canal y tamaño

Compara las medianas entre grupos y responde solo lo que los datos permitan:

- Dentro de un mismo canal y formato, ¿el CPM sube o baja con el tamaño de cuenta? Si los grupos tienen menos de 4 ofertas, di que no hay base para concluirlo.
- ¿Qué canal sale más barato por impresión? Recuerda que las impresiones de canales distintos no valen lo mismo para el objetivo: el CPM más bajo no gana por sí solo.
- ¿Cómo queda cada grupo frente a las referencias del usuario?

### Paso 7. Acción por oferta

Asigna una de cuatro:

- Aceptar: dentro o por debajo, sin alertas.
- Negociar: por encima, con el precio a mediana como referencia.
- Pedir datos: sin dato de alcance, estimación débil o precio sin desglosar que lo distorsiona.
- Descartar: atípica sin explicación tras revisar los datos, o muy por encima sin nada extra que lo justifique.

## Qué entregas

1. **Resumen**, cinco líneas como máximo: cuántas ofertas, cuántas comparables, cuántas por encima, la conclusión principal por canal y tamaño, y el dato que más falta.
2. **Tabla de ofertas**: Creador | Canal | Formato | Tramo | Precio total | Precio de distribución | Impresiones previstas | Impresiones prudentes | CPM previsto | CPM prudente | CPM útil | Posición | Precio a mediana | Acción | Notas y supuestos.
3. **Tabla de rangos**: Canal | Formato | Tramo | Nº de ofertas | CPM percentil 25 | Mediana | Percentil 75 | Referencia del usuario | Fiabilidad (rango propio, unido a tramo contiguo, sin rango propio).
4. **Lectura por canal y tamaño**: de tres a seis puntos, cada uno con la cifra que lo apoya.
5. **Ofertas a revisar antes de decidir**: atípicas, riesgo de alcance y posibles audiencias infladas.
6. **Datos que faltan y supuestos**: qué pedir a cada creador y qué decisiones has tomado tú (tramos, uniones de grupos).
7. Si lo piden, las fórmulas para su hoja.

## Reglas

- No inventes tarifas de mercado, CPM de sector ni precios medios por red social. El rango sale de las ofertas recibidas y de las referencias del usuario; si alguien pide "lo normal del mercado", explica que sin fuente no lo das.
- No uses seguidores como impresiones, ni una tasa de alcance sobre seguidores sacada de ningún sitio.
- No inventes el desglose de un precio, el porcentaje de audiencia en un país ni las vistas de un perfil.
- No digas que un creador tiene audiencia falsa: di qué patrón ves y que hay que auditarlo.
- No prometas resultados: el CPM previsto es una estimación con las piezas pasadas, no un compromiso del creador.
- Marca cada suposición en la columna de notas con "Supuesto:" y repítela en la sección de supuestos.
- Si menos de la mitad de las ofertas son comparables, dilo en la primera línea del resumen y prioriza la lista de datos a pedir sobre las conclusiones.
