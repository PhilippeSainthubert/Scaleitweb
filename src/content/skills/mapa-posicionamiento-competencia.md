---
title: "Mapa de posicionamiento de competencia: skill y plantilla"
description: "Cómo hacer un mapa de posicionamiento frente a tus competidores: una skill que elige los ejes, sitúa a cada uno con pruebas y encuentra los huecos reales."
nombre: "Mapa de posicionamiento frente a competidores"
tema: estrategia
pubDate: 2026-12-01
necesita:
  - "Texto de tu home y de tu página de producto o servicio"
  - "Home y página de producto de tres a ocho competidores, pegadas tal cual"
  - "Pricing público de cada uno, si lo publican"
  - "Qué vendes, a quién y a qué precio medio"
  - "Tres a cinco motivos reales de por qué ganas y por qué pierdes contra ellos"
entrega: "Un mapa de posicionamiento con dos ejes justificados y los descartados con su motivo, cada competidor situado con la cita que lo prueba, los huecos clasificados en aprovechables, vacíos por buena razón o bloqueados, y una posición recomendada con sus renuncias y su frase."
herramientas: ["Home y página de producto de competidores", "Pricing público", "Notas de mercado y motivos de ganada y perdida", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántos competidores hacen falta para el mapa?"
    r: "Entre tres y ocho. Con menos de tres no hay mapa, hay una comparación uno contra uno. Por encima de ocho los cuadrantes se saturan y conviene partir el análisis por segmento o por tipo de comprador."
  - p: "¿Cómo se eligen los ejes sin que sea una opinión?"
    r: "Un eje entra solo si decide la compra, reparte a los competidores entre las dos mitades, se puede verificar con textos o precios públicos y no es el otro eje disfrazado. La skill propone cuatro o cinco candidatos y escribe por qué descarta los que no pasan."
  - p: "¿Sirve si mis competidores no publican precios?"
    r: "Sí. Lo que no está publicado se marca como no publicado y no se deduce. El precio deja de usarse como eje y se buscan otros que sí se verifiquen desde fuera, como el tipo de comprador al que apuntan o el nivel de servicio que prometen."
  - p: "¿Un hueco en el mapa es siempre una oportunidad?"
    r: "No. La skill clasifica cada hueco en aprovechable, vacío por buena razón, bloqueado o ya ocupado por algo que no es un competidor, como una hoja de cálculo o un proceso manual. La mayoría de los huecos bonitos están vacíos porque nadie puede sostenerlos."
---

Esta skill hace un mapa de posicionamiento frente a tus competidores a partir de los textos que les copias de la web: home, página de producto y pricing público. Elige dos ejes con criterio, sitúa a cada competidor con la cita que lo justifica, marca dónde estás tú y clasifica los huecos que quedan libres.

Compensa cuando vas a reescribir la web y no sabes con qué quedarte, cuando pierdes operaciones contra un competidor concreto y no sabes contra qué argumento exactamente, o cuando lees cinco webs del sector seguidas y todas parecen la misma empresa.

## Para qué sirve

El mapa de posicionamiento clásico, el de dos ejes y cuatro cuadrantes, se usa casi siempre al revés: primero se dibuja la esquina en la que uno quiere estar y después se eligen los ejes que llevan hasta ahí. El resultado es una diapositiva donde la empresa que lo ha hecho está sola arriba a la derecha. No decide nada porque no descarta nada.

Hecho a mano se cae por tres sitios. El primero son los ejes: precio frente a calidad es el par por defecto, y suele ser el mismo eje medido dos veces, así que todos los competidores acaban en diagonal y no se ve ningún hueco. El segundo es colocar a los demás de memoria, con la idea vaga que tienes de cada marca en lugar de con lo que dice su web hoy. El tercero es confundir lo que un competidor declara con lo que demuestra: hay empresas que se anuncian para grandes cuentas y enseñan un precio de autoservicio, y ese desajuste suele ser justo el hueco que buscabas.

Con un prompt suelto pasa algo peor: el asistente no tiene los textos, así que reconstruye el mapa típico del sector de memoria y queda convincente. Luego cambias el titular de la home basándote en eso.

## Cómo trabaja

El orden es lo que impide que el mapa acabe siendo una opinión.

Primero extrae la materia prima en citas literales, sin interpretar: titular, subtitular, beneficios repetidos, tipo de prueba, a quién dice dirigirse, llamada a la acción y modelo de precio. También anota lo que nadie menciona, que ya es un eje candidato.

Después codifica lo que reclama cada uno en atributos comparables y propone cuatro o cinco ejes. Solo pasan los que reparten a los competidores entre las dos mitades, se verifican desde fuera y no miden lo mismo que el otro eje. Si seis de ocho caen en el mismo tercio, eso no es un eje, es un requisito de la categoría. Los descartados quedan escritos con su motivo.

Luego sitúa a cada competidor del 1 al 5 en cada eje, con la cita al lado, y separa la posición declarada de la demostrada. Los huecos se clasifican en vez de celebrarse: aprovechable, vacío por buena razón, bloqueado o ya ocupado por una hoja de cálculo.

Y cierra con la parte que casi nadie escribe: a quién renuncias. Una posición que no deja fuera a nadie no es una posición. Si tu competidor pudiera firmar tu titular sin cambiar nada, vuelta a empezar.

## Un ejemplo

```text
Usa la skill de mapa de posicionamiento frente a competidores.

Te pego el texto de nuestra home y de nuestra página de producto,
y la home y la página de producto de seis competidores, con su
pricing cuando lo publican (tres no lo hacen). Vendemos un
software de gestión de mantenimiento a plantas industriales,
contrato medio de unos 12.000 euros al año. Ganamos cuando el
cliente ya ha probado algo genérico y necesita integrarlo con su
ERP; perdemos contra el competidor más barato cuando el que
decide es compras.
```

Lo que devuelve es la tabla de materia prima con el mensaje de cada uno en sus palabras, los ejes candidatos con los descartados y su motivo, el mapa dibujado en texto con los cuadrantes nombrados y la tabla de coordenadas con la cita que justifica cada puntuación, los pares de competidores que dicen casi lo mismo, los huecos con la evidencia que los apoya y la que falta, la posición recomendada con sus tres pruebas y sus renuncias, la frase de posicionamiento y los tres cambios que obliga a hacer en la home. Con eso ya se puede reescribir el [above the fold](/skills/propuesta-valor-above-the-fold) y sacar los [ángulos de las creatividades](/skills/angulos-creatividades-paid-social-b2b).

## Cuándo no usarla

Si no puedes pegar los textos y solo tienes nombres de marcas, el mapa saldrá de recuerdos y no sirve: la skill te los va a pedir. Si vendes en un mercado donde la decisión no pasa por la web, como una licitación pública o una venta por prescripción, el posicionamiento público dice poco de por qué se compra.

Si todavía no tienes claro a quién vendes, el mapa te va a dar un hueco que no sabrás si te conviene: empieza por [definir el ICP](/skills/definir-icp-b2b) y vuelve después. Y si lo que necesitas es una comparativa de funcionalidades para que la use el equipo comercial en una llamada, eso es otro documento: este mapa trabaja con mensaje y percepción, no con listas de características.
