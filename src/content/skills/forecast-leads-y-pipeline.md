---
title: "Cómo hacer un forecast de leads y pipeline: skill de previsión"
description: "Skill que proyecta leads, oportunidades e ingresos de los próximos trimestres con tu histórico y tus ratios por cohorte, en escenario bajo, base y alto."
nombre: "Forecast de leads y pipeline"
tema: analitica
pubDate: 2026-12-12
necesita:
  - "Histórico mensual de leads de 12 meses o más"
  - "Export de oportunidades con fechas, estado e importe"
  - "Qué cuenta como lead y como oportunidad"
  - "Trimestres a proyectar"
  - "Opcional: sesiones de GA4 y leads por canal"
  - "Opcional: cambios ya decididos y pipeline abierto"
entrega: "Una proyección por trimestre de leads, oportunidades, operaciones ganadas e ingresos en escenario bajo, base y alto, con la regla de cada escenario, los ratios usados, la prueba contra trimestres ya cerrados y los indicadores que avisan de una desviación."
herramientas: ["CRM", "GA4", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuánto histórico necesito para hacer un forecast de leads?"
    r: "Doce meses como mínimo para tener ratios con algo de base. Para medir estacionalidad hacen falta 24: con un solo año no se distingue un patrón de una casualidad, y la skill no la aplica."
  - p: "¿Por qué calcula los ratios por cohortes y no mes a mes?"
    r: "Porque las oportunidades de un mes vienen de leads de meses anteriores. Dividir unas entre otros del mismo mes mezcla gente distinta, y si incluyes cohortes recientes que aún no han tenido tiempo de convertir, el forecast sale más bajo de lo que será."
  - p: "¿En qué se diferencia de una previsión de ventas del trimestre?"
    r: "La previsión del trimestre pondera las operaciones que ya tienes abiertas. Esta skill proyecta la demanda que todavía no ha entrado y la suma por separado al pipeline abierto, por eso mira dos a cuatro trimestres hacia delante."
  - p: "¿Puede incluir el efecto de subir el presupuesto de anuncios?"
    r: "Sí, si hay histórico de coste por lead en ese canal. Lo muestra como una línea aparte encima del escenario base, para que se vea cuánto del número depende de esa decisión."
---

Para hacer un forecast de leads que aguante una revisión, necesitas tres cosas: un histórico limpio, ratios de paso medidos sobre cohortes que ya han tenido tiempo de convertir y el retraso real entre etapas. Esta skill hace eso con tus datos del CRM y de GA4 y devuelve la proyección de leads, oportunidades e ingresos de los próximos dos a cuatro trimestres en escenario bajo, base y alto.

Compensa cuando tienes que presentar a dirección qué va a entrar en los próximos meses, cuando preparas el presupuesto del año siguiente o cuando alguien pregunta si con el ritmo actual se llega al objetivo y nadie sabe responder sin abrir una hoja nueva.

## Para qué sirve

El forecast hecho a mano suele salir de una de dos formas. La primera, coger la media de leads del último trimestre, multiplicar por un ratio de conversión que alguien recuerda y por un ticket medio. La segunda, tirar una línea de tendencia en la hoja de cálculo y alargarla. Las dos fallan por lo mismo: ignoran el tiempo. Un lead de marzo no es una oportunidad en marzo, y en B2B puede tardar meses en ser cliente.

Ese olvido tiene un efecto concreto. Si calculas el ratio de lead a oportunidad con los meses recientes, las cohortes que aún están convirtiendo arrastran el número hacia abajo y la previsión sale pesimista. Si mezclas un pico de leads de una feria en la media, sale optimista. Y si metes en el mismo número la demanda nueva y las operaciones ya abiertas, cuando falla no sabes cuál de las dos ha fallado.

Con un prompt suelto es peor: el modelo rellena con ratios de sector que suenan creíbles y te devuelve una cifra con decimales. Esta skill se niega a hacer un cálculo si falta el dato del que depende.

## Cómo trabaja

Primero limpia la serie mensual: quita importaciones masivas, picos sin explicar, cambios de definición de lead y el mes en curso. Proyectar antes de limpiar es lo que más distorsiona un forecast.

Después calcula los ratios de lead a oportunidad y de oportunidad a cliente por cohortes, solo con las que ya son maduras, y mide el retraso de cada paso. Si tienes la fuente de origen, lo hace por canal, porque un cambio en la mezcla de canales mueve más el resultado que un cambio de volumen. Si ya conoces tu embudo con detalle gracias al [funnel de web a cliente](/skills/funnel-web-a-cliente), este paso va más rápido.

Con eso proyecta el volumen de leads (media reciente, estacionalidad solo si hay dos años que la confirmen, tendencia solo si tiene causa) y lo reparte en el tiempo con el retraso observado, para saber en qué trimestre cae cada oportunidad y cada cierre. El pipeline abierto se suma aparte.

Los escenarios no son el base más o menos un porcentaje: cada uno combina un volumen y un ratio que ya han ocurrido en tu histórico, con su regla escrita. Antes de entregar, la skill proyecta los dos últimos trimestres cerrados como si no los conociera y te da el error. Si es grande, lo dice en la primera línea.

## Un ejemplo

```text
Usa la skill de forecast de leads y pipeline. Te paso dos CSV del CRM:
leads creados de los últimos 24 meses con fecha y fuente (web orgánica,
LinkedIn Ads, outbound, eventos), y oportunidades del mismo periodo con
fecha de creación, fecha de cierre, estado, importe y lead de origen.
Lead es cualquier formulario o respuesta positiva; oportunidad es cuando
ventas acepta y agenda discovery. Añado sesiones mensuales de GA4 por
canal. En marzo de este año hicimos una importación de una feria, ya
marcada. Para el primer trimestre subimos un 30% el presupuesto de
LinkedIn Ads. Proyecta los cuatro trimestres del año que viene.
```

Lo que recibes: un titular con el rango de ingresos y el supuesto del que más depende, la tabla de ratios con cuántos casos respaldan cada uno, el forecast por trimestre y escenario separando demanda nueva y pipeline abierto, el desglose por canal, la línea aparte con el efecto estimado del presupuesto de LinkedIn Ads, los meses excluidos y por qué, y los indicadores mensuales que te dirán pronto si vas hacia el escenario bajo o el alto.

## Cuándo no usarla

Si lo que quieres es saber cuántos leads hacen falta para llegar a un objetivo, el cálculo va al revés y está en el [modelo de crecimiento de pipeline](/skills/modelo-crecimiento-pipeline). Si solo te interesa el cierre del trimestre en curso, lo que decide es el pipeline abierto, operación a operación, y para eso está la [previsión de ventas por ponderación y escenarios](/skills/prevision-ventas-ponderada).

Tampoco sirve de mucho con menos de un año de datos, con un CRM donde la fecha de creación de las oportunidades no es fiable o si el negocio acaba de cambiar de mercado o de producto: el pasado deja de describir lo que viene, y la skill te dirá qué empezar a registrar en lugar de darte un número.
