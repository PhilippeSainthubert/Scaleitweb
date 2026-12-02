---
title: "Skill para enriquecer leads B2B sin herramientas de pago"
description: "Cómo enriquecer leads B2B sin herramientas: una skill que deduce sector, tamaño, cargo, patrón de email y señal, y marca qué campos quedan sin verificar."
nombre: "Enriquecer leads sin herramientas de pago"
tema: outbound
pubDate: 2026-12-02
necesita:
  - "Lista de leads con nombre, empresa y dominio"
  - "Tu ICP en una frase: empresas, tamaño, países y cargos"
  - "Para qué se usa cada campo: personalizar, filtrar o repartir"
  - "Emails corporativos ya confirmados de esos dominios"
  - "Cuántas cuentas hay y para cuándo"
entrega: "Una ficha por lead con sector, rango de tamaño, cargo, patrón de email corporativo y una señal de contexto fechada, con el estado de cada campo (verificado, deducido o vacío) y su fuente. Más la lista de huecos y el coste real por cuenta medido sobre una muestra."
herramientas: ["Web corporativa", "Perfiles públicos de LinkedIn", "Ofertas de empleo", "Aviso legal y registro mercantil", "CSV de leads"]
preguntas:
  - p: "¿Puede averiguar el email de alguien solo con su nombre y el dominio?"
    r: "Puede construir una dirección candidata si tienes al menos un email confirmado de ese dominio del que deducir el patrón. Sin ningún ejemplo no inventa nada. Y lo que devuelve va en una columna aparte, como hipótesis, para pasarlo por un verificador antes de enviar."
  - p: "¿Sustituye a una herramienta de enriquecimiento de pago?"
    r: "No, y a partir de cierto volumen deja de compensar. Funciona bien en listas de decenas o pocos cientos de cuentas priorizadas. La propia skill te mide los minutos por cuenta y el porcentaje de acierto por campo, para que decidas con un número si sigues a mano o pagas."
  - p: "¿Qué pasa con los campos que no consigue encontrar?"
    r: "Se quedan vacíos y aparecen en la lista de huecos con la razón. No se rellenan con una estimación ni con un apaño genérico: si falta el dato que personaliza el mensaje, la fila no entra en la secuencia."
  - p: "¿De dónde saca los datos?"
    r: "Solo de fuentes públicas: la web de la empresa, su aviso legal, ofertas de empleo, perfiles y publicaciones accesibles sin login, prensa y registro mercantil. Cada campo se entrega con la URL de la que salió."
---

Esta skill coge una lista con poco más que nombre, empresa y dominio y devuelve una ficha por lead con sector, rango de tamaño, cargo, patrón de email corporativo y una señal de contexto fechada. Enriquecer leads B2B sin herramientas de pago es posible en listas pequeñas y priorizadas, y lo que marca la diferencia no es dónde buscas, sino registrar qué has verificado y qué has deducido.

Compensa cuando acabas de montar una lista de cuentas objetivo y está medio vacía, cuando no quieres pagar una suscripción para cincuenta cuentas, o cuando vas a escribir a mano a un puñado de empresas que te importan de verdad.

## Para qué sirve

Una lista sin enriquecer no se puede ni filtrar ni personalizar. No sabes si esa empresa tiene el tamaño que compra, no sabes si la persona sigue en el puesto, y el email no lo tienes. Así que pasa una de dos cosas: se escribe a todo el mundo el mismo mensaje genérico, o la lista se queda en la carpeta.

Hecho a mano y sin método, el problema no es encontrar datos: es que los datos acaban mezclados con suposiciones y nadie recuerda cuáles eran cuáles. Tres semanas después, el campo de tamaño tiene un número que alguien estimó a ojo y se usa para calificar. Los fallos que más cuestan son concretos: enriquecer al grupo en vez de a la filial que compra, dar por bueno un cargo de hace dos años, y meter en la columna de email una dirección construida por patrón que nadie ha verificado y que se come los rebotes.

Con un prompt suelto la cosa empeora, porque un asistente rellena huecos. Te devuelve una tabla completa, coherente y en parte inventada, que es exactamente el formato en el que un dato falso pasa desapercibido.

## Cómo trabaja

El orden está pensado para gastar el tiempo donde cambia una decisión y para que nada salga sin fuente.

Empieza recortando: qué campos mueven de verdad una decisión (a quién escribes, qué le dices, por dónde) y qué cuentas merecen los minutos. Fija un cupo de tiempo por cuenta, porque una cuenta difícil se lleva la tarde.

Después resuelve la entidad antes que los datos: dominio raíz, redirecciones, filial contra grupo, marcas con varios dominios. Si esto se hace mal, el resto sale coherente y equivocado.

Solo entonces busca, en orden de fiabilidad: la web y su aviso legal para sector y país, las señales de tamaño en forma de rango y nunca de cifra exacta, y el cargo con la fecha de la señal que lo confirma.

El patrón de email se deduce de direcciones reales de ese dominio, no del patrón más común del mundo, y sale en su propia columna como hipótesis. La señal de contexto tiene que ser fechable y enlazable, o no es señal.

Cierra con una muestra de diez a veinte cuentas que mide minutos por cuenta y porcentaje de verificación por campo. Ese número es el que te dice si seguir a mano tiene sentido.

## Un ejemplo

```text
Usa la skill de enriquecer leads sin herramientas de pago.

Adjunto un CSV de 80 cuentas con: nombre, apellido, empresa y
web. Falta cargo, sector, tamaño y email.

Vendemos software de control de producción a fabricantes de
alimentación de 50 a 300 empleados en España. Compran director
de operaciones, responsable de planta y director industrial.

La secuencia personaliza con cargo y con una señal reciente.
Adjunto 12 emails confirmados de esas empresas, de contactos
que ya teníamos. Tengo dos días para esto.
```

Lo que devuelve es la tabla de leads con su sector descrito en una frase, el rango de tamaño con su fuente, el cargo con la fecha que lo confirma, la dirección candidata en una columna de hipótesis junto al patrón del que sale, la señal con su fecha y su URL, la tabla de estado campo a campo, la lista de huecos y una estimación de lo que cuesta terminar las cuentas que faltan.

## Cuándo no usarla

Si el volumen es de miles de registros y los necesitas mañana, esto no escala: ahí toca comparar [herramientas para encontrar emails y teléfonos B2B](/blog/mejores-herramientas-encontrar-emails-b2b) y pagar. Si lo que tienes es una lista sucia y repetida, antes de enriquecer hay que limpiar con [limpiar y deduplicar una lista de leads](/skills/limpiar-deduplicar-lista): enriquecer duplicados es pagar dos veces el mismo trabajo. Y si todavía no tienes a quién enriquecer, el paso previo es [construir una lista de prospección con señales](/blog/lista-prospeccion-con-senales).
