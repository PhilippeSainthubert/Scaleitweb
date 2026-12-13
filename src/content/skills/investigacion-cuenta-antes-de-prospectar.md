---
title: "Investigar una empresa antes de llamar con IA: skill de verificación"
description: "Skill que contrasta con sus fuentes cada dato de tu investigación de una cuenta y decide qué mencionar al prospecto, qué preguntar y qué no usar."
nombre: "Verificación de datos de cuenta antes de prospectar"
tema: ventas
pubDate: 2026-12-13
necesita:
  - "La investigación que ya tienes de la cuenta"
  - "Nombre y dominio de la empresa"
  - "Texto de su web y ofertas de empleo abiertas"
  - "Qué vendes, en dos frases"
  - "Publicaciones de su página de LinkedIn (opcional)"
  - "Notas internas y borrador del mensaje (opcional)"
entrega: "Un registro de afirmaciones con fuente, fecha y veredicto, una ficha limpia de diez líneas con lo que se puede decir al prospecto y los cambios que necesita el borrador del mensaje."
herramientas: ["Web corporativa", "Ofertas de empleo publicadas", "LinkedIn de la empresa", "Notas internas"]
preguntas:
  - p: "¿En qué se diferencia de la skill de agente de investigación de cuentas?"
    r: "Esa skill diseña el agente que produce una ficha por cuenta. Esta va después: coge cualquier ficha, la haya hecho un agente, un asistente o un comercial, y comprueba dato a dato si se puede usar en el primer contacto."
  - p: "¿La IA busca la información por su cuenta?"
    r: "Si tu asistente puede navegar, abre la web y las ofertas y anota la URL y la fecha de cada fuente. Si no, contrasta solo con lo que le pegues y lo dice en la primera línea. Lo que no encuentra queda como sin fuente, nunca como confirmado."
  - p: "¿Qué hago con un dato que creo cierto pero no puedo confirmar?"
    r: "Conviértelo en pregunta o déjalo fuera. Si el prospecto te corrige un dato que diste por hecho en la apertura, el resto del mensaje pierde crédito."
---

Investigar una empresa antes de llamar con IA lleva minutos; lo difícil es saber qué parte de lo que te devuelve es cierta y está al día. Esta skill coge la investigación que ya tienes de una cuenta, la parte en afirmaciones sueltas y contrasta cada una con la web de la empresa, sus ofertas de empleo, su página de LinkedIn y tus notas internas, para decidir qué puedes mencionar al prospecto, qué conviene preguntar y qué no debes usar.

Compensa justo antes del primer contacto con cuentas que no quieres quemar: un ticket alto, un ciclo largo o una empresa a la que solo vas a poder escribir bien una vez.

## Para qué sirve

La investigación de cuentas se ha abaratado mucho. Un asistente o un agente te da en segundos una ficha con el tamaño de la empresa, sus herramientas, sus proyectos y las personas clave. El problema es que esa ficha mezcla lo que leyó con lo que suena verosímil, y el texto llega igual de seguro en los dos casos.

A mano pasa algo parecido por otro camino: el comercial copia una cifra de empleados de un agregador de datos, apunta que usan cierta herramienta porque lo vio en algún sitio o cita a un director que se fue hace meses. Nadie vuelve a comprobarlo, la nota se queda en el CRM y acaba en la primera línea de un email.

El coste no es solo un dato erróneo. Si la apertura se apoya en algo falso, el prospecto lo detecta y el mensaje pierde crédito justo en el momento en que intentabas demostrar que te habías preparado. La skill pone un filtro entre la investigación y el contacto: cada dato con su fuente, su fecha y una decisión de uso.

## Cómo trabaja

Primero parte la investigación en afirmaciones de un solo hecho y las clasifica: hecho con fecha, cifra, herramienta, persona, deducción o adjetivo sin hecho. Los adjetivos del tipo "en plena expansión" no se verifican: se busca el hecho de debajo, y si no aparece, se descartan.

Después hace el inventario de fuentes con su fecha, ordenadas por fiabilidad. Lo que publica la propia empresa con fecha va arriba; las ofertas de empleo abiertas, justo después, porque describen cómo trabajan hoy. Las webs que agregan datos de empresas sin citar origen sirven para buscar, no para confirmar.

Con eso pone un veredicto a cada afirmación: confirmada, desactualizada, contradicha, sin fuente, deducción sostenida o deducción débil. Y solo entonces decide el uso: mencionar, convertir en pregunta o no usar, con la prueba de la réplica como criterio: si el prospecto contesta "eso no es así" y el mensaje se cae, ese dato no va como hecho.

El orden importa. Si decides qué decir antes de verificar, acabas defendiendo el dato que más te gusta en lugar del que está comprobado.

Si la investigación la produce un agente, la skill encaja como paso de control después de la [skill de agente de investigación de cuentas](/skills/agente-de-investigacion-de-cuentas). El planteamiento general de ese agente está en [cómo montar un agente de IA para investigar empresas](/blog/agente-ia-investigar-cuentas).

## Un ejemplo

```text
Usa la skill de verificación de datos de cuenta antes de prospectar.

Cuenta: una ingeniería industrial con varias sedes en España, te paso
el dominio. Vendemos software de gestión de proyectos y horas para
empresas de servicios técnicos.

Te pego la ficha que nos generó un asistente, la página de servicios,
sus dos últimas noticias y las ofertas de empleo que tienen abiertas.
En el CRM hay una nota de hace un año de un contacto con su director
financiero. Abajo va el borrador del email que pensamos enviar al
responsable de operaciones.
```

Lo que devuelve es el veredicto en dos líneas, una tabla con cada afirmación de la ficha, su fuente, su fecha, su veredicto y cómo usarla, una ficha limpia de diez líneas para el CRM, la tabla de cambios al borrador (por ejemplo, una cifra de plantilla sin fuente en la primera frase, o una referencia a lo que dijo el director financiero que el prospecto no sabe que tienes) y hasta tres huecos que merece la pena comprobar antes de enviar.

## Cuándo no usarla

Si no tienes investigación previa, no hay nada que verificar: primero investiga la cuenta. Si lo que quieres es saber si es buen momento para escribir, la [skill de señales de compra](/skills/senales-de-compra) es la que fecha y puntúa esos cambios.

Tampoco tiene sentido para listas grandes de cuentas de poco valor, donde el mensaje no se apoya en datos concretos de cada empresa.

Y depende de lo que la empresa publique. Si su web no cambia en años y no tiene ofertas visibles, muchas afirmaciones quedarán sin fuente. La skill te lo dirá, y eso también es un resultado: mejor saberlo que llamar con un contexto que no puedes sostener.
