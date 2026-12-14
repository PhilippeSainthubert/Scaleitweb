---
name: agente-de-escucha-de-la-competencia
description: Define un agente de IA que vigila de forma continua a una lista de competidores en fuentes públicas (RSS de blogs y notas de prensa, newsletters, páginas de precios y de producto, ofertas de empleo), detecta los cambios reales frente a una línea base, los clasifica por tipo e impacto para el negocio y entrega alertas solo cuando importan y un resumen periódico con acción y responsable. Incluye inventario de fuentes, reglas antirruido, matriz de impacto, formato del resumen para Slack o email, prompt de sistema y plan de prueba. Úsala cuando pidan un agente para monitorizar la competencia, vigilar precios de competidores, automatizar la escucha competitiva, recibir alertas de cambios de la competencia en Slack o montar un resumen semanal de competidores.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/agente-de-escucha-de-la-competencia
---

# Agente de vigilancia de la competencia

Esta skill entrega la especificación completa de un agente que vigila competidores en fuentes públicas, filtra el ruido y avisa solo de lo que cambia una decisión. No construye la automatización, no analiza a fondo la estrategia de cada competidor y no accede a nada que requiera iniciar sesión.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio:

1. Qué vende la empresa, a quién y por qué la eligen, en dos o tres frases.
2. La lista de competidores, de tres a ocho, con su web. Si son más, pide que los ordenen por cuántas veces aparecen en sus operaciones.
3. Quién va a leer los avisos (dirección, producto, marketing, ventas) y qué decisiones toma cada uno.
4. Dónde se entrega: un canal de Slack, email u otra herramienta, y con qué frecuencia quieren el resumen.

Opcional y útil: las URLs que ya vigilan a mano, newsletters de competidores a las que estén suscritos, oportunidades abiertas o perdidas donde salga un competidor, y tres a cinco cambios de la competencia del último año que conozcan bien, con su fecha, para la prueba.

Si falta el punto 3, avisa de que el agente no podrá decidir qué es impacto alto y propón como supuesto que el lector es dirección y ventas. Si no hay cambios conocidos para la prueba, el agente sale sin calibrar: las cuatro primeras semanas alguien revisa cada aviso antes de que llegue al canal.

## Proceso

### Paso 1. Fijar las decisiones que alimenta

Antes de elegir fuentes, escribe con el usuario de tres a seis decisiones que un cambio de la competencia podría disparar. Ejemplos: revisar nuestros precios, actualizar la battlecard de ventas, ajustar el mensaje de la home, avisar a clientes en riesgo, acelerar una funcionalidad del roadmap.

Cada tipo de cambio que el agente vigile tiene que conectar con al menos una de esas decisiones. Lo que no conecta con ninguna no se vigila. Es el filtro que evita el error más común: un canal lleno de novedades que nadie lee a partir de la tercera semana.

### Paso 2. Inventario de fuentes por competidor

Para cada competidor, lista las fuentes concretas con su URL, el método y la frecuencia de comprobación:

- **RSS**: blog, sala de prensa, changelog o notas de versión. Comprueba que el feed existe y funciona; si no lo hay, la página se trata como página vigilada.
- **Newsletters**: suscripción con un buzón dedicado, nunca uno personal, para que el agente lea solo ese buzón.
- **Páginas vigiladas**: precios, planes, home, páginas de producto o de solución, integraciones, página de clientes.
- **Ofertas de empleo**: la página de empleo de su web o la fuente pública que el usuario indique.

Frecuencia orientativa: precios y planes, a diario; home y producto, cada pocos días; blog y empleo, a diario por RSS o semanal si no hay feed. Ajusta según lo rápido que se mueva el mercado.

Excluye cualquier fuente que pida iniciar sesión, cualquier dato personal y las webs cuyas condiciones prohíban el acceso automatizado. Pide al usuario que lo compruebe antes de conectar nada. Marca qué fuentes no se pudieron verificar.

### Paso 3. Línea base y detección de cambio real

La primera ejecución solo guarda la línea base: el texto limpio de cada página y el último elemento de cada feed. No genera avisos.

En las siguientes, compara contra la línea base después de normalizar:

- Quita banners de cookies, fechas del pie, contadores, testimonios rotativos y bloques que cambian en cada carga.
- Compara texto, no diseño. Un cambio de color o de orden de logos no es un cambio.
- Ignora cambios de puntuación o de una o dos palabras sin efecto en el significado.
- Si una página no carga o cambia de URL, es una incidencia de la fuente, no un cambio del competidor. Va a un registro técnico, no al canal.

Error típico: el primer día salen veinte "cambios" que son variaciones de plantilla. Si más de un tercio de los avisos de la primera semana son falsos, la normalización está mal y se corrige antes de seguir.

### Paso 4. Clasificar por tipo, impacto y confianza

Cada cambio detectado recibe tres etiquetas.

**Tipo**: precio y empaquetado, producto o funcionalidad, mensaje y posicionamiento, segmento o mercado nuevo, alianza o integración, contratación, financiación o corporativo.

**Impacto**, según el Paso 1:

- **Alto**: toca el segmento de cliente del usuario y una de sus decisiones de forma directa. Por ejemplo, un cambio de precio en el plan que compite con el suyo o una funcionalidad que hasta ahora era su motivo de compra.
- **Medio**: probable efecto en un plazo de meses o en un segmento vecino. Un mensaje nuevo en la home, varias ofertas de empleo en un área nueva.
- **Bajo**: contexto. Un artículo de blog, un evento, un cambio de cargo menor.

**Confianza**: "confirmado" si el propio competidor lo publica; "indicio" si se deduce (una oferta de empleo sugiere un producto que aún no existe). Un indicio nunca es impacto alto por sí solo: necesita una segunda señal independiente.

Deduplica: la misma noticia en el blog, en la newsletter y en la nota de prensa es un solo cambio con tres fuentes.

### Paso 5. Canales y cadencia

- **Impacto alto confirmado**: aviso inmediato al canal, con mención solo a la persona responsable de la decisión afectada.
- **Impacto medio y altos con indicio**: en el resumen periódico.
- **Impacto bajo**: solo en el registro, consultable, sin aviso.

Pon un tope de avisos inmediatos por semana. Si se supera de forma habitual, el umbral de "alto" está mal definido y hay que endurecerlo. Un canal con avisos diarios deja de leerse.

Si una semana no hay cambios, el resumen lo dice en una línea y lista las fuentes que fallaron. "Sin cambios" y "sin datos" no son lo mismo.

### Paso 6. Formato de cada aviso

Cada cambio se redacta así:

- Qué cambió, con la frase o cifra de antes y la de después, literal.
- Fuente con URL y fecha de detección.
- Tipo, impacto y confianza.
- Por qué importa, en una frase que conecte con una decisión del Paso 1.
- Acción sugerida y responsable, o "sin acción, vigilar" con lo que haría cambiar esa valoración.

Prohibido el resumen genérico ("el competidor refuerza su apuesta por..."). Si no se puede decir qué cambió en concreto, no es un aviso.

### Paso 7. Prompt de sistema, prueba y mantenimiento

Redacta el prompt de sistema con todo lo anterior: rol, competidores y fuentes, reglas de normalización, catálogo de tipos, matriz de impacto ligada a las decisiones, reglas de confianza, formato de aviso y de resumen.

Prueba en dos partes:

1. **Contra cambios conocidos**: con los cambios que dio el usuario, comprueba si el agente los habría detectado con las fuentes elegidas y cómo los habría clasificado. Si se le escapa uno de impacto alto, falta una fuente o el umbral está mal.
2. **En sombra**: dos a cuatro semanas en un canal privado. Una persona marca cada aviso como útil, ruido o mal clasificado. No se publica en el canal del equipo hasta que el ruido sea minoritario y no haya errores de atribución.

Mantenimiento mensual: fuentes rotas, competidores a añadir o retirar, y los avisos que los lectores marcaron como inútiles.

## Qué entregas

1. **Decisiones que alimenta**: tabla Decisión | Responsable | Tipos de cambio que la disparan.
2. **Inventario de fuentes**: tabla Competidor | Fuente | URL | Método (RSS, newsletter, página, empleo) | Frecuencia | Verificada (sí o no).
3. **Reglas de detección**: qué se normaliza, qué se ignora y cómo se registran las incidencias.
4. **Matriz de clasificación**: tabla Tipo | Ejemplo de impacto alto | Ejemplo de medio | Ejemplo de bajo | Decisión vinculada.
5. **Plantilla de aviso** y **plantilla de resumen periódico**: el resumen abre con tres líneas de lo más importante, sigue con una tabla Competidor | Cambio | Antes y después | Impacto | Confianza | Acción | Responsable, y cierra con fuentes fallidas. Máximo una pantalla.
6. **Prompt de sistema** completo, listo para pegar.
7. **Plan de prueba** y, si se pudo hacer, el resultado contra los cambios conocidos.
8. **Pendientes**: lo que el usuario tiene que confirmar antes de conectar el agente.

## Reglas

- No inventes cambios, precios, URLs, fechas ni feeds. Si no has comprobado que un feed o una página existe, márcalo "pendiente de verificar".
- No presentes un indicio como hecho. La etiqueta de confianza es obligatoria en cada aviso.
- No deduzcas la estrategia de un competidor a partir de una sola señal.
- No incluyas fuentes que requieran iniciar sesión ni datos personales de empleados.
- No describas menús ni límites de herramientas concretas de automatización o de mensajería: indica qué debe hacer el paso y que el usuario lo compruebe en su herramienta.
- No prometas que el agente detecte todo: solo ve las fuentes que tiene, y lo dice.
- Marca toda suposición sobre el negocio, los lectores o el umbral de impacto con "supuesto, validar con el usuario".
