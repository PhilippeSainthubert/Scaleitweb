---
title: "Skill para escribir titles y meta descripciones SEO por CTR"
description: "Cómo escribir titles y meta descripciones para SEO: una skill que reescribe tu lote de URLs empezando por el peor CTR, sin duplicados."
nombre: "Reescritura de titles y meta descripciones"
tema: seo
pubDate: 2026-12-10
necesita:
  - "Export de Search Console por página, de tres meses o más"
  - "Export del crawler con title, meta, H1 y código de respuesta"
  - "Qué vende la empresa, a quién y nombre de marca"
  - "Idioma y país del público"
  - "Qué URLs son comerciales y cuáles de blog, si lo tienes"
entrega: "La tabla de URLs priorizadas por clics perdidos frente al CTR de tu propio sitio, con el title y la meta nuevos, sus caracteres contados y el motivo de cada cambio, más las páginas que no conviene tocar y por qué."
herramientas: ["Google Search Console", "Export de crawl", "Hoja de cálculo"]
preguntas:
  - p: "¿Cuántos caracteres debe tener un title y una meta descripción?"
    r: "La skill trabaja por defecto con titles de 30 a 60 caracteres y metas de 120 a 155, y respeta otro límite si tu equipo ya usa uno. Son referencias de trabajo: el buscador recorta por ancho en pantalla, no por número de caracteres."
  - p: "¿Por qué no reescribe todas las páginas del sitio?"
    r: "Porque la mayoría no lo necesita. Prioriza las URLs donde el CTR está por debajo de lo que consigue tu propio sitio en esa misma posición y las que tienen title o meta vacío o duplicado. Si un title funciona, lo deja como está."
  - p: "¿Me garantiza que va a subir el CTR?"
    r: "No. Estima los clics que una página pierde frente a la mediana de tu sitio para ordenar el trabajo, pero no promete cuántos se recuperan. Además, el buscador puede mostrar otro texto distinto del que escribes."
  - p: "¿Puedo usarla sin Search Console?"
    r: "Sí, pero solo para arreglar problemas visibles en el crawl: vacíos, duplicados, textos demasiado largos o cortos. Sin datos de rendimiento no puede priorizar por CTR y te lo dirá al principio."
---

Esta skill responde a cómo escribir titles y meta descripciones para SEO cuando no tienes una página, sino cincuenta o quinientas: reescribe los de un lote de URLs empezando por las que peor CTR tienen en Search Console para su posición, cuenta los caracteres y comprueba que ningún texto se repita entre páginas. Compensa cuando el sitio ya recibe impresiones, los titles se escribieron deprisa o con plantilla y quieres saber por dónde empezar sin tocarlo todo.

## Para qué sirve

El title y la meta son lo único que una persona ve de tu página antes de decidir si hace clic. Si una URL está en el puesto 5 y casi nadie la elige, el problema suele estar ahí y no en el contenido, y arreglarlo cuesta minutos.

Hecho a mano, falla por tres sitios. El primero es ordenar por CTR a secas: las páginas con CTR más bajo suelen ser las que están en la tercera página, donde el title no es el problema. El segundo es reescribir todo con la misma fórmula, "X: guía completa | Marca", que elimina los duplicados literales y deja cien titles que no se distinguen entre sí. El tercero es reescribir el title de una página que en realidad compite con otra del mismo sitio por la misma consulta: el cambio no sirve hasta que se decide cuál se queda.

Con un prompt suelto, el asistente aplica una curva de CTR sacada de cualquier estudio, mete cifras y promesas que la página no contiene y dice que el texto "tiene 58 caracteres" sin haberlos contado. Ninguna de las tres cosas resiste una revisión.

## Cómo trabaja

Primero limpia y cruza: une el export de Search Console con el del crawler, normaliza las URLs y saca del lote las que no dan 200, tienen noindex o apuntan con canonical a otra. Aparta las consultas de marca, porque inflan el CTR sin decir nada del snippet.

Después calcula la referencia: la mediana de CTR de tu propio sitio por tramo de posición. Con ella mide el hueco de cada URL y ordena por clics perdidos, que combina el hueco con las impresiones. Antes de culpar al snippet descarta otras causas: posición demasiado baja, intención que no encaja o dos páginas peleando por lo mismo. Si sospechas esto último, la [skill de canibalización con Search Console](/skills/canibalizacion-search-console) es la que lo resuelve.

Luego escribe. Para cada URL elige la consulta principal y el ángulo según la intención, y redacta title y meta con límites de caracteres y sin prometer nada que la página no tenga. Al final revisa el lote entero contra el resto del sitio: ni textos idénticos ni pares que solo cambien en una palabra.

El orden importa porque escribir es lo último. Si priorizas mal, reescribes con cuidado páginas que no lo necesitaban.

## Un ejemplo

```text
Usa la skill de reescritura de titles y meta descripciones.

Adjunto el export de Search Console de los últimos 4 meses por
página y por consulta, y el export del crawler con URL, title,
meta, H1 y código de respuesta. Vendemos software de control
horario para empresas de más de 50 empleados en España. La marca
es "Ejemplo". Las URLs comerciales son /producto, /precios y
/sectores/*, el resto es blog. Quiero cambiar unas 30 URLs en
esta tanda y no podemos usar "gratis" en ningún texto.
```

Lo que devuelve es la referencia de CTR de tu sitio por tramo de posición, la tabla de URLs ordenada por clics perdidos con el title y la meta actuales y nuevos, los caracteres contados de cada texto y el motivo del cambio, la lista de páginas que se quedan como están, los problemas que no se arreglan con un title (canibalización, intención equivocada, páginas fuera de índice) y cómo medir el efecto comparando dentro del mismo tramo de posición.

## Cuándo no usarla

Si el sitio tiene muy pocas impresiones, no hay base para calcular una referencia de CTR: la skill solo podrá arreglar vacíos y duplicados del crawl. Si lo que buscas es subir consultas que están rondando la segunda página, el title es solo una parte y encaja mejor la [skill de oportunidades en posiciones 4 a 20](/skills/oportunidades-posicion-4-20), que también mira cobertura y enlaces. Y si el crawl muestra problemas de indexación, canonicals o redirecciones a gran escala, empieza por la [auditoría técnica desde export de crawl](/skills/auditoria-tecnica-crawl): reescribir titles de páginas que Google no indexa es trabajo perdido.
