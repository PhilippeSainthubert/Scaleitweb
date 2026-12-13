---
name: calculadora-roi-interactiva
description: Diseña una calculadora de ROI o de ahorro para la web de una empresa B2B a partir de los datos económicos del producto, el pricing y los casos de clientes. Decide qué variables pide al visitante y cuáles fija la empresa, escribe la fórmula con sus límites, redacta los textos de cada pantalla y define qué resultado se ve gratis, qué se entrega a cambio del email y cómo llega el lead al CRM con sus respuestas. Úsala cuando pidan crear una calculadora de ROI para captar leads, una calculadora de ahorro para la web, un lead magnet interactivo, una herramienta de cálculo para la landing o cómo convertir el caso económico del producto en un activo de captación.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/calculadora-roi-interactiva
---

# Calculadora de ROI como activo de captación

Esta skill entrega la especificación completa de una calculadora para la web: variables, fórmula, textos, mecánica de captación y medición, lista para que un desarrollador o una herramienta sin código la monte. No programa la calculadora ni calcula el ROI de un prospecto concreto en una propuesta.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de diseñar:

1. Qué vende la empresa, a quién y qué cambia en el cliente cuando lo compra, en dos o tres frases.
2. El mecanismo económico: de dónde sale el ahorro o el ingreso (horas que desaparecen, proveedores que se sustituyen, conversión que sube, errores que se evitan).
3. Pricing: planes, de qué depende el precio (usuarios, volumen, módulos) y si se puede mostrar en público.
4. Casos de clientes con cifras de antes y después, indicando cuáles se pueden citar y cuáles son internos.
5. Dónde vivirá la calculadora (landing propia, página de precios, artículo) y qué se quiere conseguir: leads, demos o cualificar a quien ya llega.

Opcional y muy útil: la hoja de cálculo con la que ventas ya hace casos económicos, el CRM que se usa, el tráfico mensual de la página destino y las objeciones de precio más repetidas.

Si falta el punto 2, no diseñes: sin mecanismo no hay calculadora, hay un número decorativo. Si faltan casos de clientes, sigue, pero todas las constantes de mejora pasan a ser supuestos marcados y la calculadora debe mostrar rangos, no una cifra única.

## Proceso

### Paso 1. Decidir si la calculadora tiene sentido

Comprueba tres condiciones antes de diseñar nada:

- El beneficio se puede expresar en euros o en horas con datos que el visitante conoce de memoria o encuentra en cinco minutos. Si para responder necesita pedir datos a otro departamento, abandonará.
- La empresa tiene al menos una base para la mejora prometida: casos propios, una prueba piloto o una referencia externa con fuente.
- El resultado cambia de forma relevante según el perfil. Si a todos les sale lo mismo, basta con una frase en la landing.

Si falla alguna, dilo en la primera línea del resultado y propón la alternativa (un caso de éxito, una tabla de escenarios fija, una auditoría gratuita).

### Paso 2. Separar variables del visitante y constantes de la empresa

Lista todos los datos que intervienen en el cálculo y clasifica cada uno:

- **Variable del visitante**: lo sabe él y cambia entre empresas (personas en el equipo, volumen mensual, coste por hora aproximado, ticket medio).
- **Constante de la empresa**: lo fija la empresa con sus datos (porcentaje de mejora, tiempo de implantación, precio del plan que corresponde).
- **Valor por defecto editable**: una constante que el visitante puede ajustar si la conoce mejor (coste por hora medio del perfil, por ejemplo).

Reglas para las variables:

- Entre tres y cinco. Cada variable añadida es un motivo más para abandonar. Si hay más candidatas, quédate con las que más mueven el resultado.
- Cada una con unidad, rango permitido, valor por defecto razonable y un texto de ayuda de una línea que diga dónde se encuentra el dato.
- Usa tramos o deslizadores cuando el visitante solo conoce el orden de magnitud; campo numérico cuando lo sabe exacto.

Para las constantes, documenta el origen de cada una: caso de cliente citable, dato interno, referencia con fuente o supuesto. Usa el valor conservador de lo que muestren los casos, no la media ni el mejor cliente.

### Paso 3. Escribir la fórmula con sus límites

Escribe la fórmula completa con nombres claros y luego tradúcela a lenguaje llano. Aplica estos criterios:

- Separa ahorro de caja y capacidad liberada. Las horas liberadas solo son ahorro si desaparece un coste; si no, se muestran como horas recuperadas, sin convertirlas en euros sumados al retorno.
- El ingreso incremental se valora en margen, no en facturación. Si la empresa no puede estimar el margen típico de sus clientes, muestra el ingreso y dilo.
- Resta el coste del producto. Si el precio no es público, usa el tramo del plan que corresponde al perfil introducido o muestra el beneficio bruto y explica que falta restar la inversión.
- Pon topes. El ahorro nunca supera el coste actual del proceso; la mejora no pasa del valor alto documentado. Define qué ocurre con entradas extremas: mensaje de "revisa este dato" o recorte al máximo del rango.
- Si hay periodo de implantación, el primer año no tiene beneficio completo. Refléjalo o dilo.

Prueba la fórmula con tres perfiles: el cliente más pequeño que tiene sentido, el típico y el más grande. Si el pequeño sale con retorno negativo, la calculadora debe decirlo o redirigirle a otra opción. Si el grande sale con un ROI que nadie se creería, revisa constantes y topes.

### Paso 4. Diseñar el resultado

Decide qué ve el visitante y en qué orden:

- Una cifra principal: la que más le importa al comprador típico (ahorro anual, horas al mes, mes de retorno). Una sola.
- Mostrada como rango (conservador y base) cuando las constantes son supuestos o vienen de pocos casos.
- Dos o tres cifras secundarias y una línea que explique de dónde sale el resultado.
- Una nota de supuestos visible, no escondida en letra pequeña: qué constantes se han usado y que es una estimación, no una garantía.

### Paso 5. Elegir la mecánica de captación

Elige uno de estos modelos y justifica la elección:

- **Resultado abierto, informe a cambio del email**: la cifra principal se ve sin dar datos; el desglose, los escenarios y un PDF se envían por email. Es la opción por defecto: el visitante ve el valor antes de pagar con sus datos.
- **Resultado tras el formulario**: solo si el tráfico es muy cualificado y el resultado es lo bastante valioso. Avisa del riesgo: más abandono y emails falsos.
- **Sin captura, con CTA a demo**: cuando la calculadora apoya una página de precios y el objetivo es reforzar la decisión, no generar contactos.

Para el formulario, pide el mínimo: email corporativo y, como mucho, nombre y empresa. La cualificación ya la ha dado el visitante en la calculadora: define qué respuestas se guardan en el CRM como propiedades del lead y qué umbral lo convierte en prioritario para ventas (por ejemplo, volumen por encima del plan de entrada). Escribe también qué ve tras el envío, qué email recibe y si le contacta ventas.

### Paso 6. Redactar los textos y la medición

Escribe el copy de cada pantalla: titular de la calculadora (con el resultado que promete, no "calcula tu ROI"), subtítulo, etiqueta y ayuda de cada campo, texto del botón, mensajes de error, bloque de resultado, nota de supuestos, texto del formulario y página o mensaje de gracias.

Define los eventos de medición: inicio de la calculadora, cada paso completado, resultado mostrado, formulario enviado. Así se ve en qué campo se abandona. Los nombres exactos los decide quien implemente, según su herramienta de analítica.

## Qué entregas

1. **Veredicto** en tres líneas: si la calculadora tiene sentido, cifra principal elegida y mecánica de captación.
2. **Tabla de variables**: variable, tipo (visitante, constante, editable), unidad, rango, valor por defecto, origen o texto de ayuda.
3. **Fórmula**: versión con nombres de variables, versión en lenguaje llano y topes.
4. **Prueba con tres perfiles**: perfil, entradas, resultado, comentario.
5. **Textos de pantalla**, en orden de aparición.
6. **Mecánica de captación**: modelo elegido, campos del formulario, propiedades que van al CRM, regla de prioridad y siguiente paso.
7. **Eventos de medición**: evento, cuándo se dispara, qué pregunta responde.
8. **Supuestos y pendientes**: constantes sin respaldo y lo que hay que validar antes de publicar.

## Reglas

- No inventes porcentajes de mejora, precios ni resultados de clientes. Lo que no venga en los datos es un supuesto marcado como tal en la tabla de variables.
- No uses el mejor caso de cliente como constante. El valor por defecto es el conservador.
- No prometas el resultado: el texto del resultado dice que es una estimación con los supuestos indicados.
- No cites casos internos o no autorizados en los textos públicos.
- No escondas un resultado negativo para perfiles pequeños. Si la calculadora no les sale a cuenta, que lo diga y ofrezca otra vía.
- Marca con "supuesto" cada constante sin respaldo y con "comprobar" cualquier detalle que dependa de la herramienta donde se monte.
- Antes de entregar, comprueba que alguien de finanzas del cliente podría rehacer el cálculo con la nota de supuestos.
