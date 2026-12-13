---
title: "Cómo publicar un caso de éxito sin nombrar al cliente: skill"
description: "Skill que convierte un caso de cliente confidencial en un caso de éxito anonimizado y creíble, con la lista interna de todo lo que se ha ocultado."
nombre: "Caso de éxito anonimizado"
tema: contenido
pubDate: 2026-12-13
necesita:
  - "Notas del proyecto y resultados, pegados tal cual"
  - "Punto de partida, periodo y fuente de cada cifra"
  - "La cláusula de confidencialidad o lo que permite el contrato"
  - "Dónde se va a publicar y quién lo va a leer"
entrega: "El caso publicable sin datos que identifiquen al cliente, un resumen de tres líneas y el registro interno de cada dato ocultado o transformado, con las pruebas de reidentificación y lo pendiente de confirmar."
herramientas: ["Notas del proyecto", "Resultados internos", "Acuerdo de confidencialidad"]
preguntas:
  - p: "¿Puedo publicar un caso de éxito si he firmado un acuerdo de confidencialidad?"
    r: "Depende de lo que proteja el acuerdo: algunos solo impiden usar el nombre y otros protegen toda la información del cliente, resultados incluidos. La skill lee la cláusula y propone un nivel de uso, pero la confirmación la tiene que dar quien firmó el acuerdo o un abogado."
  - p: "¿Basta con quitar el nombre del cliente?"
    r: "No. Sector, ciudad, tamaño y una cifra reconocible juntos suelen bastar para saber de quién se habla. Por eso la skill revisa los identificadores indirectos y pasa pruebas de reidentificación sobre el texto final."
  - p: "¿Un caso anónimo resulta creíble?"
    r: "Lo es si compensa la falta de nombre con detalle del trabajo: situación de partida, decisiones, algún obstáculo, cómo se midió el resultado y en qué periodo. Decir abiertamente que el cliente ha pedido no aparecer también suma confianza."
  - p: "¿Puedo cambiar el sector o las cifras para que no se reconozca al cliente?"
    r: "No. Anonimizar es quitar o generalizar, nunca sustituir un dato por otro falso. Si un dato no se puede generalizar sin mentir, la skill lo elimina."
---

Esta skill toma un caso real, con el nombre del cliente, sus cifras y sus detalles sensibles, y lo convierte en un caso de éxito publicable que no permite identificar a la empresa. Para publicar un caso de éxito sin nombrar al cliente no basta con borrar el nombre: hay que revisar qué permite el acuerdo de confidencialidad, quitar o generalizar los datos que lo delatan combinados y compensar la falta de nombre con detalle del trabajo.

Compensa cuando tus mejores proyectos son justo los que no puedes contar con nombre, sea por un acuerdo de confidencialidad, por política del cliente o porque nadie se ha atrevido a pedir permiso, y la web sigue sin casos.

## Para qué sirve

El fallo más común es pensar que el anonimato es una cuestión de nombre. "Una cadena de clínicas de Bilbao con 14 centros que abrió en Vitoria en 2025" no lleva nombre, pero cualquiera del sector sabe de quién se habla. Los datos indirectos son los que delatan: sector, zona, tamaño, una fecha y una cifra absoluta, juntos, señalan a una sola empresa.

El segundo fallo va en la otra dirección: para que no se reconozca, se cambia la ciudad, se redondea una cifra hacia arriba o se mezclan dos clientes en uno. Eso ya no es anonimizar, es inventar, y si alguien lo detecta pierdes más credibilidad que si no hubieras publicado nada.

El tercero es el contrato. Muchos acuerdos de confidencialidad protegen toda la información del cliente, y los resultados de su negocio pueden entrar ahí. Publicar sin leer la cláusula es arriesgar una relación por un caso.

Con un prompt suelto, el asistente quita los nombres, deja todo lo demás y rellena el hueco con adjetivos. El resultado es un caso que sigue identificando al cliente y que, además, suena a anuncio.

## Cómo trabaja

Empieza por el acuerdo, porque decide todo lo demás. Lo clasifica en un nivel: se pueden dar cifras sin nombre, solo cifras en relativo, solo el método y lo aprendido, o no se puede publicar sin permiso escrito. Si no hay cláusula, aplica el nivel más restrictivo y lo dice.

Después hace inventario de identificadores en tres grupos: directos (nombres, marcas, personas, capturas), indirectos (combinaciones de sector, zona, tamaño, fechas y cifras) y de contexto (lo que ya es público por otro lado, como un post celebrando la firma). Pasa tres pruebas: si un competidor del sector, alguien de la plantilla o una búsqueda llegarían al cliente con lo que vas a publicar.

Luego transforma cada dato con una regla fija: eliminar, generalizar, pasar a relativo o conservar, nunca sustituir por algo falso. Solo entonces redacta, apoyando la credibilidad en la situación de partida, las decisiones, lo que no salió a la primera y cómo se midió cada resultado. Al final repite las pruebas sobre el texto terminado y separa el registro de ocultaciones, que es interno porque contiene los datos reales.

Si tienes permiso para nombrar al cliente, usa la skill de [caso de éxito B2B con datos reales](/skills/caso-de-exito-b2b-desde-datos). Si lo que necesitas es llevar el caso anonimizado a emails en frío, la de [convertir un caso de éxito en prueba social](/skills/caso-exito-prueba-social-outbound) lo reduce a una línea o un bloque corto.

## Un ejemplo

```text
Usa la skill de caso de éxito anonimizado.

Te pego las notas de un proyecto con una empresa de logística
de Zaragoza (nombre y contactos incluidos) y el informe final.
Resultados del CRM: las solicitudes de presupuesto pasaron de
una cifra a otra entre enero y junio; te pego ambas. En esos
meses también cambiaron de director comercial.
Cláusula del contrato: "El Proveedor no podrá utilizar el
nombre ni la marca del Cliente en comunicaciones comerciales".
Lo vamos a publicar en la web, en la sección de casos.
```

Lo que devuelve es el nivel de confidencialidad con la cláusula en que se apoya y la duda que deja (si los resultados cuentan como información protegida), el caso redactado con una nota de anonimización al principio, un resumen de tres líneas para la tarjeta del listado, la tabla interna con cada dato ocultado y cómo aparece en el texto, el resultado de las tres pruebas de reidentificación y lo que conviene preguntar al cliente. En un caso así, la ciudad pasaría a una zona amplia, la fecha a "en seis meses" y el cambio de director comercial aparecería como factor que también influyó.

## Cuándo no usarla

Si el acuerdo prohíbe mencionar la relación o el proyecto, la skill te lo dirá y parará: ahí lo que toca es pedir permiso por escrito, no escribir mejor. Tampoco sustituye una revisión legal cuando la cláusula es ambigua o el sector está muy regulado. Y si el mercado es tan pequeño que cualquier descripción útil señala al cliente, lo honesto es publicar solo el aprendizaje o un artículo de método, sin presentarlo como caso.
