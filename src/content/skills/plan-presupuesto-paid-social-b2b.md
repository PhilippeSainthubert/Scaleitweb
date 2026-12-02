---
title: "Cómo repartir el presupuesto de paid social B2B: skill de IA"
description: "Cómo repartir el presupuesto de paid social en B2B: una skill que distribuye la inversión por red, fase y campaña con CPL objetivo y mínimos para aprender."
nombre: "Reparto de presupuesto en paid social B2B"
tema: paid-social
pubDate: 2026-12-02
necesita:
  - "Presupuesto mensual de medios"
  - "Objetivo de pipeline y plazo"
  - "Ticket medio, margen y ciclo de venta"
  - "Tasas del embudo, de lead a cierre"
  - "Histórico de CPL por canal, con gasto y leads"
  - "Redes disponibles y qué conversiones llegan a la plataforma"
entrega: "Un plan de reparto de la inversión mensual: cuánto va a cada red, a cada fase del embudo y a cada campaña, con el evento que optimiza cada una, su CPL o CPA objetivo, el umbral mínimo para salir de la fase de aprendizaje y el calendario de los tres primeros meses. Incluye la cuenta al revés que dice si el objetivo de pipeline cabe en el presupuesto."
herramientas: ["Objetivos de pipeline", "Histórico de CPL por canal", "Ticket medio y margen", "Informes de campañas anteriores", "CRM"]
preguntas:
  - p: "¿Qué porcentaje del presupuesto hay que poner en cada red?"
    r: "No hay un porcentaje estándar que sirva para todas las empresas, y desconfía de quien te dé uno. La skill lo decide con tu ticket, tu ciclo y tu histórico, y después comprueba que cada bloque llega al mínimo para aprender: si no llega, recorta redes en vez de repartir más fino."
  - p: "¿Cuántas campañas puede sostener un presupuesto de paid social B2B?"
    r: "Las que salgan de dividir el presupuesto de cada bloque entre el mínimo que necesita una campaña para acumular conversiones suficientes por semana. Suelen ser bastantes menos de las que se quieren montar, y esa es justo la decisión que la skill te obliga a tomar antes de lanzar."
  - p: "¿Qué CPL objetivo debería ponerme?"
    r: "Uno por bloque, no uno para toda la cuenta. La skill calcula el CPL máximo que soporta tu ticket y tu margen, y lo ajusta por la tasa de conversión a oportunidad de cada bloque, porque un lead de público frío y uno de retargeting no valen lo mismo."
  - p: "¿Sirve si todavía no tengo histórico de CPL?"
    r: "Sí, pero cambia el sentido del cálculo: en vez de partir del objetivo de pipeline, parte del presupuesto y define qué hay que medir en el primer ciclo. Todo lo que no venga de tus datos queda marcado como supuesto, con el dato que lo sustituye."
---

Esta skill convierte tu presupuesto mensual, tu objetivo de pipeline y tu ciclo de venta en un plan de reparto concreto: cuánto va a cada red, a cada fase del embudo y a cada campaña, con su CPL objetivo y el mínimo que necesita para aprender. Para repartir presupuesto de paid social en B2B empieza por la cuenta al revés, desde las oportunidades que quieres hasta los leads y la inversión que hacen falta, y lo primero que te dice es si el objetivo cabe en el dinero que hay.

Compensa cuando vas a planificar el trimestre o el año, cuando te han recortado el presupuesto y hay que decidir qué se apaga, y cuando llevas meses invirtiendo en tres o cuatro sitios a la vez sin que ninguno dé una señal clara.

## Para qué sirve

El reparto de presupuesto es la decisión que condiciona todas las demás. Puedes tener buenas creatividades y buena segmentación, pero si el dinero está partido entre ocho campañas, ninguna acumula conversiones suficientes para que la plataforma optimice y todas parecen mediocres a la vez.

Hecho a mano falla casi siempre por los mismos sitios. Se reparte por porcentajes heredados de una presentación, sin relación con el ticket ni con el ciclo. Se abren redes nuevas sin quitar de ningún sitio, así que todo baja un poco. Se juzga el gasto del mes por el pipeline del mes, cuando el ciclo de venta es de cuatro, y se apaga lo que todavía no había tenido tiempo de convertir. Se pone un único CPL objetivo para toda la cuenta, lo que hace que el bloque de público frío siempre parezca el caro y acabe siendo el primero en caer. Y se mueve presupuesto cada lunes, reiniciando el aprendizaje de las campañas una y otra vez.

Con un prompt suelto sale un reparto en porcentajes bonitos. El asistente no sabe tu ticket, ni tus tasas, ni cuántas conversiones semanales necesita tu campaña para estabilizarse, y esas tres cosas son las que deciden si el plan es ejecutable o solo una diapositiva.

## Cómo trabaja

El orden importa porque cada paso descarta opciones del siguiente.

Primero hace la cuenta al revés: oportunidades que necesitas, leads que eso implica, inversión que sale con tu CPL. Si el objetivo pide tres veces el presupuesto, el plan empieza ahí y no en los porcentajes. Después calcula el desfase del ciclo de venta y fija qué se puede juzgar en cada corte, porque con ciclos largos el CPL miente, como explica [por qué el CPL te engaña en ciclos de venta largos](/blog/cpl-enganoso-ciclos-largos).

Luego reparte por fase (captura de demanda, creación de demanda, retargeting) antes que por red, y solo entonces baja a redes, con el ticket en la mano para decidir qué coste de clic se aguanta. Si esa decisión está abierta, [dónde invertir en B2B entre Google, LinkedIn y Meta](/blog/google-linkedin-o-meta-en-b2b) te da el criterio previo.

El paso que convierte el reparto en un plan es el de los umbrales: cada campaña necesita un mínimo de conversiones por semana para salir de la fase de aprendizaje, y de ahí sale cuántas campañas sostiene el presupuesto de verdad. Si no salen, la recomendación es recortar estructura, no repartir más fino. Sobre esto, [cuánto presupuesto hace falta para que paid funcione en B2B](/blog/presupuesto-minimo-paid-b2b) explica el suelo por debajo del cual no hay plan que valga. Al final fija CPL objetivo por bloque, reserva para pruebas, calendario de tres meses y las reglas de reasignación por escrito.

## Un ejemplo

```text
Usa la skill de reparto de presupuesto en paid social B2B.

Vendemos software de gestión documental a despachos profesionales
en España. Ticket medio 9.000 euros al año, margen bruto del 80%,
ciclo de venta de 3 meses de lead a cierre y de 5 semanas de lead
a oportunidad. Objetivo: 450.000 euros de pipeline en el semestre.
Presupuesto: 6.000 euros al mes de medios.

Histórico de los últimos 6 meses: LinkedIn 18.000 euros y 140
leads; Google Search 9.000 euros y 110 leads. De cada 10 leads
sale 1 oportunidad en LinkedIn y 2 en Search. Tenemos unas 2.500
visitas al mes y el píxel mide formulario enviado. Nos piden
abrir Meta este trimestre.
```

Lo que devuelve es la cuenta al revés con la diferencia entre lo que pide el objetivo y lo que hay, el reparto por fase y red en tabla con importe diario y CPL objetivo de cada bloque, cuántas campañas aguanta ese presupuesto, qué pasa si se abre Meta sin quitar de otro sitio, el calendario de arranque y qué se podrá leer en cada corte dado el desfase del ciclo.

## Cuándo no usarla

Si las campañas ya están montadas y el problema es de mensaje, formato o segmentación, el reparto no lo arregla. Si no tienes ni un dato propio de CPL ni tasas del embudo, la skill funciona, pero el plan sale como hipótesis y conviene tratarlo así hasta cerrar el primer ciclo. Y si el presupuesto solo da para una campaña en una red, no hace falta un plan de reparto: hace falta elegir bien esa red y dejarla en paz unas semanas.
