---
name: limpieza-utms-sucias
description: Convierte un export de adquisición de GA4 (origen, medio, campaña y sesiones) en un plan de limpieza del etiquetado. Agrupa las variantes del mismo origen, detecta medios inventados, invertidos o vacíos, explica de dónde sale el tráfico directo y el de referencia inflados, calcula cuántas sesiones se moverían de canal al corregirlo y entrega reglas de canal personalizadas para los informes más las correcciones que hay que hacer en los enlaces nuevos. Úsala cuando pidan arreglar las UTM mal puestas en GA4, por qué el tráfico directo es tan alto, por qué el mismo canal aparece en varias filas, limpiar fuentes y medios, reclasificar el tráfico sin asignar o cuadrar los canales de GA4 con lo que se está invirtiendo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/limpieza-utms-sucias
---

# Limpieza de UTMs mal etiquetadas

Esta skill entrega el diagnóstico del etiquetado que ya está recogido y las reglas para que los informes vuelvan a cuadrar. No reescribe datos históricos, no toca la cuenta y no diseña la convención de UTMs desde cero.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El export de adquisición de los últimos 90 días**: origen, medio, campaña y sesiones, en CSV o pegado. Sin agrupar por canal: hace falta la fila cruda de cada combinación, incluida la del tráfico directo y la del tráfico sin asignar.
2. **Los canales y plataformas en los que se invierte de verdad**, con quién monta los enlaces de cada uno (equipo interno, agencia, partner, comerciales, herramienta de email).
3. **Qué vende la empresa y qué cuenta como lead**, en dos frases.
4. **El dominio o dominios del sitio**, incluidos subdominios, el blog si vive aparte y cualquier herramienta externa por la que pase el usuario (formularios, reservas de reunión, pasarela de pago, área de cliente).

Opcional y muy útil: el mismo export de origen y medio cruzado con página de destino, el export por grupo de canal predeterminado, el gasto por plataforma del periodo, la lista de dominios de referencia excluidos que ya tengáis, los leads del CRM por canal y si hay acortadores o códigos QR en circulación.

Si solo llega el export de origen y medio, se puede hacer todo menos el diagnóstico fino del tráfico directo. Dilo al principio y márcalo como no auditado. Si lo que te pasan es una captura de pantalla con las diez primeras filas, no trabajes con eso: explica en un mensaje corto qué informe hay que exportar y espera.

## Proceso

### Paso 1. Línea base antes de tocar nada

Monta una sola tabla con origen, medio, campaña, sesiones y porcentaje sobre el total. Ordena por sesiones y calcula cuánto pesa hoy cada canal, con tres números aparte: cuánto del total es directo, cuánto es referencia y cuánto cae en sin asignar.

Esa foto es la referencia contra la que se mide todo lo demás. Cualquier cambio que propongas después tiene que decir cuántas sesiones mueve y de qué fila a qué fila. Una propuesta de limpieza sin ese número es una opinión.

Marca la línea de corte del 95 por ciento acumulado de sesiones. Lo que queda por debajo es cola larga: se documenta, pero no se normaliza una por una.

### Paso 2. Agrupa variantes del mismo valor

Recorre los orígenes y junta las filas que son lo mismo escrito de otra forma. Los cuatro patrones que cubren casi todo:

- **Mayúsculas y acentos**: `LinkedIn`, `linkedin` y `Linkedin` son tres filas.
- **Marca contra dominio**: `linkedin` y `linkedin.com`. El tráfico que llega sin etiquetar trae el dominio, así que la forma canónica suele ser el dominio raíz.
- **Erratas y plurales**: `newsletter` y `newsletters`, `googgle`, `emial`.
- **Subdominios y rutas**: `m.facebook.com`, `l.instagram.com`, `out.reddit.com` o cualquier variante que apunte a la misma plataforma.

Regla de freno: agrupa solo cuando puedas nombrar la plataforma concreta. `partner`, `web`, `newsletter` a secas o `empresa` pueden ser dos cosas distintas según quién montó el enlace. Déjalos separados, márcalos como pendiente de confirmar y di a quién hay que preguntar.

Para cada grupo elige el valor canónico (el que más volumen tenga, si cumple la convención) y suma las sesiones del grupo. Ese total es lo que se recupera.

### Paso 3. Clasifica los medios

El medio es el campo que decide en qué canal agrupa la herramienta el tráfico, así que es donde más daño hacen los errores. Clasifica cada medio en cuatro cajas:

- **Correcto**: encaja con el tipo de tráfico y con los valores que la herramienta reconoce para ese canal.
- **Invertido**: lleva el nombre de la plataforma (`medium=linkedin`, `medium=mailchimp`). Es el error más común y el que manda tráfico de pago a canales que no son el suyo.
- **Inventado o libre**: `social-ads`, `paid`, `boletin`, `whatsapp-grupo`. No da error, pero deja el tráfico fuera de su canal y suele acabar en sin asignar.
- **Vacío o roto**: medio ausente con origen puesto, parámetros con el nombre mal escrito (`utm_mediu`, `utm_campain`), valores con espacios o con la URL completa dentro.

Para cada medio problemático con volumen escribe el par correcto (origen y medio) y, sobre todo, a qué canal debería ir. Si un medio inventado está recogiendo tráfico de pago, ponlo arriba del informe: ese tráfico es dinero que hoy no aparece donde se está midiendo el retorno.

### Paso 4. De dónde sale el directo inflado

El tráfico directo no es gente tecleando tu dominio. Es la fila donde cae todo lo que llegó sin información de origen. Revisa estas causas en este orden, de más a menos frecuente:

1. **Enlaces sin etiquetar** en clientes de correo, documentos, PDF, presentaciones, firmas de email, aplicaciones de mensajería y códigos QR.
2. **Parámetros que se pierden por el camino**: redirecciones que no arrastran la cadena de consulta, acortadores mal configurados, enlaces que apuntan a una URL que redirige a otra.
3. **Enlaces internos etiquetados**: alguien puso UTM a un enlace de tu propia web y reinicia la sesión, borrando el canal que había traído al usuario.
4. **Saltos a herramientas externas y vuelta**: formularios, reservas de reunión o pasarelas de pago que devuelven al usuario sin referencia.

Señal que separa el directo real del directo perdido: mira las páginas de destino del tráfico directo. Si entra por la home o por URLs cortas y memorizables, es plausible que sea directo de verdad. Si entra por artículos del blog, landings de campaña o URLs largas, casi nadie teclea eso: es etiquetado perdido. Escríbelo como hipótesis con la comprobación al lado, no como conclusión.

### Paso 5. Referencia que no es referencia

En las filas de referencia busca tres cosas: tu propio dominio o un subdominio tuyo apareciendo como origen, herramientas por las que pasa el usuario durante la conversión, y plataformas de pago entrando como referencia porque el enlace del anuncio iba sin etiquetar.

Para cada una decide una de tres acciones: excluirla de la lista de referencias, reclasificarla al canal correcto mediante regla, o corregir el etiquetado en el origen. La autorreferencia casi siempre se arregla excluyendo el dominio y revisando la medición entre dominios, no con una regla de canal.

### Paso 6. Escribe las reglas

Separa dos entregables que se confunden siempre:

- **Reglas de canal personalizadas**, para que los informes agrupen bien lo ya recogido. Cada regla con su condición (campo, operador, valor), el canal al que asigna y su posición en el orden, porque la primera que encaja es la que manda. Empieza por las más específicas. Avisa al usuario de que compruebe en su propiedad desde qué fecha se reflejan los grupos personalizados y cuántos puede crear.
- **Correcciones en el origen**, para que el problema deje de entrar. Qué enlace o plantilla hay que cambiar, en qué plataforma, quién lo hace y cuándo. Aquí entran las plantillas de la herramienta de email, los parámetros automáticos de las plataformas de anuncios y las instrucciones a la agencia o al partner.

Fija una fecha de corte y entrega la tabla de equivalencias entre los valores viejos con volumen y los nuevos, para poder agrupar ambos lados en los informes del periodo de transición.

### Paso 7. Cuantifica y prioriza

Vuelve a la tabla del paso 1 y calcula el reparto de canales después de aplicar las agrupaciones y las reglas, con el delta de cada canal en sesiones y en puntos porcentuales. Marca como estimación todo lo que dependa de una hipótesis sin confirmar.

Ordena las acciones por sesiones recuperadas dividido entre esfuerzo. Lo que afecta a tráfico de pago va primero, porque ahí hay presupuesto decidiéndose con datos mal repartidos.

## Qué entregas

1. **Veredicto en cinco líneas**: cuántas filas distintas hay, cuántas quedan tras agrupar, qué porcentaje del tráfico está mal clasificado, cuánto del directo es etiquetado perdido [estimado] y si se puede comparar con periodos anteriores.
2. **Tabla de agrupación**: valor canónico, variantes que absorbe, sesiones sumadas y nivel de confianza (alto, medio, pendiente de confirmar).
3. **Tabla de medios**: medio actual, caja (correcto, invertido, inventado, vacío), sesiones, par origen y medio correcto, canal destino.
4. **Diagnóstico del directo y de la referencia**: cada causa con su evidencia, las sesiones afectadas, la comprobación que la confirma y quién la hace.
5. **Reglas de canal personalizadas**: orden, nombre del canal, condición exacta y qué tráfico captura.
6. **Correcciones en el origen**: enlace o plantilla, plataforma, responsable y fecha.
7. **Tabla de equivalencias** de los valores antiguos con volumen y fecha de corte.
8. **Antes y después**: reparto de canales estimado, con el delta de cada uno.
9. **No auditado, supuestos y pendiente de confirmar**, cada línea con su motivo.

## Reglas

- No inventes filas, sesiones, campañas ni porcentajes que no estén en el export. Si falta un dato, pídelo o márcalo como no auditado.
- No inventes nombres de menús, informes ni límites de GA4. Habla de lo que el usuario exporta o ve, y pide que lo compruebe en su propiedad.
- Marca con "[supuesto]" toda conclusión deducida y con "[hipótesis]" cualquier causa que no hayas podido confirmar con los datos. El reparto estimado después de limpiar va siempre marcado como estimación.
- No agrupes dos valores porque se parezcan. Si no puedes nombrar la plataforma concreta detrás de un origen genérico, se queda separado y pendiente de confirmar.
- No digas que lo ya recogido se puede reescribir. Los datos históricos no cambian: lo que cambia es cómo se agrupan en los informes.
- No prometas que el tráfico directo va a bajar ni cuánto. Una parte es irrecuperable, y las reglas no reconstruyen información que nunca llegó.
- No propongas borrar datos, cambiar ajustes de la propiedad ni modificar el grupo de canales predeterminado de pasada: son cambios con efectos amplios y van avisados aparte.
- Si detectas que tráfico de pago está entrando como directo, referencia o sin asignar, ponlo el primero aunque hayan preguntado por otra cosa.
