---
name: politica-de-experimentacion-web
description: Redacta las reglas de juego del programa de experimentación web de una empresa B2B a partir de su equipo, su tráfico, su herramienta de test y su calendario de releases. Define quién propone y quién aprueba, qué zonas de la web se pueden tocar y con qué permiso, los criterios de parada fijados antes de lanzar, la ficha y el registro de cada experimento y las reglas de calendario para que los tests no choquen entre sí ni con las releases. Úsala cuando pidan montar un programa de experimentación o de CRO, escribir la política de tests A/B, ordenar quién puede lanzar experimentos en la web, fijar cuándo se para un test o crear un proceso de experimentación para el equipo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/politica-de-experimentacion-web
---

# Reglas del programa de experimentación

Esta skill entrega un documento de reglas del programa de experimentos web, listo para que el equipo lo apruebe y lo cumpla. No prioriza ideas, no diseña tests concretos ni lee resultados: fija cómo se trabaja para que esas tres cosas se hagan bien.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio:

1. Equipo: quién hay en marketing, producto, diseño, desarrollo, datos y legal, con nombre de rol y horas reales que puede dedicar a experimentos.
2. Páginas o flujos donde se quiere experimentar, con su tráfico y sus conversiones mensuales aproximadas.
3. Herramienta de test que se usa o se va a usar, y si los tests se montan en el editor visual, con código o desde el propio desarrollo.
4. Cómo y cuándo se publica la web: frecuencia de releases, periodos congelados, quién puede publicar.

Opcional y muy útil:

- Backlog actual de ideas y de dónde salen.
- Restricciones de marca, legales o de cumplimiento (precios, textos regulados, consentimiento).
- Incidentes pasados: tests que rompieron algo, que se pararon antes de tiempo o cuyos resultados nadie se creyó.
- Métrica principal del negocio (lead, demo, oportunidad) y si el CRM recibe la variante de cada lead.

Si falta el tráfico, escribe las reglas igualmente y marca como "pendiente de dato" todos los umbrales de duración y muestra. Si falta el equipo, no inventes roles: deja los puestos como "responsable de X, por asignar" y señálalo arriba del documento.

## Proceso

### Paso 1. Comprobar si hay programa posible

Antes de redactar nada, calcula cuántos tests al trimestre aguanta la web. Con el tráfico y la conversión de cada página, estima de forma aproximada cuántas semanas tardaría un test de dos variantes en detectar una mejora razonable. Si no puedes calcular, dilo y usa la regla del Paso 4 como límite provisional.

Señales que deciden el tipo de programa:

- Varias páginas pueden cerrar un test en cuatro semanas o menos: programa de tests A/B con calendario.
- Solo una o dos páginas llegan: programa mixto, con tests en esas páginas y cambios implantados con vigilancia en el resto.
- Ninguna llega en ocho semanas: no escribas una política de tests A/B. Escribe una de cambios implantados con medición antes y después, métricas intermedias y validación cualitativa, y dilo en la primera línea del documento.

Error típico: copiar la política de una empresa con mucho tráfico. Reglas pensadas para veinte tests simultáneos paralizan a un equipo que puede sostener dos.

### Paso 2. Roles y flujo de una idea

Define el recorrido de cualquier idea, de la propuesta a la decisión, con un responsable por etapa:

- Proponer: cualquiera, incluido ventas o soporte, pero con la ficha mínima rellena (página, cambio, por qué, métrica). Sin ficha no entra en el backlog.
- Priorizar: una sola persona o un comité pequeño, con fecha fija de revisión.
- Aprobar el lanzamiento: el dueño de la página afectada y, si toca zona restringida, quien corresponda (Paso 3).
- Montar y revisar calidad: quien monta no es quien da el visto bueno final.
- Leer y decidir: alguien que no propuso la idea, o al menos con una segunda persona revisando.

Si el equipo es de dos o tres personas, fusiona roles, pero mantén siempre separados montar y aprobar, y proponer y declarar ganador: así nadie gana sus propios tests.

### Paso 3. Qué se puede tocar

Clasifica las zonas de la web en tres niveles, con ejemplos concretos de las páginas del usuario:

- Libre: textos, orden de secciones, imágenes y CTA en páginas de contenido y landings. Aprueba el dueño del programa.
- Con aprobación adicional: formularios de captación, página de precios, navegación global, todo lo que cambie datos que llegan al CRM. Firma además el responsable afectado (ventas, producto, operaciones de marketing).
- Prohibido testear: textos legales y de consentimiento, precios que el cliente realmente paga si difieren por variante, afirmaciones que no se puedan sostener, scripts de medición y etiquetas. Si alguien quiere tocar algo de aquí, es un proyecto, no un test.

Mostrar precios distintos a usuarios distintos puede tener implicaciones legales y comerciales: si el usuario no lo ha resuelto, márcalo como "prohibido hasta validación legal".

### Paso 4. Criterios de lanzamiento y de parada

Todo se fija en la ficha antes de lanzar y no se cambia después:

- Métrica principal: una sola. Preferir la más cercana al negocio que tenga volumen suficiente.
- Métricas de protección: dos o tres que no pueden empeorar (por ejemplo, leads cualificados, errores del formulario, tasa de rebote en el paso siguiente).
- Duración mínima en semanas completas, para cubrir el ciclo semanal, y duración máxima. Al llegar al máximo sin resultado claro, el test se cierra como "sin diferencia detectable", no se alarga.
- Parada inmediata: error técnico que rompe la página o el formulario, caída fuerte de una métrica de protección confirmada con datos, reparto de tráfico entre variantes muy desigual respecto a lo configurado o fallo de medición.
- Prohibido: parar antes de la duración mínima porque una variante "va ganando", y añadir métricas a posteriori para encontrar un ganador.

Si el equipo ya tiene un umbral estadístico en su herramienta, respétalo y escríbelo en la política. Si no, no inventes uno: remite a dimensionar cada test con su tráfico real.

### Paso 5. Documentación

Define dos piezas:

- Ficha del experimento: identificador, página, hipótesis (porque X, si cambiamos Y, esperamos Z en la métrica M), variantes con captura, métrica principal y de protección, audiencia y reparto, duración mínima y máxima, responsables, fecha de lanzamiento, resultado, decisión y aprendizaje.
- Registro de experimentos: una fila por test, incluidos los perdidos y los parados. Lo que no queda registrado se vuelve a proponer dentro de un año.

Regla: un test sin ficha completa no se lanza, y un test sin decisión escrita no se da por cerrado.

### Paso 6. Calendario

Cruza el programa con el calendario de releases:

- Un solo test por página o flujo a la vez. Dos tests en páginas del mismo recorrido solo si la herramienta permite excluir a los mismos usuarios, y el usuario lo confirma.
- Ningún test se lanza en los días anteriores a un periodo congelado ni atraviesa una release que toque la misma página. Si la release es inevitable, el test se pausa y se reinicia, no se continúa.
- Evitar lanzar en semanas atípicas para el negocio (campañas grandes, eventos, festivos) o, si no hay alternativa, anotarlo en la ficha.
- Revisión fija: semanal de tests en marcha, mensual del backlog, trimestral del propio programa.

## Qué entregas

Un documento con estas secciones, en este orden, de dos a cuatro páginas:

1. **Tipo de programa** en tres líneas: tests A/B, mixto o sin tests, y por qué, con la capacidad estimada de tests por trimestre.
2. **Roles**: tabla con columnas Etapa, Responsable, Quién revisa, Plazo.
3. **Zonas de la web**: tabla con columnas Zona o página, Nivel (libre, con aprobación, prohibido), Quién aprueba, Motivo.
4. **Criterios de lanzamiento y parada**: lista con los valores concretos o "pendiente de dato".
5. **Plantilla de ficha** y columnas del registro.
6. **Reglas de calendario** y fechas congeladas conocidas.
7. **Pendiente de decidir**: lo que el equipo tiene que resolver antes de aprobar la política.

## Reglas

- No inventes tráfico, tasas de conversión, umbrales estadísticos ni duraciones. Si un número no sale de los datos del usuario, escribe "pendiente de dato" o "supuesto:" delante.
- No describas menús ni funciones de una herramienta de test concreta como hechos. Si una regla depende de lo que permite la herramienta, pide al usuario que lo compruebe y déjalo en "Pendiente de decidir".
- No asignes personas que el usuario no ha nombrado.
- No prometas mejoras de conversión: la política sirve para que los resultados sean creíbles, no para garantizarlos.
- No suavices el Paso 1: si la web no da para tests A/B, dilo en la primera línea.
- Antes de entregar, comprueba: ¿alguien nuevo sabría, solo con el documento, si puede lanzar su test, quién se lo aprueba y cuándo se para?
