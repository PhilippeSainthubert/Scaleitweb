---
title: "Auditoría de flujos de automatización de email: skill"
description: "Skill que audita tus flujos de email ya montados paso a paso: emails que nadie pulsa, bucles, solapes entre flujos y etapas sin salida."
nombre: "Revisión de flujos ya montados"
tema: email
pubDate: 2026-12-10
necesita:
  - "Los pasos de cada flujo, en capturas o descritos"
  - "El export de métricas por paso"
  - "El objetivo de cada flujo en una frase"
  - "Qué vendes, a quién y cuánto dura el ciclo"
  - "Opcional: ajustes de reinscripción y salida, y campañas que envías aparte"
entrega: "Un diagnóstico por flujo y por paso con la evidencia de cada problema, la decisión de mantener, ajustar, fusionar o apagar, la jerarquía para los solapes y el orden de los cambios."
herramientas: ["Capturas de plataforma", "Export de métricas por paso"]
preguntas:
  - p: "¿Cada cuánto conviene auditar los flujos de automatización de email?"
    r: "Siempre que cambien las etapas del CRM, las fuentes de leads o la oferta, porque los flujos dependen de ellas. Fuera de eso, una revisión periódica evita que se acumulen flujos que nadie mira."
  - p: "¿Puedo fiarme de la tasa de apertura para decidir qué email quitar?"
    r: "No del todo: algunos clientes de correo registran aperturas que no han ocurrido por sus protecciones de privacidad. La skill usa la apertura solo para comparar emails del mismo flujo y decide con clics, bajas y caída de contactos."
  - p: "¿Qué pasa con los contactos que están dentro de un flujo que apago?"
    r: "Depende de la herramienta, y hay que comprobarlo antes de tocar nada. Por eso la skill indica, para cada flujo que propone apagar, qué hacer con quien está dentro y quién asume lo que hacía ese flujo."
---

Una auditoría de flujos de automatización de email revisa los workflows que ya están enviando para encontrar emails que no aportan, contactos atascados, bucles y flujos que se pisan. Esta skill la hace a partir de tus capturas o de la descripción de cada flujo y del export de métricas por paso, y devuelve qué mantener, qué arreglar, qué fusionar y qué apagar, en orden de gravedad.

Compensa cuando heredas una cuenta de HubSpot, ActiveCampaign o similar con flujos montados por personas que ya no están, cuando alguien se queja de recibir correos repetidos o cuando los flujos envían mucho y nadie sabe qué consiguen.

## Para qué sirve

Los flujos se montan uno a uno y casi nunca se revisan juntos. Con el tiempo pasa lo de siempre:

- Un flujo sin condición de salida sigue ofreciendo una demo a alguien que ya es cliente.
- Un cambio de propiedad al final de un flujo vuelve a disparar otro, y el contacto entra en un bucle.
- Dos flujos con disparadores parecidos mandan dos emails el mismo día a la misma persona.
- Una rama de una condición acaba en una espera sin final y los contactos se quedan ahí meses.
- Se juzga cada email por su tasa de apertura, que en parte no refleja aperturas reales.

Si le pegas las métricas a un asistente con un prompt suelto, te comenta email por email y te compara con medias del sector que nadie ha comprobado. No cruza un flujo con otro ni se pregunta qué le pasa al contacto cuando el flujo termina, que es donde están los problemas caros.

## Cómo trabaja

Primero normaliza: pasa cada flujo a una ficha con disparador, audiencia, objetivo, emails, duración, salida y lo que pasa al terminar. Lo que no se ve en las capturas queda como desconocido, en vez de deducirlo por el nombre del flujo.

Después revisa la lógica de cada flujo recorriéndolo como si fuera un contacto: etapas sin salida, salidas que faltan, bucles, esperas incoherentes y ramas por las que no pasa nadie. Solo entonces mira los números, porque un email que rinde mal suele ser síntoma de que la audiencia que llega a ese paso no es la que debería.

En las métricas compara cada email con sus vecinos del mismo flujo, no con una media externa, y decide con clics, bajas y la caída de contactos entre pasos. Luego cruza los flujos de dos en dos para encontrar solapes, contradicciones y emails automáticos a oportunidades que ventas trabaja a mano, y suma lo que recibe una persona en la peor semana.

Cierra con una decisión por flujo y un orden de cambios que empieza por lo que daña a contactos o a ventas. Si lo que necesitas es decidir qué flujos deberías tener desde cero, usa el [mapa de flujos de automatización](/skills/mapa-flujos-automatizacion); si la automatización está en Make o n8n y no en tu herramienta de email, encaja mejor la [auditoría de una automatización heredada](/skills/auditoria-workflow-heredado).

## Un ejemplo

```text
Vendemos un software de gestión de flotas a empresas de transporte,
ciclo de dos a tres meses. Te paso capturas de cuatro flujos activos
en nuestra herramienta: bienvenida de la newsletter, nurturing de la
guía de costes, seguimiento de la prueba gratuita y aviso a ventas
cuando alguien visita la página de precios. Adjunto el export de
métricas por paso de los últimos seis meses. Objetivos: la
bienvenida busca el primer clic, el nurturing y la prueba buscan que
pidan demo, el aviso a ventas solo crea una tarea.
```

La skill devolvería un veredicto corto con cuántos flujos quedan en cada decisión y los tres problemas más graves. Por ejemplo, podría señalar que el aviso a ventas cambia una propiedad que también es disparador del nurturing, y que el seguimiento de la prueba no saca a quien ya ha pedido demo. En la tabla de hallazgos marcaría los emails con clics muy por debajo del resto de su flujo, con la evidencia y la acción concreta. Después la tabla de solapes con la jerarquía propuesta, el orden de cambios y la lista de ajustes que no se ven en las capturas y hay que comprobar en la herramienta.

## Cuándo no usarla

- Si los emails llegan a spam o rebotan mucho, empieza por la [auditoría de entregabilidad de email](/skills/auditoria-entregabilidad-email): con un problema de entrega, las métricas de los flujos no dicen nada fiable.
- No reescribe los emails. Señala cuáles fallan y por qué; el texto nuevo es otro trabajo.
- No configura tu herramienta ni sabe qué opciones tiene tu plan: describe la lógica y tú compruebas cómo se monta.
- Si tus flujos reciben muy pocos contactos, la revisión se queda en la lógica, porque los porcentajes no permiten conclusiones.
