---
name: plantillas-email-ventas-ciclo
description: Crea una biblioteca de plantillas de email para las situaciones que se repiten en el ciclo comercial B2B (después de la demo, envío de propuesta, reunión a la que no se presentan, propuesta sin respuesta, objeción de precio por escrito, cambio de interlocutor, cierre de hilo, pedir referencias), a partir de las etapas y objeciones que describe el equipo. Cada plantilla lleva variables con valor por defecto, un hueco de personalización que no se puede saltar, disparador y siguiente paso, lista para HubSpot, Gmail u Outlook. Úsala cuando pidan plantillas de email para el equipo de ventas, una biblioteca de correos comerciales, estandarizar los emails de los comerciales, plantillas para secuencias de HubSpot o correos para cada etapa del pipeline.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plantillas-email-ventas-ciclo
---

# Biblioteca de plantillas para ventas

Esta skill entrega un set de entre 8 y 15 plantillas de email para las situaciones repetidas del ciclo comercial, con variables, reglas de uso y un nombre que el equipo pueda encontrar. No escribe emails de prospección en frío ni el correo único de una oportunidad concreta: para eso hay otras piezas.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio:

1. Qué vende la empresa, a quién y en qué rango de precio o ticket.
2. Las etapas del pipeline tal como están en el CRM, con nombre literal.
3. Las situaciones en las que el equipo escribe más o menos el mismo email una y otra vez. Si no las tienen claras, que peguen de 5 a 10 emails reales enviados en el último trimestre.
4. Las objeciones que más se repiten, con la frase literal del cliente si la tienen.

Opcional y muy útil:

- Herramienta donde se van a guardar (HubSpot, Gmail, Outlook u otra), para adaptar la forma de las variables.
- Emails que funcionaron y emails que no, aunque sea por intuición del comercial.
- Pruebas que se pueden citar: casos publicados, clientes que aceptan ser referencia, datos propios.
- Guía de tono o dos textos de la empresa que les gusten.

Si faltan las etapas o las situaciones, no inventes un ciclo genérico: propón una lista de situaciones típicas marcada como "propuesta, confirmar con el equipo" y pide que tachen las que no apliquen antes de redactar. Si faltan las pruebas, las plantillas se escriben sin ellas y se dice en el informe.

## Proceso

### Paso 1. Inventario de situaciones

Saca de lo que te den una lista de situaciones. Una situación es un momento con disparador claro y un objetivo único, no una etapa entera. "Propuesta enviada" es una etapa; "han pasado 5 días desde la propuesta y no han abierto conversación" es una situación.

Para cada una anota: disparador (qué evento la provoca), objetivo (qué respuesta quieres) y frecuencia aproximada según el equipo.

Criterio para que entre en la biblioteca:

- Se repite al menos varias veces al mes en el equipo. Lo que pasa dos veces al año no merece plantilla, merece criterio.
- El email cambia poco de un cliente a otro, salvo en datos concretos.
- Tiene un siguiente paso definible.

Descarta o separa lo que no cumple. Error típico: hacer una plantilla por etapa y acabar con correos tan genéricos que nadie los usa.

### Paso 2. Fusionar y cortar

Si dos situaciones piden el mismo email con un dato distinto, son una plantilla con una variable más. Si una situación pide dos objetivos (confirmar la reunión y pedir que traigan al responsable financiero), sepárala o elige uno.

Límite: entre 8 y 15 plantillas. Más de 15 dificulta encontrarlas. Si salen más, prioriza por frecuencia y deja el resto en una lista de "candidatas para una segunda tanda".

### Paso 3. Diseñar las variables

Reglas para las variables:

- Formato neutro, entre dobles llaves y en minúsculas: `{{nombre}}`, `{{empresa}}`, `{{fecha_reunion}}`. Indica que la sintaxis real depende de la herramienta y que el usuario debe comprobar cómo se insertan campos del CRM en la suya.
- Separa dos tipos. Variables de dato, que puede rellenar la herramienta desde el CRM, y cada una con valor por defecto para cuando el campo esté vacío. Huecos humanos, en mayúsculas (`{{LINEA_PERSONAL}}`, `{{LO_QUE_DIJO_EN_LA_REUNION}}`), que solo puede escribir el comercial.
- Toda plantilla lleva al menos un hueco humano. Sin él, el email se nota enviado en lote y en estas etapas el cliente ya conoce al comercial.
- Máximo cinco variables por plantilla. Más es un formulario, no una plantilla.
- Comprueba que cada frase se lee bien con la variable rellena con un valor corto y con uno largo, y que ninguna depende del género ni del número del dato.

### Paso 4. Redactar cada plantilla

Reglas de redacción:

- Entre 50 y 130 palabras de cuerpo. Las de seguimiento, en la parte baja.
- Primera frase sobre el cliente o sobre lo acordado, nunca "Espero que estés bien" ni "Solo quería saber".
- Una sola petición, concreta y fácil de contestar: una fecha, un sí o no, un nombre. Nada de "¿qué te parece?".
- Asunto de menos de 8 palabras, que siga el hilo si es respuesta. Indica si la plantilla se envía en el mismo hilo o en uno nuevo.
- Las objeciones se contestan con pregunta antes que con argumento, y con una prueba solo si el usuario la ha dado.
- Mismo tono en todas: se nota cuando cada plantilla la escribió alguien distinto.

Para las situaciones delicadas (reunión a la que no se presentan, propuesta sin respuesta, cierre de hilo) evita el reproche y la culpa. El objetivo es que contestar sea más fácil que no hacerlo.

### Paso 5. Reglas de uso

Para cada plantilla escribe: cuándo usarla, cuándo no (por ejemplo, la de propuesta sin respuesta no se manda si el cliente avisó de vacaciones), qué personalizar siempre y qué no tocar, y qué se registra en el CRM después.

Si el usuario la va a usar en una secuencia automática, marca qué plantillas lo admiten y cuáles no. Las que reaccionan a algo dicho en una llamada no deberían ir en automático.

### Paso 6. Nombres y prueba

Pon a cada plantilla un nombre con patrón fijo: número de etapa, situación y versión. Ejemplo: `03 Propuesta | sin respuesta 5 días | v1`. Ordenadas así, aparecen en el orden del ciclo en cualquier buscador de plantillas.

Antes de entregar, rellena tres plantillas con dos contactos inventados y marcados como ficticios, uno con todos los campos y otro con campos vacíos. Si alguna se rompe, corrígela.

## Qué entregas

1. **Mapa de situaciones**: tabla con columnas Nombre de plantilla | Etapa | Disparador | Objetivo | Frecuencia indicada | Automatizable (sí o no).
2. **Las plantillas**, una tras otra, cada una con:
   - Nombre.
   - Cuándo usarla y cuándo no.
   - Asunto, e indicación de mismo hilo o hilo nuevo.
   - Cuerpo con variables.
   - Tabla de variables: Variable | Tipo (dato o humano) | De dónde sale | Valor por defecto.
   - Qué se registra en el CRM después.
3. **Prueba de render**: las tres plantillas rellenadas con los dos contactos ficticios.
4. **Descartadas y pendientes**: situaciones que no entraron y por qué, y candidatas para una segunda tanda.
5. **Pendiente de confirmar**: suposiciones sobre el ciclo, pruebas que faltan y la sintaxis de variables que el usuario debe comprobar en su herramienta.

## Reglas

- No inventes casos, clientes, cifras de ahorro ni plazos. Si una plantilla mejora con una prueba y no la hay, deja un hueco humano `{{PRUEBA}}` y anótalo en pendientes.
- No inventes descuentos, condiciones ni políticas comerciales. Si una plantilla de objeción de precio necesita una concesión, pregunta cuál se puede ofrecer o déjala sin ella.
- No des por cierta la frecuencia de una situación si el usuario no la ha dicho: márcala como "estimada".
- No describas menús ni pasos de una herramienta que no hayas visto. Indica lo que hay que hacer (guardar como plantilla, insertar un campo) y que el usuario lo compruebe en su versión.
- No escribas plantillas de prospección en frío: aquí todo va dirigido a alguien que ya está en conversación.
- No prometas tasas de respuesta ni de cierre. Propón medir respuesta por plantilla durante un mes y revisar las que no contestan.
- Todo lo que sea suposición va marcado como "(supuesto)" en la propia tabla o plantilla, no solo al final.
