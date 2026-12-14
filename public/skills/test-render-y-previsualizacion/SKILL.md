---
name: test-render-y-previsualizacion
description: Revisa el HTML o el texto de un email antes de enviarlo y devuelve un informe de problemas de visualización con su corrección. Cubre imágenes bloqueadas, texto de vista previa, modo oscuro, versión móvil, accesibilidad y piezas que se rompen (enlaces, variables de personalización, versión en texto plano), separando lo que se ve en el código de lo que hay que comprobar en una herramienta de previsualización. Úsala cuando pidan revisar un email antes de enviarlo, comprobar cómo se ve una newsletter en móvil o en modo oscuro, auditar el HTML de una plantilla, hacer un checklist de envío o arreglar un email que "se ve mal en Outlook".
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/test-render-y-previsualizacion
---

# Checklist de render y previsualización

Esta skill entrega un informe de problemas de visualización de un email concreto, ordenado por gravedad y con la corrección de cada uno. No reescribe el copy, no elige el asunto y no audita la entregabilidad del dominio: si detecta algo de eso, lo apunta y lo deja fuera.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. El email: el HTML exportado de la plataforma o, si solo hay editor visual, el texto completo con capturas de escritorio y móvil.
2. Asunto y texto de vista previa (preheader) que se quieren mostrar.
3. Tipo de envío: newsletter o campaña, email de un flujo automático, transaccional o email comercial uno a uno.
4. Qué clientes de correo usa la audiencia, si la plataforma da ese informe. Si no, di si es público corporativo, con Outlook probable, o mixto.

Opcional y muy útil: capturas de una herramienta de previsualización en varios clientes, en modo claro y oscuro, y los colores y el logo de la marca.

Si solo tienes el código, dilo al principio: todo lo que dependa de cómo pinta un cliente concreto queda como "riesgo según el código, pendiente de comprobar". Si solo tienes capturas, no inventes el código que las produce: describe el problema y la corrección en términos del editor. Si no hay ni HTML ni capturas, revisa solo texto, vista previa, enlaces y variables, y dilo.

## Proceso

### Paso 1. Ficha y alcance

Anota tipo de envío, clientes probables y qué material hay. Un email comercial uno a uno debería parecer un correo escrito a mano: si llega con plantilla pesada, imágenes y botones, ese es el primer hallazgo, antes de cualquier detalle de render. En newsletters y flujos, la plantilla es normal y se revisa entera.

### Paso 2. Lectura con las imágenes bloqueadas

Muchos clientes no cargan imágenes hasta que el usuario lo permite, sobre todo en entornos corporativos. Lee el email como si no hubiera ninguna:

- ¿Se entiende qué es y qué se pide solo con el texto real? Si el titular, la oferta o el botón están dentro de una imagen, es grave: el email llega vacío.
- Cada imagen con contenido lleva `alt` que dice lo que comunica, no "imagen1" ni el nombre del fichero. Las decorativas, `alt=""` para que el lector de pantalla las salte.
- Imágenes con `width` y `height` declarados, para que el hueco no descoloque la maqueta.
- Texto encima de una imagen de fondo: necesita un color de fondo de respaldo con contraste suficiente, porque algunos clientes no muestran la imagen de fondo.
- Botones hechos con HTML y texto, no con una imagen.

Error típico: dar por bueno un email porque "pesa poco texto y queda limpio". Si casi todo es imagen, es frágil.

### Paso 3. Texto de vista previa

En la bandeja se lee remitente, asunto y las primeras palabras del cuerpo. Comprueba:

- Si hay preheader definido. Si no, mira qué texto sale primero en el código: suele ser "Ver en el navegador", el `alt` del logo o un aviso legal. Eso es lo que verá el lector.
- Que el preheader continúe el asunto, no lo repita.
- Que detrás del preheader no se cuele el resto del cuerpo si el cliente muestra más caracteres. La técnica habitual es rellenar con caracteres invisibles después; si se usa, comprueba que no se ve en el cuerpo.
- Que no dependa de una variable de personalización sin valor por defecto.

### Paso 4. Modo oscuro

Los clientes se comportan de forma distinta: unos no cambian nada, otros invierten solo algunos colores y otros invierten todo. No asumas uno: revisa lo que se rompe en cualquiera de los casos.

- Logos en PNG transparente con texto oscuro: desaparecen sobre fondo oscuro. Corrección: contorno claro, fondo propio en la imagen o versión alternativa.
- Imágenes con fondo blanco recortado que quedan como un recuadro blanco.
- Texto gris claro o colores de marca que, invertidos, pierden contraste.
- Información transmitida solo por color.
- Si el código usa `prefers-color-scheme`, recuerda que no todos los clientes lo respetan: es una mejora, no la solución.

Sin capturas en oscuro, todo este paso sale como riesgo pendiente de comprobar.

### Paso 5. Versión móvil

- Ancho: el contenido cabe en pantalla sin scroll lateral. Tablas o imágenes con ancho fijo grande lo rompen; las imágenes deben poder encogerse.
- Estructura: varias columnas tienen que apilarse. Como no todos los clientes aplican las media queries, el diseño debe ser legible también sin ellas.
- Texto de cuerpo legible sin hacer zoom. Como criterio de la casa, por debajo de 14 px es un hallazgo.
- Botones y enlaces: área táctil amplia (unos 44 px de alto es la referencia habitual) y separados entre sí. Enlaces pegados en el pie son un error clásico.
- Tablas de datos: en móvil se vuelven ilegibles; mejor lista o imagen con el dato en texto aparte.
- Peso: algunos clientes recortan los mensajes muy pesados y esconden el final, incluido el enlace de baja. Si el HTML es muy largo o lleva mucho código inline repetido, señálalo y pide comprobarlo.

### Paso 6. Accesibilidad

- `lang` declarado en el HTML con el idioma correcto.
- Tablas de maquetación con `role="presentation"`, para que el lector de pantalla no las lea como datos.
- Encabezados reales (`h1`, `h2`) en orden, no texto grande en negrita.
- Contraste de texto según el nivel AA de WCAG: 4,5:1 para texto normal. Calcúlalo con los colores del código; si solo hay capturas, márcalo como estimado.
- Enlaces que dicen adónde llevan. "Haz clic aquí" o "aquí" repetidos son un hallazgo.
- Sin texto justificado ni bloques largos en mayúsculas.

### Paso 7. Piezas que se rompen

- Enlaces vacíos, con `#`, a entornos de prueba o con UTM inconsistentes entre botones del mismo email.
- Variables de personalización sin valor por defecto: "Hola ," o "Hola {{first_name}}" es el fallo más visible que hay. Lista cada variable y su respaldo.
- Enlace de baja presente y visible, no escondido en gris diminuto.
- Versión en texto plano: si la plataforma la genera sola, pide que se revise; suele salir con URLs largas y texto alternativo desordenado.
- Fechas, precios y horas coherentes entre asunto, preheader y cuerpo.

### Paso 8. Priorizar y corregir

Clasifica cada hallazgo:

- **Bloqueante**: el email no se entiende, falta el enlace de baja, una variable sale vacía o un enlace principal no funciona. No se envía.
- **Alto**: se rompe en un cliente que usa una parte relevante de la audiencia, o el mensaje se pierde con imágenes bloqueadas o en modo oscuro.
- **Medio**: se ve peor pero se entiende.
- **Menor**: pulido.

Cada corrección debe ser aplicable: el fragmento de código cambiado o, en editor visual, qué cambiar en el bloque. Nada de "mejorar el contraste" sin decir qué color.

## Qué entregas

1. **Veredicto** en dos líneas: se puede enviar, se puede enviar tras corregir los bloqueantes, o no se puede enviar. Y qué se ha revisado (código, capturas, solo texto).
2. **Vista previa en bandeja**: remitente, asunto y preheader tal como se leerían, y la propuesta si hay que cambiarlo.
3. **Tabla de hallazgos**, ordenada por gravedad, con columnas: n.º, área (imágenes, vista previa, modo oscuro, móvil, accesibilidad, enlaces y variables), problema, dónde (línea, bloque o captura), gravedad, corrección, comprobado o pendiente.
4. **Fragmentos corregidos** para los bloqueantes y altos, si hay código.
5. **Lista de previsualización**: qué abrir en la herramienta de previsualización o en el envío de prueba, en qué cliente y modo, y qué mirar en cada caso. Máximo diez líneas.
6. **Fuera de alcance**: lo que has visto y no toca esta skill (copy, asunto, riesgo de spam, autenticación del dominio).

Extensión: lo que pida el email. Un email limpio puede tener cinco filas; no rellenes la tabla.

## Reglas

- No afirmes cómo se ve el email en un cliente concreto si no tienes su captura. Escribe "riesgo según el código" y mándalo a la lista de previsualización.
- No inventes cuotas de clientes de correo ni porcentajes de imágenes bloqueadas o de modo oscuro en la audiencia. Si la plataforma no da el dato, no hay dato.
- No cites límites técnicos de un cliente (tamaño de recorte, caracteres del preheader, CSS soportado) como cifras exactas: cambian con las versiones. Di que el usuario lo compruebe en el envío de prueba.
- No reescribas el copy salvo donde la corrección lo exija (un `alt`, un texto de enlace, el preheader).
- No marques como bloqueante algo estético.
- No prometas que el email "se verá bien en todos los clientes". Promete lo revisado y lo pendiente.
- Todo lo que sea criterio propio y no norma (tamaños mínimos, número de columnas) se marca como "criterio recomendado".
