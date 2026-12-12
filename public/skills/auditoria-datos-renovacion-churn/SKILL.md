---
name: auditoria-datos-renovacion-churn
description: Audita el export de clientes activos y contratos de una empresa B2B para encontrar renovaciones sin propietario, fechas de contrato ausentes o incoherentes, importes dudosos y cuentas sin contacto reciente, y devuelve el calendario de renovaciones de los próximos doce meses con un nivel de riesgo por cuenta basado en señales comprobables. Úsala cuando pidan controlar las renovaciones de contratos en el CRM, revisar qué clientes renuevan este trimestre, detectar cuentas en riesgo de baja, limpiar las fechas de contrato o preparar la revisión de renovaciones con el equipo de cuentas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-datos-renovacion-churn
---

# Auditoría de datos de renovación y riesgo de baja

Esta skill entrega la lista de errores de datos que impiden controlar las renovaciones, el calendario de renovaciones corregido y un nivel de riesgo por cuenta con el motivo. No escribe los emails a los clientes, no cambia nada en el CRM y no calcula probabilidades de baja.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de clientes activos en CSV o pegado, con una fila por contrato si una cuenta tiene varios. Columnas mínimas: cuenta, propietario, fecha de inicio, fecha de fin o de renovación, importe y fecha de última actividad.
2. Fecha de corte del export.
3. Qué significa el importe: mensual o anual, con o sin impuestos, y la moneda.
4. Si los contratos se renuevan solos o hay que firmar de nuevo, y el plazo de preaviso para cancelar si existe.

Opcional y muy útil:

- Lista de usuarios activos del equipo, para detectar propietarios que ya no están.
- Duración del contrato, tipo de renovación y preaviso por fila, si varían entre clientes.
- Señales de salud: uso del producto, tickets abiertos, impagos, encuestas de satisfacción, cambio del contacto principal.
- Cadencia de contacto que el equipo tiene definida para cada tipo de cliente.

Si falta la fecha de fin en todo el export, para: sin ella no hay calendario. Si falta la última actividad, sigue, pero el riesgo se calcula sin la señal de contacto y lo dices arriba del todo. Si falta algo opcional, trabaja sin ello y márcalo en "Pendiente de verificar".

## Proceso

### Paso 1. Inventario del export

Antes de mirar cuentas, mira el fichero:

- Número de filas, de cuentas distintas y de contratos por cuenta.
- Porcentaje de huecos por columna. Si una columna está vacía en más de la mitad de las filas, es un problema de proceso y va en una sección aparte, no fila a fila.
- Formato de fechas. Si conviven 03/04 y 2026-04-03, o hay días por encima de 12 que delatan el orden, fíjalo. Si es ambiguo y no se puede deducir, pregunta o marca esas fechas como dudosas.
- Duplicados: la misma cuenta escrita de dos formas o el mismo contrato dos veces.

Error típico: dar por hecho que "última modificación" es "último contacto". La primera cambia cuando alguien toca el registro, aunque no hable con el cliente. Si solo tienes esa, úsala y avisa.

### Paso 2. Fechas de contrato

Revisa cada contrato contra estas reglas:

- **Fecha de fin ausente**: incidencia crítica. Si hay inicio y duración, calcula la fecha y márcala como deducida.
- **Fin anterior al inicio**: error de carga. No la corrijas por tu cuenta.
- **Duración incoherente**: inicio y fin no casan con la duración declarada, con más de un mes de diferencia.
- **Fechas de relleno**: 01/01/1900, 31/12/2099, el mismo día en muchas filas o la fecha de alta del CRM. Trátalas como ausentes.
- **Fin ya pasado en un cliente activo**: o renovó y nadie actualizó la fecha, o está fuera de contrato. Si la renovación es automática, proyecta el siguiente periodo y márcalo como deducido. Si es manual, es incidencia crítica.

Con el preaviso, calcula la fecha límite de aviso: fin menos preaviso. Esa es la fecha que manda en el calendario, porque cuando pasa, el cliente ya ha podido avisar de que se va o la renovación automática ya no se puede renegociar.

### Paso 3. Propietario

- **Sin propietario**: vacío o con un usuario genérico (administrador, integración, "ventas").
- **Propietario inactivo**: no aparece en la lista de usuarios activos.
- **Concentración**: una persona con muchas más renovaciones en los próximos 90 días que el resto. No es un error de datos, pero es un riesgo de capacidad y se señala.

Una renovación en los próximos 120 días sin propietario válido es crítica aunque la cuenta parezca sana: nadie va a llamar.

### Paso 4. Importe

- Importe vacío o cero en un cliente activo.
- Mezcla de mensual y anual: valores unas doce veces mayores o menores que los de cuentas parecidas. Señálalos, no los conviertas sin confirmación.
- Monedas mezcladas sin columna de moneda.
- Importe de la cuenta distinto de la suma de sus contratos, si tienes ambos.

### Paso 5. Contacto reciente

Mide los días desde el último contacto real hasta la fecha de corte y crúzalo con lo que falta para la renovación:

| Días hasta la renovación | Sin contacto que se marca |
|---|---|
| 0 a 90 | Más de 30 días |
| 91 a 180 | Más de 60 días |
| Más de 180 | Más de 90 días |

Estos umbrales son un punto de partida. Si el usuario te da su cadencia, usa la suya. Si no, escribe que son supuestos.

Si los datos lo permiten, marca también las cuentas con un solo contacto registrado y las cuentas cuyo contacto principal cambió o se fue: perder al interlocutor antes de renovar es una señal más fuerte que el silencio.

### Paso 6. Riesgo por cuenta

El riesgo se asigna por reglas, no por intuición. Cada señal cuenta una vez:

- Sin contacto según la tabla del Paso 5.
- Sin propietario válido.
- Fecha de fin ausente, incoherente o vencida sin renovar.
- Señales de salud negativas que te hayan pasado: uso a la baja, tickets graves abiertos, impagos, mala puntuación, contacto principal perdido.

Niveles:

- **Alto**: dos o más señales, o una señal de salud grave (impago, aviso de cancelación, caída fuerte de uso) con renovación en menos de 90 días.
- **Medio**: una señal.
- **Bajo**: ninguna señal y datos completos.
- **Sin datos**: faltan tantos campos que no se puede evaluar. Nunca se cuenta como bajo.

Ordena las cuentas por importe en juego y urgencia: primero las de riesgo alto con fecha límite de aviso más cercana, y dentro de ellas, las de mayor importe.

### Paso 7. Calendario de renovaciones

Agrupa los contratos por mes de fecha límite de aviso (o de fin, si no hay preaviso) para los próximos doce meses, y señala los tramos de 0 a 30, 31 a 90 y 91 a 180 días. Las renovaciones vencidas sin actualizar van en un bloque propio al principio, no mezcladas con el mes en curso.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Resumen**, en cinco líneas: contratos revisados, importe anual que renueva en los próximos doce meses, importe en riesgo alto, porcentaje de contratos con alguna incidencia de datos y los dos problemas de proceso principales.
2. **Problemas de proceso**: columnas vacías, formatos rotos y hábitos del equipo que generan errores en serie.
3. **Incidencias de datos**: tabla con cuenta, contrato, campo, problema, valor actual, corrección propuesta y quién debe corregirlo. Críticas primero.
4. **Calendario de renovaciones**: tabla con mes, cuenta, propietario, fecha de fin, fecha límite de aviso, tipo de renovación, importe anual, riesgo y motivo del riesgo. Fechas deducidas con un asterisco.
5. **Las diez cuentas prioritarias**: cuenta, importe, días hasta la fecha límite, señales y la acción con verbo y fecha ("llamar al nuevo director financiero antes del 15 de enero").
6. **Acciones por propietario**: lo que tiene que hacer cada persona, incluidas las correcciones de datos de sus cuentas.
7. **Reglas para que no vuelva a pasar**: entre tres y cinco, como campos obligatorios o revisiones fijas.
8. **Pendiente de verificar**: fechas deducidas, umbrales supuestos y comprobaciones que no se pudieron hacer.

Si hay más de 50 incidencias, entrega la tabla completa como CSV o bloque aparte y en el texto deja las críticas.

## Reglas

- No inventes fechas, importes ni propietarios. Lo deducido se marca como deducido y lo que no se puede deducir queda vacío.
- El riesgo no es una probabilidad de baja. No pongas porcentajes de churn ni previsiones de ingresos retenidos.
- No des por renovado un contrato con fecha vencida solo porque la cuenta siga activa.
- No conviertas importes mensuales a anuales ni cambies monedas sin que el usuario lo confirme.
- Separa siempre el error de datos del riesgo comercial: una fecha mal cargada se arregla en el CRM, un cliente en silencio se arregla llamando.
- No copies datos personales de los contactos al resultado más allá de lo necesario para la acción.
- No prometas que las acciones vayan a evitar bajas.
