---
title: "Cuánto cobra un influencer por publicación: skill de benchmark"
description: "Skill que calcula el CPM previsto de las ofertas de creadores, las compara por canal y tamaño de cuenta y marca cuáles están fuera de rango."
nombre: "Benchmark de tarifas por canal y tamaño"
tema: influencers
pubDate: 2026-12-18
necesita:
  - "Listado de ofertas recibidas, con precio y qué incluye cada una"
  - "Canal, formato y número de piezas de cada propuesta"
  - "Seguidores y vistas de las últimas piezas de cada creador"
  - "Porcentaje de audiencia en tu mercado, si lo tienes"
  - "Tus referencias: colaboraciones pagadas antes o CPM de tus anuncios"
entrega: "Una tabla con el coste por mil impresiones previsto y prudente de cada oferta, el rango de su grupo por canal, formato y tamaño, y si queda por encima, dentro o por debajo. Con el precio que la llevaría a la mediana y la acción para cada una."
herramientas: ["Google Sheets", "CSV", "Estadísticas de los perfiles de los creadores"]
preguntas:
  - p: "¿Cuánto cobra un influencer por publicación?"
    r: "No hay una tabla de precios fiable que sirva para tu caso: dos cuentas con los mismos seguidores pueden tener vistas muy distintas. Lo útil es pasar cada tarifa a coste por mil impresiones previstas y compararla con las demás ofertas del mismo canal y tamaño, que es lo que hace la skill."
  - p: "¿Por qué calcular el CPM con vistas y no con seguidores?"
    r: "Porque pagas por lo que se ve, y los seguidores no dicen cuántos verán la pieza. La skill usa la mediana de vistas de las últimas piezas del mismo formato y un escenario prudente con el percentil 25."
  - p: "¿Cuántas ofertas necesito para que el rango sirva?"
    r: "La skill pide al menos cuatro ofertas con dato de alcance por grupo de canal, formato y tamaño. Con menos, une el grupo al tramo contiguo o lo compara solo con tus referencias, y lo deja marcado."
  - p: "¿Me dice cuál es el precio normal del mercado?"
    r: "No. El rango sale de las ofertas que te han llegado y de lo que tú ya has pagado. Si no hay fuente, no da cifras de mercado."
---

Esta skill responde a cuánto cobra un influencer por publicación con tus propias ofertas: pasa cada tarifa recibida a coste por mil impresiones previsto, la compara con las demás del mismo canal, formato y tamaño de cuenta, y marca cuáles están por encima, dentro o por debajo del rango. Compensa cuando tienes varias propuestas encima de la mesa, de redes y tamaños distintos, y necesitas un criterio igual para todas antes de decidir con quién negociar.

## Para qué sirve

Cuando llegan diez ofertas de creadores, cada una viene en su formato: uno pasa un precio por reel, otro un paquete con stories y derechos para anuncios, otro un vídeo de YouTube con exclusividad de tres meses. Comparar totales no dice nada, y comparar precio por seguidor dice algo peor, porque los seguidores no son las personas que verán la pieza.

A mano suele fallar en tres sitios. Se mezclan en un mismo número la publicación, la producción y los derechos, así que la oferta más completa parece la más cara. Se compara una story con un vídeo largo como si una vista valiera lo mismo. Y se usa la media de vistas, que un vídeo viral dispara y que el creador no va a repetir en tu colaboración.

Con un prompt suelto aparece otro problema: el modelo suele ofrecer un "precio de mercado" por red social con pinta de dato, sin fuente, y acabas juzgando tus ofertas contra una cifra que nadie ha medido.

## Cómo trabaja

El orden va de igualar lo que se compra a sacar conclusiones, porque cualquier comparación anterior a eso compara cosas distintas.

1. **Normaliza las ofertas**: una moneda, sin impuestos, con la comisión de agencia aparte y el precio separado en distribución, producción y derechos cuando viene desglosado. El CPM se calcula solo sobre lo que pagas por publicar.
2. **Estima impresiones con vistas**: mediana de las últimas 10 a 15 piezas del mismo formato, un escenario prudente con el percentil 25 y, si lo tienes, la parte de la audiencia que está en tu mercado.
3. **Calcula el CPM previsto, el prudente y el útil** de cada oferta.
4. **Forma grupos comparables** por canal, formato y tramo de tamaño, y exige un mínimo de ofertas para dar un rango propio.
5. **Sitúa cada oferta** frente al percentil 25, la mediana y el percentil 75 de su grupo, y calcula el precio que la dejaría en la mediana.
6. **Revisa antes de etiquetar**: una oferta barata puede esconder vistas infladas y una cara puede incluir derechos. Solo después asigna aceptar, negociar, pedir datos o descartar.

## Un ejemplo

```text
Usa la skill de benchmark de tarifas por canal y tamaño.

Vendemos un software de gestión de turnos a cadenas de
restauración en España. Te paso un CSV con las 14 ofertas
que hemos recibido de creadores de Instagram, TikTok y
YouTube: precio, qué incluye cada una, seguidores y las
vistas de sus últimas piezas.

También te paso lo que pagamos el año pasado a tres
creadores y el CPM de nuestras campañas de Meta en este
público. Trabajamos en Google Sheets.
```

Lo que devuelve es un resumen de cinco líneas, la tabla de ofertas con su CPM previsto y prudente, su posición y la acción recomendada, la tabla de rangos por grupo con su fiabilidad, una lectura de qué canal y qué tramo de tamaño salen más baratos por impresión con la cifra que lo apoya, la lista de ofertas que conviene revisar antes de decidir y los datos que faltan por pedir a cada creador. Si lo pides, añade las fórmulas para tu hoja.

Las ofertas que quedan por encima traen el precio que las llevaría a la mediana. Para convertir eso en una conversación con el creador está la skill de [tarifas y guion de negociación](/skills/tarifas-y-negociacion-creadores), y para lo que se negocia además del precio, [esta guía](/blog/cuanto-cobra-un-creador-y-que-negociar).

## Cuándo no usarla

No elige creadores ni dice si su audiencia es real. Si las vistas vienen infladas, el CPM saldrá bajo con datos malos: para eso va antes la [auditoría de audiencia falsa](/skills/auditoria-audiencia-falsa-influencer).

Tampoco es un informe de tarifas de mercado. El rango sale de tus ofertas y de tus referencias, así que con tres o cuatro propuestas no hay base para hablar de tendencias por tamaño, y la skill lo dirá en lugar de forzar una conclusión.

Y no sirve para ofertas en las que el creador solo produce contenido para tus anuncios sin publicar en su perfil: ahí no compras impresiones, compras producción y licencia, y el CPM no aplica.
