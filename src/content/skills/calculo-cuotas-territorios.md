---
title: "Cómo repartir las cuotas de ventas entre comerciales: skill"
description: "Skill que reparte el objetivo anual en cuotas por comercial y territorio con tu histórico de cierres, la capacidad del equipo y el potencial de cada zona."
nombre: "Reparto de cuotas y territorios comerciales"
tema: crm
pubDate: 2026-12-12
necesita:
  - "Objetivo anual y qué cuenta como importe"
  - "Histórico de cierres ganados de 12 a 24 meses por comercial"
  - "Plantilla con fechas de alta, altas y bajas previstas"
  - "Territorios o segmentos con cuentas encajables y clientes"
  - "Opcional: cuota y cumplimiento del año pasado, estacionalidad"
entrega: "Una cuota anual y trimestral por comercial y territorio, la capacidad del equipo frente al objetivo con el hueco en euros, y la lista de supuestos de productividad, cada cálculo listo para rehacerlo en una hoja."
herramientas: ["Histórico de cierres", "Objetivos anuales", "Hoja de cálculo"]
preguntas:
  - p: "¿Cómo se reparten las cuotas de ventas entre comerciales?"
    r: "Combinando dos lecturas: lo que cada comercial puede vender según su histórico y su rampa, y lo que da de sí el territorio que tiene asignado. Repartir solo el objetivo a partes iguales ignora las dos cosas y castiga a quien tiene la zona con menos recorrido."
  - p: "¿La suma de las cuotas tiene que ser igual al objetivo de la empresa?"
    r: "Normalmente conviene que la supere, porque no todo el equipo llega a su cuota. Cuánto debe superarla sale de vuestro cumplimiento real del año pasado, no de una regla genérica, y la skill lo calcula así."
  - p: "¿Qué cuota se le pone a un comercial recién incorporado?"
    r: "La parte proporcional a sus meses productivos, descontando la rampa hasta que vende a ritmo normal. Si no sabes cuánto dura esa rampa, la skill la estima con lo que tardaron los comerciales anteriores y la marca como estimada."
---

Para repartir las cuotas de ventas entre comerciales hay que cruzar tres cosas: el objetivo de negocio nuevo, lo que cada persona ha demostrado vender y lo que da de sí su territorio. Esta skill hace ese cruce con tu histórico de cierres y tu plantilla, y devuelve una cuota por comercial y por territorio con el cálculo a la vista, además de decirte si el objetivo cabe en el equipo que tienes.

Compensa usarla cuando preparas el plan comercial del año, cuando cambias territorios o segmentos, o cuando incorporas comerciales y tienes que decidir qué cuota ponerles sin que la cifra salga de una negociación.

## Para qué sirve

El problema típico es que el objetivo se decide arriba y se divide entre el número de comerciales, con algún ajuste a ojo para el que vendió más el año pasado. El resultado son cuotas que nadie puede explicar: una persona hereda una zona con casi todo el mercado ya captado y la misma cifra que otra con cientos de cuentas sin tocar, y el comercial nuevo arranca con una cuota de año completo aunque se incorpore en abril.

Hecho a mano en una hoja, los fallos se repiten. Se mezcla el importe de firma con el de facturación. Se reparten renovaciones que llegan solas como si fueran negocio nuevo. Se toma como norma al mejor comercial. Y una operación excepcional del año pasado se convierte en la base de la cuota del siguiente.

Con un prompt suelto aparece otro problema: el modelo completa lo que falta con productividades o rampas "habituales del sector" y entrega una tabla limpia que nadie puede auditar. Esta skill no rellena huecos con cifras de fuera: lo que no sale de tus datos lo marca como declarado o estimado.

## Cómo trabaja

Primero fija qué es un euro de cuota: definición de importe, qué parte del objetivo es negocio nuevo y qué se queda fuera del reparto, como cuentas de la casa o partners. Sin eso, el histórico y el objetivo no se pueden comparar.

Después mide la productividad real de cada comercial solo en sus meses a pleno rendimiento, con y sin su operación más grande, y marca la fiabilidad según el número de operaciones. Con esa productividad, la rampa de los nuevos, las vacaciones y la rotación histórica calcula la capacidad del equipo y el hueco frente al objetivo. Si hay hueco, lo traduce en contrataciones con su fecha límite o en la subida de productividad necesaria, y dice si el histórico la ha demostrado alguna vez.

Luego valora el potencial de cada territorio con cuentas encajables, clientes actuales y penetración, y propone la cuota de cada persona mezclando capacidad y potencial con un peso explícito. Termina con una prueba de cordura: cuotas que superan con mucho lo que esa persona ha vendido nunca, territorios sin potencial para su cuota y un colchón de sobreasignación calculado con el cumplimiento real.

El orden importa porque cada paso necesita el anterior: sin capacidad no sabes si el objetivo cabe, y sin potencial no sabes si el reparto es justo. Si quieres saber además cuántos leads y reuniones necesita cada cuota, el [modelo de crecimiento de pipeline](/skills/modelo-crecimiento-pipeline) parte justo de aquí.

## Un ejemplo

```text
Usa la skill de reparto de cuotas y territorios. Objetivo 2027: 2,4 M€
de negocio nuevo, importe de primer año de contrato, renovaciones fuera.
Te paso el export de cierres ganados de 2025 y 2026 (comercial, fecha,
importe, territorio) y la plantilla: seis comerciales, uno se incorporó
en septiembre y entra otro en marzo. Territorios: Norte, Centro, Levante
y Sur, con cuentas encajables y clientes actuales de cada uno.
Quiero la cuota por persona y por trimestre, y saber si llegamos.
```

Lo que recibes: las definiciones usadas, la tabla de productividad por comercial con su fiabilidad, la capacidad del equipo frente al objetivo con el hueco y las dos vías para cubrirlo, la tabla de territorios con penetración y cuota sobre potencial, la cuota propuesta por comercial con su reparto trimestral, el colchón de sobreasignación y la lista de supuestos marcados según su origen. Las cifras del mensaje son de ejemplo.

## Cuándo no usarla

No sirve si el equipo comercial es de una o dos personas: no hay reparto que hacer y la productividad de una sola persona no da para una referencia. Tampoco si el histórico tiene muy pocas operaciones al año, porque la productividad de cada comercial se moverá sola y la cuota saldrá como un rango demasiado ancho.

No diseña el plan de comisiones ni los aceleradores: te da la cuota sobre la que luego se construyen. Si lo que necesitas es decidir quién atiende cada lead entrante, eso son [reglas de enrutamiento y reparto de leads](/skills/reglas-enrutamiento-leads). Y si no tienes ninguna medida del potencial de tus territorios, el reparto solo podrá apoyarse en la capacidad; para dimensionar el mercado antes, mira [cómo estimar el TAM, SAM y SOM](/skills/tam-sam-som-mercado-espanol).
