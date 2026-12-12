---
title: "Qué hacer con los leads antiguos del CRM: skill de reactivación"
description: "Skill que separa los leads dormidos del CRM en recuperables, archivar y suprimir, los prioriza por ICP e historial y da el ángulo de cada uno."
nombre: "Plan de reactivación de leads dormidos"
tema: crm
pubDate: 2026-12-12
necesita:
  - "El export de leads sin actividad reciente"
  - "Qué vendéis, a quién y cuánto dura la venta"
  - "Tu ICP o una lista de clientes actuales"
  - "Cuántos contactos nuevos a la semana asume ventas"
  - "Historial de reuniones, respuestas y motivos de pérdida, si lo tienes"
entrega: "La lista de leads dormidos repartida en tramos A, B y C, con puntuación de ajuste e historial, dueño, canal y ángulo de reactivación de cada uno, más la lista de suprimir y archivar con su motivo y las reglas de salida para el CRM."
herramientas: ["Export de contactos inactivos", "CRM", "Datos de actividad y correo"]
preguntas:
  - p: "¿Cuánto tiempo sin actividad hace falta para considerar dormido un lead?"
    r: "Depende de lo que dura tu venta. La skill parte del doble del ciclo medio, con un mínimo de 90 días, y cuenta solo la actividad del propio lead: una tarea creada por un comercial o un correo sin respuesta no lo despiertan."
  - p: "¿Es mejor borrar los leads antiguos del CRM?"
    r: "No hace falta borrarlos para sacarlos de en medio. La skill distingue entre suprimir, que es marcar para no volver a contactar, y archivar, que es sacar de las listas activas sin perder el historial. Si hay que borrar algo por protección de datos, lo decide quien lleve esa parte."
  - p: "¿En qué se diferencia de una campaña de reactivación por email?"
    r: "La campaña de email trabaja la base de suscriptores en bloque. Esta skill trabaja lead a lead sobre lo que hay en el CRM y decide a quién escribe un comercial en persona, quién va a una secuencia corta y quién pasa a marketing."
---

Esta skill responde a la pregunta de qué hacer con los leads antiguos del CRM: los separa en recuperables, para archivar y para suprimir, y a los recuperables los ordena por ajuste a tu cliente ideal y por la intención que llegaron a mostrar. El resultado es una lista por tramos donde cada lead tiene dueño, canal y un motivo real para volver a escribirle.

Compensa cuando el CRM acumula cientos o miles de leads que nadie trabaja desde hace meses, cuando ventas pide "más leads" mientras ignora los que ya tiene, o cuando alguien propone mandar un correo a todos los antiguos a ver qué pasa.

## Para qué sirve

Un lead dormido no es un lead perdido, pero tampoco es un lead. Entre los que llevan un año sin moverse hay de todo: alguien que tuvo una demo y se paró por presupuesto, alguien que descargó una guía y nunca volvió, alguien que cambió de empresa, alguien que pidió que no le escribieran más. Tratarlos igual es el fallo de base.

Hecho a mano, suele fallar en tres sitios. Se mide la inactividad con la fecha de última actividad del CRM, que cuenta como actividad cualquier tarea que registra el equipo, así que leads que no han dado señales en dos años parecen vivos. Se prioriza por antigüedad o por quién tiene el lead asignado, no por encaje ni por intención. Y se escribe a todos con el mismo "¿sigues interesado?", que no da a nadie un motivo para contestar.

Con un prompt suelto sale un buen correo de reactivación y ninguna decisión: no aparta las bajas ni los rebotes, no cuadra cuántos leads puede atender ventas y no dice qué hacer con los que no responden, que en seis meses vuelven a estar en el mismo sitio.

## Cómo trabaja

El orden va de lo que se descarta a lo que se escribe, porque el mensaje depende de a quién le llega.

Primero fija qué es dormido en tu caso, con la duración de tu venta, y cuenta solo la actividad del lead. Saca del análisis a clientes y leads con oportunidad abierta. Después aparta dos bloques que no se contactan: suprimir (bajas, rebotes duros, competidores, casos sin base legal clara, que deja listados para revisar) y archivar (fuera de ICP o sin ninguna interacción).

Con lo que queda comprueba que la persona sigue en la empresa, y si cambió, anota los dos leads que salen de ahí. Puntúa cada lead de 0 a 3 en ajuste al ICP y de 0 a 3 en historial de intención, según la señal más alta que llegó a dar. Con esas dos notas los reparte en tramo A (contacto personal), B (secuencia corta) y C (nurturing de marketing), y cuadra el tramo A con la capacidad real de ventas.

Solo entonces elige el ángulo de cada lead, cruzando por qué se durmió con lo que ha cambiado desde entonces. Si no hay un hecho que lo sostenga, el lead baja de tramo. Termina con las reglas de salida y los estados del CRM para que la lista no vuelva a dormirse sin que nadie lo decida.

## Un ejemplo

```text
Usa la skill de plan de reactivación de leads dormidos.

Te paso el export de HubSpot: unos 2.300 leads sin actividad en
el último año, con nombre, email, empresa, cargo,
origen, fecha de alta, última actividad, estado del lead y
motivo de pérdida cuando lo hay.

Vendemos un software de gestión de mantenimiento a plantas
industriales en España de más de 100 empleados. Decide el
director de mantenimiento o el de operaciones. La venta dura
unos 5 meses.

Ventas puede asumir unos 30 contactos personales nuevos a la
semana. Desde hace un año tenemos integración con los ERP más
usados del sector, que era una objeción frecuente.
```

Con algo así, la skill devuelve el corte de días que aplica y por qué, el recuento de excluidos, suprimidos y archivados, y la tabla de tramos A y B con la puntuación, la señal más alta, el motivo del parón y el ángulo de cada lead. Los que se pararon por falta de integración tendrían un ángulo propio, porque esa novedad está confirmada; los que no tienen ningún hecho detrás irían a nurturing. Lo que no puede comprobar, como cambios de empresa o casos de consentimiento dudoso, lo deja en una lista aparte.

## Cuándo no usarla

Si los leads tienen una oportunidad que se quedó parada en el pipeline, el trabajo es otro: lo hace la skill de [reactivación de oportunidades paradas](/skills/reactivacion-oportunidades-paradas). Si lo que quieres es reactivar a los suscriptores inactivos de tu lista de email en bloque, encaja mejor la [campaña de reactivación de inactivos](/skills/reactivacion-contactos-inactivos).

Si la base está llena de duplicados, los recuentos y los tramos salen inflados. Conviene pasar antes por la [deduplicación de contactos y empresas](/skills/deduplicar-contactos-empresas-crm).

Tampoco sirve si el CRM no guarda nada del historial: sin reuniones, respuestas ni origen, todos los leads puntúan igual en intención y la priorización se queda solo en el ajuste al ICP. La skill lo dice, pero no lo puede arreglar. Y no promete cuántos leads vas a recuperar: entrega a quién escribir, en qué orden y con qué motivo.
