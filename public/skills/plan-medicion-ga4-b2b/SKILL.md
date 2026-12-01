---
name: plan-medicion-ga4-b2b
description: Convierte la descripción de un funnel B2B, un sitio web y unos objetivos comerciales en un plan de medición de GA4 listo para implementar. Traduce cada objetivo en la pregunta de negocio que tiene que responder, define la lista de eventos con su nomenclatura, los parámetros y dimensiones personalizadas que hacen falta, cuáles se marcan como evento clave, el identificador que une GA4 con el CRM y quién implementa cada cosa en el dataLayer y en Google Tag Manager, con su orden de prioridad y su plan de validación. Úsala cuando pidan un plan de medición de GA4, una plantilla de plan de medición, un plan de tracking, qué eventos medir en una web B2B, cómo nombrar los eventos de GA4 o qué marcar como conversión.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-medicion-ga4-b2b
---

# Plan de medición GA4 para B2B

Esta skill entrega el documento que un implementador puede ejecutar sin hacer preguntas: qué eventos se miden, con qué parámetros, cuáles son clave, quién monta cada pieza y cómo se valida. No configura GA4 ni publica contenedores de Google Tag Manager.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Qué vende la empresa, a quién y cómo se cierra la venta.** Si el ciclo es largo y entra un comercial, dilo: cambia dónde acaba GA4.
2. **El funnel en texto**, con el nombre interno de cada etapa (visita, lead, lead cualificado, oportunidad, cliente).
3. **El sitio**: dominio, tipos de página y cada acción posible (formularios, calendario de reuniones, chat, descargas, login).
4. **Tres a cinco preguntas de negocio** que hoy no se pueden responder con datos.
5. **Qué hay montado ya**: GA4, Google Tag Manager, CRM y quién tiene permiso para publicar.

Opcional y muy útil: los eventos que GA4 recoge hoy, las dimensiones personalizadas ya registradas, las etiquetas de Google Tag Manager, el gestor de consentimiento y las etapas del CRM.

Si no te dicen qué se recoge hoy, avisa: el plan saldrá como si no hubiera nada montado y habrá que cruzarlo con la propiedad real antes de tocar nada.

## Proceso

### Paso 1. De objetivo comercial a pregunta y a decisión

Para cada objetivo, escribe en una línea la pregunta de negocio, el dato que la responde y la decisión que cambia. Así: "¿qué contenido trae leads que acaban en oportunidad?", se responde con la fuente y la última página vista antes del formulario, y decide dónde va el presupuesto de contenidos.

Si no eres capaz de escribir la decisión, el dato no entra: ese filtro evita el plan de 60 eventos del que nadie mira 55. Los descartados van a una sección aparte con su motivo. "Medirlo todo" no es un objetivo.

### Paso 2. Marca la frontera entre GA4 y el CRM

En B2B, GA4 ve hasta que alguien deja sus datos. Si el lead era bueno y por cuánto firmó vive en el CRM. Divide el funnel en tres tramos:

- **Tramo GA4**: desde la primera visita hasta el envío del formulario o la reserva de reunión.
- **Tramo frontera**: el envío en sí, donde se captura el identificador que unirá los dos mundos.
- **Tramo CRM**: cualificación, oportunidad, cierre e importe.

Medir el tramo CRM dentro de GA4 exige devolver el dato: eso es un proyecto aparte, y en el plan va como dependencia.

### Paso 3. Inventaria lo que ya se recoge

GA4 registra algunos eventos sin que nadie haga nada, y la medición mejorada puede añadir otros. No des por hecho cuáles están activos: pide el listado de eventos de los últimos 30 días.

Clasifica cada evento existente en: se queda, hay que renombrarlo, hay que dejar de enviarlo, o está roto (se dispara donde no debe, o nunca). Lo que ya funciona no se reimplementa.

### Paso 4. Define los eventos y cómo se llaman

Un evento por acción que signifique algo para el negocio. Para cada uno fija el nombre, qué significa, dónde y cuándo se dispara y a qué etapa pertenece.

El nombre va en minúsculas, con guion bajo, en un solo idioma y con la misma forma para todos (`form_submit`, `demo_request`, `pricing_view`). La definición tiene que permitir decir sí o no: "envío correcto del formulario de contacto, confirmado por el servidor", no "alguien pide información".

- No crees un evento por cada formulario ni metas información variable en el nombre: un `form_submit` con un parámetro que identifique el formulario rinde más.
- Comprueba en la documentación oficial de GA4 que el nombre no choca con uno reservado con otro significado. Si no puedes, márcalo para verificar.
- Separa micro eventos (scroll, vídeo, descarga) de los de intención real. Los primeros solo entran si una pregunta del paso 1 los necesita.

### Paso 5. Parámetros y dimensiones personalizadas

Para cada evento, lista los parámetros con sus valores posibles y para qué se van a usar. Un parámetro que no aparece en ningún informe ni en ninguna segmentación no entra. Los que suelen pagar la implementación en B2B: identificador del formulario, tipo de página, tema del contenido y resultado del envío.

Un parámetro personalizado no se ve en los informes hasta que se registra como dimensión personalizada, y el número disponible está limitado: que comprueben cuántas quedan libres. A GA4 no se mandan datos personales, ni en parámetros ni en URLs: si hace falta identificar a una persona, se usa un identificador propio y anónimo.

### Paso 6. Elige qué es evento clave

Marca como evento clave (en la interfaz puede aparecer como conversión) solo lo que corresponde a una etapa real del funnel con valor comercial. En B2B suelen ser dos o tres.

El filtro: si alguien hace eso, ¿entra en el CRM o lo toca un comercial? Si no, no es evento clave. Si el volumen es muy bajo para optimizar campañas, propón un evento intermedio como señal, sin venderlo como objetivo de negocio.

Marcar como conversión una descarga o la visita a precios infla el número y rompe las comparaciones: si lo piden igual, deja escrito qué se pierde. Di qué eventos clave se importan a las plataformas de anuncios.

### Paso 7. Identificador para unir GA4 y el CRM

Define cómo se reconoce al mismo lead en los dos sistemas:

- Qué campos ocultos recoge el formulario y pasa al CRM: identificador de sesión o de cliente, parámetros de campaña y los identificadores de clic de los anuncios.
- Dónde se guardan en el CRM y quién crea esas propiedades.
- Qué pasa con el consentimiento: si alguien rechaza las cookies, parte de esto no existe, y el plan dice qué deja de medirse en vez de fingir que los números están completos.

### Paso 8. Reparte el trabajo y ponle orden

Asigna un responsable por evento, sin mezclar papeles:

- **Desarrollo**: lo que necesita que la web empuje datos al dataLayer (envíos confirmados por servidor, datos del usuario logueado).
- **Google Tag Manager**: lo que se resuelve con un disparador sobre elementos visibles o eventos existentes.
- **CRM o sistemas**: propiedades nuevas, mapeo y devolución de datos.

Di siempre quién publica en el contenedor: publicar es el paso que rompe cosas en producción.

Ordena en tres fases: lo que responde las preguntas del paso 1 sin tocar código, lo que necesita desarrollo y lo que depende del CRM. Para cada evento, prioridad de 1 a 3 y esfuerzo alto, medio o bajo. Las fechas no las pones tú.

### Paso 9. Validación antes de dar nada por bueno

Escribe la comprobación evento a evento: cómo se verifica en el modo de vista previa y en el depurador de GA4, en qué página se prueba, qué parámetros tienen que llegar y qué resultado se considera correcto.

Añade las trampas que hay que buscar a propósito: un evento que se dispara dos veces en el mismo envío, uno que salta al hacer clic aunque el formulario devuelva error, tráfico interno, páginas de gracias accesibles por enlace directo y bots.

Cierra diciendo dónde vive el documento y quién lo actualiza: ningún evento nuevo se implementa sin añadir antes su fila.

## Qué entregas

1. **Resumen** en cinco líneas: qué objetivos se podrán responder, dónde acaba GA4, cuántos eventos y cuántos son clave.
2. **Tabla de preguntas de negocio**: pregunta, dato que la responde, decisión que cambia, eventos que la alimentan.
3. **Mapa del funnel**: una fila por etapa, con el nombre interno, qué la marca en el sitio y si es medible en GA4, en el CRM o en los dos.
4. **Tabla de eventos**: nombre, qué significa, dónde se dispara, etapa, parámetros, evento clave, estado (existe, renombrar, nuevo), responsable, prioridad, esfuerzo.
5. **Tabla de parámetros**: parámetro, eventos en los que viaja, valores posibles y si necesita dimensión personalizada.
6. **Eventos clave**: definición exacta de cada uno y si se importa a plataformas de anuncios.
7. **Unión con el CRM**: campos ocultos, propiedades necesarias y qué se pierde sin consentimiento.
8. **Implementación en tres fases**, con responsable de cada bloque y quién publica.
9. **Plan de validación**: comprobación por evento y trampas a revisar.
10. **Fuera del plan, supuestos y pendiente de verificar**, con el motivo en una línea.

## Reglas

- No inventes datos de tráfico, volúmenes ni tasas de conversión. El plan define qué se mide, no cuánto da.
- No inventes nombres de menús, informes ni límites de GA4 o de Google Tag Manager. Describe lo que el usuario exporta, ve o pega, y pide que lo compruebe antes de implementar.
- Marca con "[supuesto]" todo lo que salga de deducir el sitio o el funnel y no de lo que te hayan dicho.
- No propongas enviar datos personales a GA4, ni en parámetros ni en URLs.
- No marques como evento clave nada que no corresponda a una etapa con valor comercial sin explicar qué se pierde.
- No des por implementado nada que no esté validado. Un evento sin comprobación no existe.
- No pongas fechas de entrega ni promesas de resultados. Pon prioridad, esfuerzo y responsable.
- Si falta el funnel, los objetivos o el inventario de lo que ya se recoge, dilo en el resumen, no al final.
