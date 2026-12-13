---
title: "Cómo analizar las búsquedas internas de tu web: skill para IA"
description: "Skill que agrupa por intención lo que buscan los visitantes en tu web B2B, detecta el contenido que falta y propone cambios de menú y de buscador."
nombre: "Análisis de búsqueda interna del sitio"
tema: analitica
pubDate: 2026-12-13
necesita:
  - "Export de términos de búsqueda interna de un periodo cerrado"
  - "Búsquedas o sesiones por término"
  - "Qué términos dieron cero resultados"
  - "Qué vende la empresa y las secciones del menú"
  - "Opcional: página de origen, refinamientos y lista de URLs"
entrega: "Un mapa de intención de las búsquedas internas, el diagnóstico de cada fallo (falta contenido, existe pero no aparece, fuera de oferta) y un plan priorizado de cambios de navegación, sinónimos del buscador y contenido nuevo."
herramientas: ["GA4", "Buscador interno del sitio", "Hoja de cálculo"]
preguntas:
  - p: "¿De dónde saco los términos de búsqueda interna?"
    r: "De GA4, si la propiedad registra las búsquedas del sitio con su término, o de los registros del propio buscador de la web. Lo que necesita la skill es una tabla con el término y cuántas veces se buscó; el dato de resultados cero suele estar solo en el buscador."
  - p: "¿Cuántas búsquedas hacen falta para que el análisis valga?"
    r: "Con pocas búsquedas en el periodo solo se ven patrones gruesos. La skill avisa cuando el volumen no permite comparar grupos y propone ampliar el periodo antes de sacar conclusiones."
  - p: "¿Una búsqueda sin resultados significa que tengo que crear una página?"
    r: "No siempre. Muchas veces el contenido existe con otro nombre y basta un sinónimo en el buscador o un enlace. La skill separa esos casos de los huecos reales y de lo que simplemente no vendes."
  - p: "¿Qué pasa si en el buscador aparecen emails o nombres?"
    r: "La skill no los reproduce: los sustituye por una etiqueta y da solo el recuento, porque suelen indicar que hay clientes buscando su cuenta o un contacto."
---

Para analizar las búsquedas internas de tu web hay que normalizar los términos, agruparlos por lo que la persona quería hacer y cruzar cada grupo con lo que el buscador le devolvió. Esta skill hace ese trabajo con el export de GA4 o de tu buscador y te dice qué contenido falta de verdad, qué existe pero no se encuentra y qué cambiarías en el menú y en el catálogo.

Compensa cuando tu web B2B tiene buscador y nadie ha mirado qué se escribe en él, o cuando sospechas que la navegación no lleva a donde la gente quiere ir. Es de los pocos sitios donde el visitante te dice con sus palabras qué buscaba, sin que tengas que preguntarle.

## Para qué sirve

El informe de búsqueda interna suele acabar en una lista de los 20 términos más buscados que alguien mira una vez y archiva. El problema es que esa lista mezcla cosas que piden acciones opuestas: "precios" y "login" son fallos de menú, "integración con X" puede ser un hueco de contenido o algo que no ofreces, y "factura" dice que el buscador lo usan sobre todo tus clientes.

A mano se cometen siempre los mismos errores. Se cuentan como distintos "precio", "precios" y "Precios", y la demanda real queda repartida. Se trata cada búsqueda sin resultados como una página que hay que crear, cuando muchas veces la página existe y usa otra palabra. Y se toma el volumen de búsquedas internas como si fuera demanda de mercado, cuando solo habla de quien ya llegó a tu web.

Con un prompt suelto pasa otra cosa: el modelo agrupa con criterio cambiante, da por hecho que un contenido no existe sin haber visto tus URLs y, si le falta un dato, lo rellena. Esta skill trabaja con reglas fijas, marca qué es dato y qué es hipótesis, y no reproduce los datos personales que la gente escribe en el buscador.

## Cómo trabaja

Primero comprueba que el export sirve: volumen del periodo, filas de prueba o basura, datos personales y filas agregadas que esconden la cola larga. Si el dato es flojo, lo dice antes de analizar.

Después normaliza los términos, juntando variantes de escritura sin fusionar búsquedas que piden cosas distintas, y clasifica cada grupo por intención: navegacional, producto, problema, comparación, integración, soporte, recursos, fuera de oferta o ruido. Este orden importa porque cualquier porcentaje calculado antes de normalizar está repartido entre variantes y engaña.

Con los grupos hechos, cruza cada uno con los resultados cero y, si los tienes, con salidas y refinamientos. Ahí separa cinco causas: falta el contenido, existe pero no aparece, existe pero no responde, no lo ofreces o es una errata. Cada causa lleva a una acción distinta, y esa es la parte que se pierde cuando se mira solo el ranking de términos.

Al final traduce todo en cambios: entradas de menú y enlaces para las búsquedas navegacionales frecuentes, tabla de sinónimos para el buscador, contenido nuevo solo para huecos reales con intención de compra, y señales para producto. Lo prioriza poniendo primero los arreglos baratos sobre grupos grandes. Si las propuestas de navegación acaban tocando la estructura de secciones, el siguiente paso es revisar la [arquitectura y silos de la web](/skills/arquitectura-web-b2b). Y si descubres que GA4 no registra bien las búsquedas, conviene repasar antes el [plan de medición GA4 para B2B](/skills/plan-medicion-ga4-b2b).

## Un ejemplo

```text
Usa la skill de análisis de búsqueda interna. Te adjunto el export de GA4
de los últimos seis meses con término de búsqueda, número de eventos y
sesiones, y un segundo CSV del buscador de la web con los términos que
dieron cero resultados. Vendemos un software de gestión de flotas a
empresas de transporte en España. Menú principal: Producto, Sectores,
Precios, Recursos, Clientes, Contacto. Te pego también el sitemap.
```

Lo que recibes: un resumen de cinco líneas, una nota sobre la calidad del dato con las filas descartadas, el mapa de intención con el peso y el porcentaje sin resultados de cada grupo, una tabla con la causa de cada fallo marcada como dato o hipótesis, los cambios de menú con los términos que los justifican, la tabla de sinónimos lista para cargar, los contenidos nuevos con la pregunta que deben responder y un plan ordenado por peso, cercanía a la compra y esfuerzo. Las cifras son siempre las de tu export; la skill no añade ninguna.

## Cuándo no usarla

Si tu web no tiene buscador, o casi nadie lo usa, no hay material: para entender qué busca la gente antes de llegar a tu web el trabajo es de keywords, por ejemplo con la skill de [clusters de keywords e intención B2B](/skills/clusters-keywords-b2b). Con un periodo de muy pocas búsquedas la skill te dirá que solo hay patrones gruesos y no conviene decidir un rediseño con eso.

Tampoco sirve para configurar el seguimiento de las búsquedas en GA4 ni para implementar los cambios en el buscador: da la especificación, no la toca. Y no estima cuánto venderías creando un contenido o un producto que hoy no tienes; solo te dice cuánta gente lo buscó dentro de tu web.
