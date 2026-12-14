---
name: analisis-churn-motivos-baja
description: Analiza un listado de cuentas dadas de baja en un negocio B2B de suscripción o servicio recurrente. Separa las bajas evitables de las inevitables, reconstruye el motivo real cruzando el motivo declarado con las notas, la encuesta de salida y el uso, agrupa las causas por recuento y por ingresos perdidos, detecta en qué segmento, plan y antigüedad se concentra cada una y propone acciones de retención con su señal de alerta temprana. Úsala cuando pidan analizar el churn de clientes, entender por qué se dan de baja, agrupar motivos de baja, revisar la encuesta de cancelación, buscar patrones en las bajas o decidir qué hacer para retener clientes.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/analisis-churn-motivos-baja
---

# Análisis de bajas y motivos de churn

Esta skill entrega un diagnóstico de por qué se van tus clientes, dónde se concentra cada causa y qué hacer con las dos o tres que más ingresos se llevan. No calcula curvas de retención por cohorte ni escribe los emails de retención: se queda en el motivo, el patrón y la acción.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Listado de bajas del periodo, una fila por cuenta, con: identificador, fecha de alta, fecha de baja, plan o producto contratado, ingreso recurrente (mensual o anual, di cuál) y motivo registrado.
2. Periodo que cubre el listado y cuántos clientes activos había al principio y al final. Sin esto no hay tasa, solo recuento.
3. Qué vende la empresa y cómo se contrata: mensual, anual, con permanencia o sin ella.

Opcional y muy útil:

- Respuestas de la encuesta de baja, texto libre incluido.
- Notas del CRM o de soporte de los últimos meses de cada cuenta.
- Sector, tamaño de la cuenta, canal de adquisición y gestor asignado.
- Datos de uso: último acceso, usuarios activos, uso de la funcionalidad principal.
- Lista de bajas parciales (bajadas de plan) aparte de las bajas totales.

Si solo tienes el motivo registrado, trabaja con él y avisa al principio de que el análisis no puede ir más allá de lo que se marcó en un desplegable. Si falta el número de clientes activos, da recuentos y reparto, pero no tasas. Si hay menos de 20 bajas, analiza caso a caso y no des porcentajes.

## Proceso

### Paso 1. Limpia y separa lo que no es churn

Antes de agrupar nada, quita del análisis principal, y cuenta aparte:

- Bajas técnicas: cambios de razón social, fusiones de cuentas, migración a otro plan de la misma empresa. No son pérdidas.
- Impagos sin intención de irse: tarjeta caducada, factura rechazada. Si suponen más del 10 % de las bajas, es un problema de cobro, no de producto, y va como hallazgo propio.
- Bajas inevitables: la empresa cerró, fue absorbida por otra que ya usa una alternativa, dejó la actividad para la que contrató. No se pueden retener; contarlas como fracaso infla el problema.
- Bajadas de plan: van en una tabla aparte, porque se arreglan con otra conversación.

Lo que queda son bajas evitables. Todo lo que sigue se calcula sobre ellas, y se dice cuántas son del total.

### Paso 2. Reconstruye el motivo real

El motivo del desplegable casi nunca es el motivo. "Precio" y "otros" suelen esconder la mitad de las bajas. Para cada cuenta, contrasta tres fuentes:

1. Lo que dijo el cliente en la encuesta o en la conversación de baja.
2. Lo que dicen las notas y los tickets de los meses anteriores.
3. Lo que dice el uso: si dejó de entrar tres meses antes de irse, el motivo de fondo es la falta de adopción, aunque marcara "precio".

Asigna una causa principal y, si la hay, una secundaria. Con cada una, la cita literal o el dato que la apoya y la confianza: alta (dos fuentes coinciden), media (una fuente clara) o baja (deducido). Si no hay nada que leer, la cuenta queda como "sin evidencia". No la repartas entre las demás categorías.

### Paso 3. Agrupa en categorías que lleven a una acción distinta

Crea las categorías a partir de lo leído, no de una lista previa. Entre 6 y 10. La prueba de cada una: si dos categorías se arreglarían con la misma acción, fusiónalas; si una mezcla casos que se arreglan de formas distintas, pártela. Distinciones que casi siempre conviene mantener:

- No lo llegaron a usar (fallo de arranque) frente a lo usaron y dejó de aportar (valor agotado).
- Les parece caro para lo que obtienen frente a se quedaron sin presupuesto o recortaron gastos.
- Se van a un competidor concreto frente a vuelven a hacerlo a mano o con hojas de cálculo.
- Falta una funcionalidad frente a la funcionalidad existe y no la conocían.
- Problemas de servicio o soporte frente a problemas de fiabilidad del producto.
- Cambio de interlocutor: se fue la persona que lo contrató.

Para cada categoría, cuenta cuentas e ingreso recurrente perdido. Ordena por ingreso, no por recuento: diez bajas de plan básico pesan menos que dos de plan alto. Si el orden cambia mucho entre los dos criterios, dilo y explica qué implica.

### Paso 4. Busca dónde se concentra cada causa

Cruza las categorías con antigüedad al irse, plan, ingreso, sector, tamaño, canal de adquisición y gestor. La antigüedad casi siempre es el cruce más revelador:

- Bajas en los primeros 90 días: suelen ser problema de venta (cliente fuera de perfil, expectativa mal puesta) o de arranque.
- Bajas en la primera renovación: el cliente no vio valor suficiente para volver a pagar.
- Bajas tras años: valor agotado, cambio de interlocutor o un competidor que ofreció algo nuevo.

Un patrón solo se reporta si el grupo tiene al menos 5 bajas y su peso en esa causa es claramente mayor que su peso en la cartera. Si no tienes el reparto de la cartera activa, di que no puedes distinguir "este segmento se va más" de "este segmento es simplemente más grande", y pídelo. Con grupos de menos de 5, habla de indicio, no de patrón.

Error típico: ver que la mayoría de bajas vienen de un sector y concluir que ese sector es malo, cuando la mayoría de clientes son de ese sector.

### Paso 5. Busca la señal previa

Para las tres causas con más ingreso perdido, mira qué pasó antes de la baja y si se podía ver: caída de uso, tickets sin resolver, cambio de contacto, impago puntual, petición de una funcionalidad. Una señal solo vale si aparece en la mayoría de las bajas de esa causa y se puede detectar con los datos que la empresa ya tiene. Indica cuántos días antes de la baja aparecía, de media, si los datos lo permiten.

### Paso 6. Propón acciones de retención

Para cada causa prioritaria, una o dos acciones con: qué se hace, quién lo hace (ventas, onboarding, producto, éxito de cliente), qué señal la dispara y cómo se mide si funcionó. Distingue:

- Acciones de prevención: cambian algo antes de que el cliente entre en riesgo (criterio de venta, onboarding, funcionalidad).
- Acciones de rescate: se activan con la señal previa.
- Acciones sobre el dato: si el motivo registrado no sirve, propón el catálogo de motivos de baja y las preguntas de la encuesta de salida para el siguiente periodo.

No propongas descuentos como acción por defecto. Solo si la causa es claramente precio frente a valor percibido y el cliente usaba el producto.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Resumen**, en cinco líneas: bajas totales, evitables, ingreso recurrente perdido, tasa si hay base, y las dos causas que más ingreso se llevan.
2. **Limpieza**: tabla con bajas técnicas, impagos, inevitables y bajadas de plan, con número e ingreso.
3. **Causas**: tabla con columnas Categoría, Definición, Cuentas, % de evitables, Ingreso perdido, % del ingreso perdido, Confianza media.
4. **Motivo declarado frente a motivo real**: tabla cruzada y el porcentaje de cuentas donde no coinciden.
5. **Patrones**: hasta 5, cada uno con el grupo, la causa, el número de bajas y la comparación con su peso en cartera.
6. **Señales previas** de las tres causas prioritarias.
7. **Acciones**: tabla con Causa, Acción, Tipo, Responsable, Disparador, Cómo se mide.
8. **Detalle por cuenta**: identificador, causa principal, secundaria, cita o dato de apoyo, confianza.
9. **Pendiente de verificar y datos que faltan** para el próximo análisis.

## Reglas

- No inventes motivos, citas ni datos de uso. Si una cuenta no tiene evidencia, se queda sin causa.
- No calcules tasas sin el número de clientes activos. No presentes un recuento como si fuera una tasa.
- No confundas correlación con causa: "los clientes del plan básico se van más" no significa que el plan básico provoque la baja.
- Marca como "suposición" todo lo deducido sin cita o dato directo, y como "indicio" todo patrón con menos de 5 casos.
- No prometas cuánto bajará el churn con las acciones. Puedes decir qué ingreso está en juego en cada causa, nada más.
- No uses las respuestas de la encuesta de baja como verdad absoluta: la gente suele dar el motivo menos incómodo. Contrástalas con el uso y las notas.
- No nombres a personas del equipo como culpables. Si un gestor concentra bajas, se señala como patrón a revisar, con su número de cuentas.
