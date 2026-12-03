---
title: "Cómo interpretar un mapa de calor de una web: skill de IA"
description: "Skill que lee tus mapas de clic, movimiento y scroll junto a las métricas de la página y los traduce en cambios concretos de maquetación."
nombre: "Lectura de mapas de calor y scroll"
tema: cro
pubDate: 2026-12-03
necesita:
  - "Capturas de los mapas de clic, movimiento y scroll"
  - "Sesiones y periodo de cada mapa"
  - "Si son de móvil o de escritorio"
  - "Esquema de la página, bloque a bloque"
  - "Qué cuenta como conversión en esa página"
entrega: "Un diagnóstico de la página bloque a bloque, con los hallazgos de cada mapa y una lista priorizada de cambios de maquetación y contenido, indicando cuáles conviene testear."
herramientas: ["Hotjar", "Microsoft Clarity", "GA4"]
preguntas:
  - p: "¿Cuántas sesiones hacen falta para que un mapa de calor sirva?"
    r: "No hay un número universal, depende del tráfico de la página y de lo repartido que esté. La regla práctica es que si una zona concreta tiene tan pocas sesiones que una sola persona cambiaría el dibujo, ahí no se concluye nada. La skill te obliga a declarar el volumen antes de interpretar."
  - p: "¿Puedo mezclar los mapas de móvil y de escritorio?"
    r: "No. La página es mucho más larga en móvil y el mismo bloque queda a una altura distinta, así que la curva de scroll no es comparable. La skill pide los mapas separados y escribe los hallazgos por dispositivo."
  - p: "¿Un mapa de calor dice por qué la gente hace lo que hace?"
    r: "No. Dice dónde se hizo clic y hasta dónde se bajó, nunca el motivo. Por eso la skill marca cada interpretación como hipótesis y te deja filtros concretos para buscar grabaciones que la confirmen o la tumben."
  - p: "¿Los cambios que salen se aplican directamente?"
    r: "Depende del tamaño del cambio y del tráfico. La skill separa los arreglos evidentes, que se hacen y se miden después, de los cambios grandes en páginas con volumen, que conviene pasar por un test A/B."
---

Interpretar un mapa de calor de una web consiste en mirar tres cosas a la vez: hasta dónde baja la gente, dónde hace clic y qué significa eso en el bloque concreto de la página en el que ocurre. Esta skill hace ese trabajo: le pasas las capturas de Hotjar o de Clarity, el esquema de tu página y las métricas que tengas de GA4, y te devuelve un diagnóstico bloque a bloque con una lista de cambios ordenada por impacto y esfuerzo.

Lo que no hace es decirte por qué la gente se comporta así. Un mapa registra comportamiento, no intención. La skill está escrita para respetar esa frontera: cada lectura sale marcada como hipótesis, y te deja los filtros para ir a buscar grabaciones que la confirmen.

## Para qué sirve

El problema de los mapas de calor no es conseguirlos, es que casi nadie los convierte en nada. Instalas la herramienta, abres el panel a las dos semanas, ves manchas rojas arriba y azul abajo, piensas "pues sí, la gente no baja" y cierras la pestaña. El mapa es bonito y no cambia ninguna decisión.

Cuando se hace a mano o con un prompt suelto suelen pasar cuatro cosas. La primera es sacar conclusiones de muy pocas sesiones: con poco volumen, dos o tres personas pintan una zona entera y acabas rediseñando un bloque por culpa de una tarde rara. La segunda es mezclar móvil y escritorio en el mismo mapa, lo que produce una curva de scroll que no describe a nadie. La tercera es confundir concentración con interés: siempre hay más clics arriba porque arriba lo ve todo el mundo, y si no normalizas por cuánta gente llegó a ver cada bloque, el mapa solo te confirma que la página empieza por arriba. Y la cuarta es quedarse en el diagnóstico: "mejorar la jerarquía visual" no es una tarea que nadie pueda ejecutar el lunes.

Esta skill ataca esas cuatro. Declara la confianza antes de interpretar, separa dispositivos, avisa de los artefactos típicos y termina siempre en una instrucción concreta: qué bloque, qué cambio, qué se espera y cómo se comprueba.

## Cómo trabaja

El orden importa y no es arbitrario. Empieza por el scroll, porque si nadie llega a un bloque da igual todo lo que pase dentro de él: antes de discutir el copy de un botón hay que saber si ese botón se ve. Busca caídas bruscas justo detrás de un bloque, mesetas donde la gente se queda y, sobre todo, dónde cae el CTA principal respecto al punto en el que ya se ha ido la mayoría.

Después van los clics, con tres preguntas en este orden: qué se está clicando que no es clicable (una expectativa frustrada que se arregla haciéndolo clicable), qué es clicable y nadie toca, y por dónde se fuga la gente del objetivo. El mapa de movimiento entra al final y solo como desempate entre dos lecturas posibles, nunca como prueba única.

El penúltimo paso es cruzar con las métricas, y es el que evita la mayoría de los errores caros. Rebote alto con scroll que muere arriba puede ser un problema de ajuste entre anuncio y página, no de maquetación. Mucho clic en el CTA con poca conversión final significa que el problema está después del clic, en el formulario, y cambiar el botón no arregla nada. Solo entonces se traduce cada patrón en un cambio, priorizado por cuánta gente afecta y cuánto cuesta, con una marca de si merece un test A/B o un cambio directo.

Encaja bien antes de una [auditoría heurística de landing B2B](/skills/auditoria-landing-b2b), que mira la página con criterio experto, y antes de montar el [banco de hipótesis para test A/B](/skills/hipotesis-test-ab), que convierte estos hallazgos en experimentos con métrica y prioridad.

## Un ejemplo

```text
Usa la skill de lectura de mapas de calor con esto.

Página: landing de demo de nuestro software de gestión de flotas.
Objetivo: formulario de "pedir demo".
Mapas: adjunto scroll, clic y movimiento de escritorio (1.400 sesiones,
del 3 al 30 de noviembre) y scroll y tap de móvil (2.900 sesiones,
mismo periodo).
Bloques, de arriba abajo: hero con titular y botón, logos de clientes,
tres beneficios con icono, vídeo de 2 minutos, tabla comparativa,
testimonio, formulario, footer.
GA4: conversión 1,1%, rebote 64%, 60% del tráfico viene de LinkedIn Ads.
```

Lo que recibes es una tabla con una fila por bloque y lo que se ve de cada uno en cada mapa, entre cuatro y ocho hallazgos separados por dispositivo, y una tabla de cambios ordenada por prioridad con su impacto, su esfuerzo y si va a test o a cambio directo. Más dos o tres filtros concretos para buscar grabaciones que confirmen lo más dudoso, y una sección honesta de lo que esos datos no permiten saber.

## Cuándo no usarla

Si la página tiene muy poco tráfico, no la uses todavía: el mapa será ruido y el informe te dará una falsa sensación de certeza. Deja correr más tiempo o quédate con grabaciones de sesión, que con pocas visitas rinden más.

Tampoco sirve para páginas con mucho contenido dinámico o personalizado, donde la captura es de un estado concreto y los clics de los demás estados caen encima y ensucian la lectura. Y no la uses como sustituto de un test: lo que sale son hipótesis con base, no una relación causal demostrada. Si el cambio es grande y hay tráfico, pasa por [dimensionado y lectura de un test A/B](/skills/calculo-muestra-test-ab) antes de darlo por bueno.

Por último, si el problema está después del clic (el formulario pierde gente, el agradecimiento no carga), esto no lo va a ver. Ahí toca [optimizar el formulario de captación](/skills/optimizar-formulario-captacion) o revisar la medición.
