---
name: plan-medicion-conversion
description: Recorre la estructura de un sitio web por plantillas y encuentra cada punto donde alguien puede convertir, incluidos los que se completan en herramientas o dominios externos. Decide qué es conversión principal y qué es secundaria según los objetivos de negocio, elige para cada una el método más fiable para detectar que se completó de verdad, marca su fiabilidad y define el panel mínimo para leerlas. No nombra eventos, no define parámetros ni escribe la configuración de Tag Manager: eso sale de un plan de medición completo. Úsala cuando pidan qué conversiones medir en una web, cómo saber si un formulario o una reserva se completó de verdad, conversiones principales y secundarias, por qué no fiarse del número de conversiones o un panel mínimo de conversiones.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-medicion-conversion
---

# Plan de medición de conversiones web

Esta skill entrega el inventario de puntos de conversión de un sitio por plantilla, su jerarquía, el método para detectar que cada uno se completó de verdad y el panel mínimo para leerlos. No configura GA4 ni publica nada en Google Tag Manager. Tampoco nombra eventos, define parámetros, escribe la especificación del contenedor ni el plan de validación, ni hace la unión con el CRM, la atribución o el envío de conversiones a plataformas de anuncios: eso pertenece al plan de medición completo del funnel, y esta skill le pasa su tabla como entrada.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Mapa del sitio**: el sitemap, un export de URLs de un crawler o una lista de secciones con sus plantillas (home, servicio, precios, blog, caso, landing de campaña).
2. **Objetivos de negocio**, en una o dos frases: qué tiene que pasar para que la web haya cumplido (reuniones, solicitudes de presupuesto, altas de prueba, llamadas).
3. **Acciones posibles en el sitio**: formularios, calendarios de reserva, teléfono, email, chat, WhatsApp, descargas, registro o login. Para cada una, qué herramienta la gestiona (formulario nativo del CMS, herramienta externa incrustada, calendario externo).
4. **Qué hay montado**: GA4 y Google Tag Manager sí o no, y quién puede publicar en el contenedor.

Opcional y muy útil: la lista de eventos que GA4 recoge hoy, cuáles están marcados como evento clave, las URLs de las páginas de gracias y capturas o HTML de los formularios.

Si no hay mapa del sitio, trabaja con las secciones que te describan y marca el inventario como incompleto. Si no hay objetivos, no decidas tú la jerarquía: propón una marcada como "[supuesto]" y pide confirmación en el resumen.

## Proceso

### Paso 1. Agrupa el sitio por plantillas, no por URLs

Un sitio de 400 URLs suele tener entre cinco y quince plantillas. Agrupa las URLs por patrón de ruta y por función, y trabaja sobre la plantilla: un formulario que aparece en todas las páginas de servicio es un único punto de conversión, y lo que interesa es poder saber después desde qué plantilla se completó.

Señala las páginas que rompen el patrón: landings de campaña con formulario propio, páginas antiguas con formularios que ya nadie revisa, subdominios o dominios externos donde ocurre parte del proceso (calendario, tienda, área de clientes). Los dominios externos son el error más común: la reserva se confirma fuera y GA4 no la ve.

### Paso 2. Inventaría cada punto de conversión

Por plantilla, lista cada acción con la que un visitante se acerca a una venta. Para cada una anota dónde aparece, qué herramienta la gestiona y qué pasa justo después: página de gracias, mensaje en la misma página, redirección a otro dominio, apertura de una app (teléfono, email, WhatsApp).

Si el usuario no sabe qué pasa tras enviar, pídele que lo pruebe una vez y te lo cuente. Sin eso no se puede elegir método de detección.

### Paso 3. Separa conversiones principales y secundarias

Clasifica cada acción con este filtro:

- **Principal**: alguien ha pedido hablar con la empresa o empezar a usar el producto, y eso genera trabajo comercial. Solicitud de contacto o presupuesto, reunión reservada, alta en prueba. En B2B suelen ser dos o tres. Estas se marcan como evento clave.
- **Secundaria**: señal de interés que no genera trabajo comercial por sí sola. Descarga con formulario, suscripción a newsletter, clic en teléfono o email, inicio de formulario, visita a precios. Se miden, sirven para audiencias y diagnóstico, y no se marcan como evento clave.
- **Fuera**: interacciones que no responden a ningún objetivo (scroll, clics en el menú, vídeos decorativos). Se descartan por escrito.

Los clics en teléfono o email son secundarios: miden la intención, no la llamada ni el correo. Si alguien pide marcar una secundaria como evento clave, explica qué pasa: el total de conversiones sube y la tasa deja de ser comparable con la anterior.

### Paso 4. Elige cómo se detecta el éxito real

Es el paso que decide si los datos sirven. Para cada conversión principal, elige el método más fiable que permita la web, en este orden:

1. **Señal enviada por la web al dataLayer** cuando el servidor confirma el envío. Es el más fiable y necesita desarrollo.
2. **Mensaje de confirmación de la herramienta externa**. Algunos formularios y calendarios incrustados avisan a la página cuando se completan; que el usuario lo compruebe en la documentación de esa herramienta.
3. **Página de gracias propia**, solo si no se puede abrir sin enviar el formulario y no está indexada.
4. **Aparición del mensaje de éxito** en la misma página, con un elemento que solo exista tras un envío correcto.
5. **Envío del formulario detectado por Google Tag Manager** o por la medición mejorada de GA4: aceptable para secundarias, arriesgado para principales, porque puede contar envíos con errores o no ver formularios hechos con JavaScript.

El clic en el botón de enviar nunca vale como conversión principal: cuenta intentos, no envíos. Si el único método posible es débil, se usa igualmente pero se marca como "fiabilidad baja" en la tabla.

Para cada método, deja escrita la comprobación que lo sostiene: qué señal tiene que aparecer tras un envío correcto y que no aparezca tras un envío con un campo mal. Si no se puede comprobar así, la fiabilidad no pasa de media.

### Paso 5. Panel mínimo

Define un panel de una pantalla, no un informe. Contenido:

- Conversiones principales por semana, con la misma semana del periodo anterior.
- Tasa de conversión principal por plantilla de página de entrada.
- Conversiones principales por canal.
- Secundarias en una tabla aparte, nunca sumadas a las principales.
- Un control de calidad: conversiones a las que les falta el dato de plantilla o de herramienta, o que llegan como "(not set)".

Indica dónde montarlo (informes de GA4, exploraciones o una herramienta de paneles que ya usen) y qué filtro de tráfico interno hace falta antes de leerlo.

## Qué entregas

1. **Resumen** en cinco líneas: plantillas detectadas, puntos de conversión, cuántas principales, cuántas secundarias y los riesgos de medición más graves.
2. **Inventario por plantilla**: plantilla, URLs de ejemplo, punto de conversión, herramienta, qué pasa tras completar.
3. **Tabla de conversiones**: acción, jerarquía (principal, secundaria, fuera), método de detección, comprobación del método, fiabilidad (alta, media, baja), evento clave sí o no.
4. **Panel mínimo**: bloques, métrica, dimensión, comparación y filtro.
5. **Descartado, supuestos y pendiente de verificar**, con el motivo en una línea.

## Reglas

- No inventes tráfico, tasas de conversión ni volúmenes: el plan define qué se mide, no cuánto da.
- No inventes nombres de menús, límites ni funciones de GA4, Google Tag Manager o herramientas de formularios. Describe lo que el usuario ve o prueba y pide que lo compruebe.
- Marca con "[supuesto]" todo lo deducido del sitio y no confirmado por el usuario.
- No marques como evento clave una conversión secundaria sin dejar escrito qué se pierde.
- No propongas enviar datos personales a GA4: ni email, ni teléfono, ni nombre, ni en la medición ni en URLs.
- No des un método de detección por bueno sin su comprobación escrita.
- No prometas que con este plan subirán las conversiones: solo se podrán contar bien.
