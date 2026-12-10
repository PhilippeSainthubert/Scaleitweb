---
name: agente-de-investigacion-de-cuentas
description: Especifica un agente de IA que recibe una lista de empresas con su web y devuelve una ficha por cuenta con señales de compra fechadas, personas clave por rol, un ángulo de entrada y la fuente citada de cada afirmación. Define las fuentes y su orden, el catálogo de señales con su caducidad, los niveles de confianza, el formato de la ficha, el prompt de sistema y una prueba con cuentas que ventas ya conoce. Úsala cuando pidan un agente para investigar cuentas, investigar empresas con IA para ventas, preparar fichas de cuentas objetivo, automatizar la investigación previa al outbound o documentar a quién escribir en cada empresa y por qué ahora.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/agente-de-investigacion-de-cuentas
---

# Agente de investigación de cuentas objetivo

Esta skill entrega la especificación de un agente que investiga una lista de empresas y produce una ficha por cuenta con señales, personas y ángulo, todo con fuente. Si el asistente tiene búsqueda web, también ejecuta la prueba. No construye la automatización, no busca emails ni teléfonos y no escribe la secuencia de mensajes.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio:

1. Qué vende la empresa, a quién y qué problema resuelve, en dos o tres frases.
2. La lista de cuentas: nombre y web como mínimo. Sector, tamaño o país si los tienen.
3. Para qué se va a usar la ficha: priorizar la lista, escribir el primer mensaje o preparar una reunión.
4. Cinco cuentas de la lista que alguien de ventas conozca bien, para la prueba.

Opcional y útil: notas de ventas sobre esas cuentas (llamadas, emails, motivos de pérdida), clientes actuales y oportunidades abiertas para excluirlos, los cargos que suelen decidir la compra y dos o tres casos o pruebas propias que se puedan citar.

Si no hay búsqueda web, dilo al principio: el agente solo podrá trabajar con lo que el usuario pegue (textos de la web, notas, exports), y la prueba del Paso 8 queda pendiente. Si no hay cuentas conocidas para la prueba, avisa de que el agente sale sin calibrar y que las diez primeras fichas tiene que revisarlas una persona.

## Proceso

### Paso 1. Fijar para qué sirve la ficha

La profundidad depende del uso, y sin fijarla el agente investiga todo y tarda lo mismo en una cuenta de tramo bajo que en una estratégica.

- Priorizar: basta con encaje, la señal más fuerte y su fecha. Ficha corta.
- Primer mensaje: añade una persona de entrada y un ángulo con una frase de apertura.
- Reunión: añade comité probable, contexto del negocio y preguntas.

Fija también un tope de fuentes por cuenta y una regla de parada: si tras revisar la web y dos búsquedas no aparece ninguna señal, la ficha se cierra como "sin señal" en lugar de seguir buscando. Un agente sin regla de parada acaba rellenando con lo que encuentra, aunque no sirva.

### Paso 2. Limpiar la lista de entrada

Antes de investigar:

- Reduce cada web a su dominio raíz y deduplica. Dos filas con el mismo dominio son una cuenta.
- Marca las filas sin web o con una web que no carga: no se investigan hasta que alguien las complete.
- Cruza con las notas de ventas. Clientes actuales y oportunidades abiertas salen o se marcan, porque escribirles como a un desconocido es el error más caro.
- Si una empresa pertenece a un grupo, decide si se investiga la filial o la matriz según quién compra lo que vendes. Anótalo en la ficha.

### Paso 3. Definir las fuentes y su orden

El agente consulta de más a menos fiable y se detiene cuando tiene lo necesario para el uso del Paso 1:

1. Notas de ventas propias: lo que la cuenta ya dijo pesa más que cualquier inferencia.
2. Web corporativa: qué venden, a quién, clientes o casos publicados, noticias, página de empleo, equipo.
3. Fuentes públicas: prensa, notas de prensa, registros públicos, perfiles profesionales públicos y publicaciones de la propia empresa.

Excluye lo que no se pueda citar con una URL, los perfiles privados, cualquier dato personal que no sea el cargo profesional y las fuentes cuyas condiciones de uso prohíban el acceso automatizado. Pide al usuario que lo compruebe con su herramienta antes de conectar el agente.

### Paso 4. Catálogo de señales con caducidad

Escribe con el usuario la lista de señales que importan para lo que vende. Cada señal tiene tres datos: qué es, por qué conecta con el producto y cuánto tiempo vale. Ejemplos de tipos: ofertas de empleo en el área que tu producto toca, cambio de responsable en esa área, ronda o adquisición, apertura de mercado o sede, lanzamiento, cambio regulatorio que les afecte, una tecnología que sustituyes o complementas.

Criterios:

- Una señal sin fecha cuenta como débil. Una señal pasada su caducidad no cuenta.
- La señal tiene que conectar con el problema que resuelves. "Han crecido" no es señal si no explica por qué te necesitan ahora.
- Fuerte: la cuenta expresa una necesidad relacionada (una oferta de empleo que describe el problema, una nota de ventas). Media: un cambio que suele generar la necesidad. Débil: contexto general.
- Error típico: contar tres noticias de la misma ronda como tres señales. Es una.

### Paso 5. Personas clave por rol

Primero define los roles que intervienen en la compra de lo que vendes: quien sufre el problema, quien decide, quien paga, quien puede bloquear. Después el agente busca a quién ocupa cada rol en la cuenta.

- Solo nombres que aparezcan en una fuente pública profesional, con el cargo tal como figura, la URL y la fecha de consulta.
- Si el cargo no coincide exactamente con el rol, marca "rol inferido" y explica por qué.
- Si no encuentra a nadie, escribe el cargo a buscar y deja el nombre vacío. Nunca un nombre plausible.
- Un cargo visto hace más de un año puede haber cambiado: márcalo para verificar.

### Paso 6. Ángulo de entrada

El ángulo une tres piezas: la señal más fuerte, el problema que probablemente genera y la prueba propia que lo ataca. Se redacta como hipótesis, con una pregunta de apertura que la persona pueda contestar.

- Una cuenta, un ángulo principal. Si hay dos señales fuertes que apuntan a problemas distintos, el segundo va como alternativa.
- Sin señal, no hay ángulo: la ficha dice "sin ángulo, nutrir o esperar" y no se fuerza.
- Prohibido el elogio genérico ("me encanta lo que hacéis") y citar algo de la web sin decir por qué importa.
- Si el ángulo usa una prueba propia, tiene que estar entre las que dio el usuario.

### Paso 7. Citas y niveles de confianza

Cada afirmación de la ficha lleva una etiqueta:

- **Comprobado**: está en la fuente citada, con URL y fecha de consulta.
- **Inferido**: deducido de una o varias fuentes. Se dice de cuáles y con qué razonamiento.
- **No encontrado**: se buscó y no aparece. Se dice dónde se buscó.

Si dos fuentes se contradicen (tamaño, sede, responsable), se ponen las dos con su fecha y gana la más reciente, salvo que sea una nota de ventas. Una ficha con más inferido que comprobado se marca como baja confianza en la tabla del lote.

### Paso 8. Prompt de sistema y prueba

Redacta el prompt de sistema con todo lo anterior: rol, uso de la ficha, orden de fuentes, regla de parada, catálogo de señales, roles, reglas de cita y formato de salida.

Pásalo por las cinco cuentas conocidas y entrega las fichas a ventas para que marquen cada afirmación como correcta, incorrecta o desactualizada. Clasifica los fallos:

- Atribución falsa (una persona en un cargo que no tiene, un dato en una fuente que no lo dice): bloqueante. Se corrige el prompt y se repite la prueba.
- Señal caducada o irrelevante: ajusta el catálogo.
- Ángulo genérico: revisa el Paso 6 y las pruebas disponibles.

## Qué entregas

1. **Parámetros del agente**: uso de la ficha, tope de fuentes, regla de parada y exclusiones.
2. **Catálogo de señales**: tabla con Señal | Por qué conecta con el producto | Fuerza | Caducidad | Dónde se busca.
3. **Plantilla de ficha por cuenta**, con estas secciones: Cuenta (nombre, dominio, grupo), Encaje en una línea, Señales (tabla Señal | Fecha | Fuerza | Fuente | Confianza), Personas clave (tabla Rol | Nombre | Cargo literal | Fuente | Fecha | Confianza), Ángulo de entrada (hipótesis, prueba propia, pregunta de apertura), Lo que no se encontró. Para uso de reunión, añade comité probable y preguntas. Máximo una página por cuenta.
4. **Tabla resumen del lote**: Cuenta | Señal más fuerte | Fecha | Persona de entrada | Ángulo en una frase | Confianza | Siguiente paso.
5. **Prompt de sistema** completo, listo para pegar.
6. **Resultado de la prueba**: fallos por tipo y cambios hechos. Si no se pudo ejecutar, el plan para hacerla.
7. **Pendientes**: lo que el usuario tiene que confirmar antes de conectar el agente.

## Reglas

- No inventes empresas, personas, cargos, noticias, fechas ni URLs. Lo que no tiene fuente va como "no encontrado".
- No deduzcas emails ni teléfonos, ni recojas datos personales más allá del nombre y el cargo profesional públicos.
- No des por actual un dato sin fecha. Si no hay fecha, dilo.
- No presentes una inferencia como hecho: la etiqueta de confianza es obligatoria en cada afirmación.
- No uses lo que la cuenta dijo en una nota de ventas como si fuera público en el ángulo de entrada.
- No prometas tasas de respuesta ni reuniones. La ficha mejora la razón para escribir, no garantiza que contesten.
- Marca toda suposición sobre el producto, el ICP o los roles con "supuesto, validar con ventas".
