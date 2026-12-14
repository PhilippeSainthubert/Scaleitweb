---
title: "Cómo vigilar a la competencia B2B: la skill de seguimiento"
description: "Skill que convierte webs, precios, notas de prensa y ofertas de empleo de tus competidores B2B en un informe de qué hacen y qué te toca decidir."
nombre: "Seguimiento de movimientos de la competencia"
tema: estrategia
pubDate: 2026-12-14
necesita:
  - "Entre dos y seis competidores con su web"
  - "El periodo que cubre el informe"
  - "El material del periodo, con la fecha de cada pieza"
  - "Qué vendes, a quién y por qué te eligen"
  - "El informe anterior, si existe"
entrega: "Un informe de periodo con la tabla de movimientos fechados, las hipótesis por competidor con su nivel de confianza, la decisión de actuar, vigilar o ignorar para cada una y la lista de qué mirar el próximo periodo."
herramientas: ["Webs de competidores", "Ofertas de empleo", "Notas de prensa", "LinkedIn"]
preguntas:
  - p: "¿La skill busca la información de los competidores por mí?"
    r: "No por defecto. Trabaja con lo que le pegas: textos de sus páginas, precios, notas de prensa, ofertas y publicaciones. Si tu asistente tiene búsqueda web puede completar huecos, pero marca qué encontró él y con qué URL."
  - p: "¿Cada cuánto conviene hacer este seguimiento?"
    r: "Depende de lo rápido que se mueva tu mercado. Para la mayoría de empresas B2B basta con una revisión mensual o trimestral; la skill está pensada para un periodo cerrado y para contrastar con el informe anterior."
  - p: "¿Qué hace si un competidor no ha hecho nada en el periodo?"
    r: "Lo dice. Distingue entre 'sin movimientos relevantes' y 'sin datos del periodo', porque no es lo mismo que el competidor esté quieto que no haber mirado."
  - p: "¿Sirve una sola oferta de empleo para saber hacia dónde va un competidor?"
    r: "No. La skill la registra como indicio y solo habla de patrón cuando al menos dos señales independientes apuntan en la misma dirección."
---

Para vigilar a la competencia B2B sin acabar con una carpeta de capturas que nadie lee, esta skill convierte lo que recopilas de tus competidores (cambios en su web, precios, notas de prensa, ofertas de empleo y publicaciones de LinkedIn) en un informe de qué están haciendo y qué implica para tu estrategia. Separa los hechos de las suposiciones y termina en decisiones: qué hacer ya, qué vigilar y qué ignorar.

Compensa cuando tienes un puñado de competidores que de verdad aparecen en tus operaciones y quieres una revisión mensual o trimestral que alguien use para decidir algo, no un boletín de novedades.

## Para qué sirve

El seguimiento de competencia suele fallar por exceso, no por falta. Se guarda todo, se reenvía cada nota de prensa al canal del equipo y, cuando llega la reunión de estrategia, nadie sabe qué de todo eso importa. O se va al otro extremo: un competidor cambia su home, alguien se alarma y se reorganiza medio trimestre por una frase.

Hecho a mano, los errores son siempre los mismos. Se trata un anuncio como si el producto ya existiera. Se lee una sola oferta de empleo como si fuera un plan de expansión. Se mezcla lo que publicó el competidor con lo que un prospecto contó de oídas. Y casi nunca se escribe por qué un movimiento se ignora, así que vuelve a discutirse cada mes.

Con un prompt suelto, el asistente resume bien cada pieza pero no las cruza, no les pone fecha ni confianza y propone "reforzar la diferenciación" como respuesta a todo.

## Cómo trabaja

Primero hace un inventario fechado y gradúa cada pieza: publicado por el competidor, de terceros u oído. Sin ese paso, todo lo demás se apoya en material de calidad desigual sin que se note.

Después clasifica cada movimiento por tipo (producto, precio, mensaje, mercado, equipo, financiación, canal) y, en los cambios de texto, cita la frase de antes y la de después. Las ofertas de empleo reciben un tratamiento aparte, porque son la señal que más adelanta y la que más se sobreinterpreta.

Con eso agrupa las señales de cada competidor en hipótesis. Solo habla de patrón cuando dos señales independientes apuntan al mismo sitio, y antes de la explicación estratégica prueba la aburrida: una subida de precios puede ser solo una subida de precios.

Por último cruza cada hipótesis con tu cliente ideal, tus motivos de compra y tus oportunidades abiertas, y decide actuar, vigilar o ignorar. El orden importa: si se empieza por las implicaciones, se reacciona a ruido.

## Un ejemplo

```text
Usa la skill de seguimiento de movimientos de la competencia.

Periodo: septiembre a noviembre. Competidores: tres, con su web.
Vendemos software de planificación de turnos a cadenas de
clínicas de 10 a 80 centros en España. Nos eligen por la
integración con su sistema de citas y la implantación rápida.

Te pego, por competidor y con fecha: la home de agosto y la
actual, su página de precios, sus notas de prensa del periodo,
las ofertas de empleo abiertas y las publicaciones de LinkedIn
de la empresa y del CEO. También el informe de junio a agosto
y dos oportunidades abiertas donde sale uno de ellos.
```

Devuelve un resumen de cinco líneas, la tabla de movimientos con fecha, fuente y nivel de evidencia, las hipótesis de cada competidor con su confianza y su explicación alternativa, la tabla de implicaciones con la decisión y una acción concreta para cada una, y la lista de qué comprobar el próximo trimestre. Lo que no tenía fecha o venía de oídas queda en pendientes.

## Cuándo no usarla

No sirve para preparar a ventas frente a un rival concreto. Para eso está la [battlecard frente a un competidor](/skills/battlecard-competidor), que se escribe con otro objetivo y para otro lector.

Tampoco decide tu posicionamiento. Si lo que necesitas es elegir en qué ejes diferenciarte frente a todo el mercado, conviene hacer antes el [mapa de posicionamiento](/skills/mapa-posicionamiento-competencia) y usar este seguimiento para ver si los demás se mueven hacia tu hueco.

Si lo que quieres analizar son solo sus anuncios, el [análisis de anuncios de la competencia](/skills/auditoria-anuncios-competencia) va más al detalle de ángulos y formatos.

Y no rellena lo que no le das. Con material escaso o sin fechas, el informe sale corto y con muchas cosas pendientes de verificar, que es lo honesto.
