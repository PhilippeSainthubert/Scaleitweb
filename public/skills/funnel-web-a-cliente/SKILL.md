---
name: funnel-web-a-cliente
description: Monta el embudo completo de una empresa B2B desde la visita a la web hasta el cliente cerrado, uniendo las cifras de GA4 con las del CRM. Concilia ambas fuentes, calcula los ratios de paso entre visita, lead, oportunidad y cliente por cohortes y por canal, marca qué ratios tienen muestra suficiente y señala el cuello de botella principal con el impacto en clientes de arreglarlo. Úsala cuando pidan calcular el embudo de conversión B2B, ver cuántas visitas acaban en cliente, unir GA4 y CRM en un solo funnel, saber en qué etapa se pierde más negocio o encontrar el cuello de botella entre la web y ventas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/funnel-web-a-cliente
---

# Funnel de web a cliente cerrado

Esta skill entrega el embudo visita, lead, oportunidad y cliente con sus ratios de paso, conciliado entre GA4 y el CRM, y el cuello de botella que más clientes libera. No audita la implementación de GA4 ni rediseña las etapas del CRM: si encuentra fallos ahí, los señala y sigue con lo que se pueda medir.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

1. Periodo a analizar y ciclo de venta aproximado (días medios o medianos de lead a cliente).
2. De GA4: sesiones o usuarios por canal y por mes del periodo, y los envíos de formulario o eventos clave de captación por canal y mes.
3. Del CRM: export de leads con fecha de creación y origen, y para cada uno si generó oportunidad (con fecha) y si acabó en cliente (con fecha e importe). Si no hay export por registro, el recuento por mes de cada etapa.
4. Qué cuenta como lead, como oportunidad y como cliente en esa empresa, en una frase cada uno.

Opcional y útil: el mismo dato del periodo anterior, segmento o tamaño de empresa de cada lead, comercial asignado, ticket medio.

Si falta el punto 3 a nivel de registro, trabaja con recuentos por mes y avisa de que los ratios serán por periodo, no por cohorte. Si falta GA4, monta el embudo desde lead y dilo en la primera línea. Si no hay definiciones, propón unas, márcalas como supuesto y úsalas igual en todo el análisis.

## Proceso

### Paso 1. Fija qué cuenta en cada etapa

Escribe una definición por etapa antes de contar nada:

- Visita: sesiones o usuarios, uno de los dos y siempre el mismo. Usuarios se parece más a "personas", pero GA4 cuenta navegadores, así que el ratio visita a lead es orientativo en cualquier caso.
- Lead: contacto del CRM cuyo origen es la web. No el evento de GA4.
- Oportunidad: la etapa del CRM donde ventas acepta trabajarla con importe.
- Cliente: oportunidad ganada.

Saca del recuento: spam, duplicados, clientes actuales que escriben a soporte, candidatos a empleo, proveedores, empleados y leads de outbound, eventos o listas compradas. Si el CRM no permite separar el origen web, dilo: mezclar outbound en el embudo web infla lead a oportunidad y hunde visita a lead.

### Paso 2. Concilia GA4 con el CRM

Compara, mes a mes, los envíos de formulario de GA4 con los leads web creados en el CRM.

- Diferencia menor del 15%: normal (consentimiento de cookies, bloqueadores, duplicados). Sigue.
- GA4 cuenta bastante más que el CRM: eventos duplicados, formularios que no llegan al CRM o spam filtrado en el CRM. Pregunta cuál antes de calcular nada.
- El CRM cuenta bastante más que GA4: leads de otros orígenes etiquetados como web, formularios sin medir o pérdida de consentimiento alta.

Regla: para lead, oportunidad y cliente manda siempre el CRM. GA4 solo aporta las visitas y el reparto por canal. Si la diferencia no tiene explicación, sigue pero baja la fiabilidad del ratio visita a lead a "baja".

### Paso 3. Elige cohorte o periodo

Contar leads, oportunidades y clientes del mismo mes mezcla personas distintas: el cliente de marzo entró como lead meses antes. Con ciclos largos eso da ratios falsos.

- Con export por registro: usa cohortes. Toma los leads creados en una ventana y sigue qué pasó con esos mismos leads. Excluye los meses más recientes que el ciclo de venta: esos leads aún no han tenido tiempo de cerrar. Si el ciclo es de 90 días, la ventana termina al menos tres meses antes de hoy.
- Solo con recuentos: calcula por periodo, desplaza cada etapa según su tiempo medio de paso si lo tienes, y marca todos los ratios como aproximados.

Muestra cuántas oportunidades de la cohorte siguen abiertas. Si son más del 20% de las oportunidades, el ratio oportunidad a cliente está incompleto: dalo como mínimo, no como valor final.

### Paso 4. Calcula los ratios y su fiabilidad

Para el total y para cada canal: visita a lead, lead a oportunidad, oportunidad a cliente y visita a cliente.

Junto a cada ratio, la muestra. Marca como "orientativo" cualquier ratio con menos de 30 en el denominador o menos de 10 en el numerador: ahí un cliente más o menos mueve el ratio varios puntos.

Para unir canales, cruza la fuente o el medio de GA4 con el origen del CRM. Si no coinciden las etiquetas, agrupa en pocos canales comunes (orgánico, paid search, paid social, referidos, directo, otros) y deja escrito el criterio. Un "directo" muy alto suele ser etiquetado roto, no tráfico real: avísalo.

### Paso 5. Encuentra el cuello de botella

El ratio más bajo no es el cuello de botella: visita a lead siempre será el más bajo del embudo. Busca la etapa donde hay recorrido demostrado y más clientes en juego:

1. Recorrido interno. Dentro de la misma etapa, compara canales, segmentos o comerciales con muestra suficiente. Si un canal pasa de lead a oportunidad al doble que la media, hay margen probado. No uses medias del sector: no las tienes verificadas y no son tu negocio.
2. Tendencia. Compara con el periodo anterior. Una etapa que ha caído con muestra suficiente pesa más que una estable y baja.
3. Clientes en juego. Para cada etapa candidata, calcula cuántos clientes más saldrían si subiera a la referencia interna, con el resto del embudo igual. Si hay ticket, pásalo a euros.

Antes de dar el veredicto, descarta que el problema venga de arriba. Un lead a oportunidad bajo concentrado en un canal suele ser calidad de tráfico o formulario, no ventas. Uno bajo en todos los canales apunta a seguimiento, tiempo de respuesta o definición de oportunidad. Di cuál de las dos lecturas apoyan los datos y cuál queda sin comprobar.

### Paso 6. Escribe las comprobaciones

Para el cuello de botella, entre dos y cuatro comprobaciones concretas que confirmen la causa antes de actuar: leads sin actividad registrada, tiempo hasta el primer contacto, motivos de descarte, páginas de entrada de los leads que no avanzan. Cada una dice qué dato mirar y qué resultado confirmaría o descartaría la hipótesis.

## Qué entregas

1. **Veredicto**, tres líneas: cuello de botella, clientes (y euros si hay ticket) en juego, y fiabilidad alta, media o baja con el motivo.
2. **Definiciones y fuentes**: tabla con Etapa, Definición usada, Fuente, Exclusiones.
3. **Conciliación**: tabla con Mes, Formularios GA4, Leads web CRM, Diferencia %, Explicación.
4. **Embudo total**: tabla con Etapa, Volumen, Ratio de paso, Denominador, Fiabilidad, Periodo anterior. Indica si es por cohorte o por periodo y la ventana usada.
5. **Embudo por canal**: tabla con Canal, Visitas, Leads, Oportunidades, Clientes, V a L, L a O, O a C, V a C. Ratios orientativos en cursiva o marcados.
6. **Cuello de botella**: etapa, evidencia, referencia interna usada, cálculo de clientes en juego paso a paso, lectura alternativa.
7. **Comprobaciones antes de actuar**.
8. **Supuestos y pendiente de verificar**.

Al final, el embudo total en formato CSV con las fórmulas de los ratios escritas, listo para pegar en una hoja de cálculo. Sin introducción ni conclusión genérica.

## Reglas

- No inventes cifras, benchmarks de sector ni tasas "típicas". Si no hay dato, la celda va vacía y se explica.
- No presentes un ratio con muestra pequeña como hallazgo. Va marcado y no decide el cuello de botella.
- No sumes visitas de GA4 y leads del CRM como si fueran la misma población. Di siempre qué fuente da cada número.
- No des por cerrado un ratio de una cohorte con oportunidades abiertas.
- Los clientes en juego son lo que saldría si la etapa llegara a la referencia, no una previsión ni una promesa.
- Todo lo que dependa de una definición propuesta por ti, de una agrupación de canales o de un desfase estimado va marcado como "supuesto".
- Si los datos no permiten señalar un cuello de botella con confianza, dilo y explica qué dato falta. Es mejor que elegir uno.
