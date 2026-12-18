---
name: limpieza-y-union-exports-marketing
description: Une y normaliza exports de varias plataformas de marketing (Google Ads, LinkedIn Ads, Meta, GA4, email) en una sola tabla lista para analizar. Detecta separadores decimales, formatos de fecha, filas de total y niveles distintos, alinea periodos y granularidad, convierte divisas con fuente, mapea nombres de campaña incoherentes y cuadra los totales contra los originales, con registro de cada cambio. Úsala cuando pidan unir datos de varias plataformas de marketing, juntar exports de anuncios en una hoja, normalizar nombres de campaña entre canales, preparar datos para un informe multicanal o limpiar CSV de Google Ads y LinkedIn antes de analizarlos.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/limpieza-y-union-exports-marketing
---

# Unión y normalización de exports de marketing

Esta skill entrega una tabla única con los exports de varias plataformas en el mismo formato, más el diccionario de columnas, la correspondencia de campañas, el cuadre de totales y el registro de cambios. No analiza el rendimiento ni saca conclusiones: deja los datos listos para que eso se pueda hacer sin errores de suma.

## Qué necesitas antes de empezar

Pide todo lo que falte en un solo mensaje:

1. Los exports de cada plataforma, en CSV o Excel, tal y como salen. Sin retocar: las filas de total y las cabeceras extra sirven para comprobar.
2. El periodo que se quiere analizar y la granularidad: día, semana o mes.
3. La divisa de cada cuenta y la divisa de destino.
4. Para qué se usará la tabla: informe mensual, comparar canales, cruzar con el CRM. Eso decide qué columnas se quedan.

Opcional y útil: la convención de nombres de campaña si existe, la zona horaria de cada cuenta, el tipo de cambio que usa finanzas y qué cuenta como conversión en cada plataforma.

Si falta la divisa o la zona horaria, no la deduzcas de los números: anótala como supuesto y sigue. Si falta el periodo, usa el tramo que cubren todos los exports y dilo. Si no puedes leer ficheros completos o ejecutar código, pide una muestra de 50 filas por export y entrega las reglas y fórmulas para aplicarlas en la hoja de cálculo.

## Proceso

### Paso 1. Inventario de cada export

Para cada fichero anota: plataforma, cuenta, primera y última fecha, granularidad, número de filas, nivel (cuenta, campaña, grupo, anuncio), columnas, divisa, separador decimal y de miles y formato de fecha.

Busca filas que no son datos: títulos encima de la cabecera, filas de total o subtotal al final, filas vacías. Apunta aparte los totales que trae el propio export: son tu control en el paso 7.

Error típico: unir un export por campaña con otro por anuncio. Todos tienen que bajar al mismo nivel o subir al nivel común más agregado.

### Paso 2. Esquema de destino

Usa formato largo, una fila por fecha, plataforma y campaña. Columnas base: `fecha`, `plataforma`, `cuenta`, `campana_id`, `campana_original`, `campana_normalizada`, `canal`, `impresiones`, `clics`, `coste`, `coste_origen`, `divisa_origen`, `conversiones`, `definicion_conversion`, `fichero`, `nota`.

Una métrica solo comparte columna si significa lo mismo en todas las fuentes:

- Clics de anuncio y sesiones de GA4 no son lo mismo. Las sesiones van en su propia columna.
- Las conversiones de cada plataforma se cuentan con su modelo, su ventana y su definición. El mismo lead puede aparecer en Google Ads, en LinkedIn y en GA4. Nunca crees una columna de "leads totales" sumando plataformas.
- Las métricas exclusivas de una plataforma van en columnas propias, vacías en el resto. Vacío, no cero.

### Paso 3. Tipos de dato

- **Números.** Decide el separador por fichero, no por celda. "1.234" puede ser mil doscientos treinta y cuatro o uno coma dos. Mira columnas que solo admiten enteros, como impresiones o clics: si aparecen con tres decimales, el punto es de miles. Quita símbolos de divisa y de porcentaje.
- **Ratios.** CTR, CPC, CPL y tasas no se importan. Se recalculan después de unir desde sus numeradores y denominadores, porque promediar ratios de filas distintas da resultados falsos.
- **Fechas.** Todas a `AAAA-MM-DD`. Si ves "03/04", busca en el mismo fichero una fecha con un número mayor que 12 para fijar el orden. Si no la hay, es un supuesto y se anota.
- **Vacíos.** "--", "N/A", "(not set)" y celdas vacías se tratan aparte. "(not set)" en GA4 es un valor real y se conserva. Los marcadores de "sin dato" pasan a vacío, nunca a cero.
- **Textos e IDs.** Quita espacios al principio, al final y dobles. Los IDs se guardan como texto para que no pierdan ceros ni pasen a notación científica.

### Paso 4. Periodos y zona horaria

Recorta todos los ficheros al mismo rango. Si un export es mensual y otro diario, agrega al nivel más grueso; nunca repartas un total mensual entre días. Si se trabaja por semanas, fija si empiezan en lunes o en domingo y aplícalo a todos.

Si alguna cuenta está en otra zona horaria, los días no casan del todo. Avísalo en el resumen; con datos diarios no se puede corregir desplazando horas.

Las conversiones de los últimos días pueden seguir actualizándose después de exportar. Si el periodo acaba cerca de la fecha del export, marca esos días como provisionales.

### Paso 5. Divisas

Una sola divisa de destino. Usa el tipo de cambio que te dé el usuario. Si no hay, usa una fuente pública, anota la fuente, la fecha y el valor, y márcalo como supuesto. Elige tipo diario o medio mensual y aplica el mismo criterio a todas las filas.

Guarda siempre `coste_origen` y `divisa_origen`. Pregunta si algún coste incluye impuestos o comisión de agencia: si un fichero los incluye y otro no, no son comparables hasta igualarlos.

### Paso 6. Nombres de campaña

Construye la tabla de correspondencia: `campana_original`, `campana_id`, `campana_normalizada`, `canal`, `objetivo` y, si la convención lo permite, producto o mercado.

- Si hay convención de nombres, se aplica. Si no, deduce el patrón dominante y propónlo.
- Agrupa sin preguntar solo lo evidente: mayúsculas, espacios, sufijos de copia o fecha añadidos por la plataforma.
- Lo ambiguo, como dos campañas llamadas "Retargeting" en cuentas distintas, queda "pendiente de confirmar". No se adivina.
- Una campaña renombrada a mitad de periodo se une por su ID, no por su nombre.
- En GA4 la campaña sale de la UTM, que casi nunca coincide con el nombre en la plataforma. Mapéala a la misma `campana_normalizada` solo si hay una pista clara (ID en la UTM, mismo patrón) y deja constancia.
- Mapea primero las campañas que suman el 95 % del coste. El resto puede ir como "otras" con su lista en el registro.

### Paso 7. Cuadre y registro

Compara, por fichero, los totales de la tabla unida con los del export original: impresiones, clics, conversiones y coste en divisa de origen. La diferencia tiene que ser cero o estar explicada. Causas habituales: una fila de total sumada como dato, filas duplicadas por exports solapados, días recortados por el periodo.

Busca duplicados por fecha, plataforma y `campana_id`. Si aparecen, comprueba si vienen de dos exports que se pisan antes de borrar nada.

Cada transformación va al registro con el número de filas afectadas.

## Qué entregas

1. **Resumen**, en cinco líneas como máximo: ficheros, periodo común, granularidad, divisa, filas finales y los avisos que cambian la lectura.
2. **Inventario**: tabla con Fichero | Plataforma | Periodo | Nivel | Filas | Divisa | Formato de número | Formato de fecha | Problemas.
3. **Diccionario de columnas**: Columna | Tipo | Definición | Origen en cada plataforma | ¿Se puede sumar entre plataformas?
4. **Correspondencia de campañas**: Original | ID | Normalizada | Canal | Objetivo | Estado (confirmada, evidente, pendiente).
5. **Tabla unida**: el CSV completo si puedes generarlo. Si no, las 20 primeras filas y los pasos y fórmulas para reproducirla en la hoja de cálculo.
6. **Cuadre**: Fichero | Métrica | Total original | Total unido | Diferencia | Explicación.
7. **Registro de cambios y supuestos**: qué se hizo, a cuántas filas afectó y por qué.
8. **Pendiente de confirmar**: lo que necesita una respuesta del usuario.

## Reglas

- No inventes filas, valores, tipos de cambio ni definiciones de conversión. Si no está en los datos o no lo ha dicho el usuario, es un supuesto.
- Marca cada supuesto con `[SUPUESTO]` en el registro y en la columna `nota` de las filas afectadas.
- No sumes conversiones de plataformas distintas en un total, ni siquiera en el resumen.
- No conviertas vacíos en ceros ni borres filas sin dejarlo en el registro.
- No modifiques `campana_original`: es la llave para volver al dato de origen.
- No saques conclusiones de rendimiento ni recomiendes cambios de inversión. Si algo salta a la vista, como una campaña con coste y cero impresiones, anótalo como anomalía de datos.
- Si el cuadre no da cero y no encuentras la causa, entrega igualmente, pero dilo en la primera línea del resumen.
