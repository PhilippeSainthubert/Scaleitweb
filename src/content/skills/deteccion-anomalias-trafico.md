---
title: "Skill para saber por qué ha bajado el tráfico de tu web"
description: "Cómo detectar caídas y picos raros en tu tráfico o tus leads: una skill que compara la serie diaria con su propio histórico y ordena las causas."
nombre: "Detección de anomalías en tráfico y leads"
tema: analitica
pubDate: 2026-12-03
necesita:
  - "Serie diaria de sesiones, conversiones o leads, con al menos ocho semanas de histórico"
  - "Qué métrica es, de dónde sale y con qué filtro"
  - "La misma serie por canal, dispositivo o página, si la tienes"
  - "Registro de cambios de la web y de marketing, con fechas"
  - "Estacionalidad y festivos del mercado"
entrega: "Los días que se salen de lo normal con su base esperada y su desviación, la forma de cada anomalía, en qué segmento cabe, las hipótesis de causa ordenadas por probabilidad con su comprobación, y una regla de vigilancia para la próxima vez."
herramientas: ["GA4", "Google Search Console", "CRM", "Registro de cambios del sitio", "Hoja de cálculo"]
preguntas:
  - p: "¿En qué se diferencia de mirar el gráfico de GA4?"
    r: "El gráfico te enseña una curva, no un umbral. La skill construye la línea base de cada día de la semana, mide la oscilación habitual de tu serie y a partir de ahí dice qué bajada es anomalía y cuál es la variación de siempre. Es la diferencia entre ver un bache y saber si hay que investigarlo."
  - p: "¿Cuánto histórico hace falta?"
    r: "Ocho semanas antes del tramo raro es el mínimo para tener base por día de la semana, y doce o más va mejor. Con menos, la skill trabaja con comparación semanal y marca el resultado como provisional, porque no hay con qué calibrar el umbral."
  - p: "¿Sirve para picos o solo para caídas?"
    r: "Para los dos, y a los picos los trata igual de mal. Una subida brusca suele ser tráfico automatizado, una etiqueta duplicada, un envío de email o un referral de spam antes que un éxito, así que la skill pide segmento, duración y fuente antes de darla por buena."
  - p: "¿Me dice la causa exacta de la caída?"
    r: "No. Devuelve hipótesis ordenadas por probabilidad, cada una con la evidencia a favor, la evidencia en contra y la comprobación concreta que la confirma o la descarta. Lo que cierra el diagnóstico es esa comprobación, no la tabla."
---

Esta skill coge una serie diaria de sesiones, conversiones o leads y la compara contra su propio histórico para decirte qué días se salen de lo normal y por qué. Cuando preguntas por qué ha bajado el tráfico de tu web, lo primero que hay que resolver no es la causa: es si de verdad ha bajado o estás mirando la oscilación de siempre con un día festivo dentro.

Compensa cuando alguien ve una curva rara en un panel y la reunión siguiente es un intercambio de corazonadas. Lo que devuelve es la lista de días marcados con su desviación, la forma de cada anomalía, en qué segmento cabe y las hipótesis ordenadas por probabilidad con su comprobación.

## Para qué sirve

Resuelve el problema de no tener umbral. Sin una línea base, cualquier bajada parece grave y cualquier subida parece un logro, y el equipo acaba investigando ruido o celebrando bots.

Hecho a mano falla por sitios muy concretos. Se compara un lunes con el domingo anterior y aparece una caída falsa cada siete días. Se usa la media en lugar de la mediana, así que un pico antiguo sube el listón y tapa las caídas siguientes. Se lee el porcentaje de recuentos pequeños, donde pasar de cuatro leads a dos es un 50% y no significa nada. Y se dan por buenos los últimos días del export, que casi nunca están consolidados.

Con un prompt suelto sale algo peor: el asistente recibe el CSV, confirma que el tráfico baja un tanto por ciento y suelta una lista genérica de causas posibles, sin fecha de inicio, sin segmento y sin nada que comprobar.

## Cómo trabaja

El orden va de descartar barato a investigar caro.

Primero valida la serie: días incompletos, huecos, ceros que son medición parada y cortes de definición a mitad del periodo. Una serie que cambió de evento de conversión en octubre son dos series pegadas, y analizarla entera no lleva a ningún sitio.

Después construye la base por día de la semana con la mediana de las últimas ocho semanas, mide la dispersión habitual y solo entonces marca días. Con dos filtros que quitan la mayoría de los falsos positivos: volumen mínimo, para no leer porcentajes de recuentos pequeños, y persistencia, porque un día fuera es un incidente y tres seguidos son un cambio de nivel.

Luego clasifica la forma, que es lo que más acota: un pico aislado, un escalón que se queda, un hueco a cero o una deriva lenta no comparten ni una sola causa. Reparte la desviación por canal, dispositivo, país y página, y cruza la métrica con la anterior del embudo: sesiones estables y leads abajo señalan al formulario o al evento, no a la captación. Ahí es donde suele aparecer que el problema era de medición y el siguiente paso es una [auditoría de eventos de GA4](/skills/auditoria-eventos-ga4) o una [limpieza de UTMs](/skills/limpieza-utms-sucias).

Al final pone la línea de tiempo de cambios junto a las fechas marcadas, escribe las hipótesis con evidencia en contra incluida y deja una regla de vigilancia calibrada contra el histórico, para que la alerta no salte cada semana y acabe desactivada.

## Un ejemplo

```text
Usa la skill de detección de anomalías en tráfico y leads.

Pego la serie diaria de los últimos seis meses: fecha, sesiones,
formularios enviados y leads creados en el CRM. Pego también
sesiones por canal y por dispositivo del último mes.

Es una empresa de software de gestión para asesorías, España.
Agosto es flojo siempre. En octubre cambiamos el formulario de
contacto y a mediados de noviembre apagamos una campaña de
LinkedIn. Lo que me preocupa es la última semana de noviembre.
```

Lo que devuelve es la tabla de días marcados con su base y su desviación, la descripción de cada anomalía con fecha de inicio y forma, el reparto por segmento, la línea de tiempo frente a los cambios conocidos, las hipótesis ordenadas con su comprobación y la regla de alerta propuesta.

## Cuándo no usarla

Si la variación es de los últimos tres o cuatro días, espera: vas a diagnosticar un hueco de reporte. Si no tienes valores diarios y solo manejas totales mensuales, no hay base que construir. Si el volumen es muy bajo, el ruido se come la señal y lo honesto es analizar semanas en vez de días. Si lo que buscas es específicamente el porqué de una bajada de orgánico, con impresiones, posiciones y CTR, eso es un [diagnóstico de caída de tráfico orgánico](/skills/caida-trafico-organico) y va más a fondo en esa parte. Y si lo que llevas tres meses viendo es una bajada lenta y sostenida, eso no es una anomalía: es una tendencia, y se trabaja de otra forma.
