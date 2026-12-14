---
title: "Medir resultados de ABM: skill de informe de cuentas objetivo"
description: "Skill que cruza tus cuentas objetivo con tráfico por empresa, formularios y CRM, y dice qué cuentas se calientan, cuáles se enfrían y qué hacer."
nombre: "Informe de actividad de cuentas objetivo"
tema: analitica
pubDate: 2026-12-14
necesita:
  - "Lista de cuentas objetivo con dominio, tier y responsable"
  - "Actividad del CRM del periodo por cuenta"
  - "Export de visitas por empresa, si lo tienes"
  - "Envíos de formularios con email y fecha"
  - "Interacción por empresa en anuncios, opcional"
  - "Periodo a analizar y periodo de comparación"
entrega: "Un informe con el estado de cada cuenta objetivo (se calienta, estable, se enfría o sin señal), las señales con fecha que lo justifican y la acción con responsable, más una lectura del programa por tier y de la calidad de los datos."
herramientas: ["GA4", "CRM", "LinkedIn", "Herramientas de identificación de empresas"]
preguntas:
  - p: "¿Puedo medir un programa ABM solo con GA4?"
    r: "Solo en parte. GA4 no te dice qué empresa visita tu web, así que sin una herramienta de identificación de empresas la skill trabaja con formularios, anuncios y CRM, y avisa de que falta la señal de visitas anónimas."
  - p: "¿Qué diferencia hay entre una cuenta que se calienta y una que solo tiene mucho tráfico?"
    r: "El tipo de página y el número de personas. Dos visitas a precios o a casos de clientes de dos áreas distintas pesan más que veinte lecturas del blog de una sola persona, y la skill clasifica cada señal por intención antes de decidir el estado."
  - p: "¿Cada cuánto conviene hacer este informe?"
    r: "Lo habitual es semanal para decidir a quién contacta ventas y mensual para leer el programa. Con ciclos de venta largos y pocas cuentas, mensual suele bastar, porque una semana no da señal suficiente."
---

Medir los resultados de un programa ABM empieza por saber, cuenta a cuenta, si la empresa objetivo está mostrando más interés que antes y si alguien de tu equipo está haciendo algo al respecto. Esta skill cruza tu lista de cuentas objetivo con las visitas por empresa, los formularios, la interacción con anuncios y la actividad del CRM, y te devuelve qué cuentas se calientan, cuáles se enfrían y qué toca hacer en cada una.

Compensa cuando ya tienes una lista de cuentas definida y algo de actividad sobre ella, pero el seguimiento se hace mirando paneles sueltos y nadie decide con ellos a quién llamar esta semana.

## Para qué sirve

En ABM los datos están repartidos. La herramienta de identificación de empresas dice que una cuenta visitó la web, LinkedIn dice que otra interactuó con los anuncios, el formulario entra con un email que nadie asocia a la cuenta y el CRM tiene una oportunidad abierta sin actividad desde hace un mes. Cada fuente cuenta una parte y ninguna dice qué hacer.

Cuando se hace a mano, el informe suele acabar en un ranking de "cuentas más activas" ordenado por páginas vistas. Ahí ganan las empresas que leen el blog, los candidatos que miran la página de empleo y algún proveedor de red mal identificado. Con un prompt suelto pasa algo parecido, con un añadido: el asistente tiende a interpretar cualquier visita como intención de compra y a sugerir mensajes del tipo "he visto que habéis visitado nuestra web", que es justo lo que no se debe hacer.

El otro fallo frecuente es no cruzar la señal con la situación comercial. Una cuenta que se calienta pide acciones muy distintas si no tiene contacto, si tiene una oportunidad abierta o si ya es cliente y está mirando precios.

## Cómo trabaja

La skill sigue un orden que va de limpiar a decidir:

1. **Cruza por dominio**, no por nombre de empresa, y mide qué parte de la lista aparece en alguna fuente. Si el cruce es bajo, lo dice antes de sacar conclusiones.
2. **Quita el ruido**: tráfico propio, candidatos, clientes usando el soporte, visitas únicas y picos que son respuesta a tus propios envíos.
3. **Clasifica cada señal por intención** (alta, media o baja) y cuenta cuántas personas distintas de la cuenta participan.
4. **Decide el estado de cada cuenta** comparando el periodo actual con uno de referencia, con un motivo que se explica en una frase.
5. **Cruza el estado con la etapa del CRM** para elegir la acción, y señala aparte las cuentas con señal alta que nadie ha tocado.
6. **Lee el programa por tier**, sin atribuirle oportunidades que los datos no sostienen.

El orden importa porque una señal mal limpiada contamina todo lo que viene después. Y la acción va al final porque depende de la etapa comercial, no solo del interés. Si te preocupa cómo repartir el mérito entre canales, el problema de fondo es el mismo que explica [por qué el último clic te miente en B2B](/blog/atribucion-ultimo-clic-miente).

## Un ejemplo

```text
Usa la skill de informe de actividad de cuentas objetivo.

Te paso cuatro ficheros:
- cuentas_abm.csv: 80 cuentas con dominio, tier (1, 2 o 3)
  y comercial asignado.
- visitas_empresa.csv: export de nuestra herramienta de
  identificación de empresas de las últimas 8 semanas.
- formularios.csv: envíos de demo y contacto del mismo
  periodo.
- actividad_crm.csv: emails, llamadas, reuniones y
  oportunidades por empresa.

Analiza las últimas 4 semanas frente a las 4 anteriores.
Páginas de alta intención: /precios, /demo y /casos.
Excluye nuestro dominio y el de la agencia.
```

La skill devuelve un resumen de cinco líneas, una tabla con cada cuenta, su estado, las señales con fecha, la etapa en el CRM, la acción y el responsable, y una lista aparte con las cuentas que muestran señales altas sin actividad comercial en el periodo. Cierra con la lectura por tier, el porcentaje de cuentas que se pudieron cruzar y lo que queda pendiente de verificar, como posibles filiales con otro dominio.

Si al leer el informe ves que la lista tiene demasiadas cuentas sin señal que no encajan, conviene volver a [segmentar y priorizar las cuentas objetivo](/skills/segmentacion-cuentas-priorizadas). Para las cuentas que se calientan y merecen un trabajo a fondo, encaja el [plan de cuenta estratégica para ABM](/skills/plan-cuentas-estrategicas-abm).

## Cuándo no usarla

Si todavía no tienes una lista de cuentas objetivo cerrada, esta skill no te sirve: mide una lista, no la construye.

Tampoco sustituye a una herramienta de intención de terceros. Solo ve lo que pasa en tus canales (tu web, tus formularios, tus anuncios y tu CRM), así que una cuenta que investiga el problema en otros sitios aparecerá como "sin señal".

Y con muy pocos datos, por ejemplo una lista de veinte cuentas sin identificación de visitas y con el CRM a medio rellenar, el informe saldrá con casi todo en confianza baja. La skill lo dirá, pero en ese caso lo útil es arreglar antes el registro de actividad comercial.
