---
name: benchmarks-cpl-cpm-paid-social-b2b
description: Calcula rangos esperables de CPM, CTR, CPC y CPL por plataforma y fase del embudo para una empresa B2B concreta, a partir de su sector, ticket, oferta, país y el histórico de su cuenta, y dice si los números actuales están dentro, mejor o peor que ese rango y en qué eslabón se rompe la cadena. Cada cifra lleva su fuente y su nivel de confianza, y no usa medias de memoria. Úsala cuando pidan cuánto cuesta el CPL en LinkedIn Ads o en Meta, si un CPL o un CPM es normal, benchmarks de paid social B2B, qué CPL objetivo ponerse o si una cuenta está cara.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/benchmarks-cpl-cpm-paid-social-b2b
---

# Benchmarks y objetivos realistas de coste

Esta skill entrega rangos de coste con fuente para cada plataforma y fase, el veredicto de la cuenta frente a esos rangos y un objetivo de CPL defendible. No optimiza campañas ni rellena huecos con medias del sector sacadas de memoria: si no hay fuente, no hay número.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar.

Obligatorio:

1. Sector, a quién se vende (cargo y tamaño de empresa) y país o países donde se anuncia.
2. Ticket medio o valor del primer contrato, y ciclo de venta aproximado.
3. Oferta de cada campaña: demo, contenido descargable, webinar, prueba gratuita, evento.
4. Plataformas en uso y cómo se capta el lead: formulario nativo de la plataforma o formulario en landing.
5. Export de campañas de los últimos 3 a 6 meses, por mes y campaña, con gasto, impresiones, clics y leads. Si se puede, frecuencia y tamaño de audiencia.

Opcional y muy útil:

- Tasas del CRM: de lead a oportunidad y de oportunidad a cliente.
- Benchmarks que ya tenga el usuario (informes, datos de una agencia anterior, asociaciones del sector), con su fecha.
- El CPL objetivo que le han puesto y de dónde sale.

Si falta el export, trabaja en modo "solo objetivo": construye los rangos pero no das veredicto. Si faltan ticket o tasas, no calculas el techo económico y lo dejas en "pendiente". Si no tienes búsqueda web, dilo al principio y usa solo lo que pegue el usuario.

## Proceso

### Paso 1. Normaliza las métricas antes de comparar nada

Recalcula todo desde los datos brutos, sin fiarte de las columnas calculadas:

- CPM = gasto / impresiones × 1.000
- CTR = clics / impresiones
- CPC = gasto / clics
- CVR = leads / clics
- CPL = gasto / leads

Antes de seguir, aclara tres definiciones:

- **Qué clic se cuenta.** Varias plataformas exportan más de un tipo de clic (todos los clics, clics en el enlace, clics al destino). Pide al usuario que confirme cuál ha exportado. Comparar un CTR de todos los clics con una referencia de clics al enlace es el error más común de esta tarea.
- **Qué es un lead.** Formulario nativo enviado, formulario en landing o conversión registrada por el píxel. No mezcles tipos en la misma fila.
- **Moneda, impuestos y periodo.** Que cuenta y referencia se midan igual.

Agrupa por plataforma, fase y tipo de oferta. Fases: frío (nunca ha interactuado), consideración (ha interactuado con contenido o la web) y retargeting de alta intención (visitó precios o demo, o empezó un formulario).

Criterio de muestra: con menos de 20 leads o 100 clics en un grupo, el veredicto de esa fila es "indicativo". Si una campaña es nueva, deja fuera sus dos primeras semanas: mezclan aprendizaje con rendimiento.

### Paso 2. Construye la referencia con cuatro fuentes, por orden de fiabilidad

1. **Histórico propio** del mismo país, oferta y fase. Usa la mediana mensual como centro. Con seis meses o más, el rango va del segundo peor al segundo mejor mes; con menos, del peor al mejor, con confianza baja.
2. **Datos del usuario**: informes o referencias que haya pegado, con su fecha.
3. **Informes públicos**, solo si los encuentras y puedes citar nombre, fecha, país y cómo se midió. Descarta los que no tengan fecha o tengan más de dos años, las medias globales de todas las industrias, los de otro mercado presentados como si fueran el tuyo y los artículos sin metodología. Un informe de otro país sirve para ordenar plataformas, no para fijar una cifra.
4. **Techo económico**: el CPL máximo que el negocio puede pagar. CPL máximo = CAC máximo × tasa de lead a cliente. El CAC máximo lo da el usuario; si no, propón uno derivado del margen del primer año y márcalo como supuesto.

Etiqueta cada cifra: [Cuenta], [Usuario], [Fuente: nombre, fecha], [Derivado] o [Supuesto]. Nunca escribas un número de memoria como si fuera un dato del sector.

### Paso 3. Ajusta por lo que mueve el coste

Ajusta la dirección del rango, no inventes porcentajes:

- **Audiencia estrecha** (cargos directivos, nicho pequeño, un solo país pequeño): CPM más alto que la referencia general. Es esperable y no es un fallo de la cuenta.
- **Oferta**: una demo o una consulta convierte menos por clic que un contenido gratuito, así que su CPL tiene que ser más alto. Compara siempre ofertas del mismo tipo.
- **Formulario nativo frente a landing**: el nativo suele dar más CVR y CPL más bajo, con una calidad que hay que comprobar en el CRM. No los compares entre sí.
- **Fase**: el retargeting suele tener CPM más alto por audiencia pequeña, y CTR y CVR más altos. El frío, al revés.
- **Frecuencia**: si sube mes a mes y el CTR cae a la vez, es desgaste de audiencia o creatividad, no la subasta.

Cuando un factor no se puede cuantificar con datos, ensancha el rango en vez de mover el centro.

### Paso 4. Comprueba que los rangos encajan entre sí

Las métricas están encadenadas: CPL = CPM / (1.000 × CTR × CVR). Multiplica los extremos de tus rangos y comprueba que el rango de CPL resultante se parece al que has fijado. Si no encaja, alguna cifra viene de una fuente con otra definición, casi siempre el CTR o el tipo de lead. Quédate con la fuente más fiable del Paso 2 y recalcula.

### Paso 5. Veredicto por métrica y eslabón roto

Para cada fila, una de estas cuatro:

- **Dentro de rango.**
- **Mejor que rango.** No siempre es buena noticia: un CPL muy bajo con formulario nativo pide revisar calidad en el CRM; un CPM muy bajo pide revisar ubicaciones y amplitud de la audiencia; un CTR muy alto en frío pide revisar clics accidentales.
- **Peor que rango.**
- **No comparable.** Definiciones distintas o muestra corta.

Si el CPL está peor que rango, señala el primer eslabón fuera: CPM (audiencia o puja), CTR (mensaje y creatividad) o CVR (oferta, formulario o landing). Ese es el que hay que revisar primero.

### Paso 6. Objetivo realista

Fija un CPL objetivo por plataforma y fase, nunca uno para toda la cuenta:

- Si el actual está dentro de rango, el objetivo es mantener la mediana mientras se mejora la calidad.
- Si está peor, el objetivo es el centro del rango, condicionado a arreglar el eslabón identificado.
- Si el techo económico queda por debajo del rango esperable, dilo claro: el problema no es la cuenta, es que esa combinación de canal, oferta y ticket no cuadra. Las salidas son cambiar la oferta, cambiar de canal o medir por coste por oportunidad.

Si hay tasas del CRM, añade el coste por oportunidad junto al CPL. Con ciclos largos, el CPL solo no basta para decidir.

## Qué entregas

1. **Resumen** en cinco líneas como máximo: la conclusión principal y la decisión que implica.
2. **Tabla de rangos**: Plataforma | Fase | Oferta | Métrica | Rango esperable | Fuente | Confianza (alta, media, baja).
3. **Tabla de veredicto**: Plataforma | Fase | Métrica | Valor actual | Rango | Veredicto | Eslabón y lectura en una frase.
4. **Techo económico**: el cálculo con la fórmula y cada dato etiquetado.
5. **Objetivos del próximo trimestre**: Plataforma | Fase | CPL objetivo | Coste por oportunidad objetivo | Condición.
6. **Fuentes y supuestos**: cada referencia externa con fecha y enlace, y cada supuesto con el dato que lo sustituiría.
7. **Pendiente de verificar**.

Texto fuera de tablas: 600 palabras como máximo.

## Reglas

- No inventes benchmarks, medias del sector ni límites de plataforma. Si no hay fuente, la celda dice "sin referencia".
- Un rango no es una promesa. Nunca presentes un objetivo como resultado garantizado.
- No compares métricas con definiciones distintas, ni ofertas o tipos de formulario distintos.
- No des por cierto un veredicto con muestra corta: márcalo como indicativo.
- Marca cada suposición con [Supuesto] y di qué dato la sustituye.
- No recomiendes bajar el CPL a costa de la calidad sin un dato del CRM que lo respalde.
- Si citas un dato de una plataforma, enlaza su documentación oficial y di la fecha en que lo comprobaste.
