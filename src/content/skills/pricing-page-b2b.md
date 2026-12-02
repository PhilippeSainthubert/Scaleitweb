---
title: "Cómo hacer una página de precios B2B: la skill que la estructura"
description: "Cómo hacer una página de precios B2B con IA: una skill que decide cuántos planes mostrar, en qué orden, qué lleva la tabla comparativa y qué dice cada CTA."
nombre: "Estructura de página de precios B2B"
tema: cro
pubDate: 2026-12-02
necesita:
  - "Los planes actuales con su precio y qué incluye cada uno"
  - "El modelo de cobro y los límites de cada plan"
  - "A quién vendéis y quién decide la compra"
  - "Las objeciones de precio que escuchan los comerciales"
  - "Páginas de precios de dos o tres competidores (opcional)"
entrega: "La estructura completa de la página de precios: decisión de publicar precio, número y orden de planes, plan destacado, texto de cada tarjeta, filas de la tabla comparativa, preguntas frecuentes y el CTA de cada plan."
herramientas: ["Lista de planes y precios", "Objeciones de ventas", "Páginas de precios de competidores", "GA4"]
preguntas:
  - p: "¿Hay que publicar los precios en una web B2B?"
    r: "Casi siempre conviene dar alguna referencia, aunque no sea el precio cerrado: un desde, un rango o una inversión mínima. Esconder el precio del todo filtra al revés, porque el comprador que encajaba se va a comparar y el que no encajaba rellena el formulario igual."
  - p: "¿Cuántos planes debe tener una página de precios?"
    r: "Uno por decisión de compra distinta, no por tramo de precio. Tres visibles más una opción a medida es lo habitual en B2B. Si dos planes se compran por el mismo motivo, sobra uno, y por encima de cuatro columnas la gente deja de comparar."
  - p: "¿La skill decide cuánto tengo que cobrar?"
    r: "No. Trabaja con los precios y los límites que ya tienes y decide cómo se presentan: qué plan se destaca, en qué orden van, qué justifica cada salto de precio y dónde se responden las objeciones de dinero."
  - p: "¿Sirve si vendemos proyectos a medida sin planes cerrados?"
    r: "Sí, con otro resultado. En vez de tarjetas con precio, propone bandas por tamaño o tipo de proyecto, el suelo de inversión, qué incluye cada banda y las preguntas que hay que responder antes de la llamada."
---

Esta skill convierte tus planes, tus límites y las objeciones que escucha el equipo comercial en la estructura completa de una página de precios B2B: cuántos planes se muestran, en qué orden, cuál se destaca, qué dice cada tarjeta, qué filas lleva la tabla comparativa y qué texto va en cada botón. La primera decisión que resuelve es la que suele atascar el proyecto: si se publica el precio y en qué forma.

Compensa cuando estás montando la página desde cero, cuando llevas meses discutiendo internamente si poner precios, cuando has cambiado de modelo de cobro y la página se ha quedado vieja, o cuando los comerciales repiten las mismas preguntas de dinero en todas las primeras llamadas.

## Para qué sirve

La página de precios es la que más visita la gente que está a punto de comprar, y en B2B suele ser la peor cuidada. Los síntomas se repiten: cuatro o cinco planes que nadie sabe distinguir, nombres tipo Pro y Premium que no dicen a quién van dirigidos, una tabla de treinta filas con marcas de verificación donde todo parece igual, saltos de precio que no se justifican, y tres botones idénticos que ponen "Contactar".

Hecha a mano, la discusión se va al diseño y al color del plan destacado, y nadie resuelve lo de fondo: qué decisión está tomando el visitante en esa pantalla y qué información le falta para tomarla. Con un prompt suelto salen tres tarjetas bonitas y genéricas, con los límites inventados y unas preguntas frecuentes que no responden ninguna objeción real.

La diferencia está en partir de lo que ya existe: tus planes, tus topes de uso, lo que pasa cuando alguien los supera y las frases exactas que dicen los clientes cuando ven el presupuesto. Esa página tampoco se diseña en el vacío: depende de dónde estás frente a los demás, algo que se aclara con un [mapa de posicionamiento](/skills/mapa-posicionamiento-competencia).

## Cómo trabaja

Primero decide la forma de publicar el precio (cerrado, desde, rango, por bandas de tamaño o sin precio) según cuánto varía entre dos clientes parecidos, y deja escrito el coste de cada opción. Después fija la unidad de cobro que se ve en pantalla y comprueba que el comprador pueda calcular lo que va a pagar con datos que ya tiene.

Solo entonces entra en los planes: uno por decisión de compra distinta, con la frase "este plan es para X que necesita Y" como prueba de que no sobra ninguno. Luego el orden, el plan destacado con una etiqueta que diga por qué, y los saltos de precio justificados.

Al final baja al detalle: la misma estructura en las tres tarjetas, una tabla comparativa con solo las filas que cambian entre planes y valores concretos en vez de checks, cada objeción colocada en el sitio donde se responde, y un CTA por plan ajustado al compromiso que pide (empezar, probar, reservar llamada, pedir presupuesto). Ese orden importa: no puedes escribir el botón hasta saber qué vende cada plan y a quién.

## Un ejemplo

```text
Usa la skill de estructura de página de precios B2B.

Vendemos un software de gestión documental a asesorías de 5 a
80 empleados. Decide el socio o el responsable de operaciones.

Planes actuales: Básico 49 euros/usuario/mes (hasta 3 usuarios,
20 GB), Avanzado 89 (hasta 15 usuarios, 200 GB, firma digital)
y Corporativo a medida. Hay un alta de 500 euros en Avanzado.

Objeciones que oímos: "es caro por usuario si somos 20",
"¿qué pasa si nos pasamos de almacenamiento?", "¿hay que
firmar un año?" y "¿quién migra los documentos que ya tenemos?".

Queremos que pidan una demo, menos en Básico, que se contrata
solo. Te paso las URLs de tres competidores.
```

Lo que devuelve es el veredicto en cinco líneas, el mapa de planes, el orden de bloques de la página, el texto completo de cada tarjeta, la tabla comparativa con sus categorías y filas, el mapa de objeciones, las preguntas frecuentes y los eventos a medir.

## Cuándo no usarla

No decide tu precio. Si la duda es cuánto cobrar o cómo empaquetar lo que vendes, eso se resuelve antes, con clientes y márgenes delante, y esta skill solo recoge el resultado.

Tampoco audita la página entera: se centra en precios y planes. Si lo que quieres es revisar una página de captación bloque a bloque, el trabajo es otro y lo hace la [auditoría de landing B2B](/skills/auditoria-landing-b2b).

Y si el problema no es la página sino que nadie entiende qué vendéis, el precio no lo arregla. Ahí toca empezar por la [propuesta de valor](/skills/propuesta-de-valor-b2b). Por último, no prometas movimientos de conversión: la skill ordena una decisión, no predice resultados.
