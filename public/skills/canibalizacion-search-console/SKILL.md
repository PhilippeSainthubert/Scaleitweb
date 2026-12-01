---
name: canibalizacion-search-console
description: Detecta canibalización de keywords real a partir de un export de Google Search Console por consulta y página. Encuentra los pares de URLs que compiten por la misma consulta, descarta los falsos positivos con el reparto de impresiones, separa misma consulta de misma intención, confirma la competencia comparando dos periodos y decide para cada par si hay que consolidar y redirigir con un 301, reenfocar una de las dos, cambiar el enlazado interno o no tocar nada. Devuelve la tabla de pares con su decisión, el mapa de redirecciones y qué medir después. Úsala cuando pidan detectar canibalización con Search Console, saber si dos páginas compiten por la misma keyword, decidir qué URL consolidar o redirigir, o limpiar un blog con contenido solapado.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/canibalizacion-search-console
---

# Canibalización de keywords con Search Console

Esta skill entrega la lista de pares de URLs que compiten de verdad por la misma consulta, con una decisión por par y el plan para ejecutarla. No reescribe los contenidos, no toca el CMS y no configura redirecciones.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de Search Console con consulta y página en la misma fila**, del periodo elegido. Columnas: consulta, página, clics, impresiones, CTR y posición media. Esas dos dimensiones juntas se obtienen de la API de Search Console, del conector de Looker Studio o de cualquier herramienta que lea las dos a la vez.
2. **Periodo**: al menos tres meses, mejor seis. Si es menos, el análisis se puede hacer pero las conclusiones son débiles, y hay que decirlo.
3. **Dominio** y, si existe, la lista de URLs con la consulta principal que ataca cada una.
4. **Qué vende la empresa y a quién**, en una frase, y qué URLs son comerciales (servicio, precios, demo) y qué URLs son de blog.

Opcional y muy útil: el mismo export de un periodo anterior de la misma duración, la lista de enlaces internos con su texto, los idiomas del sitio y las redirecciones que ya existen.

Si lo que te dan son dos exports separados, uno de consultas y otro de páginas, dilo en la primera línea: así no se puede saber qué consulta trae cada página, y sin eso no hay análisis. Ofrece dos caminos: que saquen el export con las dos dimensiones, o que te den cinco o diez consultas concretas que les preocupen para revisarlas una a una filtrando en el informe de rendimiento.

## Proceso

### Paso 1. Monta y limpia la tabla

Una fila por par consulta más página. Antes de buscar nada:

- **Normaliza las URLs**: quita parámetros de seguimiento, unifica la barra final, el protocolo y el www. Si dos filas son la misma página con parámetros distintos, súmalas. Eso no es canibalización de contenido, es un problema técnico, y va a una lista aparte.
- **Separa por idioma**. Dos URLs equivalentes en idiomas distintos no compiten entre sí. Si las dos aparecen para la misma consulta en el mismo idioma, entonces sí, y la causa suele estar en el hreflang, no en el contenido.
- **Aparta las consultas de marca**. Es normal que varias páginas aparezcan por el nombre de la empresa. Ahí no hay nada que arreglar.

### Paso 2. Filtra el ruido

Trabajar con todo el export genera cientos de falsos positivos. Aplica dos umbrales y déjalos escritos en la entrega:

- **Consultas con poco volumen fuera**: menos de 100 impresiones en el periodo sumando todas las URLs. En un sitio pequeño baja el umbral a 30, pero dilo.
- **Impresiones residuales fuera**: dentro de una consulta, una URL con menos del 5% de las impresiones no está compitiendo, está apareciendo de rebote.

Lo que queda son consultas con dos o más URLs con peso real.

Error típico: filtrar por clics. La canibalización se ve en impresiones. Dos URLs pueden tener cero clics las dos y estar peleándose la consulta.

### Paso 3. Mide el reparto de cada par

Para cada consulta que sobreviva, calcula clics, impresiones, CTR y posición media de cada URL, y la **cuota de impresiones de la URL dominante**:

- **Cuota de la dominante del 80% o más**: no es canibalización. Hay una página del tema y otra que lo roza. A descartados, con el motivo.
- **Entre el 60% y el 80%**: sospecha, pasa al paso 4.
- **Reparto más parejo que 60/40**: candidato fuerte.

Agrava el caso si ninguna de las dos está entre los diez primeros resultados y el par suma impresiones relevantes: ahí es donde la indecisión cuesta clics.

Cuidado con la posición media: es una media, no un puesto. Dos URLs en posición 12 pueden ser una que está siempre en la 12 y otra que alterna entre la 4 y la 30. Sirve para ordenar, no para concluir.

### Paso 4. Separa misma consulta de misma intención

Para cada par candidato, mira qué es cada URL en el conjunto del export:

- **Cuál es la consulta principal de cada URL**, la que le da más clics en el periodo.
- Si la consulta en disputa es la principal de las dos: canibalización clara.
- Si es la principal de una y la décima de la otra: no es canibalización, es solape normal. La segunda la menciona de paso.
- Si cada URL tiene su propia consulta principal y solo coinciden en esta: solape parcial. Eso se arregla reenfocando, no fusionando.

Después abre las dos páginas y compara qué responden: definición, cómo se hace, comparativa o página comercial. Dos páginas con la misma intención compiten. Dos páginas con intenciones distintas que comparten palabras, no.

Caso especial y el más caro: una página comercial y un artículo peleando por la misma consulta transaccional. Ahí la decisión no se discute, la consulta comercial es de la página comercial.

### Paso 5. Confirma con el tiempo

Con el export del periodo anterior:

- **¿Ha cambiado qué URL se queda los clics de esa consulta?** La alternancia es la prueba más fuerte que hay.
- ¿Las dos han perdido posición a la vez?
- Si la misma URL dominaba antes y domina ahora, y la otra solo tiene impresiones, hay solape pero estable. Baja la prioridad.

Si no hay periodo anterior, marca la confirmación como "[supuesto]" en cada par y recomienda guardar el export de hoy para comparar en la siguiente revisión.

### Paso 6. Decide, de lo más barato a lo irreversible

Recorre esta escalera en orden para cada par confirmado:

1. **Enlazado interno**. Comprueba a qué URL apuntan los enlaces internos cuyo texto contiene la consulta. Si apuntan a la que no debe ganar, cámbialos y espera. Es lo más barato, es reversible y en los solapes parciales basta muchas veces.
2. **Reenfocar**. Solo cuando cada página puede responder de verdad una intención distinta. Para la que cede, define: nueva consulta principal, nuevo title, nuevo H1 y los dos o tres H2 que cambian. Si no eres capaz de escribir esa nueva consulta principal, la página no da para dos ángulos y toca consolidar.
3. **Consolidar y redirigir**. Cuando responden lo mismo. Se queda la que tenga más clics para la consulta; a igualdad, la que reciba más enlaces internos y externos; a igualdad, la que esté en la sección correcta del sitio. Lista qué secciones de la que se va hay que llevarse antes, y redirige con 301 a la que se queda. En la práctica es irreversible, así que va después de confirmar.
4. **Canonical**. Solo para variantes casi idénticas que tienen que seguir existiendo por motivos de negocio.
5. **Sin acción**. Cuando una domina con claridad o no hay volumen. Dejarlo escrito también es una decisión.

Nunca pongas noindex a la que peor va: quita la página del índice y no traslada nada a la otra. Y no borres sin redirigir.

### Paso 7. Prioriza y define el seguimiento

Ordena los pares: primero los que afectan a consultas comerciales, después por impresiones del par. Para cada uno:

- Qué se mide: clics e impresiones de esa consulta y qué URL se los queda.
- Cuándo se mira: en enlazado interno y reenfoque, entre dos y cuatro semanas. En una consolidación, no hay nada que leer hasta que la URL antigua deja de aparecer en el export.
- Un cambio por par y por vez. Si cambias el enlazado y fusionas la misma semana, no vas a saber qué funcionó.

Cierra con el registro: una fila por página con la consulta principal que le toca. Sin ese registro, la canibalización vuelve en la siguiente tanda de contenido.

## Qué entregas

1. **Resumen** en cinco líneas: periodo analizado, pares candidatos revisados, pares confirmados, el par con más impresiones en juego y la acción número uno.
2. **Tabla de pares confirmados**: consulta, URL A, URL B, impresiones A, impresiones B, clics A, clics B, posición media A, posición media B, cuota de la dominante, alternancia (sí, no o sin datos).
3. **Tabla de decisiones**, una fila por par: consulta en disputa, URL que se queda, URL que cede, acción (enlazado, reenfocar, consolidar, canonical o sin acción), el dato que lo justifica y prioridad de 1 a 3.
4. **Fichas de reenfoque**, para cada par que se reenfoca: nueva consulta principal, title, H1 y H2 a cambiar.
5. **Mapa de redirecciones**: origen y destino, una línea por URL que se retira.
6. **Enlaces internos a cambiar**: texto del enlace, página donde está, destino actual y destino nuevo.
7. **Descartados y por qué**: los pares que parecían canibalización y no lo son. Esta sección evita que alguien los vuelva a levantar dentro de tres meses.
8. **Problemas técnicos aparte**: URLs duplicadas por parámetros, paginación o hreflang.
9. **Límites del análisis**: umbrales usados, lo que no se pudo comprobar y lo marcado como supuesto.

## Reglas

- No inventes impresiones, clics, posiciones ni volúmenes de búsqueda. Si un dato no está en el export, no existe en el informe.
- No inventes nombres de menús, informes ni límites de Search Console. Describe lo que el usuario exporta o pega, y si algo depende de la herramienta, pide que lo compruebe.
- No declares canibalización sin el reparto de impresiones delante. Compartir palabras no es competir.
- Marca con "[supuesto]" toda conclusión que venga de abrir las páginas y juzgar la intención, y no del export.
- No recomiendes consolidar si las dos URLs traen clics por consultas principales distintas: puede costar más de lo que gana.
- No recomiendes noindex para resolver canibalización, ni borrar una URL sin 301.
- No prometas que las posiciones van a subir ni en cuánto. Di qué se va a medir y cuándo se podrá leer.
- Si el periodo es corto, el volumen es bajo o no hay segundo periodo, dilo en el resumen, no en una nota al final.
