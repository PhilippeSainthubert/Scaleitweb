---
name: canibalizacion-palabras-google-ads
description: Detecta qué campañas y grupos de anuncios de Google Ads compiten por la misma consulta, a partir de un export del informe de palabras clave y del informe de términos de búsqueda. Encuentra keywords duplicadas y solapes por tipo de concordancia, confirma con los términos de búsqueda qué campaña se queda cada consulta de verdad, descarta los solapes legítimos (geografía, idioma, audiencia, marca ya separada), decide a qué campaña y grupo debe ir cada consulta y escribe las negativas exactas con su nivel y su concordancia, avisando de qué más bloquearían. Úsala cuando pidan detectar canibalización de palabras clave en Google Ads, saber por qué dos campañas se pisan los mismos términos, reordenar keywords duplicadas entre grupos de anuncios o preparar la lista de negativas para separar campañas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/canibalizacion-palabras-google-ads
---

# Canibalización de keywords entre campañas

Esta skill entrega la lista de consultas que se están repartiendo entre varias campañas o grupos de anuncios, a quién debe ir cada una y las negativas concretas que lo ejecutan. No entra en la cuenta, no aplica cambios y no reescribe anuncios ni pujas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export del informe de términos de búsqueda** del periodo elegido, con estas columnas en la misma fila: término de búsqueda, campaña, grupo de anuncios, palabra clave que lo activó, tipo de concordancia, impresiones, clics, coste y conversiones. Sin campaña y grupo en la fila no hay análisis posible.
2. **Export del informe de palabras clave** con: campaña, grupo de anuncios, palabra clave, tipo de concordancia, estado, impresiones, clics, coste y conversiones.
3. **Periodo**: de 30 a 90 días. Menos de 30 días da conclusiones débiles y hay que decirlo.
4. **Estructura de la cuenta en dos líneas**: qué campañas hay, con qué criterio están separadas (marca, genéricas, competencia, producto, país, idioma, audiencia) y cuáles son de tipo Performance Max, Shopping o anuncios dinámicos.
5. **Qué vende la empresa y a quién**, en una frase, y qué cuenta como conversión buena.

Opcional y muy útil: la landing de cada campaña, las listas de negativas que ya existen y a qué nivel están aplicadas, el presupuesto por campaña y el mismo export del periodo anterior.

Si solo te dan el informe de palabras clave, dilo en la primera línea: con eso detectas duplicados y solapes posibles, pero no sabes qué consulta se quedó cada campaña, que es lo que decide. Trabaja con los duplicados y marca el resto como pendiente de confirmar con el informe de términos de búsqueda.

Si el export viene sin la columna de campaña o de grupo, no lo supongas por el nombre de la keyword. Pide que vuelvan a exportarlo con esas columnas.

## Proceso

### Paso 1. Normaliza y monta las dos tablas

En la tabla de términos de búsqueda, una fila por término más campaña más grupo. Antes de buscar nada:

- **Normaliza el texto**: todo a minúsculas, espacios dobles fuera, signos de puntuación fuera. Deja los acentos como estén y no fusiones variantes distintas: las vas a necesitar al escribir negativas.
- **Separa por idioma y por país**, si la cuenta está segmentada así. Dos campañas que atacan la misma consulta en mercados distintos no se pisan.
- **Marca qué filas son de marca** (contienen el nombre de la empresa o sus variantes) y apártalas en un bloque propio. Ahí el solape es casi siempre el problema y casi siempre tiene la misma solución.

### Paso 2. Solapes en el papel: duplicados y concordancias

Con el informe de palabras clave, busca dos cosas:

- **Duplicados exactos**: la misma keyword con el mismo tipo de concordancia activa en más de un grupo de anuncios. Lista cada caso con sus grupos, impresiones y conversiones.
- **Solapes por concordancia**: una keyword en concordancia amplia o de frase en una campaña que contiene el texto de una keyword exacta de otra. Es el solape más común y el que más cuesta ver a mano.

Esto es la hipótesis, no el hallazgo. Una keyword duplicada que no recibe impresiones en ninguno de los dos grupos no está canibalizando nada: va a una lista de limpieza, no al plan de negativas.

### Paso 3. Lo que pasa de verdad: términos repartidos

Agrupa el export de términos de búsqueda por término y cuenta cuántas combinaciones de campaña y grupo distintas lo sirvieron. Quédate con los que tengan dos o más, y aplica dos umbrales que dejarás escritos en la entrega:

- **Volumen mínimo del término**: menos de 50 impresiones en el periodo sumando todas las campañas, fuera. En cuentas pequeñas baja a 20, pero dilo.
- **Peso mínimo de cada lado**: una campaña con menos del 10% de las impresiones de ese término no está compitiendo, se lo ha llevado de rebote una vez.

Para cada término que sobreviva, calcula el reparto de impresiones, el coste de cada lado y las conversiones de cada lado. Y ordena por **coste en juego**: la suma del coste del término en todas las campañas menos la de la que debería quedárselo. Eso es el dinero que está pagando el presupuesto equivocado.

Dos errores típicos aquí. El primero, filtrar por clics: el reparto se lee en impresiones. El segundo, dar por hecho que el solape sube tu propio CPC. Normalmente solo entra un anuncio tuyo en la subasta de una consulta, así que el daño no es pujar contra ti mismo: es que se muestra el anuncio y la landing que no toca, que lo paga el presupuesto que no toca y que las conversiones de esa consulta se parten entre campañas, lo que deja a la puja automática con menos datos de los que necesita para aprender.

### Paso 4. Descarta los solapes legítimos

No todo lo que se reparte está mal. Manda a descartados, con el motivo escrito:

- Campañas separadas por país, idioma, región o franja de presupuesto.
- Campañas separadas por audiencia o por fase del embudo, cuando el reparto es deliberado.
- Un test entre dos landings o dos anuncios que el usuario te confirma que está en marcha.
- Términos en los que una campaña se lleva el 90% o más y la otra aparece de forma residual.
- Marca y genéricas cuando la marca ya está excluida en las genéricas y el reparto que ves es de los días anteriores al cambio. Compruébalo con la fecha, no de oídas.

### Paso 5. Decide a quién va cada consulta

Para cada término confirmado, aplica estos criterios en este orden:

1. **Intención y destino**. ¿Qué responde la landing de cada campaña? La consulta va donde el anuncio y la página responden lo que pide. Si una campaña lleva a la home y la otra a la página del producto que se busca, se acabó la discusión.
2. **Marca contra genéricas**. Las consultas con el nombre de la empresa van a la campaña de marca. Las genéricas no deben comerse presupuesto de marca ni al contrario.
3. **Datos de conversión, con volumen suficiente**. Si un lado tiene conversiones y el otro cero con un coste parecido o mayor, decide por ahí. Por debajo de unas 15 o 20 conversiones por lado en el periodo, el CPA no distingue nada: dilo y decide por intención y estructura, no por números que no aguantan.
4. **Estructura**. A igualdad, se la queda el grupo cuyo tema es más estrecho y donde la keyword exacta ya existe. Un grupo con una keyword amplia que lo pesca todo es el que cede.
5. **Campañas sin keywords** (Performance Max, Shopping, anuncios dinámicos). Decide igual, por intención y datos, pero avisa de que ahí no eliges la keyword: solo puedes excluir el término en esa campaña, y las opciones de exclusión y la prioridad entre tipos de campaña han cambiado con el tiempo, así que el usuario debe comprobarlas en la documentación oficial antes de ejecutar.

Si no eres capaz de escribir en una frase por qué gana un lado, no decidas: déjalo como "pendiente de revisar con la landing delante".

### Paso 6. Escribe las negativas

Una ficha por término, con tres datos que no pueden faltar: **dónde** va la negativa, **con qué concordancia** y **qué más bloquearía**.

- **Dónde**: si los dos lados están en campañas distintas, la negativa va a nivel de campaña en la que cede. Si están en el mismo grupo de la misma campaña, va a nivel de grupo de anuncios. Lo que se repite en toda la cuenta (marca, términos de empleo, soporte, competidores que no quieres) va a una lista de negativas compartida aplicada a las campañas que corresponda.
- **Con qué concordancia**: para enrutar un término concreto, negativa exacta de ese término. Las negativas de frase o amplia solo cuando hayas comprobado contra el propio export la lista de términos que dejarían de servirse, y esa lista va en la ficha. Es la forma más rápida de matar tráfico que funcionaba sin enterarte.
- **Qué comprobar antes**: que la negativa no choque con una keyword activa de esa misma campaña o grupo, porque la negativa gana y la keyword se queda sin servir. Revisa también variantes y erratas del término que aparezcan en el export y decide una por una si entran.

Y lo que nunca debe pasar: añadir la negativa en los dos lados a la vez. El término desaparece de la cuenta y nadie sabe por qué cayeron las conversiones. En cada ficha, escribe de forma explícita en qué campaña **no** se toca nada.

Cuando el lado que cede tiene la keyword duplicada en concordancia exacta, pausarla o quitarla es más limpio que la negativa. La negativa hace falta cuando lo que pesca el término es una keyword amplia o de frase que quieres conservar para otras consultas.

### Paso 7. Prioriza y define el seguimiento

Ordena por coste en juego, y dentro de eso, primero lo que afecta a consultas comerciales y a marca. Para cada cambio:

- Qué se mide: impresiones, clics, coste y conversiones de ese término, y qué campaña se lo queda.
- Cuándo se mira: deja pasar al menos dos semanas, y más si la campaña tiene puja automática y estaba en aprendizaje.
- Un bloque de cambios por vez. Si cambias negativas, pujas y anuncios la misma semana, no vas a poder leer nada.

Cierra con el registro: una fila por campaña con qué consultas le pertenecen. Sin ese registro, el solape vuelve en la siguiente campaña que se lance.

## Qué entregas

1. **Resumen** en cinco líneas: periodo, términos repartidos revisados, términos confirmados, coste total en juego y el cambio número uno.
2. **Tabla de términos repartidos**: término, campaña, grupo, keyword que lo activó, concordancia, impresiones, clics, coste, conversiones y cuota de impresiones de cada lado.
3. **Tabla de decisiones**, una fila por término: término, campaña y grupo que se lo queda, campaña y grupo que ceden, motivo en una frase, coste en juego y prioridad de 1 a 3.
4. **Fichas de negativas**: término, nivel (campaña, grupo o lista compartida), concordancia, campañas donde se aplica, campañas donde no se toca nada, qué más bloquearía y conflictos con keywords activas.
5. **Keywords duplicadas o a pausar**: campaña, grupo, keyword, concordancia y qué hacer.
6. **Descartados y por qué**: los solapes que son legítimos. Esta sección evita que alguien los vuelva a levantar dentro de tres meses.
7. **Keywords a añadir**, si la consulta no existe como exacta en el grupo que debe quedársela.
8. **Límites del análisis**: umbrales usados, lo que depende de comprobar la cuenta y lo marcado como supuesto.

## Reglas

- No inventes impresiones, clics, coste, conversiones ni CPC. Si un dato no está en el export, no existe en el informe.
- No inventes nombres de informes, de menús, de columnas ni límites de la plataforma, y no afirmes cómo decide Google qué keyword de la cuenta se queda una consulta. Describe lo que el usuario exporta o pega y, si una decisión depende de esa regla, remite a la documentación oficial y pide que la compruebe.
- No declares canibalización con el informe de palabras clave solo. Un duplicado sin impresiones no es un problema.
- Marca con "[supuesto]" todo lo que venga de juzgar la intención o la landing y no del export.
- Nunca propongas la misma negativa en los dos lados, ni negativas de frase o amplia sin la lista de términos que bloquearían.
- No propongas pausar campañas enteras, cambiar presupuestos ni tocar pujas: no es lo que se ha medido aquí.
- No prometas que el CPA va a bajar ni en cuánto. Di qué se mide y cuándo se podrá leer.
- Si el periodo es corto, el volumen es bajo o faltan columnas, dilo en el resumen, no en una nota al final.
