---
name: auditoria-anchor-text
description: Audita el texto de los enlaces internos que ya existen en un sitio, a partir del export de enlaces de un crawler. Separa los enlaces de plantilla de los editoriales, clasifica cada anchor (vacío, genérico, de marca, descriptivo, exacto, contradictorio), mide la concentración de textos por página de destino, detecta el mismo anchor apuntando a URLs distintas y entrega la reescritura enlace por enlace con el texto nuevo ya redactado. Úsala cuando pidan cómo optimizar el anchor text de los enlaces internos, revisar los textos ancla de una web, arreglar los "leer más" y los "aquí", saber si hay sobreoptimización de anchors o por qué dos páginas compiten por la misma señal interna.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-anchor-text
---

# Auditoría de anchor text interno

Esta skill revisa los enlaces internos que ya existen y devuelve, enlace por enlace, el texto nuevo que debe sustituir al actual. No propone enlaces que no existen, no escribe contenido nuevo y no hace keyword research.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El export de enlaces internos del crawler**, con una fila por enlace. Lo mínimo utilizable: URL de origen, URL de destino y texto del enlace. Si el export lo permite, incluye también posición del enlace (cuerpo, menú, pie, barra lateral), texto alternativo cuando el enlace es una imagen y código de respuesta del destino.
2. **Qué vende la empresa y a quién**, en una frase, y **qué URLs son comerciales**.
3. **El tema o keyword objetivo de cada URL de destino**, o en su defecto el title y el H1 de cada una. Sin esto se puede ver qué anchors son genéricos, pero no cuáles son contradictorios.

Opcional y muy útil: export de Search Console con consulta y página de los últimos tres a seis meses, el mapa de keyword a URL si existe, y el canonical y el noindex de cada URL.

Si solo te dan origen, destino y texto, se puede trabajar: dilo en la primera línea y marca como pendiente de verificar todo lo que dependa de datos que no tienes. Si no hay export y te pasan una web, no la recorras a ojo fingiendo un inventario: pide el export o acota la auditoría a las URLs que sí has visto, y dilo.

## Proceso

### Paso 1. Normaliza y separa lo editorial de la plantilla

Normaliza las URLs de origen y destino: protocolo, www, barra final, fuera los parámetros de campaña. Normaliza los anchors solo para agrupar (espacios de más, mayúsculas, comillas, flechas y símbolos de "ver más"), pero conserva siempre el texto literal: es lo que quien aplique el cambio va a buscar en la página.

Separa los enlaces de plantilla de los editoriales. Si el export trae la posición del enlace, úsala. Si no, aplica este criterio de la skill: un par de anchor y destino que se repite en más del 80% de las URLs rastreadas es menú, pie o barra lateral.

Los de plantilla no se reescriben uno a uno. Se deciden una vez, en bloque, y van en su propia sección: mezclarlos con los editoriales infla el recuento y hace que todas las páginas parezcan bien enlazadas. Elimina también las filas duplicadas exactas que generan algunos crawlers.

### Paso 2. Clasifica cada anchor editorial

Una etiqueta por enlace:

- **Vacío**: enlace sin texto, solo un icono, o imagen sin texto alternativo.
- **Genérico**: "aquí", "leer más", "ver más", "este artículo", "clic", "más información", "esta página", o la URL pegada en crudo.
- **De marca o navegacional**: el nombre de la empresa, "inicio", "blog", "contacto".
- **Descriptivo**: dice de qué va el destino aunque no use su keyword objetivo.
- **Exacto**: coincide con la keyword objetivo del destino.
- **Contradictorio**: describe un tema que no es el de la página de destino, o promete algo que esa página no contiene.
- **Fuera de tema**: el anchor y el destino no tienen relación.

Un anchor genérico no es un error en todos los casos: dentro de una frase como "lo tienes en la guía de X" el enlace puede estar en "guía de X" y no en "aquí". Lo que decide es si el texto del enlace, leído solo, dice a dónde lleva. Es lo mismo que necesita un lector de pantalla cuando lista los enlaces de la página.

### Paso 3. Perfil de anchors por página de destino

Agrupa los enlaces editoriales por URL de destino y calcula, para cada una: número de enlaces entrantes, número de textos distintos, el anchor más repetido y su porcentaje, porcentaje de genéricos y vacíos, y porcentaje de exactos.

Marca estas cuatro situaciones:

- **Destino sin señal**: todos o casi todos sus enlaces son genéricos o vacíos. La página recibe enlaces y no recibe tema.
- **Monocultivo**: un mismo texto exacto en más del 60% de los enlaces cuando hay más de diez. Umbral de trabajo de esta skill, no un límite de ningún buscador: por encima de ahí se lee como plantilla y conviene variar.
- **Dispersión**: tantos textos distintos como enlaces, ninguno repetido, y ninguno coincide con el tema de la página.
- **Desajuste comercial**: una URL comercial cuyos anchors hablan de un tema informativo, o al revés.

### Paso 4. Anchors en conflicto y destinos rotos

Dos comprobaciones cruzadas que son el núcleo de la auditoría:

- **Un anchor, varios destinos**: agrupa por texto normalizado y mira a cuántas URLs distintas apunta. Si el mismo texto lleva a dos páginas, el sitio está mandando la misma señal a las dos. Elige la URL que debe quedarse ese texto (la que tiene esa keyword asignada, o la que mejor rinde en Search Console) y reescribe los demás enlaces hacia la otra.
- **Destino que no es el final**: enlaces hacia URLs que redirigen, que devuelven error, con noindex o canonicalizadas a otra. Aquí no se toca el anchor, se cambia la URL de destino. Si no tienes códigos de respuesta, no lo des por bueno: deja la columna marcada como pendiente de verificar.

Para la contradicción necesitas el title, el H1 o la keyword del destino. Si no los tienes, no la juzgues por el nombre de la URL.

### Paso 5. Prioriza qué se reescribe

Una auditoría completa saca miles de filas y no se ejecuta ninguna. Ordena así:

1. Anchors contradictorios o hacia el destino equivocado: mandan la señal a otra parte.
2. Anchors vacíos o genéricos hacia páginas comerciales.
3. Conflictos de un mismo anchor hacia varias URLs.
4. Destinos en monocultivo con muchos enlaces entrantes.
5. Destinos sin ningún anchor descriptivo.
6. El resto, que casi siempre se puede dejar como está.

Quédate entre 40 y 60 reescrituras en la primera tanda. Lo demás va a tandas posteriores con su prioridad.

### Paso 6. Escribe el texto nuevo

Una fila, un texto nuevo ya redactado. Nada de "hacerlo más descriptivo".

- De dos a seis palabras, descriptivo, comprensible fuera de contexto.
- Reparte los textos hacia un mismo destino: la keyword objetivo en uno o dos enlaces, y en el resto variantes largas, sinónimos y formulaciones naturales.
- No uses como anchor la keyword principal de otra URL del sitio.
- La frase tiene que seguir leyéndose. Si el texto nuevo no encaja, reescribe la frase entera y entrégala completa, marcada como frase reescrita.
- Si el enlace es una imagen, la reescritura es su texto alternativo, y describe el destino, no la imagen.
- Si el enlace sobra (dos enlaces al mismo destino en el mismo párrafo, o un enlace que no aporta nada), la acción es quitarlo, y se dice.

### Paso 7. Comprueba antes de entregar

- ¿Cada fila trae el anchor actual literal, tal como está en el export?
- ¿Hay alguna fila con una URL o un anchor que no estaba en los datos recibidos?
- ¿Algún texto nuevo se repite más de dos veces hacia el mismo destino?
- ¿Algún texto nuevo es la keyword principal de otra página?
- ¿Has intentado arreglar con anchor algo que era un destino roto?
- ¿Has mezclado enlaces de plantilla con editoriales en la tabla de reescrituras?

## Qué entregas

Tablas en formato copiable a una hoja de cálculo.

1. **Resumen**, en cinco líneas: enlaces analizados, cuántos son editoriales, reparto por clasificación, conflictos detectados y por dónde empezar.
2. **Perfil por destino**: URL, tipo (comercial, pilar, artículo), enlaces entrantes del cuerpo, textos distintos, anchor dominante y su porcentaje, porcentaje de genéricos, porcentaje de exactos y estado (sin señal, monocultivo, dispersión, desajuste, correcto).
3. **Reescrituras**: ID, URL de origen, anchor actual literal, clasificación, URL de destino actual, URL de destino correcta, anchor nuevo, acción (reescribir, cambiar destino, quitar), motivo en media línea y prioridad de 1 a 3.
4. **Frases reescritas**: las que hay que sustituir enteras, en bloque copiable, con su ID.
5. **Conflictos de anchor**: texto, URLs a las que apunta hoy, URL que se queda con ese texto y qué hacer con las demás.
6. **Destinos a corregir**: enlaces hacia redirecciones, errores, noindex o URLs canonicalizadas, con la URL final que debe ir en su lugar.
7. **Decisiones de plantilla**: los anchors del menú, pie y barra lateral, y qué cambiar en ellos, en una sola decisión por bloque.
8. **Orden de ejecución**: tandas, empezando por contradictorios y páginas comerciales.
9. **Cómo medir**: qué apuntar hoy por destino (reparto de anchors, posición media y clics si hay Search Console) y cuándo volver a mirarlo, con el aviso de que un cambio de posición no se puede atribuir solo a esto.
10. **Límites y supuestos**: qué no se pudo comprobar y cuántas filas quedan pendientes de verificar.

## Reglas

- No inventes enlaces, URLs ni anchors. Solo entra lo que está en el export.
- No cites un anchor "aproximado". El texto actual va literal, con sus faltas y sus mayúsculas, porque es lo que se busca en la página para cambiarlo.
- No juzgues si un anchor es contradictorio sin tener el tema, el title o el H1 del destino. Si no lo tienes, dilo y deja la fila pendiente.
- No des por bueno un destino sin su código de respuesta y su canonical. Sin ese dato, va marcado como pendiente de verificar.
- No cuentes los enlaces de menú, pie y barra lateral dentro del perfil de cada destino.
- No conviertas todos los anchors de un destino en su keyword exacta. Repetir el mismo texto en todos los enlaces es el problema que has venido a arreglar.
- No propongas nofollow entre páginas propias.
- No cites límites, umbrales ni cifras de ningún buscador. Los números de esta skill son criterios de trabajo y se presentan como tales.
- No prometas subidas de posición, de tráfico ni plazos.
