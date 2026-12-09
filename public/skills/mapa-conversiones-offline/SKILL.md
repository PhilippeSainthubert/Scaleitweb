---
name: mapa-conversiones-offline
description: Decide qué eventos del embudo B2B conviene subir a Google Ads como conversiones offline, con qué valor, en qué ventana de días y con qué campo de identificador, partiendo de las etapas del CRM y de un export de oportunidades. Mide la cobertura real del identificador de clic antes de prometer nada, calcula el valor de cada etapa con las tasas de paso históricas, comprueba que el desfase entre el clic y el evento cabe en la ventana de importación y entrega el mapa de campos hacia la plantilla de importación. Úsala cuando pidan cómo configurar conversiones offline en Google Ads, qué etapa del CRM subir como conversión, qué valor dar a un lead cualificado o a una oportunidad, por qué no casan las conversiones importadas o cómo conectar el CRM con la plataforma de anuncios.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/mapa-conversiones-offline
---

# Mapa de conversiones offline

Esta skill entrega el mapa de qué eventos del CRM se suben a Google Ads, con qué valor, con qué identificador y cada cuánto, más el mapa de campos hacia la plantilla de importación. No implementa la integración, no escribe código y no sube nada: deja el plan listo para que lo ejecute quien tenga los accesos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de proponer nada.

Obligatorio:

1. Lista de etapas del CRM, en orden, con el criterio de entrada de cada una y si la fecha de entrada se registra sola o la pone una persona.
2. Export de oportunidades de los últimos 12 meses, con fecha de creación del lead, fecha de entrada en cada etapa, etapa actual o motivo de cierre, importe y origen.
3. Qué campo del CRM guarda el identificador de clic de Google, si existe, y en qué objeto vive (contacto, empresa u oportunidad).
4. Qué conversiones hay hoy en la cuenta de Google Ads, cuáles cuentan para pujar y qué estrategia de puja se usa.
5. Quién puede ejecutar la subida y con qué herramienta: carga manual del fichero, conector del CRM o automatización propia.

Opcional y muy útil: volumen mensual por etapa, tasa de paso entre etapas calculada por el equipo, política de consentimiento de datos de los formularios, y un fichero de ejemplo de la plantilla de importación descargada de la cuenta.

Si falta el export de oportunidades, para: sin fechas reales no se pueden calcular ni valores ni ventanas, y lo demás serían opiniones. Si falta el campo de identificador, sigue: el paso 2 contempla ese caso y cambia la recomendación.

## Proceso

### Paso 1. Qué etapas son candidatas

Recorre las etapas y descarta las que no cumplan las cuatro condiciones:

- **Fecha fiable.** La entrada en la etapa se registra automáticamente. Una etapa que un comercial mueve cuando se acuerda tiene fechas inventadas, y la ventana calculada sobre ellas no vale.
- **Criterio verificable.** "Interesado" no es un evento. "Reunión celebrada" o "propuesta enviada" sí lo son.
- **Volumen.** Una etapa con un puñado de registros al mes sube señal que la plataforma no puede aprender. Dilo y propón la etapa anterior.
- **Dirección única.** Si los registros entran y salen de la etapa, define qué cuenta: la primera entrada, y dilo explícitamente.

Elige dos o tres eventos, no más. El patrón que suele funcionar en B2B es un evento intermedio de calidad (lead cualificado por ventas o reunión celebrada) que es el que se usa para pujar, y un evento de cierre (cliente ganado con su importe) que se sube para medir y para alimentar la puja por valor cuando haya volumen. Subir todas las etapas no da más información: da varias señales correlacionadas que se pisan entre ellas.

Error típico: subir el MQL. Si el MQL ya se mide con el formulario de la web, el evento offline no añade nada y duplica el conteo.

### Paso 2. Identificador y cobertura real

Antes de hablar de valores, mide cuántos registros se pueden casar con un clic.

- Cuenta qué porcentaje de las oportunidades del último trimestre tiene el identificador de clic guardado y no vacío. Ese es tu techo de cobertura.
- Comprueba que el identificador sobrevive al recorrido. El fallo más repetido: el campo se rellena en el contacto al enviar el formulario, la conversión se sube desde la oportunidad y nadie copió el valor de un objeto al otro. Revisa también qué pasa al deduplicar y al fusionar registros.
- Si no hay identificador de clic o la cobertura es baja, la vía alternativa es casar por datos de contacto cifrados (correo o teléfono normalizados y convertidos a hash). Requiere que el formulario recoja ese dato y que el consentimiento lo permita. Comprueba en la documentación oficial de Google Ads qué admite hoy esa vía y qué formato de hash espera, en vez de dar por buena ninguna especificación de memoria.
- Umbrales de trabajo, no oficiales: por debajo del 50% de cobertura, la señal importada está sesgada hacia los canales que conservan el identificador y no debe usarse para pujar todavía. Entre el 50% y el 80%, sirve para pujar si se declara el sesgo. Por encima del 80%, se puede confiar.
- Si la cobertura sale baja, el primer entregable deja de ser el mapa de valores y pasa a ser el arreglo de la captura del identificador. Dilo en la primera línea.

### Paso 3. Valor de cada evento

Decide una convención y respétala en todos los eventos: o valor bruto del contrato, o margen bruto. Mezclarlas hace ilegible cualquier comparación de ROAS.

Para el evento de cierre, el valor es el importe real de la oportunidad ganada. En recurrente, usa el valor del primer año salvo que la empresa acepte otra cosa, y déjalo escrito.

Para el evento intermedio, el valor es el esperado: importe medio de las ganadas multiplicado por la tasa histórica de paso de esa etapa a ganada, calculada sobre el export, no sobre la probabilidad que el CRM muestra por defecto. Calcula la tasa con oportunidades ya resueltas (ganadas o perdidas) y deja fuera las abiertas: incluirlas infla la tasa.

Si hay segmentos con comportamiento muy distinto (tamaño de empresa, línea de producto, país), da un valor por segmento siempre que cada uno tenga suficiente histórico resuelto. Si no, usa un valor único y márcalo como supuesto. Fija una fecha de recálculo trimestral: un valor esperado congelado un año es un valor equivocado.

### Paso 4. Ventana y desfase

Sobre el export, calcula para cada evento candidato los días entre el clic (o la creación del lead, si no hay fecha de clic) y la entrada en la etapa. Da la mediana y el percentil 75.

- Si el percentil 75 del evento supera el límite de días que la plataforma acepta entre clic y conversión importada, ese evento perderá una parte grande de los registros tarde o temprano. Comprueba el límite vigente en la documentación oficial de Google Ads antes de cerrar la decisión, y recoge la fecha de la comprobación.
- Criterio de trabajo para elegir el evento de puja: la mediana debería caber holgadamente dentro de la ventana, con margen para subidas semanales. Si no cabe, el evento de puja baja una etapa y el evento tardío se queda solo para informes.
- Documenta cuántos registros quedarían fuera por desfase. Es el coste de la decisión y tiene que estar a la vista.

### Paso 5. Mecánica de subida

- **Frecuencia.** Diaria si hay automatización, semanal si es manual. Más espaciado retrasa el aprendizaje de la puja sin ahorrar trabajo real.
- **Retroactivo.** Define una primera carga histórica con los registros que aún caen dentro de la ventana, separada del proceso recurrente.
- **Correcciones.** Define qué pasa si una oportunidad subida como ganada se cierra como perdida o cambia de importe. La plataforma admite ajustar o retirar conversiones ya importadas: comprueba en su documentación qué permite hoy y deja escrito el procedimiento.
- **Formato.** Descarga la plantilla de importación desde la propia cuenta y usa sus columnas tal cual, sin renombrarlas. Comprueba qué zona horaria y qué formato de fecha espera, y cuál es la moneda declarada.
- **Prueba.** Primera subida con un lote pequeño, comprobación de cuántos registros casan y solo entonces el resto.

### Paso 6. Configuración y conteo

Deja escrito, para cada acción de conversión nueva: nombre con un patrón reconocible, categoría, si cuenta para pujar o solo para informar, y si cuenta una vez por clic o todas. En B2B, un evento de embudo cuenta una vez.

Regla importante: solo una de las acciones importadas debe contar para pujar. Si suben a la vez el evento intermedio y el de cierre y las dos cuentan, la campaña optimiza una señal mezclada y el CPA deja de significar nada. Revisa además qué conversiones web siguen contando, porque sumar formulario y lead cualificado es el mismo error.

### Paso 7. Qué vigilar después

- Porcentaje de registros subidos que casan con un clic. Si cae de golpe, algo se rompió en la captura del identificador.
- Diferencia entre lo que cuenta el CRM y lo que muestra la plataforma. Nunca cuadrará al cien por cien: fija un margen aceptable y una alerta cuando se supere.
- Caída de volumen al cambiar la señal de puja. Es esperable los primeros días y no es motivo para volver atrás antes de que termine el aprendizaje.

## Qué entregas

1. **Veredicto**, en cinco líneas: qué evento se usa para pujar, cuál solo para informar, cobertura del identificador, si la ventana da margen y cuál es el bloqueo principal si lo hay.
2. **Tabla de eventos**, con estas columnas: etapa del CRM, nombre de la acción de conversión, uso (pujar o informar), identificador, valor, origen del valor, mediana y percentil 75 de días, frecuencia de subida, cuenta para pujar sí o no.
3. **Tabla de cobertura**: objeto del CRM, campo del identificador, porcentaje relleno, dónde se pierde y qué arreglar.
4. **Tabla de valores**: evento, cálculo paso a paso, tasa usada, número de oportunidades resueltas sobre las que se calcula, fecha de recálculo.
5. **Mapa de campos**: columna de la plantilla de importación, campo de origen en el CRM, transformación necesaria (formato de fecha, normalización, hash) y qué hacer si viene vacío.
6. **Plan de puesta en marcha**: carga histórica, prueba, ritmo recurrente, responsable de cada paso y qué revisar la primera semana.
7. **Supuestos y pendiente de verificar**: todo lo que no sale del export y todo lo que hay que confirmar en la documentación de la plataforma.

## Reglas

- No inventes tasas de paso, importes ni porcentajes de cobertura. Si no están en el export, pídelos o trabaja con un rango marcado como supuesto dentro de la tabla.
- No cites límites de días, formatos de fichero ni nombres de columnas de Google Ads de memoria. Describe qué hay que comprobar y pide que se verifique en la documentación oficial.
- No presentes los umbrales de cobertura ni los criterios de ventana como reglas de la plataforma. Son criterios de trabajo y deben aparecer como tales.
- No recomiendes subir una etapa cuya fecha la introduce una persona a mano sin avisar de que la ventana calculada sobre ella no es fiable.
- No propongas más de un evento contando para pujar a la vez.
- No prometas que mejorará el CPA, el volumen ni el ROAS. La skill define la señal, no el resultado.
- Si el identificador no se captura, dilo en la primera línea de la entrega: ningún mapa de valores sirve de nada hasta que eso esté resuelto.
