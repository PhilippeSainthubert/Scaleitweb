---
name: cualificacion-lead-formulario
description: Decide qué preguntas de cualificación lleva un formulario B2B de captación a partir del perfil de cliente ideal y de los leads que ventas descartó. Clasifica cada criterio en pedir en el formulario, inferir del email, el dominio o la fuente, o mover a la página de gracias, al email o a la llamada, escribe las preguntas con sus opciones de respuesta y monta el scoring que sale de ellas. Úsala cuando pidan qué preguntas poner en un formulario para cualificar leads, cómo filtrar leads malos sin perder volumen, qué campos de cualificación pedir en el formulario de demo o cómo puntuar los leads según lo que responden.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/cualificacion-lead-formulario
---

# Preguntas de cualificación sin perder leads

Esta skill entrega el reparto de los criterios de cualificación entre formulario, datos inferidos y después del envío, con las preguntas escritas y una tabla de puntuación. No rediseña la maquetación ni los textos generales del formulario, y no promete cuántos leads vas a ganar o perder.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El formulario actual: lista de campos en orden, con cuáles son obligatorios y las opciones de los desplegables. Vale HTML, captura o texto.
2. El perfil de cliente ideal: sector, tamaño, cargo que compra, geografía y cualquier criterio que haga que un cliente encaje o no.
3. Qué pasa tras el envío: quién contacta, en cuánto tiempo y con qué capacidad (leads que el equipo puede atender por semana).
4. Volumen aproximado: envíos al mes y cuántos acaban en reunión u oportunidad.

Opcional y muy útil:

- Export de leads descartados por ventas con el motivo de descarte, o al menos los motivos más frecuentes.
- Export de leads que sí se convirtieron, para comparar.
- Qué datos tiene ya el CRM o la herramienta de enriquecimiento sin preguntar (dominio, empresa, tamaño, fuente, UTM).

Si falta el perfil de cliente ideal, no inventes uno: pide al usuario tres clientes buenos y tres malos y saca de ahí los criterios provisionales, marcados como hipótesis. Si faltan los descartes, trabaja con lo que diga el usuario sobre por qué se pierden los leads y avisa de que el reparto se apoya en opinión, no en datos.

## Proceso

### Paso 1. Fija el objetivo del formulario

Antes de mirar campos, decide en qué dirección se mueve todo:

- Si ventas atiende todo lo que llega y le falta volumen, el formulario debe dejar pasar y cualificar después. Menos preguntas, más inferencia.
- Si ventas está saturado o pierde tiempo con leads que no encajan, el formulario puede filtrar más, y conviene enrutar en vez de rechazar: los que no encajan van a un recurso o a un flujo automático, no a la nada.

Si el usuario no lo sabe, compáralo con su capacidad: envíos semanales frente a leads que el equipo puede atender bien. Dilo en una línea al principio del resultado.

### Paso 2. Saca los criterios que de verdad separan

Lista los criterios del perfil de cliente ideal y crúzalos con los descartes. Para cada motivo de descarte frecuente, pregunta qué dato lo habría detectado antes:

- "Empresa demasiado pequeña": tamaño.
- "Estudiante" o "busca empleo": tipo de contacto, se ve en el email y en el mensaje.
- "No tiene presupuesto" o "solo mira": urgencia o momento de compra.
- "Fuera de zona": país.
- "Ya es cliente o es proveedor": relación con la empresa.

Quédate con los criterios que explican la mayoría de descartes. Si un criterio del perfil de cliente ideal no aparece nunca como motivo de descarte, probablemente no necesita estar en el formulario. Error típico: preguntar todo lo que figura en el perfil de cliente ideal, aunque no separe a nadie.

### Paso 3. Decide para cada criterio: pedir, inferir o mover

Para cada criterio aplica estas preguntas, en este orden:

1. ¿Se puede deducir sin preguntar? Del dominio del email (empresa, a veces tamaño y sector mediante enriquecimiento), del email gratuito frente al corporativo, de la página o la campaña de origen, del país de la IP o del prefijo telefónico. Si sí, se infiere. Marca la fiabilidad: el dominio identifica la empresa casi siempre; el tamaño o el sector enriquecidos pueden estar desactualizados o vacíos.
2. ¿Hace falta para decidir qué pasa en las primeras 24 horas (quién contacta, si se contacta, con qué prioridad)? Si no, se mueve: a la página de gracias como pregunta opcional, al email de confirmación o a la llamada.
3. ¿Lo puede responder el visitante en segundos y sin miedo? El tamaño en tramos, sí. El presupuesto exacto, no: produce respuestas falsas o abandonos. Si el dato es sensible pero necesario, pregúntalo de forma indirecta (momento de compra, solución actual) o muévelo a la llamada.

Lo que pasa las tres preguntas se pide en el formulario. Como orientación, más de tres preguntas de cualificación en un formulario de contacto o demo suele ser señal de que alguna debería ir después. Justifica cada excepción.

### Paso 4. Escribe las preguntas

Para cada pregunta que se queda:

- Formulada como la diría una persona: "¿Cuántas personas trabajan en tu empresa?", no "Tamaño de la organización".
- Opciones cerradas en tramos que coincidan con los cortes del perfil de cliente ideal. Si el corte está en 50 empleados, un tramo tiene que terminar en 50.
- Siempre una salida honesta ("Todavía no lo sé", "Otro"), para que nadie tenga que mentir para enviar.
- Una línea de ayuda solo si la pregunta puede parecer intrusiva, diciendo para qué se usa: "Para pasarte con la persona que lleva empresas de tu tamaño".
- Sin texto libre obligatorio. El campo abierto, opcional y al final.

Para lo que se mueve, escribe dónde va y cómo se pregunta allí (página de gracias, email o guion de llamada).

### Paso 5. Monta el scoring

Construye una puntuación sencilla con los datos pedidos e inferidos:

- Separa encaje (quién es: tamaño, sector, cargo, país) de intención (qué pide: demo frente a recurso, urgencia, página de origen).
- Puntos por respuesta, con pocos niveles. Si hay descartes reales, que pesen más los criterios que más descartes explican, y dilo. Si no los hay, marca todos los pesos como provisionales.
- Criterios excluyentes aparte: lo que descarta por sí solo (competidor, estudiante, fuera de zona) no suma puntos negativos, enruta directamente.
- Tres tramos de salida con acción concreta: contacto prioritario, contacto normal o nurturing automático. Indica qué hace cada lead que cae en cada uno.
- Qué hacer cuando falta un dato inferido: el lead no puede caer al tramo bajo solo porque el enriquecimiento no encontró su empresa. Ese lead se trata como tramo medio hasta que alguien lo revise.

Si tienes leads convertidos y descartados, aplica el scoring a ellos y cuenta cuántos de cada grupo caen en cada tramo. Si muchos convertidos caen abajo o muchos descartados arriba, ajusta pesos antes de entregar.

### Paso 6. Revisa el impacto

Antes de cerrar, comprueba:

- Qué reglas del CRM (asignación, enrutamiento, informes) dependen de un campo que deja de pedirse, y de dónde sale ese dato a partir de ahora.
- Qué se pierde si el enriquecimiento falla.
- Cómo medir el cambio: envíos, porcentaje de cada tramo y, sobre todo, leads que llegan a oportunidad, antes y después. Comparar solo por número de leads engaña.

## Qué entregas

1. **Veredicto**, en tres líneas: objetivo del formulario (dejar pasar o filtrar), cuántas preguntas de cualificación quedan y el cambio con más peso.
2. **Tabla de criterios** con columnas: criterio, motivo de descarte que detecta, decisión (pedir, inferir, mover), fuente o lugar, fiabilidad, motivo.
3. **Preguntas del formulario**: cada una con su texto, opciones, ayuda si la lleva y si es obligatoria.
4. **Preguntas después del envío**: dónde va cada una y cómo se formula.
5. **Scoring**: tabla con dato, respuesta, puntos; lista de criterios excluyentes; tramos con su umbral y su acción; regla para datos que faltan.
6. **Validación**, si había datos: cuántos leads históricos caen en cada tramo por grupo.
7. **Impacto y medición**: reglas del CRM afectadas y qué mirar a las cuatro u ocho semanas.
8. **Supuestos**: todo lo que es hipótesis.

## Reglas

- No inventes motivos de descarte, tasas de conversión ni volúmenes. Si no hay datos, dilo y trabaja con criterio declarado.
- No afirmes qué datos devuelve una herramienta de enriquecimiento concreta. Di qué dato hace falta y que el usuario compruebe si su herramienta lo da.
- No prometas más leads ni mejor calidad. Describe qué fricción se quita y qué filtro se añade.
- Marca como "(supuesto)" cada peso, umbral o tramo que no salga de los datos del usuario.
- No conviertas un criterio excluyente en una pregunta que el visitante pueda esquivar mintiendo sin que nadie lo note: si importa mucho, combina la pregunta con un dato inferido.
- No metas en el formulario preguntas sobre datos personales sensibles ni pidas consentimientos nuevos sin decir que lo revise quien lleve protección de datos.
