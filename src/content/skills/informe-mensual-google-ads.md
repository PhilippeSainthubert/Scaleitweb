---
title: "Plantilla de informe mensual de Google Ads: skill para IA"
description: "Skill que convierte los exports del mes de Google Ads y tus leads del CRM en un informe con causas de cada variación, aprendizajes y plan del mes siguiente."
nombre: "Informe mensual de Google Ads"
tema: google-ads
pubDate: 2026-12-10
necesita:
  - "Mes a informar y contra qué se compara"
  - "Informe de campañas de este mes y del anterior"
  - "Informe de palabras clave y términos de búsqueda"
  - "Leads del CRM con campaña de origen y estado"
  - "Cambios hechos en la cuenta durante el mes"
  - "Plan del mes anterior, si existe"
entrega: "Un informe mensual con lectura del periodo en cinco líneas, tablas de cuenta y de campaña con la palanca que se movió, causas etiquetadas por nivel de certeza, aprendizajes contrastados con el plan anterior y entre tres y cinco acciones para el mes siguiente con hipótesis y fecha de revisión."
herramientas: ["Google Ads", "Informe de campañas", "Informe de términos de búsqueda", "CRM", "Hoja de cálculo", "Documento de informe"]
preguntas:
  - p: "¿Qué tiene que llevar un informe mensual de Google Ads?"
    r: "La lectura del periodo en pocas líneas, la comparación contra el mes anterior, el año anterior y el objetivo, la causa de cada variación importante con su evidencia, la calidad de los leads según el CRM y el plan del mes siguiente. Si solo hay métricas de la plataforma, es un volcado de datos, no un informe."
  - p: "¿Por qué las conversiones del mes pasado cambian cuando vuelvo a sacar el informe?"
    r: "Porque la plataforma suele asignar la conversión a la fecha del clic, y quien hizo clic a final de mes puede convertir días después. La skill avisa cuando el export se sacó demasiado pronto y marca esas cifras como provisionales; comprueba en tu cuenta cómo tienes configurada la atribución."
  - p: "¿Basta con el CPL para saber si una campaña funciona?"
    r: "En B2B no. Una campaña con CPL bajo puede no traer ni un lead cualificado, y otra cara puede generar las oportunidades. Por eso la skill cruza cada campaña con el estado de sus leads en el CRM."
  - p: "¿La skill se conecta a mi cuenta de Google Ads?"
    r: "No. Trabaja con los exports y tablas que le pegues, así que funciona en cualquier asistente y cada cifra del informe sale de un fichero que puedes volver a abrir."
---

Esta skill convierte los exports del mes de Google Ads y los leads de tu CRM en un informe mensual listo para presentar: lectura del periodo, causas de cada variación, aprendizajes y plan del mes siguiente. A diferencia de una plantilla de informe mensual de Google Ads vacía, trae el método dentro: qué comprobar antes de comparar, cómo descomponer una subida del coste por lead y cómo separar una causa demostrada de una que solo suena bien.

Compensa cuando gestionas una o varias cuentas de búsqueda, el informe del mes te lleva media jornada y acaba siendo una tabla de métricas con flechas de colores que no responde a lo que pregunta quien paga: si las campañas traen clientes y qué vas a hacer distinto.

## Para qué sirve

El informe mensual de Google Ads suele fallar en el mismo sitio: describe y no explica. "El CPL ha subido un 25%" es un dato. Lo que hace falta saber es si subió porque los clics son más caros, porque convierten menos o porque entraron términos de búsqueda que no deberían estar, y cada respuesta lleva a un arreglo distinto.

Hecho a mano se repiten tres errores. Comparar meses con acciones de conversión distintas, porque alguien añadió una conversión secundaria a mitad de mes y la columna ya no mide lo mismo. Sacar el export dos días después de cerrar el mes y dar por mala una caída que solo es retraso de conversiones. Y quedarse en el coste por lead de la plataforma, que en ciclos largos [engaña más de lo que parece](/blog/cpl-enganoso-ciclos-largos), cuando lo que importa es cuántos de esos leads cualificó ventas.

Con un prompt suelto sale algo peor: la tabla contada en prosa, una causa inventada ("más competencia en la subasta") y un cierre con recomendaciones que valen para cualquier cuenta.

## Cómo trabaja

El orden va de lo que puede invalidar el informe entero a lo que decide el mes siguiente.

Primero comprueba que los números se pueden comparar: acciones de conversión estables, retraso de conversiones y cuadre entre conversiones de formulario y leads del CRM. Si eso falla, el informe empieza por ahí.

Después descompone cada variación en sus palancas: impresiones, CTR, coste por clic y tasa de conversión. Cuando caen las impresiones, separa la cuota perdida por presupuesto de la perdida por ranking, porque se arreglan al revés; si quieres profundizar en esa parte, hay una skill específica de [diagnóstico de cuota de impresiones](/skills/diagnostico-cuota-impresiones). Las variaciones con pocas conversiones se marcan como no concluyentes en vez de buscarles una explicación.

Las causas se recorren de la más barata a la más cara de comprobar: medición, cambios propios en la cuenta o en la web, calendario y presupuesto, mezcla de términos de búsqueda y, solo al final, subasta y mercado. Cada una sale etiquetada como confirmada, probable, descartada o no comprobable.

Luego cruza cada campaña con el CRM para sacar coste por lead cualificado y por oportunidad, y contrasta el plan del mes anterior: qué se hizo, qué hipótesis tenía y si se validó. De ahí salen los aprendizajes, que solo cuentan si cambian una decisión. El plan nuevo tiene entre tres y cinco acciones, cada una con su hipótesis, métrica y fecha de revisión. La lectura del periodo se escribe la última.

## Un ejemplo

```text
Usa la skill de informe mensual de Google Ads.

Mes: noviembre. Compara contra octubre, contra noviembre del
año pasado y contra el objetivo de leads cualificados.

Adjunto: informe de campañas de octubre y noviembre con cuota
de impresiones, informe de términos de búsqueda de los dos
meses y export del CRM con los leads de Google Ads, su campaña
de origen y su estado.

Cambios del mes: el día 8 pasamos la campaña de marca a CPA
objetivo y el día 15 cambiamos la landing de la campaña de
software. Plan de octubre: probar concordancia amplia en la
campaña genérica. Lo lee el director comercial.
```

Devuelve la lectura del periodo, la nota de comparabilidad, las tablas de cuenta y de campañas con la palanca que se movió, las causas con su etiqueta y evidencia (el cambio de landing del día 15 sería lo primero que cruza con la conversión), los términos que más gasto movieron, los aprendizajes sobre la prueba de concordancia amplia y el plan de diciembre con fechas de revisión.

## Cuándo no usarla

Si heredas una cuenta y no sabes cómo está montada, el informe mensual llega tarde: primero toca [auditar la cuenta heredada](/blog/auditar-cuenta-google-ads-heredada) y arreglar estructura y conversiones. Si lo que necesitas es el informe de todo marketing, con orgánico, redes y otros canales, esta skill se queda corta porque solo mira Google Ads.

Con cuentas de muy pocas conversiones al mes, casi todas las variaciones saldrán como no concluyentes: conviene leerlo en bloques de dos o tres meses. Y si el CRM no guarda la campaña de origen, el informe no podrá decir nada sobre calidad: arregla antes el etiquetado.
