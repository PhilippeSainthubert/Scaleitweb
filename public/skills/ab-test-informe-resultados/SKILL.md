---
name: ab-test-informe-resultados
description: Convierte los datos de un test A/B o experimento ya terminado en un informe de aprendizajes listo para compartir con dirección. Parte de la lectura estadística que ya da la herramienta de test y la traduce en una decisión, un efecto expresado como rango, su impacto estimado en negocio, los efectos secundarios en calidad del lead, bajas o ventas, los segmentos separados entre confirmados e indicios, lo que se ha aprendido de la hipótesis y el siguiente experimento. Úsala cuando pidan una plantilla de informe de resultados de test A/B, documentar un experimento terminado, explicar a dirección qué ha salido de un test, preparar el resumen de un test de CRO o decidir qué testear después a partir de un resultado.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/ab-test-informe-resultados
---

# Informe de resultados de un experimento

Esta skill entrega un informe de una o dos páginas que alguien de dirección entiende sin saber estadística: qué se decidió, por qué, qué se aprendió y qué se prueba después. No calcula la significancia ni dimensiona tests (para eso está la herramienta de test o la skill calculo-muestra-test-ab), y no audita a fondo el montaje (para eso está test-ab-lectura-resultados): hace una comprobación rápida y, si algo falla, lo dice antes de concluir.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje, antes de escribir nada:

**Obligatorio**

1. Qué se testeó: página o canal, qué cambiaba entre control y variante, y la hipótesis tal como se escribió antes de lanzar.
2. Métrica principal decidida antes de lanzar.
3. Por variante: unidades (usuarios o entregados) y conversiones de la métrica principal, en números absolutos.
4. Fechas de inicio y fin y reparto previsto.
5. La lectura estadística de la herramienta: valor p o probabilidad de ganar, e intervalo de la diferencia.

**Opcional y muy útil**

- Métricas de control por variante: rebote, bajas, quejas, leads cualificados, oportunidades o ventas del CRM.
- Datos por segmento (dispositivo, fuente, cliente nuevo o recurrente) y cuáles se decidieron antes de lanzar.
- Datos por semana.
- Tráfico mensual de la página y valor medio de un lead u oportunidad, para estimar impacto.
- Coste o esfuerzo de implementar la variante y tests anteriores sobre la misma página.
- Quién lee el informe y qué decisión tiene que tomar.

Si faltan los recuentos absolutos, pídelos: con solo porcentajes no hay informe. Si falta la lectura estadística, no la inventes ni la aproximes de cabeza: pide que la saquen de la herramienta o con calculo-muestra-test-ab y entrega el informe como borrador. Si nadie fijó la métrica principal antes, dilo en el resumen: elegirla ahora, mirando cuál salió mejor, convierte el test en exploratorio.

## Proceso

### Paso 1. Reconstruye la ficha del experimento

Escribe en una tabla lo que se decidió antes de lanzar: hipótesis, cambio, métrica principal, métricas de control, regla de decisión y fechas, separado de lo que se decide ahora. Si la hipótesis no tiene un "porque", reconstrúyela con el usuario y márcala como "reconstruida a posteriori". Sin un porqué, el test solo dice qué ganó, no qué se aprendió.

### Paso 2. Filtro rápido de validez

Antes de interpretar, comprueba cuatro cosas:

- **Reparto**: si una variante recibió claramente menos unidades que las previstas y la herramienta marca desequilibrio, el resultado no se interpreta.
- **Duración**: semanas completas, para que no pese más un día de la semana que otro.
- **Cambios durante el test**: en la página, en las campañas que traen tráfico o en el formulario.
- **Fuente**: cada número sale de una sola herramienta. Si la herramienta de test y el CRM dan ganadores distintos, se informa de los dos.

Si algo falla, el informe se titula "test no concluyente por montaje", explica qué falló y el siguiente experimento es repetirlo bien. No rescates conclusiones de un test roto.

### Paso 3. Clasifica el resultado

Usa el intervalo, no solo el valor p. Cuatro casos:

- **Gana la variante**: todo el intervalo por encima de cero. Decisión por defecto: implementar.
- **Pierde la variante**: todo el intervalo por debajo de cero. Decisión: descartar, y eso también es un aprendizaje.
- **Equivalentes**: intervalo estrecho alrededor de cero. Las dos rinden parecido; se elige por coste, marca o simplicidad.
- **No concluyente**: intervalo ancho que cruza cero. Falta muestra. No es "no funciona".

Error típico: presentar un no concluyente como derrota. Dirección lo leerá como "eso no sirve" y la idea muere sin haberse probado.

### Paso 4. Traduce el efecto a negocio

Expresa el efecto como rango: "entre +X% y +Y% de solicitudes", con los extremos del intervalo, nunca solo el punto central. Si tienes tráfico mensual y valor por lead, calcula el impacto con los dos extremos y muestra la fórmula. Márcalo como estimación: supone que el tráfico y su mezcla se mantienen. Si no hay valor por lead, quédate en conversiones extra al mes y no inventes euros.

### Paso 5. Efectos secundarios

Revisa cada métrica de control por variante, calculada sobre el mismo denominador que la principal:

- Si había un umbral fijado antes y se cruza, manda sobre la métrica principal: una variante que trae más leads y menos oportunidades no gana.
- Si no había umbral, muestra la diferencia y márcala como "a vigilar", sin convertirla en veredicto.
- Si los datos del CRM aún no han madurado (el ciclo de venta es más largo que el tiempo desde el test), dilo y propone una fecha para revisarlos.

### Paso 6. Segmentos, con disciplina

Separa los segmentos en dos grupos:

- **Declarados antes de lanzar**: se pueden leer como resultado, con su propio intervalo.
- **Explorados ahora**: son indicios. Cuantos más cortes miras, más diferencias aparecen por azar; con veinte segmentos a un nivel de 0,05, lo esperable es que uno salga "significativo" sin que pase nada.

No interpretes segmentos con pocas conversiones por variante: dilo y agrúpalos. Comprueba también que el peso de cada segmento es parecido en las dos variantes; si no, el total puede contar una historia distinta que cada segmento por separado. Un indicio interesante no cambia la decisión: se convierte en el siguiente experimento.

### Paso 7. Aprendizajes

Escribe como máximo tres, cada uno ligado a la hipótesis: "confirmada", "refutada" o "sin información". Un aprendizaje dice algo del cliente o de la página que sirve para otros tests ("la fricción del formulario pesa más que la falta de prueba social en esta página"), no repite el resultado ("ganó la B"). Si hay tests anteriores sobre la misma página, indica si este resultado los refuerza o los contradice.

### Paso 8. Siguiente experimento

Propón uno, derivado de un aprendizaje o de un indicio de segmento, con hipótesis, cambio, métrica principal y por qué va antes que otros. Si el tráfico no da para detectar el efecto esperado en un plazo razonable, dilo y remite a dimensionarlo con calculo-muestra-test-ab antes de comprometer fechas. Añade una alternativa si la principal no es viable.

## Qué entregas

Primero la decisión, después el porqué, sin jerga sin explicar. Cifras redondeadas en el resumen, exactas en las tablas.


1. **Resumen ejecutivo**, cinco líneas: decisión (implementar, descartar, mantener control, repetir o seguir), qué se cambió, efecto como rango, impacto estimado y nivel de confianza (alto, medio o bajo, con el motivo).
2. **Ficha del experimento**: tabla con hipótesis, cambio, métrica principal, métricas de control, fechas, reparto y regla de decisión, cada fila marcada como "decidido antes" o "reconstruido".
3. **Resultado principal**: tabla con variante, unidades, conversiones, tasa, diferencia relativa, intervalo y fuente.
4. **Efectos secundarios**: tabla con métrica, control, variante, umbral previo y estado (dentro, cruzado, a vigilar, sin datos maduros).
5. **Segmentos**: tabla con segmento, declarado antes (sí o no), conversiones por variante, efecto y lectura (resultado, indicio o ruido).
6. **Aprendizajes**: máximo tres.
7. **Decisión y próximos pasos**: acciones con responsable propuesto y fecha de revisión.
8. **Siguiente experimento**: ficha corta y una alternativa.
9. **Limitaciones y supuestos**: todo lo estimado o no comprobado.
10. **Versión corta**: un mensaje de 60 a 90 palabras para pegar en el canal del equipo o en un correo.

## Reglas

- No inventes recuentos, valores p, intervalos, tráfico ni valor por lead. Si falta un dato, la casilla dice "sin dato".
- No calcules la significancia de cabeza: usa la que te dan.
- No cambies la métrica principal a posteriori ni presentes un segmento explorado como resultado.
- No prometas ingresos: el impacto es una estimación con su rango y sus supuestos.
- Marca cada suposición con "(supuesto)" y cada dato reconstruido con "(reconstruido)".
- Si el test no se sostiene, dilo en la primera línea del informe, aunque no sea lo que el equipo esperaba.
