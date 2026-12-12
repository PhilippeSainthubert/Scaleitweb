---
title: "Cómo etiquetar publicidad de influencers legalmente: skill"
description: "Skill que revisa guiones y textos de colaboraciones con creadores: aviso de publicidad, afirmaciones de riesgo y reescritura antes de publicar."
nombre: "Revisión de cumplimiento publicitario"
tema: influencers
pubDate: 2026-12-12
necesita:
  - "Guion, caption y textos de cada pieza"
  - "Plataforma y formato de cada pieza"
  - "Relación con el creador: pago, producto, comisión"
  - "Quién publica: creador, marca o anuncio con su perfil"
  - "Sector del producto y país del público"
  - "Pruebas de las afirmaciones"
entrega: "Un veredicto por pieza, una tabla de avisos de publicidad y otra de afirmaciones de riesgo con su reescritura, los textos completos corregidos y la lista de lo que hay que verificar o llevar a un abogado."
herramientas: ["Código de conducta publicitaria que aplique la marca", "Guiones y textos de la campaña", "Brief y contrato con el creador"]
preguntas:
  - p: "¿Cómo hay que etiquetar una colaboración pagada con un influencer?"
    r: "Con una indicación que entienda cualquiera, como \"Publicidad\" o \"Colaboración pagada con\" y el nombre de la marca, visible desde el principio de la pieza y repetida en cada pieza. Abreviaturas ambiguas, un \"gracias a\" o el aviso solo en la biografía se quedan cortos. Contrasta los detalles con el código de conducta que aplique tu marca."
  - p: "¿Si le mando el producto gratis y no le pago, también es publicidad?"
    r: "Si hay contraprestación y la marca influye en lo que se publica, sí. Cuando solo hay un envío sin ninguna condición, el caso es dudoso, y la skill lo marca así y recomienda identificarlo, porque declarar de más cuesta poco y no declarar puede salir caro."
  - p: "¿Esta revisión sustituye a la de un abogado?"
    r: "No. Ordena los riesgos, propone el texto corregido y separa lo que necesita revisión especializada. En salud, finanzas, alimentación, alcohol, juego o productos para menores, la última palabra la tiene un profesional."
---

Esta skill revisa los guiones y textos de una colaboración con creadores antes de publicar y te dice cómo etiquetar la publicidad de influencers para que se vea como publicidad: qué aviso usar, dónde colocarlo y en qué piezas falta. Además marca las afirmaciones que te pueden dar un disgusto, como cifras sin prueba, comparativas o garantías, y devuelve el texto reescrito manteniendo la voz del creador.

Compensa cuando tienes una campaña con varios creadores y varias piezas por cabeza, cuando el guion lo ha escrito el creador a partir de un brief y nadie lo ha leído con lupa, o cuando vas a convertir ese contenido en anuncios y el texto pasa a tener mucho más alcance.

## Para qué sirve

El fallo más común no es olvidar el aviso, es ponerlo mal. Un "#ad" perdido entre doce hashtags, un "gracias a la marca" que no dice que hay pago, el aviso en la primera story y no en las otras cuatro, o un vídeo donde la colaboración solo se menciona en el último segundo. La marca cree que está cubierta y el aviso, en la práctica, no lo lee nadie.

El segundo fallo está en lo que dice el creador. En B2B se cuelan con facilidad frases como "nos ahorró la mitad del tiempo" o "es la mejor herramienta del mercado", que salen del brief o del entusiasmo del momento y que nadie puede respaldar con datos. Cuando la pieza es publicidad, esas frases las firma la marca.

Con un prompt suelto la revisión se queda en "añade #publi" y en una lista genérica de consejos. No separa pieza por pieza, no pregunta qué pruebas hay detrás de cada cifra y suele reescribir el texto con tono de departamento legal, que es justo lo que el creador va a rechazar.

## Cómo trabaja

Empieza por clasificar la relación, porque de ahí depende todo lo demás. Si hay contraprestación (dinero, producto, comisión, viaje) y la marca influye en el contenido, la pieza es comunicación comercial y tiene que identificarse. Los casos grises, como el producto enviado sin compromiso o el empleado que habla de su empresa, se marcan como dudosos en vez de darlos por resueltos.

Después revisa el aviso con cinco criterios: que sea claro, visible desde el inicio, legible, presente en cada pieza y en el idioma del público. Si le pasas el código de conducta al que está adherida tu marca, contrasta cada criterio con su texto; si no, los marca como pendientes de contrastar.

Luego extrae cada afirmación comprobable, la clasifica por tipo (cifra, comparativa, superlativo, garantía, oferta, sector regulado) y le asigna un riesgo según la prueba que hayas aportado. Sin prueba, el riesgo es alto, aunque la cifra venga del propio brief de la marca. Revisa también lo que se suele olvidar: condiciones de los códigos de descuento, enlaces de afiliado, sorteos y testimonios de personas que en realidad son del equipo.

Solo al final reescribe, con la mínima intervención posible, y da un veredicto por pieza. El orden importa: reescribir antes de saber qué está probado lleva a pulir frases que habría que quitar.

## Un ejemplo

```text
Usa la skill de revisión de cumplimiento publicitario.

Somos una empresa de software de facturación para
autónomos, en España. Tenemos tres creadores con un
reel y tres stories cada uno, pagados y con código de
descuento. Te pego los guiones y los captions. En el
brief pusimos que el programa "ahorra horas cada mes";
tenemos una encuesta interna a clientes, te paso el
resumen. Estamos adheridos al código de Autocontrol,
te pego el apartado de influencers.
```

Devuelve un resumen con el veredicto de cada pieza, una tabla con el aviso actual de cada reel y cada story, qué falla y dónde colocar el aviso propuesto, y otra tabla con cada afirmación literal, su tipo, su riesgo, la prueba que hay y la reescritura. En un caso así es habitual que la frase del ahorro de horas quede acotada a lo que la encuesta permite decir y que las stories sin aviso propio aparezcan como "no publicar hasta resolver". Cierra con los textos completos corregidos y la lista de pendientes.

## Cuándo no usarla

No es asesoramiento legal. Si anuncias productos de salud, inversión, criptoactivos, alimentación, alcohol o juego, o si tu público incluye menores, la skill te dirá qué piezas llevar a un abogado, pero no las da por buenas.

Tampoco sirve para decidir con quién trabajar ni para negociar el trato. Para lo primero está [auditar a un creador antes de pagarle](/blog/auditar-un-creador-antes-de-pagar); para dejar por escrito la obligación de identificar la publicidad, el [contrato de colaboración con influencer](/skills/contrato-colaboracion-influencer). Si el contenido va a salir como anuncio desde el perfil del creador, revisa también la parte técnica con la skill de [whitelisting de anuncios con creadores](/skills/whitelisting-anuncios-con-perfil-creador).

Y si lo que buscas es que la colaboración no se note, esta skill no te va a ayudar: su trabajo es que se note lo justo y de forma clara.
