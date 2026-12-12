---
title: "Programación de anuncios y ubicación en Google Ads: skill B2B"
description: "Skill que analiza tu Google Ads por zona, día y hora y propone exclusiones, ajustes de puja y programación de anuncios para ventas B2B."
nombre: "Ajustes por zona y horario"
tema: google-ads
pubDate: 2026-12-12
necesita:
  - "Export del informe geográfico por campaña"
  - "Export por día de la semana y hora del día"
  - "Qué conversión cuenta y el CPA objetivo"
  - "Estrategia de puja de cada campaña"
  - "Dónde vendéis y horario del equipo comercial"
  - "Opcional: leads del CRM con provincia y estado"
entrega: "Una tabla de exclusiones y ajustes de puja por zona y franja, ordenada por ahorro estimado y sin solapes, más la programación de anuncios propuesta para cada campaña."
herramientas: ["Informe geográfico", "Informe de horas y días", "CRM"]
preguntas:
  - p: "¿Conviene apagar los anuncios fuera del horario de oficina en B2B?"
    r: "No por defecto. Mucha gente investiga por la tarde o el fin de semana y pide la demo después. La skill solo propone quitar una franja si gasta lo suficiente para juzgarla, no trae conversiones válidas y el CRM no muestra oportunidades de ella."
  - p: "¿Sirven los ajustes de puja si uso puja automática?"
    r: "Con puja automática muchos ajustes manuales no se aplican igual que con puja manual. Por eso la skill prioriza exclusiones y programación en esas campañas y te pide comprobar en la ayuda oficial de Google Ads qué respeta tu estrategia."
  - p: "¿Cuántos datos hacen falta para excluir una provincia?"
    r: "La skill exige que el segmento haya gastado al menos el doble de tu CPA objetivo y acumulado el doble de los clics que tu campaña necesita de media para una conversión. Por debajo de eso no toca nada, salvo zonas donde directamente no vendéis."
---

Para ajustar la programación de anuncios y las ubicaciones en Google Ads hay que saber qué zonas, días y horas gastan sin traer clientes y cuáles traen más de lo que pagas por ellas, con datos suficientes para no confundir ruido con patrón. Esta skill lee el informe geográfico y el de horas y días de tu cuenta, los cruza con la calidad de los leads en el CRM y con dónde y cuándo puede atender tu equipo comercial, y te devuelve exclusiones, ajustes de puja y una programación de anuncios por campaña, cada cambio con su evidencia.

Compensa cuando vendes en una zona concreta y sospechas que pagas clics de fuera, cuando el equipo de ventas se queja de leads que entran a horas en las que nadie los atiende o cuando una campaña tiene el CPA disparado y quieres ver si el problema está en dónde o cuándo se muestra.

## Para qué sirve

Los informes por zona y por hora son de los que más tientan a tocar, porque enseñan diferencias claras a simple vista. El problema es que esas diferencias muchas veces no significan nada.

Hecho a mano suele fallar en cuatro sitios. Se excluyen provincias u horas con dos o tres clics, que no dicen nada. Se leen las horas sin tener en cuenta la zona horaria de la cuenta, y se recorta la mañana de otro país pensando que es la madrugada. Se apaga todo lo que no es horario de oficina sin mirar si esos clics acaban en demo días después, algo habitual en B2B. Y se mira la conversión de la plataforma, que puede contar a la vez formularios buenos y basura, en lugar de lo que pasa en el CRM.

Un prompt suelto con los CSV pegados añade otro problema: suma el ahorro de la zona, el día y la hora como si fueran gastos distintos, cuando el mismo clic aparece en los tres informes, y da por hecho cómo se comporta un ajuste de puja en una estrategia automática sin comprobarlo.

## Cómo trabaja

Empieza por la medición: zona horaria, qué conversión cuenta de verdad y si las campañas muestran anuncios solo a quien está en la zona o también a quien se interesa por ella. Si hay mucho gasto fuera de tu mercado, muchas veces lo que hay que corregir es esa opción y no una lista de exclusiones.

Después fija un umbral con los números de tu propia cuenta, para separar lo que tiene datos de lo que no. Con ese umbral clasifica cada zona y cada franja frente a la media de su campaña.

La geografía va primero por encaje comercial: lo que está fuera de donde vendes se excluye sin más. Dentro del mercado, decide entre excluir, bajar o subir puja según el CPA y lo que dice el CRM. El horario se trabaja por franjas agrupadas, no hora a hora, porque las horas sueltas casi nunca tienen volumen.

Luego adapta la propuesta a la estrategia de puja de cada campaña y, al final, quita los solapes entre dimensiones para que el ahorro estimado no esté inflado. Limita el lote de cambios para que puedas leer después qué funcionó.

Si lo que buscas es un repaso del gasto inútil en todas las dimensiones a la vez, keywords y términos incluidos, la skill de [control del gasto desperdiciado](/skills/control-gasto-desperdiciado) cubre ese recorrido más amplio. Esta va a fondo solo con zona y horario.

## Un ejemplo

```text
Usa la skill de ajustes por zona y horario.

Adjunto los exports de los últimos 90 días, por campaña:
informe geográfico por provincia y rendimiento por día
y hora. Vendemos software de prevención de riesgos
laborales a empresas industriales en España, sin
Canarias. Ventas atiende de lunes a viernes de 8 a 18.
La conversión buena es la demo; el CPA que podemos pagar
es [CPA objetivo]. Dos campañas con CPA objetivo y una con
puja manual. Añado los leads del CRM con provincia y
estado.
```

Lo que devuelve es un resumen corto con el ahorro mensual estimado sin solapes y las conversiones en riesgo, los avisos de medición que haya encontrado, una tabla de cambios ordenada por ahorro con el segmento, su CPA frente a la media de la campaña y la acción propuesta, la programación recomendada por campaña, la lista de segmentos que todavía no tienen datos para decidir y los problemas que no son de pujas, como leads de viernes que nadie contacta hasta el lunes.

## Cuándo no usarla

Si la cuenta tiene muy pocas conversiones al mes, casi ninguna zona ni franja llegará al umbral y la skill solo podrá señalar el gasto fuera de tu mercado. Si las campañas usan puja automática y ya importas conversiones offline desde el CRM, buena parte de este trabajo lo hace la propia puja: aquí lo que suele compensar es mejorar las señales que recibe, como explica la skill de [mapa de conversiones offline](/skills/mapa-conversiones-offline). Y si el problema es que los leads llegan pero no sirven en ninguna zona ni a ninguna hora, el fallo está antes, en keywords, oferta o landing; conviene seguir el orden que se describe en [cómo optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b).
