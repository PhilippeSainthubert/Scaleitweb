---
title: "Cómo escribir una newsletter B2B de sector con IA: skill de redacción"
description: "Skill que convierte enlaces, titulares y notas sueltas en una edición de newsletter B2B de sector, con criba, comentario propio y un cierre con una sola acción."
nombre: "Edición de newsletter de sector"
tema: email
pubDate: 2026-12-03
necesita:
  - "Los enlaces, titulares y notas que has ido guardando"
  - "A quién llega la newsletter y qué decide esa persona"
  - "La promesa, la frecuencia y la fecha de este envío"
  - "Tus secciones fijas y la extensión habitual, si las tienes"
  - "Qué quieres que pase con este envío"
entrega: "Una edición completa lista para pegar en el editor de tu plataforma: tres asuntos con preencabezado, apertura, pieza principal, piezas secundarias con tu comentario, breves y cierre con una acción, más la tabla de qué entró, de dónde sale y qué se quedó fuera."
herramientas: ["Beehiiv", "Substack", "Mailchimp", "Enlaces y notas guardadas", "Export de clics de tu plataforma de email"]
preguntas:
  - p: "¿Cómo escribo una newsletter B2B de sector con IA sin que suene a agregador de titulares?"
    r: "Obligando a que cada pieza lleve comentario propio. La skill no deja entrar nada de lo que no puedas escribir dos líneas que no estén ya en la fuente, y reparte el espacio en pieza principal, secundarias y breves en vez de dar un párrafo a todo."
  - p: "¿Puede buscar ella las noticias del sector?"
    r: "No. Trabaja con el material que le pegues: enlaces, titulares, capturas o notas. Si tu asistente tiene búsqueda web puede abrir lo que le pases, pero la selección de fuentes sigue siendo tuya."
  - p: "¿Qué pasa si no puede abrir uno de los enlaces?"
    r: "No lo resume. Lo trata como titular más lo que tú le cuentes, lo deja marcado en la lista de comprobaciones y tú decides si entra antes de enviar."
  - p: "¿Respeta las secciones fijas que ya tengo?"
    r: "Sí, si se las pasas manda tu estructura. Y si una sección se queda sin material que pase la criba, te lo dice y la salta en lugar de rellenarla."
---

Esta skill escribe una edición completa de newsletter B2B de sector a partir de los enlaces, titulares y notas sueltas que le pegues, con apertura, pieza principal, secciones comentadas, breves y cierre. El trabajo de fondo no es redactar: es decidir qué entra, qué pesa más y qué aportas tú encima de cada noticia.

Compensa cuando tienes la carpeta de enlaces llena y la edición te sale siempre igual, cinco titulares resumidos en dos líneas cada uno, o cuando se te va la tarde del jueves peleándote con un email que luego nadie clica.

## Para qué sirve

Una newsletter de curación sectorial se juega todo en dos sitios: el filtro y el comentario. El filtro es lo que hace que el lector no tenga que mirar esas quince fuentes él mismo. El comentario es lo que hace que te lea a ti y no al boletín de la asociación del sector.

Hecho a mano se cae casi siempre por lo mismo. Se incluye todo lo que se ha guardado, porque descartar duele, y se le da a cada pieza el mismo espacio, así que no hay jerarquía y nadie sabe qué es lo importante de la semana. El comentario se queda en "interesante para el sector" y en "habrá que estar atentos", que es la forma educada de no decir nada.

Con un prompt suelto aparecen dos problemas más serios. El primero es que el asistente resume enlaces que no ha abierto, y acabas publicando afirmaciones que no puedes defender si alguien responde preguntando de dónde sale ese dato. El segundo es la fecha: la curación caduca, y sin un control de cuándo se publicó cada cosa es fácil colar en la edición de esta semana algo de hace dos años que está recirculando.

## Cómo trabaja

Primero hace inventario con fuente y fecha de cada pieza, y anota si está leída entera, solo por el titular o resumida por ti. Ese orden importa: sin saber de cuándo es algo, no se puede decidir si es noticia.

Luego criba con tres filtros puntuados de 0 a 2: si cambia alguna decisión del lector en los próximos meses, si es nuevo de verdad o es lo que ya ha contado todo el sector, y si puedes añadir dos líneas que no estén en la fuente. Este último es eliminatorio. Si no tienes nada que decir sobre una noticia, no es tuya.

Después reparte lo que sobrevive en tres niveles, una pieza principal, dos a cuatro secundarias y las breves, y escribe cada comentario en tres movimientos: qué ha pasado, por qué le importa a quien lee y qué harías tú. Solo al final busca el hilo común para la apertura y cierra con una sola acción. Montar la apertura antes de tener las piezas es lo que produce esos "esta semana hablamos de muchas cosas" que no dicen nada.

Es trabajo de edición. Si lo que necesitas es decidir los temas del trimestre, eso lo hace el [calendario editorial de newsletter](/skills/calendario-newsletter-b2b). Si tu formato no es de curación sino de una sola idea desarrollada, la skill que encaja es la de [newsletter B2B desde material disperso](/skills/newsletter-b2b-semanal). Y los asuntos los entrega como tres opciones con el recomendado marcado, listos para probarlos con la skill de [asuntos de email y test A/B](/skills/asuntos-email-ab-test).

## Un ejemplo

```text
Usa la skill de edición de newsletter de sector.

Newsletter quincenal para responsables de mantenimiento de
plantas de alimentación. Vendemos software de mantenimiento
predictivo. Envío del jueves. Objetivo: que respondan
contando cómo llevan hoy el registro de averías.

Material:
- Enlace a una guía de una asociación del sector sobre
  requisitos de registro. No sé si aplica a plantas pequeñas.
- Nota de prensa de un competidor que anuncia integración
  con sensores.
- Informe anual de un fabricante de maquinaria (PDF largo).
- Captura de un grupo del sector quejándose de los plazos
  de repuestos.
- Dato propio: de los últimos seis clientes, cinco seguían
  con el parte de avería en papel.
```

Lo que devuelve es la pieza principal elegida con su motivo, tres asuntos con preencabezado, la edición completa en texto plano, la tabla de qué pieza entró con su fuente y su fecha, lo que se quedó fuera y en qué filtro cayó, y la lista de lo que tienes que comprobar antes de darle a enviar, empezando por si esa guía aplica de verdad a tus lectores.

## Cuándo no usarla

Si no tienes material propio ni criterio sobre el sector, no la uses. Con cinco enlaces ajenos y ningún comentario que sostener, lo que sale es un recorte de prensa, y eso el lector ya lo tiene gratis en otro sitio.

Tampoco sirve para emails automáticos que se disparan por comportamiento, ni para una newsletter de producto donde lo que toca contar son tus propias novedades. Y no busca las noticias por ti: la selección de fuentes sigue siendo trabajo tuyo, la skill empieza cuando ya tienes el montón delante.
