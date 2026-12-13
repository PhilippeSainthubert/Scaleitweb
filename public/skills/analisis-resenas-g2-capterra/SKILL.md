---
name: analisis-resenas-g2-capterra
description: Analiza reseñas de varios competidores pegadas o exportadas desde portales de software (G2, Capterra, TrustRadius y similares) y saca tres cosas con evidencia contada: las quejas que se repiten en la categoría, los motivos por los que los clientes cambian de proveedor y los argumentos de venta que la empresa puede usar porque los demuestra. Separa patrón de anécdota, mira fechas y perfil del autor y descarta lo que también le pasa al propio producto. Úsala cuando pidan analizar reseñas de la competencia con IA, sacar insights de G2 o Capterra, entender por qué los clientes dejan a un competidor, buscar huecos de mercado en reseñas o encontrar argumentos de venta frente a varios rivales.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/analisis-resenas-g2-capterra
---

# Análisis de reseñas de competidores

Esta skill convierte un pegado de reseñas de varios competidores en un mapa de quejas recurrentes, motivos de cambio de proveedor y argumentos de venta con su prueba. No escribe battlecards, anuncios ni páginas: entrega el material con evidencia para que otros lo hagan.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Las reseñas de cada competidor, pegadas o en un export (CSV, hoja de cálculo, texto copiado). Para cada una, lo que tenga: competidor, portal, fecha, puntuación, texto completo, y cargo, sector y tamaño de empresa del autor si aparecen.
2. Qué vende la empresa y a quién, en dos líneas, con el cliente ideal: sector, tamaño y quién decide.
3. Qué puede demostrar la empresa hoy: funcionalidades reales, datos de servicio, casos, condiciones de contrato. Sin esto no se puede separar un argumento de una promesa.

Opcional y muy útil:

- Reseñas del propio producto en los mismos portales, para la prueba de simetría del paso 5.
- Notas de ventas o motivos de pérdida y de ganancia contra esos competidores.
- Para qué se va a usar el resultado: web, anuncios, outbound o producto.

Si faltan las reseñas propias, dilo en el veredicto y marca cada argumento como "sin prueba de simetría". Si faltan fecha o perfil del autor, trabaja igual, pero no puedes hablar de vigencia ni de encaje: dilo. Si alguien pide que descargues reseñas de forma automática, recuerda que cada portal tiene sus condiciones de uso y que es el usuario quien debe comprobarlas; trabaja con lo que te pegue.

## Proceso

### Paso 1. Limpiar y medir el corpus

Antes de leer nada en detalle:

- Quita duplicados (la misma reseña copiada de dos portales o pegada dos veces) y reseñas sin texto o de una sola línea genérica tipo "muy buena herramienta".
- Cuenta reseñas útiles por competidor y por portal, y el rango de fechas.
- Marca cada reseña como "encaja", "no encaja" o "sin datos" según el cliente ideal. Una queja de una empresa de tres personas no dice nada a quien vende a empresas de 500.
- Marca las sospechosas: muchas reseñas casi idénticas en pocos días, textos que suenan a plantilla, o reseñas que el propio portal señala como incentivadas si ese dato viene en el pegado. No las borres: cuéntalas aparte.

Si un competidor tiene menos de diez reseñas útiles, sus resultados son hipótesis. Si menos de un tercio encaja con el cliente ideal, avisa de que el análisis habla de otro mercado.

### Paso 2. Partir cada reseña en fragmentos

Una reseña mezcla cosas. Pártela en fragmentos de una idea y codifica cada uno con:

- Tema, con un nombre estable: "soporte lento", "curva de aprendizaje", "subida de precio en renovación", "informes limitados".
- Polaridad: queja, elogio o neutro.
- Si menciona un cambio de proveedor: de quién viene, a quién va, o si está pensando en irse.

Lee también las de cinco estrellas: muchas incluyen "lo único que mejoraría" y ahí está la queja que nadie pone en una de una estrella. Y las de una estrella pueden contener un elogio que marca dónde gana el competidor.

Error típico: crear un tema nuevo por cada forma de decir lo mismo. Si al final tienes más de 25 temas, fusiona los que piden la misma solución.

### Paso 3. Separar patrón de anécdota

Un tema cuenta como patrón si cumple las tres condiciones:

1. Aparece en al menos tres reseñas independientes que encajan con el cliente ideal.
2. No se concentra en un momento: si todas son del mismo mes, probablemente fue una incidencia o un cambio puntual.
3. Sigue apareciendo en las reseñas del último año del corpus. Si solo sale en las antiguas, puede estar resuelto; márcalo como "posiblemente resuelto" y no lo uses sin comprobar.

Para cada patrón anota: número de reseñas, proporción sobre las útiles de ese competidor, fechas primera y última, y una cita literal corta. Las proporciones solo se comparan entre competidores si los corpus tienen un tamaño parecido; si no, dilo.

### Paso 4. Leer los motivos de cambio

Este paso es el que más vale y el que más se hace mal. Busca:

- Quién dice que viene de otro proveedor y por qué se fue.
- Quién dice que se va o que lo está valorando, y por qué.
- El detonante: rara vez es "el producto es malo", suele ser un momento concreto (renovación con subida, crecimiento del equipo, una integración que falta, un cambio de responsable).

Distingue la queja que molesta de la queja que hace cambiar. Una interfaz anticuada se repite mucho y casi nadie se va por ella; una subida de precio en la renovación sale menos y sí mueve. Si el corpus tiene pocos cambios explícitos, dilo: con menos de cinco menciones, los motivos de cambio son indicios, no conclusiones.

### Paso 5. Prueba de simetría

Para cada patrón de queja, mira si las reseñas propias dicen lo mismo. Si tus clientes también se quejan del soporte, "nuestro soporte es mejor" no es un argumento: es una apuesta que el comprador puede desmontar abriendo el mismo portal.

Clasifica cada patrón:

- **Hueco aprovechable**: el competidor falla, tus reseñas no lo mencionan o lo elogian, y la empresa lo puede demostrar.
- **Queja de categoría**: le pasa a casi todos, incluida tu empresa. Es una oportunidad de producto, no un argumento de venta hoy.
- **Terreno del competidor**: elogio repetido del rival que tú no igualas. No se ataca; se prepara la respuesta.
- **No usar**: sin prueba propia, posiblemente resuelto o basado en reseñas dudosas.

### Paso 6. Convertir en argumentos

Para cada hueco aprovechable, escribe:

- El argumento en una frase, con las palabras de los clientes, no con las de marketing.
- La prueba que lo sostiene: qué dato, caso o condición de la empresa lo demuestra.
- Dónde encaja: web, anuncio, outbound, conversación de ventas.
- La pregunta para comprobar en una llamada si al comprador le afecta.

Los argumentos se formulan sobre lo que la empresa hace, no contra el competidor nombrado. Si alguien quiere citar reseñas de un rival en material público o hacer publicidad comparativa, avisa de que lo revise quien lleve lo legal.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Veredicto**, en cinco líneas como máximo: tamaño del corpus útil por competidor, el hueco más sólido, el motivo de cambio más repetido, la queja de categoría principal y el nivel de confianza (alto, medio o hipótesis).
2. **Corpus**: tabla con columnas Competidor | Portal | Reseñas útiles | Encajan con el ICP | Rango de fechas | Dudosas.
3. **Patrones por competidor**: tabla con columnas Competidor | Tema | Polaridad | Nº reseñas | Proporción | Primera y última fecha | Cita literal | Estado (vigente o posiblemente resuelto).
4. **Motivos de cambio**: tabla con columnas De | A | Detonante | Nº menciones | Cita.
5. **Clasificación**: los patrones repartidos en hueco aprovechable, queja de categoría, terreno del competidor y no usar, con una línea de motivo cada uno.
6. **Argumentos de venta**: tabla con columnas Argumento | Prueba propia | Canal | Pregunta de comprobación. Entre tres y ocho filas; si hay menos de tres huecos reales, no rellenes.
7. **Pendiente de verificar**: datos que faltan, patrones que dependen de pocas reseñas y lo que la empresa tiene que confirmar internamente.

Extensión orientativa: lo que quepa en dos o tres páginas. Las citas, cortas y literales.

## Reglas

- No inventes reseñas, citas, cifras ni proporciones. Cada número sale del corpus pegado y se puede recontar.
- No generalices al mercado lo que dicen las reseñas: son una muestra de quien decide escribir, no de todos los clientes. Dilo en el veredicto.
- No conviertas una queja del competidor en argumento si la empresa no puede probar que lo hace mejor.
- No supongas el perfil de un autor que no aparece: va como "sin datos".
- No presentes como actual una queja que solo aparece en reseñas antiguas.
- No prometas que un argumento vaya a ganar operaciones. Es una hipótesis que se valida en llamadas.
- Marca toda suposición como "supuesto" y todo lo que no se pudo comprobar como "pendiente de verificar".
- Las citas se reproducen tal cual, sin corregirlas ni mejorarlas, y siempre con su competidor y su fecha.
