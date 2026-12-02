---
name: segmentacion-base-emails
description: Convierte un export de contactos en un mapa de segmentos accionables para email marketing. Revisa qué campos son fiables de verdad, separa el estado del contacto (consentimiento, actividad, rebotes) de la segmentación por mensaje, y devuelve cada segmento con su regla de filtro escrita campo a campo, su tamaño estimado, el mensaje que le corresponde y la frecuencia de envío. Vale para un CSV del CRM, HubSpot, ActiveCampaign o cualquier herramienta con listas por condiciones. Úsala cuando pidan cómo segmentar una base de datos de email marketing, qué listas crear, cómo agrupar los contactos del CRM, a quién enviar cada campaña o cómo dejar de mandar lo mismo a toda la base.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/segmentacion-base-emails
---

# Segmentación de la base de contactos

Esta skill entrega un mapa de segmentos listo para montar: qué segmentos tiene sentido crear con los datos que hay, la regla exacta de cada uno, cuánta gente cae dentro y qué mensaje le toca. No limpia ni deduplica la base, no redacta las campañas enteras y no monta las listas dentro de la herramienta.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El export de contactos**, en CSV o pegado, con la cabecera de columnas y una muestra de filas. Si la base es grande, pide la cabecera completa, 50 filas de ejemplo y el recuento de valores distintos de los campos de lista (sector, tamaño, origen, estado).
2. **Qué vende la empresa y a quién**, en una frase, con el cargo que decide y el cargo que usa el producto, y cuánto dura la venta.
3. **Qué se envía hoy**: campañas, newsletter, flujos automáticos, a cuánta gente y cada cuánto.
4. **El objetivo de los próximos tres meses**: conseguir reuniones, reactivar dormidos, vender un producto concreto, ampliar cuentas que ya son clientes.
5. **La herramienta de email** y si puede crear listas por condiciones que se actualizan solas.

Opcional y muy útil: qué define un cliente ideal, resultados de las últimas campañas, el lead scoring si existe y qué producto compra cada tipo de cuenta.

Si no te dan el export y solo describen la base, dilo claro: puedes proponer un mapa de segmentos de referencia, pero las reglas quedarán marcadas como hipótesis hasta ver los campos y los valores reales. Si al mirar el fichero ves duplicados o nombres de empresa sin normalizar, avisa y sigue: la segmentación se diseña igual, pero los tamaños no serán exactos.

## Proceso

### Paso 1. Inventario de campos y cuáles aguantan un filtro

Antes de proponer nada, recorre la cabecera y, para cada campo, anota tres cosas: cuántas filas lo tienen relleno, cuántos valores distintos hay y si esos valores están normalizados.

Criterio de corte, en este orden:

- Por debajo de un 30% de relleno, el campo no sirve para segmentar. Dilo y pásalo a la lista de lo que habría que enriquecer.
- Entre un 30% y un 70%, sirve solo como filtro secundario dentro de un segmento, nunca como eje principal. Si lo usas de eje, dejas fuera a media base sin saberlo.
- Por encima del 70%, es candidato a eje.
- Texto libre con decenas de variantes del mismo valor ("Marketing", "marketing", "Mkt") no es un campo de segmentación, es un campo que hay que normalizar antes.

Marca también los campos trampa: la fecha de creación del registro dice cuándo entró, no si está vivo, y cualquier campo de "estado" que nadie actualiza desde hace años miente con autoridad.

### Paso 2. Separa el estado del contacto de la segmentación por mensaje

Esto es lo primero que se decide y casi nadie lo hace: una cosa es a quién se puede escribir y otra qué se le dice.

Define primero los estados, que son excluyentes entre sí:

- **Enviable**: consentimiento demostrable, email válido, sin baja ni queja.
- **En cuarentena**: rebotes blandos repetidos, direcciones de rol (info@, ventas@) o contactos sin interacción conocida desde hace más de un año.
- **Excluido siempre**: bajas, quejas por spam, rebotes duros, competidores, direcciones internas y, si lo pide el usuario, clientes actuales en campañas de captación.

Todos los segmentos de mensaje se construyen después, dentro del grupo enviable. Si mezclas los dos niveles, acabas con un segmento llamado "inactivos de industria" que nadie sabe si es un problema de mensaje o de entregabilidad.

### Paso 3. Los tres ejes, en este orden

Propón los segmentos cruzando como mucho tres ejes:

- **Quién es** (firmografía): sector, tamaño, país, tipo de cuenta, cargo o área del contacto.
- **Qué ha hecho** (actividad): clics recientes, visitas a páginas clave, descargas, formularios, compras o renovaciones.
- **De dónde viene** (origen): canal de captación, campaña, evento, importación manual, lista comprada.

El orden importa. La actividad manda sobre la firmografía cuando el objetivo es conseguir respuesta a corto plazo: alguien de una empresa pequeña que hizo clic la semana pasada vale más hoy que un perfil perfecto que lleva ocho meses callado. La firmografía manda cuando se construye una oferta o un lanzamiento para un tipo de cuenta concreto.

Para la actividad usa clics, visitas, respuestas, formularios o compras. No uses aperturas: la protección de privacidad del correo falsea ese dato, y un segmento de "no abren" construido con aperturas mete dentro a gente que sí lee.

Define las ventanas de recencia según el ciclo de venta que te hayan dado, no en abstracto. Punto de partida: activo si hay interacción en los últimos 90 días, tibio entre 90 y 180, dormido por encima de 180. Si la venta dura un año, esas ventanas se estiran y hay que decirlo.

### Paso 4. Regla de corte: cuándo un segmento merece existir

Un segmento solo se crea si cumple las cuatro:

1. **Cambia el mensaje.** Si a dos segmentos les escribirías lo mismo, es un solo segmento.
2. **Tiene tamaño.** Por debajo de unos cientos de contactos, o de un 5% de la base enviable, no sostiene una campaña propia ni permite leer resultados. Agrúpalo o conviértelo en una lista de trabajo manual para ventas.
3. **Se puede escribir con los campos que hay.** Un segmento que depende de un dato que no está en el export es una petición de enriquecimiento, no un segmento.
4. **Alguien lo va a usar.** Si no hay campaña ni flujo previsto, sobra.

Entre cinco y ocho segmentos activos es un buen objetivo para la mayoría de bases. Veinte segmentos es una estantería bonita que nadie mantiene.

### Paso 5. Escribe la regla, no la idea

Cada segmento se entrega como filtro ejecutable: campo, operador, valores, unidos con Y/O y con sus exclusiones.

Ejemplo del formato: `estado = enviable Y sector IN (software, servicios TI) Y empleados >= 50 Y último clic <= 90 días Y NOT tipo_cuenta = cliente`.

Comprueba tres cosas antes de dar por buena una regla:

- **Solapamiento.** Recorre los segmentos por parejas y di cuáles pueden contener al mismo contacto. Si se solapan, fija la prioridad: qué segmento gana cuando alguien cae en dos.
- **El resto.** Siempre hay contactos que no caen en ningún segmento. Cuéntalos, mira qué tienen en común y di qué se hace con ellos. Si el resto es la mitad de la base, la segmentación está mal planteada.
- **Dependencias de la herramienta.** Indica qué campos hacen falta y cuáles habría que crear, y di que el usuario compruebe cómo se calculan las condiciones de fecha y si la lista se actualiza sola.

### Paso 6. Un mensaje por segmento

Para cada segmento define el mensaje en cuatro líneas, sin redactar la campaña: problema de partida en las palabras de esa gente, ángulo y oferta con un motivo para ahora, llamada a la acción y siguiente paso, y frecuencia de envío.

Dos avisos que ahorran disgustos: los segmentos dormidos no se reactivan con la oferta de siempre, se reactivan con un email corto que pregunte si quiere seguir recibiendo correos, y quien no responda a esa secuencia sale de la base. Y a los clientes actuales no se les manda la campaña de captación.

### Paso 7. Prioriza y deja un plan de mantenimiento

Ordena los segmentos por lo que pueden mover en los próximos tres meses y por lo que cuesta montarlos. Lo primero suele ser lo que ya está caliente, no lo más grande.

Cierra con el mantenimiento: qué listas se actualizan solas y cuáles hay que revisar a mano, cada cuánto se recalcula la recencia, qué campo hay que empezar a rellenar desde hoy para segmentar mejor dentro de seis meses, y qué se mide por segmento (clics, respuestas, bajas, quejas y conversiones), nunca aperturas.

## Qué entregas

1. **Resumen en cinco líneas**: tamaño de la base, cuántos contactos son enviables, cuántos segmentos propones, qué eje manda y cuál es el mayor problema de datos.
2. **Tabla de campos**: campo, porcentaje de relleno, valores distintos, si está normalizado y veredicto (eje, filtro secundario, normalizar, descartar).
3. **Estados del contacto**: regla de enviable, cuarentena y excluido, con el recuento de cada uno.
4. **Tabla de segmentos**: nombre, para qué sirve, regla de filtro completa, tamaño estimado, prioridad y qué pasa si alguien cae en dos.
5. **Mensaje por segmento**: problema, ángulo y oferta, llamada a la acción y frecuencia.
6. **El resto**: cuántos contactos quedan fuera, qué tienen en común y qué se hace con ellos.
7. **Qué falta en los datos**: campos a crear, a normalizar o a enriquecer, ordenados por lo que desbloquean.
8. **Plan de mantenimiento y medición**.
9. **Supuestos y pendiente de verificar**, cada uno con su motivo en una línea.

## Reglas

- No inventes cifras de la base. Todo tamaño de segmento sale de contar filas del export; si no tienes el fichero, escribe "[estimación]" y explica de dónde sale.
- No des por cierto un campo porque exista la columna. Un campo medio vacío o con valores sin normalizar se marca como tal antes de usarlo.
- Marca con "[supuesto]" cualquier regla que dependa de algo que el usuario no te ha dicho, como la duración del ciclo de venta o qué cuenta como cliente.
- No uses aperturas de email para definir actividad ni para medir un segmento.
- No describas menús, pantallas ni límites concretos de HubSpot, ActiveCampaign ni ninguna otra herramienta. Explica la lógica del filtro y di qué debe comprobar el usuario.
- No propongas segmentos basados en datos sensibles ni en inferencias sobre personas que no se puedan justificar con lo que el contacto hizo o declaró.
- No segmentes contactos sin consentimiento demostrable para convertirlos en destinatarios de campañas.
- No prometas tasas de apertura, de clic, de conversión ni mejoras porcentuales por segmentar.
- No entregues un segmento sin su regla escrita campo a campo. Una idea no se puede montar.
