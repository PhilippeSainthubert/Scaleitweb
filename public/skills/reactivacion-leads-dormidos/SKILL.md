---
name: reactivacion-leads-dormidos
description: Analiza el export de leads del CRM que llevan tiempo sin actividad, separa los recuperables de los que hay que archivar o suprimir, los prioriza por ajuste al ICP e historial de intención y entrega la lista por tramos con el dueño, el canal y el ángulo de reactivación de cada lead. Trabaja lead a lead, no con una campaña masiva. Úsala cuando pregunten qué hacer con los leads antiguos del CRM, cómo reactivar leads dormidos, cómo recuperar leads fríos, qué leads viejos merece la pena volver a contactar o cómo limpiar los leads que nadie trabaja.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/reactivacion-leads-dormidos
---

# Plan de reactivación de leads dormidos

Esta skill entrega la lista de leads dormidos repartida en tramos, con lo que se hace con cada uno, quién lo hace y con qué ángulo. No escribe la secuencia completa de correos ni toca oportunidades abiertas, salvo que lo pidan de forma explícita.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El export de leads o contactos sin actividad reciente, con al menos: nombre, email, empresa, cargo, origen, fecha de alta, fecha de la última actividad del lead y estado del lead.
2. Qué vende la empresa, a quién y cuánto dura de media la venta.
3. El ICP: sector, tamaño, cargos que deciden y geografía. Si no existe por escrito, una lista de clientes actuales con sector y tamaño.
4. Cuántos contactos personales nuevos a la semana puede asumir ventas.

Opcional y muy útil: historial por lead (reuniones, respuestas, formularios de intención alta, oportunidades perdidas y su motivo), notas de los comerciales, estado de consentimiento y bajas, y las novedades reales de la empresa desde entonces.

Si falta el ICP, trabaja con los clientes actuales y marca el ajuste como "supuesto". Si falta el historial, no inventes intención: esos leads puntúan 0 en historial y lo dices en el resumen.

## Proceso

### Paso 1. Definir qué es dormido en este caso

Fija la ventana con la duración de la venta, no con un número redondo. Como punto de partida: dormido es quien lleva sin actividad propia más del doble del ciclo medio de venta, con un mínimo de 90 días. Explica el corte que usas y permite cambiarlo.

Cuenta solo actividad del lead: respuesta, reunión, formulario, clic, visita registrada a precios o demo. Una tarea creada por un comercial, un correo sin respuesta o un cambio de propietario no son actividad. Las aperturas tampoco deciden: las protecciones de privacidad las inflan y las ocultan. Si el export no separa la actividad del lead de la del equipo, avísalo antes de seguir.

Excluye del análisis, con su recuento: clientes actuales y antiguos (van a su responsable de cuenta), leads con oportunidad abierta (son pipeline) y duplicados evidentes. Si los duplicados son muchos, recomienda limpiar antes.

### Paso 2. Apartar lo que no se toca

Antes de puntuar, separa dos bloques.

**Suprimir** (no se vuelve a contactar y se marca en el CRM para que no entre en ninguna lista):

- Pidió la baja, pidió no ser contactado o marcó un correo como spam.
- Rebote duro o dominio que ya no existe.
- Competidores, proveedores, estudiantes o candidatos a empleo.
- Sin base legal clara para comunicación comercial según cómo entró. No decidas tú la parte jurídica: lista los casos dudosos y pide que los revise quien lleve protección de datos.

**Archivar** (se conserva, sale de cualquier acción activa):

- Fuera de ICP en un criterio excluyente: sector que no vendéis, tamaño muy por debajo del mínimo, país donde no operáis.
- Sin historial y sin ajuste: importados de una lista o de un evento sin ninguna interacción posterior.
- Empresa cerrada o absorbida, si consta.

El error típico es meterlos en la campaña "por si acaso": escribir a quien pidió no recibir nada o a direcciones muertas daña el dominio de envío y no recupera a nadie.

### Paso 3. Comprobar que la persona sigue ahí

Para cada lead que queda, mira si los datos siguen siendo ciertos: dominio del email coherente con la empresa, sin rebotes blandos repetidos. Si tienes búsqueda web o un perfil actualizado, úsalo; si no, marca "pendiente de verificar".

Un cambio de empresa son dos posibles leads: la persona en su nueva empresa, si encaja con el ICP, y la cuenta antigua, que necesita un contacto nuevo. Anota los dos.

### Paso 4. Puntuar ajuste al ICP de 0 a 3

- 3: cumple todos los criterios del ICP y el cargo decide o influye directamente.
- 2: encaja la empresa, pero el cargo es periférico, o encaja el cargo y la empresa está en el límite de tamaño.
- 1: encaje parcial, sin ningún criterio excluyente.
- 0: no se puede valorar con los datos.

Usa solo los criterios que te han dado. No deduzcas el sector por el nombre de la empresa sin decirlo.

### Paso 5. Puntuar historial de intención de 0 a 3

Toma la señal más alta que llegó a dar el lead:

- 3: tuvo reunión o demo, se le abrió oportunidad o respondió con interés.
- 2: pidió precio, contacto o demo sin llegar a reunión, o respondió "ahora no" con un motivo.
- 1: descargó contenido, se apuntó a un webinar o rellenó un formulario de baja intención.
- 0: alta sin interacción, importado o sin datos.

Si la señal tiene más del triple del ciclo de venta, réstale un punto: la situación de esa empresa probablemente ya es otra. Si hay motivo de pérdida o nota, guárdalo: decide el ángulo en el paso 7.

### Paso 6. Repartir en tramos y cuadrar con la capacidad

| Tramo | Regla | Quién | Cómo |
|---|---|---|---|
| A | Ajuste 3 e historial 2 o 3, o ajuste 2 e historial 3 | Comercial que lo conoce, o el más cercano | Mensaje personal, uno a uno |
| B | Ajuste 2 o 3 e historial 1, o ajuste 2 e historial 2 | Ventas o SDR | Secuencia corta personalizada por grupo |
| C | Ajuste 1 con cualquier historial, ajuste 2 o 3 con historial 0, o ajuste 0 con historial 2 o 3 | Marketing | Nurturing por tema, sin presión comercial |
| Archivar | Lo apartado en el paso 2, y ajuste 0 con historial 0 o 1 | Nadie | Sale de las listas activas |

Con esta tabla, cada combinación de ajuste e historial cae en un solo tramo. Si un lead no encaja en ninguna fila, revisa la puntuación antes de inventar una excepción.

Compara el tramo A con la capacidad semanal de ventas. Si no cabe en cuatro semanas, sube el listón (solo historial 3) y pasa el resto a B. Si es muy pequeño, comprueba si el historial está incompleto antes de rebajar la regla.

### Paso 7. Elegir el ángulo de cada lead

Un ángulo es un motivo real para escribir hoy. Sale del cruce entre por qué se durmió y qué ha cambiado desde entonces:

- Se durmió por timing o presupuesto: vuelve a la fecha que dio o al nuevo ejercicio, con una pregunta concreta.
- Eligió a un competidor: pregunta cómo le va al cumplirse el periodo típico de revisión, sin atacar al competidor.
- Faltaba algo del producto: solo si ese algo ya existe, y dilo con precisión.
- Nunca respondió: un recurso útil ligado a lo que descargó, con salida fácil.
- Cambió de empresa: enhorabuena breve y la conexión con su nueva situación.
- Cambio en su empresa (crecimiento, oferta de empleo relacionada): solo si consta, con la fuente.

Si ningún hecho sostiene el ángulo, el lead no es de tramo A: bájalo a B o C. Prohibido el "solo quería saber si seguías interesado".

### Paso 8. Fijar la salida y los estados

Para cada tramo, escribe qué pasa si no hay respuesta: cuántos intentos, en cuánto tiempo y a qué estado pasa después (C, archivado o suprimido). Propón los valores de estado o motivo que hay que crear en el CRM para que estos leads no vuelvan a mezclarse con el resto. Sin esa regla, dentro de seis meses habrá que repetir el trabajo con la misma lista.

## Qué entregas

1. **Resumen**, en cinco a ocho líneas: total analizado, corte de días usado, excluidos, suprimidos, archivados y recuento por tramo, y las dos limitaciones más importantes de los datos.
2. **Tabla de leads de los tramos A y B** con estas columnas: nombre, empresa, cargo, ajuste (0-3), historial (0-3), tramo, señal más alta y fecha, motivo del parón, ángulo, dueño, canal, estado de verificación.
3. **Tramo C agrupado por tema de interés**, con recuento y el contenido que encaja a cada grupo.
4. **Lista de suprimir y archivar** con el motivo de cada lead y el valor que hay que poner en el CRM.
5. **Reglas de salida por tramo** y estados nuevos del CRM.
6. **Pendiente de verificar**: datos dudosos, cambios de empresa sin confirmar, casos de base legal que revisar.

Si hay más de 200 leads en A y B, entrega la tabla completa como CSV y en el texto solo los 20 primeros del tramo A.

## Reglas

- No inventes intención, motivos de pérdida, cargos ni novedades. Lo que no esté en los datos queda en blanco o como "supuesto".
- Marca como "supuesto" cualquier puntuación basada en una deducción, y como "pendiente de verificar" cualquier dato que dependa de una fuente externa no comprobada.
- No prometas tasas de respuesta ni de recuperación. Entregas una priorización y su criterio, no un resultado.
- No borres registros: suprimir es marcar para no contactar, archivar es sacar de las listas activas. Ninguno recibe mensajes.
- Si los datos no separan la actividad del lead de la del equipo, no presentes el resultado como definitivo.
