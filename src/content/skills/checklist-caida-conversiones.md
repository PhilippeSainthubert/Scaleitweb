---
title: "Skill para saber por qué han bajado los leads de la web"
description: "Cómo diagnosticar una caída de formularios o demos: una skill que cruza GA4, el CRM y el historial de cambios y separa el problema real del de medición."
nombre: "Diagnóstico de caída de conversiones"
tema: analitica
pubDate: 2026-12-03
necesita:
  - "Export diario de GA4 con sesiones y el evento de conversión"
  - "Export de GA4 por canal y por página de destino de dos periodos"
  - "Export del CRM de leads creados por día, con fuente y estado"
  - "Historial de despliegues y cambios con fechas"
  - "Qué conversión ha bajado, cuánto y desde cuándo"
entrega: "El diagnóstico de la caída de leads con su fecha de inicio, el embudo paso a paso con la tasa de cada escalón, el cruce entre GA4, CRM y formulario para separar caída real de problema de medición, y las hipótesis ordenadas con su comprobación."
herramientas: ["GA4", "CRM", "Formularios de la web", "Registro de despliegues", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo distingue una caída real de un problema de medición?"
    r: "Comparando lo que cuenta GA4 con lo que llega al CRM y a la bandeja del formulario en los mismos días. Si GA4 baja y el CRM no, no has perdido leads: has perdido el evento. Si el CRM baja y GA4 no, el envío ocurre y el registro no se crea."
  - p: "¿Sirve si tengo pocos leads al mes?"
    r: "Sí, pero la skill te va a decir antes que nada si la bajada cabe dentro de lo que ya oscilaba. Con volúmenes bajos compara la serie de varios meses en vez de dos puntos, y si es ruido lo dice en el veredicto en lugar de inventar una causa."
  - p: "¿Qué pasa si no tengo el historial de despliegues?"
    r: "Se puede trabajar sin él, pero pierdes la pista que más acota. Antes de empezar conviene reconstruirlo aunque sea del chat del equipo o del repositorio: la mayoría de caídas de un día para otro se explican por algo que se tocó la víspera."
  - p: "¿Me dice también cómo arreglarlo?"
    r: "Devuelve la acción que corresponde a cada hipótesis confirmada y el orden de comprobación, no un rediseño. Si lo que necesitas es mejorar un formulario que funciona bien, eso es otra tarea."
---

Esta skill diagnostica por qué han bajado los formularios, las demos o los registros de la web cruzando GA4, el CRM y el historial de cambios. Reconstruye el embudo entero, de la sesión hasta la reunión agendada, y localiza el primer escalón donde cae la tasa de paso, que es donde está el problema de verdad.

Compensa cuando alguien ve menos leads en el panel y lo siguiente que pasa es una reunión de hipótesis sin datos, con marketing mirando al tráfico, producto mirando al formulario y ventas diciendo que los leads vienen peor. Lo que devuelve no es una lista de culpables posibles: es el embudo descompuesto, la fecha de inicio cruzada con lo que se desplegó esos días y las hipótesis ordenadas por leads que explican.

## Para qué sirve

"Han bajado los leads" es una frase que puede significar seis cosas distintas, y cada una la arregla una persona diferente. Puede que haya menos tráfico y la conversión esté intacta. Puede que el evento de GA4 dejara de dispararse en el último despliegue. Puede que el formulario envíe pero el registro no llegue al CRM. Puede que se añadiera un campo obligatorio. Puede que entre el mismo volumen pero ninguno llegue a reunión. O puede que no haya caída y sea la variación normal de un mes con dos festivos.

Hecho a mano, el diagnóstico falla casi siempre por lo mismo: se mira una sola fuente, así que no hay forma de separar leads de medición; se comparan dos puntos sin mirar la serie, y en B2B con pocas conversiones eso es casi siempre ruido; y se salta la fecha exacta de inicio, que es el dato que descarta medio catálogo de causas.

Con un prompt suelto sale algo peor. El asistente recibe un CSV, confirma que el número baja y produce veinte motivos genéricos encabezados por "estacionalidad" y "cambios en el mercado", sin un número detrás, sin evidencia en contra y sin nada comprobable.

## Cómo trabaja

El orden está pensado para descartar barato antes de investigar caro.

Primero acota la caída con número y fecha, y comprueba si es ruido. Después monta el embudo completo y busca el primer escalón donde cae la tasa, no el volumen: si las sesiones bajan y todas las tasas aguantan, esto no es un problema de conversión y el trabajo pasa a ser un [diagnóstico de caída de tráfico](/skills/caida-trafico-organico).

Luego cruza GA4, el CRM y los envíos del propio formulario en los mismos días. Esa comparación es la que separa el problema real del de medición, y es la más barata de hacer. Si lo que sale es que el evento dejó de contar bien, el siguiente paso es una [auditoría de eventos de GA4](/skills/auditoria-eventos-ga4).

Con la fecha de inicio fija, la pone encima del historial de despliegues y cambios. Una caída de un día para otro casi siempre tiene al lado algo que se tocó la víspera: un campo nuevo, un captcha, el banner de consentimiento, una URL que cambió, una campaña pausada o una regla de asignación del CRM.

Al final segmenta la pérdida por canal, formulario, dispositivo y tipo de lead, y cierra con un envío de prueba de principio a fin cuando hay acceso. Media hora de probar el formulario de verdad descarta más hipótesis que dos días de tablas.

## Un ejemplo

```text
Usa la skill de diagnóstico de caída de conversiones.

Adjunto el export diario de GA4 de los últimos seis meses con
sesiones, vistas de /demo y el evento envio_formulario, el export
por fuente/medio de los dos últimos meses y el mes equivalente
anterior, y el export del CRM con contactos creados por día,
fuente original y si llegaron a reunión.

La conversión que ha bajado es la solicitud de demo: veníamos de
unas 40 al mes y en noviembre fueron 23. Cambios: el 14 de octubre
desplegamos la web nueva, a mediados de mes cambiamos el banner
de cookies y pausamos una campaña de LinkedIn la última semana.
```

Lo que devuelve es el veredicto con la fecha de inicio y el escalón roto, la tabla del embudo con la tasa de cada paso en los dos periodos, el cruce entre GA4, CRM y formulario, la línea de tiempo con los cambios encima de la curva, el reparto de la pérdida por canal y formulario, la tabla de hipótesis con evidencia a favor y en contra, el plan de comprobación en orden y lo que no se puede concluir con esos datos.

## Cuándo no usarla

Si la caída es de los últimos tres o cuatro días, espera: vas a diagnosticar datos sin consolidar. Si lo que quieres no es entender una bajada sino subir una conversión que ya funciona, el trabajo es otro y se parece más a [optimizar el formulario de captación](/skills/optimizar-formulario-captacion). Si la web casi no recibe tráfico, el ruido se come la señal y ningún método arregla eso. Y si ya sabes qué se rompió, no necesitas un diagnóstico: arréglalo y comprueba que la curva vuelve.
