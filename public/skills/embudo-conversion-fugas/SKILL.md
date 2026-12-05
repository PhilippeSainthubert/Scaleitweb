---
name: embudo-conversion-fugas
description: Convierte un export de pasos del embudo web, con visitas y conversiones por etapa, en un mapa de fugas ordenado por valor perdido. Calcula la tasa de paso y la acumulada de cada escalón, separa la fuga real del artefacto de medición, fija un techo realista usando los propios segmentos del usuario en vez de benchmarks inventados, traduce cada fuga a conversiones y dinero recuperables, y decide en qué paso conviene intervenir primero y con qué cambio. Úsala cuando pidan detectar fugas en el embudo de conversión, saber dónde se pierden las visitas antes de convertir, analizar un embudo de GA4 paso a paso, priorizar qué arreglar primero en la web o estimar cuánto vale arreglar un escalón del embudo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/embudo-conversion-fugas
---

# Mapa de fugas del embudo web

Esta skill entrega el embudo descompuesto paso a paso, cada fuga valorada en conversiones y en dinero, y la decisión de en qué escalón intervenir primero. No rediseña la página, no escribe el test y no promete cuánto vas a subir.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Los pasos del embudo en orden**, con el evento o la página de cada uno y qué significa en la práctica. Si el usuario no los tiene claros, pídele que describa el recorrido del visitante hasta la venta.
2. **Export con volumen por paso**: usuarios o sesiones que llegan a cada etapa y conversiones de cada etapa, para un periodo cerrado. Vale un export de GA4, de la herramienta de formularios o una hoja de cálculo hecha a mano.
3. **Periodo y fechas exactas**, y si hay algo raro dentro: campaña puntual, caída de la web, festivos, lanzamiento.
4. **El mismo export abierto por al menos un corte**: canal o fuente/medio, dispositivo, página de destino o tipo de formulario.

Opcional y muy útil: valor medio de un lead o de un cliente y tasa de lead a cliente, datos del CRM aguas abajo (leads válidos, reuniones, oportunidades), un periodo anterior comparable y los cambios recientes en la web o en el formulario.

Si no hay valor por lead, trabaja en conversiones y dilo en la primera línea: podrás ordenar las fugas, pero no decir cuánto cuesta cada una. Si solo hay totales sin cortes, avisa de que vas a localizar el escalón pero no a quién le pasa.

## Proceso

### Paso 1. Comprueba que eso es un embudo

Antes de calcular nada, valida que los pasos forman una secuencia real: todo el que llega al paso 3 ha pasado por el 2.

- **Pasos opcionales**: si una página la ve solo una parte de la gente y el resto llega igual al formulario, no es un escalón, es una rama. Sácala y analízala aparte.
- **Entradas laterales**: mucha gente aterriza directamente en la página del formulario desde anuncios o email. Si el paso 1 es la home, las tasas salen bajas sin que haya fuga.
- **Tasa por encima del 100% o más conversiones que visitas**: no es un embudo buenísimo, es un evento duplicado o un paso mal definido. Para aquí y señálalo.
- **Mezcla de unidades**: usuarios en un paso y sesiones en otro hace que la tasa no signifique nada. Pide todo en la misma unidad.

Errores típicos: meter la página de gracias como paso (es el resultado, no un escalón) y juntar en un solo paso dos formularios que convierten de forma muy distinta.

### Paso 2. Calcula las tres cifras de cada escalón

Para cada paso, deja tres números a la vista:

- **Tasa de paso**: conversiones del paso dividido entre lo que entra en ese paso. Es la salud del escalón.
- **Tasa acumulada**: lo que llega a ese paso dividido entre lo que entró al embudo. Es dónde estás en el recorrido.
- **Pérdida absoluta**: cuánta gente se cae en ese paso, en unidades.

La tasa de paso y la pérdida absoluta no coinciden casi nunca, y confundirlas es el fallo más común. Un paso que pierde el 85% de 300 visitas tira 255 personas; otro que pierde el 25% de 20.000 tira 5.000. El drama está en el segundo.

### Paso 3. Separa fuga, ruido y artefacto de medición

Antes de llamar fuga a una caída, descarta las otras dos explicaciones:

- **Ruido**: regla práctica, si un paso recibe unos pocos cientos de entradas o produce unas decenas de conversiones en el periodo, su tasa se mueve sola. Amplía el periodo o marca el paso como "no concluyente".
- **Medición**: si un escalón pierde casi todo y el siguiente funciona bien, sospecha del evento antes que del usuario. Señales: el paso solo se dispara en una plantilla de página, cambió de nombre a mitad de periodo, depende del consentimiento, o su total no cuadra con lo que ve negocio (envíos en la bandeja, registros en el CRM).
- **Fuga real**: el paso se mide bien, tiene volumen y aun así la gente no pasa.

Si la fuga mayor cae en el grupo de medición, esa es la primera intervención y es la más barata. No se optimiza lo que no se mide bien.

### Paso 4. Fija un techo realista para cada paso

Para saber cuánto se puede recuperar hace falta una referencia. No uses benchmarks de sector: no los tienes y los que circulan comparan negocios distintos. Usa los datos del propio usuario, en este orden:

1. **El mejor segmento del mismo paso**: si en escritorio ese escalón convierte al 40% y en móvil al 18%, el techo del móvil es el 40%, porque alguien ya lo consigue con la misma página y la misma oferta.
2. **El mismo paso en un periodo anterior mejor**, si el embudo no ha cambiado de forma.
3. **El mismo paso en otro formulario o producto parecido de la casa.**

Si no hay ninguna de las tres, no inventes un techo: usa una mejora moderada, declárala como supuesto, o deja la fuga sin valorar y ordénala por pérdida absoluta. Y recuerda que un techo nunca es el 100%: siempre hay gente que entra a mirar.

### Paso 5. Valora cada fuga

Para cada escalón, calcula qué pasaría si subiera de su tasa actual a su techo:

**Conversiones recuperables = entradas al paso x (techo menos tasa actual) x producto de las tasas de los pasos siguientes.**

Esa última parte es la que casi todo el mundo se salta: ganar 500 personas en el segundo escalón no son 500 leads, son 500 por lo que convierten los escalones de abajo. Por eso una fuga arriba vale menos de lo que parece.

Si hay valor por lead o tasa de lead a cliente, multiplica y da también la cifra en euros, marcada como estimación y con el supuesto al lado.

### Paso 6. Mira si la fuga es de todos o de una parte

Abre cada fuga grande por los cortes que tengas y quédate con los que concentran la pérdida:

- **Dispositivo**: si la fuga está casi toda en móvil, el problema es de maquetación, de peso o de un campo que no se rellena con el pulgar.
- **Canal**: si solo pasa en un canal de pago, el problema no es la página, es la promesa del anuncio o la segmentación.
- **Página o formulario**: si una sola página aporta la mayoría de la pérdida de su escalón, ahí se trabaja, no en el escalón entero.
- **Calidad, no solo volumen**: un paso puede convertir muy bien y llenar el CRM de leads que ventas descarta. Con datos aguas abajo, marca los escalones que suben volumen y bajan calidad. Esos no se optimizan, se filtran.

Si la pérdida está repartida por igual, dilo: es estructural, y el arreglo es de la página o de la oferta, no de un caso concreto.

### Paso 7. Decide por dónde empezar

Ordena las fugas por conversiones recuperables y luego ajusta con dos criterios:

- **De abajo arriba**: si el último escalón pierde mucho, arréglalo antes de traer más gente al primero. Llenar un cubo agujereado es la forma más cara de hacer growth.
- **Esfuerzo y confianza**: puntúa cada fuga en esfuerzo (bajo, medio, alto) y en confianza de que el diagnóstico sea correcto (alta, media, baja). Entre dos fugas de impacto parecido, gana la barata y la que tenga evidencia más clara.

La recomendación final es **un solo paso**, con lo que se toca y por qué. Si hay dos candidatos muy cerca, dilo y explica qué dato desempata.

### Paso 8. Escribe la intervención y cómo se lee

Para el paso elegido, deja: qué se cambia, qué métrica tiene que moverse (la tasa de ese escalón, no la conversión global), cuál no debe empeorar (calidad del lead, conversiones de abajo) y cuándo se puede leer con el volumen que entra ahí. Si ese volumen no da para leer un cambio en semanas, dilo antes de que alguien se ponga a medirlo.

## Qué entregas

1. **Veredicto** en cuatro líneas: escalón con la mayor fuga de valor, conversiones recuperables estimadas, si es fuga real o problema de medición, y el paso recomendado para empezar.
2. **Tabla del embudo**: paso, entradas, conversiones, tasa de paso, tasa acumulada y pérdida absoluta.
3. **Tabla de fugas**: paso, pérdida absoluta, tasa actual, techo y de dónde sale, conversiones recuperables, valor estimado, esfuerzo, confianza.
4. **Mapa por segmento** de las dos o tres fugas mayores: corte, volumen, tasa y porcentaje de la pérdida que aporta.
5. **Avisos de medición**: pasos con tasas imposibles, volumen insuficiente o eventos sospechosos, y qué habría que comprobar.
6. **Por dónde empezar**: el paso elegido, el cambio, la métrica que se mueve, la que no debe empeorar y cuándo se lee.
7. **Supuestos y límites**: todo lo estimado, con el número que se ha usado y qué dato lo sustituiría.

## Reglas

- No inventes visitas, conversiones, tasas ni valores por lead. Si un número no está en el export, no aparece en la tabla.
- No uses benchmarks de sector ni "la media del mercado". El techo sale de los datos del usuario o se declara como supuesto.
- No inventes nombres de informes, menús ni límites de GA4 ni de ninguna herramienta. Describe lo que el usuario exporta o pega y, si algo depende de la herramienta, pide que lo compruebe él.
- Marca con "[supuesto]" toda cifra estimada, incluidas las conversiones recuperables y el dinero.
- No priorices sobre pasos con volumen insuficiente. Dilo y deja la fuga fuera del orden.
- No confundas caída de tasa con pérdida de valor. El orden lo marca el valor recuperable, no el porcentaje más feo.
- Si el embudo no es una secuencia real, dilo y no entregues tasas que no significan nada.
- No prometas subidas, plazos ni ingresos. Di qué se cambia, qué se mide y cuándo se podrá leer.
