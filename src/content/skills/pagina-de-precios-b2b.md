---
title: "Cómo redactar una página de precios B2B: skill para el copy"
description: "Skill que redacta el copy de tu página de precios B2B: nombres de plan, comparativa, FAQ de facturación y botones, sin contradecir tu contrato."
nombre: "Copy de página de precios B2B"
tema: contenido
pubDate: 2026-12-14
necesita:
  - "La hoja de precios con planes, unidades y límites"
  - "Qué pasa al superar cada límite"
  - "Las condiciones de contrato y facturación"
  - "Las objeciones que oye el equipo comercial"
  - "La página de precios actual (opcional)"
entrega: "Todos los textos de la página de precios listos para maquetar: nombres de plan, tarjetas, tabla comparativa, mapa de objeciones, preguntas frecuentes de facturación y botones, con las contradicciones y los datos que faltan señalados."
herramientas: ["Hoja de precios", "Condiciones de contrato", "Objeciones de ventas", "Página de precios actual"]
preguntas:
  - p: "¿Qué diferencia hay entre esta skill y la de estructura de página de precios?"
    r: "La de estructura decide cuántos planes se muestran, en qué orden, cuál se destaca y si se publica el precio. Esta parte de esa estructura ya decidida y escribe las palabras: nombres, descripciones, filas de la tabla, preguntas de facturación y botones."
  - p: "¿Qué preguntas frecuentes debe tener una página de precios B2B?"
    r: "Las que frenan la firma: si el precio lleva IVA, si hay permanencia y cómo se cancela, qué pasa al superar un límite, si se puede cambiar de plan, si hay coste de alta, cómo se paga y qué pasa con los datos al darse de baja. Cada respuesta tiene que salir de tus condiciones, no de una plantilla."
  - p: "¿Qué hace la skill si no le doy las condiciones del contrato?"
    r: "Escribe las preguntas de facturación igualmente, pero deja la respuesta marcada como pendiente. No rellena plazos, permanencias ni días de prueba que no le hayas dado."
---

Esta skill redacta el copy completo de una página de precios B2B: nombres de plan, la línea de para quién es cada uno, las filas de la tabla comparativa, las preguntas frecuentes de facturación y el texto de cada botón. Para redactar bien una página de precios B2B hay que partir de la hoja de precios, las condiciones del contrato y las objeciones reales de ventas, y eso es lo que pide antes de escribir una sola línea.

Compensa cuando ya tienes claros los planes y los precios pero la página no se entiende, cuando has cambiado de condiciones y los textos se han quedado viejos, o cuando los comerciales siguen respondiendo en cada llamada las mismas dudas de facturación que la página debería resolver.

## Para qué sirve

La página de precios la lee alguien que está cerca de decidir, y a menudo también su departamento financiero. Ahí cada palabra cuenta como compromiso. Los fallos típicos son de copy, no de diseño: planes llamados Pro y Premium que no dicen a quién van dirigidos, una tabla con los nombres internos de los módulos, "ilimitado" en una celda cuando hay un tope de uso razonable, tres botones que ponen "Contactar" y unas preguntas frecuentes que responden "consúltanos" a todo lo que importa.

El fallo más caro es otro: la página dice una cosa y el contrato otra. "Sin permanencia" arriba y doce meses en las condiciones. Eso no solo frena la venta, también genera reclamaciones después.

Con un prompt suelto, el asistente rellena los huecos con lo que suele poner una página de precios: catorce días de prueba, cancelación cuando quieras, soporte prioritario. Suena bien y no es tuyo. Esta skill hace lo contrario: cada texto se apoya en un hecho que tú le has dado, y lo que falta lo deja marcado.

## Cómo trabaja

Empieza por un inventario de hechos: precios, unidades, límites, qué pasa al superarlos y las condiciones de contrato. Busca contradicciones entre la hoja, el contrato y la página actual, y las pone al principio de la entrega sin elegir cuál es la buena.

Después fija los términos: si la tarjeta dice "usuarios", la tabla y las preguntas frecuentes no dicen "licencias" ni "puestos". Con eso resuelto, escribe de lo concreto a lo general: nombres de plan con dos propuestas cada uno, línea de público, puntos diferenciales que empiezan por lo que el cliente puede hacer, filas de la tabla en el idioma del comprador y con valores en vez de checks.

Luego coloca cada objeción en el sitio donde se responde (tarjeta, junto al precio, preguntas frecuentes o debajo del botón) y redacta entre seis y diez preguntas de facturación. Los botones dicen lo que pasa al pulsarlos, y el titular se escribe al final, porque resume todo lo anterior.

El orden importa: si escribes el titular primero, acabas prometiendo algo que luego la tabla no sostiene.

Si todavía no has decidido cuántos planes mostrar o si publicar el precio, eso va antes, con la [estructura de página de precios B2B](/skills/pricing-page-b2b). Y para trabajar los botones de toda la web, no solo los de esta página, está la skill de [copy de CTA B2B](/skills/copy-cta-b2b).

## Un ejemplo

```text
Usa la skill de copy de página de precios B2B.

Vendemos un software de planificación de turnos para clínicas
y residencias. Firma el director de centro o el gerente.

Planes: Básico 4 euros por empleado al mes (hasta 30 empleados),
Centro 6 euros (hasta 150, con app para la plantilla y avisos)
y Grupo a medida para varios centros. IVA no incluido.
Alta de 300 euros en Centro. Contrato anual, pago mensual.

Si se pasan de empleados, se factura el exceso al mes siguiente.

Objeciones: "¿y si en verano tenemos más plantilla?",
"¿tenemos que firmar un año?", "¿quién carga los cuadrantes
que ya tenemos?".

Te pego las condiciones y el texto de la página actual.
```

Devuelve primero los avisos (por ejemplo, si la página actual dice algo distinto del contrato sobre la permanencia), la lista de términos fijados, dos propuestas de nombre por plan, la cabecera, el texto de cada tarjeta, la tabla comparativa con su ayuda por fila, el mapa de objeciones con el hecho que respalda cada respuesta, las preguntas frecuentes de facturación y lo pendiente de verificar.

## Cuándo no usarla

No decide tu precio ni tu empaquetado. Si la duda es cuánto cobrar o qué va en cada plan, eso se resuelve antes con clientes y márgenes delante.

Tampoco sirve si no tienes las condiciones por escrito: puede redactar las preguntas, pero las respuestas de facturación saldrán como pendientes, y publicar una página así no tiene sentido.

No sustituye a una revisión legal. Si las condiciones son complejas o cambian por país, que alguien con ese criterio lea las preguntas de facturación antes de publicar.

Y si el problema es que nadie entiende qué vendes, la página de precios no lo arregla: empieza por la [propuesta de valor](/skills/propuesta-de-valor-b2b).
