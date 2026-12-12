---
name: metricas-campana-outbound
description: Analiza las métricas de una campaña de outbound en frío a partir del export de la herramienta de secuencias y, si lo hay, del CRM. Calcula entrega, apertura, respuesta, respuestas positivas y reuniones por paso de la secuencia y por segmento, con los denominadores correctos, separa lo que tiene muestra de lo que no, localiza el punto donde se rompe el embudo y dice qué cambiar primero. Úsala cuando pidan analizar una campaña en frío, cuáles son las métricas de una campaña de outbound, por qué una secuencia no genera reuniones, qué paso o qué segmento funciona mejor, o qué tocar antes en una campaña de cold email.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/metricas-campana-outbound
---

# Analizar métricas de una campaña en frío

Esta skill entrega el embudo de una campaña de outbound por paso y por segmento, el punto donde se rompe y la primera cosa que cambiar. No reescribe los emails, no audita DNS ni dominios y no contesta respuestas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. **Export de la herramienta de secuencias**, a nivel de contacto o de envío: email, empresa, paso, fecha de envío, estado (enviado, rebotado, abierto, respondido) y, si existe, la etiqueta de la respuesta. Si solo hay totales por campaña, sirve, pero avisa de que no se podrá separar por segmento.
2. **Columna de segmento** en la lista: sector, tamaño, cargo, país o la variante de mensaje. Si no viene en el export, pide la lista original para cruzarla por email.
3. **Fechas** de inicio de la campaña y del último envío, y número de pasos de la secuencia con sus días.
4. **Qué pedía la campaña**: reunión, llamada, respuesta a una pregunta.

Opcional y muy útil:

- Export del CRM con las reuniones o oportunidades que vienen de esta campaña, con email o dominio para cruzar.
- Los buzones o dominios de envío usados, si había varios.
- El objetivo que se había fijado.

Si falta el CRM, calcula hasta respuestas positivas y marca reuniones como "sin dato". Si las respuestas no están etiquetadas, pide el texto de las respuestas o etiquétalas tú con las reglas del paso 3 y dilo.

## Proceso

### Paso 1. Limpiar y fijar la unidad

Antes de calcular nada:

- Decide la unidad: **contactos**, no emails. Una persona que recibe cinco pasos y contesta una vez es una respuesta sobre un contacto, no una sobre cinco envíos. Las tasas por envío inflan el denominador y hunden la respuesta.
- Quita duplicados por email. Si la misma persona entró en dos campañas, decide a cuál se atribuye y dilo.
- Separa los contactos que **siguen dentro de la secuencia**. Si el último paso salió hace menos días que la duración de la secuencia, esos contactos aún pueden contestar. Calcula la respuesta solo sobre la cohorte que ha terminado, o enseña las dos cifras.
- Excluye los envíos de prueba y los contactos internos.

Error típico: mezclar campañas lanzadas en semanas distintas sin fecha de corte. Cada cohorte se mide igual de madura o no se compara.

### Paso 2. Calcular las métricas con su denominador

| Métrica | Numerador | Denominador |
|---|---|---|
| Entrega | contactos con al menos un email entregado | contactos a los que se envió |
| Rebote duro | contactos con rebote permanente | contactos a los que se envió |
| Apertura | contactos con alguna apertura | contactos entregados |
| Respuesta | contactos que contestaron (sin automáticas) | contactos entregados |
| Positiva | respuestas con interés | contactos entregados, y aparte sobre respuestas |
| Reunión | reuniones celebradas | contactos entregados, y aparte sobre positivas |

Pon siempre las cifras absolutas junto al porcentaje. Un 4 % de respuesta sobre 50 contactos son dos personas.

La apertura es una señal débil: el rastreo con píxel puede contar aperturas que no ha hecho nadie y dejar de contar las reales, según el cliente de correo y la configuración del destinatario. Úsala solo para comparar grupos que comparten configuración de envío, nunca como resultado. Si el rastreo de aperturas estaba desactivado, dilo y sigue sin ella.

Distingue reunión agendada de reunión celebrada. Si el CRM solo tiene agendadas, usa esa cifra y nómbrala así.

### Paso 3. Clasificar las respuestas

Si no vienen etiquetadas, clasifícalas en:

- **Positiva**: pide reunión, precio, información concreta o acepta la propuesta.
- **Derivación**: remite a otra persona. Cuenta aparte; suele ser buena señal de cuenta y mala de cargo.
- **No ahora**: interés con fecha o condición.
- **Negativa**: no interesa, ya tienen proveedor.
- **Baja**: pide que no le escriban.
- **Automática**: fuera de oficina, ya no trabaja aquí. No cuenta como respuesta.

Cuando dudes, no la cuentes como positiva: márcala "dudosa" y súmala aparte. Inflar las positivas esconde el problema real.

### Paso 4. Desglosar por paso

Atribuye cada respuesta al último paso enviado antes de que llegara. Para cada paso calcula respuestas y positivas sobre los contactos que **lo recibieron**, que son menos en cada paso porque los que contestan o rebotan salen.

Lee el reparto:

- Si casi todas las positivas llegan en el primer paso y los siguientes apenas suman, los seguimientos no aportan ángulo nuevo o el ritmo es demasiado corto.
- Si un paso intermedio genera muchas bajas o negativas en proporción, mira ese email en concreto.
- Si el último paso sube, suele ser el de cierre de hilo: no lo quites sin comprobarlo.

### Paso 5. Desglosar por segmento

Calcula el mismo embudo para cada segmento con muestra suficiente. Como criterio de trabajo, no compares tasas de respuesta en segmentos con menos de unos 100 contactos entregados, ni positivas en segmentos con menos de 5 positivas: con esos números una o dos respuestas cambian el resultado. Agrúpalos en "otros" o márcalos "sin muestra".

Busca diferencias que cambien una decisión: un segmento con respuesta parecida y el doble de positivas, un cargo que solo genera derivaciones, un sector con más bajas. Si la diferencia entre dos segmentos es de una o dos respuestas, no es una diferencia.

Si había varios dominios o buzones de envío, haz también el corte por buzón. Una entrega o una apertura mucho peor en un buzón apunta a ese buzón, no al mensaje.

### Paso 6. Localizar dónde se rompe

Recorre el embudo en orden y para en la primera etapa que falle. Arreglar una etapa posterior no sirve si la anterior está rota.

1. **Entrega baja o rebote duro alto** (como referencia de trabajo, rebote duro por encima del 2 o 3 %): problema de datos de la lista. Verificar emails antes de seguir enviando.
2. **Entrega correcta, respuesta casi nula y apertura muy baja frente a otras campañas o buzones del mismo remitente**: probable bandeja de spam. Revisar entregabilidad antes de tocar el copy.
3. **Entrega y apertura normales, respuesta baja**: el mensaje no le importa a quien lo lee. Revisar segmento y oferta antes que la redacción.
4. **Respuesta aceptable, pocas positivas**: muchas negativas o derivaciones indican lista o cargo equivocados; muchas bajas indican un mensaje que molesta.
5. **Positivas sin reunión**: el fallo está en el seguimiento. Mira cuánto se tardó en contestar a los interesados y si se les dio una forma concreta de agendar.

Si no hay datos para una etapa, no la des por buena: dila "sin comprobar".

### Paso 7. Decidir qué cambiar primero

Elige **una** acción principal y como mucho dos secundarias. Para cada una: qué se cambia, en qué segmento o paso, qué métrica debería moverse y con cuántos contactos se podrá leer el cambio. Si la campaña no tiene muestra para concluir nada, la acción es seguir enviando a la misma lista hasta tenerla, y dilo.

## Qué entregas

1. **Veredicto** en tres líneas: dónde se rompe el embudo, con qué evidencia y qué cambiar primero.
2. **Embudo global**: tabla con métrica, cifra absoluta, porcentaje y denominador, y la cohorte que cuenta.
3. **Tabla por paso**: paso, día, contactos que lo recibieron, respuestas, positivas, bajas, % respuesta, % positivas.
4. **Tabla por segmento**: segmento, entregados, % respuesta, % positivas, reuniones, nota ("sin muestra" donde toque).
5. **Corte por buzón**, si aplica.
6. **Diagnóstico**: la etapa rota y las señales que lo sostienen, en no más de diez líneas.
7. **Qué cambiar**: la acción principal y las secundarias, con la métrica a vigilar y el tamaño de muestra para leerla.
8. **Supuestos y pendientes**: cómo se atribuyeron respuestas, qué se etiquetó a mano, qué faltaba.

## Reglas

- No inventes cifras ni rellenes huecos del export. Lo que no está es "sin dato".
- No uses tasas de referencia del sector como si fueran ciertas. Compara la campaña con otras campañas, pasos, segmentos o buzones del propio usuario. Si el usuario da un objetivo, compara con ese.
- No presentes la apertura como resultado ni bases una conclusión solo en ella.
- No declares un ganador entre segmentos o pasos sin muestra suficiente.
- Marca como "suposición" todo lo que dependa de una interpretación tuya: atribuciones, etiquetas, cruces con el CRM por dominio en lugar de por email.
- No prometas que el cambio propuesto mejorará la campaña. Di qué debería moverse y cómo comprobarlo.
