---
title: "Skill para montar listas de palabras clave negativas B2B"
description: "Cómo montar listas de palabras clave negativas compartidas por tema en Google Ads: una skill que las construye desde tus términos de búsqueda y tu ICP."
nombre: "Listas de negativas compartidas"
tema: google-ads
pubDate: 2026-12-02
necesita:
  - "Export del informe de términos de búsqueda de 90 a 180 días"
  - "Notas de cliente ideal: a quién vendéis y qué es una conversión buena"
  - "Lo que no vendéis aunque se parezca"
  - "Lista de campañas activas con su tipo y su objetivo"
  - "Las listas de negativas que ya existen y a qué campañas se aplican"
entrega: "Un juego de 4 a 8 listas de negativas por tema, con sus entradas y concordancias probadas contra el export, la matriz de qué lista se aplica a qué campaña, los conflictos con keywords activas y la hoja maestra para mantenerlas."
herramientas: ["Informe de términos de búsqueda", "Notas de cliente ideal", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué diferencia hay entre una lista compartida y una negativa de campaña?"
    r: "La lista compartida es para lo que nunca va a ser vuestro en ninguna campaña: empleo, académico, público particular. La negativa de campaña es para lo que molesta ahí pero sirve en otro sitio, como las consultas de marca fuera de la campaña de marca. La skill usa esa prueba para decidir dónde va cada entrada."
  - p: "¿Cuántas listas conviene tener?"
    r: "Entre 4 y 8 en la mayoría de cuentas B2B. Con menos acabas con una lista cajón de sastre donde nadie encuentra nada, y con más nadie sabe en cuál buscar una entrada cuando hay que revisarla o quitarla."
  - p: "¿Puedo reutilizar las listas en otra cuenta del mismo sector?"
    r: "La estructura de temas sí, las entradas no sin probarlas antes. Una palabra que es ruido en una cuenta puede ser la consulta que mejor convierte en la de al lado, así que el juego se vuelve a pasar contra el export de la cuenta nueva."
  - p: "¿Sirve si todavía no tengo histórico de términos?"
    r: "Sirve a medias. Se puede montar la estructura y el núcleo de cada lista desde el perfil de cliente ideal, pero todas las entradas quedan marcadas como supuesto porque no hay datos contra los que probarlas."
---

Esta skill monta el juego de listas de palabras clave negativas compartidas de una cuenta de Google Ads B2B: agrupa las exclusiones por temas estables como empleo, formación, público particular, geografía fuera de mercado u homonimias, y asigna cada lista a las campañas donde tiene sentido. Las entradas salen de dos fuentes, el histórico de términos de búsqueda y el perfil de cliente ideal, y ninguna se da por buena sin probarla antes contra el propio export.

Compensa cuando llevas meses añadiendo negativas sueltas campaña a campaña, nadie recuerda por qué está ahí la mitad de ellas y cada campaña nueva empieza desde cero repitiendo las mismas exclusiones.

## Para qué sirve

Las negativas sueltas no escalan. Se añaden en caliente, en la campaña que se estaba mirando ese día, y al cabo de un año tienes la misma exclusión de "trabajo" en seis campañas, ninguna en la séptima y una lista compartida llamada "negativas generales" con mil entradas que nadie se atreve a tocar. Cuando lanzas una campaña nueva, vuelves a pagar los mismos clics de empleo y de estudiantes que ya pagaste hace dos años.

Hecho a mano, el fallo no suele ser de palabras sino de arquitectura: no está claro qué criterio mete una exclusión en la cuenta entera y cuál la deja en una campaña. Sin esa regla, todo acaba en la lista global, incluidas cosas que mañana querrás servir, como las consultas de competencia o las informacionales cuando montes una campaña de captación temprana.

Con un prompt suelto suele salir una lista plana de doscientas palabras, sin temas, sin concordancias, sin decir a qué campañas se aplica y sin haber comprobado si alguna de esas palabras aparece en consultas que hoy convierten. Eso no es una arquitectura de negativas, es un riesgo de apagar tráfico bueno de golpe.

## Cómo trabaja

Primero inventaría lo que ya hay y busca el daño antes que la mejora: duplicados entre listas, entradas sin motivo y, sobre todo, exclusiones actuales que estarían bloqueando términos que convierten.

Después define los temas, antes de escribir ni una palabra. Cada tema tiene que pasar una prueba: si puede existir, hoy o en los próximos seis meses, una campaña donde quieras servir en esa consulta, entonces no va a lista compartida. Esa prueba es la que evita que la lista global se coma decisiones futuras.

Solo entonces rellena. Del export salen las entradas probadas, empezando por los términos que acumulan el 80% del coste. Del [perfil de cliente ideal](/skills/definir-icp-b2b) salen las preventivas, marcadas como supuesto y separadas de las anteriores, porque son hipótesis y hay que revisarlas a los 60 días.

Cada entrada se prueba contra el export entero, no contra su tema: qué términos caerían, cuánto coste y cuántas conversiones. Luego viene la matriz de lista por campaña, el cruce con las keywords activas para detectar las que se quedarían sin servir, y dos números de cobertura: cuánto coste irrelevante bloquea el juego y cuánto coste con conversiones bloquea por error, que tiene que ser cero.

## Un ejemplo

```text
Usa la skill de listas de negativas compartidas.

Adjunto el export de términos de los últimos 180 días con
campaña, keyword, clics, coste y conversiones, y el listado
de mis 3 listas actuales con sus entradas. Vendemos software
de gestión documental a asesorías de más de 10 empleados en
España. Conversión buena: demo solicitada. No vendemos
formación, ni versión para autónomos, ni fuera de España.
Tenemos campaña de marca aparte y no pujamos a competidores.
```

Lo que devuelve es el diagnóstico de las listas que ya tenías, el catálogo de listas nuevas con la regla de pertenencia de cada una, la tabla de entradas con su concordancia y lo que bloquea cada una en tu export, la matriz de qué lista va a qué campaña, los choques con keywords activas y la hoja maestra en CSV con el motivo y el responsable de cada entrada.

## Cuándo no usarla

Si lo que necesitas es la revisión de este mes, esto es demasiado: lo tuyo es la [skill de limpieza de términos de búsqueda B2B](/skills/limpieza-terminos-busqueda-b2b), que clasifica un export y devuelve las negativas de esa tanda. Esta se usa una vez para montar la estructura, y luego la alimentas con cada revisión.

Si el problema es que dos campañas se reparten la misma consulta, no es cuestión de excluir sino de decidir a quién pertenece, y eso lo resuelve la [skill de canibalización de keywords entre campañas](/skills/canibalizacion-palabras-google-ads). Y si la cuenta tiene poco gasto acumulado, las listas saldrán casi todas de hipótesis sobre tu cliente ideal: se pueden montar, pero no estarán probadas contra nada.
