---
title: "Cómo segmentar la base de datos de clientes del CRM: skill"
description: "Skill que segmenta las cuentas y contactos de tu CRM por ajuste, estado, antigüedad y actividad, y asigna a cada lista su dueño y su acción."
nombre: "Segmentación de la base de datos del CRM"
tema: crm
pubDate: 2026-12-11
necesita:
  - "Export de cuentas con su cabecera"
  - "Export de contactos con su cabecera"
  - "Oportunidades abiertas y cerradas, o la lista de clientes"
  - "Qué vendéis, a quién y cuánto dura la venta"
  - "Quién trabaja la base: comerciales, customer success, marketing"
entrega: "Un mapa de segmentos excluyentes de toda la base, cada uno con su regla de filtro, su tamaño, su dueño, la acción de marketing o ventas, la cadencia y la condición de salida."
herramientas: ["Export de contactos", "CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo segmentar la base de datos de clientes en B2B?"
    r: "Por cuenta y no solo por contacto: ajuste al cliente ideal, estado de la relación y actividad reciente se deciden en la empresa, y el contacto aporta el canal. Cada segmento tiene que cambiar la acción y tener un dueño; si no, es una etiqueta."
  - p: "¿En qué se diferencia de segmentar una base de email marketing?"
    r: "La segmentación de email decide qué mensaje recibe cada contacto enviable. Esta skill reparte toda la base del CRM entre ventas, marketing y customer success, incluidas las cuentas con oportunidad abierta, los clientes y los ex clientes, que no deberían recibir lo mismo."
  - p: "¿Qué hago con las cuentas a las que les faltan datos?"
    r: "Se quedan en un grupo propio de sin datos, no en el de mal ajuste. Si ese grupo es más grande que el de buen ajuste, lo primero no es segmentar más fino, es enriquecer esas cuentas."
---

Para segmentar la base de datos de clientes del CRM hay que cruzar cuatro cosas sobre cada cuenta: cuánto se parece a tu cliente ideal, en qué punto de la relación está, cuánto lleva en la base y si ha dado señales de vida hace poco. Esta skill hace ese cruce con tus exports de cuentas, contactos y oportunidades, y devuelve un mapa de listas excluyentes en el que cada una tiene su regla de filtro, su dueño y la acción de marketing o ventas que le toca.

Compensa cuando el CRM ha crecido durante años sin criterio, cuando ventas y marketing escriben a las mismas cuentas sin saberlo, o cuando nadie sabe qué hacer con los miles de contactos que entraron por un evento o una importación y no se han vuelto a tocar.

## Para qué sirve

El problema habitual no es la falta de listas, sino que ninguna dice quién tiene que hacer qué. Hay una lista de "leads calientes" que nadie revisa desde hace meses, campañas de captación que llegan a clientes que ya pagan y cuentas con una oportunidad abierta que reciben la newsletter genérica en mitad de la negociación.

Cuando se hace a mano, el fallo típico es segmentar por contacto y olvidar la cuenta. Tres personas de la misma empresa acaban en tres listas distintas y cada equipo cree que es suya. El otro fallo es confundir falta de datos con mal ajuste: una empresa sin sector rellenado no es una mala cuenta, es una cuenta sin trabajar, y meterla en el saco de las descartadas la saca del radar para siempre.

Con un prompt suelto sale una matriz bonita de veinte casillas que no se puede montar, porque dependen de campos medio vacíos y no tienen dueño ni condición de salida. Si quieres ver los síntomas de un CRM que ha llegado a ese punto, están en [las señales de que tu CRM está frenando las ventas](/blog/senales-crm-frena-ventas).

## Cómo trabaja

Primero hace inventario de los campos de cuentas y contactos: cuánto está relleno cada uno, si está normalizado y si sirve como eje o solo como filtro. También cuenta los huérfanos, contactos sin empresa y empresas sin contactos, porque cualquier segmento por cuenta los deja fuera.

Después clasifica cada cuenta en tres capas, en este orden. El ajuste (A, B, C o sin datos), porque decide cuánto esfuerzo merece. El estado de la relación (cliente, oportunidad abierta, ex cliente, perdida reciente, lead), con una prioridad fija para que cada cuenta tenga un solo estado y ninguna campaña de captación llegue a quien ya está comprando. Y la actividad reciente y la antigüedad, que distinguen una cuenta nueva aún sin tocar de una vieja que nunca respondió. La actividad se mide con respuestas, reuniones, formularios y visitas, no con aperturas ni con los envíos que salen de tu lado.

Con esas capas construye entre seis y diez segmentos, y solo los que cambian la acción, tienen dueño, tienen tamaño para trabajarse y se pueden escribir con los campos que hay. Cada uno sale con su regla ejecutable, su condición de salida y el reparto de carga entre comerciales, para que la lista de ventas no tenga más cuentas de las que el equipo puede atender.

## Un ejemplo

```text
Usa la skill de segmentación de la base de datos del CRM.

Te paso tres exports: cuentas (empresa, dominio, sector,
empleados, país, propietario, alta, última actividad),
contactos (email, cargo, empresa, ciclo de vida, origen,
consentimiento, última actividad) y oportunidades de los
dos últimos años con etapa, importe y fecha de cierre.

Vendemos servicios de ciberseguridad gestionada a empresas
industriales de 100 a 1.000 empleados en España. Decide el
responsable de IT o el director financiero. La venta dura
de 4 a 8 meses. Somos tres comerciales, una persona de
customer success y una de marketing.
```

La respuesta es un resumen con el tamaño de la base y los problemas de datos, la tabla de campos con su veredicto, la distribución de cuentas por ajuste y estado, la tabla de segmentos con regla, tamaño, dueño, acción, cadencia y salida, el reparto de cuentas por comercial, lo que queda fuera de cualquier segmento y la lista de supuestos que conviene confirmar.

## Cuándo no usarla

No limpia la base. Si hay empresas repetidas o contactos duplicados, los tamaños saldrán inflados y un mismo cliente puede aparecer en dos segmentos; antes conviene pasar por [la deduplicación de contactos y empresas](/skills/deduplicar-contactos-empresas-crm).

No sustituye una definición seria del cliente ideal. Si no la tienes, la skill propone una a partir de tus clientes actuales y la marca como supuesto, pero no la valida.

No decide qué email recibe cada contacto ni redacta las campañas. Para el mensaje por grupo dentro de la base enviable está [la segmentación de la base de contactos para email](/skills/segmentacion-base-emails).

Y no promete resultados: entrega listas, reglas y qué medir en cada una, no cuántas oportunidades van a salir de ahí.
