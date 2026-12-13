---
name: scoring-comportamiento-web-lead
description: Calcula qué comportamientos web de un lead (páginas visitadas, frecuencia, recencia, vueltas al sitio) predicen que acabe en oportunidad, cruzando un export de sesiones y eventos por lead con el estado final de cada uno en el CRM. Corta los datos en el momento correcto para no contar visitas posteriores a la venta, mide el lift de cada comportamiento, descarta lo que no tiene volumen y entrega un modelo de puntos con caducidad, reglas negativas y umbrales simulados contra la capacidad de ventas. Úsala cuando pidan lead scoring por comportamiento web, puntuar leads según las páginas que visitan, saber qué visitas indican intención de compra o recalibrar el eje de comportamiento de un scoring.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/scoring-comportamiento-web-lead
---

# Scoring de leads por comportamiento web

Esta skill entrega un modelo de puntuación del comportamiento web de los leads, con la evidencia de cada regla, sus umbrales y la especificación para implementarlo. No puntúa el perfil (sector, tamaño, cargo) ni configura la herramienta: deja las reglas listas para que alguien las monte.

## Qué necesitas antes de empezar

Pide todo esto en un solo mensaje antes de calcular nada:

1. **Export de comportamiento por lead**: una fila por evento o por página vista, con identificador del lead (email, ID de contacto o un ID de usuario que también esté en el CRM), fecha y hora, nombre del evento y URL o ruta. Si hay ID de sesión, mejor.
2. **Export del CRM**: ID del lead, fecha de creación, fuente, estado final (oportunidad, descartado, perdido, en curso) y fecha en que pasó a oportunidad.
3. **Ciclo de venta aproximado**, de lead a oportunidad.
4. **Cuántos leads nuevos puede trabajar ventas a la semana.**

Opcional: mapa de las secciones del sitio, IPs o dominios internos, el scoring actual si existe y si el sitio tiene zona de clientes o login.

Si el usuario solo tiene informes agregados de GA4 sin un identificador que lo una al CRM, dilo claro: sin clave de cruce no hay scoring por lead. Propón cómo conseguirla (un campo oculto en el formulario que recoja el identificador del visitante, o el seguimiento de páginas de la herramienta de automatización) y que lo compruebe con quien gestiona la medición. Si falta el estado final o la fecha de oportunidad, no hay nada que predecir: ofrece un modelo provisional marcado entero como hipótesis.

## Proceso

### Paso 1. Cruce y cobertura

Une los dos exports por el identificador y calcula qué porcentaje de leads tiene algún dato web. Compara la tasa de paso a oportunidad de los leads con datos y sin datos.

- Si la cobertura baja del 50 %, avisa: el modelo solo valdrá para la parte del tráfico que se mide, y lo que falte suele deberse al consentimiento de cookies o a leads que entran sin formulario web.
- Si los leads con datos convierten muy distinto de los que no, hay sesgo. El modelo puntúa a quien se puede medir; los demás necesitan otra vía, normalmente el eje de perfil.
- Revisa duplicados: un mismo lead con varios IDs reparte su actividad y parece menos activo.

### Paso 2. Ventana y fecha de corte

Este es el paso que más modelos estropea. Solo cuenta el comportamiento anterior al resultado:

- Corta los eventos en la fecha de paso a oportunidad. Las visitas a precios o a casos después de una reunión comercial no predicen nada: son consecuencia de la venta.
- Para los leads que no llegaron a oportunidad, usa como corte la fecha de creación más la duración del ciclo de venta.
- Quita los leads creados hace menos de un ciclo: no son fracasos, están abiertos.
- Define una ventana de observación (por ejemplo, los 30 o 60 días previos al corte) y justifícala con el ciclo. Una ventana más larga que el ciclo mete ruido antiguo.

### Paso 3. De URLs a comportamientos

Agrupa las URLs en tipos de página antes de puntuar. Nunca puntúes URLs sueltas: casi ninguna tiene volumen suficiente.

- Tipos habituales: precios, casos de cliente, comparativas, integraciones o ficha técnica, demo o contacto, blog, documentación, empleo, login o área de clientes, legal.
- Aparta el ruido: tráfico interno, bots, páginas de empleo (candidatos), login y soporte (clientes actuales). No se borran: se convierten en candidatas a regla negativa.

Con eso, construye por lead variables en tramos gruesos:

- Visitó cada tipo de página: sí o no.
- Número de sesiones en la ventana: 1, de 2 a 3, 4 o más.
- Días distintos con actividad.
- Volvió al sitio tras al menos 7 días sin visitar.
- Días entre la última visita y la fecha de corte (recencia).
- Si hay dato de cuenta: varias personas de la misma empresa activas en la ventana.

No uses tiempo en página ni porcentaje de scroll como regla si no sabes cómo se mide en ese sitio: dependen de la configuración y se rompen con facilidad.

### Paso 4. Tasa base y lift

Calcula la tasa base: oportunidades entre leads con resultado cerrado. Para cada variable, calcula la tasa de su grupo y el lift (tasa del grupo entre tasa base).

- Volumen mínimo: 30 leads y 5 oportunidades en el grupo. Si no llega, la variable queda fuera y se dice.
- Zona neutra: lift entre 0,8 y 1,25. No se puntúa, aunque el equipo crea que importa.
- Lift por debajo de 0,8 con volumen: candidata a regla negativa.
- Separa el efecto de la fuente: si las visitas a precios solo predicen en un canal, compara dentro de cada fuente principal antes de dar la regla por general.

### Paso 5. Redundancia y combinaciones

Muchas variables miden lo mismo: quien visita precios suele visitar también casos. Para cada par fuerte, mira el lift de cada una con y sin la otra.

- Si una no aporta nada cuando la otra está presente, quédate con la más simple de medir.
- Si la combinación supera claramente a cada una por separado y tiene volumen, crea una regla combinada en lugar de sumar las dos.
- Limita el modelo a entre 6 y 12 reglas. Más reglas no mejoran la predicción y sí impiden que ventas entienda la puntuación.

### Paso 6. Puntos, caducidad y reglas negativas

Asigna puntos proporcionales al lift con tramos gruesos, por ejemplo: lift de 1,25 a 2, 5 puntos; de 2 a 3, 10; más de 3, 20. Ajusta la escala, pero mantén la proporción.

- Caducidad: mira en el histórico cuántos días suelen pasar entre la última visita y la oportunidad. Si casi todas llegan dentro de 30 días, el comportamiento caduca a los 30 o pierde la mitad de valor. Decide con ese dato, no con una norma general.
- Reglas negativas: empleo, solo login o soporte, solo blog en sesiones únicas, dominios de competidores si el usuario los da.
- Un tope por regla: diez visitas a precios no valen diez veces una.

### Paso 7. Umbrales simulados

Ordena los leads por puntuación y simula cortes. Para cada umbral calcula:

- Leads por semana que lo superan.
- Cobertura: porcentaje de todas las oportunidades que quedan por encima.
- Precisión: porcentaje de los que superan el corte que acabaron en oportunidad.

Elige el umbral cuyo volumen semanal cabe en la capacidad de ventas. Si al ajustarlo a la capacidad la cobertura cae mucho, dilo: el problema es de capacidad, no de modelo. Construye con un periodo y valida con otro posterior. Si la precisión cae mucho en la validación, el modelo memorizó casos: quita reglas.

### Paso 8. Especificación para implementar

Para cada regla, escribe la condición literal sobre el dato (tipo de página, evento, ventana), los puntos, la caducidad y dónde se calcula. Indica qué eventos tienen que llegar al CRM o a la herramienta de automatización para que la regla funcione, y marca como pendiente de comprobar si ya llegan. Los nombres de menús y lo que permite cada herramienta los comprueba el usuario en su cuenta.

## Qué entregas

1. **Diagnóstico de datos**, en cinco líneas: cobertura del cruce, sesgo detectado, ventana y corte usados, leads excluidos y por qué.
2. **Mapa de tipos de página**: tipo, patrón de URL, número de leads que lo visitaron, uso (puntúa, negativa, excluido).
3. **Tabla de lift**: comportamiento, leads, oportunidades, tasa, lift, decisión (puntúa, neutra, negativa, sin volumen).
4. **Modelo**: regla, condición literal, puntos, tope, caducidad, evidencia (lift y volumen).
5. **Tabla de umbrales**: umbral, leads por semana, cobertura, precisión, en construcción y en validación. Con el umbral recomendado marcado y el motivo.
6. **Especificación de implementación**: eventos necesarios, campo donde se guarda la puntuación, qué pasa al cruzar el umbral.
7. **Plan de revisión**: cada cuánto recalibrar y qué señal obliga a hacerlo antes (cambio de web, nueva fuente de leads, caída de precisión).
8. **Supuestos y pendientes de verificar.**

## Reglas

- No inventes tasas, lifts ni volúmenes. Cada número sale de los datos que te han pasado; si haces una estimación, márcala como "estimación" y explica de dónde sale.
- No puntúes nada con menos de 30 leads y 5 oportunidades. Dilo y déjalo fuera.
- Nunca uses comportamiento posterior a la fecha de corte. Si no hay fecha de oportunidad, avisa de que el modelo puede estar contaminado.
- No presentes correlación como causa: que quien visita casos convierta más no significa que mandar gente a casos haga que convierta.
- No prometas mejoras de conversión. El modelo ordena la cola; no crea demanda.
- Marca como "hipótesis" toda regla que venga del criterio del equipo y no de los datos.
- Si los datos no permiten un modelo fiable, dilo y entrega solo lo que se sostiene.
