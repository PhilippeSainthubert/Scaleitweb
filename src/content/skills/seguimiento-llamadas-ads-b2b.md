---
title: "Seguimiento de llamadas en Google Ads: skill para B2B"
description: "Skill que define cómo medir llamadas y chat como conversión en Google Ads, qué eventos contar y cómo evitar duplicados con el CRM en B2B."
nombre: "Seguimiento de llamadas y chat como conversión"
tema: google-ads
pubDate: 2026-12-14
necesita:
  - "Inventario de teléfonos, chat y formularios y dónde aparece cada uno"
  - "Acciones de conversión actuales de Google Ads"
  - "Cómo entra cada canal en el CRM hoy"
  - "Quién llama al número principal además de los compradores"
  - "Registro de llamadas y de chats, si lo hay"
entrega: "El esquema de números por punto de contacto, la tabla de acciones de conversión con condición, papel y recuento, las reglas de deduplicación para el CRM y un plan de prueba con el resultado esperado en cada herramienta."
herramientas: ["Google Ads", "Números de reenvío", "Chat web", "CRM"]
preguntas:
  - p: "¿Cuánto tiene que durar una llamada para contarla como conversión en Google Ads?"
    r: "No hay una cifra que valga para todos. La skill compara la duración de las llamadas que acabaron en lead real con las que no y propone el umbral con tus datos; si no tienes registro, deja uno provisional marcado como supuesto para validarlo en unas semanas."
  - p: "¿Debo contar el chat como conversión?"
    r: "El chat abierto no, porque infla la cuenta, sobre todo si hay un bot que saluda solo. Cuenta la conversación en la que alguien deja email o teléfono o pide una reunión."
  - p: "¿Cómo evito que una persona que llama y rellena el formulario cuente dos veces?"
    r: "Con dos capas: recuento de una conversión por clic en las acciones de lead de Google Ads, y una regla en el CRM que cruza por teléfono normalizado y email y registra el segundo contacto como actividad del mismo lead."
  - p: "¿La skill instala el seguimiento de llamadas?"
    r: "No. Entrega el diseño, las reglas y el plan de prueba. La configuración en Google Ads, en la herramienta de llamadas y en el CRM la hace quien tenga los accesos."
---

Esta skill diseña el seguimiento de llamadas en Google Ads para una empresa B2B: qué número se muestra en cada sitio, qué llamadas y chats cuentan como conversión y cómo se evita que el mismo comprador aparezca dos veces en la plataforma y en el CRM. Parte de lo que ya tienes montado, teléfonos, chat y formularios, y compensa sobre todo cuando una parte de los leads llega por teléfono y la cuenta no la ve, o la ve inflada.

El resultado es un esquema que puedes pasar tal cual a quien gestiona la cuenta y a quien gestiona el CRM, con lo que falta por comprobar señalado aparte.

## Para qué sirve

En B2B mucha gente llama en lugar de rellenar el formulario, y si esas llamadas no se miden la cuenta optimiza solo hacia quien rellena. El problema contrario es igual de común: se activa la medición de llamadas sin filtro y empiezan a contar como conversión las llamadas de clientes con una incidencia, de proveedores o de candidatos, porque todo entra por el mismo número.

Lo que sale mal a mano se repite. Se sustituye el número de la cabecera por uno de seguimiento y ese número acaba en firmas y directorios. Se cuenta como principal el clic en el teléfono desde móvil, que es intención, no conversación. Se marca como conversión el chat abierto. Se suben a la vez la llamada nativa y la llamada cualificada desde el CRM, y el mismo hecho cuenta dos veces. Y la herramienta de llamadas crea un contacto nuevo por cada llamada, con el teléfono escrito de tres formas distintas.

Un prompt suelto te da una lista de buenas prácticas. Esta skill trabaja sobre tu inventario de puntos de contacto y tus acciones de conversión actuales, y te dice cuál cambiar, cuál desactivar y cuál dejar.

## Cómo trabaja

Primero separa el contacto comercial del ruido: si por el número principal llaman clientes y proveedores, medirlo tal cual entrena mal la cuenta, así que lo primero es decidir si ventas necesita su propio número o un menú.

Después decide el esquema de números punto por punto: número de reenvío en los anuncios, número dinámico en la web solo para tráfico de pago, número fijo por fuente o ningún seguimiento allí donde el número se copia y perdura. Con eso definido, fija qué evento cuenta como conversión, con qué condición y con qué papel, y un umbral de duración sacado de tus llamadas, no de una cifra genérica.

Las dos últimas capas evitan el doble conteo: una sola acción principal por etapa con recuento de una por clic, y reglas en el CRM para cruzar llamadas, chats y formularios del mismo comprador. Cierra con un plan de prueba caso a caso. El orden importa porque cada capa depende de la anterior: sin separar el ruido, el umbral no significa nada, y sin esquema de números no hay nada que deduplicar.

Si más adelante quieres devolver a Google Ads las llamadas que ventas ha cualificado, el paso siguiente es el [mapa de conversiones offline](/skills/mapa-conversiones-offline). Y si sospechas que la cuenta ya tiene acciones duplicadas, conviene pasar antes la [auditoría de acciones de conversión](/skills/auditoria-acciones-conversion).

## Un ejemplo

```text
Usa la skill seguimiento-llamadas-ads-b2b. Tenemos un teléfono en la
cabecera de la web, el mismo que va en facturas y firmas, y una extensión
de llamada en los anuncios con ese número. El chat lo atiende un bot que
pide el email al final. En Google Ads cuentan como principales el
formulario, el clic en el teléfono y el chat iniciado. Te paso el registro
de llamadas de dos meses y cómo entra cada canal en el CRM. Dime cómo lo
montarías y qué hacemos con los duplicados.
```

Lo que devuelve: un veredicto corto con lo que falla hoy, la tabla de puntos de contacto con el número que ve el tráfico de pago y el que ve el resto, la tabla de acciones de conversión con cuáles pasan a secundarias y cuáles se desactivan, las reglas de deduplicación numeradas para el CRM y el plan de prueba. El umbral de duración aparece calculado sobre el registro que le pasas, o marcado como supuesto si no hay registro.

## Cuándo no usarla

No te sirve si casi todos tus leads llegan por formulario y el teléfono es residual: el esfuerzo de montar números y reglas no compensa. Tampoco elige ni compara proveedores de seguimiento de llamadas, ni configura nada en tus herramientas.

Lo que depende de la propia plataforma, como la disponibilidad de números de reenvío en tu país o las opciones de cada acción de conversión, tienes que comprobarlo en tu cuenta antes de cerrar el diseño. Y si vas a grabar llamadas, el aviso al llamante y su base legal los tiene que revisar quien lleve protección de datos, no la skill.
