---
title: "Mejorar la entregabilidad de emails en frío: skill de auditoría"
description: "Skill que audita dominios, SPF, DKIM, DMARC, buzones, volumen y calentamiento de tu outbound y ordena los fallos por riesgo, con su corrección."
nombre: "Auditar la entregabilidad del dominio de envío"
tema: outbound
pubDate: 2026-12-11
necesita:
  - "Dominio principal y dominios de envío, con su antigüedad"
  - "Registros SPF, DKIM, DMARC y MX de cada dominio"
  - "Inventario de buzones y envíos diarios por buzón"
  - "Cómo se hizo el calentamiento y cuándo empezaron los envíos"
  - "Métricas de campaña: enviados, rebotes, respuestas y bajas"
  - "Opcional: test de colocación, cabeceras de un email y textos de rebote"
entrega: "Una tabla por dominio y por buzón con su estado, los fallos ordenados por riesgo con evidencia y corrección, un plan de rampa si hace falta y el orden de arreglo a 7, 30 y 60 días."
herramientas: ["Registros DNS", "Panel de la herramienta de envío", "Test de entregabilidad"]
preguntas:
  - p: "¿Por qué mis emails en frío van a spam si tengo SPF, DKIM y DMARC bien?"
    r: "Porque la autenticación solo prueba que el correo es tuyo. Lo que suele hundir la entrega en frío es el volumen por buzón, la falta de calentamiento, los saltos de volumen y una lista con muchos rebotes. La skill revisa esas capas después de la autenticación."
  - p: "¿Puedo enviar emails en frío desde el dominio principal de la empresa?"
    r: "Se puede, pero es el riesgo más caro: si la reputación cae, cae también el correo de ventas, soporte y facturación. La skill lo marca como fallo crítico y propone mover el frío a dominios secundarios reconocibles."
  - p: "¿Qué diferencia hay con la auditoría de entregabilidad de email general?"
    r: "La general mira envíos de marketing a contactos con permiso, con quejas, bajas y contenido. Esta se centra en la infraestructura del outbound: dominios secundarios, buzones, volumen por buzón, calentamiento y verificación de la lista."
---

Para mejorar la entregabilidad de tus emails en frío, primero tienes que saber qué parte de la infraestructura falla: dominio, autenticación, volumen por buzón, calentamiento o lista. Esta skill revisa esas cinco capas con los datos que le pegas (registros DNS, inventario de buzones, envíos diarios y métricas de campaña) y te devuelve los fallos ordenados por riesgo, cada uno con su evidencia y su corrección.

Compensa cuando una secuencia que antes funcionaba deja de recibir respuestas sin cambios en el mensaje, cuando vas a lanzar outbound con dominios recién comprados o cuando heredas una operación con diez buzones y nadie sabe cuánto envía cada uno.

## Para qué sirve

En frío, casi nadie te ha pedido el email, así que el margen de error es pequeño. Y los fallos no se ven en el agregado: un dominio mal configurado entre varios, o un buzón que carga con la mitad del volumen, arrastran la campaña entera mientras el panel sigue mostrando checks verdes.

Hecho a mano, lo habitual es empezar por el texto: quitar palabras "spam" del asunto, acortar el email, cambiar el CTA. Si el problema es que los seguimientos han duplicado el volumen real de cada buzón o que la lista rebota, el copy nuevo cae en el mismo sitio. Ya lo contamos en [por qué tus secuencias de outbound no fallan por el copy](/blog/outbound-no-falla-por-el-copy).

Un prompt suelto tiende a recitar una checklist genérica: "configura SPF, DKIM y DMARC, calienta el dominio, no uses palabras spam". No mira dominio a dominio, no cuenta los seguimientos como envío, inventa límites diarios y no separa lo que está comprobado de lo que supone.

## Cómo trabaja

La skill sigue un orden fijo, de lo que más se arriesga a lo que menos:

1. **Separación del dominio principal.** Si el frío sale del dominio de la empresa, es crítico antes que cualquier otra cosa.
2. **Autenticación dominio a dominio.** SPF, DKIM, DMARC, alineación y MX de cada dominio de envío, con lo que dicen los registros publicados y las cabeceras reales, no el panel.
3. **Buzones y volumen.** Envíos diarios reales por buzón, seguimientos incluidos, saltos de una semana a otra y concentración de carga. Los límites los compara con la documentación de tu herramienta y tu proveedor de buzón, que tú le pasas.
4. **Calentamiento.** Si se hizo, cuánto duró, si se apagó al empezar y, si hace falta, una rampa semanal con condición de parada.
5. **Lista y rebotes.** Rebote duro por campaña y dominio, emails genéricos y catch-all, y origen de los contactos.
6. **Seguimiento y tests.** Dominio de seguimiento compartido, enlaces en el primer toque y lectura de los tests de colocación por proveedor.

El orden importa porque cada capa invalida las siguientes: no tiene sentido ajustar el calentamiento de un dominio que no firma DKIM, ni bajar el volumen si el problema es una lista que rebota. Al final, todo se ordena por gravedad y por coste de arreglarlo, y lo que no se pudo comprobar queda marcado como supuesto.

## Un ejemplo

```text
Usa la skill de auditoría de entregabilidad del dominio de envío.

Dominio principal: [tu dominio]. Enviamos en frío desde tres
dominios secundarios comprados hace dos meses, con tres buzones
cada uno. Pego los registros SPF, DKIM, DMARC y MX de cada
dominio, el export de envíos diarios por buzón de las últimas
seis semanas y las métricas por campaña (enviados, rebotes,
respuestas). Calentamos dos semanas y lo apagamos al lanzar.
Hace tres semanas las respuestas cayeron en todas las campañas.
```

Lo que devuelve es un veredicto de cinco líneas con el riesgo principal y qué pausar hoy, una tabla por dominio con el estado de cada registro, una tabla por buzón con su volumen real frente al límite configurado, la lista de fallos ordenados por riesgo con la evidencia y la corrección de cada uno, una rampa semanal si el volumen hay que rehacerlo y el orden de arreglo. Si faltan las cabeceras o un test de colocación, lo dice y marca como hipótesis lo que dependa de ellos.

## Cuándo no usarla

Si tus envíos son newsletters o campañas de marketing a contactos con permiso, encaja mejor la [auditoría de entregabilidad de email](/skills/auditoria-entregabilidad-email), que mira quejas, bajas y contenido. Si lo que quieres es entender las causas antes de auditar nada, lee [por qué tus emails fríos acaban en spam](/blog/entregabilidad-email-frio).

La skill tampoco sustituye a un test de colocación ni accede a tus paneles: trabaja con lo que pegas. No revisa el texto de los emails ni da criterio legal sobre el envío en frío, y no puede prometer que la entrega se recupere, solo decirte qué arreglar primero y cómo medir si ha funcionado.
