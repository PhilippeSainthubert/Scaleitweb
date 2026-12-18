---
title: "Scripts y reglas automáticas de Google Ads: skill de alertas"
description: "Skill que diseña las reglas automáticas y el script de alertas de tu Google Ads para avisar de caídas de conversión, rechazos, gasto disparado y webs caídas."
nombre: "Alertas y reglas automáticas de control"
tema: google-ads
pubDate: 2026-12-18
necesita:
  - "Los fallos que ya han pasado o más preocupan"
  - "Export diario por campaña de 60 a 90 días con coste y conversiones"
  - "Qué conversión cuenta y cuánto tarda en llegar"
  - "Presupuesto y estrategia de puja de cada campaña"
  - "Quién recibe los avisos y en qué horario puede actuar"
  - "Opcional: URLs finales activas y reglas o scripts que ya existan"
entrega: "Un mapa de fallos priorizado, las reglas automáticas y los umbrales sacados de tu histórico, un script de alertas por correo listo para pegar y su plan de pruebas."
herramientas: ["Google Ads", "Scripts de Google Ads", "Reglas automáticas", "Correo"]
preguntas:
  - p: "¿Qué diferencia hay entre una regla automática y un script en Google Ads?"
    r: "Una regla compara una métrica de una entidad con un valor fijo y ejecuta una acción, sin código. Un script es código que puede comparar con el histórico, revisar URLs o el estado de los anuncios y mandar un correo con detalle. La skill usa reglas para lo simple y el script para lo demás."
  - p: "¿El script toca mis campañas?"
    r: "No. Por defecto es de solo lectura y arranca en modo prueba, que solo escribe en el registro. Si quieres que pause algo, tienes que pedirlo de forma explícita y la skill añade cómo reactivarlo."
  - p: "¿Por qué no avisa en cuanto un día sale a cero conversiones?"
    r: "Porque en campañas con pocas conversiones diarias un día a cero pasa por azar con frecuencia. La skill elige una ventana de días en la que se esperen al menos cinco conversiones y solo avisa si lo observado se queda muy por debajo."
  - p: "¿Sirve para un MCC con varias cuentas?"
    r: "Sí, la skill pregunta si trabajas con una cuenta o con varias y adapta el diseño. Los métodos concretos para recorrer cuentas desde un MCC los tienes que confirmar en la documentación oficial de scripts de Google Ads."
---

Los scripts y las reglas automáticas de Google Ads sirven para que te enteres de que algo se ha roto en horas y no el lunes siguiente. Esta skill diseña ese sistema de vigilancia desde los fallos que más le cuestan a tu cuenta: decide qué cubre una regla, qué cubre un script y qué no merece aviso, calcula los umbrales con tu propio histórico y redacta el script con sus correos para detectar caídas de conversión, anuncios rechazados, gasto disparado y páginas de destino caídas.

Compensa cuando la cuenta gasta lo bastante como para que un fin de semana sin mirar duela, cuando ya te ha pasado alguno de estos fallos o cuando heredas una cuenta y quieres una red de seguridad antes de empezar a tocar.

## Para qué sirve

Los fallos caros en Google Ads casi nunca hacen ruido. La landing devuelve un error después de un cambio en la web y las campañas siguen gastando. Se rompe la etiqueta de conversión y la puja automática empieza a optimizar a ciegas. Un anuncio rechazado deja un grupo entero sin servir. Alguien escribe un presupuesto con un cero de más. Todo eso se ve en la cuenta, pero solo si alguien mira en el momento justo.

Hecho a mano, lo habitual es copiar un script de un foro con umbrales genéricos, del tipo "avisa si las conversiones caen un 30%". En una campaña con dos conversiones al día eso salta casi a diario, el equipo deja de leer los correos y el día que falla de verdad nadie se entera. El otro error típico es poner reglas que pausan campañas sin pensar en el falso positivo, y descubrir que una campaña sana estuvo parada un día entero.

Un prompt suelto pidiendo "un script de alertas" suele devolver código con métodos que no existen, sin modo prueba y sin control de errores, de forma que una comprobación que falla tumba todas las demás en silencio.

## Cómo trabaja

Empieza por los fallos, no por el código. Para cada uno estima cuánto cuesta una hora sin detectarlo y cuántas horas tardarías hoy en verlo. Eso ordena qué merece aviso y con qué urgencia.

Después reparte el trabajo: reglas automáticas para comparaciones simples contra un valor fijo, script para lo que necesita histórico, recorrer URLs o revisar el estado de aprobación de muchos anuncios. Por defecto todo avisa y nada actúa solo.

Luego fija los umbrales con tu export diario: media por día de la semana, ventanas lo bastante largas para que una caída sea señal y no azar, en línea con lo que hace la skill de [diagnóstico de caída de conversiones](/skills/checklist-caida-conversiones) cuando ya ha saltado la alarma. Si no está claro qué conversión cuenta, la skill no diseña esa alerta y te manda antes a una [auditoría de acciones de conversión](/skills/auditoria-acciones-conversion), porque vigilar una métrica mal medida no protege de nada.

Al final redacta el script: configuración arriba, una función por comprobación con su propio control de errores, solo lectura, modo prueba activado, un correo por ejecución que no repite incidencias abiertas y un aviso semanal de que sigue vivo. Cierra con un plan para forzar cada alerta y comprobar que llega.

## Un ejemplo

```text
Usa la skill de alertas y reglas automáticas de control.

Cuenta de Google Ads de una empresa de software para
despachos de abogados. Cinco campañas de búsqueda, una con
CPA objetivo y el resto con puja manual. La conversión buena
es la solicitud de demo y suele llegar el mismo día. Adjunto
el export diario por campaña de los últimos 90 días.

Fallos que nos han pasado: la landing de demo estuvo caída
un fin de semana tras una actualización, y un anuncio
rechazado dejó sin servir el grupo de marca una semana.
Los avisos van a marketing@ y al responsable de la cuenta,
que actúa de lunes a viernes de 9 a 19.
```

Devuelve un mapa de fallos con el coste estimado de cada hora sin detectar, una tabla de reglas automáticas con su condición y su acción, los umbrales por campaña con la ventana elegida y de dónde sale cada uno, el script completo comentado, un ejemplo del correo de alerta tal como llegaría, el plan de pruebas y la lista de lo que hay que verificar en la cuenta, como las líneas del script marcadas para comprobar en la documentación.

## Cuándo no usarla

Si la cuenta tiene muy pocas conversiones, la alerta de conversiones necesitará ventanas tan largas que avisará tarde; la skill lo dirá y se centrará en gasto, rechazos y páginas. Si lo que buscas es optimizar rendimiento, recortar gasto o reorganizar campañas, esto no lo hace: es una red de seguridad, no una auditoría, y para eso conviene empezar por [auditar la cuenta](/blog/auditar-cuenta-google-ads-heredada). Y si nadie va a leer los correos ni actuar cuando lleguen, el sistema no sirve de nada: antes de montarlo, decide quién responde.
