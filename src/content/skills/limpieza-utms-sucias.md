---
title: "Arreglar las UTM mal puestas en GA4: skill de limpieza"
description: "Cómo arreglar las UTM mal etiquetadas de GA4: una skill que agrupa variantes, explica el directo inflado y escribe las reglas de canal personalizadas."
nombre: "Limpieza de UTMs mal etiquetadas"
tema: analitica
pubDate: 2026-12-02
necesita:
  - "Export de adquisición de 90 días con origen, medio, campaña y sesiones"
  - "Los canales en los que se invierte y quién monta los enlaces de cada uno"
  - "Tus dominios, subdominios y herramientas externas por las que pasa el usuario"
  - "Qué vende la empresa y qué cuenta como lead"
entrega: "El diagnóstico del etiquetado actual con las variantes agrupadas y los medios mal puestos, de dónde sale el directo y la referencia inflados, las reglas de canal personalizadas para los informes, las correcciones que hay que hacer en los enlaces nuevos y el reparto de canales estimado después de limpiar."
herramientas: ["GA4", "Export de adquisición", "Reglas de canal personalizadas"]
preguntas:
  - p: "¿Se pueden arreglar las UTM mal puestas de forma retroactiva en GA4?"
    r: "Los datos ya recogidos no se reescriben. Lo que sí puedes hacer es cambiar cómo se agrupan en los informes con reglas de canal personalizadas, y corregir el etiquetado en el origen para que el problema deje de entrar. Comprueba en tu propiedad desde qué fecha se reflejan los grupos personalizados."
  - p: "¿Por qué tengo tanto tráfico directo en GA4?"
    r: "Porque el directo es la fila donde cae todo lo que llegó sin información de origen: enlaces sin etiquetar en emails, documentos, QR o mensajería, parámetros que se pierden en redirecciones y acortadores, y saltos a herramientas externas durante la conversión. La skill separa cuánto es directo real y cuánto es etiquetado perdido."
  - p: "¿Qué diferencia hay con la skill de nomenclatura de UTMs?"
    r: "La de nomenclatura decide cómo vais a etiquetar a partir de ahora. Esta limpia lo que ya está recogido y mal repartido en los informes. Si el etiquetado está roto y además no hay convención, se usan las dos: primero el diagnóstico, después la convención."
  - p: "¿Hace falta limpiar la cola larga de orígenes raros?"
    r: "No. Se normaliza lo que mueve volumen, hasta cubrir alrededor del 95 por ciento de las sesiones. El resto se documenta y se deja como está: el coste de ordenarlo no cambia ninguna decisión."
---

Esta skill toma tu export de adquisición de GA4 y lo convierte en un plan para arreglar las UTM mal puestas: qué filas son el mismo canal escrito de cuatro formas, qué medios están invertidos o inventados, de dónde sale el tráfico directo inflado y qué reglas hay que escribir para que los informes vuelvan a cuadrar. Arreglar el etiquetado en GA4 tiene dos partes que se confunden siempre: reagrupar lo que ya está recogido y corregir los enlaces para que el problema deje de entrar.

Compensa cuando el directo pesa más que cualquier canal de pago, cuando el mismo canal aparece repartido en varias filas, o cuando lo que se invierte en una plataforma no se parece a lo que esa plataforma trae en el informe.

## Para qué sirve

El escenario habitual: `LinkedIn`, `linkedin` y `linkedin.com` conviven como tres orígenes, hay un `medium=mailchimp` que alguien puso donde iba el tipo de tráfico, la plataforma de reservas de reunión aparece como sitio de referencia trayendo conversiones que no son suyas, y un tercio de las sesiones está en directo. Nada de eso da error. Los informes salen, solo que con el presupuesto decidiéndose sobre filas partidas.

Hecho a mano se cae por dos sitios. El primero es normalizar a ojo: se agrupan valores que se parecen y acabas juntando dos partners distintos que ambos pusieron `origen=partner`. El segundo es saltar directo a las reglas sin medir la línea base, con lo que nadie sabe cuántas sesiones mueve cada cambio ni si ha servido de algo.

Con un prompt suelto sale la explicación genérica de qué es utm_source y por qué el directo es alto, sin mirar tus filas, sin cuantificar nada y, con frecuencia, prometiendo que puedes reescribir el histórico. Y mientras el reparto de canales siga roto, cualquier conclusión sobre qué canal trae negocio parte de datos mal sumados, que es el fondo del problema cuando [el último clic te miente](/blog/atribucion-ultimo-clic-miente).

## Cómo trabaja

Primero monta la línea base: la tabla cruda de origen, medio, campaña y sesiones, con el peso de cada canal y tres números aparte (directo, referencia y sin asignar). Todo lo que viene después tiene que decir cuántas sesiones mueve respecto a esa foto, y se marca la línea del 95 por ciento acumulado para no perder el tiempo con la cola larga.

Después agrupa variantes del mismo origen (mayúsculas, marca contra dominio, erratas, subdominios) con una regla de freno: si no puedes nombrar la plataforma concreta detrás de un valor genérico, se queda separado y pendiente de confirmar. Luego clasifica los medios, que es donde más daño hacen los errores porque son los que deciden el canal: correctos, invertidos, inventados y vacíos.

Con eso ya se puede atacar el directo y la referencia. El directo se diagnostica por causas ordenadas por frecuencia, y se separa el directo real del etiquetado perdido mirando las páginas de destino: a la home se llega tecleando, a una landing de campaña con URL larga no. La referencia sucia se resuelve distinguiendo lo que se excluye, lo que se reclasifica y lo que se corrige en el origen.

El orden importa porque las reglas van al final: solo cuando sabes qué grupos existen y qué medios están mal puedes escribir condiciones que no se pisen entre ellas. Y cierra cuantificando el antes y el después, con el delta de cada canal marcado como estimación.

## Un ejemplo

```text
Usa la skill de limpieza de UTMs mal etiquetadas.

Te paso el export de adquisición de GA4 de los últimos 90 días
con origen, medio, campaña y sesiones, y el mismo export cruzado
con página de destino.

Invertimos en búsqueda de pago y LinkedIn Ads (lo lleva una
agencia), mandamos newsletter propia, patrocinamos dos boletines
del sector y los comerciales mandan enlaces por LinkedIn y email.

Dominios: la web principal, el blog en un subdominio y las
reuniones se reservan en una herramienta externa. Vendemos
software a empresas industriales y el lead es la reunión.
```

Lo que devuelve es la tabla de agrupación con las sesiones que suma cada valor canónico, la tabla de medios con el par correcto de cada uno, el diagnóstico del directo con su evidencia y la comprobación pendiente, las reglas de canal personalizadas en su orden, la lista de correcciones con responsable y el reparto de canales estimado después de limpiar.

## Cuándo no usarla

No arregla el histórico. Lo recogido no se reescribe: lo que cambia es cómo se agrupa en los informes y qué entra a partir de la fecha de corte.

No devuelve el tráfico perdido. Una parte del directo es información que nunca llegó, y ninguna regla la reconstruye. Si esperas que el directo baje a cero, no es esta skill ni ninguna.

Si todavía no tenéis una forma acordada de nombrar los enlaces, limpiar sin eso es provisional: usa después el [sistema de nomenclatura de UTMs](/skills/nomenclatura-utm-b2b). Y si lo que no cuadra no son las fuentes sino las conversiones (números inflados, eventos duplicados), el problema está antes, en la [auditoría de eventos de GA4](/skills/auditoria-eventos-ga4).
