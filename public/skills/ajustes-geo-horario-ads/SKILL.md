---
name: ajustes-geo-horario-ads
description: Analiza el rendimiento de una cuenta de Google Ads B2B por ubicación geográfica y por día y hora, lo cruza con la calidad de los leads del CRM y con la zona que ventas puede atender, y propone exclusiones de zonas, ajustes de puja por ubicación y franja, y una programación de anuncios con su justificación y su riesgo. Separa lo que tiene datos suficientes de lo que es ruido y tiene en cuenta la estrategia de puja de cada campaña. Úsala cuando pidan ajustar la programación de anuncios, decidir en qué horas o días mostrar anuncios, excluir provincias o países, poner ajustes de puja por ubicación, revisar el informe geográfico o de horas de Google Ads o dejar de pagar clics fuera de horario laboral.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/ajustes-geo-horario-ads
---

# Ajustes por zona y horario

Esta skill entrega una propuesta de exclusiones geográficas, ajustes de puja por ubicación y franja horaria y programación de anuncios para campañas de Google Ads B2B, cada cambio con su evidencia y su riesgo. No aplica los cambios en la cuenta ni revisa keywords, anuncios o landings.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export del informe geográfico a nivel de campaña, con impresiones, clics, coste y conversiones. Mejor por provincia o región que por país si el negocio es nacional.
2. Export por día de la semana y por hora del día, del mismo periodo y también por campaña. Si se puede, día y hora combinados.
3. Periodo de los exports: lo ideal son 60 a 90 días cerrados, sin los últimos 7 a 14 días si el ciclo hasta la conversión es largo.
4. Qué conversión cuenta de verdad (demo, contacto, llamada cualificada) y el CPA que se puede pagar.
5. Estrategia de puja de cada campaña.
6. Dónde vende la empresa y dónde puede atender ventas: países, provincias, idiomas, y el horario del equipo comercial.

Opcional y muy útil: leads del CRM con provincia o país y estado (cualificado, oportunidad, descartado), la zona horaria configurada en la cuenta y la opción de segmentación por ubicación de cada campaña (solo presencia o también interés).

Si falta el punto 4 o el 5, para y pídelo: sin ellos cualquier ajuste es una apuesta. Si falta el CRM, trabaja solo con las conversiones de la plataforma y avisa de que una zona puede traer muchos formularios y ningún cliente. Si falta el horario comercial, no propongas recortes de horario, solo ajustes de puja.

## Proceso

### Paso 1. Comprobar que los datos se pueden leer

Antes de mirar zonas u horas, revisa tres cosas:

- Zona horaria. Las horas del informe están en la zona horaria de la cuenta. Si la cuenta está en otra zona que el público, o vende en varios países, traduce las franjas antes de concluir nada. Error típico: excluir "la madrugada" que en realidad es la mañana de otro país.
- Conversiones mezcladas. Si la conversión principal incluye clics en teléfono, visitas a página o descargas, separa la que importa. Una provincia con muchas "conversiones" de bajo valor no es una buena provincia.
- Ubicación real frente a interés. Si alguna campaña muestra anuncios a quien busca sobre una zona sin estar en ella, el informe puede mezclar las dos cosas. Pide al usuario que confirme qué opción tiene cada campaña y qué columnas incluye su export. Si hay mucho gasto fuera de la zona de venta, la primera corrección suele ser esa opción, no una exclusión.

### Paso 2. Fijar el umbral de datos con la propia cuenta

Calcula, por campaña, cuántos clics necesita de media para una conversión (clics totales entre conversiones). Un segmento (una provincia, una franja, un día) solo se juzga si cumple las dos condiciones:

- Ha gastado al menos el doble del CPA objetivo.
- Ha acumulado al menos el doble de los clics por conversión de su campaña.

Con eso clasifica cada segmento:

- **Desperdicio**: cumple el umbral y tiene cero conversiones válidas.
- **Caro**: convierte, pero con un CPA al menos un 50 % por encima de la media de su campaña.
- **Eficiente**: CPA al menos un 30 % por debajo de la media de su campaña.
- **Normal**: el resto con datos suficientes.
- **Sin datos**: no llega al umbral. No se toca, se agrupa con segmentos parecidos o se revisa más adelante.

Compara siempre con la media de la campaña, no con la de la cuenta. Una campaña de marca y una genérica tienen CPA muy distintos y mezclarlas fabrica conclusiones.

### Paso 3. Geografía: primero dónde se puede vender

Antes que el rendimiento, mira el encaje comercial:

- Gasto en zonas donde la empresa no vende o no puede atender: exclusión directa, sin esperar al umbral. Es dinero que no puede volver.
- Zonas dentro del mercado con desperdicio: propone exclusión solo si además el CRM no muestra oportunidades de allí. Si hay oportunidades, propone una bajada de puja.
- Zonas caras: bajada de puja proporcional al exceso de CPA, nunca más del 30 % en un solo cambio.
- Zonas eficientes: subida de puja de un 10 a un 20 %, o mantener si la campaña ya pierde poco por ranking.

Señales a vigilar en B2B: las grandes capitales concentran sedes y suelen acumular conversiones aunque el usuario trabaje desde otra provincia. Una provincia pequeña con un único cliente grande no es un patrón, es un caso. Y si el CRM dice que una zona trae leads que nunca pasan a oportunidad, pesa más que el CPA de la plataforma.

### Paso 4. Día y hora: agrupar antes de cortar

Las horas sueltas casi nunca tienen datos suficientes. Agrupa en franjas con sentido para el negocio, por ejemplo: laborable en horario de oficina, laborable fuera de horario, fin de semana. Solo baja a horas concretas si una franja tiene volumen de sobra.

- Franja con desperdicio y fuera del horario de decisión del cliente: candidata a quitar de la programación.
- Franja cara pero con oportunidades en el CRM: bajada de puja, no exclusión. En B2B mucha gente investiga por la tarde o el fin de semana y convierte el lunes desde la oficina; el clic de ayer puede ser la demo de hoy.
- Si la conversión es una llamada, cruza la franja con el horario en que alguien coge el teléfono. Llamadas fuera de horario que nadie atiende son desperdicio aunque la plataforma no lo marque.
- Si el tiempo de respuesta de ventas importa, avisa: un lead que entra el viernes por la noche y se contacta el lunes convierte peor, y eso no se arregla con pujas sino con el proceso.

Error típico: recortar todo lo que no es horario de oficina. Comprueba primero que las conversiones de esas franjas son malas, no solo pocas.

### Paso 5. Encajar con la estrategia de puja

Con puja manual o CPC mejorado, los ajustes por ubicación y horario se aplican tal cual. Con puja automática orientada a conversiones o valor, la plataforma ya ajusta por contexto y muchos ajustes manuales no se aplican igual. Para esas campañas:

- Prioriza exclusiones y programación, que limitan dónde y cuándo se muestra el anuncio, sobre ajustes de puja.
- Indica que el usuario compruebe en la ayuda oficial de Google Ads qué ajustes respeta su estrategia antes de aplicarlos.
- Si la cuenta importa conversiones offline o valores por calidad del lead, recuerda que esa es la vía para que la puja automática aprenda qué zonas y horas traen clientes.

### Paso 6. Quitar solapes y calcular el efecto

Un mismo clic aparece en una zona, un día y una hora a la vez. No sumes ahorros de las tres dimensiones. Si una exclusión geográfica y un recorte horario cubren el mismo gasto, cuenta solo uno y marca el otro como solapado. Estima el ahorro mensual de cada cambio con el gasto del segmento en el periodo y di cuántas conversiones válidas se pierden con él.

Limita el lote: no más de cinco o seis cambios a la vez por campaña, para poder leer qué funcionó. Propón una fecha de revisión de dos a cuatro semanas según el volumen.

## Qué entregas

1. **Resumen** de cinco líneas como máximo: qué se ha encontrado, ahorro mensual estimado sin solapes y conversiones válidas en riesgo.
2. **Avisos de medición**: zona horaria, conversiones mezcladas, opción de ubicación. Vacío si no hay nada.
3. **Tabla de cambios**, ordenada por ahorro estimado, con columnas: campaña, dimensión (zona, día, franja), segmento, gasto, conversiones válidas, CPA frente a media de la campaña, clasificación, acción (excluir, ajuste de puja con porcentaje, quitar de la programación), ahorro mensual estimado, conversiones en riesgo, solapado con.
4. **Programación propuesta** por campaña: días y franjas activas, con el ajuste de cada una.
5. **Sin datos suficientes**: segmentos que no se tocan y cuándo volver a mirarlos.
6. **Fuera del alcance de las pujas**: problemas que el análisis destapa y no se arreglan aquí, como tiempo de respuesta de ventas o un formulario que falla.
7. **Pendiente de verificar**: lo que depende de la configuración de la cuenta o de datos que no estaban.

## Reglas

- No inventes cifras. Si un dato no está en los exports, no hay número: escribe "sin dato".
- No des por cierto cómo funciona un ajuste en una estrategia de puja concreta. Remite a la ayuda oficial de Google Ads.
- No excluyas una zona o una franja con oportunidades en el CRM solo porque su CPA de plataforma sea alto.
- No propongas cambios sobre segmentos que no llegan al umbral.
- No prometas ahorro ni mejora de CPA: el ahorro es una estimación con los datos del periodo y lo dices así.
- Marca cada suposición con "(supuesto)" junto a la cifra o la decisión que afecta, y explica en una línea en qué se basa.
