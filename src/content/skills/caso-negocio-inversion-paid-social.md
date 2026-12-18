---
title: "Justificar el presupuesto de publicidad ante dirección: skill"
description: "Skill que usa tu histórico de gasto y coste por oportunidad para pedir más presupuesto de paid social por tramos, con el techo y la condición de cada uno."
nombre: "Caso de negocio para pedir presupuesto de ads"
tema: paid-social
pubDate: 2026-12-18
necesita:
  - "Importe adicional, periodo y audiencias donde se gastaría"
  - "Gasto por audiencia o campaña y mes de LinkedIn Ads o Meta Ads"
  - "Coste por oportunidad por campaña y mes, ya cruzado con el CRM"
  - "Tasa de cierre, ticket medio y, si lo hay, margen bruto"
  - "Duración del ciclo de lead a oportunidad"
  - "Quién decide y qué le preocupa"
  - "Opcional: tamaño de audiencias, frecuencia y capacidad de ventas"
entrega: "Una página con la escalera de tramos de inversión, el coste por oportunidad marginal estimado de cada uno frente a un techo admisible, las condiciones que desbloquean el siguiente tramo y los riesgos del escalado, más un anexo con supuestos y preguntas difíciles."
herramientas: ["Hoja de cálculo", "CRM", "LinkedIn Ads", "Meta Ads"]
preguntas:
  - p: "¿Por qué no puedo multiplicar mis resultados actuales por el nuevo presupuesto?"
    r: "Porque al gastar más sobre la misma audiencia el coste suele subir. La skill mira cómo ha respondido tu coste por oportunidad al gasto en tu histórico y, por encima de lo ya gastado, aplica un empeoramiento marcado como supuesto."
  - p: "¿Qué es el coste por oportunidad marginal?"
    r: "Lo que cuesta cada oportunidad que aporta el último tramo de gasto, no la media de todo el presupuesto. La media puede seguir pareciendo buena cuando los últimos euros ya cuestan más de lo que deja un cliente."
  - p: "¿En qué se diferencia del caso de negocio para un presupuesto de marketing?"
    r: "Esa skill construye el caso completo de una iniciativa: retorno por escenarios, calendario de gasto e ingreso y argumentario. Esta responde a una pregunta más estrecha de paid social: hasta dónde escalar la inversión en unas audiencias concretas y con qué condición se libera cada tramo."
---

Para justificar el presupuesto de publicidad ante dirección cuando pides más dinero para paid social, tienes que contestar si cada euro adicional va a rendir como los anteriores. Esta skill toma tu histórico de gasto y coste por oportunidad de LinkedIn Ads o Meta Ads, tu tasa de cierre y tu ticket, y devuelve una página que pide la inversión por tramos, con el coste por oportunidad marginal estimado de cada tramo y la condición que desbloquea el siguiente.

Compensa cuando ya tienes campañas que funcionan, quieres subir la inversión y sabes que la pregunta de dirección será "¿por qué no el doble?" o "¿y si el doble rinde la mitad?".

## Para qué sirve

Las subidas de presupuesto de ads suelen defenderse multiplicando: si con X conseguimos tantas oportunidades, con dos X conseguiremos el doble. En paid social B2B eso rara vez aguanta, porque las audiencias son finitas y al gastar más sobre las mismas personas el coste tiende a subir. Cuando el resultado no llega, el canal pierde credibilidad y el siguiente presupuesto cuesta más de conseguir.

Con un prompt suelto el problema empeora: el modelo proyecta en línea recta, compara el techo de coste con la media en lugar de con los últimos euros y rellena los huecos con benchmarks de sector que nadie puede respaldar.

La skill hace lo contrario: mira cómo ha respondido tu coste al gasto en cada audiencia, separa lo medido de lo supuesto y propone aprobar solo el tramo que tus datos sostienen, con el resto condicionado.

## Cómo trabaja

Primero sitúa la petición frente a lo que ya has gastado en esas audiencias. Si el gasto nuevo cae dentro de lo ya probado, hay datos propios; si lo supera, hay que estimar cómo empeora el coste; si son audiencias nuevas, ese dinero es una prueba.

Después revisa que el coste por oportunidad de entrada aguante: que los meses recientes hayan tenido tiempo de madurar y que cada cifra descanse en suficientes oportunidades. La skill no hace el cruce entre plataforma y CRM; si no lo tienes, la de [calidad de leads de paid social](/skills/calidad-leads-paid-social) es el paso previo.

Con eso ordena tus meses por gasto, busca si el coste sube con el gasto y la frecuencia, y calcula dos techos: el coste por oportunidad máximo que deja margen y las oportunidades que ventas puede trabajar. Solo entonces divide el importe en tramos y estima el coste marginal de cada uno. El orden importa porque el techo decide dónde parar, y sin una curva medida el techo no se puede comparar con nada.

Al final fija las condiciones de desbloqueo con indicadores adelantados, leídos cuando ya ha pasado el tiempo de lead a oportunidad. Si además necesitas repartir el tramo aprobado entre redes y campañas, eso queda fuera: esta skill termina en el importe aprobado.

## Un ejemplo

```text
Usa la skill de caso de negocio para pedir presupuesto de ads.
Quiero pedir que se duplique la inversión en LinkedIn Ads el próximo
semestre, en las mismas audiencias de responsables de compras de
empresas industriales. Te pego gasto, alcance y frecuencia por
campaña y mes de los últimos 10 meses, y el coste por oportunidad
por campaña y mes ya cruzado con el CRM. Ticket, margen y tasa de
cierre en la tercera pestaña. De lead a oportunidad pasan unas seis
semanas. Decide la directora financiera, que no se cree que el doble
de gasto dé el doble de oportunidades.
```

Lo que recibes: una página que empieza por el importe total y el tramo que se aprueba hoy, con tres cifras de cómo ha respondido tu coste al gasto, la escalera de tramos con el coste por oportunidad marginal estimado de cada uno frente al techo, las condiciones que liberan el siguiente tramo y su fecha de lectura, y los riesgos del escalado. En el anexo, los supuestos, los meses usados y descartados para la curva y la respuesta a la pregunta de la directora financiera.

## Cuándo no usarla

Si la iniciativa no es escalar paid social, o necesitas el caso completo con retorno por escenarios, calendario de ingresos y argumentario, usa el [caso de negocio para un presupuesto de marketing](/skills/caso-negocio-presupuesto-marketing).

Si tus leads de anuncios no llegan al CRM con su origen, no hay coste por oportunidad y la skill solo podrá defender un primer tramo pequeño como prueba. Si es tu primera campaña, no hay curva que medir: lee antes [cuánto presupuesto hace falta para que paid funcione en B2B](/blog/presupuesto-minimo-paid-b2b). Y no sustituye la conversación con finanzas sobre caja: dice hasta dónde rinde el gasto, no si la empresa puede permitírselo este trimestre.
