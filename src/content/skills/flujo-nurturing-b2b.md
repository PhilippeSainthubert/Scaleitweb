---
title: "Flujo de nurturing B2B por email: la skill que lo diseña entero"
description: "Cómo montar un flujo de nurturing de email B2B con IA: una skill que define etapas, número de emails, espaciado y el texto de cada uno con tu contenido."
nombre: "Flujo de nurturing para leads B2B"
tema: email
pubDate: 2026-12-01
necesita:
  - "Qué vendéis, a quién y cuánto dura la venta"
  - "Por dónde entran los leads y cuántos al mes"
  - "El inventario de contenido con sus URLs"
  - "Las objeciones reales y los motivos de pérdida"
  - "La herramienta de email y los campos que hay"
entrega: "Un flujo de nurturing completo por etapas: mapa de puertas de entrada, tabla con número de emails, días y objetivos, el texto redactado de cada email, las reglas de entrada, salida y aviso a ventas, y los huecos de contenido que faltan."
herramientas: ["HubSpot", "ActiveCampaign", "Brevo", "Mailchimp"]
preguntas:
  - p: "¿Cuántos emails debe tener un flujo de nurturing B2B?"
    r: "Entre cuatro y siete por puerta de entrada suele ser suficiente. Lo que decide no es el número sino que cada email tenga un objetivo distinto: si no sabes qué aporta el email cinco, sobra. Los flujos de quince emails son newsletters disfrazadas."
  - p: "¿Cada cuánto se envían los emails?"
    r: "El ritmo se ancla al ciclo de venta, no al calendario. Si la decisión se toma en semanas, cada dos o tres días; si dura meses, se empieza cada tres o cuatro días y se abre a semanal. Y el ritmo siempre se abre, nunca se estrecha."
  - p: "¿Sirve si todavía no tengo contenido publicado?"
    r: "Sí. La skill diseña el flujo igual y marca cada hueco: qué pieza falta, para qué etapa y qué debería responder. Mientras tanto, los emails llevan el valor en el cuerpo en lugar de enlazar a una descarga que no existe."
  - p: "¿Vale para escribir a leads comprados o a una lista de contactos fríos?"
    r: "No. Esta skill trabaja con contactos que te dejaron su email. Escribir a quien no te conoce es contacto en frío y tiene otras reglas de redacción, de volumen y de entregabilidad."
---

Esta skill diseña el flujo de nurturing completo para los leads B2B que ya te han dejado su email y todavía no están listos para comprar. Devuelve el número de emails, el espaciado, el objetivo de cada uno y su texto redactado, además de las reglas de entrada, salida y aviso a ventas para montarlo en HubSpot, ActiveCampaign, Brevo, Mailchimp o la herramienta que uses.

Compensa cuando entran descargas y registros cada mes y nadie sabe qué pasa con ellos después del email de "aquí tienes tu guía", o cuando hay un flujo montado desde hace año y medio que nadie ha vuelto a abrir.

## Para qué sirve

El agujero clásico en B2B está entre la captación y la venta. El lead se descarga algo, recibe el enlace, entra en el CRM y se queda ahí. Como no estaba listo para comprar esa semana, un comercial le llama una vez, lo marca como no interesado y a los dos meses ese mismo lead firma con otro proveedor.

Hecho a mano, lo que sale es una serie de emails escritos de un tirón un viernes: cuatro envíos que enlazan a cuatro artículos del blog sin más criterio que el orden en que se publicaron, sin condiciones de salida y sin destino al terminar. El contacto que responde sigue recibiendo el email automático número tres, y el que llega al final del flujo desaparece en el limbo.

Con un prompt suelto el resultado es parecido pero más vistoso: cinco emails correctos, genéricos, llenos de "esperamos que te haya resultado útil", que no mencionan ninguna objeción real de tu comprador porque el modelo no las conoce. La diferencia está en lo que se decide antes de redactar: por dónde entró cada lead, qué pregunta tiene en la cabeza en ese momento y qué contenido tuyo la responde.

## Cómo trabaja

Primero fija el objetivo del flujo como una acción concreta y medible, no como "educar". Después agrupa las puertas de entrada por intención, porque alguien que ha pedido precios no está en el mismo punto que alguien que se ha descargado una plantilla, y marca quién no entra nunca: clientes, oportunidades abiertas y contactos que ya está trabajando un comercial.

Luego cruza tu inventario de contenido con las preguntas de la decisión de compra. Ahí aparece casi siempre el mismo desequilibrio: mucho material de arriba del funnel y nada sobre precio, implantación o justificación interna, que es justo donde se decide. Lo que falta se marca como hueco y el email lleva el valor en el cuerpo.

Con eso ya monta el esqueleto (un email, una idea, una acción), ancla el espaciado al ciclo de venta, redacta cada email y cierra con lo que casi nadie escribe: condiciones de salida, pausas al responder, qué señal avisa a ventas y qué pasa con el contacto cuando el flujo termina.

## Un ejemplo

```text
Usa la skill de flujo de nurturing B2B.

Vendemos un software de control de horarios a empresas de 50 a 300
empleados. Decide el responsable de RRHH, lo usan los mandos
intermedios. Suscripción anual, de 4.000 a 12.000 euros al año.
Desde el primer contacto hasta la firma pasan de 2 a 4 meses.

Entradas al mes: 60 descargas de una guía sobre el registro
horario, 15 registros a un webinar y 8 peticiones de demo.

Contenido: la guía, 20 artículos de blog (te paso la lista con
URLs), 2 casos de cliente y una calculadora de coste de
absentismo.

Objeciones que escuchamos: "ya lo llevamos en Excel", "cambiar de
sistema va a ser un lío" y "el comité no lo va a aceptar".

Usamos Brevo. Tenemos nombre, email, empresa y origen.
```

Lo que devuelve es el mapa de puertas de entrada agrupadas, la tabla maestra de cada flujo con día, objetivo y llamada a la acción de cada email, los emails redactados y listos para pegar, las reglas de automatización con sus salidas y exclusiones, los huecos de contenido que habría que crear y la lista de comprobaciones antes de activar.

## Cuándo no usarla

No arregla un problema de público. Si los leads que entran no se parecen a quien te compra, ningún email lo va a corregir: el trabajo está antes, en [definir el ICP](/skills/definir-icp-b2b) y en la captación.

No sirve para escribir a quien no te conoce. Eso es contacto en frío, con otras reglas de volumen y de [entregabilidad](/blog/entregabilidad-email-frio), y mezclar ambas cosas en el mismo dominio sale caro.

Tampoco decide a quién llama el comercial. El flujo avisa cuando alguien da una señal, pero quién entra en la lista de llamadas y con qué prioridad se resuelve con [lead scoring](/blog/lead-scoring-sin-sobreingenieria), no con un workflow de email.

Y no promete resultados. Entrega el flujo, su lógica y qué medir, no cuántas reuniones va a generar.
