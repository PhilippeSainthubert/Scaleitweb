---
title: "Cómo hacer un test A/B en anuncios: la skill que lo diseña"
description: "Cómo hacer un test A/B en anuncios de Meta o LinkedIn: una skill que aísla la variable, calcula los días y escribe la regla de parada antes de lanzar."
nombre: "Diseño de test A/B en paid social"
tema: paid-social
pubDate: 2026-12-02
necesita:
  - "La idea que quieres probar, aunque esté mal formulada"
  - "Plataforma, tipo de campaña y evento de optimización"
  - "Export histórico de la cuenta de los últimos 30 a 90 días"
  - "Qué cuenta como lead bueno y cuánto tarda ventas en saberlo"
  - "Presupuesto disponible para el test y fecha límite"
  - "Qué campañas y audiencias están corriendo ahora"
entrega: "La ficha del test lista para ejecutar: variable aislada, control y retador con la lista de lo que se mantiene idéntico, métrica de decisión y de guardia, eventos y días necesarios con la aritmética a la vista, tabla de montaje por variante y la regla de parada escrita antes de lanzar."
herramientas: ["Datos históricos de la cuenta", "Meta Ads", "LinkedIn Ads", "Calculadora de tamaño muestral", "CRM"]
preguntas:
  - p: "¿Cuánto tiene que durar un test A/B de anuncios?"
    r: "Lo que tarde en acumular los eventos necesarios por variante, no una cifra fija. Sale de la tasa base de tu cuenta, de la diferencia mínima que te haría cambiar de decisión y del presupuesto diario. La skill hace esa aritmética y redondea a semanas completas para que entren todos los días de la semana."
  - p: "¿Puedo probar creatividad, copy y landing a la vez?"
    r: "Puedes, pero entonces no es un test A/B, es una comparación de dos conceptos. Ganes o pierdas no sabrás qué pieza lo hizo. La skill lo permite si lo pides, lo etiqueta como test de concepto y avisa de que el siguiente test tendrá que desmontar el paquete."
  - p: "¿Y si no tengo presupuesto para que el test concluya?"
    r: "Lo normal en B2B. La skill lo dice en el veredicto en lugar de lanzarlo igual, y propone la salida: subir la métrica de decisión un escalón, agrupar cambios en un test de concepto, llevarlo a la campaña con más volumen o decidir por criterio midiendo antes y después."
  - p: "¿Vale para Meta Ads y para LinkedIn Ads?"
    r: "Sí. El diseño del test no depende de la plataforma. Lo que cambia es el montaje, y ahí la skill describe lo que configuras sin inventarse nombres de menús: te dice qué comprobar en la documentación de tu plataforma antes de lanzar."
---

Esta skill convierte una idea difusa sobre anuncios en un test A/B que se puede ejecutar y leer: una sola variable aislada, control y retador, una métrica que decide, el número de eventos y de días que hacen falta con el presupuesto que tienes, y la regla de parada firmada antes de que entre la primera impresión. Funciona igual en Meta Ads y en LinkedIn Ads, porque lo que diseña es el experimento, no la campaña.

Compensa cuando alguien del equipo suelta "habría que probar vídeo" y nadie sabe traducirlo a algo medible, y también cuando ya hacéis tests pero cada uno termina en una discusión sobre si el resultado cuenta.

## Para qué sirve

El problema no es que no se prueben cosas, es que se prueban mal y luego hay que fiarse de la intuición igual. Los tres fallos que se repiten son siempre los mismos.

El primero: cambiar varias cosas a la vez. Vídeo nuevo, copy nuevo y landing nueva contra lo de antes. Si gana, no sabes qué ganó; si pierde, descartas tres ideas buenas por culpa de una mala.

El segundo: no comprobar si el test puede concluir. En B2B la tasa de conversión es baja y el presupuesto, corto. Un test que necesitaría tres meses de gasto para detectar la diferencia que buscas se lanza igual, se para a los diez días y se decide con veinte leads por variante, que es exactamente lo mismo que decidir a cara o cruz pero gastando dinero.

El tercero: no escribir la regla de parada. Sin fecha mínima ni umbral, alguien mira el panel el tercer día, ve a una variante arriba y la declara ganadora. Con poco volumen, los primeros días mienten casi siempre.

A eso se suma el juez equivocado. Decidir una prueba de oferta por CTR acaba premiando al anuncio que más clics trae y peores leads deja, el patrón de [el CPL que engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

## Cómo trabaja

Empieza por el final: qué decisión desbloquea el resultado. Si ninguna respuesta cambiaría lo que vais a hacer, el test no se diseña, se descarta. Ese filtro ahorra más presupuesto que cualquier optimización.

Después clasifica la idea en un nivel (oferta, ángulo, formato, elemento concreto, audiencia o destino) y aísla una sola variable, empezando por el nivel más alto que todavía no esté resuelto. No tiene sentido probar un titular si aún no sabes si la oferta interesa.

Luego elige la métrica de decisión recorriendo el embudo de abajo arriba y quedándose con la más profunda que vaya a acumular volumen suficiente, con sus métricas de guardia para que no gane un anuncio que trae leads baratos y sin capacidad de compra. Solo entonces calcula eventos y días, con la tasa base de tu propio histórico y la aritmética a la vista. Ese orden importa: calcular antes de elegir métrica da números bonitos sobre la métrica equivocada.

Cierra con el montaje (presupuesto fijo por variante, solapamiento de audiencias, arranque simultáneo, nomenclatura) y la regla de parada con sus tres desenlaces, incluido el empate, que es un resultado válido y casi nunca se contempla.

## Un ejemplo

```text
Usa la skill de diseño de test A/B en paid social.

Queremos probar si el formulario nativo de LinkedIn trae
mejores leads que nuestra landing. Vendemos software de
mantenimiento industrial a fábricas de 50 a 500 empleados;
decide el responsable de planta. Lead bueno es uno de ese
perfil con reunión agendada, y ventas tarda unos 12 días
en calificarlo.

Te pego el export de Campaign Manager de los últimos 60
días por campaña y por anuncio.

Podemos dedicar 60 euros al día durante el tiempo que haga
falta, pero no más de dos meses.
```

Lo que devuelve es el veredicto de si el test puede concluir con ese presupuesto, la ficha completa con control, retador y lo que se mantiene idéntico, la tabla de montaje por variante, los días estimados con el cálculo a la vista y la regla de parada lista para pegar donde guardéis las decisiones.

## Cuándo no usarla

No escribe los anuncios. Si lo que falta es material que probar, el paso previo es generar [ángulos y copies para creatividades B2B](/skills/angulos-creatividades-paid-social-b2b) y luego traer aquí la pregunta.

No analiza el resultado cuando el test termina ni calcula significación estadística: diseña el experimento y deja escrito el criterio con el que se leerá.

Y no arregla un problema de presupuesto. Si la cuenta no llega a los mínimos para que paid funcione en B2B, ningún diseño de test lo compensa, y conviene revisar antes [cuánto presupuesto hace falta](/blog/presupuesto-minimo-paid-b2b).
