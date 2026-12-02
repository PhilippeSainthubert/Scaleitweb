---
title: "Skill para estructurar una cuenta de Google Ads B2B"
description: "Cómo estructurar una cuenta de Google Ads B2B: una skill que reorganiza campañas, grupos y keywords por intención, con presupuesto y nomenclatura."
nombre: "Reestructura de cuenta Google Ads"
tema: google-ads
pubDate: 2026-12-02
necesita:
  - "Export de estructura: campañas, grupos, keywords y concordancias"
  - "Informe de rendimiento por campaña y por grupo"
  - "Un periodo de 90 a 180 días"
  - "Tus líneas de servicio y qué conversión vale"
  - "Presupuesto mensual, países e idiomas"
entrega: "El mapa de la cuenta actual con el destino de cada grupo, la estructura nueva de campañas y grupos por línea de servicio e intención, la nomenclatura con sus valores permitidos, el reparto de presupuesto desde el gasto real y el plan de migración por olas."
herramientas: ["Google Ads informe de palabras clave", "Informe de rendimiento por campaña", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántas campañas debería tener una cuenta de Google Ads B2B?"
    r: "Las que el presupuesto pueda alimentar. La skill separa un bloque solo cuando quieres decidir su presupuesto aparte, pedirle otro objetivo, o cuando cambia el país, el idioma o la landing. Si un bloque no llega al 10% del presupuesto ni tiene conversiones propias, entra como grupo de anuncios y no como campaña."
  - p: "¿Hay que crear las campañas nuevas de cero o se pueden renombrar las que ya hay?"
    r: "Siempre que la estructura de grupos y keywords aguante, renombrar es más barato que recrear. La skill marca en el mapa qué se mantiene, qué se funde y qué nace, para que no se rehaga lo que solo necesitaba otro nombre."
  - p: "¿Qué pasa con el rendimiento durante la migración?"
    r: "Las campañas nuevas pasan por un periodo de ajuste y sus primeras semanas no son comparables con las anteriores. Por eso el cambio va en olas, con dos o tres semanas entre una y otra, y con un criterio escrito de vuelta atrás."
  - p: "¿Sirve si buena parte del gasto está en Performance Max?"
    r: "La clasificación por línea de servicio y el reparto de presupuesto sirven igual, y esas campañas entran en el mapa. Lo que no puedes hacer ahí es repartir keywords en grupos, así que la skill lo trata como un bloque aparte y lo deja marcado."
---

Esta skill reorganiza una cuenta de Google Ads a partir del export de campañas, grupos y palabras clave, y devuelve la estructura nueva por línea de servicio e intención, con el presupuesto de cada bloque y la nomenclatura. Para estructurar una cuenta de Google Ads B2B, el orden es clasificar primero las keywords que están vivas, decidir después qué merece campaña propia y repartir el presupuesto al final, con el gasto real delante.

Compensa cuando la cuenta ha crecido a base de campañas que se lanzaron para una cosa concreta, nadie recuerda el criterio con el que se separaron y el listado tiene nombres como "Nueva campaña 2 copia".

## Para qué sirve

Una cuenta desordenada no falla por una métrica, falla por las decisiones que ya no puedes tomar. No sabes cuánto estás invirtiendo en cada línea de servicio porque el gasto está repartido entre campañas que mezclan dos. No puedes subir presupuesto a lo que funciona porque lo que funciona está dentro de una campaña que también lleva lo que no. Y cada informe hay que montarlo a mano, porque los nombres no dicen nada.

Hecha a mano, la reestructura se cae por dos sitios. El primero es el punto de partida: se reorganizan las 800 keywords del export cuando solo 120 han tenido una impresión en seis meses, y se acaba montando una estructura preciosa alrededor de palabras muertas. El segundo es el entusiasmo: se separa todo de todo, quedan quince campañas con presupuestos minúsculos y ninguna reúne datos suficientes para decidir nada.

Con un prompt suelto sale un organigrama bonito sin presupuesto ni plan de migración, que nadie llega a ejecutar. Si acabas de heredar la cuenta, antes de reestructurar conviene saber [dónde mirar primero](/blog/auditar-cuenta-google-ads-heredada): hay problemas de medición que no se arreglan moviendo campañas.

## Cómo trabaja

Primero separa lo vivo de lo muerto. Lo que no tuvo impresiones en el periodo no entra en la estructura nueva, y el número de keywords que se caen suele ser la noticia del día.

Después clasifica lo que queda en dos ejes, línea de servicio e intención (marca, competencia, comercial, problema, informacional), y cruza los dos con el gasto real de cada celda.

Solo entonces decide qué es campaña y qué es grupo, con una prueba concreta: se separa cuando quieres gastar distinto, medir distinto o pujar distinto, o cuando cambia el país, el idioma o la landing. Lo demás se funde. Dentro de cada campaña, un grupo por tema que pueda ir al mismo anuncio y a la misma landing.

La nomenclatura viene después de la estructura, no antes, con valores cerrados por campo para que no se degrade en tres meses. Y el presupuesto se reparte partiendo del gasto real reagrupado, no del reparto antiguo, porque el reparto antiguo es consecuencia de la estructura que estás tirando.

Al final, el plan de migración por olas, de menos a más riesgo, con qué se mide en cada una y cuándo se lee.

## Un ejemplo

```text
Usa la skill de reestructura de cuenta Google Ads.

Adjunto el export de estructura (campaña, grupo, keyword,
concordancia, estado, URL) y el informe de rendimiento por
campaña y grupo de los últimos 180 días. Vendemos software
de mantenimiento industrial, con tres líneas: GMAO, gestión
de repuestos e inspecciones. Vendemos en España y Portugal.
Conversión buena: solicitud de demo. Presupuesto: 6.000 al
mes, se mantiene.
```

Lo que devuelve es el mapa de la cuenta actual con el destino de cada grupo, la tabla de campañas nuevas con su presupuesto y su porcentaje, el detalle de grupos con keywords y landing, la nomenclatura con la equivalencia de nombres viejos a nuevos, el reparto de presupuesto con el motivo de cada movimiento y el plan de olas con su criterio de vuelta atrás.

## Cuándo no usarla

Si el problema no es la estructura sino que dos campañas se pisan las mismas consultas, esto es demasiado: eso se resuelve con la [skill de canibalización entre campañas](/skills/canibalizacion-palabras-google-ads), que decide dueño y escribe las negativas.

Si la cuenta tiene muy poco gasto, reestructurar no es la palanca. Con presupuestos pequeños, más campañas es peor, y la conversación es otra: [cuánto presupuesto hace falta para que paid funcione en B2B](/blog/presupuesto-minimo-paid-b2b).

Y si las conversiones que hay registradas no son fiables, o no distinguen un formulario de empleo de una demo, arregla eso antes. Repartir presupuesto con datos de conversión malos es repartirlo al azar con más pasos.
