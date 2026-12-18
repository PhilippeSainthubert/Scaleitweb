---
title: "Plantilla de brief para carrusel de LinkedIn: skill de diseño"
description: "Skill que convierte el guion de un carrusel de LinkedIn o un post con datos en un brief de diseño: jerarquía, textos finales y gráficos."
nombre: "Brief visual para carruseles y gráficos"
tema: linkedin
pubDate: 2026-12-18
necesita:
  - "El guion del carrusel o el post con datos"
  - "Los datos de origen de cada cifra, con fuente y fecha"
  - "Formato y proporción de las piezas"
  - "Manual de marca o colores y tipografías (opcional)"
entrega: "Un brief slide a slide con elemento dominante, texto final, ficha de cada gráfico con sus reglas de honestidad y notas de marca aplicadas, más la lista de lo pendiente de verificar."
herramientas: ["Guion de carrusel", "Datos o cifras propias", "Manual de marca", "Canva, Figma o Google Slides"]
preguntas:
  - p: "¿Qué debe incluir un brief de diseño para un carrusel de LinkedIn?"
    r: "El texto definitivo de cada slide, qué elemento manda en cada una, el gráfico que lleva cada dato con su fuente y las reglas de marca traducidas a decisiones concretas. Si el diseñador tiene que inventarse algo de eso, el brief está incompleto."
  - p: "¿La skill elige el tipo de gráfico?"
    r: "Sí. Lo elige según lo que tiene que ver quien lo mira (comparar, ver una evolución, ver una parte del todo) y fija las reglas para que no engañe: eje en cero en las barras, fuente y fecha, redondeo coherente y base visible."
  - p: "¿Qué pasa si no tengo manual de marca?"
    r: "La skill trabaja con una propuesta neutra de color y tipografía y la marca como propuesta, no como marca, para que la valides antes de maquetar."
  - p: "¿Diseña las diapositivas?"
    r: "No. Entrega el brief para que las maquete un diseñador o tú en tu herramienta. Tampoco escribe el guion desde cero: parte de uno que ya tengas."
---

Esta skill es una plantilla de brief para carrusel de LinkedIn que se rellena sola: le pasas el guion del carrusel o un post con datos y te devuelve el documento que recibe el diseñador, con la jerarquía de cada diapositiva, los textos finales, el tipo de gráfico para cada cifra y las notas de marca. Compensa cuando el guion ya está escrito y lo que falta es que alguien lo maquete sin tener que adivinar qué querías decir.

Sirve igual si maqueta un diseñador, un freelance o tú mismo en Canva un viernes por la tarde. En los tres casos, el trabajo que ahorra es el mismo: tomar las decisiones visuales antes de abrir la herramienta, no durante.

## Para qué sirve

El paso del guion al diseño es donde se pierden la mayoría de carruseles con datos. Se manda un documento con el texto y una frase tipo "hazlo con nuestra marca", y el diseñador decide solo cuatro cosas que no le tocan: qué es lo importante de cada slide, qué texto recortar porque no cabe, qué gráfico poner a cada cifra y qué hacer cuando el color de marca no se lee sobre el fondo.

Lo que suele salir mal:

- **Slides con dos protagonistas.** Un título largo y una cifra grande compitiendo, y en el móvil no se lee ninguno.
- **Recortes a ciegas.** El texto no cabe en 4:5 y se recorta en la herramienta de diseño, con prisa y sin criterio editorial.
- **Gráficos que engañan sin querer.** Barras con el eje cortado que convierten una diferencia de dos puntos en un abismo, tartas de seis colores, porcentajes sin base que salen de una encuesta de doce personas.
- **Cifras que no cuadran.** El texto dice una cosa, el gráfico otra y el dato de origen una tercera.

Con un prompt suelto tipo "hazme el brief de este carrusel" sale una lista de slides con "fondo azul, título en negrita". La skill obliga a decidir el elemento dominante de cada slide, a elegir el gráfico por la pregunta que responde y a escribir las reglas de honestidad de cada dato.

## Cómo trabaja

1. **Revisa el guion.** Comprueba que cada slide tenga una sola idea, que los títulos seguidos cuenten el argumento y cuántas palabras lleva cada una. Si el problema es de guion, lo dice antes de diseñar.
2. **Jerarquía por slide.** Tres niveles: dominante, apoyo y secundario. Si la slide gira en torno a un número, manda el número; si es un argumento, el título; si es una comparación, el gráfico.
3. **Gráfico según la pregunta.** Comparar categorías pide barras ordenadas, una evolución pide línea, un solo dato pide cifra grande. Las estimaciones y opiniones no llevan gráfico.
4. **Reglas de honestidad.** Eje, fuente, fecha, redondeo, base del porcentaje y cuadre con el dato de origen.
5. **Textos finales.** Todo lo que aparece en pantalla, escrito tal cual, con el mismo término para lo mismo y el texto alternativo de cada imagen.
6. **Marca aplicada.** Traduce el manual a decisiones de este carrusel y señala dónde choca con la legibilidad.

El orden va de lo que cambia más a lo que cambia menos. Si arreglas el guion al final, tiras la jerarquía y los gráficos que ya habías decidido. Y la marca va al final porque se aplica sobre una estructura cerrada, no al revés.

## Un ejemplo

```text
Usa la skill brief-creatividades-carrusel-linkedin.

Te pego el guion de un carrusel de 9 slides sobre el tiempo que
tardan nuestros leads en convertirse en oportunidad, y debajo la
tabla de datos de la que salen las cifras (export del CRM, enero a
junio). Formato: documento en 4:5. Lo maqueta nuestra diseñadora en
Figma. Adjunto el manual de marca en PDF. Es orgánico, sin anuncios.
```

La skill devuelve primero los cambios al guion (por ejemplo, partir una slide que mezcla dos ideas y recortar un cuerpo que no cabe). Después, la tabla slide a slide con el elemento dominante, el texto final y el visual de cada una; una ficha por gráfico con los valores exactos, la serie destacada, el eje, la fuente y el texto alternativo; las notas de marca por nivel de jerarquía y la lista de lo pendiente, como una cifra del guion que no aparece en la tabla de origen. Los datos del ejemplo son tuyos: la skill no añade ninguno.

Si todavía no tienes el guion, empieza por el [guion de carrusel para LinkedIn](/skills/guion-carrusel-linkedin). Si las cifras salen de un estudio o un export interno que aún no has ordenado, la skill de [artículo basado en datos propios](/skills/articulo-con-datos-propios) te ayuda a sacar antes los hallazgos y sus advertencias.

## Cuándo no usarla

- **Si no hay guion.** La skill no escribe el carrusel desde cero; con un tema suelto te pedirá el material.
- **Si las piezas son anuncios.** Para creatividades de paid social con varias ubicaciones y variantes de test encaja mejor el [briefing creativo para diseño de anuncios](/skills/briefing-creatividades-para-diseno).
- **Si los datos no se pueden publicar.** La skill no decide qué es confidencial. Resuélvelo antes de pasarle cifras de clientes.
- **Si buscas la imagen terminada.** Entrega instrucciones y textos, no el PDF ni las slides.
- **Si necesitas las especificaciones técnicas de LinkedIn.** Tamaños de archivo y dimensiones exactas cambian; compruébalos en la ayuda oficial de LinkedIn antes de exportar.
