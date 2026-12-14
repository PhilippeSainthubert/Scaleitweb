---
name: calentar-dominio-y-buzones
description: Construye el plan de calentamiento de dominios y buzones nuevos para email en frío B2B a partir del número de buzones, la fecha de arranque y el volumen diario que se quiere alcanzar. Comprueba antes si la configuración y la lista están listas, monta el calendario semana a semana con el volumen por buzón, la mezcla entre conversaciones reales, calentamiento automático y primeros envíos en frío, y fija las señales que deciden si se avanza, se mantiene o se retrocede. Úsala cuando pidan cómo calentar un dominio para email en frío, un calendario de calentamiento de buzones, cuántos emails enviar la primera semana con un dominio nuevo, cuándo se puede empezar la campaña o un plan de rampa para dominios de outbound.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/calentar-dominio-y-buzones
---

# Plan de calentamiento de dominio y buzones nuevos

Esta skill entrega un calendario de calentamiento semana a semana, con volumen, mezcla de envíos y señales de control, y la fecha realista en la que la campaña puede empezar a pleno ritmo. No configura DNS ni herramientas, no escribe los emails y no garantiza que los mensajes lleguen a la bandeja de entrada.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de planificar:

**Obligatorio**

1. Número de dominios y de buzones nuevos, y cuántos buzones hay en cada dominio.
2. Fecha en la que se crearon o se crearán los buzones, y fecha en la que se quiere lanzar la campaña.
3. Volumen diario objetivo por buzón cuando esté calentado. Que lo dé el usuario, a partir de la documentación de su proveedor de correo y de su herramienta de envío, o de su propio criterio.
4. Estado de la autenticación de cada dominio: SPF, DKIM y DMARC configurados o no, y si alguien lo ha comprobado.
5. Lista de la campaña: tamaño, de dónde sale y si los emails se han verificado.

**Opcional y útil**

- Si usa una herramienta de calentamiento automático y cuál.
- Contactos reales con los que se puede conversar desde los buzones nuevos (compañeros, clientes, proveedores, colaboradores).
- Panel de reputación disponible para el dominio y tests de colocación en bandeja, si los hace.
- Secuencia prevista: número de emails y días entre ellos.
- Festivos o vacaciones dentro del periodo.

Si falta el volumen objetivo por buzón, no lo inventes: monta la rampa en porcentajes del objetivo y deja las cifras como pendientes. Si la autenticación no está configurada o nadie la ha comprobado, el plan empieza con esa tarea en la semana 0 y el reloj del calentamiento no arranca hasta que esté resuelta.

## Proceso

### Paso 1. Comprobar que se puede empezar

Antes del calendario, revisa tres bloqueos:

- **Autenticación**: sin SPF, DKIM y DMARC correctos, calentar es tiempo perdido. Pide al usuario que lo verifique en su proveedor o con una herramienta de comprobación de DNS y que te pegue el resultado.
- **Dominio de envío**: si el plan usa el dominio principal de la empresa para el frío, avísalo como riesgo alto. Un problema de reputación ahí afecta también al correo de clientes, facturas y equipo.
- **Lista**: si los emails no están verificados, la verificación va antes del primer envío en frío. Los rebotes de una lista sin limpiar destrozan en días lo que el calentamiento construye en semanas.

Si algún bloqueo sigue abierto, dilo en la primera línea del resultado.

### Paso 2. Calcular si el plazo da

Cuenta las semanas entre la fecha en que el buzón empieza a calentar y la fecha de lanzamiento. Compara con las semanas que el usuario quiere dedicar al calentamiento. Si no da ninguna cifra, usa como criterio de la skill el mínimo que sale de la rampa del paso 3: al menos cinco semanas hasta llegar al volumen objetivo (en torno al 10, 20, 40, 80 y 100 %), más si alguna semana no se puede subir, y dilo como criterio, no como regla de ninguna plataforma.

Calcula la capacidad total en régimen estable: buzones por volumen objetivo por buzón. Si hay secuencia, compara con los envíos diarios que necesita la campaña contando todos los seguimientos, no solo los primeros toques. Si no cabe, hay tres salidas: más buzones, más plazo o menos volumen. Nunca propongas acortar la rampa ni subir el volumen por buzón por encima del objetivo del usuario para llegar a la fecha.

Las semanas de festivos o vacaciones no cuentan como semanas de subida.

### Paso 3. Montar la rampa de volumen

Como criterio de la skill:

- Semana 1: solo conversaciones reales y calentamiento automático, sin frío, con un volumen bajo, en torno a una décima parte del objetivo por buzón.
- A partir de ahí, cada semana sube como máximo el doble de la anterior, y solo si las señales del paso 5 están en verde.
- Días laborables con volumen normal; fines de semana muy por debajo o sin envíos.
- Escalona los buzones si son muchos: que no arranquen todos el mismo día facilita ver qué buzón falla.

La rampa es un máximo, no una obligación. Si una semana no se cumple la condición para subir, esa semana se repite.

### Paso 4. Decidir la mezcla de envíos

Para cada semana reparte el volumen diario del buzón en tres partes:

- **Conversaciones reales**: emails a personas que conocen al remitente y contestan. Pesan más al principio. Si el usuario no tiene contactos para esto, dilo como debilidad del plan.
- **Calentamiento automático**: si usa una herramienta, indica qué parte del volumen diario cubre. Recomienda mantenerla activa, a menor volumen, cuando empiece el frío, salvo que su herramienta diga otra cosa.
- **Frío**: entra cuando se cumplen las condiciones, empieza con una parte pequeña y con el segmento más seguro (emails verificados, mejor encaje con el ICP, texto sin enlaces ni imágenes) y va ganando peso cada semana.

Error típico: cargar muchos contactos nuevos al día en la primera semana de frío. Los seguimientos de los días siguientes se suman al volumen y la rampa se rompe sin que nadie lo decida.

### Paso 5. Fijar las señales y sus umbrales

Para cada semana define qué mirar y qué decide. Como criterio de la skill, salvo que el usuario dé los suyos:

| Señal | Dónde se mira | Verde, sube | Ámbar, mantén | Rojo, retrocede |
|---|---|---|---|---|
| Rebote duro | Herramienta de envío | Por debajo del 1 % | Entre 1 y 2 % | Más del 2 %: para el frío y limpia la lista |
| Quejas de spam | Panel de reputación y herramienta | Ninguna | Una aislada | Varias o en aumento: para el frío |
| Colocación en bandeja | Test de colocación o buzones de prueba propios | Mayoría en principal | Parte en promociones o spam | Mayoría en spam en algún proveedor |
| Respuesta a conversaciones reales | Bandeja del buzón | Llegan y se contestan | Algunas no llegan | Contactos conocidos dicen que les llega a spam |
| Reputación del dominio | Panel de reputación del proveedor, si existe | Estable o mejorando | Sin datos | Empeora de una semana a otra |

Que el usuario compruebe en la documentación de su proveedor qué umbrales publica y, si son más estrictos, que mande el suyo. Si no hay panel de reputación ni tests, dilo: el plan se apoya solo en rebotes, quejas y respuestas, y la decisión es menos fiable.

Si un buzón entra en rojo, se para ese buzón, no todos, y se revisa qué cambió esa semana: lista nueva, texto nuevo, enlace nuevo o salto de volumen.

### Paso 6. Fecha de lanzamiento y plan de mantenimiento

Con la rampa, indica la primera semana en que la campaña puede ir al volumen objetivo, y compárala con la fecha que quería el usuario. Si no coinciden, dilo claro y da la fecha realista.

Añade qué se sigue mirando cuando la campaña ya está en marcha, con qué frecuencia y cuántos buzones de reserva conviene tener calentando para sustituir a uno que haya que parar.

## Qué entregas

1. **Veredicto** en tres líneas: si se puede empezar ya o qué lo bloquea; fecha realista de lanzamiento frente a la pedida; capacidad diaria en régimen estable frente a la necesaria.
2. **Bloqueos previos**: tarea, responsable sugerido y semana en que debe estar resuelta.
3. **Calendario semanal**: tabla con semana, fechas, envíos diarios máximos por buzón, de ellos conversaciones reales, calentamiento automático y frío, contactos nuevos al día, segmento que entra y condición para pasar a la semana siguiente.
4. **Tabla de señales** con umbrales y acción en cada color.
5. **Escalonado de buzones**, si son más de unos pocos: qué buzón arranca qué día.
6. **Mantenimiento** tras el lanzamiento: qué mirar, cada cuánto y reserva de buzones.
7. **Supuestos y pendiente de verificar**, uno por línea.

Veredicto y bloqueos en menos de una pantalla; el resto, tablas sin texto de relleno.

## Reglas

- No inventes límites de envío, umbrales oficiales ni plazos de ninguna plataforma. Si no vienen del usuario o de documentación que te pase, son criterio de la skill y se marcan así.
- No nombres menús ni pantallas de herramientas concretas como si los conocieras: describe lo que el usuario tiene que mirar o exportar.
- No prometas entrega en bandeja principal ni un número de días tras el cual un dominio "ya está caliente".
- No propongas acortar el calentamiento, comprar listas, enviar a emails sin verificar ni cambiar de dominio para seguir escribiendo a una lista que ha dado problemas.
- No escondas un plazo imposible en el calendario: va en la primera línea.
- Marca con "[supuesto]" lo que no viene de datos del usuario y con "[criterio de la skill]" los umbrales y porcentajes propios de esta skill.
