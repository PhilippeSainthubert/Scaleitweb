---
title: "Excluir ubicaciones en Google Ads Display: skill de auditoría con IA"
description: "Skill que revisa el informe de ubicaciones de Display, detecta el tráfico basura y devuelve las exclusiones por nivel y los ajustes de segmentación."
nombre: "Auditoría de ubicaciones de Display"
tema: google-ads
pubDate: 2026-12-11
necesita:
  - "Export del informe de ubicaciones con coste, clics y conversiones"
  - "Un periodo de 30 a 90 días"
  - "Qué cuenta como conversión buena y el CPA objetivo"
  - "Qué vende la empresa, a quién y en qué países"
  - "Opcional: leads del CRM, datos de GA4 y configuración de las campañas"
entrega: "La tabla de ubicaciones revisadas con su señal y su decisión, la lista de exclusiones lista para pegar separada por nivel y los ajustes de segmentación que dejaban entrar ese tráfico, cada uno con su dato y su riesgo."
herramientas: ["Informe de ubicaciones (sitios, apps y canales)", "GA4", "CRM"]
preguntas:
  - p: "¿Basta con excluir las ubicaciones malas una vez?"
    r: "No. Si la segmentación sigue igual, el tráfico basura vuelve por otras ubicaciones parecidas. Por eso la skill entrega también los ajustes que explican por dónde entraba, y conviene repetir la revisión cada mes mientras la campaña esté activa."
  - p: "¿Excluyo todas las ubicaciones que no han convertido?"
    r: "No. Con poco volumen, la mayoría de ubicaciones no convierten por estadística. La skill solo excluye por rendimiento cuando el gasto sin conversión supera el CPA objetivo, y por señal cuando hay clic accidental, lead falso o un contexto incompatible con el negocio."
  - p: "¿Conviene quitar todas las apps móviles de Display?"
    r: "Depende de tus datos. La skill suma coste y conversiones de todas las apps frente a los sitios web y solo propone excluirlas en bloque si el bloque gasta y no convierte. Cómo se aplica esa exclusión cambia según el tipo de campaña, así que hay que comprobarlo en la documentación de Google Ads."
---

Esta skill audita el informe de ubicaciones de tus campañas de Display de Google Ads para decirte qué ubicaciones excluir y por qué, separando el tráfico basura del que sirve. Devuelve la lista de exclusiones lista para pegar, con el nivel al que va cada una, y los ajustes de segmentación que estaban dejando entrar ese tráfico.

Compensa cuando Display trae muchos clics baratos y casi ningún lead que ventas quiera atender, cuando el CTR parece demasiado bueno para ser verdad o cuando heredas una cuenta y nadie sabe dónde se están mostrando los anuncios.

## Para qué sirve

En B2B, Display tiene un problema de partida: el inventario es enorme y la mayor parte no tiene nada que ver con quien compra lo que vendes. Si la campaña puja por clics, o tiene la segmentación abierta, el sistema encuentra justo lo que le pides: clics baratos. Y los clics más baratos suelen estar en apps de móvil donde el usuario toca el anuncio sin querer.

Hecho a mano, la revisión falla de dos formas. Una es mirar solo las ubicaciones que suenan raras y excluirlas por el nombre, dejando fuera sitios que gastan mucho y parecen normales. La otra es excluir todo lo que no ha convertido, lo que produce una lista inmensa que no cambia nada, porque la causa sigue activa y el tráfico malo reaparece en la siguiente tanda de ubicaciones.

Con un prompt suelto pasa algo peor: la IA juzga por el nombre del dominio, no mira si las conversiones son reales y no distingue entre un sitio irrelevante y una app que fabrica clics accidentales. El resultado suele ser una lista larga, sin nivel de aplicación y sin comprobar qué ubicaciones con conversiones buenas se lleva por delante.

## Cómo trabaja

El orden importa porque cada paso evita un error del siguiente.

Primero comprueba que los datos sirven: si la columna de conversiones mezcla demos con visitas a página, o si casi todas son conversiones por visualización, cualquier decisión por rendimiento estaría mal tomada. Después ordena por coste y revisa una a una las ubicaciones que concentran la mayor parte del gasto, porque ahí está el dinero.

Luego marca cada ubicación con la señal concreta que la delata: clic accidental (CTR muy por encima de la media sin conversiones), clic que no llega a GA4, impresiones que no sirven de nada, leads que el CRM confirma como falsos o un contexto imposible para el negocio. Sin señal, no hay exclusión, aunque el sitio no guste.

Solo entonces decide con el coste: se excluye lo que ha gastado más que el CPA objetivo sin convertir y lo que tiene señal de basura clara, se observa lo dudoso y se mantiene lo que convierte de verdad. La cola larga se trata por patrones (apps como bloque, categorías, redes de dominios), y cada patrón se prueba contra el propio export para no bloquear conversiones buenas.

El último paso es el que suele faltar: buscar en la segmentación la causa de todo lo anterior. Segmentación optimizada con poco historial, puja por clics, apps de móvil sin ningún control o idiomas más amplios que el mercado. Excluir sin tocar eso es vaciar el agua sin cerrar el grifo.

## Un ejemplo

```text
Usa la skill de auditoría de ubicaciones de Display.

Adjunto el export de ubicaciones de los últimos 60 días de
nuestras dos campañas de Display, con tipo, campaña,
impresiones, clics, coste y conversiones. Vendemos software
de gestión de flotas a empresas de transporte en España.
Conversión buena: demo solicitada. CPA objetivo: [indica tu
CPA]. También pego los leads de Display del CRM
con su estado.
```

Lo que devuelve es un resumen con el porcentaje del gasto que fue a ubicaciones a excluir y su reparto entre sitios, apps y YouTube, la tabla de ubicaciones revisadas con su señal y su decisión, los patrones de la cola con lo que bloquearía cada uno, la lista de exclusiones separada por cuenta y por campaña, y los ajustes de segmentación con el dato que los justifica y lo que hay que vigilar después. Lo que depende de datos que faltan queda marcado como pendiente de verificar.

## Cuándo no usarla

Si la campaña lleva poco tiempo o poco gasto, no habrá base para decidir por rendimiento: la skill se limitará a las exclusiones por señal clara. Si las conversiones de Display no se pueden contrastar con el CRM, las decisiones quedan a medias, y antes conviene ver la [calidad de los leads por campaña](/skills/calidad-leads-por-campana). Para Performance Max, donde las ubicaciones son solo una parte y las opciones de exclusión cambian, encaja mejor la [revisión de Performance Max en B2B](/skills/revision-pmax-b2b). Y si es una cuenta que acabas de recibir, las ubicaciones son solo uno de los sitios donde mirar: empieza por [auditar la cuenta de Google Ads heredada](/blog/auditar-cuenta-google-ads-heredada) entera.
