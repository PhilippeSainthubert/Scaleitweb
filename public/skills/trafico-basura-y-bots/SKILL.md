---
name: trafico-basura-y-bots
description: Revisa un export de GA4 y separa el tráfico que no son personas o no son clientes potenciales, es decir bots que se escapan del filtro automático, spam de referencia, hostnames ajenos, tráfico interno del equipo y de la agencia, y visitas de herramientas como monitores, rastreadores o escáneres de enlaces. Cuantifica cuántas sesiones y eventos clave mueve cada grupo y devuelve las exclusiones, los filtros de datos y las correcciones a aplicar, en orden y con su riesgo. Úsala cuando pidan quitar tráfico spam de GA4, filtrar bots en Google Analytics, excluir el tráfico interno, limpiar referencias falsas o saber por qué hay sesiones raras que no convierten.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/trafico-basura-y-bots
---

# Filtrado de tráfico basura y bots

Esta skill entrega un diagnóstico del tráfico que ensucia una propiedad de GA4 y la lista de exclusiones, filtros y correcciones para quitarlo. No configura nada en la cuenta ni reescribe datos ya recogidos: dice qué hacer, dónde y con qué condición.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de GA4 de al menos 30 días, mejor 90, con estas columnas: origen, medio, nombre de host, página de destino, país, ciudad, dispositivo, navegador, sesiones, sesiones con interacción, tiempo medio de interacción por sesión y eventos clave. Si el informe no admite tantas dimensiones a la vez, que mande dos o tres exports con origen y medio como columna común.
2. Tus dominios y subdominios legítimos, incluidos los de pruebas y preproducción.
3. Las IP fijas de oficina, de la agencia y de quien desarrolle la web, si las tienen.

Opcional y muy útil: herramientas que visitan la web por su cuenta (monitores de disponibilidad, rastreadores SEO, pruebas automáticas, plataformas de email), filtros de datos que ya existan en la propiedad y qué cuenta como lead.

Si falta el hostname, dilo al principio: sin él no puedes separar el tráfico que ni siquiera ocurre en tu web. Si faltan las IP, trabaja con las señales del export y deja el tráfico interno como "pendiente de confirmar". Si solo hay origen, medio y sesiones, entrega un diagnóstico parcial y nombra las columnas que habrían cambiado la conclusión.

## Proceso

### Paso 1. Línea base

Antes de marcar nada, saca la foto: sesiones totales, sesiones con interacción, eventos clave y el peso de los diez primeros pares origen/medio. Todo lo que propongas después se medirá contra esta tabla.

Ten presente que GA4 ya excluye por su cuenta el tráfico de bots y arañas conocidos, sin opción de desactivarlo ni de ver cuánto quitó ([documentación de Google](https://support.google.com/analytics/answer/9888366)). Lo que encuentres en el export es lo que se escapó de ese filtro, no todo el tráfico automatizado que llegó.

### Paso 2. Hostname: lo que no pasa en tu web

Filtra por nombre de host y compara con la lista de dominios del usuario.

- Hostname de preproducción, `localhost` o una IP: es vuestro entorno de pruebas enviando datos a la propiedad real. Se corrige en el origen, con otra propiedad o sin etiqueta en ese entorno.
- Hostname de un dominio que no es vuestro: alguien envía datos con vuestro ID, por error (una plantilla copiada) o por spam. Exclúyelo en los informes con una condición que solo deje pasar vuestros hosts.
- Hostname de una herramienta legítima (traductor, caché, plataforma de pago): decide caso a caso y no lo excluyas sin preguntar.

Error típico: excluir un subdominio propio que el usuario olvidó listar. Si el host tiene eventos clave, no lo marques como basura sin confirmación.

### Paso 3. Spam de referencia

Revisa las filas con medio `referral`. Es spam cuando se juntan al menos dos de estas señales:

- Un dominio que no enlaza a nadie de forma creíble: nombres que anuncian un servicio, palabras como "seo", "traffic", "buttons", o dominios con texto promocional.
- Casi cero interacción: tasa de interacción muy baja y tiempo medio cercano a cero.
- Página de destino `(not set)`, la home siempre, o una URL que no existe.
- Ningún evento clave en todo el periodo.

Una referencia con poca interacción no es spam por eso: un agregador real también puede traer visitas malas. Marca la confianza (alta, media, baja) y explica qué señales tiene cada fila.

### Paso 4. Bots que se escapan

Busca grupos de sesiones, no sesiones sueltas, con un patrón que ninguna persona repite: misma ciudad, mismo navegador y misma resolución o dispositivo; ciudades que son sedes conocidas de centros de datos; picos en días concretos sin campaña que los explique; directo a la home con tiempo de interacción cero.

Umbral para proponer acción: el grupo pesa al menos un 1 % de las sesiones o distorsiona una métrica que alguien mira (tasa de conversión de una landing, tráfico de un país objetivo). Por debajo, documéntalo y no hagas nada.

Si el bot tiene eventos clave, sospecha primero del formulario: puede haber leads falsos también en el CRM. Señálalo como hallazgo aparte.

### Paso 5. Tráfico interno

Cruza las IP con lo que haya. Sin IP, las señales son: tráfico concentrado en la ciudad de la oficina, en horario laboral, que entra directo a páginas internas o de administración, o con sesiones muy largas en el entorno de gestión.

El tráfico interno se define en GA4 por reglas de IP en el flujo de datos web, que añaden el parámetro `traffic_type` a los eventos, y luego un filtro de datos lo excluye ([documentación de Google](https://support.google.com/analytics/answer/10104470)). Problemas típicos:

- IP dinámicas o teletrabajo: la regla de IP no basta. Propón marcar `traffic_type` desde la etiqueta, por ejemplo con una cookie que el equipo activa una vez.
- La agencia y los desarrolladores también son internos.
- Quien trabaja con la web en modo de depuración entra en el filtro de tráfico de desarrolladores, que es otro distinto.

### Paso 6. Herramientas

Pregunta y busca las visitas que generan vuestras propias herramientas: monitores de disponibilidad, rastreadores que ejecutan JavaScript, pruebas de velocidad, grabadores de sesión en modo prueba y escáneres de seguridad del correo que abren los enlaces de los emails antes que la persona. Estos últimos inflan el tráfico de email con sesiones de cero segundos justo tras cada envío.

Las referencias de pasarelas de pago, reservas de reunión o el propio dominio no son basura: son atribución rota. Van a la lista de referencias no deseadas del flujo de datos, que hace que GA4 no muestre ese dominio como origen ([documentación de Google](https://support.google.com/analytics/answer/10327750)).

### Paso 7. Elegir el tratamiento

Para cada hallazgo elige uno, del más reversible al menos:

- **Exclusión en informes y exploraciones** (segmento o condición de filtro en informes y exploraciones): no borra nada y sirve para el histórico. Es lo primero siempre.
- **Lista de referencias no deseadas**: para herramientas por las que pasa el usuario.
- **Filtro de datos**: los datos excluidos no se procesan nunca y no afecta al histórico ([documentación de Google](https://support.google.com/analytics/answer/10108813)). Recomienda crearlo en estado de prueba, comparar una o dos semanas y activarlo después. Hay un número máximo de filtros por propiedad: que el usuario lo compruebe antes de proponer uno por caso.
- **Corrección en el origen**: preproducción, formularios atacados, escáneres de correo.

Nunca recomiendes activar un filtro de datos sobre un grupo con confianza media o baja.

## Qué entregas

1. **Resumen**, en cinco líneas: porcentaje de sesiones sospechosas por tipo, eventos clave afectados y las tres acciones prioritarias.
2. **Tabla de hallazgos**: grupo (condición que lo define), tipo (hostname, spam, bot, interno, herramienta), sesiones, % del total, eventos clave, señales que lo delatan, confianza y tratamiento.
3. **Acciones a aplicar**, en orden: acción, dónde se hace, condición exacta, estado inicial (prueba o activo) y riesgo de excluir tráfico real.
4. **Antes y después estimado**: sesiones, tasa de interacción y tasa de conversión con y sin los grupos de confianza alta. Marcado como estimación.
5. **Pendiente de verificar**: IP sin confirmar, hosts dudosos, herramientas sin identificar.

## Reglas

- No inventes IP, dominios de spam ni herramientas que no estén en los datos o que el usuario no haya nombrado.
- No des por bot un grupo con una sola señal. Escribe siempre qué señales tiene.
- Marca como "suposición" cualquier atribución de una causa que no se ve en el export, como un escáner de correo o un monitor.
- No prometas que los datos pasados se limpian: se excluyen en los informes, no se borran ni se recuperan.
- No recomiendes un filtro de datos activo sin pasar antes por prueba.
- No menciones límites, nombres de menú ni opciones de GA4 que no puedas comprobar: describe la acción y pide al usuario que la ubique en su propiedad.
- Si un grupo tiene eventos clave, no lo excluyas sin confirmación del usuario.
