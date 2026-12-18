---
name: pagina-precios-legible-por-ia
description: Reescribe la página de precios y planes de una empresa B2B para que ChatGPT, Perplexity, Gemini y los AI Overviews citen las tarifas correctas en vez de estimarlas o sacarlas de fuentes viejas. Hace inventario de los hechos de precio, detecta contradicciones con otras fuentes, escribe cada plan en frases autocontenidas con cifra, unidad, impuestos y periodo, pasa la comparativa a texto y tabla HTML, y prepara el schema de oferta coherente con lo visible. Úsala cuando pidan que la IA muestre bien sus precios, que ChatGPT dice precios equivocados, hacer la página de precios legible para asistentes, preparar los planes para GEO o añadir schema de oferta a la tarifa.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/pagina-precios-legible-por-ia
---

# Página de precios legible por asistentes

Esta skill entrega el texto de la página de precios reescrito para que un modelo pueda extraer cada tarifa sin adivinar, la tabla comparativa en texto, el bloque de schema de oferta y la lista de fuentes externas que contradicen la tarifa. No decide cuánto cobrar ni cómo empaquetar los planes, y no escribe el copy de venta de la página: trabaja sobre precios ya decididos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. La tarifa vigente: planes, precio, moneda, unidad de cobro (por usuario, por empresa, por volumen), periodo (mes, año) y si incluye IVA.
2. Las condiciones que cambian el precio: descuento anual, coste de alta, mínimos, permanencia, qué pasa al superar un límite.
3. El texto actual de la página de precios, copiado tal cual, o su HTML. Si la página tiene un selector mensual o anual, el texto de las dos vistas.
4. Si el precio no se publica (plan a medida o "contactar"), de qué depende y si hay un mínimo o un rango que la empresa acepte decir en público.

Opcional y muy útil:

- Lo que responden hoy los asistentes cuando se les pregunta por el precio (capturas o texto copiado).
- Otras fuentes donde aparece el precio: fichas en comparadores, artículos propios antiguos, PDFs comerciales, notas de prensa.
- La fecha desde la que rige la tarifa.

Si falta la tarifa vigente, no empieces: sin ella solo puedes reorganizar lo que ya está mal. Si faltan las condiciones, trabaja y deja cada hueco marcado como "pendiente: dato de la empresa". Si no puedes consultar los asistentes ni la web, dilo al principio y marca como "pendiente de verificar" todo lo que dependa de ello.

## Proceso

### Paso 1. Inventario de hechos de precio

Convierte la tarifa en una lista de hechos atómicos, uno por línea: "Plan Equipo: 12 euros por usuario al mes, facturación anual, IVA no incluido". Cada hecho tiene cifra, moneda, unidad, periodo e impuestos. Si uno de los cinco falta, el modelo lo rellenará por su cuenta: márcalo.

Errores típicos que hay que cazar aquí:

- Precio sin unidad ("desde 49") o sin periodo.
- Precio anual expresado como mensual sin decirlo ("29 al mes" que solo vale pagando el año).
- "Ilimitado" cuando hay un uso razonable o un tope en el contrato.
- Plan a medida sin ninguna información, que es justo el hueco que los modelos llenan con estimaciones de terceros.

### Paso 2. Qué dicen hoy los asistentes y de dónde lo sacan

Si el usuario te ha pasado respuestas de asistentes, compáralas hecho a hecho con el inventario y clasifica cada diferencia:

- Precio antiguo: suele venir de una página propia vieja, un PDF o un comparador sin actualizar.
- Precio inventado o redondeado: suele indicar que la página no da la cifra en texto legible o que no hay cifra.
- Unidad o periodo cambiado: suele venir de una tabla ambigua o del selector mensual y anual.
- Plan que no existe o con otro nombre: nombres internos, cambios de nombre sin redirigir.

Si la respuesta cita una fuente, apúntala. Si no la cita, no la supongas: escribe "origen desconocido".

### Paso 3. Contradicciones entre fuentes

Cruza el inventario con las otras fuentes que te hayan dado. Para cada contradicción indica dónde está, qué dice y qué debería decir. No elijas tú cuál es la cifra buena si la tarifa y el contrato no coinciden: ponlo como primer aviso de la entrega. Una página de precios perfecta no corrige un comparador que sigue mostrando la tarifa del año pasado; esas correcciones van en una lista aparte, ordenadas por lo visible que sea la fuente.

### Paso 4. Texto que se entiende solo

Reescribe la página con estas reglas:

- Un párrafo de resumen al principio, en texto: cuántos planes hay, el precio de entrada y el del plan superior, moneda, impuestos y periodo. Es el bloque que un asistente puede copiar entero.
- Cada plan abre con una frase autocontenida con sujeto explícito: "El plan Equipo de [Empresa] cuesta 12 euros por usuario al mes con facturación anual, IVA no incluido". Nada de "este plan" ni "lo mismo que el anterior".
- Si hay pago mensual y anual, los dos precios aparecen escritos, no solo el que muestra el selector por defecto. Pide al usuario que compruebe si la vista no visible está en el HTML o solo se carga al pulsar.
- Los límites con número: usuarios, proyectos, volumen, y qué ocurre al superarlos.
- Los planes sin precio público dicen de qué depende el precio y, si la empresa lo acepta, el mínimo o el rango ("a partir de"). Si no se publica nada, una frase que lo diga claro: así el modelo puede repetir que el precio es a medida en lugar de inventar una cifra.
- Una línea con la fecha de vigencia: "Precios vigentes desde [fecha]".
- Las cifras van en texto, nunca solo dentro de imágenes, iconos o gráficos.

### Paso 5. Comparativa en texto plano

Pasa la comparativa de planes a una tabla HTML real con valores, no con checks: "5 usuarios", "hasta 10.000 contactos", "no incluido". Debajo, dos o tres frases que resuman la diferencia clave entre planes contiguos ("La diferencia entre Equipo y Empresa es ..."). Si la tabla tiene más de quince filas, separa las que cambian el precio o el plan elegido de las demás; las segundas pueden ir plegadas, siempre que estén en el HTML.

Si la empresa quiere una comparativa con competidores, no la metas aquí salvo que la pidan: necesita fuentes fechadas de cada precio ajeno.

### Paso 6. Preguntas de precio

Escribe entre cuatro y ocho preguntas con respuesta directa en la primera frase: si incluye IVA, si hay permanencia, si hay coste de alta, qué pasa al superar el límite, si se puede cambiar de plan, cómo se calcula el plan a medida. Solo las que tengan respuesta en los datos; las demás, a pendientes.

### Paso 7. Schema de oferta

Prepara un bloque JSON-LD con `Product` o `Service` y una `Offer` por plan con precio público: `price`, `priceCurrency` y, cuando haga falta, `priceSpecification` de tipo `UnitPriceSpecification` con `unitText`, `billingDuration` y `valueAddedTaxIncluded`. Pide al usuario que valide las propiedades en schema.org y en un validador antes de publicar.

Reglas del schema: cada valor tiene que coincidir con lo que pone el texto visible; los planes sin precio público no llevan `price` inventado; no añadas reseñas ni valoraciones que no estén en la página. Avisa de que el schema ayuda a que el dato sea inequívoco, pero no garantiza que ningún asistente lo use.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Avisos**: contradicciones entre tarifa, contrato y página, y datos que faltan para publicar.
2. **Inventario de hechos**: tabla con columnas Plan, Precio, Moneda, Unidad, Periodo, IVA, Límites, Estado (completo / falta dato).
3. **Diagnóstico de asistentes** (si hubo datos): tabla con Asistente, Qué dice, Qué es correcto, Tipo de error, Origen probable.
4. **Texto de la página**: resumen inicial, bloque por plan, tabla comparativa con sus frases de resumen y preguntas de precio, listo para pegar.
5. **Schema de oferta**: bloque JSON-LD.
6. **Fuentes externas a corregir**: tabla con Fuente, Qué dice, Qué debería decir, Prioridad (alta, media, baja).
7. **Pendiente de verificar**.

## Reglas

- No inventes precios, descuentos, días de prueba, permanencias ni límites. Lo que no está en los datos va como "pendiente: dato de la empresa".
- No conviertas monedas ni calcules precios anuales o con IVA si el usuario no te ha dado la regla; si haces una cuenta, enseña la fórmula.
- No presentes como hecho por qué un asistente dice algo: es una hipótesis y se escribe como tal ("origen probable").
- No prometas que los asistentes vayan a citar la nueva tarifa ni en qué plazo.
- No pongas en el schema nada que no esté en el texto visible.
- Marca toda suposición con "supuesto:" delante, para que el usuario la confirme o la borre.
