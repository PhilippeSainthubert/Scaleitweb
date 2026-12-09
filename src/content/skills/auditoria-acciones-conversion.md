---
title: "Auditoría de conversiones de Google Ads: la skill paso a paso"
description: "Cómo auditar las acciones de conversión de Google Ads: una skill que detecta duplicados, recuentos inflados, valores sin criterio y qué dejar como principal."
nombre: "Auditoría de acciones de conversión"
tema: google-ads
pubDate: 2026-12-09
necesita:
  - "La lista de acciones de conversión con su configuración exportada o pegada"
  - "El volumen de cada acción en los últimos 30 y 90 días"
  - "Qué vende la empresa, a qué precio medio y cuál es el lead de verdad"
  - "Qué campañas hay, contra qué conversión optimizan y con qué puja"
  - "Opcional: leads y oportunidades del CRM del mismo periodo y notas de etiquetado"
entrega: "Un informe con los hallazgos priorizados por severidad, el inventario de acciones con la decisión de cada una, qué debe quedar como principal y qué como secundaria, la configuración propuesta de recuento, valor y ventana, y un plan de cambios en tres fases."
herramientas: ["Google Ads", "Export de acciones de conversión", "CRM", "Analítica web"]
preguntas:
  - p: "¿Cómo se hace una auditoría de conversiones en Google Ads?"
    r: "Se parte de la lista de acciones de conversión con su configuración y su volumen, y se revisa en este orden: duplicados, recuento, valores, ventanas y qué cuenta como principal. La skill hace ese recorrido y devuelve una tabla de hallazgos con severidad y acción."
  - p: "¿Por qué las conversiones de Google Ads no cuadran con los leads del CRM?"
    r: "Las causas habituales son la misma acción medida por dos vías, un recuento que cuenta todas las conversiones por clic, o una ventana más corta que el ciclo de venta. Además Google atribuye la conversión al día del clic y el CRM al día de entrada, así que a escala diaria nunca cuadran."
  - p: "¿Qué conversiones deben ser principales y cuáles secundarias?"
    r: "Principal solo lo que un comercial toca o lo que factura. Descargas, vistas de la página de precios o altas de newsletter se siguen viendo como secundarias, pero no deberían mover la puja salvo decisión consciente por falta de volumen."
  - p: "¿Esta skill entra en mi cuenta y cambia la configuración?"
    r: "No. Trabaja con lo que exportas o pegas y devuelve el diagnóstico y el plan. Los cambios los hace una persona con permisos en la cuenta."
---

Esta skill audita las acciones de conversión de una cuenta de Google Ads a partir de la lista y la configuración que exportas, y devuelve qué está mal, con qué evidencia y qué tocar primero. Auditar las conversiones consiste en cruzar cuatro cosas: qué mide cada acción, cuántas veces lo cuenta, cuánto dice que vale y cuáles de ellas están moviendo la puja automática. Todo lo que no cuadra en ese cruce es un hallazgo.

Compensa cuando heredas una cuenta, cuando el número de conversiones no se parece al de leads del CRM, o cuando llevas meses optimizando contra una cifra de la que nadie se fía del todo.

## Para qué sirve

La cuenta típica con dos años encima tiene el mismo cuadro clínico: once acciones de conversión, seis contando en la columna principal, el mismo formulario medido con la etiqueta de la web y además importado desde la analítica, una descarga de PDF que pesa igual que una demo, un recuento puesto en todas las conversiones por clic y una ventana que se queda corta frente a un ciclo de venta de dos meses. Nada de eso avisa. El informe sale, el número sube y las pujas automáticas persiguen con una disciplina admirable un objetivo que no existe.

Hecho a mano, la auditoría se cae por dos sitios. Se mira la lista y se opina sobre los nombres, que es la parte visible y la menos importante, mientras el duplicado sigue inflando el dato con el que se decide el presupuesto. Y se cambia todo a la vez, así que la campaña entra en reaprendizaje y durante semanas no se sabe si lo que pasa viene del arreglo o del cambio. Con un prompt suelto sale una lista de buenas prácticas que vale para cualquier cuenta del mundo, cuando lo que necesitas es que alguien lea tu export y señale la fila concreta. El riesgo no es cosmético: si el coste por lead que miras ya [engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos), con el denominador duplicado engaña el doble.

## Cómo trabaja

Primero monta el inventario completo en una tabla, marcando como desconocido lo que no venga en el export, y separa las acciones que cuentan en la columna principal de las que no. Son dos auditorías distintas, porque solo las primeras mueven el gasto.

Luego va de lo caro a lo cosmético. Duplicados, con tres patrones que se arreglan distinto. Recuento, donde para lead gen B2B la respuesta por defecto es una conversión por clic. Valores, parando el error más común: poner el ticket medio como valor del formulario, cuando un lead vale eso multiplicado por la tasa de paso a cliente. Ventanas, comparadas contra el tiempo real del clic a la oportunidad. Y al final el filtro de principal o secundaria, de una sola pregunta: si alguien hace esa acción, ¿lo toca un comercial o factura?

Cierra contrastando con el CRM sobre 90 días, priorizando por lo que desvía gasto hoy y repartiendo los cambios en fases, con el aviso de cuáles disparan reaprendizaje para que no se hagan todos el mismo día.

## Un ejemplo

```text
Usa la skill de auditoría de acciones de conversión.

Te pego el export de las acciones de conversión con su
configuración y el volumen de los últimos 90 días, y la lista
de campañas con su estrategia de puja.

Vendemos software de gestión a despachos profesionales, ticket
medio alto y ciclo de unos dos meses. El lead de verdad es el
formulario de contacto y la reunión reservada.

En el CRM entraron 180 leads de Google en ese periodo. La
cuenta la montó una agencia anterior.
```

Lo que devuelve es el veredicto en cinco líneas, la tabla de hallazgos ordenada por severidad con la evidencia sacada de tu propio export, el inventario con la decisión acción por acción, la comparación de principal y secundaria antes y después, la configuración propuesta de recuento, valor y ventana con su justificación, y el plan en tres fases. Más la lista de lo que no se ha podido auditar, que suele indicarte qué export falta.

## Cuándo no usarla

Si la cuenta no tiene medición montada, aquí no hay nada que auditar: hay que diseñarla antes. Si lo que falta es subir a la plataforma las etapas del CRM, eso es otro trabajo y lo cubre la skill de [mapa de conversiones offline](/skills/mapa-conversiones-offline). Y si el problema no es la medición sino cuánto estás dispuesto a pagar por un lead, esa decisión es otra: aquí solo se deja limpio el número contra el que se puja.

Tampoco sustituye a una revisión completa de la cuenta: esto mira la medición, no la estructura, las keywords ni los anuncios. Si acabas de recibir la cuenta, el recorrido entero está en [auditar una cuenta de Google Ads heredada](/blog/auditar-cuenta-google-ads-heredada). Y no valida nada en vivo: las hipótesis de duplicado o de etiqueta que no dispara se confirman en la cuenta, y eso lo hace una persona con permisos.
