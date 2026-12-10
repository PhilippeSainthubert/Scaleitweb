---
name: segmentacion-cuentas-priorizadas
description: Toma una lista de cuentas objetivo B2B con datos firmográficos y señales de actividad, puntúa cada cuenta en dos ejes separados, ajuste al ICP e intención de compra, y la coloca en una matriz de cuatro tramos de prioridad con la estrategia de cada tramo (canal, mensaje, cadencia, responsable y regla para subir o bajar de tramo). Pondera las señales por tipo y por antigüedad, evita que una sola persona curiosa infle la intención de una empresa y ajusta el tamaño de cada tramo a la capacidad real del equipo. Úsala cuando pidan priorizar cuentas objetivo, segmentar una lista ABM por prioridad, cruzar encaje e intención, decidir qué cuentas trabajar primero o repartir cuentas entre ventas y marketing.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/segmentacion-cuentas-priorizadas
---

# Segmentación y priorización de cuentas

Esta skill entrega la lista de cuentas puntuada por ajuste y por intención, repartida en cuatro tramos de prioridad, con la estrategia de cada tramo y las reglas para mover cuentas entre tramos. No busca cuentas nuevas, no enriquece datos que no estén en lo que te pasan y no escribe los mensajes de prospección.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **La lista de cuentas**, en CSV o pegada: una fila por empresa con nombre, dominio y las columnas firmográficas que haya (sector, plantilla, facturación, país, tecnología). Si ya existe una nota de ajuste al ICP, que venga en una columna.
2. **Las señales de actividad**, de cuenta o de contacto, cada una con su fecha: visitas a páginas, formularios, eventos, respuestas a emails, ofertas de empleo, rondas, cambios de directivos o de tecnología.
3. **El ICP escrito**, aunque sean cuatro líneas, y los descartes duros (países, sectores o tamaños que no se trabajan).
4. **Capacidad**: cuántos comerciales y cuántas cuentas nuevas puede trabajar bien el equipo a la semana, y qué puede hacer marketing (campañas a listas de empresas, email, contenido).

Opcional y muy útil: oportunidades abiertas y cerradas del último año con su cuenta y su fecha de creación, y el estado de cada cuenta en el CRM (cliente, oportunidad abierta, perdida, nunca tocada).

Si no hay señales con fecha, dilo al principio: solo se puede puntuar ajuste, y la entrega es una ordenación por encaje, no una matriz. Si no hay ICP escrito, reconstruye uno mínimo desde los clientes actuales y márcalo como provisional en toda la entrega. Si no hay histórico de oportunidades, los pesos de intención son hipótesis y así se presentan.

## Proceso

### Paso 1. Limpia y separa lo que no se toca

Normaliza dominios (sin www ni subdominios) y deduplica por dominio quedándote con la fila más completa. Asigna cada señal de contacto a su cuenta por el dominio del email o por el campo de empresa; las que no se puedan asignar van a una lista aparte, no se reparten a ojo.

Saca de la matriz, antes de puntuar:

- **Clientes actuales**: se priorizan con otra lógica (expansión, renovación). Lístalos aparte.
- **Cuentas con oportunidad abierta**: ya tienen dueño. Se marcan, no se reasignan.
- **Descartes duros**: competidores, partners, fuera de cobertura. Con su motivo.

Error típico: dejar dentro las oportunidades abiertas. Salen con intención altísima y esconden las cuentas nuevas que hay que abrir.

### Paso 2. Puntúa el ajuste, o usa el que ya existe

Si la lista trae una nota de ajuste fiable, úsala. Si no, monta una versión corta: cuatro a seis criterios legibles en una columna, con niveles literales (qué valores de sector valen 3, cuáles 2, cuáles 0), pesos gruesos que sumen 100 y nota de 0 a 100.

Un dato ausente nunca puntúa cero: se descuenta del cálculo y se anota la fiabilidad de la fila (porcentaje del peso cubierto con datos reales). Una cuenta con fiabilidad por debajo del 60% no puede ir al tramo de arriba por ajuste hasta que se complete el dato.

### Paso 3. Clasifica las señales antes de sumarlas

No todas las señales dicen lo mismo. Agrúpalas en tres niveles:

- **Alta intención**: solicitud de demo o contacto, visitas repetidas a precios o a páginas de producto concretas, respuesta positiva a un email, pregunta directa en un evento.
- **Intención media**: asistencia a un webinar, descarga de un recurso de fondo de embudo, oferta de empleo para el rol que usa tu producto, cambio de directivo en el área que compra, cambio de tecnología relacionada.
- **Contexto**: ronda de financiación, apertura de oficina, noticia de crecimiento, visitas al blog, aperturas de email.

Las aperturas de email no cuentan como intención: las protecciones de privacidad de los clientes de correo las distorsionan. Las visitas al blog, solas, tampoco.

### Paso 4. Puntúa la intención con antigüedad y amplitud

Da puntos por nivel (por ejemplo, 30, 15 y 5) y aplica tres correcciones:

1. **Antigüedad**: una señal de los últimos 30 días cuenta entera, de 31 a 90 días cuenta la mitad y con más de 90 días no cuenta. Ajusta las ventanas si el ciclo de venta del usuario es muy largo o muy corto, y dilo.
2. **Tope por tipo**: diez visitas de la misma persona a la misma página no son diez señales. Cuenta cada tipo de señal una vez por persona y periodo.
3. **Amplitud**: premia que la señal venga de varias personas de la misma cuenta. Dos o tres contactos distintos moviéndose pesan más que uno muy activo, porque en B2B compra un grupo.

Lleva la suma a una escala de 0 a 100 con un tope, para que una cuenta hiperactiva no aplaste al resto. Si hay histórico, compruébalo: las cuentas que abrieron oportunidad el último trimestre deberían tener más intención en los 90 días anteriores que las demás. Si no se separan, revisa los pesos antes de seguir.

### Paso 5. Corta la matriz

Fija un umbral en cada eje. Para ajuste, el que separe a la mayoría de tus clientes actuales del resto. Para intención, una regla legible: al menos una señal de alta intención o dos señales de intención media de tipos distintos en 90 días. Con eso salen cuatro tramos:

- **Tramo 1, ajuste alto e intención alta**: trabajo comercial inmediato.
- **Tramo 2, ajuste alto e intención baja**: cuentas que quieres pero que no se mueven. Se calientan.
- **Tramo 3, ajuste bajo e intención alta**: se cualifican, no se persiguen. O el ajuste está mal medido o es curiosidad.
- **Tramo 4, ajuste bajo e intención baja**: sin esfuerzo manual.

Comprueba tamaños contra capacidad. El tramo 1 no puede superar lo que ventas atiende en dos o tres semanas; si se pasa, sube el umbral de intención, no el de ajuste. Si sale vacío, revisa si las señales están bien asignadas a las cuentas.

Error típico: dar prioridad máxima al tramo 3 porque "están activos". Una cuenta fuera de sector que pide demo merece una cualificación rápida, no un comercial sénior durante un mes.

### Paso 6. Define la estrategia de cada tramo

Una base razonable, que debes ajustar a la capacidad del usuario:

- **Tramo 1**: comercial asignado por cuenta, contacto en pocos días desde la señal, varias personas del comité, mensaje que parte de la señal concreta. Objetivo: reunión.
- **Tramo 2**: marketing y ventas juntos, campañas a la lista de empresas, contenido por sector, contacto comercial ligero y vigilancia de señales. Objetivo: que aparezca intención.
- **Tramo 3**: una pregunta o una llamada corta para cualificar, o respuesta del equipo de entrada. Si no encaja, se le atiende sin esfuerzo de venta.
- **Tramo 4**: nurturing de bajo coste o nada. Revisión trimestral.

Escribe las **reglas de movimiento**: qué señal sube una cuenta del 2 al 1, cuánto tiempo sin señales devuelve una cuenta del 1 al 2 y cada cuánto se recalcula la matriz (semanal si las señales llegan a diario, mensual si no).

## Qué entregas

1. **Veredicto** en cinco líneas: cuentas analizadas, cuántas en cada tramo, cuántas fuera de la matriz y por qué, cobertura de señales con fecha y si la intención se pudo validar contra el histórico.
2. **Criterios de ajuste**: tabla con criterio, peso, niveles y de dónde sale el peso (evidencia o hipótesis).
3. **Tabla de señales**: tipo de señal, nivel, puntos, ventana de antigüedad y fuente.
4. **Fichero puntuado**, con columnas: empresa, dominio, nota de ajuste, fiabilidad, nota de intención, señales que la explican con su fecha, número de personas activas, tramo, motivo en una línea y responsable.
5. **Matriz**: los cuatro tramos con número de cuentas, ajuste medio e intención media.
6. **Estrategia por tramo**: tabla con tramo, objetivo, canal, base del mensaje, cadencia, responsable, cupo semanal y regla de salida.
7. **Listas aparte**: clientes, oportunidades abiertas, descartes y señales sin asignar.
8. **Supuestos y pendiente de verificar**.

## Reglas

- No inventes señales, fechas, plantillas ni tecnologías. Si un dato no está, la celda queda vacía.
- No deduzcas el sector, el tamaño ni la intención por el nombre de la empresa.
- No sumes ajuste e intención en una sola nota: son dos ejes y la matriz existe para verlos por separado.
- No cuentes como señal de compra algo sin fecha ni algo que no se pueda atribuir a la cuenta.
- Marca con "[hipótesis]" todo peso que no salga de datos del usuario y con "[sin verificar]" los datos de enriquecimiento automático.
- No afirmes qué filtros, campos o límites tiene una herramienta concreta. Describe lo que hay que exportar y pide que se compruebe.
- No prometas reuniones, respuestas ni ingresos por tramo. Di qué medir: oportunidades nuevas por tramo y cuántas vinieron del tramo 4, que es la señal de que el modelo se equivoca.
- Trabaja a nivel de cuenta y no copies datos personales de contactos a la salida más allá del número de personas activas.
