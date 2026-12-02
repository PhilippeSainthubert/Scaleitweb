---
name: nomenclatura-campanas-ads
description: Define una convención de nombres para campañas, grupos de anuncios y anuncios en las plataformas de publicidad de una empresa B2B, la conecta con el esquema de UTM y renombra el export actual a la nueva convención. Decide qué bloques entran en el nombre y en qué orden, fija el vocabulario cerrado de cada bloque, alinea el nombre de plataforma con utm_campaign y utm_content, entrega la tabla de renombrado con el nombre antiguo y el nuevo, avisa de qué se rompe al renombrar (reglas automáticas, scripts, informes guardados, paneles) y deja el plan de ejecución por tandas. Úsala cuando pidan una nomenclatura de campañas de Google Ads, LinkedIn Ads o Meta, una plantilla de nombres de campañas y grupos, ordenar los nombres de una cuenta heredada o unificar cómo nombran las campañas varios equipos y agencias.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/nomenclatura-campanas-ads
---

# Nomenclatura de campañas y UTM

Esta skill entrega la convención de nombres de campañas, grupos de anuncios y anuncios, el esquema de UTM que va pegado a esos nombres, y la tabla de renombrado de todo lo que hay hoy en la cuenta. No entra en tus plataformas, no reestructura la cuenta y no cambia segmentación, pujas ni presupuestos: solo nombra lo que ya existe y deja la regla para lo que venga.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El export de campañas** de cada plataforma, con nombre de campaña, estado, tipo de campaña, gasto del periodo y, si lo tienes, conversiones. Sirve en CSV o pegado.
2. **El export de grupos de anuncios** y, si vas a renombrar anuncios, el de anuncios o creatividades con su nombre actual.
3. **Qué plataformas usáis** y cuáles llevan equipos distintos o una agencia externa.
4. **Qué vende la empresa, a quién y qué cuenta como conversión**, en dos frases.
5. **Mercados e idiomas** a los que se anuncia, y si hay varias líneas de producto o marcas.

Opcional y muy útil: la convención de UTM que ya uséis, la lista de informes, paneles, reglas automáticas o scripts que filtran por nombre de campaña, si las UTM se guardan en el CRM, y si existe un intento anterior de nomenclatura y por qué no cuajó.

Si no hay export, se puede definir la convención igual, pero no se puede entregar la tabla de renombrado ni priorizar por gasto. Dilo al principio y marca esa parte como pendiente. Si ya existe una convención de UTM que funciona, no la rehagas: conéctala con los nombres de plataforma y respétala.

## Proceso

### Paso 1. Lee los nombres que hay hoy

Ordena las campañas por gasto y mira solo las que concentran la mayor parte del presupuesto. Las campañas pausadas sin gasto se renombran al final o no se renombran.

Anota, para cada plataforma:

- **Cuántos patrones distintos conviven.** Con dos ya hay problema; con más de tres, la cuenta ha pasado por varias manos y nadie va a poder filtrar nada.
- **Qué información lleva hoy el nombre** y cuál de esa información ya está en un campo nativo de la plataforma (tipo de campaña, estado, objetivo). Lo que la plataforma ya te deja filtrar no necesita ocupar sitio en el nombre.
- **Qué información falta** para poder agrupar el gasto como lo pide negocio: mercado, línea de producto, etapa del embudo.
- **Nombres que mienten**: la campaña se llama de una cosa y segmenta otra. Eso no es un problema de nomenclatura, es un problema de estructura, y hay que decirlo aparte.
- **Fechas pegadas al nombre de campañas que siguen activas** un año después.

### Paso 2. Decide qué bloques entran

Un bloque entra solo si cumple las dos condiciones: alguien va a querer filtrar o sumar gasto por él, y no se puede sacar ya de un campo nativo de la plataforma. Si falla una, fuera.

Candidatos habituales, de más estable a más variable: marca o línea de negocio, mercado o idioma, plataforma o tipo de campaña, etapa (marca, genéricas, competencia, remarketing, cuentas objetivo), tema o producto, oferta o activo que se promociona, periodo.

El orden importa más de lo que parece: cuando buscas una campaña sueles escribir el principio del nombre, y el primer bloque es el que agrupa la lista cuando la ordenas por nombre. Pon delante lo que más vas a usar para filtrar, normalmente mercado y etapa. Cuatro o cinco bloques bastan casi siempre.

### Paso 3. Escribe el patrón y el vocabulario

- Guion bajo para separar bloques, guion para separar palabras dentro de un bloque. Así cualquiera puede partir el nombre en una hoja y recuperar los campos en columnas.
- Sin acentos, sin eñes, sin comas y sin barras. Los nombres acaban en exports, URLs y fórmulas.
- Códigos cortos y fijos para los bloques cerrados (mercado, etapa, tipo), palabras legibles para el tema.
- Un patrón sin vocabulario cerrado se degrada en dos meses. Entrega la lista de valores permitidos de cada bloque, con su significado en una línea.
- Nada confidencial ni nombres de clientes: estos nombres viajan a informes que ve mucha gente y, si los enganchas a las UTM, a la barra del navegador.

### Paso 4. Grupos de anuncios

El nombre del grupo describe el eje por el que está partida la campaña, no repite lo que ya dice la campaña. Decide primero cuál es ese eje y sé consistente dentro de cada campaña:

- En búsqueda, el tema de las keywords. Si separas por tipo de concordancia o por dispositivo, va como bloque extra, nunca como criterio principal.
- En social y display, la audiencia: lista, público similar, segmento, lista de cuentas. Si usas exclusiones que cambian el significado del grupo, menciónalas.
- Si un grupo necesita dos ejes para explicarse, suele ser que debería ser dos grupos.

Marca los grupos cuyo nombre no encaje en ningún eje: casi siempre son restos de pruebas antiguas que conviene pausar, no renombrar.

### Paso 5. Anuncios y creatividades

Aquí lo que se busca es poder comparar entre campañas y entre plataformas. Un patrón que funciona: formato, ángulo, activo, variante y fecha de alta.

La regla que da todo el valor: el código del ángulo tiene que ser el mismo en todas las plataformas. Si el ángulo de ahorro de tiempo se llama igual en búsqueda, en social y en el email, puedes sumar su rendimiento. Si cada equipo lo escribe a su manera, tienes nombres bonitos y ninguna comparación posible.

### Paso 6. Engancha las UTM al nombre

Define qué bloque del nombre de plataforma alimenta cada parámetro:

- **utm_campaign es el nombre de la campaña de negocio, no una copia del nombre de plataforma.** La misma iniciativa lleva el mismo valor en Google, en LinkedIn y en el email, porque si no, no se pueden comparar canales. Los bloques de canal y tipo de campaña no van aquí: ya están en origen y medio.
- **utm_content** recoge lo que quieres comparar dentro de la campaña: grupo, audiencia, ángulo, creatividad.
- **utm_term** se reserva a la palabra clave en búsqueda de pago.
- Donde la plataforma ofrezca parámetros dinámicos que rellenan solos estos valores, úsalos en vez de escribirlos a mano. No escribas esa sintaxis de memoria: indica al usuario que la copie de la documentación oficial de su plataforma y la pruebe con una URL real.
- Aviso importante: si un parámetro dinámico inserta el nombre de la campaña, renombrarla cambia a partir de ese día el valor que llega a analítica y te parte la serie en dos. Si inserta el identificador, no cambia. Decide esto antes de renombrar, no después.

### Paso 7. Tabla de renombrado

Para cada campaña, grupo o anuncio del export, una fila con: nombre actual, nombre propuesto, estado, gasto del periodo, qué cambia y riesgo.

Criterios de corte:

- Empieza por lo pausado y sin gasto: coste cero y sirve de ensayo.
- Deja para el final las campañas con un test en marcha o con cambios recientes de presupuesto, para no mezclar efectos.
- Si una campaña no encaja en ningún valor del vocabulario, no inventes un valor nuevo para ella: márcala como "revisar estructura" y explica por qué.
- Si dos campañas acaban con el mismo nombre propuesto, es que hacen lo mismo. Dilo: es un hallazgo, no un error de la tabla.

### Paso 8. Qué se rompe al renombrar

Antes de tocar nada, entrega la lista de dependencias que hay que revisar: reglas automáticas y scripts que filtran por nombre, informes guardados, paneles y hojas conectadas, alertas, importaciones que emparejan por nombre de campaña, y cualquier integración con el CRM.

Qué hacer con cada una: quién la mantiene, si filtra por nombre o por identificador, y si hay que actualizarla el mismo día del cambio.

Indica también que, antes de renombrar en masa, prueben con una campaña pausada y comprueben en su plataforma cómo queda el histórico y si el renombrado afecta a algo del funcionamiento. No afirmes lo que pasa en cada plataforma: eso cambia y lo tienen que verificar ellos.

### Paso 9. Gobierno

Una hoja con la pestaña de bloques y valores permitidos y la de campañas registradas. Una persona que aprueba valores nuevos. Una regla de alta: nada se lanza sin nombre validado. Y una revisión mensual que exporte los nombres y busque los que no cumplen el patrón.

Si la plataforma tiene etiquetas, úsalas como complemento para lo temporal, pero no como sustituto del nombre: comprueba antes si esas etiquetas llegan a los informes externos que usáis.

## Qué entregas

1. **Diagnóstico en cinco líneas**: patrones que conviven, qué porcentaje del gasto está en nombres que no permiten filtrar, y qué informe concreto no se puede hacer hoy por culpa de eso.
2. **Patrón de nombre de campaña**: bloques, orden, cuáles son obligatorios y por qué ese orden.
3. **Tabla de vocabulario**: bloque, valores permitidos, significado.
4. **Patrón de grupos de anuncios** por tipo de campaña, con ejemplos.
5. **Patrón de anuncios y creatividades**, con la lista de códigos de ángulo.
6. **Esquema de UTM**: qué bloque alimenta cada parámetro, y entre 5 y 8 URLs de ejemplo montadas con sus campañas reales.
7. **Tabla de renombrado**: nombre actual, nombre nuevo, estado, gasto, riesgo, tanda.
8. **Dependencias a revisar antes de renombrar**, con responsable.
9. **Plan de ejecución por tandas**, con la prueba piloto primero.
10. **Supuestos y pendiente de confirmar**, cada línea con su motivo.

## Reglas

- No inventes campañas, gastos, tipos de campaña ni valores que no estén en el export. Los ejemplos se montan con sus datos.
- No inventes nombres de menús, parámetros dinámicos, límites de caracteres ni comportamientos de ninguna plataforma. Describe lo que el usuario exporta o ve, y pide que lo compruebe en la documentación oficial.
- Marca con "[supuesto]" lo que deduzcas y no esté en los datos, y con "[comprobar]" lo que dependa de la configuración o de la plataforma concreta.
- No cambies segmentación, pujas, presupuestos ni estructura. Si el nombre no encaja porque la campaña está mal montada, dilo aparte y no lo arregles renombrando.
- No propongas renombrar todo de golpe ni el mismo día que se lanza algo. Tandas, empezando por lo que no gasta.
- No montes un patrón con más bloques o más valores de los que el equipo va a mantener.
- No prometas que esto mejora el rendimiento. Ordena la lectura de la cuenta, que es otra cosa.
- Si al renombrar aparecen dos campañas que hacen lo mismo o campañas cuyo nombre no coincide con lo que segmentan, dilo el primero aunque solo hayan pedido la nomenclatura.
