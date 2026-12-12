---
name: informe-mensual-email
description: Convierte los exports del mes de la plataforma de email, los datos de Google Analytics y el CRM en el informe mensual del canal email de una empresa B2B, con evolución de la base y de los envíos, campañas y flujos automáticos por separado, aportación al pipeline distinguiendo origen e influencia, aprendizajes contrastados con el plan anterior y un plan del mes siguiente con hipótesis y fecha de revisión. Úsala cuando pidan un informe de resultados de email marketing, una plantilla de informe mensual de email, el reporting de newsletter y nurturing, explicar a dirección qué aporta el email al pipeline o preparar la reunión mensual del canal.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/informe-mensual-email
---

# Informe mensual de email marketing

Esta skill entrega el informe de un mes cerrado del canal email: cómo evolucionó la base, qué rindieron campañas y flujos, qué aportó al pipeline, qué se aprendió y qué se hace el mes siguiente. No diagnostica una campaña suelta en profundidad, no audita la entregabilidad técnica y no presenta como hecho nada que no salga de los datos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Mes a informar** y referencias: mes anterior, mismo mes del año pasado y objetivo, si existe.
2. **Export de envíos** de la plataforma de email del mes y del anterior: por cada envío, fecha, nombre, segmento, enviados, entregados, rebotes (duros y blandos si los separa), aperturas, clics, bajas y quejas. Las campañas puntuales y los flujos automáticos, identificados.
3. **Evolución de la base**: contactos enviables al inicio y al final del mes, altas por fuente, bajas y contactos suprimidos.
4. **Sesiones y conversiones de Google Analytics** con medio email, desglosadas por campaña (la UTM).
5. **Export del CRM**: leads y oportunidades del periodo con fuente original y, si se puede, la lista de contactos que hicieron clic en un email del mes con su estado actual e importe.
6. **Plan del mes anterior** y cambios hechos: plantillas, segmentos, remitente, dominio, frecuencia, flujos nuevos o pausados.

Opcional: doce meses de histórico, duración media del ciclo de venta y quién lee el informe.

Si falta el CRM, dilo en la primera línea: el informe se queda en métricas de envío y tráfico y no puede hablar de pipeline. Si falta GA4, la parte de tráfico sale solo de los clics de la plataforma y se marca así. Si falta el plan anterior, los aprendizajes se limitan a lo que muestran los datos y se marcan como incompletos.

## Proceso

### Paso 1. Comprueba qué métricas se pueden creer

Antes de comparar, revisa:

- **Aperturas**: algunos clientes de correo precargan las imágenes por privacidad y registran aperturas que nadie hizo. Si la plataforma separa aperturas automáticas o de máquina, usa las otras. Si no, trata la tasa de apertura como señal de tendencia y nunca como criterio para decidir qué asunto ganó o quién está interesado.
- **Clics de robots**: los filtros de seguridad corporativos pulsan enlaces al recibir el correo. Señal: clics en todos los enlaces del email en el mismo segundo, nada más enviarlo. Si la plataforma no los filtra, avisa de que el clic está inflado y apóyate en las sesiones de GA4 con interacción.
- **Comparabilidad**: si cambió la plataforma, la definición de contacto activo, el filtrado de robots o el etiquetado UTM, el mes no es comparable en esa métrica. Repórtalo y compara solo lo que se midió igual.
- **Cuadre plataforma contra GA4**: clics frente a sesiones de la misma campaña. Una campaña con clics y casi ninguna sesión suele tener la UTM rota o el enlace mal; va a notas de medición.

### Paso 2. Lee la salud de la base

Calcula el crecimiento neto: altas menos bajas, rebotes duros y supresiones. Una base que crece pero pierde contactos de las cuentas objetivo no está creciendo; si el CRM lo permite, sepáralos.

Revisa rebotes, quejas y bajas por envío, no solo en total. Un envío con el doble de quejas o bajas que tu propia media es un hallazgo aunque el mes parezca normal. Si rebotes o quejas suben de forma sostenida, va al principio del informe con la recomendación de auditar la entregabilidad aparte; los umbrales de los grandes proveedores de correo los comprueba el usuario en su documentación vigente.

### Paso 3. Separa campañas y flujos

Nunca mezcles en una sola cifra envíos puntuales y automatizaciones: tienen públicos, volúmenes y objetivos distintos.

- **Campañas**: por envío, tasa de clic sobre entregados, clics únicos sobre aperturas cuando las aperturas sean fiables, bajas y conversiones en GA4. Compara cada envío con la mediana de los tres meses anteriores del mismo tipo (newsletter, promoción, evento), no con el mejor envío del año.
- **Flujos**: por flujo, contactos que entraron, porcentaje que llegó al final, clics por paso y conversiones. Un flujo que no recibe entradas o en el que casi nadie llega al tercer paso tiene un problema de disparador o de contenido, no de asunto.

Filtra el ruido: con menos de 20 clics o de 1.000 entregados en un envío, una variación del 30% puede ser azar. Márcala como no concluyente en vez de buscarle causa.

### Paso 4. Busca la causa en orden de coste de comprobación

Para cada variación relevante, recorre y etiqueta como **confirmada**, **probable**, **descartada** o **no comprobable**:

1. Medición (paso 1).
2. Cambios propios: segmento, plantilla, remitente, hora, frecuencia, flujos tocados, cruzando fechas.
3. Volumen y calendario: menos envíos, festivos, puentes.
4. Contenido y oferta: tema, CTA, tipo de recurso.
5. Entregabilidad: solo si rebotes, quejas o la caída de aperturas en un proveedor concreto lo sostienen.

Error típico: atribuir al asunto una caída que explica haber enviado a un segmento más frío.

### Paso 5. Mide la aportación al pipeline

Separa tres cosas que se suelen confundir:

- **Origen**: leads cuya fuente original es email (altas de newsletter, formularios desde un email). Normalmente pocos.
- **Conversión directa**: conversiones en GA4 de sesiones con medio email.
- **Influencia**: oportunidades creadas en el mes, o en una ventana que fijes según el ciclo, en cuentas con al menos un clic real en un email antes de crearse. Indica la ventana usada.

La influencia no es causalidad. Si tienes datos, compara la tasa de oportunidad de los contactos que hicieron clic con la de los que recibieron los mismos envíos y no hicieron clic, dentro del mismo segmento. Si es parecida, el email coincide con gente ya activa, no la mueve. Si el ciclo es más largo que un mes, informa también la cohorte: contactos que hicieron clic hace tres o seis meses y en qué etapa están.

Nunca sumes origen, conversión directa e influencia: se solapan.

### Paso 6. Contrasta el plan anterior

Para cada acción del mes pasado: ¿se hizo?, ¿qué decía la hipótesis?, ¿qué pasó? Clasifícala como **validada**, **refutada**, **sin datos suficientes** o **no ejecutada**. Un aprendizaje cambia una decisión: "los envíos con un solo enlace a un recurso sacan más sesiones con interacción que la newsletter de diez enlaces" lo es; "hay que seguir mejorando el contenido" no.

### Paso 7. Escribe el plan del mes siguiente

Entre tres y cinco acciones, ordenadas por impacto esperado en pipeline o en salud de la base. Cada una con qué se cambia, hipótesis, métrica que la valida, umbral y fecha de revisión. Si el volumen no permite medirla en un mes, dilo y alarga la revisión. No cambies segmento y contenido a la vez en el mismo envío si quieres saber cuál funcionó.

### Paso 8. Escribe la lectura del periodo al final

Cinco líneas como máximo: resultado contra objetivo, salud de la base, la variación principal con su causa y etiqueta, la aportación al pipeline con su tipo y la decisión más importante del plan.

## Qué entregas

Un documento con estas secciones, en este orden:

1. **Lectura del periodo**: cinco líneas.
2. **Notas de medición**: aperturas, robots, UTM y cambios de definición. Si todo cuadra, una línea.
3. **Salud de la base**: métrica | mes | mes anterior | variación | objetivo. Filas: contactos enviables, altas, bajas, rebotes duros, quejas, crecimiento neto, contactos en cuentas objetivo si hay dato.
4. **Campañas**: envío | fecha | segmento | entregados | tasa de clic | bajas | sesiones GA4 | conversiones | frente a la mediana | lectura en una frase.
5. **Flujos**: flujo | entradas | llegan al final | clics | conversiones | variación | lectura en una frase.
6. **Aportación al pipeline**: tipo (origen, conversión directa, influencia) | leads | oportunidades | importe | ventana o regla usada.
7. **Causas de las variaciones**: una entrada por variación, con causa, etiqueta y evidencia.
8. **Aprendizajes**: acción del plan anterior | hipótesis | resultado | estado | qué cambia.
9. **Plan del mes siguiente**: acción | campaña o flujo | hipótesis | métrica y umbral | fecha de revisión.
10. **Pendiente de verificar**.

Longitud orientativa: lo que quepa en dos páginas sin las tablas.

## Reglas

- No inventes cifras ni tasas de apertura o clic "normales del sector". Las comparaciones son contra el propio histórico.
- No uses las aperturas para declarar ganadores ni para medir interés si no están filtradas.
- No des una causa como confirmada sin evidencia en los datos o en los cambios registrados. Lo deducido va como **probable**.
- No presentes la influencia como ingresos generados por el email ni sumes los tres tipos de aportación.
- No prometas resultados del plan: las acciones son hipótesis con fecha de revisión.
- No cuentes la tabla en prosa: el texto explica lo que la tabla no dice.
- Si un dato depende de la configuración de la plataforma (filtrado de robots, qué cuenta como apertura, ventana de atribución), pide al usuario que lo compruebe.
- Marca toda suposición con "(supuesto)" y llévala a "Pendiente de verificar".
