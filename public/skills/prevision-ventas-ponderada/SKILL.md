---
name: prevision-ventas-ponderada
description: Convierte el pipeline abierto y el histórico de cierres en una previsión de ventas del trimestre con tres escenarios, bajo, base y alto. Calcula las tasas de conversión reales por etapa en lugar de usar los porcentajes por defecto del CRM, descarta las operaciones cuya fecha no cabe en el trimestre, mide el hueco respecto al objetivo y señala qué operaciones deciden el resultado y cuáles mueven la aguja si avanzan una etapa. Úsala cuando pidan un forecast de ventas trimestral, una previsión ponderada del pipeline, saber si se llega al objetivo del trimestre, preparar la revisión de forecast con dirección o decidir dónde concentrar las semanas que quedan.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/prevision-ventas-ponderada
---

# Previsión de ventas por ponderación y escenarios

Esta skill entrega la previsión de cierre del trimestre en tres escenarios, el hueco respecto al objetivo y la lista de operaciones que deciden el resultado. No limpia el pipeline, no habla con los clientes y no garantiza que el objetivo se alcance: pone un número defendible encima de la mesa y dice de dónde sale cada parte.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de oportunidades abiertas. Columnas mínimas: identificador, empresa, comercial, etapa actual, importe, fecha de cierre prevista, fecha de creación y fecha de última actividad.
2. Histórico de operaciones cerradas de los últimos 12 meses, ganadas y perdidas, con fecha de creación, fecha de cierre, importe y, si existe, la etapa máxima que alcanzaron.
3. Lista ordenada de las etapas del pipeline, de la primera a la última.
4. Objetivo del trimestre, fechas de inicio y fin del trimestre, y fecha de corte del export.

Opcional y muy útil: lo ya cerrado ganado dentro del trimestre en curso, el campo de siguiente paso con su fecha, el importe recurrente o renovaciones ya comprometidas, y la previsión que cada comercial declara a mano.

Qué hacer si falta algo:

- Sin histórico de cerradas no hay tasas propias. Pide al usuario sus porcentajes. Si solo tiene los que vienen configurados en el CRM, úsalos, pero etiquétalos como "declarados, no verificados" en todas las tablas.
- Sin fecha de última actividad no se puede ajustar por estancamiento. Salta ese ajuste y dilo, no lo sustituyas por una estimación.
- Sin objetivo del trimestre entrega la previsión igual y deja el bloque del hueco vacío, indicando qué falta.

## Proceso

### Paso 1. Encaja la ventana del trimestre

Calcula días transcurridos y días restantes hasta el cierre del trimestre. Después separa el importe en cuatro bloques, porque no se tratan igual:

- **Ya ganado** dentro del trimestre: no es previsión, es un hecho. Se suma aparte y nunca se pondera.
- **Abierto con fecha dentro** del trimestre: el pipeline que se va a juzgar.
- **Abierto con fecha fuera**: queda registrado para el trimestre siguiente.
- **Negocio que todavía no existe**: si la mediana del ciclo de venta es mayor que los días restantes, lo que entre a partir de hoy no cierra dentro del trimestre. Dilo con una frase, porque es la decisión que más gente se salta.

### Paso 2. Calcula las tasas de conversión reales por etapa

La tasa de una etapa es: de todas las operaciones que llegaron a esa etapa y ya están cerradas, qué porcentaje acabó ganada. Trabaja por cohortes de entrada a la etapa, no por la etapa en la que estaban al cerrarse.

Tres errores que invalidan el cálculo:

- Usar los porcentajes que trae el CRM por defecto. Son una convención, no una medición.
- Contar solo las cerradas del último trimestre: las operaciones lentas siguen abiertas y la tasa sale inflada.
- Calcular tasas sobre muestras diminutas. Si una etapa tiene menos de 20 operaciones cerradas en el histórico, fusiónala con la contigua y avisa de que la tasa es conjunta.

Comprueba la monotonía: la tasa tiene que subir según avanza el pipeline. Si una etapa tardía convierte peor que una anterior, no lo maquilles; significa que esa etapa se marca sin cumplir su criterio de salida, y el forecast que salga de ahí será optimista.

Calcula también, para cada etapa, la mediana de días desde esa etapa hasta el cierre de las ganadas. Es lo que permite corregir fechas en el paso siguiente.

### Paso 3. Pondera operación a operación

Para cada oportunidad abierta con fecha dentro del trimestre:

**Valor ponderado = importe × tasa de su etapa × factor de fecha.**

El factor de fecha sale de comparar la mediana de días de esa etapa hasta el cierre con los días que quedan de trimestre:

- Cabe con margen: factor 1.
- Cabe justo, con menos de una semana de holgura: factor 0,5 y márcala como dudosa.
- No cabe: factor 0 en este trimestre y pasa al arrastre del siguiente, aunque la fecha prevista diga lo contrario.

Dos ajustes sobre la tasa, antes de multiplicar:

- Operación estancada, sin actividad durante más del doble de la permanencia normal de su etapa: aplícale la tasa de la etapa anterior. Una etapa que nadie toca no vale lo que dice.
- Operación sin siguiente paso con fecha: puede quedarse en el escenario base, pero no entra en el bajo.

### Paso 4. Construye los tres escenarios con reglas escritas

Nada de aplicar un más o menos 20% al número base. Cada escenario es una regla que se puede discutir:

- **Bajo**: importe íntegro, sin ponderar, de las operaciones que cumplen todo esto a la vez: están en una de las dos últimas etapas, tienen actividad en las últimas dos semanas, tienen siguiente paso con fecha y el ciclo restante cabe en el trimestre. Es lo que se defiende ante dirección.
- **Base**: suma de los valores ponderados del paso 3. Es el número que se usa por defecto.
- **Alto**: el base más la aportación extra de las operaciones de etapa media que podrían acelerar, calculada con la tasa de la etapa siguiente en vez de la suya.

Suma el bloque de ya ganado a los tres escenarios y dilo de forma explícita para que nadie lo cuente dos veces.

Dos comprobaciones de cordura: el escenario bajo nunca puede quedar por debajo de lo ya ganado, y el alto no debería superar el mejor trimestre del histórico salvo que puedas nombrar la razón concreta.

### Paso 5. Mide el hueco y la cobertura

Hueco = objetivo menos escenario base. Dalo en importe, en porcentaje del objetivo y en número de operaciones equivalentes, usando el importe mediano de una operación ganada.

Cobertura = importe abierto que cabe en el trimestre dividido entre el hueco. No la compares con un múltiplo genérico: el listón es el inverso de tu propia tasa global de conversión. Si cierras una de cada cuatro, necesitas cobertura de cuatro, no de tres.

Si el hueco es mayor que todo el pipeline abierto que cabe en el trimestre, el trimestre ya está decidido. Dilo en la primera línea del informe y pasa la conversación a la generación de pipeline para el siguiente.

### Paso 6. Señala qué operaciones mueven la aguja

Tres listas, cortas y accionables:

- **Las que deciden el trimestre**: ordena por valor ponderado y corta cuando acumules el 70% del total. Si tres operaciones explican más de la mitad, el forecast es un rango muy ancho y hay que decirlo.
- **Las de palanca**: ordena por importe × (tasa de la etapa siguiente menos tasa actual). Es la cifra que gana el equipo por hacer avanzar una etapa, y casi nunca coincide con las operaciones más grandes.
- **Las de riesgo**: valor ponderado alto con alguna bandera (estancada, fecha ya movida antes, sin siguiente paso). Son las que hacen fallar el trimestre.

Cada operación de las tres listas lleva una acción con verbo y fecha, y la incógnita concreta que resuelve: presupuesto aprobado, quién firma, fecha de arranque.

### Paso 7. Deja el modelo calibrable

Si tienes la foto del pipeline de un trimestre anterior, aplica el mismo cálculo y compáralo con lo que se cerró de verdad. Si el modelo se desvió más de un 15%, indica en qué dirección y ajusta el factor de fecha antes que las tasas.

Si no hay fotos anteriores, dilo claramente: el modelo aún no está calibrado. Deja registrada la previsión de hoy con su fecha para poder compararla al cierre del trimestre.

## Qué entregas

En este orden:

1. **Titular**, cuatro líneas: escenario base, rango bajo a alto, hueco respecto al objetivo y si el objetivo es alcanzable con el pipeline existente (sí, no, o depende de N operaciones nombradas).
2. **Tabla de tasas por etapa**: etapa, operaciones en la muestra, tasa de conversión a ganada, mediana de días hasta el cierre, y si la tasa es calculada, conjunta o declarada.
3. **Tabla de previsión por operación**: operación, empresa, comercial, etapa, importe, tasa aplicada, factor de fecha, valor ponderado y escenario en el que entra.
4. **Tabla de escenarios**: componentes de cada uno, total con el ya ganado incluido y diferencia con el objetivo.
5. **Hueco y cobertura**: importe, porcentaje, operaciones equivalentes y cobertura comparada con el inverso de la tasa global.
6. **Las tres listas**: deciden, palanca y riesgo, con acción y fecha.
7. **Arrastre al trimestre siguiente**: importe abierto que se sale de esta ventana, ponderado.
8. **Supuestos y pendiente de verificar**: toda tasa declarada en vez de calculada, toda muestra pequeña, todo ajuste que no se pudo hacer por falta de columnas, y el estado de calibración del modelo.

## Reglas

- No inventes tasas de conversión. Si no hay histórico suficiente, usa las que dé el usuario y etiquétalas, o deja la celda vacía.
- No trates los porcentajes por defecto del CRM como una medición. Son una convención y hay que decirlo cada vez que se usen.
- No sumes lo ya ganado dentro de la ponderación. Va siempre en un bloque aparte.
- No des la previsión con decimales ni con una cifra única y exacta. Redondea a miles y presenta siempre el rango junto al base.
- No definas los escenarios con un porcentaje arbitrario sobre el base. Cada escenario necesita su regla de inclusión escrita.
- No prometas que el objetivo se alcanza, ni atribuyas a la previsión ninguna mejora de resultados.
- No modifiques nada en el CRM ni des instrucciones de menús de una herramienta concreta. Describe el cambio y que lo aplique el usuario.
- Marca como "supuesto" todo umbral que no salga de los datos del usuario. Si más de la mitad del modelo son supuestos, dilo en el titular, antes que el número.

## Antes de entregar, comprueba

- ¿La suma de la tabla por operación cuadra con el total del escenario base?
- ¿Se cumple que bajo es menor o igual que base, y base menor o igual que alto?
- ¿Cada tasa indica de cuántas operaciones sale?
- ¿Puedes explicar el número base en una sola frase ante un comité, citando sus dos o tres componentes?
- ¿Has dicho qué pasa si caen las tres operaciones mayores?
