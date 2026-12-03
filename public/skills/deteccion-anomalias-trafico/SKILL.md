---
name: deteccion-anomalias-trafico
description: Compara una serie temporal diaria de sesiones, conversiones o leads contra su propio histórico y señala qué días son anomalías reales y cuáles son ruido. Construye la línea base por día de la semana, mide la dispersión normal de la serie, clasifica cada desviación por su forma (pico, caída, escalón o deriva), localiza en qué segmento cabe la variación y devuelve hipótesis de causa ordenadas por probabilidad, cada una con su comprobación. Trata los picos con la misma desconfianza que las caídas. Úsala cuando pidan saber por qué ha bajado el tráfico de la web, por qué han caído los leads de golpe, si una subida de visitas es real o son bots, detectar anomalías en GA4 o revisar una curva rara en un panel.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/deteccion-anomalias-trafico
---

# Detección de anomalías en tráfico y leads

Esta skill entrega el dictamen sobre una serie diaria: qué días se salen de lo normal, de qué tipo es cada desviación, en qué segmento está y qué hipótesis de causa la explican, ordenadas por probabilidad. No arregla nada, no toca la web ni el etiquetado y no promete recuperación.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **La serie diaria**, pegada o en CSV: una fila por día, con la fecha y el valor. Nada de medias mensuales ni de capturas de un gráfico.
2. **Qué métrica es y de dónde sale**: sesiones, usuarios, conversiones, formularios enviados, leads creados en el CRM. Y con qué filtro se exportó.
3. **Cuánto histórico hay**. Mínimo ocho semanas antes del tramo raro. Doce o más es mucho mejor, y si el negocio tiene estacionalidad, el mismo tramo del año anterior.
4. **Registro de cambios**, con fechas aproximadas: despliegues, rediseños, cambios de formulario, de etiquetado o de consentimiento, campañas que arrancan o se apagan, envíos de email, notas de prensa, incidencias de servidor.
5. **Contexto de negocio** en una frase: qué vende, a quién, en qué país, y qué festivos o periodos flojos conoce el usuario.

Opcional y muy útil: la misma serie partida por canal, fuente y medio, dispositivo, país o página de destino; el gasto diario de anuncios; el export diario de Search Console; el volumen de registros creados en el CRM.

Si solo te dan el agregado del mes o el dato de dos periodos, dilo: sin valores diarios no hay línea base, y sin línea base no se puede separar anomalía de oscilación normal. Si el histórico es de menos de cuatro semanas, trabaja con comparación semanal, marca todo como provisional y pídelo igualmente.

## Proceso

### Paso 1. Comprueba que la serie es comparable consigo misma

Antes de buscar nada, valida el material:

- **Días incompletos.** Los últimos días de un export suelen estar sin consolidar. Recórtalos y di hasta qué fecha trabajas.
- **Huecos.** Un día que falta no es un cero. Un cero exacto en medio de una serie casi siempre es medición parada, no negocio parado.
- **Cambios de definición.** Si a mitad de la serie cambió el evento que cuenta como conversión, la propiedad, el filtro o la zona horaria, la serie son dos series pegadas. Pártela y dilo.
- **Duplicados.** Fechas repetidas o un mismo lead contado dos veces inflan la curva sin que pase nada fuera.

Error típico: diagnosticar durante media hora un desplome del día 31 que resulta ser un mes con 30 días.

### Paso 2. Construye la línea base

El tráfico no es plano: tiene semana. En B2B, sábado y domingo caen siempre, y comparar un lunes con el domingo anterior produce una caída falsa cada siete días.

- Calcula, para cada día, la **mediana de ese mismo día de la semana en las últimas ocho semanas**. Mediana, no media: un pico anterior arrastra la media y sube el listón.
- Excluye de la base los días ya marcados como anómalos y los festivos del mercado. Si no, la anomalía se absorbe a sí misma.
- Mira la **tendencia de fondo** con la media móvil de siete días. Una serie que lleva tres meses bajando un poco cada semana no tiene anomalías: tiene una deriva, y es otro problema.
- Si el negocio es estacional, apunta al lado la referencia del año anterior. No sustituye a la base, la contextualiza.

### Paso 3. Decide qué es anomalía y qué es ruido

Para cada día, calcula la desviación frente a su base, en absoluto y en porcentaje. Para saber si esa desviación es grande, necesitas la dispersión habitual de la serie: usa la **desviación absoluta mediana**, la mediana de las distancias de cada punto a la mediana de su grupo.

Criterio práctico, no una ley: un día que se separa de su base más de tres veces esa dispersión es candidato a anomalía; entre dos y tres, sospechoso; por debajo, ruido. Ajusta el corte si la serie es muy movida y te salen veinte candidatos.

Dos filtros que evitan la mayoría de los falsos positivos:

- **Volumen mínimo.** Con recuentos pequeños, el porcentaje engaña: pasar de 4 leads a 2 es un 50% y no es nada. Como orientación, la oscilación natural de un recuento es del orden de su raíz cuadrada. Si la base diaria es de pocas unidades, agrega a semanal y analiza semanas.
- **Persistencia.** Un día fuera es un incidente. Dos o tres días seguidos del mismo lado es un cambio de nivel, y es lo que de verdad hay que explicar.

Los picos se analizan igual que las caídas, pero se celebran menos: una subida brusca es, con más frecuencia que no, bots, un scraper, una etiqueta duplicada, un envío de email o un referral de spam.

### Paso 4. Clasifica la forma

Cada forma descarta medio catálogo de causas:

- **Pico aislado de uno o dos días**: evento puntual. Envío, prensa, bot, prueba de carga, campaña que gastó de golpe.
- **Caída de uno o dos días con vuelta al nivel**: incidencia. Caída de servidor, despliegue roto, etiqueta que no disparó unas horas.
- **Escalón que baja o sube y se queda**: cambio estructural. Plantilla, URLs, consentimiento, filtro nuevo, campaña apagada, formulario modificado.
- **Hueco a cero**: medición, casi siempre. Compruébalo antes de cualquier otra cosa.
- **Deriva lenta**: no es anomalía. Es competencia, estacionalidad o contenido que envejece.
- **Dientes de sierra sin tendencia**: ruido. Decir "aquí no ha pasado nada" también es un resultado, y es el más impopular.

Pon la fecha de inicio exacta de cada anomalía. Sin fecha no hay diagnóstico.

### Paso 5. Localiza dónde cabe la variación

Si tienes la serie desglosada, reparte la desviación por segmento y ordena por cuánto aporta cada uno: canal, fuente y medio, dispositivo, país y página de destino.

- Si **la mayor parte cabe en un solo segmento**, el problema es de ese segmento y ya has acotado la causa.
- Si está **repartida en proporciones parecidas**, apunta a medición, a plantilla o a algo que afecta al sitio entero.
- **Cruza la métrica con la anterior del embudo.** Sesiones estables y leads abajo señalan al formulario, al evento o al CRM, no a la captación. Sesiones y leads abajo en la misma proporción señalan a la captación. Leads abajo sin que baje nada más puede ser una importación o una deduplicación en el CRM.
- Un pico con sesiones de una sola página, una sola fuente, un país que no es el tuyo y duración cero es tráfico automatizado hasta que se demuestre lo contrario.

### Paso 6. Cruza con la línea de tiempo

Pon en una misma tabla las fechas de las anomalías y las fechas del registro de cambios. Una coincidencia de fecha no prueba causalidad, pero una no coincidencia sí descarta: si el despliegue fue el día 14 y la caída empezó el 2, no fue el despliegue.

Donde haya segunda fuente, úsala: Search Console frente a GA4 para saber si la caída es de tráfico o de medición, gasto de anuncios frente a sesiones de pago, envíos de email frente al pico de directo. Si dos fuentes se mueven igual, el dato es real. Si solo se mueve una, el problema está entre las dos.

### Paso 7. Hipótesis ordenadas por probabilidad

Cada hipótesis se escribe con seis cosas: qué afirma en una frase, evidencia a favor con los números de la serie, evidencia en contra, probabilidad (alta, media o baja) y por qué, la comprobación concreta que la confirma o la tumba, y qué se hace si se confirma.

Ordena por probabilidad y, a igualdad, por lo barato que sea comprobarla. Primero lo que se mira en cinco minutos.

La evidencia en contra no es opcional. Si no la has buscado, lo que tienes es una corazonada con tabla. Y si una sola hipótesis explica el 100% de la desviación, desconfía: lo normal es que se sumen dos.

### Paso 8. Deja puesto el umbral para la próxima vez

Cierra con una regla de vigilancia escrita para esa serie: qué métrica se mira, con qué base, a partir de qué desviación se avisa, cuántos días seguidos tienen que cumplirse y a quién se avisa. Una alerta que salta cada semana se desactiva en un mes, así que calibra el umbral contra el histórico y di cuántas veces habría saltado en los últimos tres meses.

## Qué entregas

1. **Veredicto** en cuatro líneas: cuántas anomalías hay, cuál es la principal, su fecha de inicio, su tipo y la hipótesis número uno.
2. **Calidad del dato**: periodo analizado, días recortados, huecos, cortes de definición y qué no se puede concluir por eso.
3. **Tabla de días marcados**: fecha, día de la semana, valor, base esperada, desviación absoluta, desviación en porcentaje, veredicto (anomalía, sospechoso o ruido) y forma.
4. **Descripción de cada anomalía**: fecha de inicio, duración, magnitud en unidades, forma y si ha vuelto al nivel anterior.
5. **Reparto por segmento**, si hay desglose: segmento, aportación a la desviación y porcentaje del total.
6. **Línea de tiempo**: fechas de anomalías frente a fechas de cambios conocidos, con las coincidencias marcadas.
7. **Tabla de hipótesis**: hipótesis, probabilidad, evidencia a favor, evidencia en contra, comprobación y acción si se confirma.
8. **Regla de vigilancia** propuesta para esa serie.
9. **Lo que no se puede saber** con estos datos y qué export lo resolvería.

## Reglas

- No inventes valores, días que no están en la serie ni desgloses que el usuario no ha dado. Si un dato no está, no existe en el informe.
- No inventes nombres de informes, menús, alertas ni límites de ninguna herramienta. Describe lo que el usuario exporta o pega, y si algo depende de la plataforma, pide que lo compruebe él.
- Marca con "[supuesto]" toda conclusión que no salga de los números: lo que venga del registro de cambios, de lo que te han contado o de lo que suele pasar.
- No llames anomalía a una variación que no supera el umbral. Si la serie es ruido, dilo en la primera línea aunque decepcione.
- No trates un pico como buena noticia sin comprobar segmento, duración y fuente.
- No conviertas una coincidencia de fechas en una causa. Es una pista con probabilidad, y se escribe como tal.
- No analices los últimos días sin consolidar, y si lo haces porque no hay más, avísalo arriba.
- No prometas recuperación, ni plazos, ni cuánto vuelve. Di qué se comprueba, qué se hace y cuándo se podrá leer el resultado.
