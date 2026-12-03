---
title: "Skill de señales de compra para prospección B2B"
description: "Cómo detectar señales de compra en una cuenta B2B: una skill que fecha y puntúa ofertas, noticias, cambios de web y movimientos de equipo, y escribe el gancho."
nombre: "Detectar señales de compra en una cuenta"
tema: outbound
pubDate: 2026-12-03
necesita:
  - "La cuenta: nombre, dominio y país"
  - "Qué vendes y a qué problema operativo responde"
  - "Ofertas de empleo abiertas y retiradas hace poco"
  - "Notas de prensa, noticias y cambios en la web"
  - "Movimientos de equipo vistos en LinkedIn"
  - "Contactos anteriores con la cuenta y su fecha"
entrega: "El inventario fechado de las señales de la cuenta puntuadas por frescura, fuerza y accionabilidad, el veredicto de prioridad (contactar ahora, vigilar o aparcar) y el gancho de apertura construido sobre una sola señal, en versión email y versión LinkedIn."
herramientas: ["Ofertas de empleo", "Notas de prensa", "LinkedIn", "Web de la cuenta"]
preguntas:
  - p: "¿Qué cuenta como señal de compra y qué no?"
    r: "Una señal tiene fecha, describe un cambio y toca el proceso sobre el que actúa tu producto. Que una empresa tenga 300 empleados o esté en tu sector no es una señal: es un criterio de lista que ya deberías haber resuelto antes de llegar aquí."
  - p: "¿La skill busca las señales por mí?"
    r: "No las extrae de ninguna plataforma. Lee lo que le pegues o lo que pueda abrir, y si no tiene navegación lo dice en la primera línea. Lo que nunca hace es rellenar un hueco con una señal plausible: lo que no ha leído, no existe."
  - p: "¿Cuánto tiempo vale una señal?"
    r: "Depende del tipo, y la skill escribe la ventana que aplica en cada caso para que puedas discutirla. Una oferta de empleo vive mientras está publicada y abre una segunda ventana cuando entra la persona; un cambio de web se enfría en semanas. Una señal fuerte pero vieja no abre el mensaje."
  - p: "¿Puedo pasarle varias cuentas a la vez?"
    r: "Sí, en tandas de 10 a 15. Cada cuenta lleva lectura manual de sus fuentes, y por encima de ahí el análisis se vuelve superficial justo en la parte que decide la prioridad."
---

Esta skill analiza las señales de compra de una cuenta B2B concreta y te dice si es momento de contactarla y con qué frase abrir. Coge las ofertas de empleo, las notas de prensa, los cambios de la web y los movimientos de equipo, los fecha uno a uno, los puntúa por frescura, fuerza y accionabilidad, y entrega un veredicto: contactar ahora, vigilar con un disparador escrito, o aparcar.

Compensa cuando la lista de cuentas ya está hecha y lo que falta es el orden: a quién se escribe esta semana y por qué a esa y no a la de al lado.

## Para qué sirve

El problema del outbound frío no suele ser el mensaje, es el momento. La misma frase enviada a la misma persona funciona o no según lo que esté pasando dentro de la empresa esa semana. Las señales son la única forma barata de aproximarse a eso desde fuera.

Hecho a mano se rompe por tres sitios. El primero es confundir señal con dato: se anota "empresa de 300 empleados del sector logístico" y se llama señal a lo que es firmografía de toda la vida. El segundo es no fechar nada. Alguien ve una ronda de financiación, la usa de gancho y resulta que es del año pasado, con lo cual el mensaje llega como si acabara de enterarse. El tercero es apilar: meter en la apertura la oferta de empleo, el fichaje y la nueva página de precios, todo junto. Eso no demuestra interés, suena a que llevas semanas mirándoles.

Con un prompt suelto aparece un cuarto fallo, peor: el asistente devuelve señales que suenan verosímiles y no ha comprobado ninguna. Fechas inventadas, rondas que no existen, cargos que nadie ocupa. El fondo del asunto está en [tus secuencias de outbound no fallan por el copy](/blog/outbound-no-falla-por-el-copy).

## Cómo trabaja

El orden importa porque cada paso descarta trabajo del siguiente.

Primero separa señal de dato fijo: si no tiene fecha, no describe un cambio o no toca tu proceso, no abre. Lo que sobrevive se lee con el criterio propio de su fuente. Una oferta de empleo no se lee buscando "contratan", se lee buscando a quién, si el puesto es nuevo o reposición, y qué responsabilidades lista la descripción, que es donde la empresa cuenta su proceso actual y sus huecos. Una noticia no se clasifica por el titular sino por el trabajo nuevo que genera dentro. Un cambio de web solo cuenta si se puede comparar con una versión anterior.

Después puntúa cada señal en tres ejes y los separa a propósito: frescura, fuerza y accionabilidad. Separados porque se confunden. La señal más llamativa suele ser la más vieja, y la más fresca a veces no implica nada.

Con eso decide la prioridad de la cuenta y, solo entonces, elige una señal de apertura: la más fresca de las que tengan fuerza suficiente. El gancho se monta en tres piezas (el hecho con su fecha, la consecuencia operativa en condicional, una pregunta cerrada) y pasa dos pruebas: la del "¿y qué?" y la del calco, que es comprobar si el mensaje serviría igual cambiando el nombre de la empresa.

Lo que no se contacta no se abandona: queda con una fuente que revisar, una frecuencia y el hecho concreto que reabre el contacto.

## Un ejemplo

```text
Usa la skill de detectar señales de compra en una cuenta.

Cuenta: una empresa de distribución alimentaria en España,
te paso el dominio. Vendemos software de planificación de rutas
a responsables de logística; el dolor es que planifican en Excel
y pierden horas cada mañana.

Te pego las tres ofertas de empleo que tienen abiertas, la nota
de prensa de la apertura de su nueva nave, lo que ha cambiado
en su web respecto a una captura de hace seis meses y dos
movimientos que he visto en LinkedIn. Les escribimos en mayo
y no contestaron.
```

Lo que devuelve es la tabla de señales fechadas con su puntuación y su uso (abre, acompaña o descartada), una lectura de tres o cuatro frases sobre qué está pasando ahí, la señal elegida para abrir, el gancho en versión email y versión LinkedIn, las señales descartadas con su motivo y el plan de vigilancia. Para redactar el mensaje completo a partir de ahí, [cómo escribir un primer email en frío que se conteste](/blog/primer-email-que-se-contesta).

## Cuándo no usarla

Si todavía no sabes a qué empresas quieres escribir, el orden es el contrario: primero la [skill de construir la lista de cuentas objetivo](/skills/lista-cuentas-objetivo) y luego esta, cuenta a cuenta. Si lo que te falta es saber a quién dentro de la empresa, esto no lo resuelve: analiza la cuenta, no el comité de compra.

Tampoco sirve de mucho en mercados donde no se publica nada. Si tus cuentas objetivo no publican ofertas, no tienen sala de prensa y nadie del equipo está en LinkedIn, no hay material y la skill te lo dirá en lugar de fabricarlo. Y una señal indica momento, no intención: que una empresa acabe de contratar a alguien de tu área no significa que vaya a comprar, solo que hay una conversación posible esta semana que la semana pasada no existía.
