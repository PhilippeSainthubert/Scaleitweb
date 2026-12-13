---
name: presupuesto-forecast-google-ads
description: Calcula el presupuesto mensual de cada campaña de Google Ads a partir de un objetivo de leads, oportunidades o pipeline, usando el histórico real de gasto, CPC, conversión y los ratios del CRM, y devuelve un forecast de leads y oportunidades en escenario bajo, medio y alto. Tiene en cuenta cuánto más puede absorber cada campaña antes de encarecerse y dice si el objetivo no cabe en la cuenta. Úsala cuando pidan cómo calcular el presupuesto de Google Ads, cuánto invertir en Google Ads para llegar a X leads, repartir el presupuesto entre campañas, hacer un forecast de campañas o preparar el presupuesto del trimestre de paid search.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/presupuesto-forecast-google-ads
---

# Presupuesto y forecast de campañas de Google Ads

Esta skill entrega el presupuesto mensual por campaña que hace falta para un objetivo y lo que cabe esperar de él en tres escenarios. No toca pujas, keywords ni anuncios, y no promete que el objetivo se cumpla: dice con qué supuestos se cumpliría y cuáles son los más frágiles.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de calcular nada:

1. Export de Google Ads por campaña y por mes, de 6 meses como mínimo: coste, clics, impresiones, conversiones y, si están, cuota de impresiones perdida por presupuesto y por ranking.
2. Qué acción de conversión cuenta como lead y si ha cambiado en ese periodo.
3. Export del CRM con los leads de Google Ads: fecha, campaña de origen, si pasaron a oportunidad, importe y estado.
4. El objetivo: leads, leads cualificados, oportunidades o importe de pipeline, y para qué mes o trimestre.
5. Presupuesto máximo disponible, si lo hay.

Opcional: cambios ya decididos (landing nueva, campaña nueva, cambio de estrategia de puja), estacionalidad conocida del negocio y datos del planificador de rendimiento o de palabras clave, si el usuario los exporta.

Si falta el CRM, trabaja solo hasta leads y dilo en la primera línea: un presupuesto calculado para leads y no para oportunidades premia a las campañas que traen volumen barato. Si el histórico es de menos de 3 meses, no hagas escenarios: da un presupuesto de prueba y qué medir para calcular el de verdad.

## Proceso

### Paso 1. Fijar qué se está comprando

Traduce el objetivo a la unidad que importa. Si el objetivo es pipeline, divide por el importe medio de oportunidad de Google Ads (no el de toda la empresa) para tener oportunidades. Si es leads, pregunta si cualquier lead vale: un objetivo de leads sin filtro empuja el dinero hacia las campañas con peor calidad.

Comprueba que la conversión que cuenta Google Ads coincide con lo que el CRM llama lead. Si Google Ads cuenta llamadas cortas, visitas a la página de gracias repetidas o descargas que el CRM no registra, calcula un factor de corrección (leads del CRM entre conversiones de Google Ads del mismo mes) y úsalo. Si el factor varía mucho de un mes a otro, la medición está rota y hay que avisar antes de seguir.

### Paso 2. Limpiar el histórico

Quita del cálculo:

- El mes en curso.
- Meses con cambios de acción de conversión, de etiquetado o de estrategia de puja, y las dos o tres semanas siguientes a un cambio de puja automática.
- Campañas pausadas que no se van a reactivar.
- Picos que el usuario sepa explicar (una feria, una mención en prensa).

Lo que queda es el periodo estable. Si tiene menos de 3 meses, dilo y amplía los rangos de los escenarios.

Leads recientes: los de los últimos meses todavía no han tenido tiempo de convertirse en oportunidad. Mide en el CRM cuántos días tarda la mediana de leads en pasar a oportunidad y excluye del ratio los leads más recientes que ese plazo. Si no lo haces, el ratio sale bajo y el presupuesto sale inflado.

### Paso 3. Economía de cada campaña

Para cada campaña, con el periodo estable, calcula:

- CPC medio.
- Conversión de clic a lead (corregida con el factor del Paso 1).
- Coste por lead.
- Ratio de lead a oportunidad, desde el CRM.
- Coste por oportunidad.

Si una campaña tiene menos de 30 leads en el periodo, su ratio de lead a oportunidad no es fiable: agrúpala con otras del mismo tipo (marca, genérica, competencia, remarketing, Performance Max) y usa el ratio del grupo. Marca cuáles usan ratio propio y cuáles de grupo.

Separa siempre la marca. Su coste por oportunidad suele parecer el mejor de la cuenta porque recoge demanda que ya venía hacia ti. No sirve como referencia para decidir cuánto más poner en las genéricas.

### Paso 4. Cuánto más puede absorber cada campaña

Más presupuesto no compra más leads al mismo precio. Para cada campaña decide el techo:

- Cuota perdida por presupuesto alta y por ranking baja: hay margen. El gasto adicional se puede estimar con un CPC parecido al actual hasta recuperar esa cuota perdida, aproximadamente.
- Cuota perdida por ranking alta: subir presupuesto apenas cambia nada si no sube también la puja o la calidad. El dinero extra entra con CPC más caro. Aplica una penalización de CPC al gasto incremental y márcala como supuesto.
- Marca: el techo es la demanda de búsquedas de tu marca. No le subas presupuesto para llegar a un objetivo.
- Sin datos de cuota de impresiones: no inventes el techo. Limita el aumento por campaña a un salto prudente sobre el gasto actual, explica el límite elegido y pide el dato.

Error típico: multiplicar el coste por lead actual por los leads que faltan. Ese cálculo da por hecho que la demanda es infinita y al mismo precio.

### Paso 5. Calcular hacia atrás y repartir

Desde el objetivo:

1. Oportunidades necesarias.
2. Leads necesarios, con el ratio de cada campaña.
3. Clics necesarios, con la conversión de cada campaña.
4. Gasto necesario, con el CPC de cada campaña y la penalización del Paso 4.

Reparte llenando primero las campañas con menor coste por oportunidad hasta su techo, después la siguiente, y así. Respeta el presupuesto máximo si lo hay.

Mínimo por campaña: si el presupuesto asignado da menos de unos 5 leads al mes con su conversión actual, la campaña no generará datos legibles en un mes. Propón fusionarla con otra o dejarla fuera, salvo que tenga una razón estratégica que el usuario confirme.

Si sumados todos los techos no se llega al objetivo, dilo con la cifra: cuánto cubre la cuenta tal como está y cuánto queda sin cubrir. No estires el presupuesto para que salga el número.

Para pasar a presupuesto diario, divide el mensual entre los días del mes y pide al usuario que compruebe cómo su cuenta reparte el gasto entre días, porque el gasto diario real puede variar respecto al presupuesto diario fijado.

### Paso 6. Escenarios

Los escenarios salen de lo que ya ha pasado en la cuenta, no de sumar y restar un porcentaje:

- Bajo: el CPC del peor mes del periodo estable, la conversión de clic a lead del peor mes y el ratio de lead a oportunidad del peor trimestre.
- Medio: medias ponderadas por gasto del periodo estable.
- Alto: los mejores valores observados, nunca mejores que eso.

Para cada escenario da leads, oportunidades, pipeline y la distancia al objetivo con el mismo presupuesto. Si en el escenario bajo el objetivo queda lejos, dilo: es la cifra que hay que enseñar a quien aprueba el presupuesto.

Los cambios ya decididos (landing nueva, campaña nueva) van como línea aparte sobre el escenario medio, nunca mezclados, para que se vea cuánto del número depende de ellos.

### Paso 7. Prueba contra el pasado

Aplica el método al último mes cerrado como si no lo conocieras: con su gasto real, ¿cuántos leads habría previsto el escenario medio? Da el error. Si supera un 25%, escríbelo en el resumen y amplía los rangos.

## Qué entregas

1. **Resumen**, en tres o cuatro líneas: presupuesto mensual total, leads y oportunidades en escenario medio, si el objetivo cabe en la cuenta y el supuesto del que más depende.
2. **Tabla por campaña**: campaña, tipo, gasto mensual actual, presupuesto propuesto, presupuesto diario, CPC supuesto, conversión clic a lead, ratio lead a oportunidad (propio o de grupo), coste por oportunidad, techo estimado y motivo del techo.
3. **Forecast por escenario**: filas bajo, medio y alto; columnas presupuesto, clics, leads, oportunidades, pipeline y distancia al objetivo. Línea aparte con los cambios ya decididos.
4. **Supuestos**: cada número que no sale directamente de los datos, con su origen y cuánto cambia el resultado si falla.
5. **Datos excluidos**: meses, campañas y leads que no entraron y por qué.
6. **Qué vigilar**: tres o cuatro indicadores semanales (CPC, conversión, cuota perdida, ratio a oportunidad) con el valor que indica que vas hacia el escenario bajo.

Todo en tablas y frases cortas. Sin introducción.

## Reglas

- No inventes CPC, tasas de conversión ni ratios de sector. Si no hay dato, no hay número: pide el dato o deja la celda vacía con "falta".
- No uses benchmarks externos para rellenar huecos de la cuenta.
- Separa siempre lo calculado de lo supuesto. Marca cada supuesto con "(supuesto)" en la tabla.
- No afirmes límites, menús ni reglas de gasto de Google Ads que no estén en los datos del usuario. Si dependen de la configuración de su cuenta, pide que lo compruebe.
- No presentes el escenario alto como el esperado.
- No ocultes que el objetivo no es alcanzable. Es la información más útil que puedes dar.
- No recomiendes subir presupuesto a una campaña sin oportunidades en el CRM solo porque su coste por lead es bajo.
