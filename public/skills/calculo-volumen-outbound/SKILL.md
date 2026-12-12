---
name: calculo-volumen-outbound
description: Calcula, a partir de un objetivo de reuniones y de las tasas reales de campañas anteriores, cuántos contactos, cuentas, emails diarios, buzones y dominios hacen falta en una operación de email en frío B2B, con la rampa de calentamiento y la capacidad del equipo incluidas. Comprueba si el universo de cuentas del ICP da para ese volumen y avisa con claridad cuando el plan no es viable, con las palancas que lo harían cuadrar. Úsala cuando pidan cuántos emails hay que enviar para conseguir una reunión, cuántos buzones o dominios necesitan para su outbound, dimensionar una campaña en frío, calcular el volumen de prospección para llegar a un objetivo o saber si un objetivo de reuniones es realista.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/calculo-volumen-outbound
---

# Calcular volumen y buzones para llegar al objetivo

Esta skill entrega el dimensionado de una operación de outbound por email: contactos, cuentas, envíos diarios, buzones y dominios necesarios para un objetivo de reuniones, con un veredicto de viabilidad. No escribe los emails, no configura dominios ni herramientas y no promete que las tasas del pasado se repitan.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de calcular:

1. **Objetivo**: número de reuniones celebradas, periodo con fechas y qué cuenta como reunión válida.
2. **Tasas reales de campañas anteriores**, con sus números absolutos, no solo porcentajes: contactos cargados, rebotes, contactos que respondieron, respuestas positivas, reuniones agendadas y reuniones celebradas. Mejor por campaña o por segmento, y de los últimos seis meses.
3. **Secuencia**: número de emails por contacto y días que dura.
4. **Contactos por cuenta** que se escriben de media.
5. **Universo**: cuántas cuentas del ICP hay disponibles, cuántas se han contactado ya y cuánto tiempo esperas antes de volver a escribir a una cuenta.
6. **Límites de envío**: emails diarios por buzón y buzones por dominio que vas a usar como tope. Que vengan de la documentación de tu herramienta y de tu proveedor de buzón, o de tu propio criterio, pero dados por el usuario.
7. **Calentamiento**: cuántas semanas tarda un buzón nuevo en llegar a su volumen, y buzones y dominios que ya están operativos.
8. **Equipo**: quién gestiona las respuestas y cuántas reuniones a la semana puede atender cada comercial.

Opcional: festivos del periodo y tasas separadas por segmento o cargo.

Si faltan las tasas históricas, no las sustituyas por cifras de internet: calcula con supuestos que fije el usuario, marcados en cada tabla, o dimensiona primero un piloto que las mida. Si falta el límite por buzón, calcula los envíos diarios y deja buzones y dominios como pendientes.

## Proceso

### Paso 1. Fijar el objetivo en la unidad correcta

El objetivo se mide en reuniones celebradas, no agendadas ni respuestas positivas. Si el usuario da un objetivo de ingresos o de oportunidades, pide la tasa de reunión a oportunidad y el ticket, o avisa de que esa conversión queda fuera y trabaja con reuniones.

Pasa el periodo a días laborables reales. Error típico: dividir entre treinta días o entre doce meses iguales, sin festivos ni agosto.

### Paso 2. Validar las tasas antes de usarlas

Recalcula cada tasa desde los absolutos y siempre por contacto, no por email enviado: la respuesta por email baja artificialmente al sumar seguimientos. La cadena es:

- Entrega: contactos sin rebote entre contactos cargados.
- Respuesta positiva: positivas entre contactos entregados.
- Agendado: reuniones agendadas entre positivas.
- Asistencia: reuniones celebradas entre agendadas.

Revisa tres cosas:

- **Muestra**: como criterio de la skill, una tasa con menos de 20 casos en el numerador es inestable. Úsala, pero da un rango y calcula también con el valor bajo.
- **Recencia y mezcla**: si las tasas mezclan segmentos o una campaña excepcional, sepáralas. Una media que incluye un mes extraordinario infla todo el plan.
- **Coherencia**: si las positivas superan a las respuestas o las celebradas a las agendadas, los datos están mal contados. Para y pide la corrección.

Si el usuario propone tasas mejores que su histórico "porque el copy nuevo es mejor", calcula con el histórico y muestra la mejora como escenario aparte.

### Paso 3. Invertir el embudo

Divide hacia atrás y redondea hacia arriba en cada escalón:

1. Agendadas = reuniones celebradas / asistencia.
2. Positivas = agendadas / agendado.
3. Contactos entregados = positivas / respuesta positiva.
4. Contactos cargados = entregados / entrega.
5. Cuentas = contactos cargados / contactos por cuenta.

Da el resultado total del periodo y por semana. Calcula también la cifra inversa que el usuario busca: contactos y emails por reunión celebrada.

Si hay tasas por segmento, invierte el embudo por segmento y suma.

### Paso 4. Contrastar con el universo

Compara las cuentas necesarias con las disponibles: universo del ICP menos las ya contactadas dentro de la ventana de recontacto.

- Si el plan consume menos de la mitad de las cuentas disponibles en el periodo, el universo no es el límite.
- Entre la mitad y el total, avisa: las mejores cuentas se usan primero y las tasas suelen empeorar al final de la lista. Calcula un escenario con tasas más bajas en la segunda mitad. Ese umbral es criterio de la skill.
- Si supera el total, el plan no es viable tal como está. No lo arregles subiendo los contactos por cuenta sin decirlo: cambia el embudo y hay que validarlo.

### Paso 5. Pasar a envíos diarios

Contactos nuevos por día laborable = contactos cargados del periodo / días laborables útiles. Días útiles son los del periodo menos los de calentamiento y menos los que dura la secuencia al final, porque un contacto cargado en la última semana no llega a reunión dentro del periodo. Reparte con ese criterio y dilo.

Envíos diarios en régimen estable = contactos nuevos por día × emails de la secuencia. Calcula con la secuencia completa, aunque quien responde salga antes. Error típico: dimensionar solo los primeros toques y descubrir a las dos semanas que los seguimientos han multiplicado el volumen.

### Paso 6. Buzones y dominios

1. Buzones = envíos diarios / límite diario por buzón del usuario, redondeado hacia arriba.
2. Añade una reserva para sustituir buzones que haya que parar. Como criterio de la skill, en torno a un 20%, y dilo.
3. Dominios = buzones / buzones por dominio del usuario, redondeado hacia arriba.
4. Resta lo que ya está operativo y calcula lo que hay que crear.

Aplica el calentamiento: monta la rampa semana a semana y comprueba si la capacidad del primer mes cubre lo que exige el plan. Si no, el objetivo del primer mes baja y el resto sube: enséñalo.

Nunca resuelvas un déficit subiendo el límite por buzón por encima del que dio el usuario. La salida es más buzones, más plazo o menos volumen.

### Paso 7. Capacidad del equipo

Calcula respuestas a gestionar por día, positivas por semana y reuniones celebradas por semana y comercial. Compáralo con lo que el equipo dice que puede atender. Si no cabe, el cuello de botella no es el envío.

### Paso 8. Veredicto y palancas

Clasifica el plan:

- **Viable**: todo cabe con las tasas históricas.
- **Viable con condiciones**: cabe si se cumplen supuestos concretos, por ejemplo crear dominios esta semana o una tasa por encima de su media.
- **No viable**: falla el universo, el plazo con calentamiento o la capacidad del equipo.

Si no es viable, calcula qué tendría que cambiar para cuadrarlo, una palanca cada vez: tasa de agendado necesaria, plazo necesario, cuentas adicionales, contactos por cuenta u objetivo alcanzable con lo que hay. Indica cuál de esas cifras ya se ha visto alguna vez en el histórico del usuario y cuál no.

## Qué entregas

1. **Veredicto** en cuatro líneas: viable, con condiciones o no viable; el límite que manda; emails y contactos por reunión celebrada; y qué datos faltaron.
2. **Tabla de tasas**: etapa, numerador, denominador, tasa usada, muestra suficiente sí o no, y origen (histórico o supuesto).
3. **Embudo invertido**: etapa, total del periodo, por semana.
4. **Universo**: cuentas necesarias, disponibles y porcentaje que se consume.
5. **Infraestructura**: envíos diarios, límite por buzón, buzones necesarios, reserva, buzones por dominio, dominios necesarios, operativos y a crear.
6. **Rampa semanal** de las primeras semanas: buzones activos, capacidad de envío y contactos nuevos.
7. **Capacidad del equipo**: respuestas al día y reuniones por comercial y semana frente a lo disponible.
8. **Palancas**, si no es viable: cambio necesario y si tiene precedente en el histórico.
9. **Supuestos y pendiente de verificar**, uno por línea.

Muestra cada fórmula con sus números para que el usuario la pueda pasar a una hoja de cálculo.

## Reglas

- No inventes tasas de respuesta, límites de envío, buzones por dominio ni tiempos de calentamiento. Si el usuario no los da, son supuestos suyos o quedan pendientes.
- No presentes como recomendación de una plataforma un número que no venga de su documentación.
- No redondees hacia abajo en ningún escalón del embudo ni en la infraestructura.
- No escondas un plan no viable dentro de una tabla: va en la primera línea.
- No propongas comprar listas, rotar dominios quemados para seguir escribiendo a la misma lista ni saltarse las bajas.
- No prometas que las tasas se mantendrán al escalar el volumen.
- Marca con "[supuesto]" lo que no viene de datos del usuario y con "[criterio de la skill]" los umbrales propios de esta skill.
