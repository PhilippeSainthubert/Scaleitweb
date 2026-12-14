---
name: formulario-multipaso-vs-unico
description: Compara un formulario de captación de una sola página con la alternativa de un flujo multipaso a partir del formulario actual y sus datos de abandono por campo, y decide con criterio explícito si conviene partirlo, en cuántos pasos y con qué orden de preguntas. Entrega el diseño paso a paso, el texto de cada botón, el microcopy de progreso y los eventos que hay que medir para comparar las dos versiones por oportunidades y no solo por envíos. Úsala cuando pidan decidir entre formulario multipaso o de una sola página, saber qué formulario convierte más, partir un formulario largo en pasos, diseñar un formulario por etapas o escribir la barra de progreso y los textos de cada paso.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/formulario-multipaso-vs-unico
---

# Formulario multipaso frente a formulario único

Esta skill decide si un formulario de captación debe seguir en una sola página o pasar a varios pasos, y entrega el diseño de pasos, el orden de preguntas y el microcopy de progreso. No revisa la utilidad de cada campo uno a uno, no programa el formulario y no promete cuánto va a subir la conversión.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El formulario actual**: HTML, captura o lista de campos en orden, con tipo, si es obligatorio y opciones de cada lista.
2. **Para qué existe**: pedir demo, descargar un recurso, pedir presupuesto. Y si al equipo comercial le faltan leads o le sobran.
3. **Volumen**: vistas del formulario y envíos al mes, aunque sea aproximado, y qué parte llega desde móvil.
4. **Datos de abandono**, lo que haya: inicios (primer campo tocado), último campo tocado antes de irse, errores por campo, tiempo hasta enviar.

Opcional y muy útil: cuántos envíos acaban en oportunidad, de dónde llega el tráfico, campos ocultos de origen que deben viajar con el envío y si la herramienta permite guardar envíos parciales.

Si no hay datos de abandono, dilo al principio: la decisión se toma por criterio, se marca como hipótesis y el entregable incluye el plan para medirlo. Si no sabes qué pasa con el lead tras el envío, pregúntalo, porque cambia qué datos tienen que ir en el primer paso.

## Proceso

### Paso 1. Localiza dónde se pierde la gente

Separa tres caídas, porque cada una pide una solución distinta:

- **Vista sin inicio**: ven el formulario y no tocan ningún campo. El formulario asusta por su tamaño o la oferta no convence.
- **Inicio sin envío, repartido**: la gente empieza y se va a lo largo de varios campos, sin un pico claro. Es cansancio acumulado.
- **Inicio sin envío, concentrado**: el abandono se dispara en uno o dos campos concretos (teléfono, presupuesto, texto libre) o en el envío por errores de validación.

Si solo tienes vistas y envíos, no puedes separar estas caídas. Dilo y trabaja con lo que pesa el formulario: número de campos visibles, campos caros y peso del móvil.

### Paso 2. Decide la estructura

Con el diagnóstico, elige una de cuatro salidas:

- **Mantener una sola página**: formularios cortos, de cuatro campos visibles o menos, sin ramas. Partirlos solo añade clics y una página de carga más.
- **Una sola página reordenada**: el abandono se concentra en un campo. Partir no lo arregla, lo esconde. Ese campo se quita, se hace opcional o se mueve al final o después del envío.
- **Dos pasos**: formularios de más de seis campos, caída repartida o vista sin inicio alta, mucho tráfico móvil. El primer paso se ve pequeño y se completa de un tirón.
- **Tres pasos o más**: solo si hay ramas reales (preguntas distintas según el perfil) o si el formulario no puede adelgazar porque cada dato se usa antes de la primera conversación. Más de tres pasos pide una justificación escrita.

Si el problema está en la caída por errores, la estructura no es la prioridad: arregla primero la validación. Y si la vista sin inicio es alta y el formulario ya es corto, el freno está en la oferta o en la página, no en el formulario: dilo y no propongas pasos.

Error típico: partir en pasos un formulario que tiene campos que nadie usa. Primero se recorta, luego se reparte.

### Paso 3. Ordena las preguntas

En multipaso, el orden decide quién llega al final:

1. **Primer paso, compromiso barato**: una o dos preguntas fáciles y relevantes para la persona, mejor con opciones en botones que con texto libre. Qué necesita, para cuándo, tamaño del equipo. Que sienta que el formulario trata de su caso.
2. **Datos de contacto pronto**: el email tiene que estar como mucho en el segundo paso. Si va al final y la persona abandona antes, no queda nada. Si la herramienta guarda envíos parciales, que alguien con criterio sobre protección de datos valide cómo se usan.
3. **Lo caro al final**: presupuesto, teléfono, texto libre. Quien ya ha completado dos pasos tiende a terminar, y si abandona aquí ya tienes el contacto.

Agrupa por tema: un paso es una sola idea (tu necesidad, tus datos, los detalles). Entre uno y cuatro campos por paso. Si un paso se queda con un campo trivial, fusiónalo con el de al lado.

Si hay ramas, define la condición en la respuesta del primer paso y escribe qué ve cada rama. Comprueba que ninguna rama acaba siendo más larga que el formulario original.

En una sola página aplica la misma lógica: de barato a caro, contacto antes que detalles.

### Paso 4. Escribe el microcopy de progreso

- **Indicador**: "Paso 1 de 2", con el total desde el principio. Nada de barras que avanzan más deprisa al inicio para engañar: si la persona descubre un paso que no esperaba, se va.
- **Nombre de cada paso**: lo que pide, en palabras del que rellena. "Tu proyecto", "Tus datos", no "Cualificación".
- **Botón de avance**: dice qué viene. "Siguiente: tus datos de contacto", no "Siguiente". En el último paso, el botón dice lo que pasa al enviar: "Reservar la demo".
- **Aviso de último paso**: "Último paso" encima del título, para que la persona sepa que falta poco.
- **Línea de tranquilidad** junto al campo intrusivo: por qué lo pides y qué harás con él.
- **Tiempo estimado** solo si es cierto y lo has comprobado rellenándolo.
- **Volver atrás** sin perder lo escrito.

### Paso 5. Revisa lo técnico que se rompe al partir

Señala estos riesgos para que los compruebe quien lo implemente:

- Los campos ocultos de origen y campaña tienen que viajar hasta el envío final.
- Cada paso necesita su evento de analítica; si los pasos no cambian de URL, no se registran solos.
- La conversión es el envío final, no completar el paso 1. Si se marca mal, el formulario "convierte más" sin que entre un lead más.
- En móvil, el botón de avance visible sin cerrar el teclado.

### Paso 6. Plan de medición y comparación

Define los eventos: vista del formulario, inicio, paso completado (con número de paso), error por campo, envío final. Y el indicador que decide: envíos que acaban en oportunidad, no envíos a secas. Un primer paso fácil puede traer más envíos de peor encaje.

Con el volumen que te han dado, di si cabe un test A/B. Si los envíos mensuales son pocos, no propongas un test que no va a concluir: lo honesto es cambiar, comparar un periodo antes y otro después con la misma fuente de tráfico, y dejar escritas las limitaciones.

## Qué entregas

1. **Veredicto en cuatro líneas**: estructura recomendada, la caída que lo justifica, el riesgo principal y si es hipótesis o está respaldado por datos.
2. **Diagnóstico**: tabla con campo, inicios o llegadas, abandonos, errores y lectura en una línea. Si no hay datos, tabla con campo, coste (barato, medio, caro) y lectura.
3. **Diseño**: tabla con paso, nombre visible, objetivo, campos en orden, condición de rama si la hay y texto del botón. Si la recomendación es una sola página, el orden nuevo de campos.
4. **Microcopy**: indicador de progreso, nombre y subtítulo de cada paso, botones, aviso de último paso, líneas de tranquilidad, mensaje de confirmación.
5. **Riesgos técnicos** para quien lo implemente.
6. **Plan de medición**: eventos, indicador de decisión y cómo comparar según el volumen.
7. **Supuestos y pendiente de verificar**, con el motivo en una línea.

## Reglas

- No inventes tasas de abandono, medias del sector ni cuánto sube la conversión con un formulario multipaso. Si hace falta un número, di cómo se mide.
- No prometas resultados. Explica qué fricción quita cada decisión.
- Marca con "[supuesto]" lo que no te han confirmado sobre el proceso comercial, la herramienta o la audiencia.
- No recomiendes multipaso para esconder campos que sobran ni para ocultar la longitud real del formulario.
- No pongas el email en el último paso de un formulario de tres o más.
- No inventes funciones ni menús de ninguna herramienta de formularios. Describe lo que hay que conseguir y que el usuario compruebe si la suya lo permite.
- No redactes textos legales ni afirmes qué exige la normativa sobre envíos parciales o consentimiento. Señálalo para que lo valide quien corresponda.
- No entregues un paso sin sus textos escritos.
