---
name: seguimiento-llamadas-ads-b2b
description: Define el esquema de seguimiento de llamadas y chat como conversión en Google Ads para empresas B2B, partiendo de la configuración actual de teléfonos, chat y formularios. Decide qué número va en cada sitio, qué eventos cuentan como conversión principal o secundaria, con qué umbral y qué recuento, y fija las reglas para no duplicar leads entre la plataforma y el CRM. Úsala cuando pidan medir llamadas en Google Ads, seguimiento de llamadas, números de reenvío, contar el chat como conversión, por qué las llamadas no aparecen en el CRM, o evitar que una misma persona cuente dos veces al llamar y rellenar el formulario.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/seguimiento-llamadas-ads-b2b
---

# Seguimiento de llamadas y chat como conversión

Esta skill entrega el esquema completo para medir llamadas y conversaciones de chat como conversiones de Google Ads sin inflar la cuenta ni duplicar leads en el CRM. No configura nada en las herramientas ni elige proveedor de seguimiento de llamadas: deja el diseño y la lista de comprobaciones para quien tenga los accesos.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio:
1. Inventario de puntos de contacto: cada teléfono (dónde aparece: anuncios, cabecera web, contacto, firmas, material impreso, fichas en directorios), el chat (herramienta, si responde un bot o una persona, si pide email o teléfono) y los formularios.
2. Acciones de conversión actuales de Google Ads, con su categoría, si son principales o secundarias y su recuento. Un export o una captura vale.
3. Cómo entra hoy cada canal en el CRM: qué crea un contacto, qué crea una actividad y qué no entra.
4. Quién atiende el teléfono y si por el mismo número llaman clientes, proveedores o candidatos.

Opcional y muy útil:
- Registro de llamadas de uno a tres meses con duración, número de origen y resultado.
- Export de conversaciones de chat con su resultado.
- Si ya se suben conversiones offline o se guarda el identificador de clic.

Si falta el inventario o la lista de acciones, no diseñes: pídelos, porque todo depende de ellos. Si falta el registro de llamadas, trabaja igual pero marca el umbral de duración como "supuesto, validar con 4 semanas de datos".

## Proceso

### Paso 1. Separar el contacto del ruido

Antes de medir, averigua qué parte de las llamadas y chats son de compradores. En B2B el teléfono principal suele recibir soporte de clientes, proveedores, candidatos y comerciales que venden algo. Si todo eso cuenta como conversión, la cuenta aprende a traer lo que no es.

Con el registro de llamadas, clasifica una muestra por tipo. Si más de un tercio de las llamadas no son de posibles clientes, el número que se mide en anuncios y web comercial tiene que ser distinto del de soporte, o pasar por un menú que separe ventas. Sin registro, pregúntalo y márcalo como supuesto.

Error típico: medir el número de la cabecera, que es el mismo que tienen los clientes en sus facturas.

### Paso 2. Esquema de números

Para cada punto de contacto decide una de cuatro opciones:

- **Número de reenvío de Google en los anuncios**: mide llamadas desde el anuncio sin visita a la web. Indica al usuario que compruebe en la cuenta si está disponible en su país.
- **Número dinámico en la web**: cambia el número que ve quien llega desde un anuncio para asociar la llamada a la sesión. Lo da Google para su propio seguimiento o un proveedor de seguimiento de llamadas.
- **Número fijo por fuente**: uno distinto para un canal concreto (directorio, campaña offline). Mide el canal, no el clic.
- **Sin seguimiento**: firmas, facturas, material impreso y fichas que otros copian. Ahí va siempre el número principal y nunca se sustituye, porque un número de seguimiento que se da de baja deja llamadas perdidas durante años.

Reglas: el número dinámico solo se muestra a tráfico de pago o con parámetro de campaña, el resto ve el principal. Si el banner de cookies se rechaza y la herramienta depende de cookies, se muestra el principal y esas llamadas no se atribuyen: dilo, no lo escondas. En móvil, un clic en el número es intención, no llamada: puede medirse como secundaria, nunca como principal.

### Paso 3. Qué cuenta como conversión

Define cada evento con su condición exacta y su papel:

| Evento | Principal o secundaria | Condición |
|---|---|---|
| Llamada desde anuncio | Principal si pasa el umbral | Duración mínima |
| Llamada desde web tras clic | Principal si pasa el umbral | Duración mínima |
| Clic en teléfono | Secundaria | Clic en el enlace tel: |
| Chat abierto | Ninguna o secundaria | Nunca principal |
| Chat con datos de contacto | Principal si no hay importación offline | Email o teléfono válido dejado en el chat |
| Formulario enviado | Principal | Envío confirmado |

El umbral de duración se decide con datos: compara la distribución de duraciones de llamadas que acabaron en lead real frente a las que no. Elige el punto que deja fuera la mayoría de llamadas cortas sin valor (equivocados, centralita, "páseme con") sin cortar las de compradores. Sin datos, propón un umbral provisional, márcalo como supuesto y recuerda que la cuenta permite fijar la duración mínima: el usuario debe comprobar el valor actual.

El chat abierto infla siempre, más aún con bot que saluda solo. Lo que cuenta es la conversación en la que alguien deja forma de contacto o pide una reunión.

### Paso 4. Recuento y una sola señal por etapa

- Todas las acciones de lead llevan recuento de una por clic. Tres llamadas del mismo comprador tras un clic son un lead, no tres.
- Una sola acción principal por cada etapa. Si se importa desde el CRM "llamada cualificada" como offline, la llamada nativa por duración pasa a secundaria. Si las dos son principales, la cuenta cuenta dos veces el mismo hecho y el CPA deja de significar nada.
- Valor: el mismo criterio para llamada, chat y formulario de la misma etapa. Si la llamada vale más porque cierra más, que lo demuestre el CRM, no la intuición.

### Paso 5. Reglas contra duplicados en el CRM

El mismo comprador llama, después rellena el formulario y además abre el chat. Fija:

1. **Clave de cruce**: teléfono normalizado a formato internacional (prefijo de país, sin espacios ni guiones) y email en minúsculas. Normaliza también los teléfonos ya guardados, o no casará nada.
2. **Contacto existente**: si el número o el email ya existe, la llamada o el chat se registra como actividad en ese contacto, no como lead nuevo. Si es cliente actual, no es lead de marketing.
3. **Ventana de agrupación**: contactos del mismo comprador en un plazo corto (propón uno, por ejemplo 30 días, y márcalo ajustable) son un solo lead con varios toques; el origen es el primero.
4. **Número oculto**: si la llamada llega sin número, no se puede deduplicar; quien atiende pide un dato de contacto y lo registra a mano. Cuantifica qué parte llega así.
5. **Origen**: la llamada guarda campaña, palabra clave si la hay y el identificador de clic si la herramienta lo captura, en campos del CRM, no en notas.
6. **Qué se sube de vuelta**: solo lo que el CRM ha cualificado, una vez por lead.

Error típico: la herramienta de llamadas crea un contacto por llamada y el CRM acaba con el mismo comprador repetido con el número escrito de tres formas.

### Paso 6. Plan de prueba

Antes de dar por bueno el esquema: llamada de prueba desde anuncio, desde web tras clic y desde web sin clic; chat con y sin datos; formulario con el mismo email que el chat. Para cada caso, qué debe aparecer en Google Ads y qué en el CRM. Revisa a las dos semanas que el número de conversiones de llamada se parece al de llamadas comerciales del registro.

## Qué entregas

1. **Veredicto** en cinco líneas: qué falla hoy, mayor riesgo de inflado, mayor riesgo de duplicado y la primera acción.
2. **Inventario y esquema de números**: tabla con punto de contacto, dónde aparece, opción elegida, número que ve el tráfico de pago y número que ve el resto.
3. **Acciones de conversión**: tabla con nombre, origen, condición, principal o secundaria, recuento, valor y qué acción actual sustituye o desactiva.
4. **Reglas de deduplicación**: lista numerada lista para pasar a quien gestiona el CRM.
5. **Plan de prueba**: tabla con caso, resultado esperado en Google Ads y en el CRM.
6. **Supuestos y pendiente de verificar**.

Entre una y dos páginas. Sin teoría general sobre atribución.

## Reglas

- No inventes duraciones, volúmenes ni tasas. Sin registro de llamadas, el umbral es un supuesto declarado.
- No afirmes que una función de Google Ads o de una herramienta existe en el país o el plan del usuario: pide que lo compruebe.
- No pongas dos acciones principales para la misma etapa.
- Nunca propongas sustituir el número principal en firmas, facturas o directorios.
- No recomiendes grabar llamadas sin decir que el aviso al llamante y su base legal los revise quien lleve protección de datos.
- Marca cada suposición como "supuesto" y di qué dato la confirmaría.
- No prometas más leads: el esquema mide mejor, no vende más.
