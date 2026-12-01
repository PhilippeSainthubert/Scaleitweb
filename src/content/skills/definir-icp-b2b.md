---
title: "Skill para definir el ICP de una empresa B2B con datos de ventas"
description: "Cómo definir el ICP y el buyer persona de una empresa B2B: una skill que saca los criterios de tus clientes actuales y de los motivos de pérdida."
nombre: "Definir el ICP y buyer persona B2B"
tema: outbound
pubDate: 2026-12-01
necesita:
  - "Listado de clientes actuales con sector, tamaño, importe y fecha de alta"
  - "Operaciones ganadas y perdidas de los últimos 12 a 24 meses, con el motivo"
  - "Notas o transcripciones de llamadas, aunque estén desordenadas"
  - "Qué vende la empresa y a qué precio medio"
  - "Cargos de quien decide, quien usa y quien bloquea"
entrega: "Un ICP con criterios firmográficos, tecnológicos y de dolor, separando los que se pueden filtrar en una lista de los que solo se verifican en la llamada, más las señales de descarte, dos o tres fichas de persona, un cuestionario de calificación y la prueba del filtro contra tus últimas operaciones cerradas."
herramientas: ["Export del CRM", "Notas y transcripciones de llamadas", "Listado de clientes actuales", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántos clientes hacen falta para definir un ICP con datos?"
    r: "Con menos de diez clientes o menos de diez operaciones perdidas no hay patrón que medir. La skill lo dice al principio y marca todo el resultado como hipótesis, además de indicar qué datos recoger en los próximos tres meses para cerrarlo."
  - p: "¿En qué se diferencia el ICP del buyer persona?"
    r: "El ICP describe la empresa a la que quieres vender y sirve para construir la lista. El buyer persona describe a las personas que deciden, usan y bloquean dentro de esa empresa, y sirve para escribir el mensaje. La skill entrega los dos, en ese orden."
  - p: "¿Por qué hace falta mirar también los clientes perdidos?"
    r: "Porque un criterio que comparten todos tus clientes buenos y también todos los que perdiste no separa nada: describe tu base de prospección, no tu mercado. Sin grupo de contraste no se puede saber qué criterio discrimina de verdad."
  - p: "¿Cada cuánto conviene revisar el ICP?"
    r: "Cuando cambia el producto o el precio, y en cualquier caso una o dos veces al año. La skill cierra con la prueba retroactiva contra las últimas operaciones, así que la siguiente revisión consiste en repetir esa prueba con los cierres nuevos."
---

Esta skill construye el ICP de una empresa B2B a partir de sus propios datos: el listado de clientes actuales, las operaciones ganadas y perdidas con su motivo, y las notas de llamadas. Devuelve criterios firmográficos, tecnológicos y de dolor, las señales de descarte y dos o tres fichas de persona, todo validado contra los cierres reales de los últimos meses.

Compensa cuando el outbound no responde y nadie sabe si el problema es el mensaje o la lista, cuando hay clientes que se fueron a los tres meses y no se entiende por qué, o cuando cada persona del equipo tiene en la cabeza un perfil de cliente distinto.

## Para qué sirve

El ICP de la mayoría de empresas B2B es una frase de la web: "empresas industriales de 50 a 500 empleados en España". Eso no es un ICP, es una descripción de a quién ya se le ha escrito. No descarta a nadie, no construye una lista y no decide nada.

Hecho a mano, el ejercicio se cae por tres sitios. El primero es la definición de buen cliente: si se usa la facturación, el ICP acaba apuntando a cuentas grandes que tardan un año en firmar y se van al segundo. El segundo es que solo se miran los ganados, así que se confunden los atributos que concentran con los que simplemente describen la base de datos. El tercero es el salto al buyer persona de manual, con edad, aficiones y nombre inventado, que no cambia ni una línea del primer mensaje.

Con un prompt suelto es peor: el asistente no tiene datos, así que escribe el ICP típico del sector y suena bien. Luego el equipo prospecta con ese perfil y descubre el error seis semanas después. El contexto completo del problema está en [cómo definir tu ICP en B2B sin inventártelo](/blog/definir-icp-b2b).

## Cómo trabaja

El orden es lo que hace que el resultado sea usable.

Primero define qué es un buen cliente, con umbrales explícitos de retención, importe, ciclo y recomendación, y clasifica la cartera en buenos, normales y malos. Los perdidos y las bajas forman el grupo de contraste.

Después compara los dos grupos atributo a atributo. Un criterio entra solo si aparece en al menos dos tercios de los buenos y en menos de un tercio del contraste. Lo demás se descarta por no discriminar, y queda escrito con el motivo.

Luego hace la separación que falta en casi todos los ICP: qué criterios se pueden filtrar en una lista antes de hablar con nadie, y qué criterios solo se verifican en la llamada. Un ICP cuyos criterios principales son el presupuesto y la urgencia no sirve para construir nada.

Del dolor se encarga aparte, con las notas de llamada y citas textuales, separando el motivo de compra aseado que figura en el CRM del dolor real que se dijo en voz alta. Y cierra con el anti-ICP sacado de las pérdidas por "sin decisión" y de las bajas tempranas, que es donde está el dinero que se deja de perder.

El último paso es la prueba: aplicar el filtro hacia atrás a las últimas operaciones. Si las perdidas también lo habrían pasado, el ICP no sirve y hay que volver a empezar.

## Un ejemplo

```text
Usa la skill de definir el ICP B2B.

Adjunto el export del CRM con las operaciones cerradas de los
últimos 18 meses (ganadas y perdidas, con el motivo y el ciclo),
el listado de los 34 clientes actuales con sector, empleados,
importe anual y fecha de alta y de baja, y las notas de 12
llamadas de descubrimiento. Vendemos software de control de
producción a fabricantes, ticket medio de unos 9.000 euros al año.
Construimos las listas con una herramienta de prospección por
sector y tamaño.
```

Lo que devuelve es la tabla de criterios con el porcentaje de presencia en buenos y en perdidos, marcando cada uno como excluyente, de peso o descartado; los requisitos técnicos separados de las correlaciones; los dolores en cita textual con el cargo que los dijo y cuántos clientes los repiten; las señales de descarte con la pregunta que las detecta; las fichas de persona; el cuestionario de calificación con la respuesta que descalifica en cada pregunta; el filtro listo para pegar en la herramienta de listas; y la prueba retroactiva con las excepciones. Con eso ya se puede construir una [lista de prospección con señales](/blog/lista-prospeccion-con-senales) y escribir las secuencias.

## Cuándo no usarla

Si tienes menos de diez clientes y pocas pérdidas registradas, la skill lo va a decir y el resultado será un ICP por hipótesis: útil para empezar, pero hay que tratarlo como tal y revisarlo con los primeros cierres. Si acabas de cambiar de producto o de precio, los clientes anteriores describen un mercado que ya no es el tuyo. Y si el ICP ya está claro y lo que falta es el mensaje y la cadencia, lo que necesitas es la [skill de outbound](/blog/skill-outbound-para-ia), que empieza por la señal y no por el perfil.
