---
name: atribucion-ads-vs-crm
description: Cruza el export de conversiones de Google Ads con el export de leads del CRM por fecha, campaña y correo o identificador de clic para explicar por qué no coinciden. Separa diferencias de fecha y zona horaria, recuentos múltiples, conversiones fraccionadas o modeladas, duplicados, leads sin origen y leads que entraron por otra vía, y entrega la cifra real de leads por campaña con su nivel de confianza. Úsala cuando pregunten por qué no coinciden los leads de Google Ads y el CRM, cuando Google Ads diga más o menos leads que ventas, cuando haya que cuadrar conversiones con el CRM antes de un informe o de mover presupuesto entre campañas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/atribucion-ads-vs-crm
---

# Cuadre de leads entre Google Ads y CRM

Esta skill entrega un puente de cifras entre las conversiones que reporta Google Ads y los leads que hay en el CRM, y la cifra de leads reales por campaña. No arregla la medición ni evalúa la calidad de los leads: dice cuántos hay de verdad, de dónde viene cada diferencia y qué conviene corregir.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Periodo cerrado a comparar, a ser posible de al menos un mes completo.
2. Export de Google Ads por campaña y día con la acción de conversión de lead: conversiones, todas las conversiones si las tiene y, si existe, la columna de conversiones por fecha de conversión.
3. Export de leads del CRM del mismo periodo con fecha y hora de creación, correo, origen o fuente, campaña o UTM, y el identificador de clic (gclid) si se guarda.
4. Zona horaria de la cuenta de Google Ads y del CRM.
5. Qué acciones de conversión cuentan como lead, cómo están configuradas (contar una o todas, modelo de atribución, ventana) y si incluyen formularios nativos de Google Ads o llamadas.

Opcional y muy útil: export de la herramienta de formularios, plantilla de UTM que usa la cuenta y cambios recientes en la web, el formulario o la integración con el CRM.

Si falta algo, sigue con lo que haya y dilo al principio. Sin zona horaria, asume que pueden diferir y marca como dudosas las diferencias de los primeros y últimos días. Sin correo ni gclid en el CRM no hay cruce registro a registro: trabaja solo con conteos por campaña y día y baja la confianza de todo el resultado. La configuración de las acciones de conversión, que el usuario la compruebe en su cuenta; no la supongas.

## Proceso

### Paso 1. Alinear qué cuenta cada lado

Google Ads cuenta conversiones de las acciones que estén incluidas en la columna que se exporta. El CRM cuenta registros creados. Antes de comparar, fija:

- Qué acciones de conversión entran en el número de Google Ads. Si hay varias que se disparan con el mismo envío (por ejemplo, una etiqueta de la web y una importada de GA4), el mismo lead cuenta dos veces.
- Si la acción cuenta "todas" las conversiones por clic o "una". Con "todas", una persona que envía dos formularios suma dos.
- Si el modelo de atribución reparte el crédito entre varios clics: entonces aparecen decimales y una campaña puede tener 3,4 conversiones.
- Qué vista del CRM se compara. Debe ser leads nuevos creados en el periodo, sin filtrar por estado de cualificación.

Si una de estas definiciones no encaja, el resto del cuadre no tiene sentido. Dilo en el veredicto y propón con qué subconjunto comparar.

### Paso 2. Misma fecha, mismo reloj

La columna de conversiones de Google Ads suele asignar la conversión al día del clic, no al día en que se envió el formulario. El CRM usa la fecha de creación del registro. Con ciclos de días entre clic y envío, un periodo cerrado pierde leads por un lado y gana por otro.

- Si existe la columna por fecha de conversión, úsala para comparar.
- Si no, compara periodos largos y avisa de que los extremos del periodo descuadran por diseño.
- Pasa todas las horas a la misma zona horaria. Los envíos cercanos a medianoche cambian de día.
- Las conversiones de los últimos días pueden seguir llegando: no cuadres un periodo que acaba ayer.

### Paso 3. Cruce registro a registro

Si el CRM tiene gclid, cruza por gclid. Si no, por correo normalizado (minúsculas, sin espacios) y fecha. Clasifica cada lead del CRM en una de estas categorías:

- **Con origen Google Ads verificable**: tiene gclid o UTM de Google Ads de una campaña que existe en el export.
- **Con origen Google Ads dudoso**: dice "Google" o "paid" sin campaña, o la campaña no coincide con ningún nombre del export. Revisa variantes de nombre antes de darlo por perdido: mayúsculas, renombrados, abreviaturas.
- **Sin origen**: campo vacío, "directo" o "desconocido". Son el grupo que más se discute: si su volumen sube los mismos días que suben las conversiones en Google Ads, es probable que parte sean leads de anuncios que perdieron las UTM. Dilo como hipótesis, no como cifra.
- **Otra vía**: orgánico, LinkedIn, evento, importación, alta manual. No deben compararse con Google Ads.

Error típico: dar por hecho que todo lead sin origen es de Google Ads porque así cuadra el total.

### Paso 4. Duplicados en cada lado

En el CRM, agrupa por correo: una persona que vuelve a enviar el formulario puede crear un registro nuevo o actualizar el existente, según la integración. En Google Ads, busca días donde las conversiones doblan casi exacto a los leads: suele ser una etiqueta que se dispara dos veces o dos acciones que cuentan el mismo envío. Cuenta personas únicas y envíos por separado.

Quita también spam y pruebas internas del CRM (correos de la propia empresa, dominios de prueba, nombres sin sentido) y señálalos aparte.

### Paso 5. Lo que Google Ads cuenta y el CRM no ve

Revisa estas causas, cada una con su evidencia o marcada como no comprobable:

- Formularios nativos de Google Ads o llamadas que no se sincronizan con el CRM.
- Conversiones modeladas o estimadas por la plataforma, que no corresponden a un registro concreto. Si el usuario no puede distinguirlas en su export, no les asignes un número.
- Formularios que disparan la conversión pero fallan al crear el registro en el CRM: busca días con conversiones y cero leads.
- Conversiones atribuidas a campañas de marca que en el CRM aparecen como orgánico o directo.

### Paso 6. Puente de cifras y cifra real por campaña

Monta el puente desde el total de Google Ads hasta los leads del CRM con origen Google Ads verificable, restando o sumando cada causa con su volumen. Lo que no se explique queda como residuo, a la vista. Si el residuo supera el 15 % del total, no presentes la cifra por campaña como cerrada: di que hay una causa sin encontrar.

La cifra real por campaña es la de leads únicos del CRM con origen verificable, más un rango que añade los de origen dudoso que se pueden asignar con criterio. Nunca repartas los leads sin origen en proporción a las conversiones de Google Ads.

## Qué entregas

1. **Veredicto**, en tres o cuatro líneas: diferencia total, causa principal, cifra real de leads de Google Ads y confianza (alta, media o baja).
2. **Definiciones usadas**: acciones de conversión incluidas, vista del CRM, zona horaria, criterio de fecha y periodo.
3. **Puente de cifras**: tabla con columnas Causa, Leads, Evidencia, Confianza. Primera fila, total de Google Ads; última, leads verificables del CRM; penúltima, residuo.
4. **Tabla por campaña**: Campaña, Conversiones Google Ads, Leads CRM verificables, Leads CRM dudosos, Diferencia, Causa principal, Cifra real (rango).
5. **Días anómalos**: fechas con descuadre fuera de lo habitual y qué apuntan.
6. **Arreglos priorizados** por volumen que explican: qué cambiar, dónde y quién suele poder hacerlo.
7. **Pendiente de verificar**: todo lo que depende de configuración o datos que no se han visto.

Extensión: lo que haga falta para las tablas; el texto, breve.

## Reglas

- No inventes configuraciones de la cuenta ni nombres de menús. Si una causa depende de cómo está configurada una acción, pide al usuario que lo compruebe.
- No asignes leads sin origen a campañas para que cuadre el total.
- No pongas cifra a la pérdida por consentimiento, bloqueadores o conversiones modeladas si no está en los datos. Se nombra como posible causa del residuo y punto.
- Cada línea del puente lleva evidencia: filas concretas, fechas o patrón. Sin evidencia, se marca "suposición".
- No prometas que con los arreglos los números coincidirán: las dos herramientas cuentan cosas distintas y siempre quedará algo de diferencia.
- Con menos de 30 leads en el periodo, avisa de que las proporciones por campaña son poco fiables y propón ampliar el rango.
- Trata los correos como datos personales: no los repitas en la respuesta más allá de lo imprescindible para señalar un caso.
