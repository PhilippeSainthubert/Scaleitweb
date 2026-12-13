---
title: "Cómo hacer un test de 5 segundos de una landing: skill de IA"
description: "Skill que prepara un test de 5 segundos de tu landing B2B, con preguntas y criterios de acierto, y lee las respuestas para ver si el mensaje se entiende."
nombre: "Test de 5 segundos y claridad del mensaje"
tema: cro
pubDate: 2026-12-13
necesita:
  - "Captura o URL de la landing"
  - "Qué vendes y a quién, en una frase"
  - "La acción que debe hacer el visitante"
  - "Perfil de quien llega a la página"
  - "Las respuestas del test, si ya lo hiciste"
entrega: "El test listo para lanzar, con instrucción, preguntas y criterios de acierto, o la lectura de las respuestas con veredicto por elemento, patrones de fallo y cambios concretos en la página."
herramientas: ["capturas de pantalla", "respuestas de usuarios", "formularios de test"]
preguntas:
  - p: "¿Cuántas personas hacen falta para un test de 5 segundos?"
    r: "No hay una cifra mágica: con pocas respuestas ya aparecen los malentendidos grandes, pero los porcentajes no se sostienen. La skill reporta en formato \"x de n\" y no convierte a porcentaje por debajo de 20 respuestas válidas por variante."
  - p: "¿Puedo hacer el test con mi equipo o con amigos?"
    r: "No sirve. Quien conoce la empresa ya sabe qué vende y acierta aunque la página no lo diga. La skill excluye a esas personas y pide un perfil parecido al visitante real."
  - p: "¿Un buen resultado significa que la landing va a convertir?"
    r: "No. El test mide si se entiende qué es, para quién y qué hacer en un primer vistazo. Que convierta depende de la oferta, la prueba y el formulario, y eso se mide con datos reales o un test A/B."
  - p: "¿Qué preguntas se hacen en un test de 5 segundos?"
    r: "Entre tres y cinco, abiertas: qué recuerdas, qué ofrece la empresa, para quién es y qué harías después. El recuerdo libre va primero para no condicionarlo, y se evitan las preguntas que dan la respuesta o que piden opinión sobre el diseño."
---

Un test de 5 segundos de una landing consiste en enseñar la parte visible de la página durante ese tiempo a personas de tu público y preguntarles después qué recuerdan, qué ofrece la empresa, para quién es y qué harían. Esta skill lo prepara entero y, cuando tienes las respuestas, las codifica contra un criterio fijado de antemano para decirte qué parte del mensaje no llega y qué cambiar en la página.

Compensa sobre todo antes de invertir tráfico de pago en una landing nueva, cuando cambias el titular o la propuesta de valor, o cuando sospechas que la gente llega y no entiende qué vendes, pero no tienes volumen para un test A/B.

## Para qué sirve

El problema que resuelve es simple de enunciar: quien escribió la página sabe lo que vende, y por eso no puede leerla como alguien que llega por primera vez. El test de 5 segundos saca esa mirada fuera del equipo.

Hecho a mano o con un prompt suelto, suele fallar en tres sitios. El primero, las preguntas: se pregunta "¿te queda claro que somos un software de X?", que da la respuesta, o "¿te gusta?", que no mide comprensión. El segundo, el estímulo: se enseña una captura de la página entera, reducida hasta que el texto no se lee, o se deja el banner de cookies tapando la cabecera. El tercero, y el más frecuente, la lectura: nadie decidió qué contaba como acierto antes de leer, así que "una herramienta para empresas" acaba valiendo como respuesta correcta y el test sale bien sin decir nada.

## Cómo trabaja

La skill tiene dos modos, preparar y evaluar, y sigue este orden:

1. **Respuesta correcta primero.** Antes de ver nada, escribe contigo tres frases: qué es, para quién y qué hacer. Para cada una fija qué cuenta como acierto, parcial y fallo. Si no consigues escribir alguna, ese ya es un hallazgo.
2. **Estímulo.** Solo lo visible sin scroll, en el dispositivo por el que llega la mayoría, a tamaño real y sin elementos emergentes.
3. **Instrucción y preguntas.** Un escenario neutro que no desvela la categoría y entre tres y cinco preguntas abiertas, con el recuerdo libre al principio.
4. **Participantes.** Perfil parecido al visitante real, nunca gente que ya conoce la empresa.
5. **Limpieza y codificación.** Quita respuestas sin sentido, pero cuenta los "no sé" como fallo. Codifica cada respuesta y guarda la frase literal.
6. **Diagnóstico.** Cada elemento queda como claro, dudoso o no llega, y cada fallo se relaciona con la pieza que debería resolverlo: titular, subtitular, prueba o botón.

El orden importa porque el criterio de acierto tiene que existir antes que las respuestas. Si se define después, se ajusta sin querer a lo que salió.

Si el test señala que el problema está en la cabecera, la skill de [propuesta de valor del above the fold](/skills/propuesta-valor-above-the-fold) sirve para reescribirla, y la de [jerarquía visual y orden de secciones](/skills/jerarquia-visual-pagina) para cuando lo que la gente recuerda es un elemento secundario en lugar del mensaje.

## Un ejemplo

```text
Quiero hacer un test de 5 segundos de nuestra landing de demo.
Vendemos un software de control horario para empresas con turnos,
de 50 a 500 empleados. Quien llega es responsable de RR. HH. o de
operaciones, casi siempre desde anuncios en móvil. La acción es
pedir una demo. Te adjunto la captura de móvil.
Prepara el test y la hoja para codificar las respuestas.
```

La skill devuelve las tres frases de respuesta correcta con sus criterios, la especificación de la captura, la instrucción y las preguntas listas para pegar en tu formulario, el perfil de participantes y una hoja de codificación vacía. Cuando le pases las respuestas, devuelve un veredicto por elemento en formato "x de n", la tabla de respuestas codificadas, los patrones de fallo con citas literales, qué elementos recuerda la gente y una tabla de cambios con la frase de los participantes que los apoya.

## Cuándo no usarla

- Si quieres saber si la página convierte. Este test mide comprensión en un primer vistazo, no conversión. Para eso necesitas datos reales o un test A/B.
- Si buscas una revisión completa de la landing, con formulario, objeciones y prueba social. Para eso está la [auditoría heurística de landing B2B](/skills/auditoria-landing-b2b).
- Si no puedes conseguir participantes parecidos a tu público. Con un panel que no entiende tu sector obtendrás fallos que tus compradores no tendrían.
- Si el visitante llega a la página sabiendo ya qué eres, por ejemplo desde un email a clientes. Ahí la primera impresión pesa menos y el test dice poco.
