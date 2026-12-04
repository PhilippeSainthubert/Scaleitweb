---
title: "Cómo calcular el CAC de tu empresa: skill de IA por canal"
description: "Calcula el coste de adquisición de cliente total y por canal desde tu gasto, tus costes de equipo y tus clientes nuevos, con los supuestos a la vista."
nombre: "Cálculo de CAC por canal"
tema: analitica
pubDate: 2026-12-04
necesita:
  - "Periodo a calcular y duración del ciclo de venta"
  - "Gasto en medios por canal"
  - "Costes de equipo de marketing y ventas con su dedicación"
  - "Herramientas, agencias y otros costes de captación"
  - "Clientes nuevos del periodo con canal, fecha e importe"
  - "Cómo registra el CRM el canal de origen"
entrega: "Un modelo de CAC con la cifra total del periodo, la tabla de costes por bloque, el CAC directo y el CAC cargado de cada canal, el análisis de sensibilidad según la regla de reparto y la lista numerada de supuestos con su efecto. Marca los canales con muestra insuficiente en vez de dar una cifra frágil."
herramientas: ["Google Ads", "LinkedIn Campaign Manager", "Meta Ads", "HubSpot", "Salesforce", "Pipedrive", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se calcula el CAC de una empresa?"
    r: "Se suma todo el coste dedicado a conseguir clientes nuevos en un periodo (medios, equipo, herramientas, agencias y comisiones) y se divide entre los clientes nuevos firmados. La parte difícil no es la división, es decidir qué costes entran, qué periodo se compara y qué cuenta como cliente nuevo."
  - p: "¿Entran los sueldos del equipo en el CAC?"
    r: "Sí, la parte dedicada a captar clientes nuevos, con el coste bruto para la empresa. Un CAC que solo cuenta el gasto en anuncios suele ser la mitad del real. La skill da las dos cifras por separado para que veas cuánto pesa cada bloque."
  - p: "¿Por qué el CAC por canal cambia según cómo lo calcules?"
    r: "Porque dos decisiones lo mueven mucho: cómo repartes los costes compartidos entre canales y si el CRM registra el canal por primer contacto o por último clic. La skill declara ambas y enseña qué pasaría con la otra opción."
  - p: "¿Cuántos clientes hacen falta para que la cifra sirva?"
    r: "Por debajo de cinco clientes nuevos en un canal, la skill no da cifra de CAC. Entre cinco y quince la da con un rango, porque un cliente más o menos cambia el resultado de forma brusca."
---

Esta skill calcula el coste de adquisición de cliente de tu empresa, total y por canal, a partir de tres tablas que le pegas: gasto en medios, costes de equipo y herramientas, y clientes nuevos con su origen. Devuelve la cifra, pero sobre todo devuelve el perímetro usado (qué costes entran y cuáles no), la regla con la que se han repartido los costes compartidos y la lista de supuestos con su efecto en el resultado.

Compensa cuando ya hay varios canales activos y alguien tiene que decidir dónde poner el presupuesto del año que viene, o cuando un inversor o un comité pide el CAC y la respuesta actual es el gasto en anuncios dividido entre los clientes del mes.

## Para qué sirve

El CAC parece una división y no lo es. Lo que decide el resultado son tres cosas que casi nadie escribe: qué costes se incluyen, qué periodo se compara con qué periodo y qué cuenta como cliente nuevo.

Hecho a mano, se repiten los mismos fallos. El primero es contar solo el gasto en medios y dejar fuera los sueldos, las agencias y las herramientas, lo que produce un CAC que puede ser la mitad del real. El segundo es dividir el gasto de un mes entre los clientes firmados ese mismo mes, cuando esos clientes vienen de leads de hace medio año: con el gasto creciendo, el CAC sale inflado, y con el gasto bajando, sale engañosamente barato. Es el mismo desajuste que hace que el [coste por lead te engañe en ciclos largos](/blog/cpl-enganoso-ciclos-largos). El tercero es colar renovaciones y ampliaciones en el denominador, que abarata el número sin que nadie haya captado a nadie.

Y luego está el desglose por canal, donde se mezcla todo: los costes compartidos se reparten sin decir cómo, y el canal de origen sale de un campo del CRM que casi siempre guarda el último clic, con lo que [el último clic acaba mintiendo](/blog/atribucion-ultimo-clic-miente) y la marca y el tráfico directo se llevan clientes que abrió el canal de pago.

Con un prompt suelto el resultado es peor: una cifra sin decir de dónde sale, y un ranking de canales que se desmonta en cuanto alguien pregunta cómo se repartió el sueldo del comercial.

## Cómo trabaja

El orden va de lo que invalida el cálculo a lo que lo afina.

Primero alinea las ventanas: la de clientes firmados y la de costes, desplazada hacia atrás tanto como dure el ciclo de venta, y exige un periodo de al menos tres ciclos. Sin esto, el resto del trabajo es un número bonito sobre una base torcida.

Después fija el perímetro por escrito, con sus dos listas y sus zonas grises resueltas por porcentaje de dedicación, y monta la tabla de costes en tres bloques: medios, personas y herramientas. Esa separación es la que permite dar luego dos cifras por canal, el CAC directo con lo que es claramente suyo y el CAC cargado que incluye su parte de lo compartido.

Lo compartido nunca se reparte en silencio: la regla se declara y se enseña qué pasaría con otra. Si el ranking de canales cambia al cambiar la regla, el ranking deja de ser una conclusión y se dice.

Al final, el filtro de muestra. Un canal con tres clientes no tiene CAC, tiene una anécdota, y la skill lo escribe así en vez de publicar una cifra que luego alguien usa para cerrar un canal.

## Un ejemplo

```text
Usa la skill de cálculo de CAC por canal.

Periodo: año pasado completo. Ciclo de venta: unos 4 meses.

Te pego tres tablas:
1) Gasto por canal y mes (Google Ads, LinkedIn Ads, eventos,
   agencia de contenidos).
2) Equipo: dos personas de marketing y tres comerciales, con
   coste empresa anual y el porcentaje que dedica cada una a
   clientes nuevos. Herramientas y CRM aparte.
3) Export del CRM: clientes firmados con fecha, importe anual
   y campo de origen. El origen se rellena a mano por el
   comercial.

Margen bruto: 70%. Quiero saber dónde pongo el presupuesto
del año que viene.
```

Lo que devuelve es el CAC total con sus dos ventanas explicadas, la tabla de costes por bloque, el CAC directo y el cargado de cada canal con el número de clientes al lado, la sensibilidad según la regla de reparto, los meses de recuperación con ese margen, y la lista de supuestos (ahí aparecería que el origen lo rellena el comercial a mano, con lo que eso implica).

## Cuándo no usarla

Si el CRM no asocia clientes a canales, no hay desglose posible: la skill dará el CAC total y te dirá qué falta. Antes de insistir conviene arreglar el etiquetado, por ejemplo con la [limpieza de UTMs mal etiquetadas](/skills/limpieza-utms-sucias).

Si el periodo que quieres medir es más corto que el ciclo de venta, o si en todo el año has firmado un puñado de clientes, el cálculo saldrá lleno de avisos de muestra insuficiente. Y si lo que buscas es el seguimiento mes a mes de resultados, eso es otro trabajo: el CAC es un ejercicio de cierre que se repite cada trimestre o cada año, no una métrica de panel semanal.
