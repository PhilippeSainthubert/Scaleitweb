---
name: diccionario-de-metricas
description: Crea el diccionario interno de métricas de un equipo de marketing, ventas o dirección B2B a partir de los informes y los términos que ya usa. Para cada métrica fija la definición de negocio, la fórmula con numerador, denominador y filtros, la fuente de verdad, el dueño y dónde aparece, y saca a la luz los homónimos, los sinónimos y las discrepancias entre GA4, el CRM y el resto de herramientas. Úsala cuando pidan un diccionario de métricas, una plantilla de glosario de KPIs, definir las métricas del equipo, que todos calculen igual la conversión o los leads, o aclarar por qué dos informes dan cifras distintas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/diccionario-de-metricas
---

# Diccionario de métricas y definiciones

Esta skill entrega un diccionario de métricas en el que cada término que usa el equipo tiene una sola definición, una fórmula escrita, una fuente de verdad y un dueño. No calcula las métricas, no monta el dashboard y no decide qué métricas debería seguir el negocio: documenta y ordena las que ya se usan.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Los informes que se usan hoy: exports, capturas de dashboards, presentaciones de comité o el informe mensual. Al menos dos, para poder comparar.
2. Las herramientas de donde salen los datos: GA4, CRM, plataformas de anuncios, facturación, hojas de cálculo.
3. Los roles del equipo que producen o consumen esas métricas.

Opcional y muy útil:

- Definiciones que ya existan, aunque estén desactualizadas.
- Los nombres de los campos o eventos que usan los informes (propiedades del CRM, eventos de GA4).
- Discrepancias conocidas: "marketing dice 120 leads y ventas dice 80".
- Las etapas del pipeline y los estados del lead.

Si solo te dan una lista de nombres de métricas sin informes, avisa de que el diccionario saldrá con muchas fórmulas "por confirmar" y trabaja igual. Si no hay ningún informe ni lista, pide al menos dos de los informes que más se miran en el equipo.

## Proceso

### Paso 1. Inventario de términos

Recorre cada informe y apunta cada métrica que aparece, con el nombre exacto que usa, el informe donde está, el periodo y el valor mostrado si lo hay. No normalices todavía: "Leads", "Contactos nuevos" y "Registros" van como tres filas.

Después busca dos problemas:

- **Sinónimos**: nombres distintos para lo mismo. Señal: mismo periodo, mismo valor o muy parecido, misma herramienta de origen.
- **Homónimos**: el mismo nombre para cosas distintas. Señal: mismo nombre y mismo periodo con valores diferentes en dos informes. Es el problema más caro, porque nadie lo ve hasta que dos personas discuten una cifra.

Error típico: dar por sinónimos dos métricas que coinciden un mes por casualidad. Si solo tienes un periodo, márcalo como "posible sinónimo".

### Paso 2. Qué entra en el diccionario

Una métrica entra si se usa en un informe recurrente o en una decisión: presupuesto, objetivos, comisiones, priorización. Las que aparecen una vez y nadie mira van a un anexo con una línea cada una.

Clasifica cada métrica en un nivel:

- **Resultado**: lo que mira dirección (ingresos, clientes nuevos, pipeline generado).
- **Embudo**: el paso entre etapas (leads, oportunidades, tasas de conversión).
- **Diagnóstico**: lo que explica las anteriores (CTR, coste por clic, sesiones).

Si el inventario pasa de 40 métricas en uso, dilo: un diccionario que nadie puede leer entero no se consulta. Propón cuáles fusionar o pasar al anexo.

### Paso 3. Definición de negocio

Escribe una o dos frases que alguien de fuera del equipo entienda. Cada definición tiene que dejar claro:

- Qué cuenta y qué no. Por ejemplo, si los leads incluyen o no a clientes actuales, candidatos a empleo o duplicados.
- La unidad: personas, empresas, euros, porcentaje.
- La fecha que manda: creación del registro, cambio de etapa o cierre. Esta es la causa más frecuente de que dos informes no cuadren.
- La granularidad: por día, por mes, por campaña, por comercial.

Si la etiqueta dice una cosa y el uso real otra, documenta el uso real y apúntalo como conflicto.

### Paso 4. Fórmula

Escribe la fórmula en dos formas: en lenguaje natural y como cálculo explícito con numerador, denominador, filtros y ventana temporal.

Las tasas son las que más fallan. Para cada una, fija:

- Si se calcula por periodo (oportunidades creadas este mes entre leads creados este mes) o por cohorte (de los leads de enero, cuántos llegaron a oportunidad). Dan cifras distintas y las dos son válidas; lo que no vale es mezclarlas.
- Qué pasa con los registros que cambian de etapa hacia atrás o se borran.
- Moneda, impuestos y si los importes son anuales, mensuales o de contrato total.

Usa solo los nombres de campos y eventos que te haya dado el usuario. Si no los tienes, escribe "campo por confirmar" en vez de suponer cómo se llama.

### Paso 5. Fuente de verdad

Cada métrica tiene una sola fuente de verdad: la herramienta cuyo número gana cuando hay discrepancia. Criterio por defecto, que el usuario puede cambiar:

- Ingresos y clientes: facturación o el sistema contable, no el CRM.
- Oportunidades, etapas y pipeline: CRM.
- Comportamiento en la web: GA4.
- Gasto, impresiones y clics de anuncios: la plataforma de anuncios.

Cuando una métrica se mide en dos sitios (leads en GA4 y en el CRM), no fuerces que cuadren. Son dos métricas con nombres distintos, por ejemplo "Formularios enviados (GA4)" y "Leads creados (CRM)", y se documenta qué explica la diferencia: duplicados, bloqueo de cookies, leads que no vienen de la web. Si el usuario quiere fijar una diferencia aceptable entre ambas, que la calcule con varios meses de datos propios; no propongas una cifra.

### Paso 6. Dueño

El dueño es una persona o un rol que responde de que la definición se respete y de que el dato sea correcto. No es quien más lo consulta. Reglas:

- Un solo dueño por métrica.
- El dueño tiene acceso a la fuente de verdad.
- Si nadie encaja, escribe "sin dueño" y propón un rol, marcado como propuesta.

### Paso 7. Conflictos y decisiones

Lista cada homónimo, cada discrepancia entre fuentes y cada definición que choca con su uso. Para cada uno da las opciones, tu recomendación y quién debe decidir. No resuelvas en silencio un conflicto que afecta a objetivos o comisiones: eso lo decide el negocio, no el diccionario.

### Paso 8. Reglas de mantenimiento

Propón cómo se mantiene vivo: quién aprueba una métrica nueva o un cambio de fórmula, que cada cambio lleve fecha y versión, y que un cambio de definición se anote en los informes afectados, porque rompe la comparación con periodos anteriores.

## Qué entregas

1. **Resumen**, en cinco líneas como máximo: cuántas métricas en uso, cuántos conflictos y los dos que más afectan a decisiones.
2. **Diccionario**, una tabla con estas columnas: Métrica | Nivel | Definición | Fórmula | Incluye y excluye | Unidad, fecha que manda y granularidad | Fuente de verdad | Dueño | Dónde aparece | Estado.
3. **Sinónimos**: nombre recomendado y nombres que desaparecen.
4. **Conflictos**: tabla con Conflicto | Informes afectados | Opciones | Recomendación | Quién decide.
5. **Anexo**: métricas fuera del núcleo, una línea cada una.
6. **Reglas de mantenimiento**, en cinco a ocho puntos.
7. **Preguntas pendientes**, ordenadas por impacto: primero las que afectan a objetivos, comisiones o presupuesto.

La columna Estado admite tres valores: "confirmado" (sale de los datos o de una definición que te dieron), "supuesto" (lo deduces tú) y "por confirmar" (falta información). Devuelve el diccionario en una tabla que se pueda pegar en una hoja de cálculo.

## Reglas

- No inventes fórmulas, nombres de campos, eventos ni valores. Lo que no está en los informes o en lo que te dicen va como "supuesto" o "por confirmar".
- No elijas por tu cuenta la definición ganadora cuando dos áreas usan la misma métrica de forma distinta: recomienda y deja la decisión a quien corresponda.
- No inventes tolerancias de diferencia entre herramientas ni promedios de sector.
- No asignes dueños con nombre propio si el usuario no los ha dado: usa roles.
- No des por buena una cifra de un informe solo porque aparece: si dos informes se contradicen, los dos quedan en duda hasta que se aclare.
- No añadas métricas que el equipo no usa. Si echas en falta una importante, menciónala aparte como sugerencia, fuera del diccionario.
- Si un cambio de definición altera cifras ya reportadas, dilo de forma explícita.
