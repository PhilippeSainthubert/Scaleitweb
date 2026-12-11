---
title: "Comparar tu visibilidad en IA con la competencia: skill"
description: "Skill que compara tu visibilidad en ChatGPT, Perplexity y Gemini con la de tus competidores: cuota de mención, posición media y atributos de cada uno."
nombre: "Share of voice en IA frente a competidores"
tema: geo
pubDate: 2026-12-11
necesita:
  - "Tu marca y cómo quieres que te perciban"
  - "Lista de competidores con sus variantes de nombre"
  - "El panel de preguntas que usaste"
  - "Las respuestas capturadas, con motor, pregunta, repetición y fecha"
entrega: "Una tabla comparativa por competidor con cuota de mención, cobertura, posición media y atributos distintivos, la matriz de atributos, la lectura de qué hueco te asigna la IA y los siguientes pasos."
herramientas: ["ChatGPT", "Perplexity", "Gemini", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué es el share of voice en IA?"
    r: "Es la parte de las menciones que se lleva cada marca en las respuestas de los asistentes a un conjunto de preguntas de tu categoría. No es cuota de mercado: depende de las preguntas que elijas y de la fecha en que las hagas, por eso hay que repetir siempre el mismo panel."
  - p: "¿En qué se diferencia de la auditoría de menciones de marca?"
    r: "La auditoría mira tu marca: si apareces, cómo te describe la IA y qué fuentes cita. Esta skill pone a todos los competidores en la misma tabla y compara cuota, posición y atributos de cada uno, para ver qué hueco le ha dado la IA a cada marca."
  - p: "¿Por qué la posición media sale vacía para algunas marcas?"
    r: "Porque solo se calcula en respuestas que son listas ordenadas, y con menos de cinco listas no se da. En una respuesta en prosa no hay puesto, y deducirlo por el orden en que se nombran las marcas falsea la media."
  - p: "¿Cuántas respuestas necesito?"
    r: "La skill trabaja con lo que haya, pero con menos de 10 preguntas o una sola repetición el informe es orientativo y lo dice en el resumen. Para comparar marcas con algo de solidez conviene tener varias repeticiones por pregunta y motor."
---

Esta skill compara tu visibilidad en ChatGPT, Perplexity, Gemini u otros asistentes con la de tus competidores, a partir de las respuestas que ya has capturado a un panel fijo de preguntas. Devuelve una tabla por marca con cuota de mención, cobertura de preguntas, posición media en las listas y los atributos que la IA asocia a cada una, y después la lee: quién domina, qué hueco le asigna la IA a cada marca y qué hacer a continuación.

Compensa cuando ya tienes claro que tus compradores preguntan a los asistentes y la duda no es si apareces, sino frente a quién y con qué etiqueta.

## Para qué sirve

Saber que apareces en una de cada tres respuestas dice poco si no sabes cuánto aparece el competidor que te quita las operaciones, ni con qué palabras lo presenta la IA. Dos marcas con la misma cuota pueden estar en sitios muy distintos: una recomendada como la opción para grandes empresas, la otra mencionada de pasada con la pega de que es cara.

Hecho a mano se tuerce en sitios previsibles. Se cuentan como marcas distintas "Producto X" y "Empresa X". Se suman las preguntas tipo "alternativas a X", donde X sale por obligación, y su cuota se dispara. Se calcula una posición media a partir de párrafos en prosa, deduciendo un orden que la respuesta no tiene. Y los atributos se resumen de memoria, con lo que acaban reflejando lo que el equipo ya pensaba de cada competidor.

Con un prompt suelto es peor todavía: le pides al asistente que compare tu visibilidad con la de tu competencia y te devuelve un ranking con porcentajes sin haber leído una sola respuesta real.

## Cómo trabaja

Primero comprueba que el material es comparable: mismo panel en todos los motores, el mismo modo dentro de cada motor y fechas cercanas. Aparta las preguntas que nombran una marca concreta, porque inflarían su cuota, y las analiza por separado para ver qué alternativas propone la IA a cada competidor.

Después normaliza las entidades. Junta las variantes de cada nombre y añade los competidores que aparecen sin estar en tu lista. Si uno de ellos sale más que alguno de los tuyos, es competencia real a ojos de la IA, y el resumen lo dice.

Luego codifica respuesta a respuesta: formato, posición solo si es una lista ordenada, tipo de mención (recomendada, en lista, de pasada o con reserva) y los atributos casi literales. Con las primeras respuestas construye un libro de códigos de atributos, en lugar de traer categorías inventadas, y lo aplica al resto.

Por último calcula las métricas por marca y por motor, con el denominador siempre a la vista, y solo da por buena una ventaja si se mantiene en la mayoría de motores y repeticiones. La lectura llega al final porque, si se adelanta, solo sirve para confirmar lo que el equipo ya pensaba.

Si todavía no tienes el panel de preguntas, móntalo antes con el [set de prompts para medir visibilidad en IA](/skills/set-prompts-seguimiento-geo). Si lo que te preocupa es sobre todo tu propia marca, incluidos los errores de hecho y las fuentes, la herramienta es la [auditoría de menciones de marca en IA](/skills/auditoria-menciones-ia-marca).

## Un ejemplo

```text
Usa la skill de share of voice en IA frente a competidores.

Vendemos software de control horario a empresas de servicios
en España. Queremos que la IA nos asocie con "fácil de implantar"
y "cumplimiento legal". Competidores: A, B, C y D (D también
aparece como "D Time").

Te adjunto la hoja con 30 preguntas, tres repeticiones en
ChatGPT, Perplexity y Gemini, capturadas el 2 y el 3 de diciembre.
La columna "modo" indica si había búsqueda web.
```

La skill devuelve un resumen de cinco líneas, la tabla comparativa con una fila por marca, la cuota de cada marca en cada motor, la matriz de atributos con el porcentaje de menciones de cada código, las alternativas que propone la IA en las preguntas con marca, la lectura en párrafos cortos y entre tres y seis siguientes pasos ligados a un hallazgo. Por ejemplo, puede concluir que un competidor gana de forma consistente las preguntas de problema y que el atributo que la IA te asocia es el precio, no la implantación. Cierra con la metodología y te ofrece la tabla codificada en CSV para repetir la medición con el mismo criterio.

## Cuándo no usarla

No sirve si todavía no has capturado respuestas: la skill no consulta los asistentes ni rellena huecos. Tampoco si tus capturas mezclan meses, modos o paneles distintos sin anotarlo, porque cualquier comparación entre marcas sería ruido.

No es un estudio de mercado. Lo que mide es la cuota de un panel de preguntas elegido por ti, en unas fechas concretas, y los atributos son lo que dice la IA de cada marca, no lo que la marca hace de verdad.

Y no arregla lo que encuentra. Si la conclusión es que un competidor gana porque está en los comparadores y medios que cita la IA y tú no, el trabajo sigue en un [plan de presencia en las fuentes que cita la IA](/skills/plan-presencia-en-fuentes-citadas).
