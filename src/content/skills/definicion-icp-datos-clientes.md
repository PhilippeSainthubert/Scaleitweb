---
title: "Análisis de valor por segmento de clientes para definir el ICP: skill"
description: "Skill que mide qué segmentos de tu cartera B2B dejan más valor y se quedan más, con la evidencia en cifras para definir después el ICP."
nombre: "Valor por segmento de la cartera de clientes"
tema: estrategia
pubDate: 2026-12-14
necesita:
  - "Export de clientes con sector, tamaño y facturación por cliente"
  - "Fechas de alta y de baja de cada cliente"
  - "Qué vendes y cómo cobras: suscripción, proyectos o mixto"
  - "Opcional: margen o coste de servir, zona, canal de origen, productos contratados"
entrega: "Una tabla de segmentos con valor, permanencia, retención e índice de valor, la concentración de la facturación y la evidencia en cifras de qué es un buen cliente en tu cartera, lista para definir el ICP."
herramientas: ["Export de clientes", "Datos de facturación", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántos clientes necesito para que el análisis valga?"
    r: "Con menos de 30 clientes la skill trabaja igual, pero marca todo el resultado como hipótesis. Además, ningún segmento con menos de 5 clientes se convierte en patrón, por bueno que parezca."
  - p: "¿Por qué no basta con mirar qué sector factura más?"
    r: "Porque la facturación total de un sector crece con el número de clientes, no con su calidad. La skill compara la mediana por cliente y la retención a 12 meses, y repite el análisis sin el cliente más grande si este pesa demasiado."
  - p: "¿En qué se diferencia de la skill de definir el ICP y buyer persona?"
    r: "Esta skill no escribe el ICP: mide el valor de cada segmento de tu cartera y deja en cifras qué es un buen cliente. La de definir el ICP trabaja con su propio export de clientes, operaciones perdidas y llamadas y escribe los criterios, el descarte y las personas; la tabla de valor de esta skill es un insumo opcional que puedes llevarle."
---

Antes de definir el ICP de tu empresa hay que saber qué clientes te dejan valor de verdad, y eso se mide en tu propia cartera, no se intuye. Esta skill toma el export de clientes con facturación, sector, tamaño y fechas de alta y baja, calcula el valor, la permanencia y la retención de cada segmento y te dice cuánto dependes de unos pocos clientes.

No escribe criterios de ICP ni de descarte. Entrega la parte cuantitativa que suele faltar cuando se define el ICP: qué segmentos rinden, con qué seguridad se puede afirmar y qué significa "buen cliente" en cifras de tu negocio. Compensa cuando tienes una base de clientes de cierto tamaño y la sensación de que no todos valen lo mismo, pero nadie lo ha medido.

## Para qué sirve

El problema que resuelve es saber dónde está el valor de tu cartera con números en vez de con impresiones. Hecho a mano, el análisis suele romperse en los mismos sitios:

- **Se mira la facturación total por sector.** El sector con más clientes sale ganador aunque cada cliente valga poco. Lo que importa es el valor por cliente.
- **Se usan medias.** Un cliente enorme arrastra la media de su segmento y lo convierte en el mejor por un solo caso.
- **Se cuenta mal la permanencia.** Si los clientes que llevan tres meses entran en la retención anual, cualquier segmento reciente parece fiel.
- **Se sacan conclusiones de dos o tres clientes.** Un sector con dos cuentas espectaculares no es un patrón.
- **No se mira la dependencia.** Un segmento puede parecer excelente y sostenerse en un único cliente que, si se va, se lleva la conclusión con él.

Con un prompt suelto pasa algo peor: el asistente describe el cliente típico de tu sector, suena razonable y no tiene nada que ver con tus datos. El contexto general de por qué el ICP tiene que salir de datos está en [cómo definir tu ICP en B2B sin inventártelo](/blog/definir-icp-b2b).

## Cómo trabaja

1. **Comprueba si los datos dan para algo.** Cuenta clientes, mide vacíos por columna y avisa si la muestra solo permite hipótesis.
2. **Limpia y agrupa.** Unifica sectores en pocas familias, pasa el tamaño a tramos y junta filiales del mismo grupo, enseñando cada equivalencia.
3. **Elige la medida de valor.** Facturación anual, permanencia, retención a 12 meses solo con clientes que han tenido tiempo de cumplirlos y, si hay datos, margen en vez de facturación.
4. **Construye la tabla de segmentos.** Sector por tamaño, con medianas y un índice de valor frente a la cartera, mirando también el año de alta para no premiar condiciones que ya no existen.
5. **Clasifica cada segmento en valor alto, medio o bajo** con umbrales explícitos.
6. **Mide la concentración.** Qué parte de la facturación cae en cada clase, cuántos clientes suman la mitad y qué segmentos dependen de uno o dos clientes.
7. **Compara los clientes de más valor con los de menos** atributo a atributo y reporta solo los patrones con muestra suficiente, cada uno con su confianza.
8. **Deja la evidencia lista para el ICP**: buen cliente en cifras y las preguntas que estos datos no pueden responder.

El orden importa porque un sector mal agrupado o una retención mal calculada cambian la tabla entera, y sin mirar la concentración un segmento sostenido por un solo cliente parece una tendencia.

## Un ejemplo

```text
Usa la skill de valor por segmento de la cartera de clientes.

Adjunto el export de clientes de los últimos cuatro años: sector,
número de empleados, fecha de alta, fecha de baja si se fue y
facturación por año. Somos una consultora de ciberseguridad con
servicio recurrente mensual y algún proyecto puntual de auditoría.
El export está cerrado a 30 de noviembre y las cifras van sin IVA.
También tengo una columna con la zona y otra con el canal por el
que llegó cada cliente.
```

Lo que devuelve, con datos de ese tipo, es un veredicto de cuatro líneas con el segmento de más y de menos valor, la principal dependencia y la confianza global; un apartado de calidad de datos con los clientes excluidos y las equivalencias de sector; la tabla de segmentos con mediana de facturación anual, permanencia, retención a 12 meses, peso en la facturación, índice de valor y clase de valor; la concentración de la facturación; los patrones de los clientes de más valor y las excepciones; la definición de buen cliente en cifras de esa cartera; y la lista de supuestos y columnas que conviene empezar a registrar.

## Cuándo no usarla

Si tienes menos de 30 clientes o casi ninguno se ha dado de baja, el resultado será sobre todo hipótesis: útil para empezar, pero no para cerrar decisiones de presupuesto. Si acabas de cambiar de producto, de precio o de modelo de cobro, tus clientes antiguos describen un negocio que ya no es el tuyo.

Tampoco es la skill que te da el ICP escrito. Solo mira a quién ya tienes: no sabe por qué perdiste las ventas que no cerraste ni qué dolor movió la compra. Para eso está la skill para [definir el ICP y buyer persona B2B](/skills/definir-icp-b2b), que trabaja con su propio export de clientes, las operaciones perdidas y las llamadas y escribe los criterios y el descarte. La tabla de valor que sale de aquí es un insumo opcional que puedes llevarle, no algo que esa skill necesite.

Si lo que quieres es ver cómo evoluciona la retención de cada grupo de clientes según su mes o trimestre de alta, usa el [análisis de cohortes de clientes](/skills/cohortes-retencion-clientes). Esta skill no sigue cohortes en el tiempo: compara segmentos por valor, mide la concentración de la facturación y busca patrones en los clientes que más valen. Si lo que buscas es proyectar el valor de vida futuro de cada segmento y compararlo con lo que cuesta captarlo, usa el [modelo de LTV y ratio LTV CAC](/skills/modelo-ltv-suscripcion).
