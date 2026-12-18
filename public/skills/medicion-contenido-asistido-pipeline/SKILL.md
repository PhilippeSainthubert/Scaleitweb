---
name: medicion-contenido-asistido-pipeline
description: Cruza un export de páginas con sesiones (GA4, opcionalmente Search Console) con las oportunidades del CRM y sus puntos de contacto para asignar a cada pieza de contenido el pipeline que originó y el que influyó, sin contar dos veces el mismo importe. Entrega un ranking con qué temas publicar más, qué piezas actualizar y cuáles retirar o fusionar, con el nivel de evidencia de cada decisión. Úsala cuando pidan medir el ROI del contenido B2B, saber qué artículos generan oportunidades, calcular el pipeline influido por el blog, decidir qué contenido actualizar o eliminar con datos de ventas o justificar ante dirección la inversión en contenido.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/medicion-contenido-asistido-pipeline
---

# Contribución del contenido al pipeline

Esta skill entrega una tabla de pipeline originado e influido por cada pieza de contenido y un ranking de decisiones (publicar más, actualizar, retirar). No redacta contenido nuevo ni reescribe artículos, y no calcula ROI si no hay coste por pieza.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de páginas** con URL y sesiones (o usuarios) por mes, de al menos seis meses. Vale el informe de páginas de destino o el de páginas de GA4, exportado a CSV.
2. **Export de oportunidades** del CRM: ID, fecha de creación, importe, etapa, estado (abierta, ganada, perdida) y tipo (nueva cuenta o ampliación).
3. **Puntos de contacto por oportunidad o por contacto**: las URLs que vieron, con fecha, antes de la oportunidad. Puede venir del historial de páginas vistas del CRM o de la herramienta de marketing, del campo de primera y última página, o de los formularios y descargas registrados.
4. **Duración típica del ciclo**, desde el primer contacto hasta crear la oportunidad, aunque sea aproximada.

Opcional y muy útil: export de Search Console por página (clics e impresiones de dos periodos), fecha de publicación y última actualización de cada URL, tema o cluster de cada pieza, y coste de producción por pieza.

Si falta el punto 3, avisa al principio: sin puntos de contacto solo puedes cruzar por la página de conversión, y el resultado es pipeline originado, no influido. Trabaja con eso y dilo en el título del entregable. Si falta el punto 4, usa 90 días como ventana y márcalo como supuesto.

## Proceso

### Paso 1. Fija las reglas antes de tocar números

Escribe y muestra al usuario:

- **Ventana de influencia**: cuántos días antes de crear la oportunidad cuenta una visita. Por defecto, la duración del ciclo; si el ciclo pasa de seis meses, limita a 180 días y avisa.
- **Qué es contenido**: artículos, guías, casos, recursos, glosario. Home, precios, contacto, demo, legales y login no son contenido: se apartan en un grupo propio de "páginas comerciales" para que no se lleven el mérito de todo.
- **Qué oportunidades entran**: nuevas cuentas por defecto. Las de ampliación se calculan aparte, porque el cliente ya conocía la marca.
- **Visitas posteriores** a la creación de la oportunidad: no cuentan como influencia. Si el usuario quiere, se muestran en una columna de "acompaña la venta".

### Paso 2. Limpia y une las fuentes

- Normaliza URLs: quita parámetros, `#`, barras finales, mayúsculas y diferencias de protocolo o `www`. Une las variantes de una misma página.
- Si hay redirecciones o URLs fusionadas, suma su histórico a la URL final y anótalo.
- Descarta visitas internas o de empleados si el CRM las identifica.
- Calcula la **cobertura**: qué porcentaje de oportunidades tiene al menos un punto de contacto registrado. Por debajo del 50%, todo el informe es un suelo, no una medida. Por debajo del 20%, no hagas ranking: entrega solo el diagnóstico de cobertura y qué hay que empezar a registrar.

Cruza por contacto, no por empresa. Si solo hay datos por cuenta, márcalo como evidencia débil.

### Paso 3. Asigna pipeline a cada pieza

Calcula tres cifras por URL de contenido:

- **Originado**: la pieza fue la página de entrada de la sesión en la que el contacto se convirtió en lead, o la primera visita registrada. Cada oportunidad tiene como máximo una pieza originadora.
- **Influido**: la pieza aparece en la ventana de influencia. Es una cifra no sumable: una oportunidad de 30.000 € que tocó cuatro piezas suma 30.000 € en cada una. Dilo en el encabezado de la tabla.
- **Reparto**: el importe de cada oportunidad dividido a partes iguales entre las piezas de contenido que tocó. Esta sí suma el total y es la que se usa para comparar piezas entre sí.

Para cada cifra, separa abierto y ganado. El pipeline perdido se informa aparte: una pieza que solo influye en oportunidades perdidas es una señal, no un éxito.

No uses el último clic como criterio único: en B2B la última página suele ser la de demo o contacto, y el contenido queda a cero aunque haya hecho el trabajo.

### Paso 4. Normaliza y aplica umbrales de muestra

- Calcula **pipeline de reparto por cada 1.000 sesiones** y **oportunidades tocadas por cada 1.000 sesiones**. Una pieza con mucho tráfico gana en totales aunque convierta mal; esta métrica lo corrige.
- Una pieza necesita al menos 3 oportunidades tocadas para entrar en el ranking por pipeline. Con 1 o 2, va a "sin señal suficiente". Una sola oportunidad grande no convierte un artículo en estrella.
- Si hay tema o cluster, agrega por tema. "Publicar más" se decide por tema: una pieza suelta puede ser casualidad.

### Paso 5. Clasifica cada pieza

Aplica estas reglas en orden; la primera que se cumpla decide:

1. **Publicar más (tema)**: el tema tiene al menos dos piezas con pipeline por 1.000 sesiones por encima de la mediana del sitio y oportunidades en más de una cuenta.
2. **Actualizar**: la pieza influye en pipeline (3 o más oportunidades) y su tráfico cae más de un 20% entre periodos, o pierde clics en Search Console con impresiones estables o en subida. También cuando tiene mucho tráfico, intención cercana a la compra y pipeline por debajo de la mediana: ahí falla el paso a la acción, no el tema.
3. **Mantener**: aporta pipeline y no muestra caída.
4. **Retirar o fusionar**: sin oportunidades tocadas en todo el periodo, tráfico en el cuartil inferior del sitio y sin enlaces entrantes relevantes conocidos. Recomienda fusionar con una pieza del mismo tema y redirigir con 301 antes que borrar. Si la pieza tiene enlaces externos o es la única que cubre una pregunta de ventas, pasa a "revisar a mano".
5. **Sin señal suficiente**: el resto. No se decide nada con ellas; se revisan en el siguiente periodo.

Comprueba la antigüedad: una pieza publicada hace menos de un ciclo de venta no ha tenido tiempo de influir. Nunca la marques para retirar.

### Paso 6. Calcula retorno solo si hay datos

Con coste por pieza: pipeline de reparto ganado dividido entre coste. Sin coste, entrega pipeline por pieza y por 1.000 sesiones y di que no hay ROI. No estimes costes de producción ni tasas de cierre de referencia.

## Qué entregas

1. **Ficha de reglas** (5 a 8 líneas): ventana, qué cuenta como contenido, tipo de oportunidades, cobertura y periodo.
2. **Resumen** (3 a 5 frases): pipeline total en el periodo, qué parte tocó al menos una pieza de contenido, los dos temas que más aportan y la decisión principal.
3. **Tabla por pieza**: URL | tema | sesiones | oportunidades tocadas | originado (€) | influido (€, no sumable) | reparto (€) | ganado de reparto (€) | reparto por 1.000 sesiones | tendencia de tráfico | decisión | evidencia (fuerte, media, débil).
4. **Tabla por tema**: tema | piezas | sesiones | oportunidades | reparto (€) | reparto por 1.000 sesiones | decisión.
5. **Ranking de acciones**: tres listas (publicar más, actualizar, retirar o fusionar) con un máximo de 10 entradas cada una, ordenadas por importe en juego, y una frase de motivo por entrada.
6. **Páginas comerciales**: su pipeline aparte, para que se vea el peso real del contenido.
7. **Límites y mejoras de registro**: cobertura, supuestos y hasta tres cambios de medición que subirían la evidencia.

## Reglas

- No inventes datos, sesiones, importes ni tasas de conversión de referencia. Si una cifra no sale de los ficheros, no aparece.
- No sumes la columna de influido ni la presentes como total.
- No digas que una pieza "genera" ventas: con estos datos se demuestra coincidencia en el recorrido, no causa. Usa "originó", "tocó" o "influyó".
- Marca cada suposición con "(supuesto)" y explica de dónde sale.
- Cuando la cobertura sea baja, dilo en el resumen, no solo al final.
- No recomiendes retirar nada por tráfico bajo si no has comprobado el pipeline y la antigüedad.
- No prometas que actualizar o publicar más vaya a subir el pipeline: el ranking dice dónde está la evidencia, no lo que va a pasar.
