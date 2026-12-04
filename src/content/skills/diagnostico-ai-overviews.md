---
title: "Skill para aparecer en los AI Overviews de Google"
description: "Cómo aparecer en los AI Overviews de Google: una skill que analiza qué dominios cita la caja, qué formato de respuesta gana y qué le falta a tu página."
nombre: "Diagnóstico de presencia en AI Overviews"
tema: geo
pubDate: 2026-12-04
necesita:
  - "Dominio, qué vendes, país e idioma"
  - "De 10 a 30 consultas con las que quieres aparecer"
  - "Las capturas o el texto de cada AI Overview, con la caja desplegada"
  - "Tus URLs que responden cada consulta"
  - "Opcional: export de Search Console con dos periodos"
entrega: "El mapa de qué dominios y qué tipo de fuente cita Google en tus consultas, el formato de respuesta que gana en cada intención, la comparación entre tu página y la que sí se cita, y el plan de cambios por URL priorizado."
herramientas: ["Google AI Overviews", "Capturas de SERP", "Google Search Console", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se consigue aparecer en los AI Overviews de Google?"
    r: "No hay un botón ni un marcado que te meta ahí. Lo que se puede hacer es mirar qué páginas cita la caja en tus consultas, ver qué tienen en común (respuesta directa en las primeras frases, el formato que la caja reutiliza, un dato concreto) y arreglar esa diferencia en tus páginas. Esta skill hace el diagnóstico; entrar sigue siendo decisión de Google."
  - p: "¿La skill consulta Google por su cuenta?"
    r: "No. Trabaja con las capturas o el texto que le pegues, con su consulta, su fecha y su dispositivo. Es más lento de alimentar, pero es lo único que evita que el informe se invente cajas que nadie ha visto."
  - p: "¿Search Console dice cuánto tráfico me quita la caja de IA?"
    r: "La skill no lo da por hecho. Lo que hace es buscar consultas con la posición estable y los clics a la baja, marcarlo como hipótesis y contrastarlo con un grupo de consultas que no disparan la caja. Si esas también caen, la causa es otra."
  - p: "¿Cuántas consultas hacen falta para que el análisis valga?"
    r: "Entre 10 y 30, y agrupadas por intención. Con menos de 20 la skill no usa decimales en ningún porcentaje y lo dice en el resumen, porque el patrón de formato necesita varias cajas del mismo tipo para verse."
---

Esta skill te dice por qué los AI Overviews de Google citan a unos dominios y no al tuyo, y qué cambiar en cada página para tener opciones de entrar. Tú le pasas las capturas o el texto de la caja para un grupo de consultas, y ella extrae los dominios citados, el tipo de fuente que gana, la forma que tiene la respuesta en cada intención de búsqueda y las diferencias concretas entre tu página y la que Google sí cita.

Compensa cuando ves consultas tuyas con caja de IA arriba, sospechas que te están comiendo clics y no quieres decidir a ciegas qué contenido tocar.

## Para qué sirve

El problema no es que Google resuma: es que resume citando a alguien, y hasta que no miras a quién, cualquier plan es una corazonada. La pregunta útil no es "cómo entro en la caja", sino "qué tienen las cuatro páginas que sí están ahí que no tenga la mía".

Hecho a mano se cae por varios sitios. El primero es la muestra: se mira una consulta, se ve a un competidor dentro y se asume que la categoría está perdida. El segundo es confundir formato con autoridad: a veces la caja cita páginas que ni están entre los diez primeros resultados, y entonces el trabajo es de redacción, no de enlaces. El tercero es capturar mal, mezclando móvil con escritorio y fechas distintas, con lo que el patrón que creías ver es ruido. Y el cuarto es dar por hecho que la caída de clics viene de la caja, sin contrastarlo con consultas que no la disparan.

Con un prompt suelto suele salir peor: un informe con recomendaciones genéricas sobre contenido de calidad, sin que nadie haya pegado una sola caja real.

## Cómo trabaja

El orden existe para que la conclusión aguante.

Primero clasifica las consultas: intención, si disparan caja y cuánto acercan a la compra, de 1 a 3. Eso ya descarta trabajo: una consulta que no vende y cuya respuesta cierra la caja del todo no merece inversión, y la skill lo dice aunque estuviera en tu lista.

Después revisa el protocolo de captura, antes de calcular nada: misma ubicación e idioma, dispositivo anotado, fechas juntas, caja desplegada del todo y una segunda captura en otro día para las consultas clave, porque la caja aparece y desaparece.

Luego disecciona cada caja una por una: forma de la respuesta, enlaces citados, tipo de cada fuente y qué parte de la página citada se parece al texto de la caja. Esa última columna es la que después se convierte en acción.

Con las fichas agregadas salen las señales: el formato dominante por intención, cuánto se concentran los dominios, cuántas citas vienen de fuera del top orgánico y qué peso tienen foros y competidores. Y solo entonces compara tu URL con la citada, cruza con Search Console si lo hay y reparte cada consulta en cuatro cubos: reescribir un bloque, crear la página, entrar en la fuente de terceros, o abandonar.

## Un ejemplo

```text
Usa la skill de diagnóstico de presencia en AI Overviews.

Somos ejemplo.com, vendemos software de gestión de almacén a
empresas industriales en España. Te paso 18 consultas con sus
capturas de la caja de IA, todas de escritorio, desde Madrid,
capturadas el martes y con la caja desplegada.

Te adjunto también el export de Search Console por consulta de
los dos últimos trimestres y las URLs mías que responden cada
una. En cinco consultas no tengo página.
```

Lo que devuelve es un resumen de cinco líneas, la tabla de consultas con intención y relación con la venta, la tabla de dominios citados con el tipo de fuente de cada uno, el patrón de formato por intención, una ficha de diferencias por cada URL tuya, el plan priorizado con esfuerzo y responsable, la lectura de Search Console con sus hipótesis marcadas y el apartado de metodología para poder repetir la medición igual dentro de dos meses.

## Cuándo no usarla

No sirve para arreglar las páginas: señala qué falta, no lo escribe. Si el diagnóstico es que tu bloque no responde en las primeras frases, lo siguiente es [reescribir la página para que pueda ser citada](/skills/reescribir-pagina-citable), y eso va por otro lado.

Tampoco es la herramienta si no puedes dedicar el rato de capturar las cajas: con tres capturas sueltas y sin enlaces, la salida será cualitativa y la skill te lo dirá en la primera línea. Y no la uses para medir tu presencia en ChatGPT, Perplexity o Gemini: eso es otro terreno, con otro protocolo. Si lo que quieres es entender qué cambia de verdad entre el SEO de siempre y esto, está en [GEO y SEO: qué cambia de verdad](/blog/geo-y-seo-que-cambia).

Por último, no esperes una garantía. Nadie controla qué cita Google en esa caja. Lo que esta skill te da es la diferencia concreta entre tu página y la que está dentro, que es lo único accionable que hay.
