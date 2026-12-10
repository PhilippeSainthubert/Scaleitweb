---
name: tam-sam-som-mercado-espanol
description: Estima el tamaño de mercado de una empresa B2B en España en tres niveles, TAM, SAM y SOM, contando cuentas reales desde fuentes públicas de empresas por sector y tamaño y multiplicándolas por un valor anual por cuenta sacado de sus propios clientes. Cada cifra sale con su fuente, sus supuestos escritos y un rango bajo, base y alto, más un análisis de sensibilidad que dice qué supuesto mueve más el resultado. Úsala cuando pidan calcular el TAM SAM SOM, dimensionar el mercado, saber cuántas empresas hay en su mercado objetivo, preparar la slide de mercado para inversores o un plan de negocio, o comprobar si un segmento es lo bastante grande para atacarlo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/tam-sam-som-mercado-espanol
---

# Dimensionar el mercado TAM SAM SOM

Esta skill entrega una estimación del mercado total, accesible y alcanzable en España, construida desde abajo (cuentas por valor) y con cada supuesto a la vista. No hace estudios de mercado con encuestas ni da una cifra única que parezca exacta: da rangos defendibles.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Qué vende la empresa, a quién y con qué modelo de ingresos (suscripción, proyecto, uso).
2. Los criterios del ICP: sectores (mejor con su código CNAE si lo tienen), tamaño por empleados o facturación, geografía y cualquier requisito técnico o regulatorio.
3. Valor anual por cliente: ingreso medio de los clientes actuales, idealmente por tramo de tamaño. Si no hay clientes, el precio de lista y cuánto compraría una cuenta típica.
4. Capacidad comercial: cuántas personas venden o prospectan, y las tasas reales de su embudo (de cuenta contactada a cliente) si las tienen.
5. Horizonte del SOM: por defecto, tres años.

Opcional y muy útil: export de clientes con sector y tamaño, número de competidores directos y su cartera aproximada, recuentos que el usuario haya sacado de algún directorio de empresas o de una herramienta de prospección.

Si no tienes acceso a la web, dilo al principio y pide al usuario los recuentos de empresas por sector y tamaño de la fuente que use. Si falta el valor por cliente, no lo inventes: calcula el mercado en número de cuentas y deja el valor en euros como pendiente, o usa el precio de lista marcado como supuesto de confianza baja.

## Proceso

### Paso 1. Fija la unidad y la fórmula

Todo el cálculo es: número de cuentas × valor anual por cuenta. Decide antes de contar:

- La unidad de compra: empresa (CIF), grupo empresarial o centro de trabajo. Un software que se contrata por sede no se cuenta igual que una consultoría que contrata la matriz.
- La unidad de valor: euros al año que esa cuenta gastaría en lo que vendes, no su facturación ni su presupuesto total de marketing o de TI.

Descarta el método de arriba abajo (cifra de un informe global multiplicada por un porcentaje para España) como cálculo principal. Úsalo como mucho para contrastar, y di de qué informe sale y de qué año.

### Paso 2. Cuenta el universo (TAM)

El TAM son todas las empresas en España que tienen el problema que resuelves, las sirvas o no hoy.

- Traduce cada sector del ICP a códigos de actividad. Un sector de negocio ("logística") suele abarcar varios códigos, y un código puede mezclar empresas que no son tu cliente. Escribe la tabla de correspondencia.
- Busca recuentos por actividad y tramo de asalariados en fuentes públicas, como el Directorio Central de Empresas (DIRCE) del INE, estadísticas de asociaciones sectoriales o registros oficiales del sector. Anota fuente, año de referencia y desglose exacto que usaste. Comprueba qué cruces ofrece de verdad cada fuente: no supongas que existe un desglose sin verlo.
- Filtra por tamaño. Una gran parte de las empresas españolas no tiene asalariados; si tu producto no sirve a autónomos ni a microempresas, sácalas primero, porque inflan el TAM más que ningún otro error.
- Si solo hay recuentos por empleados y tu ICP se define por facturación, haz la conversión con un supuesto explícito y márcala.

Errores típicos: sumar códigos que se solapan, contar establecimientos como empresas, y meter empresas de un grupo como cuentas independientes cuando compra la matriz.

### Paso 3. Asigna valor por cuenta

- Usa el ingreso anual real de tus clientes por tramo de tamaño. La mediana es más honesta que la media si hay un par de clientes muy grandes.
- Si el valor varía mucho por tramo, calcula cada tramo por separado y suma. Un valor medio único aplicado a todo el universo sobrestima cuando hay muchas cuentas pequeñas.
- Si no hay clientes, usa el precio de lista para una configuración típica y marca el supuesto con confianza baja.

TAM en euros = suma por tramo de (cuentas del tramo × valor anual del tramo).

### Paso 4. Recorta a lo que puedes servir (SAM)

El SAM es la parte del TAM que tu oferta actual puede atender y tu canal puede alcanzar. Aplica los filtros uno a uno y deja el porcentaje que quita cada uno:

- Geografía que cubres de verdad (si la venta o la implantación es presencial, no es toda España).
- Requisitos del producto: integraciones, idioma, normativa, volumen mínimo.
- Tecnología o madurez necesaria (por ejemplo, que ya usen cierto tipo de sistema).
- Exclusiones: competidores, empresas públicas si no licitas, filiales que compran desde fuera.

Cada filtro necesita una fuente o un supuesto con su porcentaje. Si un porcentaje sale de tu cartera ("el 40% de nuestros leads usa X"), dilo y avisa del sesgo: tu cartera no es una muestra del mercado.

### Paso 5. Estima lo alcanzable (SOM)

Calcula el SOM por dos caminos y quédate con el menor:

- Por capacidad: cuentas que tu equipo puede trabajar al año × tasa de conversión real a cliente × años del horizonte, menos la pérdida de clientes esperada. Es el límite que pone tu operación.
- Por cuota: qué parte del SAM es razonable ganar frente a los competidores que ya están, según cuántos hay y qué cartera tienen. Es el límite que pone el mercado.

Si los dos caminos difieren en más del doble, explícalo: normalmente o la capacidad comercial está sobrestimada o la cuota supuesta es optimista. Nunca pongas el SOM como un porcentaje redondo del SAM sin justificarlo ("con el 1% del mercado ya...").

### Paso 6. Rangos y sensibilidad

- Da a cada supuesto un valor bajo, base y alto, y di de dónde sale cada uno.
- Calcula TAM, SAM y SOM en los tres escenarios.
- Haz la sensibilidad: mueve cada supuesto de su valor bajo a su valor alto dejando el resto en base y ordena los supuestos por cuánto cambian el SOM. Los dos o tres primeros son los que hay que verificar antes de usar la cifra.

### Paso 7. Comprobaciones de coherencia

- ¿El SOM en clientes es compatible con lo que la empresa ha ganado hasta ahora? Si exige multiplicar por diez el ritmo de cierre sin más equipo, no es alcanzable.
- ¿El TAM en euros es creíble frente a lo que factura en España el mayor competidor conocido? Si un solo competidor factura más que tu TAM, algo está mal contado.
- ¿Algún nivel es mayor que el anterior? Si el SAM supera al TAM, hay un error de unidades.

## Qué entregas

1. **Resumen**, en cinco líneas: TAM, SAM y SOM en cuentas y en euros al año, con su rango bajo y alto, y el supuesto que más mueve el resultado.
2. **Tabla del embudo de mercado**: Nivel | Criterio aplicado | Nº de cuentas | Fuente y año | Valor anual por cuenta | Mercado en €/año.
3. **Tabla de correspondencia sector y códigos de actividad**: Sector del ICP | Códigos incluidos | Códigos excluidos y por qué.
4. **Tabla de supuestos**: ID | Supuesto | Bajo | Base | Alto | Origen (dato, cartera propia, supuesto) | Confianza (alta, media, baja).
5. **Cálculo del SOM por los dos caminos**, con la cifra elegida y por qué.
6. **Sensibilidad**: los supuestos ordenados por impacto en el SOM, con la variación que produce cada uno.
7. **Comprobaciones de coherencia** y su resultado.
8. **Pendiente de verificar**: qué dato concreto confirmaría o cambiaría cada supuesto crítico y dónde buscarlo.

Redondea las cifras finales a dos cifras significativas. Más precisión sugiere una exactitud que el cálculo no tiene.

## Reglas

- No inventes recuentos de empresas, tamaños de mercado, cuotas ni precios de competidores. Si no tienes el dato, el hueco se queda como pendiente o como supuesto marcado.
- Toda cifra lleva al lado su origen: fuente con año, dato del usuario o supuesto con su ID.
- Distingue en el texto lo que es dato y lo que es supuesto. Los supuestos se escriben como tales: "suponemos que...".
- No mezcles años de referencia sin decirlo, ni euros de facturación del cliente con euros de gasto en tu categoría.
- No presentes el SOM como previsión de ventas ni como objetivo comprometido: es un techo razonable bajo los supuestos dados.
- Si el SAM resulta demasiado pequeño para el negocio que plantea el usuario, dilo con claridad aunque no sea lo que quería oír.
