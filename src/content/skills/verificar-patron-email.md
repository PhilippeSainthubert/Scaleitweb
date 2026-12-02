---
title: "Cómo encontrar el email de una empresa: skill de patrones"
description: "Skill para deducir el patrón de email corporativo de cada dominio, generar las direcciones probables de tus contactos y marcar el riesgo de rebote."
nombre: "Deducir y validar el patrón de email corporativo"
tema: outbound
pubDate: 2026-12-02
necesita:
  - "Lista de empresas con su dominio"
  - "Nombre, apellidos y cargo de cada contacto"
  - "Algunos emails de referencia ya conocidos"
  - "País de la empresa"
  - "Verificador de emails, si lo tienes"
entrega: "Una tabla con el patrón de email deducido por dominio y su nivel de confianza, y otra con las direcciones candidatas de cada contacto, su riesgo de rebote y la acción recomendada. Incluye la cola de verificación ordenada y la lista de supuestos."
herramientas: ["Lista de dominios", "Verificador de emails", "Hoja de cálculo"]
preguntas:
  - p: "¿Puede la skill encontrar un email sin ninguna referencia previa?"
    r: "Puede generar candidatos, pero los marca como hipótesis. Sin al menos un email conocido del dominio no hay forma de saber qué patrón usa esa empresa, y la skill lo dice en vez de disimularlo."
  - p: "¿Sustituye a un verificador de emails?"
    r: "No. Deduce, genera y prioriza, pero no comprueba si el buzón existe. Lo que hace es reducir cuántas direcciones mandas a verificar y en qué orden, para que el verificador cueste menos."
  - p: "¿Qué pasa con los dominios catch-all?"
    r: "El servidor acepta cualquier dirección, así que ningún verificador puede confirmarla. La skill los marca como riesgo alto y propone contacto por otra vía o un lote de envío separado del resto."
  - p: "¿Cómo trata los dos apellidos y las tildes?"
    r: "Decide cada regla a partir de los emails de referencia del propio dominio, no por costumbre. Si no hay referencia, genera las variantes más probables y marca la elección como supuesto."
---

Esta skill deduce el patrón de email corporativo de cada empresa de tu lista y genera las direcciones probables de tus contactos, con su nivel de confianza y su riesgo de rebote. Le das una lista de dominios, los nombres y cargos de las personas a las que quieres escribir y los emails que ya conoces de esos dominios, y te devuelve las direcciones candidatas ordenadas, la cola de verificación y lo que ha dado por supuesto.

La diferencia con pedirle el email a un modelo suelto es que aquí nada se presenta como cierto sin una referencia detrás. Cada dirección se puede rastrear hasta el patrón que la originó y hasta el email real del que se dedujo ese patrón.

## Para qué sirve

El problema no es encontrar un email, es encontrar cien sin quemar el dominio de envío. Cuando se hace a mano o con un prompt suelto pasa casi siempre lo mismo: se aplica `nombre.apellido` a toda la lista porque es el patrón más frecuente, se generan direcciones sobre el dominio de la web cuando el correo vive en otro, se pierden los dos apellidos españoles y las partículas, y se mandan dos variantes de la misma persona a la vez. El resultado se ve en la primera campaña, en forma de rebotes y de contactos duplicados.

La skill separa lo que sabes de lo que supones. Un dominio con dos emails de referencia que encajan es un patrón confirmado. Un dominio con uno es probable. Un dominio sin ninguno es una hipótesis, y así queda escrito en la tabla, para que decidas si merece la pena verificarlo o dejarlo fuera. Si te preocupa el efecto de los rebotes en tu dominio, el contexto está en [por qué tus emails fríos acaban en spam](/blog/entregabilidad-email-frio).

## Cómo trabaja

El orden importa porque cada paso evita trabajo inútil en el siguiente.

Primero normaliza dominios y nombres, y aparta los dominios de correo personal. Después comprueba que el dominio del correo es el de la web: es el fallo que más direcciones inservibles produce, y conviene resolverlo antes de generar nada. Solo entonces deduce el patrón a partir de los emails de referencia, descartando los buzones genéricos tipo info o ventas, que no dicen nada del formato de las personas.

Con el patrón fijado, resuelve los nombres: tildes, ñ, dos apellidos, partículas como de la o van der, nombres compuestos y diminutivos de perfil. Cada regla se decide mirando lo que hace la referencia del propio dominio. Luego genera como mucho tres candidatos por persona, puntúa el riesgo de rebote y monta la cola de verificación, con instrucciones de qué hacer ante cada resultado, incluido el caso catch-all, donde el verificador no confirma nada.

Si la lista que vas a tratar viene sucia o con duplicados, pásala antes por la skill de [limpiar y deduplicar una lista de leads](/skills/limpiar-deduplicar-lista): deducir patrones sobre filas repetidas multiplica el trabajo y el gasto de verificación.

## Un ejemplo

```text
Usa la skill de patrón de email corporativo con esta lista.

Empresas y contactos (CSV adjunto): 40 filas con empresa, dominio,
nombre, apellidos y cargo. Son empresas españolas de software B2B.

Emails de referencia que ya tengo:
- ana.martinez@ejemplo.com (Ana Martínez Ruiz, ejemplo.com)
- lsanchez@otraempresa.es (Laura Sánchez, otraempresa.es)
- info@tercera.com

Tengo verificador. Dime qué direcciones merece la pena pasarle
y en qué orden.
```

Lo que devuelve: una tabla de patrón por dominio con la confianza de cada uno, una tabla de direcciones con hasta tres candidatos por persona y su riesgo, la cola de verificación ordenada y la lista de supuestos. En el ejemplo, `info@tercera.com` no serviría para deducir nada, y ese dominio saldría marcado como hipótesis.

## Cuándo no usarla

Si no tienes ni un solo email de referencia de ningún dominio de la lista, la skill trabaja, pero todo sale como hipótesis: compensa más conseguir primero dos o tres emails reales por sector. Si tu lista son contactos con correo personal o autónomos sin dominio propio, no hay patrón que deducir. Y si lo que buscas es volumen con datos ya verificados, tiene más sentido valorar una fuente de datos antes que deducir: la comparativa de [herramientas para encontrar emails y teléfonos B2B](/blog/mejores-herramientas-encontrar-emails-b2b) te sirve para decidir.

Tampoco es una skill de validación. No comprueba si el buzón existe ni si la persona sigue en la empresa. Prepara el terreno para que la verificación sea más barata y el envío más seguro, y deja por escrito todo lo que no ha podido comprobar.
