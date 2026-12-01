---
title: "Cómo segmentar en LinkedIn Ads B2B: skill de audiencias"
description: "Cómo segmentar en LinkedIn Ads en B2B: una skill que convierte tu ICP en un mapa de audiencias con filtros, tamaños, exclusiones y presupuesto."
nombre: "Segmentación de audiencias en LinkedIn Ads"
tema: paid-social
pubDate: 2026-12-01
necesita:
  - "Descripción del ICP: sector, tamaño, país y situación"
  - "Qué vendes y qué problema resuelves"
  - "Ticket medio y ciclo de venta"
  - "Cargos reales de quien ha comprado, copiados del CRM"
  - "Presupuesto mensual y objetivo de la campaña"
entrega: "Un mapa de audiencias de LinkedIn Ads: qué públicos montar, con qué filtros exactos de ubicación, sector, tamaño, cargo, función y seniority, qué excluir en cada uno, cómo evitar que se solapen entre ellos, el orden de lanzamiento, el reparto de presupuesto y las reglas para decidir qué apagar."
herramientas: ["LinkedIn Campaign Manager", "Ficha de ICP", "Listado de cargos del CRM", "Listas de empresas y de clientes"]
preguntas:
  - p: "¿Es mejor segmentar por cargo o por función y seniority en LinkedIn Ads?"
    r: "Por cargo cuando el puesto está estandarizado y las variantes son pocas: ganas precisión y pierdes cobertura. Por función más seniority cuando los cargos cambian mucho de empresa a empresa. Lo que no hay que hacer es cruzar las dos cosas a la vez, porque te deja una audiencia diminuta y cara."
  - p: "¿De qué tamaño tiene que ser una audiencia de LinkedIn Ads?"
    r: "Del tamaño que aguante tu presupuesto sin que la gente vea el mismo anuncio demasiadas veces. La skill compara el tamaño que te da Campaign Manager con lo que vas a gastar y te dice qué filtro aflojar o apretar. La plataforma además exige un mínimo de miembros para poder lanzar y te lo indica en pantalla."
  - p: "¿Puedo segmentar por facturación o por el software que usa la empresa?"
    r: "No con los atributos de LinkedIn, porque eso no está en las páginas de empresa. Esos criterios se resuelven construyendo la lista de empresas fuera y subiéndola. La skill separa desde el principio lo que la plataforma sabe de lo que no, para que no intentes aproximarlo con sector y tamaño."
  - p: "¿Por qué me llegan leads que no encajan si la segmentación es correcta?"
    r: "Suele haber tres causas: faltan exclusiones (estudiantes, agencias, competidores, clientes), las opciones que amplían el alcance fuera de tus filtros están activadas, o la oferta atrae a un perfil distinto del que compra. La skill revisa las tres y te deja el desglose de a quién has impactado de verdad."
---

Esta skill convierte tu ICP en un mapa de audiencias de LinkedIn Ads listo para montar: qué públicos crear, con qué filtros exactos, qué excluir en cada uno y con cuánto presupuesto. Para segmentar en B2B parte del ticket medio y de los cargos reales que han comprado, no de lo que suena bien, y decide antes que nada si ese público se construye con una lista de empresas o con atributos de la plataforma.

Compensa cuando vas a abrir LinkedIn Ads por primera vez y no quieres quemar el presupuesto aprendiendo, y también cuando ya llevas meses invirtiendo y los leads que entran no se parecen a tus clientes.

## Para qué sirve

LinkedIn es caro por clic comparado con otros canales, así que el margen de error en la segmentación es pequeño. Cada impresión que se va a alguien que nunca va a comprar la pagas tú, y no se recupera con un anuncio mejor.

Hecho a mano, el ejercicio falla casi siempre por los mismos sitios. Se cruzan todos los filtros disponibles a la vez, cargo y función y seniority y skills, hasta dejar una audiencia de tres mil personas que se satura en dos semanas. O se hace lo contrario: quince sectores y todos los tamaños, para que el número grande dé tranquilidad, y el presupuesto se reparte entre gente que no tiene el problema. Se intenta segmentar por cosas que LinkedIn no sabe, como la facturación o el software que usan, aproximándolas con tramos de empleados. Se olvidan las exclusiones, así que entran estudiantes, agencias y tus propios clientes. Y se montan cinco audiencias que se solapan entre ellas, de modo que la misma persona entra en varias campañas y al final ninguna comparación sirve.

Con un prompt suelto sale una lista de cargos plausible y poco más. El asistente no sabe tu ticket, no sabe si tu universo de cuentas son doscientas o doscientas mil, y esas dos cosas son las que cambian la estructura entera.

## Cómo trabaja

El orden no es decorativo: cada paso descarta opciones del siguiente.

Primero separa lo que está en un perfil o en una página de empresa de lo que no. Todo lo que LinkedIn no sabe deja de ser un filtro y pasa a ser una lista de empresas que hay que construir fuera. Después decide el modo, lista o atributos, usando el ticket y el tamaño del universo de cuentas: con ticket alto y pocas cuentas, nombrarlas es más preciso que cualquier combinación de sector y tamaño.

Luego monta la base firmográfica (ubicación, sector, tamaño) y solo entonces la capa de persona, con un máximo de dos atributos y separando decisor de usuario cuando el mensaje tiene que ser distinto. Si el ICP todavía no está claro, antes de esto conviene pasar por la [skill para definir el ICP](/skills/definir-icp-b2b), porque una segmentación sin ICP es una lista de cargos bonita.

Con los tamaños en la mano, los compara con el presupuesto y dice qué aflojar o qué apretar, y cuántas audiencias puede sostener la cuenta de verdad. Sobre esto último, [cuánto presupuesto hace falta para que paid funcione en B2B](/blog/presupuesto-minimo-paid-b2b) explica por qué repartir poco dinero entre muchas campañas no deja aprender nada. Al final define exclusiones una por una, ordena las audiencias para que no se pisen y deja escritas las reglas de decisión antes de lanzar.

## Un ejemplo

```text
Usa la skill de segmentación de audiencias en LinkedIn Ads.

Vendemos un software de gestión de mantenimiento a empresas
industriales en España y Portugal. Ticket medio de 18.000 euros
al año, ciclo de cuatro meses, decide el director de
mantenimiento y firma el director de operaciones o el de planta.
Te pego los 40 cargos tal cual aparecen en las oportunidades
ganadas del último año, la lista de nuestros 60 clientes
actuales y la de 12 competidores. Presupuesto: 3.000 euros al
mes, objetivo formularios de leads. No tenemos lista de cuentas
objetivo.
```

Lo que devuelve es el mapa en tabla con cada audiencia y sus filtros listos para copiar en Campaign Manager, qué excluir en cada una, qué listas hay que preparar antes de lanzar, con cuáles empezar y con cuánto presupuesto, y qué mirar a las dos semanas para decidir si el problema es la audiencia, el mensaje o la oferta.

## Cuándo no usarla

Si las campañas ya están montadas y lo que falla es otra cosa (pujas, formato, formulario, seguimiento), esto no es lo que necesitas: mira [qué revisar y en qué orden para optimizar campañas de LinkedIn Ads](/blog/optimizar-campanas-linkedin-ads). Si tu comprador no está en LinkedIn de forma reconocible, porque su cargo no se declara o trabaja en empresas que no tienen página, ninguna segmentación lo arregla. Y si el presupuesto da para una sola campaña pequeña, no hace falta un mapa de ocho audiencias: la skill te lo va a decir, pero puedes ahorrarte el paso.
