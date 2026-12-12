---
title: "Solapamiento de audiencias en campañas: la skill que lo detecta"
description: "Skill que detecta qué audiencias de Meta o LinkedIn Ads compiten entre sí o se canibalizan y devuelve la matriz de exclusiones a aplicar."
nombre: "Detección de solapamiento entre audiencias"
tema: paid-social
pubDate: 2026-12-12
necesita:
  - "Definición de cada audiencia y de sus exclusiones actuales"
  - "Qué contiene cada lista o audiencia personalizada"
  - "Export de entrega por conjunto y semana de 4 a 8 semanas"
  - "Porcentajes de la herramienta de solapamiento de Meta, si los tienes"
  - "Leads u oportunidades del CRM por campaña, si los tienes"
entrega: "El inventario de audiencias, los pares que se solapan con su efecto en el gasto y la matriz de exclusiones a aplicar, con el motivo de cada celda y el orden en que conviene aplicarlas."
herramientas: ["Definiciones de audiencias", "Exports de entrega", "Herramienta de solapamiento de Meta", "LinkedIn Campaign Manager", "CRM"]
preguntas:
  - p: "¿Qué porcentaje de solapamiento entre audiencias es demasiado?"
    r: "No hay un umbral oficial. La skill usa un criterio de trabajo, vigilar a partir del 20 % y decidir por encima del 40 %, pero lo que decide es si el solapamiento se nota en los datos: CPM que sube cuando arranca el otro conjunto, alcance duplicado o un conjunto que deja de gastar."
  - p: "¿Hay que excluir siempre el retargeting de la prospección?"
    r: "En casi todas las cuentas B2B sí, porque si no la prospección se lleva conversiones de gente que ya estaba en el embudo. La excepción es cuando excluir deja la prospección sin volumen para gastar; entonces la skill propone fusionar en lugar de excluir."
  - p: "¿Sirve si no uso la herramienta de solapamiento de Meta?"
    r: "Sí. Con los exports de entrega compara el alcance de cada conjunto con el de la campaña, y sin números trabaja por definición. En ese caso marca cada conclusión como estimación y no como dato medido."
---

Esta skill detecta el solapamiento de audiencias en tus campañas de paid social y te dice cuál importa. Cruza las definiciones de cada audiencia con los datos de entrega, separa el solapamiento inofensivo del que hace competir a dos conjuntos de anuncios entre sí o desvía presupuesto, y devuelve la matriz de exclusiones a aplicar.

Compensa cuando la cuenta ha ido creciendo por capas, con prospección, varios retargetings, lookalikes y listas del CRM montados en momentos distintos, y nadie ha revisado de golpe quién excluye a quién. También cuando el CPM sube cada vez que se lanza una audiencia nueva y no está claro si es la subasta o la propia cuenta pujando contra sí misma.

## Para qué sirve

En B2B las audiencias son pequeñas, así que se pisan con facilidad. Un retargeting de visitantes de la web está dentro de la audiencia amplia de prospección si nadie lo excluye. Un lookalike contiene parte de su lista de origen. Dos segmentaciones por cargo y por sector describen a la misma gente con otras palabras. Y la lista de clientes sigue recibiendo anuncios de captación porque se subió para otra cosa y nunca se usó como exclusión.

El daño es de tres tipos: conjuntos que compiten en la misma subasta por las mismas personas, prospección que se atribuye conversiones de gente que ya estaba en el embudo y gasto en clientes u oportunidades abiertas que no hace falta captar.

Cuando se revisa a mano o con un prompt suelto suelen pasar dos cosas. La primera, tratar cualquier porcentaje de solapamiento como un problema y excluir en cadena hasta dejar audiencias sin volumen para gastar. La segunda, culpar al solapamiento de una subida de CPM que viene del mercado y se ve igual en los conjuntos que no se solapan con nada.

## Cómo trabaja

Empieza por el inventario: cada conjunto con su fase, lo que incluye, lo que excluye hoy y si la plataforma puede ampliar la segmentación por su cuenta, porque eso invalida cualquier conclusión sobre la definición.

Después cruza las audiencias por pares y clasifica cada solapamiento por su tipo: contención, mismas personas con otro criterio o embudo sin cortar. Solo entonces mide, con la mejor fuente que haya: la herramienta de solapamiento de Meta, la diferencia entre el alcance sumado de los conjuntos y el de la campaña, o la definición si no hay números.

El paso que separa esta skill de una lista de exclusiones genérica es buscar el efecto en el export semanal. Un solapamiento sin efecto visible se documenta y se deja. Uno con efecto se resuelve dando la gente común a la audiencia más pequeña y de mayor intención, en un orden fijo: clientes, oportunidades abiertas, retargeting caliente, retargeting templado y prospección.

Antes de proponer cada exclusión comprueba qué tamaño queda, si la lista está al día, si la plataforma reconoce suficientes filas y si las ventanas de días encajan. Si excluir rompe un conjunto, propone fusionar.

## Un ejemplo

```text
Usa la skill de detección de solapamiento entre audiencias.

Tenemos en Meta Ads cuatro conjuntos: prospección por intereses
(software de RR. HH., dirección de personas), lookalike de clientes,
retargeting de visitantes de 90 días y retargeting de la página
de precios de 30 días. Te pego la definición de cada uno con sus
exclusiones actuales y el export por conjunto y semana de las
últimas 6 semanas.

También te paso lo que da la herramienta de solapamiento para
prospección contra lookalike y el alcance de la campaña completa.
Vendemos software de nóminas a empresas de 50 a 500 empleados.
```

Devuelve el veredicto con los pares que se solapan con efecto y las exclusiones de embudo que faltan, la tabla de pares con el tipo, la fuente del dato y la señal que lo confirma, la matriz de exclusiones con una nota por celda y el orden en que aplicarlas, con la métrica que conviene vigilar las dos semanas siguientes. Lo que no se puede medir con el material enviado aparece como estimación o como pendiente de verificar.

## Cuándo no usarla

No diseña la cuenta desde cero. Si lo que falta es decidir cuántas campañas y audiencias puede alimentar tu presupuesto, empieza por la [estructura de cuenta de paid social](/skills/estructura-cuenta-paid-social-b2b) y usa esta skill cuando ya esté en marcha.

No define los mensajes ni las ventanas del retargeting. Para ordenar las audiencias por intención con su mensaje y su frecuencia está el [plan de retargeting para ciclos largos B2B](/skills/plan-retargeting-paid-social-b2b).

Y no sirve para buscadores: cuando lo que compite son campañas de Google Ads por la misma consulta, la herramienta adecuada es la de [canibalización de keywords entre campañas](/skills/canibalizacion-palabras-google-ads). Tampoco mide el solapamiento entre plataformas distintas, porque Meta y LinkedIn no comparten datos de alcance entre sí.
