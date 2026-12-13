---
title: "Cómo crear una calculadora de ROI para captar leads: skill de IA"
description: "Skill que diseña la calculadora de ROI o ahorro de tu web B2B: variables, fórmula con topes, textos de cada pantalla y cómo captar el lead."
nombre: "Calculadora de ROI como activo de captación"
tema: cro
pubDate: 2026-12-13
necesita:
  - "Qué vendes y de dónde sale el ahorro o el ingreso del cliente"
  - "Tu pricing y de qué depende el precio"
  - "Casos de clientes con cifras de antes y después"
  - "Dónde irá la calculadora y qué quieres conseguir con ella"
  - "La hoja de cálculo de ventas, si existe"
entrega: "La especificación completa de la calculadora: tabla de variables, fórmula con topes, prueba con tres perfiles, textos de cada pantalla, mecánica de captación con campos para el CRM y eventos de medición."
herramientas: ["Datos de pricing", "Casos de clientes", "Hoja de cálculo"]
preguntas:
  - p: "¿Es mejor mostrar el resultado de la calculadora antes o después de pedir el email?"
    r: "Por defecto, antes: la cifra principal se ve gratis y el desglose o el informe se envía a cambio del email. Pedir el email antes de enseñar nada solo compensa con tráfico muy cualificado y un resultado muy valioso, y suele traer más abandono y más emails falsos."
  - p: "¿Cuántos campos debe tener una calculadora de ROI?"
    r: "La skill trabaja con tres a cinco variables que el visitante conozca sin consultar a nadie. Todo lo demás lo fija la empresa como constante o como valor por defecto editable."
  - p: "¿Qué hago si no tengo casos de clientes con cifras?"
    r: "Se puede diseñar igual, pero cada porcentaje de mejora queda marcado como supuesto y la calculadora muestra un rango en lugar de una cifra única. Antes de publicarla conviene respaldar al menos la constante que más mueve el resultado."
---

Esta skill te ayuda a crear una calculadora de ROI para captar leads en tu web B2B: convierte los datos económicos de tu producto, tu pricing y tus casos de clientes en una especificación lista para montar. Define qué pregunta la calculadora, cómo calcula, qué dice cada pantalla y qué resultado se entrega a cambio del email, para que cada lead llegue al CRM con sus respuestas y ventas sepa con quién habla.

Compensa cuando tu producto ahorra o genera algo que se puede expresar en euros u horas, tienes alguna prueba de esa mejora y el resultado cambia de forma clara según el tamaño o la situación del cliente.

## Para qué sirve

Una calculadora bien hecha hace dos trabajos a la vez: le enseña al visitante cuánto vale el problema que tiene y te da a ti datos de cualificación que ningún formulario consigue. Mal hecha, no hace ninguno.

Los fallos se repiten. Se piden diez campos y la gente abandona en el cuarto. Se usa como constante el resultado del mejor cliente, así que a todo el mundo le sale un ahorro que nadie se cree. Se suman las horas liberadas como si fueran euros ahorrados. No se resta el precio del producto. No hay topes, y quien escribe un número disparatado recibe un resultado disparatado. Y el lead llega al CRM con nombre y email, pero sin las respuestas que dio, que eran lo único útil.

Con un prompt suelto pasa algo parecido: sale una fórmula plausible con porcentajes que el modelo ha puesto para que cuadre, sin distinguir qué viene de tus datos y qué no.

## Cómo trabaja

La skill empieza por decidir si una calculadora tiene sentido para tu producto. Si el visitante no puede responder con datos que conoce, si no tienes nada que respalde la mejora o si a todos les saldría lo mismo, lo dice y propone otra pieza.

Después separa lo que pregunta al visitante (entre tres y cinco variables, cada una con rango, valor por defecto y ayuda) de lo que fija la empresa, documentando el origen de cada constante y usando el valor conservador. Con eso escribe la fórmula, separa ahorro de caja y capacidad liberada, resta el coste del producto y pone topes. Por último, la prueba con tres perfiles, del cliente más pequeño al más grande, para detectar resultados negativos o increíbles antes de publicar.

Solo entonces diseña el resultado y la captación: una cifra principal, a menudo como rango, una nota de supuestos visible y la mecánica que mejor encaja, normalmente resultado abierto e informe detallado a cambio del email. Cierra con los textos de cada pantalla y los eventos para ver en qué campo se abandona.

El orden importa porque los textos y el formulario dependen de una fórmula que aguante. Si la cifra no es creíble, ningún copy la salva.

Si necesitas ajustar el formulario final, la skill de [optimización de formulario de captación](/skills/optimizar-formulario-captacion) entra al detalle campo a campo. Y para medir los eventos dentro del resto de conversiones de la web, encaja con el [plan de medición de conversiones](/skills/plan-medicion-conversion).

## Un ejemplo

```text
Usa la skill de calculadora de ROI como activo de captación.

Vendemos un software que automatiza la conciliación bancaria
para despachos y departamentos financieros de pymes.

El ahorro sale de las horas de conciliación manual que
desaparecen y de los errores que ya no hay que corregir.

Pricing: tres planes según número de cuentas bancarias.
El precio es público.

Casos: dos clientes que nos dejan citar con cifras de horas
antes y después, y tres internos que no se pueden nombrar.

La calculadora irá en la página de precios. Queremos captar
leads y que ventas sepa cuántas cuentas y personas tienen.
```

Lo que devuelve es un veredicto sobre si conviene, la tabla de variables (aquí probablemente número de cuentas, movimientos al mes, personas que concilian y coste por hora editable), la fórmula escrita en dos versiones con sus topes, la prueba con un despacho pequeño, uno típico y uno grande, todos los textos de pantalla, la mecánica de captación con las propiedades que van al CRM y la regla para marcar un lead como prioritario, los eventos de medición y la lista de supuestos que faltan por respaldar, como el porcentaje de reducción de horas si solo dos casos lo sostienen.

## Cuándo no usarla

Si el valor de tu producto es sobre todo cualitativo (marca, tranquilidad, cumplimiento sin sanción conocida), una calculadora tiende a inventar cifras; es mejor un caso de éxito o una comparativa. Tampoco sirve si quieres calcular el retorno para un prospecto concreto en una negociación: para eso está el [cálculo de ROI para presentar al cliente](/skills/calculo-roi-para-el-cliente), que trabaja con sus datos reales y no con valores por defecto.

La skill no programa la calculadora ni elige la herramienta donde montarla. Entrega la especificación; la implementación y los nombres exactos de los eventos los decide quien la construya.
