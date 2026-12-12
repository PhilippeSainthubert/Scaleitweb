---
title: "Cómo reducir gasto inútil en Google Ads: skill de recortes"
description: "Skill que encuentra el gasto sin conversiones de Google Ads por keyword, término, dispositivo, horario y ubicación y ordena los recortes por ahorro."
nombre: "Control del gasto desperdiciado"
tema: google-ads
pubDate: 2026-12-12
necesita:
  - "Exports de palabras clave y términos de búsqueda con coste y conversiones"
  - "Exports por dispositivo, día y hora y ubicación del mismo periodo"
  - "Qué conversión cuenta de verdad y el CPA objetivo"
  - "Estrategia de puja de cada campaña"
  - "Opcional: leads cualificados del CRM por campaña"
entrega: "Una tabla de recortes ordenada por ahorro mensual estimado, con la evidencia, las conversiones en riesgo y los solapes de cada uno, más las negativas propuestas y lo que conviene vigilar."
herramientas: ["Informe de palabras clave", "Informe de términos de búsqueda", "Informes de segmentación por dispositivo y horario", "Informe de ubicaciones geográficas"]
preguntas:
  - p: "¿Cuánto tiene que gastar una keyword sin convertir para pausarla?"
    r: "La skill pide dos cosas a la vez: haber gastado al menos el doble de tu CPA objetivo y haber acumulado el doble de los clics que la campaña suele necesitar para una conversión. Si solo cumple una, queda en vigilancia, no en recorte."
  - p: "¿Por qué no suma el ahorro de todas las dimensiones?"
    r: "Porque el mismo clic aparece a la vez en una keyword, un dispositivo, una hora y una zona. Sumarlo todo da un ahorro que no existe. La skill se queda con el recorte más preciso y marca los demás como solapados."
  - p: "¿Sirve si uso puja automática?"
    r: "Sí, pero los ajustes por dispositivo, horario o ubicación pueden no comportarse como en puja manual. La skill propone el recorte y te pide comprobar en la ayuda oficial de Google Ads qué respeta tu estrategia antes de aplicarlo."
---

Para reducir el gasto inútil en Google Ads hay que localizar qué parte del presupuesto no ha traído conversiones y cortar primero donde más dinero se va, sin tocar lo que todavía no tiene datos para juzgarse. Esta skill hace exactamente eso con los exports de tu cuenta: cruza palabras clave, términos de búsqueda, dispositivo, día y hora y ubicación, y devuelve una lista de recortes ordenada por ahorro estimado, cada uno con su evidencia y las conversiones que pondría en riesgo.

Compensa cuando el presupuesto se agota y no sabes en qué, cuando has heredado una cuenta que nadie ha revisado en meses o cuando te piden recortar inversión sin perder leads.

## Para qué sirve

El gasto que no convierte rara vez está en un solo sitio. Una parte se va en keywords que nunca han traído una demo, otra en términos que no tienen nada que ver con lo que vendes, otra en móviles de noche o en provincias donde no tienes comerciales. Cada informe enseña un trozo, y nadie los mira juntos.

Hecho a mano, se suele fallar en tres puntos. Se pausa lo que no ha convertido sin mirar si ha tenido tiempo y clics para hacerlo, y se corta tráfico que iba a funcionar. Se mira la conversión que marca Google Ads sin preguntar si de verdad es un lead bueno, con lo que el desperdicio real queda escondido detrás de formularios basura. Y se suman los ahorros de cada informe, que se solapan, y sale una cifra que luego no aparece en la factura.

Un prompt suelto con el CSV pegado añade otro problema: devuelve recortes sin umbral, negativas en amplia que bloquean consultas que sí convierten y afirmaciones sobre cómo funciona tal o cual ajuste de puja que nadie ha comprobado.

## Cómo trabaja

Empieza por la medición, porque si la conversión principal cuenta cosas que no son leads, todo el análisis posterior está sesgado. También descarta los últimos días del periodo, cuyas conversiones aún no han llegado.

Después fija un umbral con los datos de tu propia cuenta: cuánto coste y cuántos clics necesita un segmento antes de poder decir que no convierte. Con ese umbral separa desperdicio, bajo rendimiento, vigilar y sin datos. Lo que está en sin datos no se toca.

Luego recorre las dimensiones de la más concreta a la más amplia. Las keywords se revisan junto a sus términos de búsqueda, para distinguir una keyword mala de una buena que arrastra consultas malas. Los términos se agrupan en patrones y cada negativa se prueba contra el export antes de proponerla, igual que hace la [skill de limpieza de términos de búsqueda B2B](/skills/limpieza-terminos-busqueda-b2b), que es la que conviene usar si quieres ir a fondo solo con ese informe. Dispositivo, horario y ubicación se comparan con la media de su campaña, no con la de la cuenta.

Al final quita el doble conteo: cuando dos recortes cubren el mismo gasto, se queda con el más preciso y marca el otro como solapado. Por eso el ahorro total que da es un máximo creíble, no una suma inflada.

## Un ejemplo

```text
Usa la skill de control del gasto desperdiciado.

Adjunto los exports de los últimos 90 días: palabras clave,
términos de búsqueda, dispositivo, día y hora y ubicaciones,
todos a nivel de campaña. Vendemos software de gestión de
flotas a empresas de transporte en España y Portugal. La
conversión buena es la demo solicitada; el CPA que podemos
pagar es [CPA objetivo]. Dos campañas con CPA objetivo y
una con puja manual. Añado los leads del CRM marcados como
cualificados o no.
```

Lo que devuelve es un resumen de cinco líneas con el ahorro mensual estimado sin solapes, la tabla de recortes ordenada por ahorro con su clasificación y su acción, las negativas con lo que bloquea cada una, los segmentos que hay que volver a mirar más adelante y una lista aparte de problemas que no se arreglan recortando, como un formulario que falla en móvil.

## Cuándo no usarla

Si la cuenta lleva poco tiempo o tiene muy pocas conversiones, casi nada llegará al umbral y la skill solo podrá señalar lo irrelevante por definición. Si el problema es que los leads que llegan no son buenos, el análisis que necesitas es el de [calidad de leads por campaña](/skills/calidad-leads-por-campana), que cruza la cuenta con el CRM. Y si el desperdicio está repartido por todas partes sin concentrarse en ninguna dimensión, recortar no lo arregla: probablemente falla la oferta, la landing o la estructura, y conviene revisar la cuenta entera como se explica en [auditar una cuenta de Google Ads heredada](/blog/auditar-cuenta-google-ads-heredada).
