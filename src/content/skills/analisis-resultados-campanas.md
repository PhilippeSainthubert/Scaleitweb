---
title: "Analizar resultados de campañas de email: la skill"
description: "Cómo analizar los resultados de tus campañas de email marketing: una skill que convierte el export en diagnóstico por campaña y acciones priorizadas."
nombre: "Análisis de resultados de campañas"
tema: email
pubDate: 2026-12-02
necesita:
  - "El export de campañas con su cabecera de columnas"
  - "Qué vendéis, a quién y cuánto dura la venta"
  - "Qué tipo de email es cada campaña"
  - "Qué cuenta como conversión y de dónde sale el dato"
  - "Qué cambió en el periodo: plataforma, dominio, parones, limpiezas"
entrega: "Un diagnóstico campaña a campaña con el punto exacto donde se rompe cada envío, la línea base propia por tipo de email, los patrones que se repiten y entre cinco y siete acciones priorizadas con su prueba de validación."
herramientas: ["CSV de Mailchimp", "HubSpot", "Brevo"]
preguntas:
  - p: "¿Por qué la skill no analiza las aperturas?"
    r: "Porque la protección de privacidad del correo carga las imágenes sin que nadie lea y quien las bloquea lee sin que conste. La apertura sirve para detectar un cambio brusco en toda la cuenta, que casi siempre es entregabilidad, pero no para comparar asuntos ni campañas entre sí."
  - p: "¿Cuántas campañas hacen falta para sacar conclusiones?"
    r: "Para una línea base por tipo de email, al menos tres campañas del mismo tipo. Para dar un patrón por bueno, tres apuntando en la misma dirección. Con menos, la skill te lo entrega como hipótesis y lo dice."
  - p: "¿Compara mis resultados con la media del sector?"
    r: "No, y es deliberado. Esas medias mezclan listas, sectores y formas de calcular que no se parecen a las tuyas. La referencia se construye con el histórico de tu propia cuenta, usando la mediana para que un pico no distorsione la banda normal."
  - p: "¿Sirve si he cambiado de plataforma a mitad de año?"
    r: "Sí, pero los porcentajes de los dos exports no se comparan directamente. La skill recalcula todas las tasas desde los números absolutos sobre entregados, y si no es posible, separa los periodos y lo avisa."
---

Esta skill lee un export de métricas de campañas de email y devuelve qué funcionó, en qué punto se rompió cada envío y qué cambiar en el siguiente. Analizar resultados de email marketing bien hecho no es mirar el porcentaje de aperturas del último envío: es recalcular las tasas sobre entregados, comparar cada campaña con las de su mismo tipo y acabar con una lista corta de acciones que se puedan comprobar.

Funciona con un CSV de Mailchimp, con HubSpot, con Brevo o con cualquier plataforma que deje exportar métricas por campaña. Compensa cuando hay meses de envíos acumulados y nadie ha sacado nada en claro, cuando las aperturas se han movido de golpe y no se sabe por qué, o cuando toca justificar ante dirección qué está dando el canal.

## Para qué sirve

El problema de analizar campañas de email a mano es que los números invitan a conclusiones falsas. El panel de la plataforma te enseña un porcentaje por campaña, y de ahí sale la típica conclusión de reunión: "el email del martes funcionó mejor, mandemos los martes". Ese email del martes iba a un segmento más pequeño y más caliente, con otro asunto y otra oferta. El día no tenía nada que ver.

Los fallos se repiten casi siempre: comparar porcentajes calculados sobre bases distintas, decidir ganadores con quince clics de diferencia, tratar la tasa de apertura como medida de interés cuando ya no lo es, y medirse contra una media del sector que mezcla listas que no se parecen en nada a la tuya.

Con un prompt suelto aparece la otra cara: un resumen bonito que describe los números que ya tenías delante, sin decir en qué punto se rompe nada ni qué hacer el lunes. La diferencia está en separar las campañas que tienen volumen suficiente para concluir algo de las que no, y en tener el valor de marcar el resto como "sin conclusión".

## Cómo trabaja

Primero limpia la base de cálculo: recalcula cada tasa sobre entregados a partir de los números absolutos y comprueba la coherencia de las filas, porque la mayoría de caídas misteriosas son un export que ha cambiado de criterio por el camino.

Después ordena las señales por fiabilidad, de la conversión al clic y de ahí a la apertura, y fija un umbral mínimo de clics para que una campaña pueda entrar en el análisis. Solo entonces construye la línea base, con la mediana de las campañas de la propia cuenta agrupadas por tipo de email, y clasifica cada envío para no comparar un lanzamiento con una newsletter.

Con eso ya recorre el embudo de cada campaña y le asigna un diagnóstico: si falla la entrega, si falla la promesa del asunto, si falla lo que hay al otro lado del clic o si lo que falla es la frecuencia, que es lo que delatan las bajas y las quejas. Ese orden importa: un problema de entrega contamina todas las demás métricas, así que se mira primero.

Al final busca patrones, exigiendo al menos tres campañas que apunten igual, y cierra con entre cinco y siete acciones, cada una con la evidencia que la sostiene y la métrica con la que se comprueba.

## Un ejemplo

```text
Usa la skill de análisis de resultados de campañas.

Te paso el export de Brevo de los últimos 9 meses: 34 campañas,
con las columnas nombre, fecha, lista, enviados, entregados,
rebotes, aperturas únicas, clics únicos, bajas y quejas. Las
conversiones las saco del CRM y te las paso en otra hoja.

Vendemos un software de facturación a asesorías de 5 a 50
empleados. Decide el socio. De primer contacto a firma pasan
unos 2 meses.

En el nombre de cada campaña va el tipo: NL es newsletter, WB
invitación a webinar, PR promoción. En junio limpiamos la lista
y quitamos unos 3.000 contactos.
```

Lo que devuelve es la tabla de campañas con su diagnóstico de una frase, la línea base de cada tipo de email, qué campañas no tienen volumen para concluir nada, los patrones con su nivel de confianza y las acciones priorizadas con su prueba.

## Cuándo no usarla

No escribe los emails. Entrega qué cambiar y por qué, no el texto. Si lo que quieres es probar asuntos en serio, eso se monta [con su test y su criterio de medición](/skills/asuntos-email-ab-test), no se deduce del histórico.

No arregla la lista. Si el diagnóstico apunta a segmento equivocado o a frecuencia, el trabajo siguiente es [segmentar la base](/skills/segmentacion-base-emails) o [montar una reactivación](/skills/reactivacion-contactos-inactivos), que son ejercicios distintos.

No sustituye a la configuración técnica. Puede decirte que la entrega es el problema, con los rebotes y las quejas delante, pero quien revisa autenticación y reputación del dominio es quien lleva esa parte.

Y no promete resultados. Te dice dónde está el problema y cómo comprobar si lo has arreglado.
