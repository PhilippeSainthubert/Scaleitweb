---
title: "Cómo crear un glosario SEO para una web B2B: skill"
description: "Skill que convierte tu lista de términos en un plan de glosario SEO B2B: qué entradas crear, con qué plantilla y cómo enlazan con tus páginas comerciales."
nombre: "Plan de glosario y páginas de definición"
tema: seo
pubDate: 2026-12-13
necesita:
  - "Lista de términos del sector y del producto"
  - "Qué vendes y a quién"
  - "Sitemap o lista de URLs con las páginas comerciales marcadas"
  - "Export de keywords o consultas de Search Console (opcional)"
  - "Preguntas reales de clientes (opcional)"
entrega: "La tabla de términos con la decisión de cada uno, las fichas del primer lote de entradas, la plantilla de entrada, el mapa de enlaces hacia las páginas comerciales y lo pendiente de verificar."
herramientas: ["listado de términos", "keyword research", "Search Console", "sitemap"]
preguntas:
  - p: "¿Un glosario sirve para el SEO de una web B2B?"
    r: "Sirve cuando sus entradas responden búsquedas de definición que hace tu comprador y le llevan a la página que vende. Si es una lista de definiciones genéricas que nadie enlaza, suma páginas finas y poco más."
  - p: "¿Cuántas entradas debería tener un glosario?"
    r: "Las que tengan relación con lo que vendes y algo propio que contar, que suelen ser bastantes menos que los términos de la lista. La skill propone empezar con un lote pequeño, medirlo y ampliar después."
  - p: "¿Cada término necesita su propia página?"
    r: "No. La skill separa los términos que merecen URL propia de los que bastan como definición breve en la página índice, los que piden un artículo completo y los que ya cubre otra página del sitio."
---

Para crear un glosario SEO en una web B2B, primero hay que decidir qué términos merecen una entrada: los que tu comprador busca como definición, tienen relación con lo que vendes y te permiten decir algo que no diga un diccionario. Esta skill parte de tu lista de términos del sector y del producto, tu sitemap y, si los tienes, tus datos de búsqueda, y devuelve el plan completo: qué entradas crear, con qué estructura y cómo enlazan con las páginas comerciales.

Compensa cuando alguien ha propuesto "hacer un glosario" y hay una lista larga de términos, pero nadie ha mirado cuáles tienen demanda, cuáles ya cubre el blog y cuáles le quitarían el sitio a una página de servicio.

## Para qué sirve

El glosario es una de las piezas que más fácil se hacen mal. El patrón habitual: se copia la lista de términos que usa el equipo, se genera una definición de dos párrafos para cada uno y se publican cien páginas de golpe. Muchas son jerga interna que nadie busca, otras repiten lo que ya dice un artículo del blog, y alguna posiciona por la consulta con la que debería posicionar la página que vende.

Hecho a mano, también se suele olvidar el enlazado. Las entradas quedan colgadas de una página índice, sin enlaces desde las páginas comerciales ni hacia ellas, y el tráfico que traen no llega a ningún sitio.

Con un prompt suelto el resultado es parecido pero más rápido: definiciones correctas y genéricas, intercambiables con las de cualquier competidor, y alguna afirmación técnica o normativa que suena bien y nadie ha validado.

## Cómo trabaja

La skill va de descartar a estructurar.

Primero limpia la lista: fusiona siglas, plurales y versiones en inglés, y separa conceptos del sector, categorías de producto, nombres propios de funcionalidades y jerga interna. Los dos últimos casi nunca son glosario.

Después mira la demanda y, sobre todo, la intención: si en los resultados de búsqueda dominan definiciones, hay sitio para una entrada; si dominan guías largas, toca artículo; si dominan proveedores y precios, esa búsqueda es de una página comercial. Luego cruza cada término con tu sitemap para no duplicar lo que ya existe.

El paso que más decide es la puntuación: relación con la venta de 1 a 3 y cuántos elementos propios hay (un ejemplo real, un error frecuente, una diferencia con un término que se confunde). Con eso cada término acaba en página propia, definición dentro del índice, artículo o descarte.

Al final define la plantilla de entrada, con una definición de una o dos frases que se entienda sola (útil también para que la IA pueda citarla, como se explica en [cómo escribir contenido que la IA pueda citar](/blog/escribir-para-que-la-ia-te-cite)), y el mapa de enlaces: cada entrada a una página comercial, a sus entradas hermanas, y las páginas comerciales de vuelta a la entrada en la primera mención del término.

El orden importa porque el error caro no es escribir mal una entrada, es crear entradas que no deberían existir.

## Un ejemplo

```text
Usa la skill de plan de glosario y páginas de definición.

Somos un software de gestión de flotas para empresas de
transporte y distribución en España. Te paso:
- Una lista de 80 términos sacada de nuestra web, la
  documentación y las llamadas de ventas.
- El sitemap, con las páginas de producto y de solución
  marcadas.
- Las consultas de Search Console de los últimos 6 meses.
Ya tenemos un artículo largo sobre telemática.
```

Devuelve el veredicto con cuántos términos se quedan y en qué forma, la tabla de términos con su tipo, intención, página que ya los cubre y decisión, las fichas del primer lote con title, definición propuesta y página comercial de destino, la plantilla de entrada y el mapa de enlaces. En un caso así, términos como el de telemática irían al artículo que ya existe en lugar de a una entrada nueva. Es un ejemplo ilustrativo: las decisiones salen de tus datos.

Si después quieres revisar el enlazado del resto del sitio, la skill de [plan de enlazado interno](/skills/plan-enlazado-interno) propone enlaces entre páginas existentes con su párrafo exacto.

## Cuándo no usarla

No sirve para fijar cómo escribe tu equipo cada término, qué variantes evitar o cómo se llaman las funcionalidades en los textos. Eso es un glosario editorial interno, y lo cubre la skill de [glosario editorial y uso de términos](/skills/glosario-editorial-y-uso-de-terminos).

No redacta el glosario entero. Entrega el plan y las fichas; las entradas se escriben después, con el material que aporte el equipo.

Y si la lista de términos es corta y casi todos tienen intención comercial, la skill lo dirá: lo que necesitas son mejores páginas de servicio, no un glosario.
