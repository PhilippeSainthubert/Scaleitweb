---
title: "Cómo calcular el TAM, SAM y SOM de tu mercado en España: skill"
description: "Skill que estima el mercado total, accesible y alcanzable de una empresa B2B en España con tu ICP, fuentes públicas, supuestos a la vista y sensibilidad."
nombre: "Dimensionar el mercado TAM SAM SOM"
tema: estrategia
pubDate: 2026-12-10
necesita:
  - "Qué vendes, a quién y cómo cobras"
  - "Criterios del ICP: sector, tamaño y geografía"
  - "Ingreso anual medio por cliente, mejor por tramo"
  - "Tamaño del equipo comercial y tasas del embudo"
  - "Recuentos de empresas por sector y tamaño, si ya los tienes"
entrega: "TAM, SAM y SOM en cuentas y en euros al año con rango bajo, base y alto, la tabla de supuestos con su origen y el análisis de qué supuesto mueve más el resultado."
herramientas: ["Directorios de empresas", "Datos sectoriales públicos", "Criterios de ICP"]
preguntas:
  - p: "¿Qué diferencia hay entre TAM, SAM y SOM?"
    r: "El TAM es todo el gasto posible en lo que vendes si todas las empresas con el problema te compraran. El SAM es la parte que tu oferta y tu canal pueden atender hoy. El SOM es lo que puedes ganar de forma realista en un horizonte, limitado por tu capacidad comercial y por la competencia."
  - p: "¿Es mejor calcular el mercado de arriba abajo o de abajo arriba?"
    r: "De abajo arriba: contar las cuentas que encajan y multiplicarlas por lo que paga una cuenta típica. Partir de un informe global y aplicarle un porcentaje para España da cifras grandes que nadie puede defender. La skill usa el método de arriba abajo solo como contraste."
  - p: "¿Qué porcentaje del mercado es un SOM razonable?"
    r: "No hay un porcentaje estándar. La skill calcula el SOM por capacidad (cuentas que tu equipo puede trabajar por la conversión real) y por cuota frente a los competidores, y se queda con la cifra menor."
  - p: "¿Puedo usarla si todavía no tengo clientes?"
    r: "Sí, pero el valor por cuenta saldrá del precio de lista y quedará marcado como supuesto de confianza baja. El recuento de cuentas sigue siendo útil por sí solo para decidir si el segmento merece la pena."
---

Para calcular el TAM, SAM y SOM de un mercado B2B en España hay que contar cuántas empresas encajan en tu ICP y multiplicarlas por lo que paga al año una cuenta típica, recortando en cada nivel por lo que puedes servir y por lo que puedes ganar. Esta skill hace ese cálculo con fuentes públicas de empresas por sector y tamaño, deja cada supuesto escrito con su origen y devuelve rangos en lugar de una cifra única.

Compensa cuando tienes que defender el tamaño de un mercado ante dirección o inversores, cuando estás decidiendo si entrar en un segmento nuevo o cuando quieres saber si tu objetivo comercial cabe en el mercado que realmente puedes alcanzar.

## Para qué sirve

La slide de mercado es de las que más se inventan. El patrón típico es coger un informe de mercado global, aplicarle un porcentaje para España, otro para el segmento, y decir que con el 1% ya sale el negocio. Nadie puede comprobar ninguno de esos porcentajes y la cifra final se cae en la primera pregunta.

Cuando se hace a mano con datos reales, los errores son otros. Se cuentan todas las empresas del sector, incluidas las que no tienen asalariados, que en muchos sectores son la mayoría y no van a comprar un producto B2B. Se suman códigos de actividad que se solapan. Se aplica un valor medio por cliente inflado por dos cuentas grandes a miles de microempresas. Y el SOM se elige al final para que cuadre con el plan, en lugar de salir de la capacidad del equipo.

Un prompt suelto suele empeorarlo: devuelve cifras de mercado con aspecto de dato y sin fuente, o recuentos de empresas que no existen en ninguna estadística.

## Cómo trabaja

Primero fija la unidad: qué es una cuenta (empresa, grupo o sede) y qué es el valor (lo que esa cuenta gastaría al año en lo que vendes, no su facturación). Sin esto, los tres niveles se miden en cosas distintas.

Después cuenta el universo. Traduce cada sector del ICP a códigos de actividad, busca recuentos por tramo de asalariados en fuentes públicas como el directorio de empresas del INE o datos de asociaciones sectoriales, y anota fuente y año de cada número. Filtra por tamaño antes que por nada, porque es lo que más infla el resultado. Si te encaja trabajar antes los criterios, la skill para [definir el ICP B2B](/skills/definir-icp-b2b) los saca de tus clientes actuales.

Con las cuentas contadas, asigna el valor por tramo de tamaño usando tus clientes reales, y calcula el TAM. Luego aplica los filtros del SAM uno a uno (geografía que cubres, requisitos del producto, tecnología, exclusiones) dejando visible cuánto quita cada uno.

El SOM se calcula por dos caminos: por capacidad comercial y por cuota frente a la competencia. Se queda el menor, y si difieren mucho se explica por qué. Al final, cada supuesto recibe un valor bajo, base y alto, y la sensibilidad ordena cuáles mueven más el resultado: esos son los que hay que verificar antes de presentar nada.

El orden importa porque cada nivel es un recorte del anterior. Si el universo está mal contado, todo lo de debajo hereda el error, por muy bien razonado que esté el SOM.

## Un ejemplo

```text
Usa la skill de dimensionar el mercado TAM SAM SOM.

Vendemos un software de gestión de mantenimiento para
plantas industriales, por suscripción anual por planta.
ICP: fabricantes de alimentación, química y plásticos
de 50 a 500 empleados, en la península.

Tenemos 18 clientes. Te pego el export con sector,
empleados e ingreso anual de cada uno.

Somos dos comerciales y una persona haciendo prospección.
De cada 100 cuentas contactadas acabamos cerrando unas 3,
según el CRM del último año.

Lo necesito para la ronda: horizonte de tres años.
```

Lo que devuelve es un resumen con las tres cifras en cuentas y en euros con su rango, la tabla del embudo de mercado con fuente y año de cada recuento, la correspondencia entre sectores y códigos de actividad, la tabla de supuestos con su confianza, el SOM calculado por capacidad y por cuota, la sensibilidad ordenada y la lista de datos que conviene verificar. En este caso señalaría, por ejemplo, que el valor por planta depende de un supuesto sobre cuántas plantas tiene cada empresa, y que es de los que más mueven el resultado.

## Cuándo no usarla

No sustituye a un estudio de mercado con trabajo de campo. Si la decisión depende de cuánto está dispuesto a pagar el mercado o de qué parte ya resuelve el problema con otra solución, eso hay que preguntarlo, y la skill solo lo dejará como supuesto.

Tampoco sirve bien para mercados donde las fuentes públicas no recogen la unidad de compra: perfiles profesionales, departamentos concretos dentro de empresas o nichos que no tienen código de actividad propio. Ahí el recuento dependerá de una herramienta de prospección y de cómo la filtres.

Y no es una previsión de ventas. El SOM es un techo bajo unos supuestos; para saber cuántos leads y reuniones necesitas para un objetivo concreto, usa el [modelo de crecimiento de pipeline](/skills/modelo-crecimiento-pipeline). Para pasar del recuento a la lista de cuentas con nombre, el siguiente paso es [construir la lista de cuentas objetivo](/skills/lista-cuentas-objetivo).
