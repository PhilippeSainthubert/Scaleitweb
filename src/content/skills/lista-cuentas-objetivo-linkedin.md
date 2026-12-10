---
title: "Cómo hacer una lista de prospección en LinkedIn: skill de IA"
description: "Skill que convierte tu export de LinkedIn o Sales Navigator en cuentas con su contacto principal y secundario, listas para escribir y con el motivo."
nombre: "Preparar un export de LinkedIn para prospección"
tema: linkedin
pubDate: 2026-12-10
necesita:
  - "Un export de búsqueda o una lista pegada de empresas y perfiles"
  - "Los criterios de tu cliente ideal, o tus cuentas ya puntuadas"
  - "Los cargos que deciden, influyen y usan"
  - "Lista de exclusión y señales de intención, si las tienes"
entrega: "Una tabla de cuentas por estado (lista para escribir, falta contacto, revisar, descartada) con señal fechada, contacto principal y secundario y el motivo de cada decisión, más los duplicados fusionados y los supuestos usados."
herramientas: ["Export de búsqueda de LinkedIn o Sales Navigator", "Lista de empresas en CSV", "CRM"]
preguntas:
  - p: "¿Cuántas cuentas debería tener una lista de prospección en LinkedIn?"
    r: "Las que tu equipo pueda trabajar bien antes de que las señales caduquen. Por eso la skill no fija un número: ordena las cuentas listas para escribir y, si tienes cupo semanal, te dice qué parte empezar ya."
  - p: "¿La skill saca los datos de LinkedIn por mí?"
    r: "No. Trabaja con lo que exportas o pegas. Cómo obtienes esos datos es cosa tuya, y conviene que respetes las condiciones de uso de LinkedIn y la normativa de protección de datos."
  - p: "¿En qué se diferencia de la skill de lista de cuentas objetivo?"
    r: "Lista de cuentas objetivo parte de tu ICP y decide qué segmentos buscar, con qué filtros y con qué cupo semanal. Esta parte del export que ya tienes: lo pasa de filas de persona a cuentas, lee con cautela los datos de LinkedIn y te dice a quién escribir primero en cada cuenta."
---

Para hacer una lista de prospección en LinkedIn que sirva hay que partir de una búsqueda y recortarla con criterio: pasar de perfiles sueltos a cuentas, quitar duplicados, sacar a quien no debes contactar y decidir a quién escribir primero en cada empresa. Esta skill hace ese trabajo con tu export de búsqueda o una lista pegada de empresas y perfiles, y te devuelve las cuentas listas para escribir, con su contacto principal y secundario y el motivo de cada decisión.

Compensa cuando ya tienes una búsqueda con cientos de filas y no sabes por dónde empezar, o cuando vas a lanzar una campaña de mensajes o de email y necesitas saber qué cuentas tienen ya a la persona adecuada y cuáles no.

## Para qué sirve

Un export de búsqueda en bruto no es una lista de prospección. Trae la misma empresa escrita de tres formas, personas que cambiaron de trabajo hace meses, clientes actuales, algún competidor y una mezcla de cargos donde el que decide está al lado del becario. Si se escribe a esa lista por orden de aparición, se gastan los mejores días de la campaña en cuentas que nunca iban a comprar.

A mano, lo normal es filtrar por sector y tamaño y dar el resto por bueno. Con un prompt suelto suele salir otra cosa: señales que el asistente "recuerda" sin fecha ni fuente, y tamaños de empresa tratados como verdad cuando son lo que la propia empresa declara en su página. Lo que falta casi siempre es el motivo: por qué esta cuenta está arriba y esa abajo, y a quién de dentro se le escribe.

## Cómo trabaja

Primero revisa el export: cuántas filas tienen cargo, empresa, URL de perfil y tamaño, porque eso decide lo fiable que será todo lo demás. Después pasa de filas de persona a cuentas, quitando duplicados por URL de empresa, dominio o nombre normalizado. Cuando alguien aparece en dos empresas no lo trata como un duplicado más, sino como un posible cambio de trabajo, que además es una señal.

Luego aplica las exclusiones: clientes, oportunidades abiertas, competidores, partners y empresas que no cumplen un criterio obligatorio. No tiene sentido seguir trabajando lo que no se va a contactar.

Para el encaje de cada cuenta no inventa un modelo propio: usa tus tramos si ya los tienes o el método de [scoring de ajuste al ICP para cuentas](/skills/icp-scoring-ajuste-cuenta). Lo suyo es leer los datos de LinkedIn con su límite (tamaño y sector autodeclarados, ubicación de la persona frente a la sede), asignar a cada perfil su papel según los cargos que le das, leyendo el cargo junto al tamaño de la empresa, y elegir contacto principal y secundario.

Al final deja cada cuenta como lista para escribir, falta contacto, revisar o descartada, y ordena primero las que tienen una señal reciente con fecha. Si quieres ver el razonamiento detrás de trabajar con señales, está en el artículo sobre [cómo construir una lista de prospección con señales](/blog/lista-prospeccion-con-senales).

## Un ejemplo

```text
Usa la skill de preparar un export de LinkedIn para prospección.

Vendemos software de planificación de turnos para
cadenas de clínicas dentales y de fisioterapia.

Cliente ideal: España, 5 o más centros (obligatorio).
Suman: crecimiento en número de centros, más de 50
empleados, usar todavía hojas de cálculo para turnos.

Deciden: dirección general, dirección de operaciones.
Influyen: RRHH, responsable de centro.

Excluir: los clientes y competidores de la pestaña 2.
Señales que tengo: ofertas de empleo de la pestaña 3.
Podemos trabajar 25 cuentas por semana.

[pego el CSV del export de búsqueda, 340 filas]
```

Devuelve un resumen con las filas recibidas, lo fusionado y lo descartado, y una tabla de cuentas por estado. En un caso así, una cadena con oferta abierta de coordinador de turnos y su directora de operaciones en la lista quedaría lista para escribir, arriba, con ese motivo escrito; una cadena que encaja pero de la que solo hay un perfil de marketing iría a "falta contacto", con el cargo que conviene buscar; y las filas sin número de centros ni tamaño quedarían en Revisar en vez de recibir una nota inventada. Si las cuentas listas superaran el cupo semanal, propondría por cuáles empezar, y al final listaría los supuestos que ha tenido que hacer, como la ventana de antigüedad de las señales.

## Cuándo no usarla

Si todavía no tienes la búsqueda hecha y lo que necesitas es decidir qué segmentos atacar, con qué filtros y cuántas cuentas por semana, empieza por [construir la lista de cuentas objetivo](/skills/lista-cuentas-objetivo) y vuelve aquí con el export.

Si solo tienes empresas y quieres puntuarlas por sector, tamaño o tecnología, sin personas, el scoring de ajuste al ICP es más directo. Si lo que necesitas es el comité de compra completo de una cuenta concreta, o investigar sus señales a fondo, hay skills específicas para eso: esta solo usa lo que trae el export.

No extrae datos de LinkedIn, no busca emails ni escribe mensajes. Tampoco cruza nada con tu CRM por su cuenta: si no le pasas la lista de exclusión, te avisará, pero el cruce lo tienes que hacer tú antes de escribir a nadie.
