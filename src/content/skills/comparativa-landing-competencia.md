---
title: "Cómo analizar las landing pages de la competencia: skill"
description: "Skill que compara tu landing con las de tus competidores y devuelve una tabla de promesas, pruebas, ofertas y huecos que puedes ocupar con lo que demuestras."
nombre: "Comparativa de landings de la competencia"
tema: cro
pubDate: 2026-12-12
necesita:
  - "Tu landing: URL, texto pegado o capturas"
  - "Las landings equivalentes de 3 a 6 competidores"
  - "Qué vendes, a quién y a qué precio aproximado"
  - "Lo que puedes demostrar: casos, cifras, garantías"
entrega: "Una tabla comparativa con titular, promesa, prueba, oferta y objeciones de cada página, el mapa de huecos clasificados según puedas ocuparlos o no, y de tres a siete cambios ordenados para tu landing."
herramientas: ["URLs de competidores", "Capturas", "Textos pegados"]
preguntas:
  - p: "¿Cuántos competidores conviene comparar?"
    r: "Entre tres y seis. Con uno o dos, lo que parece un hueco puede estar cubierto por el siguiente competidor; con más de seis, la tabla se vuelve difícil de leer y los patrones ya se repiten."
  - p: "¿Puedo comparar mi landing con la home de un competidor?"
    r: "Mejor no. La skill pide páginas equivalentes, porque una home habla de todo y una landing de una sola cosa. Si mezclas tipos, la skill saca esas páginas de la comparación principal y te lo dice."
  - p: "¿Sirve si el asistente no puede abrir URLs?"
    r: "Sí. Pega el texto de cada página o sube capturas de la página entera. Lo que no se vea, como pestañas o carruseles cerrados, se marca como no visible en lugar de deducirse."
---

Esta skill compara tu landing con las de tus competidores y te devuelve una tabla con lo que promete cada página, con qué lo prueba, qué oferta hace y qué huecos quedan libres. Para analizar las landing pages de la competencia con criterio hace falta separar lo que cada página dice de lo que demuestra, y eso es lo que hace la skill antes de proponerte ningún cambio.

Compensa antes de reescribir o rediseñar una landing, cuando empiezas a pagar anuncios en un mercado donde el comprador compara varias opciones, o cuando ventas repite que "todos decimos lo mismo" y nadie sabe concretar en qué.

## Para qué sirve

El problema que resuelve es la página intercambiable: titular, promesas y botón que podrían llevar el logo de cualquiera de tus competidores. Para salir de ahí tienes que saber qué dicen los demás, con qué palabras, y qué no está diciendo nadie.

Hecho a mano o con un prompt suelto, suele salir mal de tres formas. La primera, comparar páginas que no se pueden comparar, como tu landing de servicio frente a la home de otro, y sacar conclusiones de eso. La segunda, resumir cada página con tus palabras, de modo que ya no sabes qué dijo el competidor y qué entendiste tú. La tercera, la más cara: encontrar un hueco atractivo y llenarlo con una promesa que tu empresa no puede sostener. Si nadie en tu sector promete un plazo de arranque, a veces es porque nadie lo cumple.

La skill trabaja sobre lo que el usuario puede demostrar, así que cada hueco sale clasificado: ocupable ya, ocupable si consigues una prueba concreta, o no ocupable.

## Cómo trabaja

El orden importa, porque cada paso evita un error del siguiente:

1. **Comprueba que las páginas son comparables.** Tipo de página y público. Lo que no encaja sale de la comparación principal, con el motivo.
2. **Extrae el texto literal** de cada página: titular, promesa principal y secundarias, a quién se dirige, oferta y CTA, precio si lo hay y objeciones que responde. Primero las citas, después las interpretaciones.
3. **Separa promesa de prueba.** Cada promesa recibe un nivel de prueba: fuerte, media, débil o ninguna. Una cifra sin fuente es concreta pero no es prueba fuerte.
4. **Busca patrones del mercado**: las promesas que repiten casi todos (los mínimos de la categoría), la oferta dominante y el vocabulario que te hace intercambiable.
5. **Encuentra los huecos** y los cruza con lo que puedes demostrar.
6. **Sitúa tu página** frente al resto y ordena entre tres y siete cambios por impacto probable y esfuerzo.

Va de la extracción a la interpretación y de la interpretación a la recomendación, sin saltarse pasos. Así cualquier conclusión se puede rastrear hasta una frase concreta de una página.

Si después quieres ordenar esos huecos en un mapa de posicionamiento con ejes, encaja con la skill de [mapa de posicionamiento frente a competidores](/skills/mapa-posicionamiento-competencia). Y si lo que necesitas es revisar tu propia página bloque a bloque, más allá del mensaje, la [auditoría heurística de landing B2B](/skills/auditoria-landing-b2b) cubre ese trabajo.

## Un ejemplo

```text
Quiero comparar mi landing con las de cuatro competidores.

Mi página: https://ejemplo.com/software-gestion-flotas
Competidores (todas son su página del producto equivalente):
- https://competidor-a.com/flotas
- https://competidor-b.com/gestion-de-flotas
- https://competidor-c.com/producto
- https://competidor-d.com/soluciones/flotas

Vendemos software de gestión de flotas a empresas de distribución
de 20 a 200 vehículos en España, con contrato anual.
Podemos demostrar: tres casos con nombre y datos de antes y después,
puesta en marcha en dos semanas por contrato, sin permanencia.
Ventas dice que perdemos contra B por precio y contra C porque
"parecen más grandes".
```

Con algo así, la skill devuelve primero el alcance (qué páginas entran y en qué fecha se leyeron), después la tabla comparativa con el titular literal de cada empresa, su promesa, su prueba principal con nivel, su oferta y las objeciones que responde. Sigue una tabla de promesas por competidor con el nivel de prueba en cada celda, los patrones del mercado, la tabla de huecos y la lista ordenada de cambios para tu página, cada uno con la prueba que lo sostiene. Al final, lo pendiente de verificar: contenido que no se pudo ver e hipótesis a contrastar con ventas.

## Cuándo no usarla

- Si tu landing convierte mal por problemas técnicos (carga lenta, formulario roto, fallos en móvil), compararla con la competencia no lo arregla. Empieza por ahí.
- Si no tienes competidores directos con páginas equivalentes, la comparación no da mucho: mejor trabaja tu propuesta de valor desde tus clientes.
- Si no puedes demostrar nada de lo que prometes, la skill te lo va a decir, pero los huecos que encuentre se quedarán en "ocupable con trabajo". El trabajo real será conseguir esas pruebas.
- No sustituye a un test. Los cambios que propone son hipótesis; si tu tráfico lo permite, pruébalos antes de darlos por buenos.
- No sirve para saber qué le funciona a un competidor. Una página dice lo que su empresa decidió decir, no si le está dando resultados.
