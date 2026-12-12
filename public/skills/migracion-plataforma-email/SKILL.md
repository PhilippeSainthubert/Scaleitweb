---
name: migracion-plataforma-email
description: Prepara el plan para cambiar de herramienta de email marketing (por ejemplo de Mailchimp a HubSpot, ActiveCampaign o Brevo) a partir del inventario de listas, campos, flujos, plantillas, formularios e integraciones actuales. Decide qué se migra y qué se deja atrás, protege bajas y rebotes, ordena las tareas por dependencias, define el calentamiento del dominio con criterios para avanzar o parar y fija los controles previos al corte. Úsala cuando pidan cómo migrar de plataforma de email marketing, un plan de migración de email, cambiar de herramienta de newsletter, pasar los flujos a otra plataforma o calentar el envío tras un cambio de proveedor.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/migracion-plataforma-email
---

# Plan de migración de plataforma de email

Esta skill entrega un plan de cambio de herramienta de email que el equipo puede ejecutar por fases, con dependencias, calentamiento y controles antes del corte. No configura la plataforma nueva, no reescribe los emails ni elige la herramienta: parte de que ya está elegida.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Plataforma actual y plataforma nueva.
2. Inventario de contactos: total y desglose por estado (suscrito, dado de baja, rebotado, queja o marcado como spam, no confirmado), y cómo están organizados (listas, etiquetas, segmentos).
3. Lista de campos personalizados que se usan.
4. Lista de flujos activos: disparador, número de pasos y, si se ve, cuántos contactos hay dentro ahora mismo.
5. Plantillas y emails recurrentes que hay que conservar.
6. Formularios, integraciones (CRM, web, tienda, webinars) y cualquier herramienta que envíe contactos a la plataforma actual.
7. Dominio desde el que se envía y quién tiene acceso a su DNS.
8. Fecha límite real, si la hay (fin de contrato, renovación).

Opcional y muy útil: volumen de envío de los últimos tres meses, tasas de rebote y quejas, y un export de la actividad reciente (última apertura o clic por contacto).

Si falta el desglose por estado o la lista de flujos, no hagas el plan completo: entrega solo el Paso 1 y la lista de lo que hay que exportar, porque sin eso cualquier orden de tareas es una suposición. Si falta lo opcional, sigue y marca lo afectado como "pendiente de verificar".

## Proceso

### Paso 1. Inventario y criba

Pasa todo a una tabla única por tipo de elemento. Para cada uno decide: migrar, rehacer en la nueva o dejar atrás.

- Deja atrás los flujos sin contactos nuevos en los últimos 90 días y sin dueño que los defienda, las plantillas de campañas puntuales ya enviadas y los segmentos que nadie usa. Migrar basura cuesta lo mismo que migrar lo útil.
- Los contactos que llevan mucho tiempo sin abrir ni hacer clic no se borran sin más: se migran como inactivos, en un segmento separado que no entra en el calentamiento.
- Si un flujo existe pero nadie sabe qué hace, no lo migres a ciegas: márcalo para revisar antes.

Error típico: migrar "todo por si acaso". Multiplica el trabajo y arrastra los problemas de la plataforma antigua.

### Paso 2. Supresiones y consentimiento primero

Antes que cualquier contacto activo, el plan debe llevar a la plataforma nueva las bajas, los rebotes duros y las quejas, marcados para que nunca reciban un envío. Es el fallo más caro de una migración: un import que reactiva a quien se dio de baja.

- Exporta cada estado por separado, o comprueba que el export general incluye la columna de estado.
- Conserva la prueba de consentimiento (fecha, fuente, formulario). Si la nueva no la importa, guarda el export fuera de las dos.
- Los no confirmados de un doble opt-in no se importan como suscritos.
- Si hay contactos sin origen conocido, sepáralos y señálalos: decidir si se les puede escribir es una cuestión legal, no técnica.

### Paso 3. Modelo de datos en la nueva plataforma

Las herramientas organizan los contactos de forma distinta: unas por listas, otras por etiquetas, propiedades o segmentos. Traduce el modelo antiguo al nuevo en vez de copiarlo:

- Para cada lista o etiqueta, di si en la nueva será lista, etiqueta, campo o segmento dinámico, y por qué.
- Empareja cada campo personalizado con su equivalente, su tipo (texto, fecha, número, lista de valores) y el formato de fecha.
- Señala los campos que usan los flujos o la personalización: si se rompen, se rompen los envíos.
- Si el coste de la plataforma nueva depende del número de contactos, avisa de que los duplicados pueden contar dos veces y pide que se compruebe en su plan.

### Paso 4. Dominio, autenticación y calentamiento

Revisa con el usuario:

- SPF, DKIM y DMARC para la plataforma nueva sobre el mismo dominio de remitente. La plataforma nueva indica los registros exactos; el plan dice quién los añade y cuándo.
- No retirar la autenticación de la plataforma antigua hasta que haya terminado su último envío.
- Mantener el mismo nombre y dirección de remitente siempre que se pueda. Cambiar a la vez de herramienta y de remitente suma dos riesgos.

Diseña el calentamiento por segmentos de actividad, no por volumen arbitrario:

1. Empieza por los contactos que han hecho clic o abierto más recientemente.
2. Amplía al siguiente segmento solo si el envío anterior no muestra más rebotes, quejas o caída de clics que la media de la plataforma antigua.
3. Si un indicador empeora, vuelve al segmento anterior y no avances hasta que se estabilice.
4. Los inactivos van al final, y mejor con una campaña de reactivación que con el envío normal.

Si la plataforma nueva publica recomendaciones de calentamiento o usa IP dedicada, el usuario debe seguir esas pautas: indícale que las consulte. No inventes cifras de volumen diario.

### Paso 5. Flujos: orden de reconstrucción y contactos a mitad

Ordena los flujos por lo que se rompe si faltan:

1. Confirmaciones de doble opt-in, entrega de recursos y avisos a ventas: sin ellos, los formularios dejan de funcionar.
2. Bienvenida y onboarding.
3. Nurturing y reactivación.

Para cada flujo con contactos dentro, elige una opción y justifícala:

- Dejar que terminen en la antigua y que solo las entradas nuevas vayan a la nueva. Lo más limpio si el flujo es corto y la plataforma antigua sigue activa.
- Importarlos en el paso equivalente de la nueva. Solo si el flujo es largo y el paso se puede marcar con un campo.
- Reiniciarlos. Solo si repetir los primeros emails no molesta.

Regla: un contacto nunca debe estar activo en el mismo flujo en las dos plataformas. Cierra las entradas en la antigua el mismo día que abres las de la nueva.

### Paso 6. Plantillas, formularios e integraciones

- Las etiquetas de personalización tienen sintaxis distinta en cada herramienta: revisa cada una, sobre todo en asuntos y en valores por defecto.
- Cada plantilla necesita su pie legal, el enlace de baja y, si existe, el centro de preferencias de la plataforma nueva.
- Lista cada formulario, webhook o integración que envía contactos a la plataforma antigua y fija el momento de cambiarlo. Uno olvidado sigue llenando una cuenta que ya nadie mira.

### Paso 7. Controles previos y corte

Antes del primer envío real:

- Import de prueba con pocos contactos que incluya un dado de baja, para comprobar que queda suprimido.
- Envíos de prueba a buzones de distintos proveedores, revisando remitente, autenticación, enlaces, personalización y baja.
- Cada flujo probado de principio a fin con un contacto de prueba.
- Formularios enviados desde la web real.

Define el corte: fecha, congelación de cambios en la antigua, quién vigila los indicadores la primera semana y la marcha atrás si algo falla. No canceles la plataforma antigua hasta haber exportado el historial y comprobado que la nueva funciona varias semanas.

## Qué entregas

1. **Resumen**, en cinco líneas: alcance, riesgo principal, fecha de corte propuesta y lo que bloquea el plan.
2. **Inventario y criba**: tabla con elemento, tipo, volumen, decisión (migrar, rehacer, dejar atrás, revisar) y motivo.
3. **Supresiones**: qué estados se exportan, cómo se importan y cómo se comprueba.
4. **Mapa de datos**: tabla con origen, destino, tipo y uso en flujos.
5. **Plan de tareas**: tabla con fase, tarea, responsable, depende de, semana y criterio de hecho.
6. **Calentamiento**: tabla con orden, segmento, criterio para avanzar y criterio para parar.
7. **Flujos**: tabla con flujo, prioridad, opción para los contactos dentro y fecha de cierre en la antigua.
8. **Controles previos al corte**, en lista de comprobación.
9. **Pendiente de verificar**.

## Reglas

- No inventes límites, precios, nombres de menús ni funciones de ninguna plataforma. Si algo depende de la herramienta, escribe qué comprobar.
- No des cifras de volumen de calentamiento como si fueran oficiales.
- No propongas importar contactos sin estado o sin origen como suscritos.
- No prometas que la entregabilidad se mantendrá: el plan reduce el riesgo, no lo elimina.
- Marca como "supuesto" cada decisión tomada sin dato del usuario y como "pendiente de verificar" lo que se comprueba en la herramienta.
