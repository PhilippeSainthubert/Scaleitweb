---
title: "Cómo revisar contenido generado por IA antes de publicar: skill"
description: "Skill que monta la revisión humana de lo que genera un agente de IA: lista de comprobación por tipo, quién firma y cuándo parar la automatización."
nombre: "Control de calidad de salidas de IA"
tema: agentes
pubDate: 2026-12-12
necesita:
  - "Qué hace el agente y qué tipos de salida produce"
  - "Dónde acaba cada salida y volumen semanal"
  - "Entre 10 y 30 salidas reales del agente"
  - "Quién puede revisar y cuánto tiempo tiene"
entrega: "Un protocolo de revisión: mapa de salidas por riesgo, lista de comprobación por tipo, matriz de quién firma y cuánto se muestrea, señales de parada y plantilla de registro de rechazos."
herramientas: ["Muestras de salidas del agente", "Lista de comprobación", "Flujo de aprobación"]
preguntas:
  - p: "¿Hay que revisar a mano todo lo que genera la IA?"
    r: "No siempre. Lo que puede comprometer a la empresa, como precios, condiciones o respuestas a quejas, sí se revisa entero antes de salir. Lo de riesgo medio puede pasar a muestreo cuando lleve un tiempo sin fallos graves, y lo de riesgo bajo ya empieza por muestreo."
  - p: "¿En qué se diferencia de la rúbrica para puntuar respuestas de IA?"
    r: "La rúbrica mide la calidad de un lote de respuestas con una escala. Esta skill decide el proceso del día a día: qué se comprueba antes de publicar, quién lo aprueba, cuánto se revisa y cuándo se apaga la automatización."
  - p: "¿Qué hago si no tengo salidas de ejemplo todavía?"
    r: "La skill trabaja igual, pero la lista de comprobación sale genérica y marcada como pendiente de calibrar. Conviene volver a pasarla con las primeras salidas reales antes de publicar nada en automático."
---

Para revisar contenido generado por IA antes de publicar, lo que funciona es separar las salidas por riesgo y dar a cada tipo su propia lista de comprobación y su firmante. Esta skill lo monta a partir de salidas reales de tu agente: decide qué se revisa entero y qué por muestreo, quién aprueba cada cosa y qué señales obligan a pausar la automatización.

Compensa cuando ya tienes un agente produciendo posts, emails, respuestas de soporte o fichas, y la revisión depende de que alguien "le eche un ojo" cuando puede.

## Para qué sirve

El problema no suele ser que nadie revise, sino que se revisa sin criterio. Una persona lee lo que le da tiempo, mira sobre todo el tono porque es lo que salta a la vista, y deja pasar el precio desactualizado o la funcionalidad que no existe. Con el tiempo, como casi todo sale bien, la revisión se relaja justo antes del error que más cuesta.

Lo que suele salir mal cuando se hace a mano o con un prompt suelto:

- Una única checklist para todo, larga y abstracta ("¿es de calidad?"), que nadie aplica igual.
- "El equipo revisa", sin un nombre de rol que responda de cada tipo de contenido.
- Nadie decide qué pasa si la revisión no llega a tiempo, y la salida acaba publicándose sola.
- No hay criterio para parar: el agente sigue publicando después de un cambio de tarifa o de modelo.
- Los errores se corrigen a mano una y otra vez sin llegar nunca al prompt ni a los datos del agente.

Si todavía estás decidiendo qué tareas conviene dar a un agente, empieza por [qué procesos conviene dar a un agente de IA](/blog/que-procesos-dar-a-un-agente).

## Cómo trabaja

La skill sigue este orden:

1. **Inventario por riesgo.** Puntúa cada tipo de salida por el daño que haría si sale mal y por cuánta gente la ve. Divide un tipo en dos si mezcla casos distintos, como soporte general y soporte de facturación.
2. **Lectura de muestras.** Antes de escribir ninguna lista, lee tus salidas reales y agrupa los fallos en familias: datos inventados, afirmaciones sin respaldo, respuestas fuera de alcance, tono, forma y datos personales. Cada fallo va con su frase literal.
3. **Listas por tipo.** Máximo ocho puntos, cada uno respondible con sí o no y con la fuente contra la que se comprueba. Los bloqueantes primero.
4. **Firmante y muestreo.** Un rol por tipo, con suplente y plazo. Revisión del 100% para lo de riesgo alto; del 100% al principio para lo de riesgo medio, que después pasa a muestreo; y muestreo desde el inicio para lo de riesgo bajo.
5. **Señales de parada.** Umbrales concretos, quién pausa y quién autoriza volver.
6. **Registro de rechazos.** Para que los fallos repetidos se arreglen donde nacen.

El orden importa: las listas salen de los fallos que de verdad aparecen, no de una plantilla, y el muestreo se decide después de saber qué se está buscando. Por eso pide muestras desde el principio.

## Un ejemplo

```text
Tenemos un agente que redacta respuestas a emails de clientes de nuestro
software de gestión de almacenes y otro que escribe dos posts semanales
para LinkedIn. Volumen: unas 120 respuestas y 2 posts por semana.
Te pego 20 respuestas y 6 posts generados. Revisan la responsable de
soporte (3 horas a la semana) y el de marketing (1 hora). Adjunto la
tarifa vigente y la guía de tono. Monta el control de calidad.
```

Con algo así, la skill separaría las respuestas de soporte en dos filas (consultas de uso y consultas de facturación o contrato), porque el riesgo no es el mismo. Devolvería una tabla con los fallos encontrados en las muestras citando la frase de cada uno, una lista de comprobación para cada tipo, la matriz de quién firma y cuánto se revisa con el tiempo disponible, y las señales que obligan a pausar el agente. Si las horas de revisión no alcanzan para revisar entero lo de riesgo alto, lo diría y propondría bajar lo que sale en automático en lugar de revisar menos.

## Cuándo no usarla

- Si el agente aún no está construido: primero define qué hace y qué puede decir. Para eso están la skill de [guardarrailes y políticas de un agente](/skills/guardarrailes-y-politicas-de-agente) y el diseño previo.
- Si lo que quieres es probar el agente antes de lanzarlo con casos preparados, eso es un banco de pruebas, no un protocolo de revisión.
- Si buscas que alguien corrija un texto concreto: aquí no se reescriben salidas, se decide cómo se revisan.
- No sustituye la revisión legal de contenidos regulados. Señala dónde hace falta un firmante de legal, pero no hace su trabajo.

Si el agente ya falla de forma repetida después de unas semanas, lee también [por qué tu agente de IA falla en el mes dos](/blog/por-que-falla-tu-agente-de-ia).
