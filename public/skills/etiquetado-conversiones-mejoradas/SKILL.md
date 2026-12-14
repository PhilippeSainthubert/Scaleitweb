---
name: etiquetado-conversiones-mejoradas
description: Revisa el etiquetado de una web B2B, el gestor de consentimiento y los campos que recogen los formularios para preparar las conversiones mejoradas de clientes potenciales de Google Ads, y localiza dónde se pierden conversiones por cookies rechazadas, bloqueadores, formularios incrustados o identificadores que no llegan al CRM. Entrega el diagnóstico de fugas, el mapa de campos del formulario a la etiqueta y al CRM, el plan de implantación y el checklist de validación. Úsala cuando pidan cómo configurar conversiones mejoradas en Google Ads, conversiones mejoradas para leads, por qué Google Ads cuenta menos leads que el CRM, cómo afecta el modo de consentimiento a las conversiones o qué datos enviar con hash desde el formulario.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/etiquetado-conversiones-mejoradas
---

# Conversiones mejoradas y consentimiento

Esta skill entrega el diagnóstico de fugas de medición y el plan para implantar las conversiones mejoradas de clientes potenciales: qué dato se captura en cada formulario, cómo viaja hasta la etiqueta y el CRM, qué respeta el consentimiento y cómo validarlo. No publica nada en Google Tag Manager, no sube conversiones y no valora si el banner cumple la ley.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar.

Obligatorio:

1. Lista de formularios que generan leads, con su URL y cómo están hechos: HTML propio, CMS, herramienta externa incrustada o formulario del CRM.
2. Cómo se mide hoy la conversión: etiqueta de Google Ads desde GTM, desde el código, importada desde GA4 o subida desde el CRM. Si hay GTM, el export JSON de la versión publicada.
3. Qué gestor de consentimiento usa la web y si está conectado al modo de consentimiento de Google. Si se puede, una captura o descripción del banner y de lo que pasa al rechazar.
4. Campos que recoge cada formulario (email, teléfono, nombre, empresa) y cuáles son obligatorios.
5. Export del CRM de los leads de los últimos 90 días con fecha, origen o UTM, si guarda el identificador de clic de Google y en qué campo.
6. Las conversiones registradas en Google Ads en ese mismo periodo, por día o por semana.

Opcional y muy útil: tasa de aceptación del banner que dé el propio gestor de consentimiento, si la web es de una sola página o cambia de URL al enviar, y si hay etiquetado desde servidor.

Si falta el export del CRM, sigue con los pasos 1 a 4 pero no estimes fugas: sin una fuente independiente no hay con qué comparar. Si falta el JSON de GTM, trabaja con lo que describa el usuario y marca cada hallazgo de etiquetado como "pendiente de verificar en vista previa".

## Proceso

### Paso 1. Qué tipo de conversiones mejoradas toca

Hay dos variantes y se confunden a menudo:

- **Para web:** la etiqueta de conversión envía, junto al envío del formulario, el email o el teléfono normalizado y con hash. Mejora la atribución del propio evento web.
- **Para clientes potenciales:** se captura el dato con hash al enviar el formulario y después se sube desde el CRM la etapa que interesa (lead cualificado, oportunidad), casando por ese dato en lugar de por el identificador de clic.

En B2B con ciclo largo, la que suele aportar es la de clientes potenciales, porque permite pujar por calidad sin depender de que el identificador de clic sobreviva. Si la empresa no va a subir nada desde el CRM, dilo: la variante de clientes potenciales sin subida posterior no aporta nada. Qué etapa subir y con qué valor lo decide un mapa de conversiones offline; aquí solo se deja lista la captura.

### Paso 2. Inventario de formularios

Para cada formulario, comprueba:

- **Si la etiqueta puede leer el campo.** Un formulario incrustado en un iframe de otro dominio no deja que GTM lea el email desde la página. Hace falta que la herramienta del formulario emita un evento con el dato o que la captura se haga en otro punto.
- **Cuándo dispara la conversión.** Por envío confirmado, no por clic en el botón. Si dispara en la página de gracias, comprueba si el email sigue disponible ahí; normalmente no lo está sin pasarlo por la capa de datos.
- **Si el email es obligatorio.** Con email opcional, la cobertura de la captura baja y hay que contarlo.
- **Duplicados.** Si el mismo envío dispara dos etiquetas de conversión, arréglalo antes de añadir datos de usuario: mejorar una conversión duplicada solo duplica mejor.

Error típico: dar por hecho que la detección automática de campos funciona en todos los formularios. Prefiere leer el dato desde la capa de datos o desde un selector definido, y valida cada formulario por separado.

### Paso 3. Datos que se envían y cómo

- **Campos:** email como prioridad; teléfono, nombre y dirección solo si el formulario los pide de verdad. No añadas campos al formulario para ganar coincidencias sin medir lo que cuesta en conversión.
- **Normalización:** minúsculas, sin espacios al principio ni al final, teléfono en formato internacional. Comprueba en la documentación oficial de Google Ads las reglas vigentes de normalización y de hash antes de cerrar la especificación; no las des por buenas de memoria.
- **Hash:** si GTM o la etiqueta de Google hacen el hash, no se manda ya cifrado; si lo hace el servidor o el CRM, tiene que seguir exactamente el formato que pide la plataforma. Un hash hecho dos veces no casa con nada.
- **Mismo dato en los dos lados:** el email que la etiqueta captura al enviar y el que el CRM usa al subir deben salir del mismo campo y normalizarse igual. Si el comercial corrige el email en el CRM, la coincidencia se pierde.
- **Condiciones de datos de clientes:** confirma que el responsable de la cuenta ha aceptado las condiciones que exige Google para usar datos facilitados por usuarios y que la política de privacidad de la web lo contempla.

### Paso 4. Consentimiento

Revisa en el JSON y en la web, sin aceptar cookies:

- Que el estado por defecto del consentimiento se establece antes de que cargue ninguna etiqueta de Google, y que se actualiza cuando el usuario decide.
- Que se envían las cuatro señales del modo de consentimiento (almacenamiento de anuncios, de analítica, datos de usuario para anuncios y personalización). Si falta la de datos de usuario, los datos con hash pueden no usarse aunque se envíen.
- Que la etiqueta de conversión no está bloqueada por un disparador de excepción del propio gestor que la apaga del todo cuando hay rechazo, si lo que se quiere es el modo avanzado.
- Que ninguna etiqueta de terceros manda datos personales antes del consentimiento.

Distingue modo básico (no carga nada sin aceptar) y avanzado (envía señales sin cookies). Cuál usar es una decisión legal y de negocio, no de la skill: describe lo que implica cada uno para la medición y deja la decisión al responsable de privacidad.

### Paso 5. Estimar las fugas

Compara, por semana, los leads de pago según el CRM con las conversiones de Google Ads. Luego separa la diferencia por causas, de mayor a menor peso probable:

1. **Cookies rechazadas:** si el gestor da tasa de rechazo, úsala como orden de magnitud. Si no la da, no la inventes.
2. **Identificador de clic perdido:** porcentaje de leads de pago en el CRM sin identificador guardado. Revisa redirecciones que quitan parámetros, formularios en otro dominio y fusiones de registros.
3. **Formularios no medidos o incrustados** del paso 2.
4. **Bloqueadores y navegadores restrictivos:** no se miden directamente. Infiérelo solo como residuo, y márcalo como estimación.
5. **Desfase de fechas y zona horaria** entre CRM y plataforma, que no es fuga real.

Criterio de trabajo, no regla de la plataforma: si la diferencia es estable de semana a semana, es estructural (consentimiento, bloqueo); si aparece de golpe, es una rotura técnica y se investiga primero.

### Paso 6. Plan y validación

Ordena las acciones: arreglar duplicados y disparadores, después consentimiento, después captura del dato, después la acción de conversión y por último la subida desde el CRM. Cada acción con responsable (quien publica en GTM, desarrollo, quien gestiona la cuenta, quien administra el CRM).

Validación: vista previa de GTM en cada formulario con consentimiento aceptado y rechazado, comprobar que el dato viaja normalizado y que no aparece en claro en ninguna petición a terceros, y revisar el diagnóstico de la acción de conversión en Google Ads unos días después de publicar.

## Qué entregas

1. **Veredicto** en cinco líneas: variante recomendada, si la web está lista, bloqueo principal, mayor fuga detectada y siguiente paso.
2. **Tabla de formularios**: URL, tecnología, cuándo dispara, puede leer el email sí o no, email obligatorio, problema, arreglo.
3. **Mapa de campos**: campo del formulario, cómo lo lee la etiqueta, normalización, quién hace el hash, campo del CRM equivalente.
4. **Tabla de consentimiento**: comprobación, estado (correcto, fallo, sin verificar), evidencia, arreglo.
5. **Tabla de fugas**: causa, cómo se ha estimado, magnitud o "no medible", confianza (alta, media, baja).
6. **Plan por fases** con responsable y checklist de validación.
7. **Supuestos y pendiente de verificar.**

Longitud orientativa: lo que quepa en dos o tres pantallas. Sin teoría general del modo de consentimiento.

## Reglas

- No inventes tasas de aceptación, porcentajes de coincidencia ni recuperación de conversiones. Si no están en los datos, la celda dice "sin dato".
- No cites nombres de menús, límites ni formatos de Google Ads de memoria: indica qué comprobar en la documentación oficial.
- No prometas que las conversiones mejoradas subirán el volumen o bajarán el CPA. Mejoran la coincidencia; el efecto en la puja depende de la cuenta.
- No des opinión legal sobre el banner ni recomiendes saltarse un rechazo de cookies.
- No propongas mandar email o teléfono en claro a ninguna plataforma.
- Marca cada hallazgo como "visto en el JSON", "visto en la web" o "supuesto". Lo que no se pudo probar va a pendiente de verificar.
