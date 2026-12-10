---
name: informe-mensual-google-ads
description: Convierte los exports de un mes de Google Ads (campañas, palabras clave, términos de búsqueda, cuota de impresiones) y los leads del CRM en un informe mensual con lectura del periodo, causas de cada variación separadas por palanca (volumen, coste por clic, conversión y calidad del lead), aprendizajes contrastados con el plan del mes anterior y un plan del mes siguiente con hipótesis y fecha de revisión. Úsala cuando pidan una plantilla de informe mensual de Google Ads, el reporting mensual de campañas de búsqueda, explicar por qué ha subido el coste por lead, preparar la reunión mensual con el cliente o con dirección, o decidir qué cambiar en la cuenta el mes que viene.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/informe-mensual-google-ads
---

# Informe mensual de Google Ads

Esta skill entrega el informe de un mes cerrado de Google Ads: qué pasó, qué palanca lo explica, qué se aprendió y qué se hace el mes siguiente. No es una auditoría de la cuenta ni reestructura campañas, y no presenta como hecho nada que no salga de los datos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Mes a informar** y referencias: mes anterior, mismo mes del año pasado y objetivo, si existe.
2. **Informe de campañas** del mes y del mes anterior: impresiones, clics, coste, conversiones por acción de conversión y, si se puede, cuota de impresiones perdida por presupuesto y por ranking.
3. **Informe de palabras clave y de términos de búsqueda** de los dos meses, con coste y conversiones.
4. **Leads del CRM** del periodo con fecha, campaña o UTM de origen y estado (descartado, cualificado, oportunidad, ganado), con importe si lo hay.
5. **Cambios hechos en la cuenta** durante el mes: pujas, presupuestos, anuncios, landings, conversiones. Si pueden, el historial de cambios exportado.
6. **Plan del mes anterior**: qué se iba a probar y con qué hipótesis.

Opcional: doce meses de histórico por campaña, la duración media del ciclo de venta y quién lee el informe.

Si falta el CRM, dilo en la primera línea: el informe se queda en conversiones de la plataforma y no puede hablar de calidad ni de coste por oportunidad. Si falta el plan anterior, la sección de aprendizajes se limita a lo que muestran los datos y se marca como incompleta.

## Proceso

### Paso 1. Comprueba que los números se pueden comparar

Antes de leer nada, revisa tres cosas:

- **Acciones de conversión**: si alguna se añadió, se quitó o cambió de principal a secundaria durante el mes, la columna de conversiones no es comparable con el mes anterior. Repórtalo y compara solo la acción que se mantuvo igual.
- **Retraso de conversiones**: la plataforma suele atribuir la conversión a la fecha del clic, así que los últimos días del mes seguirán sumando conversiones durante semanas. Si el export se sacó pocos días después de cerrar el mes, avisa de que la cifra está incompleta y compárala con el mes anterior sacado con el mismo retraso, o deja la conversión como provisional. El usuario debe comprobar en su cuenta cómo está configurada la atribución.
- **Plataforma contra CRM**: compara conversiones de formulario con leads del CRM con origen Google Ads. Una diferencia de más del 20% en cualquier dirección es un problema de medición, no de rendimiento, y va al principio del informe.

### Paso 2. Descompón la variación por palanca

No expliques el coste por lead con una frase. Descomponlo: coste por lead = coste por clic / tasa de conversión. Y el volumen de leads = impresiones × CTR × tasa de conversión.

Para cada campaña con peso en el gasto, di cuál de las piezas se movió y cuánto:

- **Impresiones** cayeron: mira la cuota perdida por presupuesto (te quedaste sin dinero) frente a la perdida por ranking (puja o calidad). Son arreglos opuestos.
- **CPC** subió: competencia en la subasta, cambio de estrategia de puja o entrada en consultas más caras. Revisa si cambió la mezcla de términos antes de culpar a la competencia.
- **Tasa de conversión** cayó: primero landing y formulario (cambios, errores, velocidad), luego mezcla de términos, por último el anuncio.

Filtra el ruido: con menos de 30 conversiones en una campaña, una variación del 30% puede ser azar. Dilo como "no concluyente" en vez de inventar una causa. Si hay histórico, compara la variación con lo que esa campaña oscila normalmente.

### Paso 3. Busca la causa en orden de coste de comprobación

Recorre las causas en este orden y etiqueta cada una como **confirmada**, **probable**, **descartada** o **no comprobable**:

1. Medición (paso 1).
2. Cambios propios en la cuenta o en la web, cruzando fechas con la serie diaria o semanal.
3. Presupuesto y calendario: días laborables, festivos, campañas pausadas.
4. Mezcla de términos de búsqueda: qué términos nuevos entraron con gasto y cuáles desaparecieron.
5. Subasta y mercado: solo si los datos de competencia lo sostienen.

Error típico: atribuir a "el algoritmo" o a "la competencia" lo que explica un cambio de puja hecho el día 14.

### Paso 4. Mira la calidad, no solo el volumen

Con los leads del CRM, calcula por campaña: leads, porcentaje cualificado, oportunidades, coste por lead cualificado y coste por oportunidad. Si el ciclo de venta es más largo que un mes, separa la cohorte del mes (leads creados ahora y su estado actual) de lo cerrado en el mes, que viene de meses anteriores.

Una campaña con CPL bajo y cero cualificados en dos meses seguidos es un hallazgo; una con CPL alto que genera las oportunidades, también. Revisa los términos de búsqueda de las campañas con peor calidad: suelen explicar la diferencia.

### Paso 5. Contrasta el plan anterior

Para cada acción del plan del mes pasado: ¿se hizo?, ¿qué decía la hipótesis?, ¿qué pasó? Clasifícala como **validada**, **refutada**, **sin datos suficientes** o **no ejecutada**. Un aprendizaje es algo que cambia una decisión futura: "los términos con 'gratis' no cualifican nunca" lo es; "hay que seguir optimizando" no.

### Paso 6. Escribe el plan del mes siguiente

Entre tres y cinco acciones, ordenadas por impacto esperado sobre leads cualificados o pipeline. Cada una con: qué se cambia, hipótesis, métrica que la valida, umbral y fecha de revisión. Si una acción no puede medirse en un mes con el volumen de la cuenta, dilo y alarga la revisión.

No metas más de un cambio grande por campaña a la vez: si cambias puja y landing en la misma semana, el mes que viene no sabrás cuál funcionó.

### Paso 7. Escribe la lectura del periodo al final

Cinco líneas como máximo, escritas cuando ya sabes qué pasó: resultado contra objetivo, la variación principal y su causa con su etiqueta, la calidad del lead y la decisión más importante del plan.

## Qué entregas

Un documento con estas secciones, en este orden:

1. **Lectura del periodo**: cinco líneas.
2. **Notas de medición**: lo que no cuadró y cómo afecta a la lectura. Si todo cuadra, una línea.
3. **Tabla resumen de la cuenta**: métrica | mes | mes anterior | variación | mismo mes año anterior | objetivo. Filas: inversión, impresiones, clics, CTR, CPC, conversiones, tasa de conversión, CPL, leads cualificados (CRM), coste por lead cualificado, oportunidades, pipeline creado.
4. **Tabla por campaña**: campaña | inversión | conversiones | CPL | variación CPL | palanca que se movió | leads cualificados | coste por cualificado | lectura en una frase.
5. **Causas de las variaciones**: una entrada por variación relevante, con la causa, su etiqueta y la evidencia (dato o fecha).
6. **Términos de búsqueda destacados**: hasta diez, los que más gasto movieron hacia bien o hacia mal, con la acción propuesta.
7. **Aprendizajes**: tabla acción del plan anterior | hipótesis | resultado | estado | qué cambia a partir de ahora.
8. **Plan del mes siguiente**: tabla acción | campaña | hipótesis | métrica y umbral | fecha de revisión.
9. **Pendiente de verificar**.

Longitud orientativa: lo que quepa en dos páginas sin las tablas.

## Reglas

- No inventes cifras, benchmarks del sector ni CPC "normales". Si no está en los datos, no hay número.
- No des una causa como confirmada sin evidencia en los datos o en el historial de cambios. Lo deducido va como **probable**; lo que no se puede comprobar, como **no comprobable**.
- No mezcles ni sumes conversiones de plataforma y leads del CRM como si fueran lo mismo, ni presentes las de plataforma como leads reales cuando hay CRM.
- No prometas resultados del plan. Las acciones son hipótesis con fecha de revisión.
- No describas la tabla en prosa: el texto explica lo que la tabla no dice.
- Si un dato depende de cómo esté configurada la cuenta (atribución, ventanas de conversión, acciones principales), pídele al usuario que lo compruebe en vez de suponerlo.
- Marca toda suposición con "(supuesto)" y llévala a "Pendiente de verificar".
