---
title: "Emails personalizados para cuentas clave: skill de IA"
description: "Skill que convierte una lista corta de cuentas clave B2B en emails coordinados a varias personas de cada cuenta, con un mismo esquema y variables para cargar."
nombre: "Emails para una lista de cuentas objetivo"
tema: email
pubDate: 2026-12-18
necesita:
  - "Lista de cuentas con 2 a 4 contactos por cuenta"
  - "Notas de investigación por cuenta, con fuente y fecha"
  - "Qué vendes y a quién, en una frase"
  - "Qué quieres conseguir en cada cuenta"
  - "Casos o cifras que puedes citar"
  - "Idioma, tratamiento y plataforma de envío"
entrega: "Los emails a varias personas de cada cuenta, con una misma hipótesis, un ángulo por papel y el orden de envío. Incluye el diccionario de variables de cuenta y de contacto y el CSV listo para cargar en la plataforma o el CRM."
herramientas: ["Lista de cuentas objetivo", "Notas de investigación", "CRM", "Plataforma de envío"]
preguntas:
  - p: "¿Cuántas cuentas admite la skill?"
    r: "Está pensada para listas de 3 a 15 cuentas con 2 a 4 contactos cada una. Con más, el trabajo de coordinar a varias personas por empresa deja de compensar."
  - p: "¿Y si solo tengo un contacto por empresa?"
    r: "Entonces no es una campaña coordinada, es un email individual por prospecto, y la skill te lo dice antes de empezar. Su valor está en que varias personas de la misma empresa reciban una historia coherente."
  - p: "¿Sirve para cualquier plataforma de envío?"
    r: "Sí, porque entrega un CSV con una fila por contacto y una columna por variable. La sintaxis de las variables cambia entre herramientas: si no la indicas, usa {{variable}} y te pide que compruebes cómo la escribe la tuya."
---

Esta skill escribe emails personalizados para cuentas clave cuando quieres llegar a varias personas de cada empresa: decisor, quien sufre el problema, quien evalúa y quien puede derivar. A partir de tu lista corta de cuentas y de las señales que ha encontrado tu equipo, fija una sola hipótesis por cuenta, la cuenta a cada persona desde su papel y te deja el orden de envío, las variables y el CSV para cargarlo todo en tu herramienta.

Compensa cuando ya tienes investigadas unas pocas cuentas que importan mucho y sabes que la decisión no la toma una sola persona.

## Para qué sirve

Escribir a varias personas de la misma empresa sale mal de dos maneras. La primera: se manda el mismo email a todas con el cargo cambiado. Los destinatarios se lo reenvían, ven que es una copia y la cuenta queda quemada. La segunda: cada comercial escribe a su contacto por su lado, con argumentos distintos, y cuando el director financiero y el de operaciones lo comentan, las dos historias no encajan.

Con un prompt suelto aparece un tercer problema: el modelo rellena con lo que no tiene. Un crecimiento que nadie ha medido, un problema que la empresa no ha contado, un elogio que valdría para cualquiera del sector.

Y al cargar en la plataforma, una variable que funcionaba en el borrador rompe la frase: una mayúscula donde no toca, un artículo que choca con el nombre de la empresa, un dato de cuenta que no es igual en todas las filas de la misma empresa.

## Cómo trabaja

Empieza por la cuenta, no por las personas. Para cada empresa escribe una hipótesis con el hecho que la sostiene, su fuente y su fecha. Si no hay un hecho propio de la empresa, la cuenta se queda fuera y te dice qué buscar. Hacerlo primero garantiza que todos los contactos de una misma empresa oyen la misma historia.

Después asigna a cada contacto un papel en la compra y decide qué parte de la hipótesis le toca y qué se le pide: una conversación al decisor, una pregunta de diagnóstico a quien vive el problema, a quién escribir al que puede derivar. Si no tienes claro quién decide, [mapear el comité de compra de la cuenta](/skills/mapa-comite-compra) es el paso previo.

Con eso fija una plantilla común con pocos bloques variables, separa las variables de cuenta de las de contacto y propone el orden de envío dentro de cada empresa, con una regla de parada para cuando alguien responda. Escribe primero una cuenta entera para calibrar el tono, luego el resto, y lee todos los emails de cada empresa seguidos, como los leería su equipo si se los reenviara.

Si todavía no tienes la investigación, antes encaja un [agente de investigación de cuentas objetivo](/skills/agente-de-investigacion-de-cuentas). Para la parte de la apertura y la petición, sirve [cómo escribir un primer email en frío que se conteste](/blog/primer-email-que-se-contesta).

## Un ejemplo

```text
Usa la skill de emails para cuentas objetivo con esta lista.

Adjunto 8 cuentas con 3 contactos cada una: nombre, cargo y email.
Por cuenta hay una nota de lo que encontramos (vacantes, notas de
prensa, cambios en su web), con la URL y la fecha.

Vendemos un servicio de mantenimiento predictivo para fábricas
de alimentación de más de 200 empleados. Queremos una reunión con
el director de operaciones o con el director de planta.

Podemos citar dos casos con nombre (te paso un resumen de cada uno).
Tuteo, español de España. Lo cargaremos en nuestro CRM.
```

Lo que devuelve: un resumen con las cuentas que entran y las que no; la hipótesis de cada cuenta con su fuente y fecha; la plantilla y las peticiones por papel; el diccionario de variables de cuenta y de contacto; la tabla por contacto con su papel y su orden de envío; los emails montados y agrupados por empresa; el CSV para cargar; y lo pendiente, con qué buscar en las cuentas que se quedaron fuera.

## Cuándo no usarla

Si tienes un solo contacto por empresa, o una lista de cientos de filas, esta skill no aporta: su trabajo está en coordinar a varias personas dentro de pocas cuentas. Si es una única cuenta estratégica con meses de trabajo por delante, necesitas un plan de cuenta completo, no una tanda de emails.

Tampoco diseña los seguimientos, no revisa la entregabilidad del dominio y no hace la investigación por ti. Y no arregla una lista mal elegida: si la cuenta no tiene motivo para hablar contigo ahora, ningún email bien coordinado lo va a crear.
