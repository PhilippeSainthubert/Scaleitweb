---
name: checklist-caida-conversiones
description: Diagnostica una caída de leads de la web (formularios enviados, demos solicitadas, registros) cruzando GA4, el CRM y el historial de cambios y despliegues. Reconstruye el embudo paso a paso para localizar en qué escalón se rompe, separa el problema real del problema de medición comparando lo que cuenta GA4 con lo que llega al CRM y a la bandeja del formulario, y cruza la fecha de inicio con lo que se tocó en la web, en el formulario, en el consentimiento, en las campañas y en el CRM. Devuelve hipótesis ordenadas por leads que explican, cada una con su evidencia, su comprobación y su acción. Úsala cuando pidan saber por qué han bajado los leads de la web, por qué llegan menos formularios o menos peticiones de demo, diagnosticar una caída de conversiones en GA4 o averiguar si la bajada es real o es un problema de medición.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/checklist-caida-conversiones
---

# Diagnóstico de caída de conversiones

Esta skill entrega el diagnóstico de una caída de formularios o demos: en qué paso del embudo se rompe, si es un problema real o de medición, qué cambio la explica y qué hay que comprobar para cerrarlo. No modifica la web, no toca el CRM y no promete recuperar nada.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Qué conversión ha bajado y desde cuándo**, con el número que vio el usuario y de dónde lo sacó.
2. **Export de GA4 por día** de los últimos meses: sesiones, usuarios y el evento de conversión que importa (envío de formulario, solicitud de demo, registro). Mejor si incluye el paso previo: vistas de la página del formulario o inicios de formulario.
3. **Export de GA4 por canal o fuente/medio** y por página de destino, de los dos periodos a comparar.
4. **Export del CRM**: contactos o leads creados por día, con fuente original y, si existe, el estado al que llegaron (contactado, reunión agendada, oportunidad).
5. **Historial de cambios con fechas**: despliegues, rediseños, cambios en el formulario o en sus campos, captcha o antispam, banner de consentimiento, etiquetado, cambios de URL, pausas o recortes de campañas, cambios en workflows del CRM, en el mapeo de campos o en el reparto de leads.

Opcional y muy útil: el mismo periodo del año anterior, los envíos que llegan por email o al backend del formulario, el export por dispositivo y país, y acceso a la web para enviar un formulario de prueba.

Si no hay datos del CRM, dilo en la primera línea: con GA4 solo puedes diagnosticar hasta el envío, no si el lead llegó. Si no hay historial de cambios, pídelo igualmente: es el dato que más acota y casi siempre existe en algún sitio, aunque sea el chat del equipo.

## Proceso

### Paso 1. Escribe la caída con número y fecha

Antes de buscar causas, deja la caída en una frase: qué conversión, cuántas antes y cuántas ahora, en qué periodos y comparada contra qué.

- Comprueba hasta qué día hay datos completos en cada fuente. Una caída que solo afecta a los últimos dos o tres días suele ser reporte incompleto.
- Los dos periodos tienen que medir lo mismo: misma longitud y reparto parecido de días laborables. En B2B los leads se concentran de lunes a jueves, así que un puente mueve el mes.
- **Si el volumen es bajo, no compares dos puntos.** Con pocas conversiones por semana, la variación normal es enorme. Mira la media móvil de 28 días y la serie de varios meses antes de declarar una caída. Si la bajada cabe dentro de lo que ya oscilaba antes, el resultado es "esto es ruido" y es una respuesta válida.

Error típico: diagnosticar durante dos semanas una caída que era el reparto de festivos.

### Paso 2. Reconstruye el embudo y localiza el escalón roto

Monta la cadena completa con los dos periodos, en números absolutos y en tasa de paso:

sesiones → vistas de la página con formulario → inicios de formulario → envíos en GA4 → leads creados en el CRM → leads válidos → reuniones o demos agendadas.

Calcula la variación de cada paso y la tasa de conversión entre pasos consecutivos. La regla es simple: **el primer escalón donde cae la tasa, y no solo el volumen, es donde está el problema.**

- Caen las sesiones y todas las tasas se mantienen: no tienes un problema de conversión, tienes uno de tráfico. Dilo claramente y para aquí, es otro diagnóstico.
- Se mantienen las sesiones y cae de vistas a inicios: la página o la oferta.
- Se mantienen los inicios y caen los envíos: el formulario. Validaciones, campos nuevos, errores, captcha.
- Se mantienen los envíos y caen los leads del CRM: integración, no marketing.
- Se mantienen los leads y caen las demos: calidad del lead o seguimiento comercial.

Si falta algún paso porque no está medido, anótalo como hueco del embudo: es un hallazgo, no un impedimento.

### Paso 3. Descarta medición antes que negocio

Cruza las tres fuentes en los mismos días: envíos en GA4, leads creados en el CRM y envíos que llegan por email o al backend del formulario.

- **GA4 baja y el CRM no**: no has perdido leads, has perdido la medición. Mira si el evento dejó de dispararse tras un despliegue, si cambió la URL de la página de gracias, si cambió el banner de consentimiento o el porcentaje de aceptación, si el formulario se incrustó de otra forma o si hay bloqueadores.
- **El CRM baja y GA4 no**: el envío ocurre y el registro no se crea. Integración rota, mapeo de campos, un workflow nuevo, una deduplicación que colapsa registros o un filtro que los manda a otro sitio.
- **Las dos bajan en proporción parecida**: la caída es real, sigue.

Las fuentes nunca cuadran exactamente, porque no miden lo mismo. Lo que importa es la dirección, no el nivel.

### Paso 4. Cruza la fecha de inicio con el historial de cambios

Pon la curva diaria y el registro de cambios en la misma línea de tiempo.

- **Caída de un día para otro**: busca qué se desplegó ese día o el anterior. Es la pista más fuerte que vas a tener.
- **Escalón que baja y se queda plano**: cambio estructural. Formulario nuevo, campos añadidos, URL cambiada, campaña apagada.
- **Bajada lenta de semanas**: competencia, oferta que se gasta, listas que se agotan, estacionalidad. No hay un culpable, hay un proceso.

Candidatos que explican caídas de golpe y conviene revisar siempre: un campo obligatorio nuevo, un captcha activado, un cambio en el consentimiento, una migración de URLs sin redirección, el formulario que devuelve error en móvil, una campaña pausada y un cambio en la regla de asignación del CRM.

Ojo con el caso inverso: si se activó un filtro antispam y los leads basura dejaron de entrar, la cifra baja y el negocio mejora. Compruébalo mirando leads válidos, no totales.

### Paso 5. Segmenta para saber si es todo o es una parte

Reparte la pérdida de conversiones y ordénala por cuánto aporta al total:

- **Por canal y fuente**: si la pérdida está en un solo canal, el problema es de ese canal, no de la web. Si está repartida, mira la web.
- **Por página o formulario**: si el 70% o más de la pérdida cabe en uno o dos formularios, ve directo ahí.
- **Por dispositivo y navegador**: solo en móvil apunta a maquetación o a un campo que no se puede completar.
- **Por país e idioma**, si vendes en varios.
- **Por tipo de lead**: separa marca de no marca y leads de alta intención (demo, precios) de los de descarga. Perder 200 descargas y perder 8 demos no es la misma caída.

### Paso 6. Prueba el formulario de verdad

Si tienes acceso, haz un envío de prueba completo y sigue el rastro: ¿se envía?, ¿aparece el mensaje de confirmación?, ¿se dispara el evento?, ¿llega el email?, ¿se crea el registro en el CRM con los campos y la fuente bien?

Hazlo en móvil y rechazando las cookies. Media hora de esto cierra más hipótesis que dos días de tablas. Si no tienes acceso, deja la prueba escrita como tarea, paso a paso, para quien sí lo tenga.

### Paso 7. Ordena las hipótesis

Cada hipótesis lleva seis cosas: qué afirma en una frase, la evidencia a favor con números, la evidencia en contra, la confianza (alta, media o baja), la comprobación que la cierra y qué se hace si se confirma.

La evidencia en contra no es opcional. Ordena por conversiones que explica cada una y, a igualdad, por lo barato que sea comprobarla. Si una sola hipótesis explica el 100% de la pérdida, desconfía y vuelve al paso 5: lo normal es que se sumen dos o tres.

## Qué entregas

1. **Veredicto** en cinco líneas: conversión afectada, caída en absoluto y en porcentaje, fecha de inicio, escalón del embudo donde se rompe y si es real, de medición o ruido.
2. **Tabla del embudo**: paso, periodo A, periodo B, variación absoluta, variación porcentual y tasa de paso en cada periodo.
3. **Cruce de fuentes**: GA4, CRM y formulario por día o por semana, con la diferencia entre ellas.
4. **Línea de tiempo**: curva diaria con la fecha de inicio marcada y los cambios registrados en esos días.
5. **Reparto de la pérdida**: por canal, por formulario o página y por dispositivo, con el porcentaje que aporta cada uno.
6. **Tabla de hipótesis**: hipótesis, conversiones que explica, evidencia a favor, evidencia en contra, confianza, comprobación y acción.
7. **Plan de comprobación** en orden, con quién lo hace y qué dato decide.
8. **Lo que no se puede saber** con estos datos, y qué export, acceso o medición lo resolvería.

## Reglas

- No inventes sesiones, conversiones, leads ni tasas. Si un número no está en los exports, no aparece en el informe.
- No inventes nombres de informes, menús, campos ni límites de GA4 o del CRM. Describe lo que el usuario exporta o pega y, si algo depende de la herramienta, pide que lo compruebe él.
- Marca con "[supuesto]" toda conclusión que no salga de los datos, incluido lo que te hayan contado de palabra.
- No declares una caída real sin haber cruzado al menos dos fuentes. Muchas caídas urgentes son de medición.
- No confundas caída de tráfico con caída de conversión. Si las tasas aguantan, dilo y no sigas buscando culpables en el formulario.
- Si el volumen es bajo, dilo en el veredicto y no presentes como diagnóstico lo que es variación normal. Tampoco cierres con "será estacionalidad" sin la fecha y el patrón delante.
- No prometas recuperación, plazos ni cuántos leads vuelven. Di qué se comprueba, qué se hace y cuándo se podrá leer el resultado.
