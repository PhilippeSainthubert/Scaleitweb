---
title: "Cómo formular hipótesis para un test A/B: la skill que prioriza"
description: "Cómo formular hipótesis para un test A/B: una skill que convierte hallazgos de GA4, grabaciones y auditorías en hipótesis con métrica y prioridad."
nombre: "Banco de hipótesis para test A/B"
tema: cro
pubDate: 2026-12-02
necesita:
  - "Los hallazgos de partida: auditoría, notas de grabaciones, datos de GA4 o ideas del equipo"
  - "La página o el flujo afectado: URL, texto o capturas"
  - "Sesiones y conversiones al mes de cada paso del embudo"
  - "Qué vendéis, a quién y qué cuenta como lead bueno"
  - "Con qué herramienta se testea y qué sabe hacer"
entrega: "Un banco de hipótesis priorizado: tabla con la puntuación de cada una y ficha completa de las primeras, con causa, variante descrita, métrica primaria y de guardia, viabilidad según el volumen y cola de las próximas semanas."
herramientas: ["Informe de auditoría", "GA4", "Grabaciones de sesión", "Herramienta de test A/B"]
preguntas:
  - p: "¿Cómo se formula una hipótesis para un test A/B?"
    r: "Con cuatro piezas: la evidencia observada con su fuente y su número, el cambio concreto que vas a hacer, la métrica primaria que debería moverse y la causa que explica por qué. Si no existe un resultado capaz de tumbarla, no es una hipótesis, es un deseo."
  - p: "¿Sirve si mi web tiene poco tráfico?"
    r: "Sí, y es donde más se nota. La skill comprueba hipótesis por hipótesis si hay volumen para concluir y, cuando no lo hay, lo dice y propone la salida: agrupar cambios, subir la métrica a un paso con más tráfico o decidir por criterio midiendo antes y después."
  - p: "¿Me dice cuánto va a subir la conversión cada test?"
    r: "No. Puntúa el impacto esperado de 1 a 5 según la evidencia y el alcance del cambio, que es lo que sirve para ordenar la cola. Un porcentaje de mejora inventado antes de lanzar no es una previsión."
  - p: "¿Qué diferencia hay entre esto y una auditoría de la página?"
    r: "La auditoría encuentra los problemas. Esta skill empieza donde acaba: coge esos hallazgos, les busca una causa, los convierte en experimentos con métrica y variante, y decide el orden en que se lanzan."
---

Esta skill convierte hallazgos sueltos en hipótesis de test A/B que se pueden ejecutar y priorizar. Cada una sale con la evidencia que la sostiene, la causa que explica el comportamiento, la variante descrita al detalle, la métrica primaria y las de guardia, una comprobación de si hay volumen para concluir y una puntuación que ordena la cola.

Compensa cuando tienes una auditoría, un puñado de grabaciones o una lista de ideas del equipo y no sabes por dónde empezar, o cuando ya testeáis pero los resultados no enseñan nada porque nadie escribió qué se esperaba antes de lanzar.

## Para qué sirve

El fallo habitual no es la falta de ideas, es que las ideas nunca llegan a convertirse en preguntas. Alguien dice que hay que quitar campos del formulario, otro que falta un vídeo, y acaba lanzándose lo que propuso quien manda. Cuando el test termina, nadie sabe interpretar el resultado: si gana, se celebra sin entender por qué; si pierde, se descarta la idea entera cuando quizá solo estaba mal ejecutada.

Hecho a mano, el backlog se llena de frases que no se pueden tumbar: "mejorar la experiencia del formulario", "modernizar la home". Con un prompt suelto salen veinte hipótesis con buena pinta y ningún filtro: ninguna comprueba si la web tiene tráfico suficiente para que el test concluya, varias testean cosas que simplemente están rotas, y la métrica es siempre la misma conversión final, que en B2B tarda semanas en moverse.

El otro agujero típico es la calidad. Un test que sube los envíos de formulario y llena el CRM de correos genéricos se apunta como victoria, hasta que alguien mira el pipeline tres meses después y ve que [el CPL ha bajado pero las oportunidades no](/blog/cpl-enganoso-ciclos-largos).

## Cómo trabaja

Primero clasifica la evidencia de cada hallazgo en tres niveles: dato con denominador, patrón cualitativo repetido o heurística. Esa etiqueta viaja con la hipótesis hasta el final y pesa en la puntuación, porque una idea nacida de una buena práctica no vale lo mismo que una nacida de 1.200 sesiones.

Después descarta lo que no es un test: lo que está roto se arregla, no se testea, y lo que no se está midiendo se mide antes. Solo entonces busca la causa del comportamiento, que es el paso que casi siempre se salta. Del hallazgo "abandono en el formulario" salen variantes distintas según creas que sobran campos o que el visitante no sabe qué pasa al enviar, y sin esa frase escrita el test gana o pierde sin enseñar nada.

Con la causa clara llega la plantilla de la hipótesis, la métrica primaria con sus métricas de guardia, y la comprobación de viabilidad. Ese orden importa: priorizar antes de saber si un test puede concluir produce colas preciosas e inejecutables. Al final puntúa cuatro ejes (evidencia, alcance, impacto y esfuerzo) y monta la cola evitando tests que se pisen entre sí.

## Un ejemplo

```text
Usa la skill de banco de hipótesis para test A/B.

Te pego el informe de auditoría de nuestra landing de demo y
las notas de 15 grabaciones de sesión.

Vendemos software de gestión documental a despachos de
abogados de 10 a 100 personas. Decide el socio director. Un
lead bueno es un despacho de ese tamaño con email corporativo.

Embudo del último mes: 2.100 sesiones en la landing, 320
llegan a ver el formulario, 24 lo envían, 9 pasan el filtro
de ventas. 62% móvil.

Testeamos con la herramienta que ya tenemos montada; reparte
tráfico 50/50 y mide eventos propios.
```

Lo que devuelve es el resumen de cuántos hallazgos sobreviven como hipótesis, la tabla del banco con la puntuación de cada una, la ficha completa de las primeras con su variante y su decisión escrita de antemano para los tres resultados posibles, los hallazgos que se van a arreglo directo y la cola de las siguientes semanas.

## Cuándo no usarla

No encuentra los problemas por ti. Si vienes sin hallazgos, el paso previo es revisar la página: ahí encaja mejor una [auditoría de landing B2B](/skills/auditoria-landing-b2b).

Tampoco arregla la medición. Si los eventos de GA4 están duplicados o miden lo que no dicen, las hipótesis heredarán ese error con pinta de dato sólido, y conviene pasar antes una [auditoría de eventos](/skills/auditoria-eventos-ga4).

Y no analiza resultados ni decide ganadores. Entrega qué testear, por qué, con qué métrica y en qué orden. La lectura del test, cuando termine, es otro trabajo.
