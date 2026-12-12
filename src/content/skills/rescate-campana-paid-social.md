---
title: "Mi campaña de anuncios no funciona: skill para rescatarla"
description: "Skill que diagnostica por qué no funciona tu campaña de LinkedIn Ads o Meta y ordena los cambios para arreglarla sin romper el aprendizaje."
nombre: "Rescate de una campaña de paid social"
tema: paid-social
pubDate: 2026-12-13
necesita:
  - "Qué falla y contra qué objetivo se compara"
  - "Export de la plataforma por campaña, conjunto y anuncio"
  - "Configuración: objetivo, evento, audiencia, puja y presupuesto"
  - "Historial de cambios con fechas"
  - "Datos de la landing y estado de los leads en el CRM (opcional)"
  - "Comentarios de ventas sobre los leads (opcional)"
entrega: "La causa más probable de que la campaña no funcione, con su evidencia y nivel de confianza, y un plan de cambios ordenado que indica cuáles pueden reiniciar el aprendizaje y cómo comprobar cada uno."
herramientas: ["Exports de LinkedIn Ads, Meta Ads u otra plataforma", "Datos de la landing (GA4 u otra analítica)", "CRM", "Feedback de ventas"]
preguntas:
  - p: "¿Qué hago si mi campaña de anuncios no da resultados?"
    r: "Antes de cambiar nada, comprueba que las conversiones se miden bien y que hay volumen suficiente para leer los datos. Después recorre el embudo en orden, entrega, audiencia, creatividad, oferta, landing y ventas, y arregla solo el primer eslabón que esté roto."
  - p: "¿Cuánto tiempo hay que esperar antes de tocar una campaña que no funciona?"
    r: "No hay un plazo universal: depende del volumen de conversiones y de cómo gestiona cada plataforma su fase de aprendizaje, que debes consultar en su documentación. La skill te dice si tienes datos suficientes para decidir y, si no, qué esperar o qué concentrar."
  - p: "¿Es mejor editar la campaña o crear una nueva?"
    r: "Depende del cambio. Lo que se arregla fuera de la campaña, como el seguimiento o la landing, va primero porque no la toca. Para probar otra audiencia u oferta suele ser más limpio duplicar que editar la campaña con historial, y la skill marca qué cambios pueden reiniciar el aprendizaje."
---

Si tu campaña de anuncios no funciona, lo primero no es cambiar los anuncios: es saber en qué eslabón se rompe. Esta skill recorre un árbol de diagnóstico con los datos que tengas (seguimiento, entrega, audiencia, creatividad, oferta, landing y lo que pasa con el lead en ventas), se para en el primer punto roto y te devuelve la causa más probable y el orden de cambios para no reiniciar el aprendizaje de la campaña sin motivo.

Compensa cuando una campaña de LinkedIn Ads, Meta u otra red lleva semanas gastando sin traer lo que se esperaba, cuando alguien propone "cambiar las creatividades" como solución a todo, o cuando heredas una campaña y tienes que decidir si se arregla o se apaga.

## Para qué sirve

Cuando una campaña no da resultados, la reacción habitual es tocar lo más visible: el anuncio. Se cambia la imagen, se reescribe el texto, se ajusta la audiencia el mismo día y se sube el presupuesto para "darle más datos". El resultado es una campaña que vuelve a aprender desde cero cada pocos días y un equipo que ya no sabe qué cambio hizo qué.

Los fallos más caros suelen estar fuera del anuncio. Un evento de conversión que dejó de dispararse tras un cambio en la web, una audiencia tan pequeña que la frecuencia se dispara en dos semanas, una oferta que pide una demo a gente que no te conoce o unos leads que ventas descarta sin que nadie se lo diga a marketing. Con un prompt suelto, el asistente tiende a darte una lista genérica de "buenas prácticas" sin decirte cuál de ellas es tu problema.

## Cómo trabaja

La skill sigue un orden fijo, y el orden es la parte importante:

1. **Síntoma y listón.** Qué falla exactamente y contra qué número. Si el objetivo nunca fue alcanzable con ese presupuesto, lo dice antes de buscar culpables en la campaña.
2. **Seguimiento.** Compara lo que cuenta la plataforma con los envíos reales y el CRM. Si la medición está rota, el diagnóstico se para ahí, porque la plataforma estaría optimizando hacia algo falso.
3. **Volumen.** Aparta las filas sin datos suficientes para no confundir ruido con señal.
4. **Árbol de eslabones.** Entrega, audiencia, creatividad, oferta, landing y después del lead, comparando cada métrica con tu propio histórico o con campañas comparables de tu cuenta, no con benchmarks de sector.
5. **Causa más probable**, con la evidencia y un nivel de confianza alto, medio o bajo.
6. **Plan de cambios**: primero lo que no toca la campaña, luego lo que se añade sin editar, y un cambio de fondo cada vez, con la métrica para comprobarlo.

Va de arriba abajo porque cada eslabón depende del anterior: no tiene sentido juzgar el CTR de una campaña que no entrega, ni la conversión de una landing cuyas visitas no se miden.

Si ya sabes que el problema está en LinkedIn y quieres un análisis fino por campaña, grupo y anuncio, la [skill de diagnóstico de campañas de LinkedIn Ads](/skills/diagnostico-campanas-linkedin-ads) entra más al detalle. Si lo que falla es la calidad de los leads, [la de calidad de leads de paid social](/skills/calidad-leads-paid-social) cruza cada campaña con el CRM.

## Un ejemplo

```text
Tengo una campaña de Meta Ads para captar leads de un software de gestión
para despachos. Lleva 5 semanas, el objetivo eran 30 leads al mes y van 6.
Te pego el export por conjunto y anuncio de las últimas 5 semanas y de las
4 anteriores, la configuración, los cambios que hicimos con fechas y los
leads del CRM con su estado. Ventas dice que la mitad "no sabían qué
habían pedido". ¿Qué está fallando y qué cambio primero?
```

La skill responde con un veredicto en tres líneas, una tabla con cada eslabón del árbol marcado como bien, roto o sin datos, la causa principal con su evidencia y confianza, y un plan de cambios ordenado que indica cuáles pueden reiniciar el aprendizaje y cuándo revisar cada uno. En un caso así, por ejemplo, podría concluir que la señal de ventas apunta a la oferta o al formulario más que a la creatividad, y proponer probarlo en una campaña duplicada en vez de editar la actual. Es una ilustración del formato, no un resultado real.

## Cuándo no usarla

- Si la campaña lleva pocos días o tiene muy pocas conversiones, la skill te dirá que no hay datos para concluir. Puede ayudarte a decidir qué concentrar, pero no hará milagros con un export vacío.
- Si lo que necesitas es replantear toda la cuenta (estructura, reparto entre redes, presupuesto anual), esto es un diagnóstico de una campaña, no una estrategia.
- Si no tienes acceso a ningún export de la plataforma, no hay diagnóstico posible.
- No sustituye a revisar la configuración dentro de la plataforma: cómo funciona la fase de aprendizaje y qué cuenta como cambio significativo lo tienes que comprobar en la documentación de cada red.
