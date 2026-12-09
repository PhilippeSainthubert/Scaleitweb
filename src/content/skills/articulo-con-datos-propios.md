---
title: "Cómo escribir un artículo con datos propios: skill para IA"
description: "Skill que convierte una tabla o un export de datos internos en un artículo con los hallazgos ordenados, los titulares de cada gráfico y sus advertencias."
nombre: "Artículo basado en datos propios"
tema: contenido
pubDate: 2026-12-09
necesita:
  - "La tabla o el export de datos, mejor en bruto"
  - "Qué significa cada columna y en qué unidad está"
  - "A quién representan esos datos y quién queda fuera"
  - "Periodo exacto y cómo se recogieron"
  - "Quién va a leer el artículo y dónde se publica"
entrega: "Un artículo redactado a partir de tus datos, con los hallazgos ordenados por relevancia, el titular y la tabla de cada gráfico, y la caja de metodología lista para pegar."
herramientas: ["Hoja de cálculo", "Export de datos internos", "Resultados de encuesta"]
preguntas:
  - p: "¿Qué datos hacen falta para escribir un artículo con datos propios?"
    r: "Vale cualquier tabla con una fila por respuesta, cuenta o evento: una encuesta, un export de producto o registros internos anonimizados. Lo imprescindible no es el volumen, es saber de qué periodo son, a quién representan y qué significa cada columna."
  - p: "¿Y si mi muestra es pequeña?"
    r: "La skill publica porcentajes a partir de 30 respuestas en esa cifra concreta, entre 10 y 29 devuelve el recuento (por ejemplo, 11 de 24) y por debajo de 10 lo saca del artículo o lo marca como observación cualitativa. Si casi todo cae por debajo del umbral, te lo dice en el veredicto."
  - p: "¿La skill crea los gráficos?"
    r: "No dibuja imágenes. Entrega la ficha de cada gráfico: el tipo, el titular con la conclusión, la tabla exacta de datos, los ejes con sus unidades, la nota al pie con la base y el texto alternativo. Con eso lo monta tu diseñador o tu herramienta en minutos."
  - p: "¿En qué se diferencia de pedírselo a ChatGPT sin skill?"
    r: "En el orden y en los frenos. La skill fija las preguntas antes de mirar los resultados, obliga a anotar la base de cada cifra y descarta los cruces que no aguantan, en vez de buscar el corte que confirma el titular que ya tenías en la cabeza."
---

Un artículo con datos propios se escribe al revés de como suele hacerse: primero se decide qué pueden sostener los datos, y solo después cuál es el titular. Esta skill coge tu tabla (una encuesta, un export de producto, registros internos) y devuelve el borrador completo: los hallazgos ordenados por relevancia, el texto redactado, el titular y la tabla de cada gráfico, y las advertencias metodológicas puestas donde tocan.

Es la pieza que convierte datos que ya tienes en contenido que nadie puede copiar sin citarte, y que además aguanta la primera pregunta incómoda sobre el método.

## Para qué sirve

Casi todo el contenido B2B se puede escribir sin tener un solo dato, y por eso es intercambiable. Un dato propio es lo único que te distingue de verdad. El problema es que el paso de la hoja de cálculo al artículo se hace casi siempre a ojo, y ahí se pierde el valor.

Cuando se hace a mano o con un prompt suelto, falla en cuatro sitios. Se elige primero el titular y luego se busca el cruce que lo confirma, que es la forma más rápida de publicar algo falso sin mentir. Se publica un 67% que sale de nueve respuestas. Se compara un trimestre con un semestre, o el n del estudio con el de una pregunta opcional. Y los gráficos llevan títulos que describen el eje ("Tiempo medio por tamaño de empresa") en vez de contar la conclusión, con lo que el lector que solo mira las imágenes no se lleva nada.

El resultado típico es un artículo con muchos números y ningún hallazgo, o uno con un titular que no sobrevive a que alguien pregunte sobre cuántas respuestas está calculado.

## Cómo trabaja

Primero limpia la tabla y deja escrito el recorrido: de cuántas filas se parte, cuántas caen y por qué. Esa cadena acaba publicada, no guardada en un cajón.

Después escribe las preguntas que el artículo debería responder, antes de explorar nada. Ese orden es el freno principal de la skill: si miras los resultados primero, tu cabeza ya ha elegido el titular. Lo que aparece sin estar en la lista se puede usar, pero marcado como exploratorio.

Luego saca hallazgos, nunca números sueltos: una cifra frente a otro segmento, otro periodo o lo que el lector da por hecho, cada una con su base. Aplica los umbrales (porcentaje desde 30, recuento entre 10 y 29, nada por debajo) y trata como parecidos a los grupos que se separan poco con bases pequeñas, en lugar de fabricar una diferencia.

Lo que sobrevive se puntúa en sorpresa, consecuencia, solidez y exclusividad, y ese orden decide la estructura: el hallazgo más fuerte abre. Cada apartado se escribe autocontenido, con la cifra, la base y el periodo en las dos primeras frases, que es la misma lógica de [escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite). Al final, la caja de metodología y la línea de qué no dice el dato principal.

## Un ejemplo

```text
Usa la skill articulo-con-datos-propios.

Datos: export de nuestra herramienta, una fila por cuenta
activa (CSV adjunto). Columnas: sector, empleados, plan,
fecha de alta, usuarios invitados, tareas creadas por mes.
Periodo: del 1 de enero al 30 de noviembre de 2026.
Son cuentas de pago nuestras, no una muestra del mercado.
Lo lee un responsable de operaciones en empresas
industriales de 50 a 500 empleados.
Se publica en nuestro blog.
```

Lo que devuelve: el veredicto de qué pueden sostener esos datos, la tabla de hallazgos con la base de cada uno, el artículo redactado con sus apartados y las llamadas a los gráficos marcadas, la ficha de cada gráfico con su titular y su tabla, la metodología lista para pegar y la lista de cruces descartados con el motivo.

## Cuándo no usarla

Si no tienes datos, no hay atajo: esta skill no hace trabajo de campo. Si tu muestra son veinte filas, lo honesto es publicar observaciones cualitativas y esperar.

Si lo que necesitas no es un artículo sino un conjunto de cifras con su metodología para ir sembrándolas en varias piezas y que te citen, eso es [el dossier de datos propios citables](/skills/dossier-de-datos-propios). Y si los datos son de un solo cliente y lo que quieres contar es su proyecto, lo tuyo es [un caso de éxito con datos reales](/skills/caso-de-exito-b2b-desde-datos).

Tampoco sustituye a un análisis estadístico serio. La skill aplica umbrales de prudencia y te avisa cuando una diferencia no da para titular, pero si necesitas afirmar que un resultado es significativo, eso lo comprueba alguien con un test, no un borrador.
