---
title: "Cómo calcular el presupuesto de Google Ads: skill de forecast"
description: "Skill que calcula el presupuesto mensual por campaña de Google Ads desde tu objetivo de leads o pipeline y da el forecast en escenario bajo, medio y alto."
nombre: "Presupuesto y forecast de campañas de Google Ads"
tema: google-ads
pubDate: 2026-12-13
necesita:
  - "Export de Google Ads por campaña y mes, 6 meses o más"
  - "Leads del CRM con campaña de origen y si pasaron a oportunidad"
  - "Objetivo de leads, oportunidades o pipeline y plazo"
  - "Qué conversión cuenta como lead"
  - "Opcional: presupuesto máximo y cambios ya decididos"
  - "Opcional: cuota de impresiones perdida por campaña"
entrega: "El presupuesto mensual y diario de cada campaña con su techo, y el forecast de leads, oportunidades y pipeline en escenario bajo, medio y alto, con los supuestos a la vista y la distancia al objetivo."
herramientas: ["Google Ads", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se calcula el presupuesto de Google Ads para un objetivo de leads?"
    r: "Al revés: del objetivo sacas las oportunidades, de ahí los leads con el ratio de tu CRM, los clics con tu conversión y el gasto con tu CPC. La skill lo hace campaña a campaña y limita cada una a lo que puede absorber antes de encarecerse."
  - p: "¿Por qué no basta con multiplicar el coste por lead por los leads que faltan?"
    r: "Porque da por hecho que hay demanda infinita al mismo precio. Cuando una campaña ya pierde cuota por ranking o es de marca, el dinero extra entra más caro o no entra, y el número sale optimista."
  - p: "¿Qué pasa si no tengo datos del CRM?"
    r: "La skill calcula hasta leads y lo avisa en la primera línea. Sin el paso a oportunidad, el reparto premia las campañas que traen volumen barato aunque no vendan."
  - p: "¿Cuánto histórico necesita?"
    r: "Seis meses es lo razonable. Con menos de tres no hace escenarios: propone un presupuesto de prueba y qué medir para calcular el definitivo."
---

Para calcular el presupuesto de Google Ads tienes que partir del objetivo y recorrer el embudo hacia atrás con tus propios datos: oportunidades, leads, clics y gasto, campaña a campaña. Esta skill hace ese cálculo con tu export de Google Ads y tu CRM, devuelve el presupuesto mensual de cada campaña y un forecast de leads y oportunidades en escenario bajo, medio y alto.

Compensa cuando preparas el presupuesto del trimestre o del año, cuando dirección te pide un número de leads y quieres saber cuánto cuesta de verdad, o cuando te ofrecen más dinero y no sabes en qué campaña rendiría.

## Para qué sirve

El presupuesto hecho a mano suele salir de una regla de tres: coste por lead actual por leads que faltan. Ese cálculo falla de tres formas. Supone que cada euro extra compra leads al mismo precio, cuando muchas campañas ya están cerca de su techo. Mezcla la campaña de marca, que recoge demanda que ya venía, con las genéricas, y saca un coste medio que no se repite. Y mide en leads, así que acaba poniendo más dinero en la campaña que trae volumen barato aunque ventas no saque nada de ella. Por eso conviene leer antes [por qué el CPL engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

Con un prompt suelto el problema es distinto: el modelo rellena los huecos con CPC y tasas de conversión de sector que suenan razonables y te devuelve un presupuesto con decimales que no sale de tu cuenta. Esta skill no usa benchmarks externos. Si falta un dato, lo pide o deja la celda vacía.

## Cómo trabaja

Primero fija qué se compra. Si el objetivo es pipeline, lo convierte en oportunidades con el importe medio de las que vienen de Google Ads, y comprueba que lo que Google Ads cuenta como conversión coincide con lo que tu CRM llama lead.

Luego limpia el histórico: quita el mes en curso, los meses con cambios de medición o de estrategia de puja y los leads tan recientes que aún no han tenido tiempo de pasar a oportunidad. Este paso va antes que cualquier cálculo porque un ratio medido sobre leads inmaduros sale bajo e infla el presupuesto.

Con el periodo limpio calcula la economía de cada campaña: CPC, conversión de clic a lead, ratio a oportunidad y coste por oportunidad. Las campañas con pocos leads usan el ratio de su grupo, y la marca va siempre aparte.

Después estima cuánto más puede absorber cada campaña. Aquí entra la cuota de impresiones perdida: si se pierde por presupuesto hay margen, si se pierde por ranking el dinero extra sale más caro. Si quieres ver ese punto en detalle, el [diagnóstico de cuota de impresiones](/skills/diagnostico-cuota-impresiones) lo trabaja a fondo.

Con los techos fijados, reparte el presupuesto llenando primero las campañas con menor coste por oportunidad. Los escenarios salen de tus peores y mejores meses reales, no de sumar un porcentaje, y antes de entregar prueba el método contra el último mes cerrado para darte el margen de error.

## Un ejemplo

```text
Usa la skill de presupuesto y forecast de Google Ads. Te paso el export
de los últimos 9 meses por campaña y mes: coste, clics, impresiones,
conversiones y cuota perdida por presupuesto y ranking. Son 5 campañas:
marca, dos genéricas de búsqueda, competencia y Performance Max. La
conversión es el formulario de demo; en junio cambiamos a conversiones
mejoradas. Adjunto el export del CRM con los leads de Google Ads, su
campaña y si pasaron a oportunidad. Objetivo: 40 oportunidades en el
primer trimestre. Tope de presupuesto: el que haga falta, pero quiero
saber si es realista. En febrero estrenamos landing nueva para la genérica
principal.
```

Lo que recibes: un resumen con el presupuesto total, las oportunidades esperadas en escenario medio y si el objetivo cabe en la cuenta; la tabla por campaña con presupuesto mensual y diario, CPC supuesto, ratios, coste por oportunidad y techo; el forecast de los tres escenarios con la distancia al objetivo; la landing nueva como línea aparte; los supuestos marcados; los meses que se han excluido por el cambio de medición y los indicadores semanales que te avisan de que vas hacia el escenario bajo.

## Cuándo no usarla

Si lo que necesitas es repartir el presupuesto entre Google Ads, LinkedIn, Meta y otros canales, el cálculo es otro y está en el [reparto de presupuesto según datos](/skills/presupuesto-por-canal-datos). Si quieres decidir la estrategia de puja o el CPA objetivo, tampoco es esta skill: aquí el presupuesto se calcula con las pujas que ya tienes.

No sirve para una cuenta nueva sin histórico: sin CPC ni conversión propios, cualquier forecast es una suposición, y la skill te dará un presupuesto de prueba en lugar de escenarios. Y si la medición de conversiones está rota o el CRM no registra la campaña de origen, arregla eso primero: el resultado no puede ser mejor que los datos de los que sale.
