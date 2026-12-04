---
title: "Cómo estructurar la arquitectura SEO de una web: la skill"
description: "Cómo estructurar la arquitectura SEO de una web B2B: una skill que diseña secciones, silos, rutas y profundidad desde tus servicios y tus keywords."
nombre: "Arquitectura y silos de una web B2B"
tema: seo
pubDate: 2026-12-04
necesita:
  - "Lista de servicios o productos, tal como se venden"
  - "Sectores o casos de uso que trabajáis por separado"
  - "Keywords objetivo o clusters, con su intención"
  - "Listado de URLs actuales, si ya hay web"
entrega: "El árbol completo de la web con la ruta de cada página, la tabla de nodos con estado y prioridad, la matriz de servicio por sector con qué combinación merece página, las reglas de enlazado de cada silo, el menú y el mapa de redirecciones si hay que mover algo."
herramientas: ["Listado de servicios y páginas", "Clusters de keywords", "Google Search Console", "Sitemap XML"]
preguntas:
  - p: "¿Qué es un silo en SEO?"
    r: "Es un grupo de páginas sobre un mismo tema que se enlazan entre sí y apuntan a la página comercial de ese tema. La carpeta de la URL ayuda a entenderlo, pero lo que construye el silo son los enlaces: sin ellos tienes una carpeta, no un silo."
  - p: "¿Hago páginas por servicio o por sector?"
    r: "Depende de cómo busque tu comprador. La skill elige el eje principal mirando dónde están las consultas con intención comercial y deja el otro eje como cruce de segundo nivel, en vez de mezclar los dos criterios en el mismo nivel."
  - p: "¿Cuántos niveles de profundidad puede tener una web B2B?"
    r: "Los que haga falta, siempre que cualquier página comercial se alcance en tres clics o menos desde la home siguiendo enlaces reales. Si una página necesita más, el problema no es la profundidad: es que no está enlazada desde donde debería."
  - p: "¿Puedo cambiar la estructura de una web que ya posiciona?"
    r: "Sí, pero solo lo que mejore algo concreto. La skill entrega una lista de no tocar con las páginas que reciben tráfico o contactos y un mapa de redirecciones 1 a 1 para las que sí se mueven."
---

Esta skill diseña la arquitectura SEO de una web B2B: las secciones de primer nivel, qué páginas cuelgan de cada una, en qué ruta vive cada página, cuántos niveles de profundidad hay y cómo se enlazan entre sí para formar silos. Parte de tres cosas que ya tienes: la lista de servicios, los sectores a los que vendes y tus clusters de keywords.

Compensa antes de rediseñar la web, antes de abrir una línea de negocio nueva y cuando el sitio ha crecido a parches y nadie sabe ya dónde debería vivir la siguiente página.

## Para qué sirve

La arquitectura es la decisión que condiciona todo lo demás del SEO, y casi siempre se toma por descarte: alguien copia el menú de un competidor, el equipo de producto pide una sección, y dos años después hay cuatro caminos para llegar a lo mismo y ninguno para llegar a lo importante.

Hecha a mano, se cae por dos sitios. El primero es el organigrama: el árbol acaba pareciéndose a los departamentos de la empresa en vez de a las decisiones del comprador, y el visitante no sabe en qué sección buscar. El segundo es la matriz. Si vendes seis servicios a ocho sectores, la hoja de cálculo pide cuarenta y ocho páginas, se publican, y cuarenta son la misma página con el nombre del sector cambiado. Eso no reparte autoridad, la diluye.

Con un prompt suelto sale un árbol bonito y simétrico. El asistente rellena todas las celdas de la matriz porque un hueco parece un error, propone niveles que el CMS no sostiene y mueve rutas que hoy funcionan. En una web viva, ese árbol cuesta más de lo que arregla.

## Cómo trabaja

El orden va de lo que no se puede deshacer a lo que sí.

Primero fija el escenario: web nueva, rediseño o ampliación. En los dos últimos, cada cambio de ruta tiene un coste, así que lo que funciona y está bien colocado entra directo en la lista de no tocar.

Después normaliza la oferta, antes de dibujar nada: fusiona lo que el comprador no distingue, separa lo que se vende por separado y traduce los nombres internos. De ahí salen las secciones de primer nivel, con un solo criterio de división por nivel.

Luego llega la decisión que de verdad cambia el tamaño de la web: la matriz de servicio por sector. Cada combinación necesita cumplir al menos dos de tres criterios (demanda propia, oferta distinta, prueba propia) para ser página. Si no, es un bloque dentro de la página del servicio.

Solo entonces tocan las rutas, la profundidad y los enlaces, que es donde se construye el silo de verdad: la carpeta ordena, pero lo que agrupa es que el padre enlace a sus hijos y que cada pieza de contenido apunte a la página comercial de su tema. Y al final, si había web, el mapa de redirecciones y las olas de publicación.

## Un ejemplo

```text
Usa la skill de arquitectura y silos de una web B2B.

Tenemos web en ejemplo.com y queremos rediseñarla. Vendemos
cuatro servicios de mantenimiento industrial (preventivo,
correctivo, predictivo y auditoría de instalaciones) a tres
sectores: alimentación, farmacéutico y automoción. Te paso el
listado de URLs actuales, los clusters de keywords que tenemos
agrupados y el export de Search Console de los últimos 6 meses.
Solo tenemos casos de cliente en alimentación y automoción.
```

Lo que devuelve es el árbol completo con la ruta de cada nodo, la tabla con el estado de cada página (crear, mantener, ampliar, fusionar, mover o retirar) y su prioridad, la matriz de los doce cruces de servicio y sector con la decisión de cada uno y el criterio que la sostiene, las reglas de enlazado de cada silo, el menú y el footer propuestos, la tabla de redirecciones 1 a 1 con la lista de páginas que no hay que tocar, y las olas en las que ejecutarlo.

## Cuándo no usarla

Si todavía no tienes las keywords agrupadas, la skill puede diseñar el árbol desde tu oferta, pero la decisión de qué combinaciones merecen página se queda en hipótesis: antes conviene montar los [clusters de keywords e intención B2B](/skills/clusters-keywords-b2b). Si lo que necesitas es saber qué keyword ataca cada una de tus páginas actuales, eso es otra tarea y se resuelve con el [mapa de keywords a URLs](/skills/mapa-keyword-url). Y si el árbol ya está bien y lo que falla son los enlaces entre páginas que ya existen, ve directo al [plan de enlazado interno](/skills/plan-enlazado-interno).

Tampoco la uses para decidir el diseño visual ni la maquetación de las páginas: esta skill llega hasta la estructura, el contenido de cada página es el paso siguiente. Los criterios de fondo están explicados en [arquitectura web para SEO en B2B](/blog/arquitectura-web-seo-b2b).
