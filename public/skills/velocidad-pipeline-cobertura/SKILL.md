---
name: velocidad-pipeline-cobertura
description: Calcula, a partir de un export de oportunidades, las cuatro piezas de la velocidad del pipeline (oportunidades creadas, ticket medio, tasa de cierre y duración del ciclo), las combina en euros por día, las convierte en una serie de varios periodos y mide la cobertura del pipeline abierto frente al objetivo contando solo lo que puede cerrar a tiempo. Termina señalando qué variable mueve más el resultado según el recorrido ya demostrado dentro de la empresa. Úsala cuando pidan cómo calcular la velocidad del pipeline de ventas, pipeline velocity, cuánta cobertura de pipeline hace falta para la cuota, si el pipeline abierto da para cerrar el trimestre o qué palanca mover para acelerar las ventas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/velocidad-pipeline-cobertura
---

# Velocidad del pipeline y cobertura del objetivo

Esta skill entrega la velocidad del pipeline en euros por día, su evolución en varios periodos, la cobertura del objetivo con el pipeline abierto y la palanca con más efecto. No predice operación a operación qué va a cerrar y no sustituye a la previsión comercial.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de oportunidades de los últimos 12 a 18 meses, una fila por oportunidad, con identificador, fecha de creación, etapa actual, estado (abierta, ganada o perdida), fecha de cierre e importe.
2. Objetivo del periodo que se quiere cubrir, con fecha de inicio y de fin.
3. Qué etapa marca la entrada al pipeline, es decir, desde qué momento una oportunidad cuenta como oportunidad.
4. Qué parte del objetivo depende de este pipeline y qué parte es recurrente, renovación o expansión ya firmada.

Opcional y muy útil: segmento, origen, comercial y país por fila; la fecha de entrada en la etapa de corte; el importe de primer año separado del valor total del contrato; las probabilidades por etapa y de dónde salen.

Qué hacer si falta algo:

- Sin fechas de creación y de cierre no hay ciclo. Si el usuario solo tiene una mediana declarada, úsala, márcala como declarada y avisa de que la cobertura a tiempo depende de ese número.
- Sin importes por fila, trabaja con el ticket medio que te den y marca ese bloque como declarado. No deduzcas importes de la etapa.
- Con menos de 30 operaciones resueltas, entrega los números redondeados y di que no se puede leer la tendencia entre periodos.
- Si no existe la fecha de entrada en la etapa de corte, usa la de creación y dilo: el ciclo saldrá más largo que el que percibe el equipo.

## Proceso

### Paso 1. Define el corte antes de contar nada

La velocidad del pipeline no es una métrica de sector, es una métrica de tu definición. Fija y escribe tres cosas:

- **Qué cuenta como oportunidad.** Contando desde el primer contacto, la velocidad sale baja y el ciclo largo; contando desde propuesta enviada, sale alta y corto. Ninguna es más verdadera, pero las cuatro piezas y todos los periodos tienen que usar la misma.
- **Qué importe se usa.** Contrato completo, primer año o recurrente anual. En suscripción, usar un contrato de tres años multiplica la velocidad por tres sin que entre un euro más al mes.
- **Qué periodos se comparan.** Meses o trimestres naturales cerrados, todos de la misma longitud.

El error típico es sacar la tasa de cierre de una etapa y el ciclo de otra. Entonces las piezas no hablan del mismo embudo y el resultado no significa nada.

### Paso 2. Calcula las cuatro piezas por cohorte de entrada

- **Número de oportunidades.** Las que entraron en el corte durante el periodo, no las abiertas hoy. Con el stock, una limpieza del CRM cambia la velocidad sin que cambie nada en la realidad.
- **Ticket medio.** Solo de las ganadas, con media y mediana. Si la media supera a la mediana en más de un 50%, hay operaciones grandes distorsionando: presenta las dos velocidades y sepáralas en un bloque aparte.
- **Tasa de cierre.** Ganadas entre ganadas más perdidas de la misma cohorte, contando solo las resueltas. Nunca sobre el total de abiertas hoy, y nunca ganadas de este trimestre sobre creadas este trimestre si el ciclo es más largo que el trimestre.
- **Duración del ciclo.** Mediana de días desde el corte hasta el cierre ganado. Mediana y no media: una operación de dos años desfigura la media. Calcula aparte la mediana de las perdidas, porque si tardas más en descartar que en ganar, el pipeline está lleno de operaciones que solo ocupan sitio.

Anota la muestra de cada pieza. Una tasa de cierre sacada de 12 operaciones no soporta ninguna decisión.

### Paso 3. Calcula la velocidad y conviértela en una serie

Velocidad = (oportunidades × ticket medio × tasa de cierre) / días de ciclo. El resultado son euros por día.

Un número suelto no dice nada. Repite la fórmula en los últimos cuatro a seis periodos iguales y descompón cada variación: cuánto viene del volumen, cuánto del ticket, cuánto de la tasa y cuánto del ciclo. Esa descomposición es la mitad del valor del trabajo.

El último periodo tiene cohortes sin resolver, así que su tasa de cierre está a medio hacer: márcalo como provisional y no leas tendencia con él. Repite también el cálculo por segmento, origen y comercial donde haya muestra suficiente de operaciones resueltas, porque ahí aparece el recorrido demostrado que necesita el paso 6.

### Paso 4. Mide la cobertura con el filtro del ciclo

Cobertura bruta = importe abierto entre objetivo pendiente. El 3x que se repite por ahí no es una ley: la cobertura necesaria sale de tu propia tasa de cierre, 1 entre esa tasa. Con un 25% de cierre necesitas 4 veces el objetivo; con un 40%, 2,5 veces.

El filtro que casi nadie aplica es el del tiempo. Solo cubre el periodo el pipeline que puede cerrar dentro de él: una oportunidad creada hace diez días con un ciclo mediano de 80 no cierra en los 40 días que quedan de trimestre, por mucho importe que tenga. Calcula la cobertura dos veces, con todo el abierto y solo con lo que llega a tiempo, y presenta las dos juntas.

Si usas cobertura ponderada por etapa, que las probabilidades salgan de tu histórico. Si son las que trae el CRM de fábrica, dilo y preséntala como orientativa.

### Paso 5. Proyecta y escribe el hueco

Aportación del motor = velocidad × días útiles de captación, y los días útiles terminan en la fecha límite, que es el fin del periodo menos el ciclo mediano. Súmale lo que aporta el pipeline abierto que llega a tiempo, ponderado por la tasa de su etapa, compara con el objetivo pendiente y escribe el hueco en euros, con signo. Si el objetivo está cubierto, dilo igual de claro y señala cuánto margen hay.

### Paso 6. Elige la palanca con recorrido demostrado

La velocidad es lineal en las tres variables de arriba e inversa en el ciclo: mejorar un 10% relativo el volumen, el ticket o la tasa la sube un 10%, y recortar el ciclo un 10% la sube un 11%. La fórmula casi no elige por ti. Lo que elige es esto:

- **Recorrido demostrado.** El mejor corte propio con muestra suficiente, sea un segmento, un origen o un comercial. Si un origen cierra al doble que la media con 40 operaciones resueltas detrás, ese recorrido está probado en casa.
- **Acoplamiento entre variables.** No son independientes: subir el volumen aflojando el filtro suele bajar la tasa y alargar el ciclo, y la velocidad se queda igual o peor. Antes de recomendar volumen, mira qué pasó en los periodos en los que el volumen subió.
- **Tiempo hasta el efecto.** Ticket y tasa de cierre tardan un ciclo completo en notarse en los ingresos. El ciclo se nota antes.

Simula las cuatro por separado, llevando cada variable a su mejor nivel demostrado, y muestra la velocidad y la cobertura resultantes. La palanca recomendada es la que más euros por día añade con la referencia más sólida.

## Qué entregas

En este orden:

1. **Titular**, cuatro líneas: velocidad actual en euros por día, dirección frente al periodo anterior, cobertura a tiempo y veredicto del hueco.
2. **Ficha de definiciones**: etapa de corte, tipo de importe, periodos comparados y fuente de cada dato.
3. **Tabla de las cuatro piezas**: valor, muestra y si es calculada o declarada.
4. **Serie de velocidad**: una fila por periodo con las cuatro piezas, la velocidad y la descomposición de la variación.
5. **Tabla por corte**: segmento, origen o comercial, con sus piezas, su velocidad y su muestra. Solo cortes con muestra suficiente.
6. **Cobertura**: importe abierto, cobertura bruta, necesaria según la tasa de cierre, solo con lo que llega a tiempo y ponderada si procede.
7. **Proyección y hueco**: días útiles, fecha límite de entrada, aportación del motor, aportación del pipeline abierto y hueco en euros.
8. **Palanca**: la recomendada, su recorrido demostrado con la referencia de la que sale, la simulación de las cuatro y el tiempo hasta el efecto.
9. **Supuestos y pendiente de verificar**: datos declarados, muestras cortas, periodos provisionales y probabilidades que no salgan del histórico.

## Reglas

- No inventes tasas de cierre, ciclos, tickets ni referencias de sector. Si no hay dato, hay hueco en la tabla y una línea en supuestos.
- No uses el 3x de cobertura ni ninguna cifra de mercado como objetivo. La cobertura necesaria sale de la tasa de cierre propia.
- No mezcles cortes: las cuatro piezas se miden desde la misma etapa y con el mismo tipo de importe.
- No cuentes como oportunidades del periodo las que están abiertas hoy, ni metas operaciones sin resolver en el denominador de la tasa de cierre.
- No leas tendencia con un periodo cuya cohorte aún no ha madurado.
- No presentes la velocidad como una previsión de ingresos. Es la capacidad del motor en condiciones estables.
- No prometas resultados ni atribuyas mejoras al hecho de medir.
- Marca como supuesto toda cifra que no salga de los datos del usuario, y dilo antes del número si los supuestos pesan más que los datos.

## Antes de entregar, comprueba

- ¿Las cuatro piezas salen de la misma etapa de corte y del mismo periodo?
- ¿Cada cifra dice de cuántas operaciones sale?
- ¿Has escrito la fecha límite a partir de la cual una oportunidad nueva ya no cierra dentro del periodo?
- ¿La cobertura necesaria está calculada con la tasa de cierre del usuario?
- ¿La palanca se apoya en un corte propio con muestra, y has dicho qué otras variables se mueven con ella?
- ¿Has dicho con claridad si el objetivo no se cubre, aunque no sea lo que esperaban leer?
