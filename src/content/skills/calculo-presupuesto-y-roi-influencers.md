---
title: "Cómo calcular el ROI de una campaña de influencers: skill"
description: "Cómo calcular el ROI de una campaña de influencers: una skill que monta el coste por entregable y proyecta alcance, leads y CPL en tres escenarios."
nombre: "Presupuesto y ROI previsto de influencers"
tema: influencers
pubDate: 2026-12-09
necesita:
  - "Objetivo de la campaña y la cifra que la haría rentable"
  - "Perfiles candidatos con las vistas de sus últimas piezas"
  - "Entregables y la tarifa de cada creador"
  - "Presupuesto total y si incluye amplificación"
  - "Tus tasas de visita a lead, lead a oportunidad y cierre"
  - "Valor de un cliente y tu coste por lead actual"
entrega: "El modelo de coste completo por entregable y la proyección de alcance, clics, leads, oportunidades y coste por lead en escenario bajo, base y alto. Con el punto de equilibrio, los tres supuestos que deciden el resultado y una recomendación de lanzar, probar en pequeño o no lanzar."
herramientas: ["Hoja de cálculo", "Datos históricos de campañas", "Métricas de los perfiles candidatos", "Tasas de conversión del CRM"]
preguntas:
  - p: "¿Cómo se calcula el ROI de una campaña de influencers?"
    r: "Encadenando impresiones útiles, clics, leads, oportunidades y clientes con tus propias tasas de conversión, y dividiendo el valor que sale entre el coste completo de la campaña, no solo entre las tarifas. La skill monta esa cadena en tres escenarios para que veas el rango, no una cifra única con pinta de certeza."
  - p: "¿Qué hago si no tengo datos históricos de campañas con creadores?"
    r: "Se usan tus tasas de otros canales y se marca cada una como supuesto, con la horquilla más ancha. Si faltan también esas, el modelo deja de ser una previsión y pasa a ser un cálculo inverso: cuántos leads tendría que traer la campaña para salir rentable."
  - p: "¿Por qué tres escenarios y no una previsión?"
    r: "Porque el alcance de una pieza varía mucho de una publicación a otra y una sola cifra esconde ese riesgo. La decisión se toma mirando el escenario bajo: si ahí el coste por lead es asumible, se lanza; si solo funciona el alto, se prueba en pequeño primero."
  - p: "¿Sirve para medir la campaña una vez lanzada?"
    r: "No. Esto se hace antes, para decidir si compensa y con qué presupuesto. Después toca medir lo real contra estos supuestos y corregirlos, que es un trabajo distinto."
---

Esta skill calcula el retorno previsto de una campaña con creadores antes de firmar nada. Para calcular el ROI de una campaña de influencers no parte de referencias de sector: encadena las impresiones útiles de cada perfil con tus propias tasas de conversión hasta llegar a leads, oportunidades y coste por lead, y lo hace en escenario bajo, base y alto.

Compensa cuando tienes tarifas sobre la mesa y hay que justificar el presupuesto, cuando quieres repartir una cantidad fija entre varios perfiles y no sabes cuántos caben, o cuando alguien de dirección pregunta qué va a traer esto y la respuesta de momento es alcance.

## Para qué sirve

El problema de estas campañas no es que no se midan después. Es que se aprueban sin un modelo, y entonces no hay nada contra lo que comparar el resultado. Se decide por el precio de la tarifa y por si el perfil gusta, y la conversación sobre retorno llega tarde, cuando el dinero ya está gastado.

Hecho a mano se rompe por cuatro sitios. El primero: contar solo las tarifas como coste, dejando fuera la amplificación, la producción y las horas de equipo. El segundo: proyectar sobre seguidores o sobre la mejor pieza del perfil, cuando la mediana de vistas es bastante más baja. El tercero: saltar de alcance a ventas sin pasar por la cadena intermedia, con lo que el número final puede ser cualquiera. El cuarto: una sola cifra de previsión, que esconde que entre el buen caso y el malo hay un factor de varias veces.

Con un prompt suelto sale algo peor: el modelo rellena los huecos con un CTR y una tasa de conversión que suenan razonables y no son tuyas, y acabas decidiendo sobre un retorno inventado con dos decimales.

## Cómo trabaja

El orden va del coste real hacia la decisión, y deja los supuestos a la vista en cada escalón.

Primero cierra el coste completo por entregable, con las líneas que suelen olvidarse, y mira qué porcentaje del presupuesto llega de verdad a los creadores y a la amplificación. Después estima el alcance por pieza con la mediana de las últimas publicaciones del mismo formato y lo recorta a audiencia útil: la parte que está en tu mercado y encaja con tu comprador.

Con esa cifra monta la cadena hasta el objetivo, paso a paso y con la fuente de cada tasa anotada. Solo entonces construye los tres escenarios, moviendo las tasas que tiene, no inventando otras nuevas. Y antes de dar un retorno, calcula el punto de equilibrio: cuántos clientes u oportunidades hacen falta para cubrir el coste, que es la cifra que más decisiones cambia.

Cierra con los tres supuestos que más mueven el resultado, porque esos son los que hay que verificar antes de firmar, y con el plan mínimo de medición para poder contrastar el modelo después.

## Un ejemplo

```text
Usa la skill de presupuesto y ROI previsto de influencers.

Vendemos un software de gestión de flotas a empresas de
transporte en España. Queremos probar con tres creadores
de LinkedIn y YouTube este trimestre, con 12.000 euros
en total incluyendo amplificación.

Abajo te paso: las tarifas que nos han pasado los tres,
las vistas de sus últimas piezas, nuestras tasas de
conversión del CRM del último año y nuestro coste por
lead actual en Google Ads.
```

Lo que devuelve es el veredicto en cuatro líneas, la tabla de coste con el reparto entre creadores, medios y trabajo interno, la proyección por creador, la tabla de escenarios con coste por lead y por oportunidad, el punto de equilibrio comparado con tus canales actuales y una recomendación de lanzar, probar en pequeño o renegociar.

## Cuándo no usarla

No elige creadores ni valida que su audiencia sea real. Si las vistas que le das vienen infladas, la proyección saldrá bonita con datos malos. Y no negocia el precio: para eso está la [skill de tarifas y negociación](/skills/tarifas-y-negociacion-creadores), que conviene pasar antes para que las tarifas que entran en el modelo sean las buenas.

Tampoco mide la campaña una vez lanzada. Esto es la previsión; medir lo que de verdad llegó hasta la oportunidad es [otro trabajo](/blog/medir-campana-con-creadores) y hay que hacerlo con el plan de medición que la skill deja preparado.

Y no arregla un problema de datos. Si tu ciclo de venta es largo y tu coste por lead no te dice nada sobre lo que acaba cerrando, el modelo heredará ese ruido: ahí [conviene mirar primero cómo lees el CPL](/blog/cpl-enganoso-ciclos-largos).
