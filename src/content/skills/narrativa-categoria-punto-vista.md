---
title: "Cómo crear una narrativa de categoría en B2B: skill de IA"
description: "Skill que convierte tu tesis fundadora, las tendencias del sector y el contenido de tus competidores en una narrativa de cambio de mercado con evidencia."
nombre: "Narrativa de categoría y punto de vista"
tema: estrategia
pubDate: 2026-12-11
necesita:
  - "Qué vendes y a quién, en una frase"
  - "La tesis fundadora: qué crees que ha cambiado en el mercado"
  - "Cómo resuelve hoy el problema tu cliente sin ti"
  - "Tendencias del sector con su fuente"
  - "Contenido de dos a cuatro competidores"
  - "Entrevistas, motivos de pérdida y pruebas, si los hay"
entrega: "Una ficha con el cambio, el enemigo común, la nueva forma de hacerlo y el rol del producto, cada uno con su evidencia, y la narrativa en versión larga, de un minuto y de una frase, con el contraste frente a competidores y lo pendiente de verificar."
herramientas: ["Informes de sector", "Tesis fundadora", "Contenido de competidores"]
preguntas:
  - p: "¿Qué diferencia hay entre una narrativa de categoría y una propuesta de valor?"
    r: "La propuesta de valor explica qué ganas con tu producto. La narrativa de categoría explica qué ha cambiado en el mercado, por qué la forma antigua ya no sirve y cómo debería hacerse ahora; el producto aparece al final. Una prepara el terreno para la otra."
  - p: "¿Tengo que inventar un nombre de categoría nuevo?"
    r: "Casi nunca. La skill recomienda quedarse en una categoría existente o en una subcategoría salvo que ninguna describa el problema, porque crear una categoría exige educar al mercado durante mucho tiempo."
  - p: "¿Puedo nombrar a mis competidores como el enemigo?"
    r: "La skill no lo hace. El enemigo es la forma antigua de resolver el problema, no una empresa: así la narrativa no se convierte en un ataque ni caduca cuando el competidor cambia."
  - p: "¿Qué pasa si no tengo informes de sector?"
    r: "Si el asistente tiene búsqueda web, busca fuentes y las cita con enlace. Si no, marca cada tendencia como sin fuente y plantea la narrativa como hipótesis a validar con clientes, sin rellenar con cifras inventadas."
---

Esta skill redacta la narrativa de categoría de una empresa B2B: el relato de qué ha cambiado en el mercado, qué forma de trabajar se ha quedado vieja y cómo debería hacerse ahora, con tu producto como el medio y no como el protagonista. Para crear una narrativa de categoría hace falta elegir un cambio de mercado con evidencia, nombrar un enemigo común que el comprador reconozca y formular la nueva forma de hacerlo en principios que tu producto pueda demostrar.

Compensa cuando el deck, la home y lo que cuentan los comerciales no dicen lo mismo, cuando la empresa suena igual que sus competidores o cuando el equipo fundador tiene una tesis clara en la cabeza pero nunca la ha puesto por escrito de forma que otros puedan repetirla.

## Para qué sirve

Casi todas las empresas B2B explican lo que hacen empezando por el producto. El comprador escucha una lista de funcionalidades y la compara con la de los demás. Una narrativa de categoría cambia el orden: primero le das una forma nueva de mirar su problema, y luego le enseñas por qué tu producto encaja en esa forma.

Hecha a mano o con un prompt suelto, suele fallar en los mismos sitios. El cambio de mercado es genérico ("la IA lo está cambiando todo") y no explica nada concreto. El enemigo acaba siendo un competidor con nombre, y la historia suena a ataque. Las tendencias se adornan con porcentajes que nadie sabe de dónde salen. El producto aparece en la segunda frase y todo lo demás se convierte en excusa para hablar de él. Y la narrativa resultante la podría firmar cualquier competidor cambiando el logo.

## Cómo trabaja

La skill sigue ocho pasos:

1. **Separa la tesis del producto**: reescribe lo que cree el equipo sin mencionar la herramienta. Si no se sostiene así, es una descripción de funcionalidades.
2. **Elige un cambio de mercado** y lo filtra: tiene fuente, el comprador lo nota, es difícil que se revierta y explica por qué lo de antes ya no basta.
3. **Define el enemigo común**: la forma antigua de hacerlo, con su coste, sin insultar al comprador que la usa.
4. **Describe qué está en juego** para quien se adapta y para quien no, solo con cifras que tengan fuente.
5. **Formula la nueva forma de hacerlo** en tres a cinco principios "de X a Y" y decide si conviene quedarse en una categoría existente, una subcategoría o una nueva.
6. **Contrasta con los competidores** a partir de su propio contenido, para comprobar que no cuentan ya la misma historia.
7. **Sitúa el producto**: cada principio con la parte del producto que lo hace posible y su prueba, o marcado como promesa sin prueba.
8. **Redacta y pone a prueba** la narrativa con el test del competidor, el del cliente y el del escéptico.

El orden importa porque una narrativa se cae casi siempre por la base: si el cambio no tiene evidencia o el enemigo no lo reconoce nadie, da igual lo bien escrita que esté. Por eso el producto entra en el paso siete y no en el primero. Si antes quieres ver qué huecos deja la competencia, el [mapa de posicionamiento frente a competidores](/skills/mapa-posicionamiento-competencia) es un buen punto de partida, y cuando la narrativa esté aprobada puedes bajarla a la [propuesta de valor](/skills/propuesta-de-valor-b2b) y al vocabulario común de los materiales de ventas.

## Un ejemplo

```text
Usa la skill de narrativa de categoría y punto de vista.

Vendemos software de planificación de mantenimiento para
plantas industriales medianas en España. Nuestra tesis:
el mantenimiento se sigue planificando por calendario
fijo, cuando ya es barato saber el estado real de cada
máquina. Hoy nuestros clientes lo llevan en hojas de
cálculo o en el módulo de mantenimiento de su ERP.
Te paso dos informes del sector, los textos de la home
de tres competidores, notas de seis entrevistas con
jefes de mantenimiento y dos casos de cliente.
```

Con ese material, la skill devuelve un veredicto sobre la fuerza de la evidencia y sobre si conviene una categoría nueva o una subcategoría, la ficha con el cambio, el enemigo (en un caso así, probablemente la planificación por calendario), los principios con la prueba de cada uno, la tabla de contraste con los tres competidores y la narrativa en versión larga, de un minuto y de una frase. Lo que no esté respaldado por los informes o los casos aparece en "pendiente de verificar", en lugar de colarse como dato.

## Cuándo no usarla

Si el equipo no tiene una opinión propia sobre el mercado, la skill no se la va a dar: primero hay que sacarla, por ejemplo [analizando entrevistas con clientes](/skills/analisis-entrevistas-clientes) o hablando con los fundadores. Tampoco sirve para empresas que compiten sobre todo por precio en una categoría madura, donde el comprador ya sabe qué quiere y no busca otra forma de mirarlo. No escribe la web, el deck ni la campaña: entrega el relato del que salen. Y no sustituye a la validación: una narrativa nueva hay que probarla en conversaciones reales antes de cambiar toda la comunicación.
