---
name: nomenclatura-utms-paid-social
description: Aplica una convención de nombres y UTM que ya existe a las campañas de paid social B2B (LinkedIn Ads, Meta Ads), anuncio a anuncio. Encaja los niveles de cada red en la convención, inventaría dónde vive la URL en cada formato (enlace único, carrusel con una URL por tarjeta, varios botones, publicaciones promocionadas, formularios nativos sin URL), decide qué parámetros van fijos y cuáles dinámicos, y devuelve la hoja con la URL final de cada enlace y las pruebas para que el tráfico llegue a GA4 como Paid Social. No diseña la convención general ni el renombrado de la cuenta. Úsala cuando pidan montar las URLs con UTM de los anuncios de LinkedIn o Meta, aplicar la nomenclatura a paid social, etiquetar carruseles o formularios nativos, o saber por qué el tráfico de anuncios en redes llega mezclado a GA4.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/nomenclatura-utms-paid-social
---

# Nomenclatura y UTMs de paid social, anuncio a anuncio

Esta skill aplica tu convención de nombres y UTM a los anuncios de LinkedIn Ads y Meta Ads y entrega la URL final de cada enlace, formato por formato. No diseña la convención general, no renombra la cuenta y no cambia segmentación, pujas ni presupuestos: trabaja con lo que el usuario exporta o pega.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar.

Obligatorio:

1. **La convención vigente**: patrón de nombre por nivel, lista de valores permitidos de cada bloque y valores de utm_source, utm_medium y utm_campaign que ya usa la empresa.
2. **Los anuncios activos de cada red**: campaña (y grupo de campañas, si es LinkedIn), conjunto o campaña hija, anuncio, formato, estado, gasto del periodo y URL o URLs de destino. Vale un export o una lista pegada.
3. **Qué cuenta como conversión**: formulario en la web, formulario nativo de la plataforma, registro a un evento.

Opcional y muy útil: un export de GA4 con fuente, medio y campaña de los últimos 90 días, cómo llegan al CRM los leads de formularios nativos y quién crea los anuncios (equipo, agencia).

Si no hay convención, no la improvises aquí: dilo al principio y pide que se defina primero el patrón por nivel y los valores permitidos. Si faltan URLs de destino, monta las filas con el marcador `[URL destino]` y no inventes rutas.

## Proceso

### Paso 1. Comprueba que la convención cubre paid social

Antes de montar nada, revisa si la convención tiene lo que paid social necesita:

- Un valor de utm_source fijo para cada red y, si se separan, para Facebook e Instagram.
- Un utm_medium para paid social. El usuario comprueba en la documentación de GA4 sobre la agrupación de canales predeterminada (o en su grupo personalizado) que esa combinación cae en Paid Social. Si no, el tráfico acaba en otro canal o en sin asignar.
- Un código de audiencia y un código de anuncio (formato, ángulo, variante).
- Qué parámetro lleva la audiencia. Si la convención reserva utm_term para palabras clave, la audiencia va en utm_content junto al anuncio; si utm_term está libre en social, puede ir ahí. Usa lo que diga la convención.

Cada hueco se anota como "hueco de la convención" con la propuesta mínima marcada [provisional]. No rediseñes lo que ya funciona.

### Paso 2. Encaja los niveles de cada red

LinkedIn Ads tiene grupo de campañas, campaña y anuncio; Meta, campaña, conjunto de anuncios y anuncio. No los fuerces al mismo esquema: decide qué nivel de cada red hace de iniciativa, cuál de audiencia y cuál de anuncio, y qué parámetro UTM alimenta cada uno. Si la cuenta no sigue esa lógica (la audiencia cambia a nivel de anuncio, por ejemplo), dilo y confírmalo con el usuario.

Error típico: copiar el nombre de plataforma en utm_campaign. La misma iniciativa tiene que llevar el mismo valor en LinkedIn, en Meta y en el resto de canales.

### Paso 3. Inventario por formato: dónde vive la URL

Aquí está casi todo el trabajo. Agrupa los anuncios por formato y, para cada uno, anota cuántos enlaces tiene y dónde se escriben. Casos que revisar con el export del usuario:

- **Un solo enlace por anuncio**: una fila, una URL.
- **Varios enlaces en un anuncio**: carruseles con una URL por tarjeta, anuncios con varios botones. Cada enlace es una fila. Si quieres distinguirlos, añade un sufijo de posición al código del anuncio en utm_content; si no, todas comparten valor y lo dices.
- **Publicaciones ya publicadas que se promocionan**: el enlace suele ir dentro del texto ya publicado. Marca [comprobar] si se puede editar sin perder la publicación y, si no, apunta que la UTM tiene que estar antes de publicar.
- **Formularios nativos**: el lead no visita la web, así que la UTM no lo etiqueta. Su origen llega al CRM por la integración o el export, con un campo de campaña que use exactamente el valor de utm_campaign. Si el formulario lleva un enlace a la web tras el envío, ese enlace también lleva UTM.
- **Anuncios sin enlace** (vídeo o alcance sin botón): no hay UTM posible. Se miden en la plataforma, y se dice.

Si un formato del export no encaja en ninguno, no supongas cómo funciona: márcalo [comprobar] y pide una captura del editor del anuncio.

### Paso 4. Fijo o dinámico

Para cada red y parámetro, decide si el valor se escribe fijo o lo inserta la plataforma con un parámetro dinámico.

- El nombre dinámico es legible, pero renombrar la campaña parte la serie de GA4 en dos.
- El identificador no cambia, pero obliga a una tabla de cruce con los nombres.
- Si la plataforma permite poner los parámetros en un campo aparte de la URL, decide un único sitio. Parámetros en los dos lados acaban duplicados en la URL final.

No escribas la sintaxis de ningún parámetro dinámico de memoria: el usuario la copia de la documentación oficial de la red y la prueba con un anuncio real.

### Paso 5. Monta la hoja de URLs

Una fila por enlace, no por anuncio. Columnas de la convención con lista desplegable desde la pestaña de valores permitidos, y una columna que marque cualquier valor fuera de lista.

La URL final se construye con una fórmula que concatena columnas, nunca a mano:

- Si la URL de destino ya lleva `?`, los parámetros se añaden con `&`.
- Si lleva `#`, los parámetros van antes del `#`.
- Sin espacios, mayúsculas, acentos ni símbolos como `& ? # = / %` dentro de los valores. GA4 distingue mayúsculas de minúsculas.
- Nada confidencial: ni nombres de cuentas objetivo ni datos personales. La URL se ve en el navegador y queda en GA4. Usa un código de lista.

Devuelve las URLs montadas de todos los enlaces activos. Si son más de 30, monta las de mayor gasto y entrega la fórmula para el resto.

### Paso 6. Prueba y vigilancia

Antes de lanzar, el usuario abre una URL final por red y formato y comprueba en los informes en tiempo real de GA4 que llega con la fuente, el medio y la campaña previstos y en el canal Paid Social. Que compruebe también que ninguna redirección de la landing se come los parámetros.

Una vez al mes, con el export de GA4: valores de paid social que no están en la lista permitida, y tráfico de cada red que llega como referencia o social orgánico mientras hay anuncios activos. Lo segundo suele ser un anuncio sin UTM.

## Qué entregas

1. **Huecos de la convención** para paid social, cinco líneas como máximo, con la propuesta [provisional] de cada uno.
2. **Correspondencia de niveles**: tabla con Plataforma, Nivel de la red, Papel (iniciativa, audiencia, anuncio), Bloque del nombre y Parámetro UTM.
3. **Inventario de formatos**: tabla con Plataforma, Formato, Enlaces por anuncio, Dónde se escribe la URL, Cómo se etiqueta y Riesgo.
4. **Fijo o dinámico**: tabla con Plataforma, Parámetro, Decisión y Motivo.
5. **Hoja de URLs**: tabla con Plataforma, Campaña, Conjunto, Anuncio, Posición (tarjeta o botón), URL destino, utm_source, utm_medium, utm_campaign, utm_term, utm_content, URL final y Validación.
6. **Formularios nativos**: campo del CRM, valor que recibe y de dónde sale.
7. **Fórmula y validaciones** para la hoja.
8. **Comprobaciones** antes de lanzar y revisión mensual.
9. **Supuestos y pendiente de comprobar**, cada línea con su motivo.

## Reglas

- No inventes anuncios, audiencias, gastos ni URLs. Las filas se montan con los datos del usuario.
- No inventes nombres de menús, sintaxis de parámetros dinámicos, límites de caracteres, comportamientos de formatos ni reglas de canal de GA4. Remite a la documentación oficial y pide una prueba.
- Marca con "[supuesto]" lo que deduzcas, con "[provisional]" lo que añadas a la convención y con "[comprobar]" lo que dependa de la plataforma o de GA4.
- No rediseñes la convención ni propongas renombrar campañas: eso es un trabajo aparte.
- No cambies estructura, segmentación ni presupuestos. Si un anuncio no encaja porque está mal montado, dilo aparte.
- No prometas mejor rendimiento: esto ordena la medición, nada más.
