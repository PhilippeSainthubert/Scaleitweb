---
title: "Comité de compra B2B: skill para mapearlo rol a rol"
description: "Skill que convierte tus operaciones ganadas y perdidas en un mapa del comité de compra B2B con interés, miedo, criterio y mensaje por rol."
nombre: "Mapa del comité de compra"
tema: estrategia
pubDate: 2026-12-03
necesita:
  - "Qué vendes, a quién, ticket y ciclo medio"
  - "Segmento concreto: tamaño de empresa y sector"
  - "Roles o cargos que intervinieron en las últimas ventas, u organigramas de clientes"
  - "Notas de 5 a 10 oportunidades ganadas y perdidas con su motivo de cierre"
entrega: "Un mapa del comité de compra de ese tipo de venta: tabla de roles con su función en la decisión, una ficha por rol con interés, miedo, criterio, ángulo, prueba y pregunta, el mapa de influencias y el plan de cobertura."
herramientas: ["Notas de oportunidades ganadas y perdidas", "Organigramas de clientes", "CRM", "Transcripciones de discovery"]
preguntas:
  - p: "¿En qué se diferencia de mapear el comité de una cuenta concreta?"
    r: "Esta skill construye el mapa genérico de un tipo de venta, por rol y reutilizable en todas las cuentas de ese segmento. Para preparar una cuenta concreta con sus personas y su orden de contacto está la skill de mapear el comité de compra de una cuenta."
  - p: "¿Cuántas operaciones hacen falta para que el mapa sirva?"
    r: "Con cinco a diez operaciones documentadas sale un mapa utilizable. Con menos de tres, la skill lo marca como hipótesis de trabajo para validar en las próximas llamadas, en lugar de darlo por bueno."
  - p: "¿Vale para pymes y para grandes cuentas a la vez?"
    r: "No. Si el número de personas implicadas o el ticket cambian mucho entre segmentos, la skill avisa de que son dos mapas distintos. Mezclarlos da un mapa que no encaja en ninguna de las dos ventas."
  - p: "¿Qué hace si no tengo notas de las operaciones perdidas?"
    r: "El mapa se construye igual con las ganadas, pero pierde el contraste más útil: qué rol faltaba cuando se cayó la operación. La skill lo deja anotado como pendiente de completar."
---

Esta skill construye el mapa del comité de compra de una venta B2B a partir de lo que ya tienes: los cargos que aparecieron en tus últimas operaciones y las notas de cómo acabaron. Devuelve, para cada rol, qué le interesa, qué teme, con qué criterio decide y qué mensaje le encaja, además de quién puede bloquear el proceso y en qué orden conviene abrir conversaciones. Compensa cuando vendes a comités de tres o más personas y notas que las operaciones se te caen por no decisión más que por perderlas contra un competidor.

## Para qué sirve

En B2B casi nunca decide una persona sola. Hay quien tiene el dolor, quien paga, quien lo va a usar, quien compara proveedores y quien puede parar la compra sin haber estado en ninguna reunión: compras, legal, IT o seguridad. El equipo comercial lo sabe, pero rara vez lo tiene escrito, así que cada comercial improvisa su propio mapa y repite el mismo mensaje con todos los interlocutores.

Hecho a mano, el fallo habitual es copiar la lista de manual (económico, técnico, usuario, campeón) y rellenarla de memoria. Sale un documento correcto que no describe tu venta: faltan los roles que de verdad te frenan, los miedos están escritos como los imagina marketing y no como los dice el cliente, y nadie lo vuelve a abrir. Con un prompt suelto pasa lo mismo, solo que más rápido: el modelo te devuelve la plantilla genérica porque no le has dado ninguna operación real para contrastar.

## Cómo trabaja

El orden importa. Primero acota el mapa a un producto y un segmento, porque el comité de una empresa de 30 personas y el de una de 2.000 no se parecen. Después saca los roles recorriendo operación por operación, no de una plantilla: un rol entra si aparece en al menos un tercio de los casos, y lo que lo define es lo que puede hacer en el proceso, no su cargo.

Con los roles identificados, marca la función de cada uno: decide, firma, bloquea, evalúa, usa o impulsa. Luego llena interés, miedo y criterio, usando citas literales de tus notas siempre que las haya, y solo entonces escribe el mensaje: un ángulo, una prueba que exista de verdad y una pregunta de discovery. El mensaje va al final a propósito, porque escribirlo antes de saber qué teme cada rol es lo que produce los correos intercambiables.

Cierra con dos cosas que casi nadie hace: el mapa de quién influye sobre quién, y el contraste entre operaciones ganadas y perdidas para ver qué rol faltaba cuando se cayeron. Todo lo que no esté respaldado por los datos se marca como hipótesis, con la pregunta que lo valida.

## Un ejemplo

```text
Usa la skill mapa-comite-de-compra.

Vendemos un software de gestión de mantenimiento a empresas
industriales de 100 a 500 empleados en España. Ticket medio
de unos 18.000 euros al año, ciclo de 4 a 6 meses.

Te paso las notas de 9 oportunidades del último año (5 ganadas,
4 perdidas) con los cargos que participaron en cada una y el
motivo de cierre. En dos de las perdidas pone "no pasó el
comité de inversiones".

Quiero el mapa del comité para este segmento y el mensaje por rol.
```

Lo que recibes: el alcance del mapa, la tabla de roles con su función en la decisión y en cuántas operaciones apareció cada uno, una ficha por rol con interés, miedo, criterio, ángulo, prueba, pregunta y objeción habitual, el mapa de influencias, el plan de cobertura con señales de alarma y la lista de supuestos pendientes de validar.

Ese mapa alimenta bien otras dos piezas: el [guion de discovery consultivo](/skills/guion-discovery-consultivo), donde entran las preguntas que descubren al resto del comité, y las [respuestas a objeciones de venta](/skills/manejo-objeciones-ventas), que puedes ordenar por rol en lugar de en una lista plana.

## Cuándo no usarla

No la uses si vendes a una sola persona que decide y paga, porque no hay comité que mapear. Tampoco si lo que necesitas es preparar una cuenta concreta con sus nombres, su organigrama y su orden de contacto: para eso está la skill de [mapear el comité de compra de una cuenta](/skills/mapa-comite-compra), que trabaja sobre una oportunidad abierta y no sobre el patrón del segmento.

Si no tienes claro a qué empresas vendes, el mapa saldrá borroso porque mezclará comités de segmentos distintos. Empieza por [definir el ICP y el buyer persona](/skills/definir-icp-b2b) y vuelve después. Y si solo tienes dos o tres operaciones documentadas, trátalo como lo que es: una hipótesis que sirve para preparar las próximas llamadas, no un documento para repartir al equipo comercial como si fuera la verdad de tu mercado.
