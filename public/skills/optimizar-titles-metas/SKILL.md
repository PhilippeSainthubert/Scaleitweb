---
name: optimizar-titles-metas
description: Reescribe los titles y las meta descripciones de un lote de URLs, empezando por las que tienen peor CTR frente a su posición en Search Console. Cruza el export de rendimiento con el export de un crawler, calcula la referencia de CTR del propio sitio, decide qué páginas merece la pena tocar, respeta los límites de caracteres acordados y comprueba que no queden titles ni metas duplicados entre páginas. Úsala cuando pidan reescribir titles y metas, mejorar el CTR orgánico, optimizar meta descripciones en bloque, cómo escribir titles para SEO, arreglar titles duplicados o revisar los snippets de un sitio.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/optimizar-titles-metas
---

# Reescritura de titles y meta descripciones

Esta skill entrega, para un lote de URLs priorizado, el title y la meta descripción nuevos listos para pegar en el CMS, con el motivo de cada cambio. No toca el contenido de las páginas, no decide qué keyword le corresponde a cada URL si eso no está claro y no promete subidas de CTR.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje antes de trabajar:

Obligatorio:

1. Export de Search Console por página con clics, impresiones, CTR y posición media, de al menos tres meses. Mejor si incluye también consulta y página en la misma fila.
2. Export del crawler (o una hoja) con URL, title actual, meta descripción actual, H1 y código de respuesta.
3. Qué vende la empresa, a quién y nombre de marca tal como debe aparecer.
4. Idioma y país del público.

Opcional y útil:

- Qué URLs son comerciales (servicio, producto, precios) y cuáles son de blog.
- Límites de caracteres que use el equipo, si ya tiene unos.
- Palabras o promesas que la empresa no puede usar (sectores regulados, claims legales).
- Cuántas URLs quieren cambiar en esta tanda.

Si falta el export de Search Console, no priorices por CTR: dilo y trabaja solo con el crawl, ordenando por problemas visibles (vacíos, duplicados, cortos, largos). Si falta el crawl, pide al menos el title y la meta actuales de las URLs que quieres tocar; sin el texto actual no hay reescritura, hay invención. Si no sabes qué vende la empresa, no escribas promesas: pregunta.

## Proceso

### Paso 1. Limpiar y cruzar los datos

- Normaliza URLs: mismo protocolo, con o sin barra final según el sitio, sin parámetros de seguimiento. Si no, el cruce entre Search Console y crawl falla en silencio.
- Quita del lote las URLs que no dan 200, las que tienen noindex y las que apuntan con canonical a otra. Reescribir su title no sirve de nada.
- Si el export trae consultas, separa las de marca. Una página que solo recibe impresiones por la marca tiene un CTR alto que no dice nada del snippet.
- Marca las URLs que aparecen en Search Console pero no en el crawl y al revés. Van a "Pendiente de verificar".

### Paso 2. Construir la referencia de CTR del sitio

No uses curvas de CTR de estudios externos. Calcula con los datos del usuario la mediana de CTR por tramo de posición (por ejemplo 1 a 3, 4 a 6, 7 a 10, 11 a 20), solo con consultas o páginas sin marca.

- Si un tramo tiene menos de unas diez filas con impresiones relevantes, márcalo como "sin referencia" y no lo uses para priorizar.
- Excluye filas con muy pocas impresiones: con veinte impresiones, un clic más o menos cambia el CTR por completo. Propón un mínimo según el volumen del sitio y dilo en la entrega.

### Paso 3. Priorizar el lote

Para cada URL calcula el hueco: CTR de la URL frente a la mediana de su tramo. Ordena por clics que se pierden respecto a la mediana (impresiones por diferencia de CTR), no por CTR a secas: una página con CTR muy bajo y pocas impresiones vale menos que una algo por debajo con muchas.

Antes de culpar al snippet, descarta otras causas:

- Posición media por encima de 20: el problema no es el title. Fuera del lote.
- La consulta principal no coincide con lo que la página responde (intención distinta): reescribir el title no lo arregla. Va a "Otros problemas".
- Dos URLs del sitio reciben impresiones por la misma consulta principal: posible canibalización. Avisa y no reescribas ninguna de las dos hasta que se decida cuál se queda.
- Consultas donde es probable que la página de resultados muestre muchos elementos por encima (respuestas directas, mapas, vídeos): el CTR bajo puede no depender de ti. Márcalo como suposición y que el usuario lo compruebe buscando la consulta.

Añade al lote, aunque no tengan datos de CTR, las URLs con title o meta vacío o duplicado.

### Paso 4. Decidir la consulta y el ángulo de cada URL

Para cada URL del lote, saca de Search Console las dos o tres consultas con más impresiones sin marca. La principal va en el title; las secundarias, si encajan de forma natural, en la meta.

Si la consulta con más impresiones no es la que la página debería ganar, no la persigas: indícalo y usa la que corresponde según el tipo de página. Si no hay datos de consulta, deduce el tema del H1 y del contenido y márcalo como suposición.

Elige un ángulo según la intención:

- Informacional: qué resuelve la pieza y con qué grado de detalle (pasos, ejemplos, plantilla).
- Comparativa: los criterios de comparación o las opciones que cubre.
- Comercial: para quién es, qué hace y la diferencia concreta, sin superlativos.

### Paso 5. Escribir el title

- Longitud de trabajo: entre 30 y 60 caracteres, marca incluida, salvo que el usuario use otro límite. El buscador corta por ancho, no por caracteres, así que es una referencia y no una garantía.
- Consulta principal al principio si suena natural. Si queda forzada, en la primera mitad.
- Marca al final con un separador, solo si cabe sin recortar lo importante. En páginas de blog largas, la marca es lo primero que sobra.
- Un solo tema por title. Nada de listas de keywords separadas por barras.
- Nada de mayúsculas enteras, signos de exclamación ni años que no se vayan a mantener.
- Si el title actual ya es bueno y el hueco de CTR es pequeño, no lo cambies. Di que se queda.

Error típico: reescribir todos los titles con la misma plantilla ("X: guía completa | Marca"). Elimina la duplicidad literal pero crea una duplicidad de patrón que no ayuda a distinguir las páginas.

### Paso 6. Escribir la meta descripción

- Longitud de trabajo: entre 120 y 155 caracteres, salvo otro límite del usuario.
- Primera frase: la respuesta o la promesa concreta de la página. Segunda: lo que la diferencia o el siguiente paso.
- Incluye la consulta principal o una variante natural; ayuda a que la meta se elija para mostrarse.
- Solo promete lo que la página contiene. Si la meta dice "con plantilla" y no hay plantilla, el clic se convierte en rebote.
- Recuerda al usuario que el buscador puede mostrar otro texto en lugar de la meta. Esto no es motivo para dejarla vacía.

### Paso 7. Comprobar duplicados y límites

Con todos los textos escritos, revisa el lote completo junto al resto de titles y metas del crawl:

- Ningún title ni meta idéntico a otro del sitio.
- Ningún par de titles que solo cambie en una palabra intercambiable. Si dos páginas no se pueden distinguir por el title, el problema puede ser que sobra una página: avísalo.
- Cuenta los caracteres de cada texto y pon la cifra en la tabla. No estimes: cuenta.
- Revisa que ningún title supere el límite por la marca o el separador.

## Qué entregas

1. **Resumen** en cuatro líneas: URLs analizadas, URLs en el lote, mínimo de impresiones usado y periodo de los datos.
2. **Referencia de CTR del sitio**: tabla con tramo de posición, número de filas y mediana de CTR, o "sin referencia".
3. **Tabla principal**, una fila por URL, ordenada por clics perdidos estimados:

| URL | Consulta principal | Posición media | CTR actual | Mediana del tramo | Title actual | Title nuevo | Caracteres | Meta nueva | Caracteres | Motivo del cambio |

4. **URLs que se quedan como están**, con una línea de por qué.
5. **Otros problemas**: canibalización, intención que no encaja, páginas fuera de índice. Cada una con la acción recomendada, sin reescribir nada.
6. **Cómo medirlo**: fecha de cambio, comparar las mismas URLs en un periodo de igual duración, y solo cuando haya pasado tiempo suficiente para que el buscador vuelva a rastrear. Separar el efecto de la posición: comparar CTR dentro del mismo tramo.
7. **Pendiente de verificar**: todo lo que es suposición.

Si el lote supera las 50 URLs, entrega primero las 20 de mayor prioridad y ofrece seguir.

## Reglas

- No inventes datos: ni CTR, ni impresiones, ni curvas de referencia externas. Si no hay número, se dice.
- No prometas que el CTR va a subir ni cuánto. Como mucho, los clics perdidos respecto a la mediana del propio sitio, etiquetados como estimación.
- No pongas en un title o una meta cifras, premios, clientes o garantías que no aparezcan en la página o no te haya dado el usuario.
- No cambies titles de páginas con canibalización o intención equivocada: primero se arregla eso.
- Marca toda suposición con "(suposición)" en la propia celda y repítela en "Pendiente de verificar".
- No afirmes cómo muestra el buscador un resultado concreto sin haberlo visto. Pide al usuario que lo compruebe.
- Escribe en el idioma y la variante del público, no en la del usuario si son distintas.
