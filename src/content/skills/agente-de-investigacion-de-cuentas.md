---
title: "Cómo investigar empresas con IA para ventas: skill de agente"
description: "Skill que especifica un agente de IA que investiga tu lista de empresas y devuelve una ficha por cuenta con señales, personas clave, ángulo y fuentes."
nombre: "Agente de investigación de cuentas objetivo"
tema: agentes
pubDate: 2026-12-10
necesita:
  - "Qué vendes, a quién y qué problema resuelves"
  - "La lista de cuentas con nombre y web"
  - "Para qué vas a usar la ficha: priorizar, escribir o preparar reunión"
  - "Cinco cuentas que ventas conozca bien, para la prueba"
  - "Notas de ventas y clientes actuales, si los tienes"
entrega: "La especificación completa del agente: fuentes y orden, catálogo de señales con caducidad, roles a buscar, plantilla de ficha, tabla resumen del lote y prompt de sistema. Más una prueba con cuentas conocidas y los fallos clasificados."
herramientas: ["Lista de empresas", "Webs corporativas", "Notas de ventas", "Búsqueda web"]
preguntas:
  - p: "¿Puede la IA investigar empresas para ventas sin inventarse datos?"
    r: "Puede reducir mucho el riesgo si cada afirmación tiene que llevar URL y fecha, y si lo que no encuentra se escribe como no encontrado. La skill obliga a etiquetar cada dato como comprobado, inferido o no encontrado, y prueba el agente con cuentas que ventas conoce antes de usarlo."
  - p: "¿Necesito que el asistente tenga búsqueda web?"
    r: "Para que el agente investigue solo, sí. Sin búsqueda, la skill define igual el agente, pero solo trabaja con lo que pegues de cada web y de tus notas, y la prueba queda pendiente."
  - p: "¿Busca también los emails de los contactos?"
    r: "No. Da el nombre y el cargo de las personas clave con su fuente pública. Deducir el email es otro trabajo y otro riesgo de rebote, que se resuelve aparte."
---

Investigar empresas con IA para ventas funciona cuando el agente sabe qué buscar, en qué orden y cuándo parar, y cuando cada dato que devuelve trae su fuente. Esta skill especifica ese agente: recibe una lista de empresas con su web y devuelve una ficha por cuenta con señales de compra fechadas, personas clave por rol y un ángulo de entrada, todo citado.

Compensa cuando tienes decenas o cientos de cuentas objetivo y el equipo comercial dedica horas a abrir webs y perfiles antes de escribir, o cuando cada comercial investiga a su manera y las fichas no se parecen entre sí.

## Para qué sirve

El problema de investigar cuentas no es encontrar información, es encontrar la que da una razón para escribir ahora y poder comprobarla. A mano, la investigación se come el tiempo de prospección y acaba en dos líneas copiadas de la home. Con un prompt suelto del tipo "investiga esta empresa" salen otros problemas: el asistente rellena huecos con datos plausibles, presenta una ronda de hace tres años como noticia, pone a una persona en un cargo que ya no tiene y termina con un ángulo que sirve para cualquier empresa del sector.

La skill corta eso con reglas fijas: cada señal lleva fecha y caducidad, cada persona lleva el cargo literal de una fuente pública, y lo que no aparece se dice. Si quieres el contexto de por qué este tipo de agente falla o funciona, lo tienes en [agente de IA para investigar empresas antes de una reunión](/blog/agente-ia-investigar-cuentas).

## Cómo trabaja

Empieza por el uso de la ficha, porque decide la profundidad. Para priorizar basta con encaje y la señal más fuerte; para escribir el primer mensaje hace falta una persona y un ángulo; para una reunión, el comité probable y preguntas. Con eso fija un tope de fuentes y una regla de parada, para que el agente no siga buscando hasta encontrar algo que contar.

Después limpia la lista: dominio raíz, duplicados fuera y cruce con tus notas de ventas para no escribir a clientes ni a oportunidades abiertas como si fueran desconocidos.

Luego fija el orden de fuentes, de más a menos fiable: tus notas de ventas, la web corporativa y las fuentes públicas. Con el usuario escribe el catálogo de señales que importan para lo que vende, cada una con por qué conecta con el producto, su fuerza y cuánto tiempo vale. Para entender cómo se puntúa una señal en una sola cuenta está la skill de [detectar señales de compra en una cuenta](/skills/senales-de-compra); aquí se convierte en regla para todo el lote.

Las personas se buscan por rol (quien sufre el problema, quien decide, quien paga, quien puede bloquear) y no al revés. El ángulo une la señal más fuerte, el problema que probablemente genera y una prueba propia, redactado como hipótesis con una pregunta de apertura. Sin señal no hay ángulo, y la ficha lo dice.

El cierre es una prueba con cinco cuentas que ventas conoce. Ventas marca cada afirmación como correcta, incorrecta o desactualizada, y una atribución falsa obliga a corregir el prompt antes de usar el agente con el resto de la lista.

## Un ejemplo

```text
Usa la skill de agente de investigación de cuentas.

Vendemos un software de control de calidad para fábricas
de alimentación en España. Lo compra dirección de calidad
o de planta, y suele intervenir el responsable de sistemas.

Te paso 80 empresas con nombre y web. La ficha es para
escribir el primer mensaje. Estas cinco las conoce bien
nuestro equipo y sirven para la prueba: [lista].

Adjunto notas de ventas de 2026 y la lista de clientes
actuales para excluirlos. Casos que podemos citar: dos
plantas cárnicas y una de lácteos.
```

Devuelve los parámetros del agente, el catálogo de señales en tabla, la plantilla de ficha con sus secciones, la tabla resumen del lote, el prompt de sistema listo para pegar y el resultado de la prueba con los fallos por tipo. Al final van los pendientes, por ejemplo confirmar si las condiciones de uso de cada fuente permiten el acceso automatizado.

## Cuándo no usarla

No monta la automatización ni conecta el agente a tu CRM. Deja la especificación, pero ejecutarla en lote es un trabajo aparte.

No construye la lista. Si todavía no sabes qué empresas atacar, el paso previo es [construir la lista de cuentas objetivo](/skills/lista-cuentas-objetivo).

Para una sola cuenta estratégica con reunión cerrada, un dossier preparado a mano o con una skill de preparación de reuniones te dará más detalle que un agente pensado para lotes.

Y no promete respuestas. Una ficha con fuentes da una razón mejor para escribir, pero si el producto no encaja con la cuenta, ninguna investigación lo arregla.
