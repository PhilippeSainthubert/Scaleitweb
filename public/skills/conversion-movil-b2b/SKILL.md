---
name: conversion-movil-b2b
description: Revisa por qué una web o landing B2B convierte peor en móvil que en escritorio. Compara los datos por dispositivo que pega el usuario (GA4 u otra analítica), localiza en qué paso se pierde el móvil, audita capturas móviles pantalla a pantalla (tamaños, orden de bloques, teclados del formulario, elementos fijos que tapan contenido) y lee el informe de PageSpeed Insights para separar el peso de página de lo demás. Entrega hallazgos priorizados con su corrección concreta. Úsala cuando pidan mejorar la conversión en móvil, revisar la versión móvil de una landing, entender por qué el móvil no convierte o auditar un formulario en el móvil.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/conversion-movil-b2b
---

# Revisión de conversión en móvil

Esta skill entrega un diagnóstico de la experiencia móvil de una página B2B, con cada problema localizado en una captura y su corrección concreta. No rediseña la página entera ni audita el mensaje de escritorio: si el problema es la oferta o el público, lo dice y se para ahí.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. URL de la página y la acción objetivo (demo, contacto, descarga, prueba).
2. Datos por dispositivo del mismo periodo: sesiones, tasa de interacción o rebote, tiempo medio, eventos del embudo (vista del formulario, inicio, envío) y conversiones, separados en móvil, escritorio y tablet. Vale un export de GA4 con la categoría de dispositivo como dimensión o una tabla pegada.
3. Capturas móviles de arriba abajo, incluido el formulario abierto con el teclado en pantalla y el estado tras pulsar enviar. Mejor de un teléfono real que del simulador del navegador.
4. De dónde llega el tráfico móvil: anuncios de LinkedIn o Meta, Google, email, orgánico.

Opcional y muy útil: el informe de PageSpeed Insights de la URL en móvil (pegado o en captura), grabaciones de sesión o mapas de calor móviles, y qué pasa con el lead después (si ventas distingue leads de móvil).

Si faltan los datos, trabaja solo con las capturas y avisa de que la prioridad es criterio, no evidencia. Si faltan las capturas, no audites la interfaz de memoria ni a partir de la URL sin verla: limita el informe a los datos y pide las capturas para la segunda parte.

## Proceso

### Paso 1. Decidir si el móvil es de verdad un problema

En B2B es normal que el móvil convierta menos: mucha gente descubre en el teléfono y vuelve a pedir la demo desde el ordenador del trabajo. Una tasa menor no basta. Mira tres cosas:

- **Peso del móvil en el tráfico.** Si el móvil trae una parte pequeña de las sesiones, aunque convierta mal, el arreglo mueve poco. Dilo.
- **Tamaño de la muestra.** Si alguno de los dos segmentos tiene pocas decenas de conversiones en el periodo, trata la diferencia como señal y no como conclusión. Pide un periodo más largo antes de priorizar.
- **Origen del tráfico.** Compara móvil contra escritorio dentro del mismo canal. Si casi todo el móvil viene de paid social y casi todo el escritorio de búsqueda, la diferencia es de intención, no de interfaz.

Si después de esto la brecha sigue siendo grande y el móvil pesa, sigue. Si no, recomienda no priorizar el móvil y explica por qué.

### Paso 2. Localizar dónde se cae el móvil

Calcula, para cada dispositivo, el paso de un evento al siguiente: sesión, scroll o vista del formulario, inicio del formulario, envío. La pregunta es en qué escalón se separan las dos curvas.

- **Se cae antes de llegar al formulario:** problema de primer pantallazo, de orden de bloques o de carga. Prioriza los pasos 3, 4 y 6.
- **Llega al formulario pero no lo empieza:** el formulario asusta o queda tapado. Paso 5 y 4.
- **Lo empieza y no lo envía:** teclados, validación, errores invisibles, campos que no se pueden rellenar. Paso 5.
- **Envía pero el envío no se registra o no llega al CRM:** sospecha de medición antes que de diseño. Comprueba que el evento de envío se dispara en móvil.

Error típico: ver rebote alto en móvil y concluir que la página es lenta, sin haber localizado el escalón.

### Paso 3. Primer pantallazo y tamaños

Con la primera captura, sin hacer scroll, responde: ¿se entiende qué es, para quién y qué hago ahora? En móvil fallan siempre las mismas cosas:

- Cabecera, banner de cookies y barra de aviso se comen la mitad de la pantalla y el titular queda abajo.
- El titular de escritorio, partido en seis líneas, empuja el botón fuera de la vista.
- Texto de cuerpo tan pequeño que obliga a hacer zoom, o líneas tan largas como en escritorio.
- Botones y enlaces demasiado juntos para un dedo: si dos objetivos tocables caben bajo una yema, se pulsará el que no es.
- Imágenes con texto dentro (capturas de producto, gráficos) que en móvil no se leen.

Cada fallo va con su corrección: titular más corto, botón visible sin scroll, imagen recortada.

### Paso 4. Orden de bloques y elementos fijos

Al pasar a una columna, el orden de escritorio se apila y suele romperse. Revisa:

- **Formulario en la columna derecha:** en móvil acaba debajo de todo el contenido. Propón un botón arriba que lleve al formulario o subir el formulario.
- **Prueba social desplazada:** logos o testimonios que en escritorio iban junto al botón y en móvil quedan al final.
- **Tablas comparativas y pestañas:** en móvil exigen scroll horizontal o esconden información. Convierte la tabla en tarjetas o en una lista por opción.
- **Elementos fijos:** cabecera fija, barra de CTA fija, widget de chat y banner de cookies. Suma lo que ocupan. Si tapan el botón de enviar, un campo o el texto legal, es un hallazgo de prioridad alta. Una barra fija con un único CTA puede ayudar; tres elementos fijos a la vez casi nunca.

### Paso 5. Formulario y teclados

Mira la captura con el teclado abierto. Comprueba campo a campo:

- **Teclado correcto:** email con teclado de email, teléfono con teclado numérico. Si el campo de teléfono abre el teclado de letras, el tipo del campo está mal definido.
- **Autocompletado:** nombre, email, empresa y teléfono deberían ofrecer los datos guardados. Si no aparece ninguna sugerencia, revisa los atributos de autocompletado.
- **Zoom al tocar un campo:** si la página se amplía sola al tocar un campo, suele ser letra del campo demasiado pequeña. Pide al usuario que lo compruebe en un teléfono real.
- **Desplegables largos** (país, sector, número de empleados con muchas opciones) que en móvil son lentos de recorrer. Propón menos opciones o un campo que se pueda escribir.
- **Errores:** ¿el mensaje aparece junto al campo y se ve con el teclado abierto, o arriba y fuera de pantalla?
- **Navegadores dentro de apps:** si el tráfico viene de redes sociales, la página suele abrirse dentro de la app. Pide que se pruebe el formulario desde ahí.

Cuántos campos sobran es trabajo de una auditoría de formulario. Aquí solo señala los que en móvil cuestan más.

### Paso 6. Peso y velocidad

Con el informe de PageSpeed Insights en móvil:

- Distingue los datos de usuarios reales (si el informe los muestra) de la prueba de laboratorio. Los de usuarios reales mandan; la prueba de laboratorio sirve para encontrar causas.
- Usa la clasificación que da la propia herramienta en cada métrica (buena, mejorable, mala). No inventes umbrales ni conviertas la puntuación en una promesa de conversión.
- Busca la causa concreta en las recomendaciones: vídeo o imagen pesada arriba, scripts de chat y etiquetas de terceros que cargan antes que el contenido, saltos de maquetación al aparecer un banner.

Si los datos reales dicen que la velocidad es buena, no la conviertas en el problema principal porque sea fácil de señalar.

### Paso 7. Priorizar

Ordena los hallazgos por tres etiquetas:

- **Impacto:** alto si afecta al escalón donde se cae el móvil (paso 2) o a todas las visitas; bajo si afecta a una sección que casi nadie ve.
- **Esfuerzo:** cambio de texto o de configuración, cambio de plantilla, desarrollo.
- **Confianza:** alta si se ve en captura y coincide con los datos; media si solo se ve en captura; baja si es una sospecha.

Separa los errores que se arreglan sin más (teclado equivocado, chat que tapa el botón) de lo que merece una prueba (mover el formulario arriba, otro titular móvil).

## Qué entregas

1. **Veredicto**, en cuatro líneas: si el móvil es un problema real, en qué escalón se cae, la causa más probable y la confianza.
2. **Tabla por dispositivo**: dispositivo, sesiones, % del total, paso a formulario, inicio de formulario, envío, tasa de conversión y diferencia con escritorio. Con una nota sobre el tamaño de la muestra.
3. **Hallazgos**: tabla con número, captura o pantalla donde se ve, problema, corrección concreta, impacto, esfuerzo y confianza. Entre 8 y 20 filas.
4. **Formulario en móvil**: tabla campo a campo con teclado actual, teclado correcto, autocompletado y problema.
5. **Peso de página**: tres a cinco causas con la recomendación de la herramienta que las respalda.
6. **Plan en tres tandas**: hoy (errores), esta semana (plantilla), con desarrollo o con prueba.
7. **Pendiente de verificar**: lo que exige un teléfono real, un navegador dentro de una app o datos que faltan.

## Reglas

- No inventes cifras ni porcentajes de mejora esperada. Si un dato no está en lo que te han pasado, no existe.
- No describas pantallas que no has visto: ese punto va a "Pendiente de verificar".
- No inventes umbrales de velocidad ni de tamaño: usa los de la herramienta o pide que se compruebe.
- Que el móvil rebote más no prueba que la página falle.
- Marca cada suposición con "(suposición)" y di en qué se basa.
- No recomiendes un rediseño completo ni una versión móvil aparte si el problema se arregla en la plantilla.
