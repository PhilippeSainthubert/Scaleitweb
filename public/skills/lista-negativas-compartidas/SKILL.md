---
name: lista-negativas-compartidas
description: Construye un juego de listas de palabras clave negativas compartidas, organizadas por tema estable (empleo, formación, público particular, geografía fuera de mercado, homonimias, marca y competencia), a partir del histórico de términos de búsqueda y del perfil de cliente ideal del negocio. Define la regla de pertenencia de cada lista, prueba cada entrada contra el export para que no bloquee conversiones, monta la matriz de qué lista se aplica a qué campaña, detecta conflictos con keywords activas y deja la hoja maestra y la rutina de mantenimiento. Úsala cuando pidan montar listas de negativas compartidas, una lista de palabras clave negativas B2B reutilizable, ordenar las negativas de una cuenta de Google Ads o decidir qué excluir a nivel de cuenta y qué a nivel de campaña.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/lista-negativas-compartidas
---

# Listas de negativas compartidas

Esta skill entrega un juego de listas de negativas agrupadas por tema, con sus entradas y concordancias, la matriz de qué lista se aplica a qué campaña, los conflictos con keywords activas y la rutina para mantenerlas. No entra en la cuenta ni aplica cambios, no sustituye la revisión periódica del informe de términos y no toca pujas, presupuestos ni estructura de campañas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export del informe de términos de búsqueda**, de 90 a 180 días si es posible. Imprescindible: término, clics, coste y conversiones. Muy recomendable: campaña, grupo, keyword que lo activó y concordancia.
2. **Notas de cliente ideal**: a quién vendéis (tamaño, sector, cargo, país), qué problema resolvéis y qué cuenta como conversión buena.
3. **Lo que no vendéis aunque se parezca**: producto vecino, público particular, el servicio que ya no hacéis, los países donde no entregáis.
4. **Campañas activas** con su tipo y su objetivo, indicando si hay campaña de marca, de competencia o de captación temprana.
5. **Negativas que ya existen**: listas compartidas con sus entradas y las campañas a las que están asociadas, más las negativas de campaña y de grupo si las hay.
6. **Marca propia y competidores**, con variantes y erratas.

Opcional y útil: CPA objetivo, idiomas, y qué está previsto lanzar en los próximos seis meses (un país nuevo, una campaña de contenido).

Si falta el punto 2, para y pídelo: sin cliente ideal no hay temas, solo una pila de palabras. Si falta el export, puedes montar la estructura y el núcleo de cada lista, pero marca todas las entradas como [supuesto] y di en la primera línea que ninguna está probada contra datos reales.

## Proceso

### Paso 1. Inventario de lo que ya hay

No crees nada antes de mapear lo existente: nombre de cada lista, número de entradas, concordancias, campañas asociadas y entradas repetidas en más de una lista. Los dos problemas de siempre son la lista cajón de sastre donde ha caído todo durante años y la entrada duplicada en tres sitios, que hace que retirar una lista no cambie nada y que nadie entienda por qué un término sigue bloqueado.

Cruza además las entradas actuales con el export: si alguna bloquearía términos que hoy convierten o que son claramente comerciales, eso va arriba del todo en la entrega. Las entradas sin motivo escrito no se borran a ciegas, se aparcan en una lista de revisión con la pregunta que las decide.

### Paso 2. Define los temas, no las palabras

Un tema es una razón por la que una consulta nunca es vuestra, y tiene que aguantar en el tiempo. La prueba para aceptarlo: ¿puede existir, hoy o en los próximos seis meses, alguna campaña en la que queráis servir en esa consulta? Si la respuesta es sí, no es tema de lista compartida, es negativa de campaña.

Temas habituales en B2B, para ajustar al negocio y no para copiar:

- **Empleo y carrera**: trabajo, empleo, vacante, sueldo, convenio, currículum, prácticas.
- **Formación y académico**: curso, máster, certificación, apuntes, tfg, tesis, pdf. Fuera si la empresa vende formación.
- **Público particular**: la versión doméstica de lo que vendéis a empresas, segunda mano, bricolaje.
- **Hazlo tú mismo y gratuito**: plantilla, cómo hacerlo yo, open source. Cuidado con "gratis" a secas: "demo gratis" y "prueba gratis" son de lo más comercial que hay.
- **Soporte de productos ajenos**: manual, repuesto, código de error de otra marca.
- **Fuera de mercado**: países o regiones donde no vendéis ni entregáis.
- **Producto vecino**: lo que se parece a lo vuestro y no lo hacéis.
- **Homonimias y ruido**: el mismo término con significado de otro sector.
- **Marca propia** y **competencia**, cada una en su lista.

Apunta a entre 4 y 8 listas. Con menos vuelves al cajón de sastre; con más nadie sabe dónde buscar una entrada. Cada entrada vive en una sola lista, sin solapes, para que quitar o añadir una lista tenga un efecto previsible.

Marca marca y competencia como listas que no se aplican por defecto: esa decisión es del negocio, no tuya.

### Paso 3. Rellena cada tema con dos fuentes

Primero el export, que es lo probado. Ordena por coste, clasifica los términos que acumulan el 80% del gasto, asigna cada uno a su tema y saca de cada familia la palabra raíz que la define, no la consulta entera.

Luego el cliente ideal, que es lo que todavía no ha aparecido pero aparecerá. De "vendemos a fábricas de más de 50 empleados en España" salen el tema de particular y el de geografía. De "no damos formación" sale medio tema académico. Estas entradas son hipótesis: van marcadas [supuesto] y separadas de las que vienen del export.

Dos errores a evitar: traducir el perfil de cliente a negativas demasiado finas, excluyendo palabras que vuestros compradores también usan, y pegar listas genéricas de negativas sacadas de internet, que traen términos que en vuestro sector son comerciales.

### Paso 4. Concordancia y prueba, entrada a entrada

Por defecto, frase para las raíces de tema y exacta para lo que solo molesta en esa forma concreta. La amplia se reserva para lo que es falso en cualquier combinación, y tampoco se libra de la prueba.

La prueba es obligatoria y se hace contra el export completo, no solo contra los términos del tema: lista qué términos caerían, cuánto coste y cuántas conversiones. Si cae una conversión, la entrada baja a exacta o se descarta. Si no cae ningún término, la entrada es preventiva: puede quedarse, pero marcada como tal, porque no puedes afirmar que esté haciendo nada.

No des por supuesto cómo trata la plataforma plurales, acentos, erratas o símbolos. Lista las variantes que veas en el export y decide una a una; si la ejecución depende de ese detalle, remite a la documentación oficial.

### Paso 5. Matriz de aplicación

Monta una tabla con las listas en filas y las campañas en columnas, y un sí o un no con motivo en cada celda:

- Empleo, académico, particular y homonimias se aplican a todas las campañas de búsqueda.
- Marca se aplica a las genéricas y nunca a la campaña de marca.
- Competencia, fuera de la campaña de competencia si existe.
- Geografía solo si la segmentación por ubicación no lo resuelve ya, para no duplicar el mismo criterio en dos sitios.

Antes de dar la matriz por buena, cruza cada entrada con las keywords activas de las campañas donde se aplica. Una negativa que choca con una keyword activa la deja sin servir, y eso no lo nota nadie hasta que cae el volumen. Lista esos conflictos con nombre de campaña, keyword y entrada.

En campañas sin keywords el mecanismo de exclusión no funciona igual y puede no admitir los mismos recursos: dilo y pide que se compruebe en la documentación oficial antes de aplicar nada.

### Paso 6. Mide la cobertura antes de entregar

Pasa el juego completo de listas sobre el export y da dos números:

- Qué porcentaje del coste que clasificaste como irrelevante habría quedado bloqueado.
- Qué porcentaje del coste con conversiones habría quedado bloqueado por error. Este número tiene que ser cero. Si no lo es, hay entradas que corregir, no que justificar.

Si la cobertura se queda por debajo del 70%, falta un tema. Mira qué coste irrelevante se escapa, agrúpalo y crea la lista que falte, o acepta que esa parte se gestiona término a término y dilo en el resumen.

### Paso 7. Nombres, hoja maestra y rutina

Nombra cada lista con un patrón fijo del tipo "NEG | tema | ámbito", para que el nombre diga de qué va y dónde se aplica sin abrirla.

La fuente de verdad vive fuera de la plataforma, en una hoja con estas columnas: lista, entrada, concordancia, tema, origen (export, cliente ideal o manual), fecha, motivo y responsable. Sin motivo escrito, dentro de un año nadie se atreve a tocar nada.

Rutina de mantenimiento:

- Cada revisión de términos alimenta las listas. Si un término nuevo no encaja en ningún tema, es señal de que falta un tema o de que esa negativa es de campaña.
- A los 60 días, revisa las entradas marcadas [supuesto] que no han bloqueado nada: se confirman con el negocio o se quitan.
- Una vez al año, limpieza de duplicados y de entradas sin motivo.
- Un responsable por lista, y un solo bloque de cambios por sesión para poder leer el efecto.
- Antes de reutilizar el juego en otra cuenta del mismo sector, se vuelve a probar contra su export: lo que es ruido en una cuenta puede ser la mejor consulta de la de al lado.

## Qué entregas

1. **Resumen** en cinco líneas: número de listas, entradas totales, cobertura sobre el coste irrelevante, conflictos detectados y el cambio número uno.
2. **Diagnóstico de lo que ya había**: listas actuales, duplicados, entradas que bloquean tráfico bueno y entradas sin motivo.
3. **Catálogo de listas**: nombre, tema, regla de pertenencia en una frase, número de entradas y responsable.
4. **Tabla de entradas**: lista, entrada, concordancia, origen, términos del export que bloquea, coste bloqueado, conversiones bloqueadas, estado (probada o preventiva) y motivo.
5. **Matriz lista por campaña**, con el motivo de cada no.
6. **Conflictos con keywords activas**: campaña, keyword, entrada y qué hacer.
7. **Fuera del juego de listas**: términos que no encajan en ningún tema y se quedan como negativa de campaña o de grupo, y los ambiguos con la pregunta que decide cada uno.
8. **Hoja maestra en CSV** y rutina de mantenimiento con fechas de revisión.
9. **Límites del análisis**: periodo, columnas que faltaban, umbrales usados y todo lo marcado como supuesto.

## Reglas

- No inventes clics, coste, conversiones ni volúmenes. Si un dato no está en el export, no existe.
- No inventes nombres de menús, pantallas ni límites de la plataforma (número de listas, de entradas o de caracteres), y no afirmes cómo trata las variantes, los acentos o los plurales. Describe lo que el usuario exporta o pega y remite a la documentación oficial cuando haga falta.
- Marca con "[supuesto]" toda entrada que venga del perfil de cliente ideal o de tu criterio y no de un término real del export.
- No propongas ninguna entrada en frase o amplia sin listar qué términos del export bloquearía. Si bloquea alguna conversión, baja a exacta o fuera.
- No metas en una lista compartida nada que pueda ser válido para alguna campaña presente o futura. Eso es negativa de campaña.
- No apliques la lista de marca ni la de competencia sin confirmación explícita del negocio.
- No dupliques entradas entre listas ni mezcles temas en una misma lista.
- No copies listas de negativas genéricas de internet ni reutilices las de otra cuenta sin probarlas contra este export.
- No propongas cambios de puja, presupuesto, anuncios ni estructura: no es lo que se ha medido aquí.
- No prometas cuánto bajará el CPA ni cuánto presupuesto se recupera. Di qué se mide y cuándo se podrá leer.
- Si el periodo es corto, el volumen es bajo o faltan columnas, dilo en el resumen, no en una nota al final.
