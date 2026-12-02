---
title: "Calcular la duración de un test A/B: skill de dimensionado"
description: "Skill que calcula la muestra y los días que necesita un test A/B con tu tráfico y tu conversión, y luego lee los resultados y dicta si la decisión es válida."
nombre: "Dimensionado y lectura de un test A/B"
tema: cro
pubDate: 2026-12-02
necesita:
  - "Visitantes de la página o el flujo por semana"
  - "Conversiones del mismo periodo o la tasa actual"
  - "Número de variantes, control incluido"
  - "Al leer: visitantes y conversiones de cada variante"
entrega: "La muestra por variante y los días de test, con el veredicto de si es viable y la regla de parada. Y cuando el test acaba, la significancia, el intervalo de confianza y la decisión."
herramientas: ["Datos de tráfico y conversión", "Resultados del test", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuánto tiempo tiene que durar un test A/B?"
    r: "Lo que tarde en acumular la muestra calculada, redondeado hacia arriba a semanas completas. Si salen más de seis semanas, el test no compensa: el riesgo de que algo cambie en la página o en el tráfico es mayor que lo que vas a aprender."
  - p: "¿Qué pasa si no tengo tráfico suficiente para testear?"
    r: "La skill te lo dice antes de lanzar y propone alternativas: testear más arriba en el embudo, agrupar varios cambios en una sola variante o decidir por criterio y documentarlo. Lanzar igualmente un test que no puede concluir solo consume semanas."
  - p: "¿Puedo parar el test en cuanto una variante va ganando?"
    r: "No. Mirar los resultados a diario y parar en el primer momento favorable multiplica los falsos positivos. Por eso la skill te hace escribir la regla de parada antes de lanzar."
  - p: "¿Sirve para tests de anuncios?"
    r: "Está pensada para tests de web y landing, con conversión binaria por visitante. Para experimentos en paid social encaja mejor la skill de diseño de test A/B en anuncios."
---

Esta skill calcula cuánto tiene que durar un test A/B antes de que lo lances: le das las visitas y la conversión actuales de la página, y te devuelve la muestra que necesita cada variante, los días que eso supone con tu tráfico y un veredicto claro de si el test es viable o no. Cuando el test termina, le pegas los resultados y te dice si la diferencia es real, cuánto puede valer de verdad y qué decisión se sostiene.

## Para qué sirve

El fallo típico de un test de CRO no es elegir mal la hipótesis, es lanzar un test que nunca iba a poder concluir. Una página con 400 visitas al mes y un 2% de conversión no va a detectar una mejora del 10% ni en un trimestre, pero eso solo se ve cuando has hecho el cálculo. Sin él, el test corre tres semanas, alguien mira el panel, ve un 18% de mejora con 7 conversiones contra 5 y lo implementa. Ese número no significaba nada.

El otro fallo está en la lectura. Mirar el test a diario y pararlo en cuanto una variante se pone por delante convierte el ruido en ganadores. Y presentar la mejora relativa sola, sin el rango en el que puede estar de verdad, lleva a meter en el plan del año una ganancia que el propio test nunca prometió.

La skill cierra las dos puertas: te obliga a fijar el efecto mínimo que merece la pena y la regla de parada antes de lanzar, y luego solo lee lo que los datos aguantan.

## Cómo trabaja

Primero fija la unidad: si repartes por usuario, calculas por usuario. Después saca la tasa base con al menos cuatro semanas, para que no mande un pico.

El paso que decide todo es el efecto mínimo. No el que haría ilusión, sino el más pequeño que cambiaría una decisión de negocio, porque es lo que gobierna la muestra. Con él calcula la muestra por variante con la fórmula estándar para proporciones a 95% de confianza y 80% de potencia, la divide entre tu tráfico diario y redondea a semanas enteras para que el test incluya los mismos días de la semana en la misma proporción.

Entonces da el veredicto. Hasta cuatro semanas, adelante. Más de seis, te dice que no y propone alternativas en vez de dejarte lanzar algo que va a quedar en empate.

Al leer, el orden importa: primero comprueba que el reparto de tráfico entre variantes fue el previsto, porque un desvío ahí suele ser un fallo de implementación que invalida el resto; después la significancia; después el intervalo de confianza, que es lo que de verdad informa la decisión; y solo al final dicta qué hacer, usando el extremo bajo del intervalo para estimar la ganancia, no el punto central.

## Un ejemplo

```text
Dimensiona este test antes de lanzarlo.

Página: landing de solicitud de demo.
Tráfico: 1.900 visitantes únicos por semana en las últimas 6 semanas.
Conversiones: 58 solicitudes por semana de media.
Variantes: control y una variante, reparto 50/50.
Cambio: nuevo titular y formulario de 7 campos a 4.

Dime la muestra, los días y si merece la pena lanzarlo.
```

Te devuelve la tasa base calculada, el efecto mínimo que propone con su justificación, la muestra por variante y total con la fórmula y las cifras a la vista, una tabla con tres escenarios de efecto mínimo y los días de cada uno, el veredicto de viabilidad y la regla de parada lista para pegar en la ficha del test. Si no sale, te lo dice y te propone dónde testear en su lugar.

## Cuándo no usarla

No la uses para métricas que no son binarias. Está pensada para "convierte o no convierte" por visitante: para ingresos medios por sesión o tiempo en página, la fórmula no aplica.

Tampoco para tests de anuncios, donde la plataforma reparte el tráfico con su propio criterio y el cálculo de muestra limpio no se sostiene: ahí encaja mejor el [diseño de test A/B en paid social](/skills/diseno-test-ab-anuncios-b2b).

Si todavía no sabes qué vas a testear, el dimensionado llega pronto. Empieza por sacar qué cambiar, con la [auditoría heurística de landing B2B](/skills/auditoria-landing-b2b), y ordena las ideas con el [banco de hipótesis para test A/B](/skills/hipotesis-test-ab). Esta skill entra después, cuando ya hay una hipótesis concreta y toca decidir si el tráfico da para comprobarla.

Y no sustituye a una herramienta de experimentación: no reparte tráfico ni implementa nada. Calcula, interpreta y decide.
