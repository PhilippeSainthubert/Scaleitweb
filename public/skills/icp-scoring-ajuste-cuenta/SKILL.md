---
name: icp-scoring-ajuste-cuenta
description: Convierte un listado de empresas con sus datos firmográficos en un scoring de ajuste al ICP, puntuando cada cuenta por sector, tamaño, tecnología y geografía, y la reparte en tramos A, B y C con la acción comercial de cada tramo. Define los criterios observables, reparte los pesos con la evidencia de los clientes ya cerrados, puntúa con una rúbrica fija, calcula la fiabilidad de cada fila según los datos que faltan y comprueba el corte contra los clientes actuales antes de darlo por bueno. Úsala cuando pidan puntuar cuentas según el ICP, calcular el encaje de una lista de empresas, priorizar el export de empresas del CRM, clasificar cuentas en A, B y C o decidir a qué cuentas dedicar esfuerzo comercial.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/icp-scoring-ajuste-cuenta
---

# Scoring de ajuste al ICP para cuentas

Esta skill entrega la rúbrica de puntuación, el fichero de cuentas puntuadas con su tramo y su fiabilidad, la distribución por tramo y la acción recomendada para cada uno. No busca cuentas nuevas, no enriquece datos que no estén en el fichero y no puntúa el interés ni el comportamiento de los contactos: mide encaje, no intención.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El fichero de cuentas**, en CSV o pegado: una fila por empresa, con el nombre y el dominio y las columnas firmográficas que tenga (sector, plantilla, facturación, país, provincia, tecnología, año de fundación, tipo de cliente).
2. **El ICP escrito**: a quién vendéis, qué caracteriza a un buen cliente y qué descarta a una empresa de entrada.
3. **Clientes ganados y operaciones perdidas** de los últimos 12 a 24 meses, con sector, tamaño, país e importe. Es lo que permite repartir pesos con evidencia en lugar de con opinión.
4. **Capacidad**: cuántas cuentas puede trabajar el equipo a la semana y con cuántos comerciales.
5. **Qué se hace hoy** con una cuenta buena y con una regular, para que la acción por tramo encaje con el proceso que ya existe.

Opcional y muy útil: el estado de cada cuenta en el CRM (cliente, oportunidad abierta, perdida, nunca tocada), el motivo de pérdida cuando exista, la lista de competidores, partners y proveedores, y el importe medio por segmento.

Si no hay ICP escrito, reconstruye uno mínimo a partir de los clientes ganados, márcalo como provisional en toda la entrega y avisa de que el scoring hereda esa incertidumbre. Si no hay histórico de cierres, puntúa igual con los criterios declarados por el usuario, pero marca los pesos como hipótesis y no presentes el resultado como un modelo validado.

## Proceso

### Paso 1. Audita el fichero antes de puntuar nada

Cuenta las filas y, para cada columna, calcula el porcentaje de filas con valor. Esa cobertura decide qué puede pesar:

- **Cobertura por encima del 80%**: el criterio puede llevar peso completo.
- **Entre el 50% y el 80%**: puede entrar, pero el peso se reparte y la falta de dato tiene que verse en la fiabilidad de la fila.
- **Por debajo del 50%**: no entra en el scoring. Pasa a la cola de enriquecimiento.

Revisa además la normalización: dominios con www o con subdominio, el mismo sector escrito de cinco formas, plantillas en texto ("50-200") mezcladas con números, países en ISO y en castellano. Normaliza antes de contar, o la cobertura real será peor de lo que parece. Si el mismo dominio aparece varias veces, deduplica y quédate con la fila más completa.

Error típico: dar por bueno el campo de sector del CRM. Casi siempre lo rellenó quien creó el registro, a mano y sin criterio. Si ves más de un 20% de valores sueltos que aparecen una sola vez, el campo está sucio y hay que agruparlo antes de usarlo.

### Paso 2. Traduce el ICP a criterios observables

Un criterio solo sirve si se puede leer en una columna del fichero. Clasifica cada rasgo del ICP:

- **Observable en el fichero**: sector, plantilla, país, tecnología detectada, antigüedad.
- **Observable con una comprobación manual**: modelo de negocio, si tiene un departamento concreto, si vende a empresas o a consumidor final. Va al scoring solo si alguien lo va a mirar de verdad.
- **No observable**: presupuesto, urgencia, insatisfacción con su proveedor actual. Eso no es encaje, es intención, y no entra aquí.

Quédate con **cuatro a seis criterios**. Con más, los pesos se diluyen y dos cuentas muy distintas acaban con la misma nota. Separa aparte los **descartes duros**: lo que saca a una cuenta de la lista pase lo que pase (país fuera de cobertura, competidor, partner, tamaño por debajo del mínimo viable, sector excluido). Un descarte no es un cero, es una salida.

### Paso 3. Reparte los pesos con lo que haya

Los pesos suman 100 y salen, por este orden de preferencia:

1. **Evidencia de cierre**: para cada valor de cada criterio, compara su tasa de cierre con la tasa media. Un criterio cuyos valores no separan nada no merece peso, por mucho que esté en el ICP.
2. **Importe o permanencia**: si un segmento cierra igual pero vale el doble, eso justifica peso.
3. **Criterio declarado**: lo que dice el usuario, marcado como hipótesis.

Regla dura: un valor con **menos de 10 cuentas y menos de 3 cierres** detrás no es evidencia. Dilo y usa el criterio declarado para ese caso.

Reparte en pocos pesos y gruesos, del estilo 35 / 25 / 20 / 20. Los decimales dan una precisión que los datos no tienen.

### Paso 4. Escribe la rúbrica antes de tocar el fichero

Para cada criterio, define los niveles con su valor literal, no con adjetivos. El sector no se puntúa "alto", se puntúa listando qué valores del campo valen 3, cuáles 2, cuáles 1 y cuáles 0. Lo mismo con los tramos de plantilla y con las listas de países.

Los tramos de tamaño se cortan por comportamiento de compra (dónde aparece un responsable dedicado, dónde entra un comité), no por números redondos.

Define qué pasa con el dato ausente: **nunca puntúa como 0**. Un cero dice "no encaja" y un hueco dice "no sé". Trátalo como no puntuado y descuenta ese peso del denominador.

La nota final de la cuenta es la suma ponderada normalizada sobre el peso realmente disponible, en una escala de 0 a 100, con un segundo número al lado: la **fiabilidad**, que es el porcentaje del peso total cubierto con datos reales.

### Paso 5. Corta los tramos y compruébalos contra tus clientes

Primero ordena todas las cuentas por nota y mira la distribución. Luego aplica dos criterios a la vez:

- **Capacidad**: el tramo A no puede ser más grande que lo que el equipo puede trabajar bien en las próximas 8 a 12 semanas. Si A sale con 400 cuentas y se abren 30 a la semana, A es demasiado ancho.
- **Comprobación contra el histórico**: puntúa con la misma rúbrica a tus clientes ganados. Si **menos de 7 de cada 10 caen en A**, el modelo no describe a tu cliente, describe tu opinión. Mira qué criterio los está hundiendo y corrígelo antes de seguir.

Una cuenta con nota alta y **fiabilidad por debajo del 60%** no entra en A. Va a B con la etiqueta de pendiente de enriquecer, porque su nota puede caer en cuanto aparezca el dato que falta.

Si los tres tramos salen con tamaños muy parecidos, suele ser señal de que la rúbrica puntúa todo en la zona media. Revisa si los niveles de cada criterio separan de verdad.

### Paso 6. Define la acción de cada tramo

La acción tiene que caber en el proceso actual del equipo y decir quién, cuántos y cuándo. Una propuesta razonable, que debes ajustar a la capacidad del usuario:

- **Tramo A**: trabajo manual por cuenta, varios contactos del comité, mensaje específico del segmento, cupo semanal fijo y propietario asignado.
- **Tramo B**: secuencia estándar por segmento, y antes el enriquecimiento de los campos que faltan. Una parte de B sube a A cuando se completa el dato.
- **Tramo C**: nada de esfuerzo manual. Contenido, campañas de poco coste o espera. Revisión trimestral.
- **Descartes**: fuera de la lista, con el motivo escrito y marcados en el CRM para que no vuelvan a entrar el mes que viene.

Añade la **cola de enriquecimiento**: las cuentas de B con fiabilidad baja a las que solo les falta uno o dos campos para decidirse, ordenadas por cuánto puede subir su nota. Ahí es donde el enriquecimiento cambia decisiones.

### Paso 7. Deja escrito cuándo se recalibra

Fija la revisión (cada trimestre, o antes si entran 20 cierres nuevos) y qué se mira: qué porcentaje de las oportunidades nuevas venía de A, cuántas venían de C (si son muchas, el modelo se está equivocando) y qué criterio aparece una y otra vez en las cuentas que se cierran bien.

## Qué entregas

1. **Veredicto** en cinco líneas: cuentas puntuadas, cuántas en A, B y C, cuántas descartadas, fiabilidad media del fichero y si el modelo pasó la comprobación contra los clientes actuales.
2. **Auditoría del fichero**: tabla de columna, cobertura, estado de normalización y si entra en el scoring o no.
3. **Criterios y pesos**: tabla con criterio, peso, de dónde sale ese peso (evidencia o hipótesis) y el dato que lo respalda.
4. **Rúbrica**: por criterio, los niveles con sus valores literales y los puntos de cada uno.
5. **Fichero puntuado**, con estas columnas: empresa, dominio normalizado, sector, tamaño, país, tecnología, puntos por criterio, nota de 0 a 100, fiabilidad, tramo, motivo de encaje en una línea, campos que faltan, motivo de descarte y propietario.
6. **Distribución**: cuentas por tramo, nota media y fiabilidad media de cada uno.
7. **Comprobación contra el histórico**: dónde cae cada cliente ganado y qué se corrigió.
8. **Acciones por tramo**, con cupo semanal y responsable.
9. **Cola de enriquecimiento**: cuentas, campo que falta y salto posible de nota.
10. **Supuestos y pendiente de verificar**.

## Reglas

- No inventes empresas, dominios, plantillas, facturaciones ni tecnologías. Si un dato no está en el fichero, la celda queda vacía y la cuenta pierde fiabilidad.
- No deduzcas el sector ni el tamaño por el nombre de la empresa. Si no está el dato, va a comprobación.
- Marca con "[sin verificar]" todo valor que venga de un campo autodeclarado o de un enriquecimiento automático, en especial plantilla y sector.
- No presentes como evidencia un patrón con menos de 10 cuentas y 3 cierres detrás. Dilo y pasa a criterio declarado.
- No cuentes el dato ausente como un cero ni rellenes huecos con la media.
- No afirmes qué filtros, campos o límites tiene una herramienta concreta. Describe la condición y pide que se compruebe en la cuenta del usuario.
- No prometas tasas de respuesta, reuniones ni ingresos por tramo. Di qué se va a medir y cuándo habrá volumen para leerlo.
- No mezcles encaje con interés. Si el usuario quiere puntuar comportamiento, dilo y sepáralo en un segundo eje.
- Si el modelo no pasa la comprobación contra los clientes actuales, dilo en el veredicto y entrega el scoring marcado como provisional.
- Trabaja a nivel de cuenta: no incluyas datos personales de contactos en el fichero de salida.
