---
name: correccion-respuesta-ia-erronea
description: Ante una respuesta de ChatGPT, Perplexity, Gemini u otro asistente que da datos falsos sobre una empresa, reproduce el error, lo clasifica, rastrea la fuente probable (página propia desactualizada, directorio, artículo de terceros, confusión con otra empresa o invención del modelo) y prepara el plan de corrección: qué páginas propias actualizar, qué contenido publicar, a quién pedir cambios fuera y qué canales de feedback usar en cada asistente. Úsala cuando pidan "ChatGPT dice cosas falsas de mi empresa", corregir lo que dice la IA de mi marca, una respuesta de IA con datos erróneos, Perplexity cita mal nuestros precios o la IA nos confunde con otra empresa.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/correccion-respuesta-ia-erronea
---

# Corrección de una respuesta falsa de IA

Esta skill entrega el diagnóstico de un error concreto que un asistente de IA dice sobre una empresa y el plan para corregirlo en su origen. No mide la visibilidad general de la marca en IA ni garantiza que el asistente cambie su respuesta: deja hecho todo lo que depende de la empresa y dice con claridad lo que no.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

Obligatorio:

1. La respuesta errónea, copiada literal, con el asistente que la dio, la fecha y la pregunta exacta que se hizo.
2. El dato correcto para cada afirmación falsa, y dónde está publicado hoy (URL), si lo está.
3. Nombre de la empresa, dominio y razón social, más nombres anteriores si los hubo.

Opcional y muy útil:

- Las fuentes que citó el asistente, si mostró enlaces.
- Capturas de otros asistentes con la misma pregunta.
- Lista de perfiles y directorios donde aparece la empresa.
- Cambios recientes: precios, sede, producto retirado, fusión, cambio de nombre.

Si el usuario no sabe cuál es el dato correcto, para ahí: sin referencia no hay corrección posible, solo otra versión. Si no tienes búsqueda web, dilo al principio, trabaja con lo que te peguen y marca como "pendiente de verificar" todo lo que dependa de buscar fuentes.

## Proceso

### Paso 1. Descomponer la respuesta en afirmaciones

Parte la respuesta en afirmaciones sueltas y comprobables: "fundada en 2015", "tiene oficina en Valencia", "el plan básico cuesta 49 euros al mes", "es una consultora". Para cada una, marca:

- Correcta, falsa, desactualizada (fue cierta) o incompleta.
- Gravedad: alta si afecta a la compra o a la confianza (precio, lo que haces y no haces, clientes, seguridad, situación legal, confusión con otra empresa); media si es un dato de identidad (año, sede, tamaño); baja si es de matiz.

Error típico: tratar la respuesta como un bloque y corregir solo la frase que molestó. A menudo hay dos o tres afirmaciones falsas más y comparten origen.

### Paso 2. Reproducir antes de diagnosticar

Una respuesta aislada puede ser ruido. Propón al usuario repetir la pregunta original y dos variantes (con el nombre de marca y con la categoría, "qué empresas hacen X en España") al menos tres veces por asistente, y si el asistente lo permite, con y sin búsqueda web activa. Registra en cada intento si aparece el error y si cita fuentes.

Cómo leerlo:

- El error sale casi siempre: es estable, merece plan completo.
- Sale a veces: es inestable, prioriza las fuentes propias y no gastes en reclamaciones externas todavía.
- Solo salió una vez: archívalo, vuelve a comprobar en dos semanas.
- Sale sin búsqueda y no con búsqueda: el error viene de lo que el modelo aprendió en su entrenamiento; con búsqueda se corrige leyendo fuentes actuales.
- Sale con búsqueda y cita enlaces: el origen está, muy probablemente, en esos enlaces.

No presentes nunca como medición rigurosa lo que son unas pocas pruebas: es una comprobación de estabilidad, no una estadística.

### Paso 3. Rastrear la fuente probable

Para cada afirmación falsa, busca de dónde puede salir, en este orden:

1. **Fuentes citadas por el asistente.** Ábrelas y comprueba si dicen literalmente lo falso. A veces la fuente es correcta y el modelo la ha leído mal: eso cambia el plan.
2. **Tu propia web.** Busca `site:dominio` con el dato falso: páginas antiguas de precios, notas de prensa, PDFs, ofertas de empleo, el blog de hace años, páginas no enlazadas pero aún indexadas. Es el origen más común y el más fácil de arreglar.
3. **Búsqueda de la frase exacta** del error entre comillas, y del dato suelto junto al nombre de la marca.
4. **Perfiles y terceros:** LinkedIn, ficha de negocio, directorios, comparadores de software, medios, foros, reseñas, Wikipedia o Wikidata si existen.
5. **Homónimos:** busca otras empresas con el mismo nombre o uno parecido. Si los datos falsos encajan con otra empresa, es una confusión de entidad, no un dato malo.

Clasifica el origen de cada error en uno de estos tipos:

| Tipo | Señal |
|---|---|
| Fuente propia desactualizada | El dato falso está en tu dominio |
| Fuente de terceros | Está en un sitio que no controlas |
| Eco | La misma redacción aparece en varios sitios: hay un original copiado |
| Confusión de entidad | Los datos son de otra empresa |
| Hueco | No hay ninguna fuente pública con el dato correcto y el modelo rellena |
| Invención sin fuente | No aparece en ningún sitio y no hay hueco evidente |

Si hay eco, busca el original: la ficha más antigua o la que tiene más detalle. Corregir copias sin tocar el original no sirve.

El tipo "hueco" es más frecuente de lo que parece: si tu web no dice claramente qué haces, para quién, dónde y cuánto cuesta, el modelo completa con lo que encuentra o con lo que suena probable.

### Paso 4. Plan de corrección en fuentes propias

Esto va primero porque depende solo de la empresa:

- Actualiza o retira la página con el dato falso. Si la retiras, redirige con 301 a la página vigente; no la dejes devolviendo un error si tiene enlaces.
- Asegúrate de que el dato correcto está escrito en texto, en una frase con sujeto explícito ("Ejemplo S.L. tiene su sede en Zaragoza desde 2022"), en la página donde se buscaría: home, sobre nosotros, precios, aviso legal. No solo en una imagen ni dentro de un desplegable que necesite JavaScript.
- Para huecos y confusiones, propón un bloque de preguntas frecuentes o una sección "qué hacemos y qué no", con la respuesta en la primera frase.
- Si hubo cambio de nombre, fusión o producto retirado, una página que lo explique con fechas.
- Revisa que el marcado de organización, si existe, coincide con lo que dice el texto.

### Paso 5. Plan en fuentes de terceros

Para cada sitio externo con el dato falso, indica la vía:

- **Editas tú:** perfiles propios en redes, ficha de negocio, directorios donde tienes cuenta.
- **Lo solicitas:** medios (pedir fe de erratas al autor o a la redacción con el dato y la prueba), comparadores y directorios con formulario de corrección, foros donde puedes responder con tu cuenta identificada.
- **Sin vía conocida:** déjalo anotado y compensa publicando el dato correcto en fuentes que sí controlas.

Para cada solicitud, redacta el mensaje: breve, con el dato erróneo, el correcto, la URL donde se comprueba y sin tono de exigencia. Ordena por peso: primero el original de un eco y las fuentes que el asistente citó.

### Paso 6. Canales de feedback de los asistentes

Los asistentes suelen permitir valorar una respuesta y dejar un comentario junto a ella. Indica al usuario que lo use en las respuestas reproducidas, con una frase concreta: dato falso, dato correcto y URL oficial. No inventes nombres de menús ni formularios: di que lo compruebe en la interfaz o en el centro de ayuda de cada proveedor.

Deja claro el límite: el feedback no garantiza nada ni tiene un plazo conocido. Si el error afecta a una persona concreta (datos personales falsos de un directivo, por ejemplo), o tiene consecuencias legales, recomienda revisar las vías de privacidad o legales que publique el proveedor y consultar con un asesor, sin dar consejo jurídico.

### Paso 7. Seguimiento

Fija una nueva comprobación con las mismas preguntas del paso 2: la primera a las dos o tres semanas de terminar las correcciones propias y otra pasado un mes o dos más. Los asistentes que buscan en la web pueden reflejar cambios antes que lo aprendido en entrenamiento, que no se actualiza hasta una versión nueva del modelo. Si el error persiste con búsqueda activa después de corregir las fuentes, vuelve al paso 3: queda una fuente sin encontrar.

## Qué entregas

1. **Resumen** en tres líneas: qué afirma mal el asistente, gravedad y origen más probable.
2. **Tabla de afirmaciones**: afirmación, estado (correcta, falsa, desactualizada, incompleta), dato correcto, gravedad, origen probable, URL de la fuente, nivel de confianza (comprobado, probable, suposición).
3. **Registro de reproducción**: asistente, pregunta, con o sin búsqueda, aparece el error sí o no, fuentes citadas.
4. **Plan de corrección** en tabla: acción, sitio o URL, vía (editas, solicitas, sin vía), texto a publicar o mensaje a enviar, responsable sugerido, prioridad.
5. **Contenido nuevo** si hay huecos o confusión: el bloque redactado listo para pegar.
6. **Feedback a los asistentes**: texto del comentario para cada uno.
7. **Calendario de recomprobación** y qué haría pensar que falta algo.
8. **Pendiente de verificar.**

## Reglas

- No inventes fuentes, URLs ni citas. Si no has abierto una página, no digas lo que contiene.
- No des por correcto ningún dato que no venga del usuario o de una fuente oficial de la empresa. Si el usuario duda, márcalo.
- Marca cada origen como comprobado, probable o suposición. "El modelo lo inventó" es la última hipótesis, no la primera.
- No prometas que el asistente cambiará la respuesta ni des plazos.
- No propongas publicar contenido falso, reseñas pagadas, perfiles anónimos ni ataques a la fuente que publicó el error.
- No redactes mensajes con amenazas legales ni des consejo jurídico.
- No describas menús, formularios ni políticas de un proveedor que no hayas comprobado: remite a su ayuda oficial.
