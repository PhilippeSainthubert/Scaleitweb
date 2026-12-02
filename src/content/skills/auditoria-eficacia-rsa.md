---
title: "Mejorar la eficacia de anuncios RSA: skill de auditoría"
description: "Cómo mejorar la eficacia de tus anuncios RSA: una skill que lee el informe de activos y decide qué titular fijar, sustituir o quitar, y por qué."
nombre: "Auditoría de eficacia de RSA"
tema: google-ads
pubDate: 2026-12-02
necesita:
  - "Informe de activos de anuncios exportado de la cuenta"
  - "Métricas por activo, si tu informe las incluye"
  - "La eficacia de cada anuncio y el periodo del export"
  - "Qué activos están fijados y a qué posición"
  - "La landing de destino de cada grupo auditado"
entrega: "Un diagnóstico por anuncio de por qué su eficacia está donde está y una decisión por cada titular y descripción (conservar, vigilar, sustituir o quitar) con su motivo, más el plan de cambios por rondas y la fecha de revisión."
herramientas: ["Informe de activos de anuncios", "Métricas por activo", "Google Ads"]
preguntas:
  - p: "¿Subir la eficacia del anuncio mejora los resultados?"
    r: "No automáticamente. Es una señal sobre el juego de activos, no una previsión de rendimiento: te avisa de que faltan ángulos o de que hay repeticiones. La skill la usa como pista para diagnosticar, nunca como objetivo a maximizar rellenando líneas."
  - p: "¿Qué hago con los titulares que no tienen datos?"
    r: "Dejarlos rodar. Falta de datos no es mal rendimiento, y quitarlos es tirar información que todavía no has recogido. La skill los separa en un apartado propio y dice qué volumen haría falta para poder juzgarlos."
  - p: "¿Cuántos activos conviene cambiar de una vez?"
    r: "Dos o tres por anuncio como mucho, manteniendo el papel de cada uno que sale. Si los cambias todos a la vez, pierdes la referencia y vuelves a empezar a acumular datos desde cero."
  - p: "¿Sirve si mi grupo tiene poco volumen?"
    r: "Sirve a medias y la skill lo dice arriba. Con poco volumen nunca vas a tener datos fiables por activo: lo que sí puede revisar es la cobertura de ángulos, las repeticiones y las fijaciones que están frenando la rotación."
---

Esta skill coge el informe de activos de tus anuncios adaptables de búsqueda, con la calificación de cada titular y descripción y sus métricas, y devuelve una decisión por cada línea: conservar, vigilar, sustituir o quitar, siempre con el motivo escrito. Para mejorar la eficacia de un anuncio RSA no hace falta rellenar campos hasta que la barra suba, sino saber qué activo está repitiendo lo que ya dice otro, cuál promete algo que la landing no sostiene y cuál simplemente todavía no ha acumulado datos suficientes para juzgarlo.

Compensa cuando heredas una cuenta con anuncios que nadie ha tocado en meses, cuando varios grupos marcan eficacia baja y no sabes por dónde empezar, o cuando toca renovar activos y quieres hacerlo sin borrar el histórico de lo que funcionaba.

## Para qué sirve

El error más caro al revisar un RSA es confundir "rinde mal" con "no tiene datos". Un titular que acumula cuatro impresiones no está diciendo nada sobre su calidad, pero en una revisión rápida cae igual que uno que lleva meses con volumen y calificación baja. Así se acaban sustituyendo líneas al azar y empezando de cero cada pocas semanas.

El segundo error es tratar la puntuación de eficacia como un objetivo. Es una señal útil sobre el juego de activos, no una previsión de resultados, y se puede subir rellenando con variantes intercambiables que no aportan ningún argumento nuevo. El anuncio queda "completo" y sigue diciendo lo mismo ocho veces.

Con un prompt suelto tampoco sale: pegas el export y recibes una lista de sugerencias sin criterio de corte, sin mirar qué papel cumple cada línea y sin comprobar si lo que promete existe en la página de destino. La coherencia entre keyword, anuncio y landing no es un detalle de estilo, es [parte de lo que determina el nivel de calidad de la cuenta](/blog/mejorar-nivel-calidad-google-ads).

## Cómo trabaja

El orden está pensado para no tomar decisiones sobre datos que no existen.

Primero comprueba que el export se puede leer: cuántos activos se quedan sin calificación, qué periodo cubre y qué anuncios llevan tan poco tiempo publicados que no procede auditarlos. Luego aplica el corte de volumen y separa los activos que sí se pueden juzgar de los que no, con un criterio explícito que queda escrito en la entrega.

Después mira el conjunto, no las líneas sueltas: qué papel cumple cada titular, qué roles están sin cubrir, cuáles están saturados y qué palabras se repiten en más de dos activos. Un titular con buena calificación puede sobrar igualmente si repite lo que ya dicen otros tres.

A continuación revisa las fijaciones, que suelen ser la causa oculta de que un anuncio no rote y de que unos pocos activos acaparen todas las impresiones. Solo entonces decide activo por activo, y cierra con un plan por rondas: dos o tres cambios por anuncio, manteniendo el rol de cada uno que sale, y una fecha de revisión que depende del volumen del grupo y no del calendario.

## Un ejemplo

```text
Usa la skill de auditoría de eficacia de RSA.

Adjunto el informe de activos de los anuncios de la campaña
de búsqueda de marca y de la genérica, del 1 de septiembre al
30 de noviembre, con las columnas de calificación e
impresiones por activo. Te paso también la eficacia que marca
cada anuncio y la URL de la landing de cada grupo. La
conversión es solicitar una demo. Dos titulares están fijados
en la posición 1 y no sé por qué.
```

Lo que devuelve es el resumen con el problema dominante, la ficha de cada anuncio con sus roles cubiertos y vacíos, la tabla de activos con la decisión y el motivo de cada uno, la lista de los que no tienen datos suficientes, el plan de cambios por rondas y qué mirar después.

## Cuándo no usarla

No la uses si lo que tienes es un anuncio recién publicado: no hay nada que auditar todavía. Tampoco si no puedes exportar el detalle por activo, porque entonces la revisión se queda en cobertura de ángulos y repeticiones.

Si la auditoría concluye que hay que sustituir varias líneas, el siguiente paso es escribirlas, y eso lo hace [la skill de variantes de títulos y descripciones RSA](/skills/variantes-rsa-b2b). Y si el problema de fondo es que los grupos mezclan intenciones o que la oferta no interesa, esto es solo una pieza dentro de [un orden más amplio para optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b): ningún cambio de titulares arregla una estructura mal montada.
