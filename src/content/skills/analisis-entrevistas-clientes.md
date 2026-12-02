---
title: "Analizar entrevistas de clientes: skill de IA para sacar patrones"
description: "Cómo analizar entrevistas de clientes con IA: una skill que saca patrones, dolores priorizados, el lenguaje literal del cliente y mensajes con citas de apoyo."
nombre: "Análisis de entrevistas de clientes"
tema: estrategia
pubDate: 2026-12-02
necesita:
  - "Las transcripciones o notas de varias entrevistas"
  - "Quién es cada entrevistado: cargo, segmento y fecha"
  - "Qué vendéis y a quién, en dos o tres frases"
  - "La decisión que depende del análisis"
  - "Textos actuales de la web o motivos de cierre del CRM, si los tienes"
entrega: "Un análisis transversal con la tabla de temas y en cuántas entrevistas aparece cada uno, los dolores ordenados por intensidad, el recorrido de compra, las objeciones, un diccionario del lenguaje literal del cliente y de tres a cinco recomendaciones de mensaje con sus citas y su nivel de evidencia."
herramientas: ["Transcripciones de entrevistas", "Notas de llamadas de ventas", "Motivos de cierre del CRM", "Textos actuales de la web"]
preguntas:
  - p: "¿Cuántas entrevistas hacen falta para que el análisis sirva?"
    r: "Con cuatro ya se puede trabajar, y entre seis y diez el resultado es bastante más sólido. Con menos de cuatro la skill lo dice y trata todo lo que salga como hipótesis, no como patrón."
  - p: "¿Vale con notas o hacen falta transcripciones completas?"
    r: "Vale con notas para sacar temas y dolores, pero el lenguaje literal y las citas para la web necesitan frases textuales. Si tus notas son telegráficas, la skill lo avisa y no se inventa las comillas."
  - p: "¿Cómo evita que la IA invente citas?"
    r: "Cada cita va entrecomillada y con el identificador de la entrevista de la que sale, y cada recomendación se apoya en dos citas trazables. Lo que no está en el material se marca como supuesto o no aparece."
  - p: "¿Puedo mezclar clientes, leads perdidos y bajas?"
    r: "Sí, y conviene, pero se cuentan por separado antes de juntarlos. Un tema que solo sale entre las bajas significa algo distinto que uno que repiten los clientes contentos."
---

Esta skill coge las transcripciones o las notas de varias entrevistas y devuelve el análisis transversal: qué se repite y en cuántas conversaciones, qué duele de verdad, con qué palabras lo cuenta la gente y qué cambiar en el mensaje, todo con las citas que lo sostienen. Para analizar entrevistas de clientes con IA el trabajo no es resumir cada una, es cruzarlas: marcar extractos, agrupar temas, aplicar un umbral y separar el patrón de la anécdota.

Compensa cuando ya tienes seis o diez conversaciones grabadas, cada una resumida por su cuenta, y nadie ha sacado todavía una conclusión que se pueda defender en una reunión.

## Para qué sirve

El trabajo caro de la investigación cualitativa no es hablar con la gente, es lo que pasa después. Las entrevistas se quedan en una carpeta de Drive con diez resúmenes que nadie vuelve a abrir, y las conclusiones acaban siendo lo que recuerda quien condujo las llamadas, que suele ser la última y la más intensa.

Hecho a mano pasan tres cosas. Se cuentan menciones en lugar de personas, y alguien que insistió mucho en un tema se convierte en tendencia. Se confunde lo más repetido con lo que más duele, cuando el dolor real está en lo que la gente ya ha intentado arreglar por su cuenta. Y se cuela como hallazgo lo que preguntó el entrevistador: si en seis llamadas se nombró una funcionalidad, aparece en seis entrevistas, pero no la sacó nadie.

Con un prompt suelto sobre un montón de transcripciones sale un resumen bonito, ordenado en cinco bullets genéricos, con citas que suenan verosímiles y que a veces no dijo nadie. El resumen no te dice en cuántas entrevistas aparece cada cosa, ni quién lo dijo, ni qué parte de la muestra falta, que es exactamente lo que necesitas para decidir si tocas la home.

## Cómo trabaja

Primero numera las entrevistas y separa lo que dijo el entrevistado de lo que dijo quien preguntaba. Después marca extractos literales con su identificador y una etiqueta, sin categorías previas, para no encontrar solo lo que ya creías.

Luego agrupa esos extractos en temas con nombre en palabras del cliente y aplica un umbral: patrón si aparece espontáneamente en al menos tres entrevistas, señal débil si sale en una o dos, y nunca se borra. Los temas se ordenan por intensidad, no por frecuencia, puntuando consecuencia contada y coste que el cliente ya asumió para apañárselas.

Con eso reconstruye el recorrido de compra y las objeciones, extrae el vocabulario literal y lo contrasta con los textos vuestros, y dedica una pasada entera a buscar lo que contradice las conclusiones y a mirar qué perfiles faltan en la muestra. Solo al final salen las recomendaciones de mensaje, cada una con dos citas y un nivel de evidencia. Ese orden importa: puntuar y recomendar antes de marcar extractos es la forma más rápida de escribir con datos lo que ya pensabas.

## Un ejemplo

```text
Usa la skill de análisis de entrevistas de clientes.

Te paso 8 entrevistas de 40 minutos: 5 clientes que
firmaron este año y 3 oportunidades perdidas. Debajo
va la transcripción de cada una, separadas por ---,
con el cargo y la fecha arriba.

Vendemos software de control horario para empresas
industriales de 50 a 300 empleados. Compiten con
nosotros dos fabricantes de fichaje por tarjeta y el
"ya lo llevamos en Excel".

La decisión: reescribir el mensaje de la home y de la
secuencia de outbound antes de enero.

Al final te pego el texto actual de la home para que
lo contrastes con cómo lo dicen ellos.
```

Lo que devuelve es la tabla de la muestra, la tabla de temas con el recuento por entrevista, los dolores ordenados con su puntuación, el recorrido de compra, las objeciones literales, el diccionario de vuestro vocabulario frente al suyo con frases candidatas a titular, las recomendaciones de mensaje con citas y nivel de evidencia, y la lista de huecos de la muestra.

## Cuándo no usarla

No sirve para resumir una sola llamada. Para eso está [notas de llamada a resumen para CRM](/skills/notas-llamada-a-resumen-crm), que trabaja conversación a conversación y acaba en campos del CRM.

No sustituye a hacer bien las entrevistas. Si el material salió de llamadas improvisadas llenas de preguntas dirigidas, el análisis te dirá que está contaminado, pero no lo arregla: ahí toca volver con un [guion de entrevistas](/skills/guion-entrevista-clientes).

No responde preguntas de cuántos. Diez conversaciones explican por qué y con qué palabras, no qué porcentaje del mercado piensa algo. Cualquier cifra que necesites confirmar, va a encuesta o a datos.

Y no escribe la web por ti. Entrega los hallazgos y las frases candidatas; convertirlos en mensaje definitivo es el siguiente paso, con la [propuesta de valor](/skills/propuesta-de-valor-b2b) delante.
