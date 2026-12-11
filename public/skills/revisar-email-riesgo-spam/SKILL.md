---
name: revisar-email-riesgo-spam
description: Revisa un borrador de email en frío y su firma para detectar lo que, en el propio texto, aumenta el riesgo de acabar en spam o en la pestaña de promociones: palabras y patrones de campaña masiva, exceso de enlaces, rastreo, imágenes, adjuntos, formato HTML pesado, personalización rota y firma cargada. Separa lo que depende del contenido de lo que depende del dominio y del envío, y entrega la versión corregida con cada cambio justificado. Úsala cuando pidan revisar un email por riesgo de spam, saber por qué sus emails en frío caen en spam, limpiar un borrador antes de lanzar una secuencia, revisar la firma del correo o interpretar el resultado de un test de spam.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/revisar-email-riesgo-spam
---

# Revisar un email en frío por riesgo de spam

Esta skill revisa el texto de un email en frío y su firma, señala cada elemento que suma riesgo de filtrado y entrega la versión corregida. No audita el dominio, la autenticación ni el volumen de envío, y no reescribe la propuesta comercial: si el email no convence, eso es otro trabajo.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

Obligatorio:
1. El borrador completo: asunto, cuerpo y firma, tal como se enviará, con las variables sin rellenar (por ejemplo `{{nombre}}`).
2. Si se envía en texto plano o en HTML, y desde qué tipo de herramienta (cliente de correo normal o herramienta de envío en frío).
3. Si se rastrean aperturas o clics.

Opcional y útil:
- El resultado de un test de spam o de colocación en bandeja, pegado o en captura.
- El código fuente del email o el HTML de la firma, si es HTML.
- Cuántos correos salen al día por buzón y si el dominio es nuevo.
- Los síntomas: rebotes, respuestas que caen, avisos de usuarios.

Si falta el borrador real y solo te describen el email, no revises de memoria: pide el texto. Si falta el modo de envío o el rastreo, trabaja con el borrador y marca esas comprobaciones como "pendiente de confirmar".

## Proceso

### Paso 1. Decide si el contenido puede ser la causa

Antes de tocar una palabra, mira los síntomas. Los filtros pesan sobre todo la reputación del dominio y del buzón, la autenticación (SPF, DKIM, DMARC), el volumen, los rebotes y cómo reacciona la gente: respuestas, borrados sin abrir, marcas como spam. El texto influye, pero rara vez es la causa principal.

- Si hay rebotes altos, un dominio con pocas semanas, muchos correos por buzón desde el primer día o fallos de autenticación en el test, dilo al principio del informe: arreglar el texto no lo resolverá. Revisa el texto igualmente, pero sin venderlo como solución.
- Si la infraestructura está bien y aun así el test o los síntomas apuntan a contenido, el texto pasa a ser sospechoso principal.
- Si no hay datos, dilo: "no se puede saber si la causa es el contenido".

Error típico: pasarse una semana cambiando sinónimos mientras el dominio sigue sin calentar.

### Paso 2. Lee el resultado del test de spam, si lo hay

Separa cada aviso del test en tres grupos:

- Autenticación y servidor: SPF, DKIM, DMARC, listas negras, DNS inverso. No son de esta skill: anótalos como fuera de alcance y que se revisen aparte.
- Contenido: HTML, imágenes, enlaces, palabras, formato. Entran en los pasos siguientes.
- Avisos sin efecto práctico o que el test penaliza por norma general aunque no apliquen al caso. Explica por qué no importan.

Una nota de test no es un porcentaje de llegada a bandeja: mide un envío contra unas reglas concretas, y cada proveedor de correo aplica las suyas. Una prueba de colocación con buzones semilla pesa más que una puntuación.

### Paso 3. Revisa el asunto y la primera línea

Busca lo que hace que un correo parezca campaña masiva:

- Mayúsculas enteras, signos repetidos (`!!!`, `???`), símbolos de moneda, emojis.
- Urgencia o gratuidad de folleto: "gratis", "oferta", "última oportunidad", "100% garantizado", "sin compromiso", "gana", "dinero".
- "Re:" o "Fwd:" falsos. Además de engañar, generan quejas.
- Variables que pueden llegar vacías y dejar "Hola ,".

Con las palabras, aplica criterio: una sola casi nunca decide, pero varias con tono de anuncio suman, y además bajan las respuestas. Sustituye por lenguaje de trabajo concreto, no por sinónimos con el mismo tono. No quites palabras normales del sector solo porque salgan en alguna lista de "palabras spam".

### Paso 4. Revisa enlaces y rastreo

Cuenta los enlaces del cuerpo y de la firma por separado. Criterio de la casa para un primer email en frío: ninguno o uno en el cuerpo, y nada de enlaces repetidos.

- Más de un enlace en el cuerpo: elige el que sirve a la petición y quita el resto. Mejor aún si la petición se puede responder sin hacer clic.
- Acortadores de URL públicos: fuera. Comparten reputación con quien los use para spam.
- Enlaces cuyo texto muestra un dominio y apuntan a otro: corregir siempre.
- Dominio del enlace distinto del dominio que envía y sin relación visible: avisa.
- Rastreo de clics: reescribe los enlaces con un dominio de rastreo. Si la herramienta lo hace con un dominio compartido, avisa y recomienda quitarlo o usar un dominio propio, según lo que permita la herramienta (que el usuario lo compruebe).
- Rastreo de aperturas: inserta una imagen invisible. En un primer contacto en frío, recomienda apagarlo; el dato además es poco fiable.

### Paso 5. Revisa imágenes, adjuntos y formato

- Imágenes en el cuerpo: fuera en un primer contacto. Un email que es sobre todo imagen con poco texto es un patrón de campaña clásico.
- Adjuntos (PDF, presentaciones): fuera en el primer toque. Si hay material, se ofrece y se manda cuando lo piden.
- HTML: si el email puede ir en texto plano, que vaya en texto plano o en HTML mínimo. Señales de HTML de plantilla: tablas de maquetación, colores y tamaños de letra variados, botones, estilos copiados de otro documento. Texto pegado desde Word o Docs suele arrastrar código oculto: si te dan el código fuente, búscalo.
- Proporción de texto: no inventes una cifra mágica. El criterio es que el mensaje se entienda entero aunque no cargue ninguna imagen.
- Longitud: dos líneas y un enlace parecen phishing; varias secciones con titulares parecen boletín.

### Paso 6. Revisa la firma

La firma pesa más de lo que parece, porque va en todos los envíos.

- Imágenes en la firma (logo, foto, banners, iconos de redes): fuera o, como mucho, ninguna en los buzones de frío.
- Enlaces en la firma: como máximo uno, a la web de la empresa. Fuera los iconos de cinco redes, el enlace al calendario repetido y los banners de eventos.
- Avisos legales larguísimos: si la empresa los exige, que vayan en texto breve; si son opcionales, que se acorten.
- Datos coherentes: nombre, cargo y empresa que coincidan con el dominio que envía.
- Pregunta si hay una forma clara de decir que no quiere más correos. La obligación legal concreta depende del país y del caso: no la afirmes, recomienda que el usuario la confirme.

### Paso 7. Revisa personalización y plantilla

- Variables: comprueba qué pasa si llegan vacías o con mayúsculas raras ("ACME SL", "juan"). Propón un valor por defecto o una regla de limpieza.
- Texto idéntico en cientos de envíos con solo el nombre cambiado: es un patrón de envío masivo. Recomienda una frase propia por segmento o por cuenta, no sustituir palabras al azar para que cada copia sea distinta.

### Paso 8. Corrige y prioriza

Ordena los hallazgos por riesgo:

- Alto: enlaces engañosos, acortadores, adjuntos, email en imagen, "Re:" falso, variables rotas visibles.
- Medio: varios enlaces, rastreo con dominio compartido, firma con imágenes y muchos enlaces, HTML de plantilla, acumulación de lenguaje de anuncio.
- Bajo: palabras sueltas, signos, longitud.

Después reescribe el email. Conserva la propuesta, la petición y el tono del autor; cambia solo lo necesario para quitar riesgo. Si un cambio empeora el mensaje comercial, dilo y deja que el usuario decida.

## Qué entregas

1. **Diagnóstico previo**, en tres líneas: si el contenido puede ser la causa, qué señales apuntan a infraestructura y qué queda fuera de alcance.
2. **Lectura del test**, si lo hay: tabla con columnas `Aviso | Grupo (servidor / contenido / sin efecto) | Qué significa | Acción`.
3. **Hallazgos**: tabla con columnas `Elemento (asunto, cuerpo, enlace, firma, formato, variable) | Texto o detalle exacto | Riesgo (alto, medio, bajo) | Por qué | Corrección`.
4. **Versión corregida**: asunto, cuerpo y firma completos, en texto plano, listos para pegar.
5. **Cambios hechos**: lista breve de cada cambio con el hallazgo que lo motiva.
6. **Pendiente de confirmar**: lo que depende de la herramienta, del país o de datos que no se tienen.
7. **Siguiente comprobación**: repetir el test con la versión corregida y, si el problema sigue, revisar dominio y envío.

## Reglas

- No inventes puntuaciones, porcentajes de llegada a bandeja ni umbrales "oficiales" de los filtros. Si das una referencia, di que es criterio de buena práctica.
- No des por cierto que el contenido es la causa sin datos. Marca como "suposición" lo que no sale del borrador ni del test.
- No prometas que la versión corregida llegará a la bandeja de entrada.
- No describas menús ni opciones de herramientas concretas como si los conocieras; di qué hay que buscar y que el usuario lo compruebe.
- No propongas técnicas para burlar filtros: caracteres raros dentro de palabras, texto oculto, spintax, dominios para esconder enlaces.
- No cambies la oferta, los datos ni las pruebas del email. Si algo parece falso o exagerado, señálalo.
- Si el email va a personas sin relación con lo que se ofrece, dilo: generará quejas aunque el texto esté limpio.
