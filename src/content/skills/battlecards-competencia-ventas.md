---
title: "Reseñas de un competidor para tu battlecard de ventas: skill"
description: "Skill que analiza las reseñas de los clientes de un competidor y las cruza con tus oportunidades perdidas para dar a ventas patrones con evidencia."
nombre: "Reseñas de un competidor para ventas"
tema: estrategia
pubDate: 2026-12-10
necesita:
  - "Reseñas de sus clientes en directorios"
  - "Notas de oportunidades perdidas contra él"
  - "Tu cliente ideal en dos líneas"
  - "Reseñas de tu producto, si las hay"
entrega: "Los patrones de queja y elogio de los clientes del competidor, con número de reseñas, fechas y cita, cruzados con tus pérdidas y con una pregunta de comprobación por patrón. Material con evidencia para una battlecard, no la battlecard."
herramientas: ["Reseñas en directorios de software", "Notas de oportunidades perdidas", "Web del competidor"]
preguntas:
  - p: "¿Para qué sirven las reseñas de un competidor en ventas?"
    r: "Son la única fuente donde hablan sus propios clientes. Bien leídas, dicen dónde falla y dónde gana de verdad, pero solo cuando una queja se repite en varias reseñas de empresas parecidas a las tuyas y sigue apareciendo en las recientes."
  - p: "¿En qué se diferencia de la skill de battlecard frente a un competidor?"
    r: "La battlecard frente a un competidor monta la ficha completa: diferencias y paridad, trampas, respuestas a objeciones y modelos de precio. Esta no la escribe: analiza a fondo las reseñas de sus clientes, las cruza con tus pérdidas y le entrega a esa battlecard patrones contados y con fuente."
  - p: "¿Cuántas reseñas hacen falta?"
    r: "No hay un número mágico, pero la skill solo considera patrón un tema que aparece en al menos tres reseñas independientes de empresas que encajan con tu cliente ideal. Si hay pocas, lo dice en el veredicto y marca el resultado como hipótesis."
---

Esta skill analiza las reseñas que los clientes de un competidor dejan en directorios de software y las cruza con las oportunidades que perdiste contra él. Te dice qué quejas y qué elogios se repiten en empresas parecidas a las tuyas, cuáles explican de verdad tus pérdidas y cuáles conviene no usar, para que la battlecard de ventas se apoye en evidencia y no en lo que alguien recuerda.

Compensa cuando un mismo rival aparece en operaciones importantes, tiene un volumen razonable de reseñas públicas y tu equipo repite sobre él cosas que nadie ha comprobado.

## Para qué sirve

Las reseñas de un competidor suelen usarse mal. Alguien lee tres de una estrella, copia la frase más dura y acaba en la battlecard como si fuera lo que piensan todos sus clientes. Luego el comprador abre el mismo directorio, ve una media alta y el argumento se cae, y con él la credibilidad del comercial.

Con un prompt suelto pasa algo parecido: sale un resumen de "puntos fuertes y débiles" sin contar cuántas reseñas dicen cada cosa, sin mirar de qué año son y sin preguntarse si a tu producto le pasa lo mismo. Y casi nunca se cruza con lo único que importa: si esos problemas salieron en las operaciones que perdiste.

## Cómo trabaja

Primero limpia el corpus: quita duplicados y reseñas sin texto, y separa las de empresas que encajan con tu cliente ideal de las que no. Una queja de un perfil que nunca te compraría no se va a oír en tus llamadas.

Después parte cada reseña en fragmentos y los codifica por tema y polaridad. Así una reseña de cinco estrellas también aporta su queja, y una de una estrella también puede contener un elogio.

Con eso separa patrón de anécdota: un tema cuenta si aparece en al menos tres reseñas independientes que encajan, no se concentra en un momento puntual y sigue vivo en las recientes. Los elogios repetidos se tratan con el mismo rigor, porque marcan dónde gana el competidor.

Luego aplica la prueba de simetría: si tus clientes se quejan de lo mismo, el patrón no sirve como argumento. Y solo al final reconstruye por qué perdiste cada operación y cruza las dos fuentes. Ese orden importa: si empiezas por las pérdidas, acabas buscando en las reseñas lo que confirma la historia que ya tenías.

El resultado clasifica cada patrón como confirmado, solo en reseñas o solo en pérdidas, con una pregunta para comprobar en la llamada si al comprador le afecta.

## Un ejemplo

```text
Usa la skill de reseñas de un competidor para ventas.

Competidor: [nombre y URL]. Te pego 40 reseñas suyas
copiadas de dos directorios, con fecha, puntuación y
el perfil del autor cuando aparece.

Nuestro cliente ideal: empresas de logística de 20 a
200 vehículos; decide el director de operaciones.

Te paso 8 oportunidades perdidas contra él este año,
con las notas del comercial y el motivo del CRM, y 15
reseñas nuestras del mismo directorio.
```

Devuelve un veredicto con el tamaño del corpus útil, la fortaleza real del competidor y el patrón de queja más sólido; la tabla de patrones con número de reseñas, proporción, fechas y cita; la reconstrucción de cada pérdida; el cruce entre ambas fuentes con una pregunta de comprobación por patrón; y la lista de lo que no conviene usar, con su motivo. Lo que no se puede comprobar queda como pendiente.

## Cuándo no usarla

Si lo que necesitas es la battlecard terminada, con diferencias, trampas y respuestas a objeciones, usa la [battlecard frente a un competidor](/skills/battlecard-competidor) y pásale el resultado de esta como anexo.

Si tus pérdidas son sobre todo contra no hacer nada o contra aplazar el proyecto, el problema no es un competidor concreto: empieza por el [análisis de motivos de pérdida](/skills/analisis-motivos-perdida).

Tampoco sirve si el competidor apenas tiene reseñas públicas o casi ninguna es de empresas parecidas a las tuyas: el análisis saldrá como hipótesis, y conviene saberlo antes de dedicarle tiempo. Y no es material para el cliente: es interno.
