---
title: "Informe de estadísticas de subastas de Google Ads: skill de lectura"
description: "Skill que lee el informe de estadísticas de subastas de Google Ads, detecta qué competidores suben y decide dónde pujar más, dónde ceder y qué decir."
nombre: "Lectura del informe de estadísticas de subastas"
tema: google-ads
pubDate: 2026-12-14
necesita:
  - "Export de estadísticas de subastas por campaña de dos periodos"
  - "Coste y conversiones de las mismas campañas y periodos"
  - "CPA o ROAS objetivo y margen de presupuesto"
  - "Lista de competidores directos y, si los tienes, sus anuncios"
entrega: "Un mapa de rivales por campaña, la tabla de cambios entre periodos y una decisión por campaña (pujar más, mantener, ceder o arreglar antes) con el ángulo de mensaje frente a cada competidor."
herramientas: ["Google Ads", "Estadísticas de subastas", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué es el porcentaje de coincidencia en las estadísticas de subastas?"
    r: "Indica con qué frecuencia el anuncio de un competidor apareció en la misma subasta en la que apareció el tuyo. Es la mejor señal para saber si un dominio compite contigo de verdad o solo aparece de vez en cuando."
  - p: "¿El informe de subastas dice cuánto puja o gasta un competidor?"
    r: "No. Muestra cómo le fue en las subastas en las que coincidisteis, no su presupuesto ni su puja. Si su cuota sube, puede ser por más presupuesto, más keywords o concordancias más amplias, y el informe no permite saber cuál."
  - p: "¿Hay que subir la puja cuando un competidor me supera?"
    r: "Solo si la campaña cumple su objetivo de coste, pierdes cuota por ranking y las keywords tienen intención de compra. Si la campaña ya pierde dinero, ceder esa subasta suele ser la decisión correcta."
---

El informe de estadísticas de subastas de Google Ads te dice con qué competidores coincides en cada campaña, con qué frecuencia y quién sale por encima. Esta skill lo lee comparando dos periodos, lo cruza con el coste y las conversiones de cada campaña y devuelve una decisión concreta: dónde pujar más, dónde mantener, dónde ceder y qué mensaje usar frente a cada rival. Compensa cuando la cuota de impresiones se mueve sin motivo aparente, cuando el CPC sube o cuando alguien en la empresa pregunta "qué está haciendo la competencia en Google".

## Para qué sirve

El informe es fácil de abrir y difícil de leer bien. El error más común es mirar una sola foto: se ve que un competidor tiene más cuota de impresiones que tú y se concluye que hay que pujar más. Sin comparar periodos no sabes si ese rival viene creciendo o lleva así un año, y sin cruzarlo con el rendimiento no sabes si esa subasta merece el dinero.

El segundo error es atribuir intenciones. El informe muestra resultados, no causas: no dice cuánto gasta nadie ni qué estrategia de puja usa. Un prompt suelto suele rellenar ese hueco con frases como "el competidor ha subido su presupuesto", que suenan a análisis y son invención.

El tercero es tratar todos los dominios como competencia. En muchas cuentas B2B aparecen directorios, marketplaces o empresas de otro sector que comparten una palabra. Si coinciden mucho contigo, el problema está en tus keywords, no en ellos.

Y el cuarto, el más caro: pujar más en una campaña que ya no es rentable solo porque alguien te adelanta.

## Cómo trabaja

Primero monta una tabla con los dos periodos y filtra el ruido: separa búsqueda de Shopping o Performance Max, marca como indicativas las campañas con pocas impresiones y anota cualquier cambio propio de estructura, concordancias o presupuesto, porque puede explicar el movimiento mejor que cualquier competidor.

Después clasifica cada dominio en rival directo, rival puntual o ruido según su porcentaje de coincidencia y en cuántas campañas aparece. Con eso lee los cambios entre periodos como combinaciones: cuota y coincidencia que suben a la vez, posición superior que crece mientras tu parte superior absoluta baja, rivales que desaparecen, o tu cuota que cae sin que nadie suba, que señala un problema propio.

Solo entonces cruza con el rendimiento. Cada campaña recibe un semáforo frente a tu CPA o ROAS objetivo, y la decisión de pujar más, mantener, ceder o arreglar antes depende de ese semáforo, de la intención de las keywords y de si pierdes cuota por ranking o por presupuesto. Si pierdes por presupuesto, la lectura de cuota que necesitas es la del [diagnóstico de cuota de impresiones perdida](/skills/diagnostico-cuota-impresiones). El orden es el mismo que conviene seguir al [optimizar campañas de Google Ads en B2B](/blog/optimizar-campanas-google-ads-b2b): primero qué merece inversión, después cuánta.

El último paso es el mensaje. Si le pasas los anuncios de los rivales, identifica su promesa y busca lo que tú puedes demostrar y ellos no dicen. Si no, deja el ángulo como hipótesis.

## Un ejemplo

```text
Usa la skill de lectura del informe de estadísticas de subastas.
Te paso dos exports por campaña: 1 a 30 de noviembre y 1 a 31 de octubre.
También el informe de campañas con coste y conversiones de los dos meses.
Vendemos software de gestión de flotas a empresas de logística.
CPA objetivo: 150 euros por demo. El presupuesto no puede subir.
Competidores que nos preocupan: dos dominios que te indico abajo.
Adjunto capturas de sus anuncios en tres keywords principales.
```

Devuelve un veredicto corto con el rival que más presiona y en qué campañas, un mapa de rivales con su tipo y tendencia, una tabla de cambios por campaña con la diferencia en puntos y su lectura, una tabla de decisiones con semáforo, acción y fecha de revisión, el ángulo de mensaje con titulares de ejemplo frente a cada rival y la lista de supuestos. Como el presupuesto está cerrado, las subidas de puja que proponga irán acompañadas de dónde ceder para compensar.

## Cuándo no usarla

No la uses si la cuenta tiene muy poco volumen: con pocas impresiones por campaña, los porcentajes del informe oscilan solos y cualquier lectura de tendencias es ruido. Tampoco justo después de una reestructura, porque la comparación entre periodos deja de tener sentido.

No decide si te conviene pujar por la marca de un competidor ni cómo defender la tuya: eso tiene otra lógica de coste y lo cubre la skill de [campañas de marca y de competencia](/skills/campana-marca-y-competencia). Y no sustituye a una revisión de calidad: si te superan porque tus anuncios y tu landing son flojos, más puja solo encarece el clic.

Por último, no espera respuestas sobre lo que hace la competencia fuera de las subastas en las que coincidís. Si necesitas saber qué cambian en su web o en sus precios, el informe de Google Ads no lo cuenta.
