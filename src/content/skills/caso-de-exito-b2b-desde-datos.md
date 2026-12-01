---
title: "Plantilla de caso de éxito B2B: skill para escribirlo con datos"
description: "Cómo escribir un caso de éxito B2B con IA: una skill que convierte las notas del proyecto y las métricas de antes y después en un caso publicable."
nombre: "Caso de éxito B2B con datos reales"
tema: contenido
pubDate: 2026-12-01
necesita:
  - "Notas del proyecto, sin resumir"
  - "Métricas de antes y después, con fuente y periodo"
  - "Sector, tamaño y actividad del cliente"
  - "Qué se puede publicar y qué no"
  - "La cita del cliente, si la hay"
entrega: "El caso de éxito redactado con estructura de reto, enfoque y resultados, una tabla de métricas con su fuente, ventana y nivel de atribución, la versión corta para propuestas y el paquete de aprobación para el cliente."
herramientas: ["Notas de proyecto", "Métricas antes y después", "CRM", "GA4", "Cita del cliente"]
preguntas:
  - p: "¿Qué estructura tiene un caso de éxito B2B?"
    r: "Reto, enfoque y resultados, en ese orden. El reto cuenta la situación desde el punto de vista del cliente y lo que le costaba; el enfoque, qué se hizo y qué se descartó; los resultados, las cifras con su periodo y su fuente. La cita del cliente va donde sostiene algo, no de adorno al principio."
  - p: "¿Puedo hacer un caso de éxito si no tengo cifras de antes?"
    r: "Con la skill sí, pero no sale un caso de éxito con datos: sale una descripción de proyecto, y se entrega marcada como tal. Sin línea base no hay nada contra lo que comparar, y presentar solo el después es lo que hace que los casos no se crean."
  - p: "¿Cómo evito exagerar los resultados sin que el caso quede flojo?"
    r: "Separando lo que el trabajo causó de lo que solo pasó a la vez. La skill etiqueta cada resultado como atribuible, contribuyó o acompañó, y lista los factores externos del periodo. Un caso que reconoce sus límites se lee como creíble, no como débil."
  - p: "¿Qué hago si el cliente no deja poner su nombre?"
    r: "Se anonimiza por descripción: sector, tamaño y tipo de negocio. La skill comprueba que esa descripción no identifique a la empresa en mercados pequeños y, si lo hace, sube un nivel de abstracción o te dice que pidas permiso."
---

Esta skill convierte las notas de un proyecto y las métricas de antes y después en un caso de éxito B2B listo para publicar, con estructura de reto, enfoque y resultados. Antes de redactar nada depura las cifras: comprueba que los periodos comparados sean equivalentes, que la métrica signifique lo mismo en las dos fechas y que el volumen dé para hablar en porcentajes.

Compensa cuando el proyecto fue bien, tienes los datos repartidos entre un panel, una hoja y la cabeza de quien lo llevó, y lo que falta es el rato de ordenarlo sin inflarlo.

## Para qué sirve

El caso de éxito es la pieza que más se pide en ventas B2B y la que más se queda sin escribir. No por falta de material, sino porque reunir las cifras, acordar qué se puede contar y conseguir que el cliente apruebe el texto son tres tareas distintas que nadie tiene asignadas.

Cuando se hace a mano con prisa, falla casi siempre por lo mismo. Se comparan periodos que no son comparables, tres meses contra seis, y la mejora es en parte aritmética. Se calcula un porcentaje sobre cuatro reuniones, y un 75% que viene de pasar de 4 a 7 es ruido presentado como resultado. Se presenta como causa lo que solo coincidió en el tiempo, ignorando que ese trimestre también subió el presupuesto o entró un comercial nuevo. Y se firma una cita que redactó el proveedor y el cliente aprobó por educación.

El resultado es un texto que el comprador lee en diagonal, porque ha visto veinte iguales. Decidir qué métricas sostienen de verdad un caso es el mismo problema que [elegir los KPIs de ventas que importan](/blog/kpis-ventas-b2b): si solo enseñas impresiones y clics, no has demostrado nada.

## Cómo trabaja

El orden está pensado para que las decisiones incómodas se tomen antes de redactar, no después con el texto ya escrito.

Primero, qué se puede contar: nombre y logo, descripción anónima o anonimato real, y qué pasa con los importes. Eso condiciona cada frase, así que va al principio.

Después, la limpieza de las métricas. Ventanas del mismo número de días, misma definición de la métrica en las dos fechas, misma fuente en cada fila y un umbral de volumen por debajo del cual se dan números absolutos en lugar de porcentajes. Las cifras se clasifican en métricas de negocio, intermedias y de actividad, y el titular solo puede salir de las dos primeras.

Luego, la separación entre causa y coincidencia. La skill lista todo lo que cambió en el mismo periodo y etiqueta cada resultado como atribuible, contribuyó o acompañó. Es la misma honestidad que hace falta cuando [el último clic te miente](/blog/atribucion-ultimo-clic-miente), aplicada a un texto comercial.

Con eso resuelto, la redacción: el reto contado desde el cliente y con su coste, el enfoque con las decisiones y lo descartado, los resultados en tabla y la cita colocada donde sostiene un argumento. Al final, la versión corta para propuestas y el paquete de aprobación con las frases y las cifras que el cliente tiene que validar.

## Un ejemplo

```text
Usa la skill de caso de éxito B2B con datos reales.

Te paso las notas del proyecto con un fabricante de
maquinaria de 120 empleados y el export del CRM con
leads, oportunidades y cierres de los seis meses
anteriores y los seis posteriores.

En ese periodo también contrataron a un comercial más.
El caso va a la web. Podemos decir el sector y el tamaño,
no el nombre, y nada de importes de contrato.

La cita del cliente está al final de las notas, tal cual
la escribió por email.
```

Lo que devuelve es la ficha de cabecera, el titular, el caso redactado con sus tres secciones, la tabla de resultados con ventana, fuente y etiqueta de atribución, la cita con su original al lado si hubo que limpiarla, los factores externos que no se pueden atribuir al trabajo, la versión corta y la lista de lo que falta por confirmar.

## Cuándo no usarla

No mide nada. Trabaja con las cifras que le pegas y no entra en tu CRM ni en tu analítica a comprobarlas, así que si el export está mal, el caso estará mal.

No sirve para un proyecto sin línea base ni para uno que todavía no ha terminado. Y si el material que tienes es una conversación con el responsable del proyecto en lugar de notas y datos, el orden correcto es otro: empieza por [el artículo desde una entrevista a un experto](/skills/articulo-b2b-desde-entrevista-experto) y deja el caso de éxito para cuando tengas las cifras.

Tampoco decide si el caso se puede publicar. Eso lo firma el cliente, y la skill prepara el paquete para que esa aprobación sea rápida.
