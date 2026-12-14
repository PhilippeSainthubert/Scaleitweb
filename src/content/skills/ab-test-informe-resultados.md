---
title: "Plantilla de informe de resultados de test A/B: skill para dirección"
description: "Skill que convierte un test A/B terminado en un informe para dirección: decisión, efecto con rango, segmentos, efectos secundarios y siguiente test."
nombre: "Informe de resultados de un experimento"
tema: cro
pubDate: 2026-12-14
necesita:
  - "Qué se testeó, la hipótesis y el control"
  - "Métrica principal fijada antes de lanzar"
  - "Unidades y conversiones por variante, en números absolutos"
  - "Fechas, reparto previsto y lectura estadística de la herramienta"
  - "Opcional: calidad del lead, bajas u oportunidades del CRM por variante"
  - "Opcional: datos por segmento, tráfico mensual y valor por lead"
entrega: "Un informe de una o dos páginas con resumen ejecutivo, ficha del experimento, resultado como rango, efectos secundarios, segmentos separados en resultado e indicio, aprendizajes y siguiente experimento, más una versión corta para el equipo."
herramientas: ["Export de la herramienta de test", "Analítica web", "Datos del CRM", "Hoja de cálculo"]
preguntas:
  - p: "¿Qué debe incluir un informe de resultados de un test A/B?"
    r: "La decisión tomada, la hipótesis y qué cambiaba, el efecto como rango y no como un único porcentaje, las métricas de control como calidad del lead o bajas, los segmentos separados entre declarados y explorados, qué se aprendió y qué se prueba después. Esta skill lo devuelve en ese orden."
  - p: "¿Cómo presento a dirección un test que no ha dado resultado?"
    r: "Distinguiendo si las variantes son equivalentes o si faltó muestra. Un intervalo estrecho alrededor de cero permite decidir por coste o simplicidad; uno ancho significa que el test no tuvo datos suficientes, no que la idea no funcione."
  - p: "¿Puedo sacar conclusiones de un segmento donde la variante gana mucho?"
    r: "Solo si ese segmento se decidió antes de lanzar. Si lo has encontrado al revisar los datos, es un indicio: lo correcto es convertirlo en el siguiente experimento, no en la decisión."
  - p: "¿En qué se diferencia de la skill de lectura de resultados de test A/B?"
    r: "Esa skill audita a fondo si el ganador aguanta. Esta parte de un resultado ya leído, hace solo un filtro rápido de validez y lo convierte en un informe con aprendizajes y siguiente test para quien decide."
---

Una plantilla de informe de resultados de test A/B sirve para que quien decide entienda en dos minutos qué se probó, qué se decidió y qué se aprendió, sin tener que leer el panel de la herramienta. Esta skill toma los datos de un experimento ya terminado y los convierte en ese informe: decisión, efecto expresado como rango, impacto estimado, efectos secundarios, segmentos, aprendizajes y el siguiente experimento. Compensa cuando el test ya tiene una lectura estadística y hay que contárselo a dirección, documentarlo para el equipo o decidir qué probar a continuación.

## Para qué sirve

El trabajo de un test no termina cuando la herramienta pinta una variante en verde. Falta explicar el resultado a alguien que no lo ha seguido y dejar escrito qué se aprendió, y ahí es donde suele perderse casi todo.

Lo habitual es un mensaje del tipo "la B gana un 12%". Ese número es el punto central de un rango que puede ir de casi nada a bastante más, y dirección lo lee como una cifra segura que luego no aparece en la facturación. Otro fallo frecuente es tratar un test no concluyente como un fracaso: se archiva la idea cuando lo único que pasó es que no había tráfico suficiente.

Con un prompt suelto aparecen dos problemas más. El asistente encuentra diferencias en cualquier segmento que le pidas, y presenta como hallazgo lo que es ruido de mirar muchos cortes. Y redacta un informe que repite el resultado ("ganó la variante con formulario corto") sin decir nada de la hipótesis, así que el siguiente test se elige por intuición otra vez.

## Cómo trabaja

La skill sigue el orden en que una conclusión puede caerse:

1. **Ficha del experimento.** Reconstruye lo que se decidió antes de lanzar: hipótesis, métrica principal, métricas de control y regla de decisión, y marca lo que se reconstruye ahora.
2. **Filtro de validez.** Reparto, semanas completas, cambios durante el test y fuentes. Si algo falla, el informe lo dice en la primera línea y no saca conclusiones. Para una revisión a fondo está la [lectura de resultados de test A/B de landing y email](/skills/test-ab-lectura-resultados).
3. **Clasificación del resultado.** Gana, pierde, equivalentes o no concluyente, según el intervalo y no solo el valor p.
4. **Impacto en negocio.** El efecto como rango y, si das tráfico y valor por lead, una estimación con la fórmula a la vista.
5. **Efectos secundarios.** Calidad del lead, bajas u oportunidades por variante. Si una métrica de control cruza su umbral, manda sobre la principal.
6. **Segmentos.** Separa los declarados antes de lanzar, que son resultado, de los explorados después, que son indicios.
7. **Aprendizajes y siguiente experimento.** Como máximo tres aprendizajes ligados a la hipótesis, y una propuesta de test que sale de ellos.

El orden importa porque cada paso puede anular los siguientes: no tiene sentido estimar euros sobre un test mal repartido, ni implementar una variante que trae más leads y menos oportunidades. La significancia no la calcula: la recibe de tu herramienta o del [dimensionado y lectura de un test A/B](/skills/calculo-muestra-test-ab).

## Un ejemplo

```text
Prepara el informe de resultados de este test para el comité de dirección.

Página: landing de solicitud de demo.
Hipótesis (escrita antes): reducir el formulario de 7 a 4 campos sube
las solicitudes porque los campos de empresa frenan al visitante frío.
Métrica principal: solicitud de demo. Control: oportunidades en el CRM.
Fechas: 4 semanas completas, reparto 50/50 por usuario.
Control: [usuarios] y [solicitudes]. Variante B: [usuarios] y [solicitudes].
Lectura de la herramienta: [valor p] e [intervalo de la diferencia].
CRM: oportunidades por variante. Segmentos: móvil y escritorio (decidido antes).
Tráfico mensual de la página: [usuarios]. Valor medio de una oportunidad: [importe].
```

Te devuelve un resumen ejecutivo de cinco líneas con la decisión y el nivel de confianza, la ficha del experimento, la tabla de resultados con su intervalo, el estado de las oportunidades por variante, la lectura por dispositivo, hasta tres aprendizajes, la ficha del siguiente test y un mensaje corto para el canal del equipo. Si las oportunidades del CRM aún no han madurado, lo marca y propone una fecha para revisarlas.

## Cuándo no usarla

Si el test aún no ha terminado o no tienes la lectura estadística, llegas pronto: primero sácala con tu herramienta o con la skill de dimensionado. Si lo que necesitas es saber si el ganador es fiable, con revisión de fuentes, partición de listas y aperturas de email, usa antes la lectura de resultados de test A/B de landing y email, y después esta para el informe.

No sirve para informes de rendimiento continuo, como el mensual de una web o de una campaña: está pensada para un experimento con control y variante. Tampoco convierte en aprendizajes un test sin hipótesis: puede reconstruirla contigo, pero lo marcará como reconstruida y el informe valdrá menos. Y no genera ideas desde cero: si no tienes claro qué probar, el siguiente test que propone sale de este resultado, no de un análisis de toda la web.
