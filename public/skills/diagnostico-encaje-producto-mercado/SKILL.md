---
name: diagnostico-encaje-producto-mercado
description: Evalúa si un producto B2B tiene encaje producto mercado, segmento a segmento, cruzando cuatro señales con datos reales: la curva de retención, la profundidad de uso, el origen de los clientes nuevos y la encuesta de decepción ("¿cómo te sentirías si no pudieras seguir usando el producto?"). Da un veredicto por segmento con su nivel de confianza, explica las contradicciones entre señales y dice qué hacer en cada caso: escalar, arreglar la señal que falla, dejar de captar o medir más. Úsala cuando pidan saber si tienen product market fit, cómo medir el encaje producto mercado, leer los resultados de la encuesta de Sean Ellis, decidir si es momento de escalar la captación o entender en qué tipo de cliente funciona de verdad el producto.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/diagnostico-encaje-producto-mercado
---

# Diagnóstico de encaje producto mercado

Esta skill entrega un veredicto de encaje por segmento de cliente, con la evidencia de cada señal y la acción que toca. No diseña el producto, no reescribe el posicionamiento y no da un sí o un no global cuando los datos dicen cosas distintas por segmento.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

1. Qué vende la empresa, a quién, con qué modelo (suscripción mensual, contrato anual, proyecto) y desde cuándo.
2. Export de clientes con identificador, fecha de alta, fecha de baja si la hay, importe y los campos para segmentar: sector, tamaño, plan, país o caso de uso.
3. Datos de uso por cliente: frecuencia de uso, usuarios activos por cuenta o uso de las funciones clave, por mes.
4. Origen de cada cliente nuevo según el CRM: recomendación, inbound, búsqueda de marca, outbound, anuncios, partner.
5. Resultados de la encuesta de decepción, respuesta a respuesta, con el identificador del cliente para cruzarla.

Opcional y muy útil: duración del ciclo de venta y descuento concedido por oportunidad, motivos de baja, y qué cuenta la empresa como uso real del producto.

Si falta la encuesta, da el cuestionario del paso 6 para lanzarla y avanza con las otras tres señales, con confianza baja. Si faltan datos de uso, trabaja con retención y facturación y dilo. Si solo hay totales mensuales, no hay diagnóstico por segmento: dilo antes de empezar.

## Proceso

### Paso 1. Fijar definiciones

Antes de calcular nada, escribe y enseña:

- Unidad: empresa cliente, no usuario ni suscripción, salvo que el usuario lo pida.
- Qué es un cliente activo: usa el producto según su ritmo natural. Una herramienta de nóminas se usa una vez al mes; exigirle uso semanal la condena sin motivo.
- Qué es uso real: la acción que demuestra que el cliente obtiene valor (enviar una factura, cerrar un informe), no iniciar sesión.
- Segmentos a comparar: dos o tres ejes como mucho. Con más, cada celda se queda sin muestra.

### Paso 2. Limpiar y comprobar muestra

Quita cuentas internas, de prueba, gratuitas para partners y duplicados de la misma empresa. Cuenta lo descartado.

Comprueba el tamaño de cada segmento. Con menos de 20 o 30 clientes, un solo cliente mueve varios puntos: agrupa segmentos parecidos o marca el resultado como indicio, no como conclusión. Lo mismo con la encuesta: por debajo de unas 30 respuestas válidas en un segmento, el porcentaje es orientativo y pesan más las respuestas abiertas.

### Paso 3. Retención: ¿la curva se aplana?

Agrupa a los clientes por trimestre de alta y mide qué porcentaje sigue activo en cada mes de vida, siempre sobre el tamaño original del grupo.

- Curva que cae y se estabiliza en un nivel claramente por encima de cero: señal de encaje. Anota el mes en que se aplana y el nivel.
- Curva que sigue bajando sin frenar: no hay base que se quede, aunque las altas tapen el problema.
- Cohortes recientes que retienen mejor en el mismo mes de vida que las antiguas: el encaje mejora.

Con contrato anual, la señal es la tasa de renovación. Si aún no ha habido renovaciones, usa el uso como señal adelantada y dilo.

Separa clientes de ingresos: si los ingresos aguantan porque tres cuentas grandes amplían mientras se van las pequeñas, el encaje está en las grandes, no en el producto en general.

### Paso 4. Uso: ¿lo usan de verdad?

Por segmento, mira qué parte de los clientes activos hace la acción de uso real con su frecuencia natural, cuántos usuarios por cuenta y en qué funciones se concentra.

- Clientes que pagan y no usan son bajas que aún no han llegado. Cuéntalos aparte.
- Si el uso se concentra en una o dos funciones, ahí está el núcleo de valor.
- Uso que crece dentro de la cuenta (más usuarios, más volumen) es una señal fuerte en B2B.

### Paso 5. Origen: ¿te buscan o los persigues?

Reparte los clientes nuevos de los últimos dos o cuatro trimestres por origen y segmento. Recomendación, búsqueda de la marca e inbound sin campaña detrás indican demanda que llega sola. Un segmento que solo entra por outbound o anuncios, con descuentos grandes y ciclos largos, se está empujando.

Cuidado con el campo de origen del CRM: suele estar vacío, mal rellenado o con "directo" de cajón de sastre. Indica el porcentaje sin origen fiable y no saques conclusiones de un segmento donde pase de un tercio.

### Paso 6. Encuesta de decepción

La pregunta, tal cual: "¿Cómo te sentirías si mañana no pudieras seguir usando [producto]?", con cuatro respuestas: muy decepcionado, algo decepcionado, nada decepcionado, ya no lo uso. Tres preguntas abiertas: qué tipo de persona crees que se beneficiaría más, cuál es el principal beneficio que obtienes y qué mejorarías.

Al leerla:

- Cuenta solo a quien ha usado el producto de verdad y hace poco. Las respuestas de "ya no lo uso" van aparte y no entran en el porcentaje.
- Calcula el porcentaje de "muy decepcionado" por segmento, nunca solo el global.
- El 40% de "muy decepcionado" es una referencia popularizada por Sean Ellis a partir de comparar empresas, no una ley. Úsalo como orientación y da siempre el número real y la muestra.
- Lee los beneficios de los muy decepcionados con sus palabras literales: describen el perfil y la promesa que funcionan. Lo que piden los "algo decepcionados" que valoran ese mismo beneficio es lo que puede pasarlos al otro grupo.
- Responden más los clientes contentos: compara el perfil de quien responde con la base.

### Paso 7. Veredicto por segmento

Cruza las cuatro señales y asigna uno de estos veredictos:

- **Encaje**: retención que se aplana, uso real con su frecuencia natural, parte relevante de altas sin empujar y encuesta en torno a la referencia o por encima.
- **Encaje parcial**: dos o tres señales a favor. Di cuál falla.
- **Sin encaje**: retención que no se aplana y encuesta baja, aunque haya ventas.
- **Sin datos suficientes**: muestra corta o señales que faltan. No es un veredicto negativo.

Añade la confianza (alta, media, baja) según muestra y calidad de datos.

Las contradicciones son lo más útil del diagnóstico. Explícalas:

- Encuesta alta y retención cayendo: quizá el valor es real pero el producto falla después, en onboarding, precio o soporte. Mira los motivos de baja.
- Retención alta y encuesta baja: puede ser coste de cambio o contrato que retiene, no valor. Riesgo en la renovación.
- Mucho inbound y retención mala: el mensaje promete algo que el producto no cumple.

### Paso 8. Qué hacer en cada caso

- Encaje: escalar captación en ese segmento, centrar el mensaje en el beneficio literal de los muy decepcionados y medir si la retención aguanta al crecer.
- Encaje parcial: arreglar la señal que falla antes de meter presupuesto. No escales captación sobre una retención que no se aplana.
- Sin encaje: dejar de captar activamente ese segmento, atender a los clientes actuales y decidir si se reposiciona o se abandona.
- Sin datos: qué medir, cómo y en cuánto tiempo habrá muestra.

## Qué entregas

1. **Veredicto general**, en tres a cinco líneas: en qué segmento hay encaje, en cuál no y la decisión principal.
2. **Definiciones y limpieza**: unidad, activo, uso real, segmentos y filas descartadas.
3. **Tabla de señales por segmento**, con columnas: segmento, clientes (n), retención (mes en que se aplana y nivel, o "no se aplana"), uso real (% de activos), origen sin empuje (%), "muy decepcionado" (% y n de respuestas válidas), veredicto, confianza.
4. **Lectura por segmento**: un párrafo por segmento con la evidencia de cada señal.
5. **Contradicciones** y su explicación más probable, con cómo comprobarla.
6. **Perfil y promesa que funcionan**: citas literales de los muy decepcionados.
7. **Acciones por segmento**, con responsable sugerido y métrica de seguimiento.
8. **Supuestos y pendiente de verificar**.

Entre una y tres páginas. Si no hay datos para una columna, se deja "sin dato", no se estima.

## Reglas

- No inventes retención, uso ni porcentajes de encuesta. Si una cifra no sale de los datos, no aparece.
- No des un veredicto global de "hay encaje" si solo lo hay en un segmento. Di en cuál.
- No presentes el 40% como umbral exacto ni como garantía de nada.
- No confundas crecimiento de ventas con encaje: se puede vender mucho a clientes que se van.
- Marca como **[supuesto]** cada definición que no te haya dado el usuario y como **[indicio]** todo resultado con muestra corta.
- No prometas resultados de las acciones. Di qué métrica debería moverse y cuándo revisarla.
