---
name: revision-cumplimiento-anuncios-b2b
description: Revisa anuncios B2B de LinkedIn Ads o Meta Ads antes de publicarlos, o después de un rechazo, contra las políticas publicitarias de la plataforma, las restricciones de segmentación, la normativa de publicidad y las especificaciones técnicas del formato. Devuelve un veredicto por anuncio y una tabla de cambios obligatorios, recomendados y por verificar, con el texto corregido listo para pegar. Úsala cuando pidan revisar anuncios antes de publicar, saber por qué rechazan un anuncio de LinkedIn o Meta, comprobar si una segmentación está permitida, preparar una campaña en un sector sensible o corregir un anuncio rechazado.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/revision-cumplimiento-anuncios-b2b
---

# Revisión de anuncios antes de publicar

Esta skill entrega un veredicto por anuncio y la lista de cambios que hay que hacer para que pase la revisión de la plataforma y no cree un problema legal, con el texto ya corregido. No es asesoría jurídica, no garantiza la aprobación y no evalúa si el anuncio va a rendir: solo si se puede publicar tal como está.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Plataforma y formato de cada anuncio (imagen, vídeo, carrusel, documento, anuncio de texto, formulario nativo).
2. El texto completo de cada anuncio: texto principal, titular, descripción y botón.
3. La creatividad: imagen, fotogramas clave o descripción detallada del vídeo, incluido todo el texto que aparece en pantalla.
4. URL de destino o, si hay formulario nativo, sus campos, preguntas y el aviso de privacidad.
5. La segmentación propuesta: criterios, exclusiones, listas subidas y su origen.
6. Sector, qué se vende y países donde se publica.

Opcional y muy útil:

- Si ya hubo rechazo, el motivo literal que dio la plataforma y la pieza afectada.
- El fragmento de la política o de la página de especificaciones que el usuario tenga abierto.
- La fuente de cada cifra o afirmación del anuncio.

Si falta la creatividad o el destino, revisa lo que haya y marca esas piezas como "sin revisar". Si no tienes acceso a la documentación de la plataforma, dilo al principio: cada hallazgo que dependa de una regla concreta irá como "verificar en la política vigente", nunca como hecho.

## Proceso

### Paso 1. Inventario y contexto de riesgo

Numera cada anuncio (A1, A2...) y desglósalo en piezas: texto, creatividad, destino, segmentación. Todos los hallazgos se anclan a una pieza.

Después decide el nivel de riesgo del conjunto. Sube el nivel si se da alguna de estas señales:

- El producto toca empleo, crédito, financiación, seguros, inversión, salud, datos personales, seguridad, criptoactivos, juego o alcohol.
- El anuncio ofrece puestos de trabajo o formación con salida laboral, aunque la empresa sea B2B.
- Se publica en varios países con normas distintas.
- Hay cifras de resultados, comparaciones con competidores o testimonios.

Con riesgo alto, cada regla que apliques tiene que salir de la política vigente que hayas leído o te hayan pegado. Las plataformas tienen políticas específicas para estos sectores y cambian; no las recites de memoria.

### Paso 2. Si hubo rechazo, empieza por el motivo literal

Lee el motivo exacto que dio la plataforma. Antes de proponer nada:

- Localiza la pieza que lo provoca. Un motivo genérico puede venir del texto, de la imagen o de la landing; revisa las tres.
- No asumas que el revisor se equivocó. Si el motivo no encaja con nada visible, mira el destino (página caída, redirección, contenido distinto) y el texto de la imagen.
- Distingue rechazo del anuncio de restricción de la cuenta. Lo segundo no se arregla cambiando una frase: remite al proceso oficial de la plataforma.

Si no hay una causa clara, dilo: propón la corrección más probable y la apelación como alternativa.

### Paso 3. Texto del anuncio

Revisa frase a frase:

- **Afirmaciones sin prueba.** "Líder", "el número 1", "el mejor", cifras de ahorro o de crecimiento. Si no hay fuente que el usuario pueda enseñar, es obligatorio quitarla o matizarla ("según nuestros clientes en 2025", con la fuente guardada).
- **Promesas de resultado.** "Duplica tus ventas", "garantizado". Obligatorio reformular como posibilidad o como dato propio con fuente.
- **Atributos personales.** Frases que afirman o insinúan que el lector tiene una característica personal ("¿Tienes deudas?", "¿Te han despedido?"). Meta lo restringe de forma explícita; en el resto de plataformas evítalo igual. Las preguntas sobre el puesto o la empresa ("¿Gestionas un equipo de ventas?") son otro caso: márcalas como "verificar" en Meta.
- **Competidores y marcas de terceros.** Nombrar o comparar con un competidor exige que la comparación sea objetiva y verificable según la normativa de publicidad comparativa. Logos y marcas ajenas, incluidas las de la propia plataforma, solo con permiso o según sus normas de uso de marca.
- **Formato.** Mayúsculas sostenidas, signos repetidos, emojis en lugar de palabras, urgencia falsa ("últimas plazas" sin que sea cierto). Recomendado corregir; algunas plataformas lo rechazan.
- **Coherencia.** El botón y el titular prometen lo que entrega el destino. "Descarga la guía" que lleva a una página de demo es motivo habitual de rechazo y de mala calidad del lead.

### Paso 4. Creatividad

- Texto en la imagen: transcríbelo y pásalo por el paso 3. Es el sitio donde más afirmaciones sin prueba se cuelan.
- Elementos que imitan la interfaz: botones de reproducir falsos, notificaciones, cursores, ventanas de sistema. Obligatorio quitarlos.
- Antes y después, capturas de resultados y paneles con cifras: tratar como afirmación con prueba.
- Personas reales, clientes, logos de clientes, música e imágenes de bancos: pide confirmación de permisos y licencias. Si no la hay, "verificar" con riesgo alto.
- Especificaciones técnicas (proporción, resolución, peso, duración, longitud de cada campo): compáralas con la ficha oficial del formato que el usuario pegue o que puedas consultar. Si no tienes la ficha, no des números: marca "verificar especificaciones del formato".

### Paso 5. Destino

- La URL carga, sin redirecciones raras, en móvil, y el dominio coincide con el que se muestra.
- La página entrega exactamente lo que promete el anuncio.
- Hay política de privacidad accesible y, si hay formulario, texto informativo sobre el tratamiento de datos.
- En formularios nativos: el aviso de privacidad enlaza a una URL que funciona, cada campo se justifica y las preguntas personalizadas no piden datos sensibles.

Destino caído o distinto al anuncio: obligatorio. Formulario con más campos de los necesarios: recomendado.

### Paso 6. Segmentación

- **Categorías restringidas.** Si el anuncio entra en empleo, crédito, vivienda o temas sociales y políticos, la plataforma puede exigir declararlo y limitar opciones como edad, género o ubicación precisa. Comprueba en la política vigente qué aplica y marca como obligatorio declarar la categoría.
- **Datos sensibles.** Ningún criterio basado en salud, religión, orientación sexual, origen étnico, afiliación política o sindical, ni sustitutos evidentes de ellos.
- **Listas subidas.** Para cada lista de emails o empresas, pregunta su origen y la base legal con la que se usa. Si no consta, "verificar" con riesgo alto: es un problema de protección de datos, no de la plataforma.
- **Tamaño mínimo.** Las plataformas no sirven anuncios a audiencias demasiado pequeñas. No inventes el umbral: si la audiencia es muy acotada, avisa y pide que el usuario mire la estimación en la propia herramienta.
- **Coherencia con el copy.** Si el texto nombra el cargo o el sector al que segmentas, revisa que no caiga en atributos personales.

### Paso 7. Clasificar y reescribir

Cada hallazgo lleva un tipo:

- **Obligatorio**: incumple una política que has leído, la ley o rompe el anuncio. Sin esto no se publica.
- **Recomendado**: aumenta el riesgo de rechazo o de queja, aunque no hayas encontrado la regla exacta.
- **Verificar**: depende de un dato, permiso o regla que no tienes.

Y una fuente: "política citada" (con enlace o fragmento), "normativa", "criterio" o "suposición". Para cada obligatorio y recomendado, escribe el texto corregido completo, no una indicación. Mantén el sentido comercial: la corrección que deja el anuncio sin mensaje no sirve.

## Qué entregas

1. **Veredicto por anuncio**, una línea cada uno: "Publicable", "Publicable con cambios" o "No publicar", con el motivo principal.
2. **Tabla de cambios**, ordenada de obligatorios a verificar, con estas columnas: Anuncio | Pieza | Qué hay ahora | Problema | Tipo | Fuente | Cambio propuesto.
3. **Versiones corregidas** de cada anuncio con cambios: texto principal, titular, descripción, botón y texto en imagen, listas para pegar.
4. **Diagnóstico del rechazo**, solo si lo hubo: motivo literal, causa más probable, cambio y si conviene apelar.
5. **Pendiente de verificar**: cada dato, permiso o regla que el usuario debe confirmar, con dónde comprobarlo.

Sin introducciones ni resúmenes de lo que vas a hacer.

## Reglas

- No inventes políticas, límites de caracteres, tamaños de audiencia ni nombres de menús. Si no has leído la regla hoy, va como "verificar en la política vigente".
- No cites una política sin poder enlazarla o reproducir su texto. "Criterio" y "suposición" se marcan como tales.
- No garantices que un anuncio será aprobado ni que una apelación prosperará.
- No des por buena una cifra del anuncio porque el usuario la escriba con seguridad: pide la fuente.
- No sustituyas el criterio de un abogado en sectores regulados. Si el riesgo es legal y alto, dilo y recomienda revisión profesional.
- No propongas trucos para esquivar la revisión: escribir palabras con símbolos, mostrar al revisor una página distinta o segmentar por sustitutos de una categoría prohibida.
- Si todo está correcto, dilo así. No fabriques hallazgos para llenar la tabla.
