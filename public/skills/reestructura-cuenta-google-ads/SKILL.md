---
name: reestructura-cuenta-google-ads
description: Reorganiza una cuenta de Google Ads a partir del export de campañas, grupos de anuncios y palabras clave, más el informe de rendimiento por campaña. Clasifica cada keyword viva por línea de servicio y por intención, decide qué merece campaña propia y qué se fusiona, reparte los grupos por tema y landing, propone una nomenclatura con valores cerrados, reparte el presupuesto desde el gasto real y escribe el plan de migración por olas. Úsala cuando pidan cómo estructurar una cuenta de Google Ads B2B, reorganizar campañas y grupos de anuncios, ordenar una cuenta que ha crecido sin criterio, definir la nomenclatura de campañas o repartir el presupuesto entre líneas de servicio.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/reestructura-cuenta-google-ads
---

# Reestructura de cuenta Google Ads

Esta skill entrega la estructura nueva de la cuenta sobre el papel: qué campañas hay, qué grupos y keywords van en cada una, cómo se llaman, cuánto presupuesto lleva cada bloque y en qué orden se migra. No entra en la cuenta, no crea nada y no escribe anuncios ni toca pujas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de estructura**: una fila por palabra clave, con campaña, grupo de anuncios, keyword, concordancia, estado y URL final si la hay. Las campañas sin keywords (Performance Max, Shopping, Display) también tienen que aparecer, con su nombre y su tipo.
2. **Informe de rendimiento por campaña y por grupo** del mismo periodo: impresiones, clics, coste y conversiones. Mejor si llega también a nivel de keyword.
3. **Periodo**: de 90 a 180 días. Con menos de 90 días en B2B no hay conversiones suficientes para repartir presupuesto con datos, y hay que decirlo.
4. **Líneas de servicio o producto**, con sus nombres reales, y a quién se le vende en una frase.
5. **Qué cuenta como conversión buena** y cuáles de las conversiones registradas no valen (descargas, formularios de empleo, clics a teléfono sin llamada).
6. **Presupuesto mensual total** y si va a subir, bajar o mantenerse.
7. **Países e idiomas** a los que se sirve.

Opcional y muy útil: la landing de cada campaña, el informe de términos de búsqueda, las negativas que ya existen y qué campañas están pausadas y por qué.

Si solo te dan la estructura, sin rendimiento, dilo en la primera línea: puedes proponer la rejilla y la nomenclatura, pero el reparto de presupuesto sería inventado. Entrégalo como pendiente, no lo rellenes a ojo.

Si no te saben decir las líneas de servicio, no las deduzcas de los nombres de las campañas: esos nombres son justo lo que se está reestructurando. Sácalas de la web o pregúntalas.

## Proceso

### Paso 1. Separa lo vivo de lo muerto

Antes de clasificar nada, reduce el inventario con el periodo delante:

- Keywords pausadas o eliminadas: fuera del mapa, a una lista aparte.
- Keywords activas con cero impresiones: no entran en la estructura nueva. Son ruido que lleva años copiándose de grupo en grupo.
- Keywords con impresiones y ningún clic: entran marcadas como dudosas, nunca como base para abrir un bloque.
- Campañas pausadas: pregunta por qué. Una pausada por mala se queda fuera; una pausada por falta de presupuesto es candidata.

Cuenta cuántas keywords quedan vivas. Si de 800 quedan 120, eso va en el resumen: ahí está la mitad del problema.

### Paso 2. Clasifica en dos ejes

Cada keyword viva recibe dos etiquetas, y solo dos.

**Línea de servicio**: a qué producto o servicio de la lista pertenece. La que no encaje en ninguna va a "transversal" y se revisa al final; no inventes una línea para colocarla.

**Intención**: marca, competencia, comercial (busca el servicio y está cerca de contratarlo: proveedor de X, software de X, precio, presupuesto), problema (describe el dolor sin nombrar la solución) e informacional (qué es, plantillas, cursos).

En B2B el bloque informacional casi nunca se paga solo en búsqueda. No lo elimines por norma, pero sepáralo en su campaña, con presupuesto pequeño y objetivo propio, para que no compita nunca por el presupuesto de lo comercial.

Las keywords que mezclan dos líneas van a la más estrecha. Las que mezclan marca y servicio son marca.

### Paso 3. Decide qué merece campaña propia

Cruza los dos ejes y mira el gasto real de cada celda. Una celda se convierte en campaña solo si cumple al menos una condición:

- **Presupuesto distinto**: quieres decidir cuánto gasta sin que se lo coma otro bloque. Es la razón número uno para separar.
- **Objetivo o puja distinta**: marca y captación no se miden igual ni se les pide el mismo CPA.
- **País o idioma distinto**.
- **Landing distinta de verdad**, no una variante de la misma página.

Y solo si el bloque se sostiene. Un bloque con un porcentaje muy pequeño del presupuesto total queda con un gasto diario tan bajo que ni acumula datos ni deja aprender a la puja automática. Como regla práctica: si no llega al 10% del total ni tiene conversiones propias en el periodo, no abre campaña, entra como grupo dentro de la campaña de su línea.

Si no sabes escribir en una frase qué decisión vas a poder tomar gracias a esa separación, no separes. El error caro de una reestructura no es dejar dos cosas juntas: es partir la cuenta en quince campañas de dos euros al día.

Marca va en campaña propia aunque gaste poco. Competencia también: su CPA no se parece al del resto y mezclarla ensucia la lectura de todo lo demás.

### Paso 4. Reparte los grupos de anuncios

Un grupo por tema estrecho, y el tema lo define la respuesta: todas las keywords de un grupo tienen que poder ir al mismo anuncio y a la misma landing. Si dos keywords piden titulares distintos, son dos grupos.

- Grupo con una sola keyword activa: si al lado hay otro con la misma landing y el mismo mensaje, fúndelos.
- Grupo con treinta keywords de temas distintos: pártelo, empezando por las que concentran el gasto.
- Elige concordancias: exacta para lo que ya convierte, frase o amplia para explorar. No las mezcles sin que el usuario sepa que ese grupo es de descubrimiento.
- Toda keyword necesita landing asignada. Si no la hay, va a la lista de "falta página" y no se lanza.

Si al repartir aparece la misma keyword en dos campañas nuevas, páralo: eso se resuelve decidiendo dueño y poniendo negativas, no aquí.

### Paso 5. Nomenclatura

Propón un nombre de campos fijos, en orden fijo, separados por un carácter que no se use dentro de los campos. Por ejemplo: `País | Tipo | Intención | Línea de servicio | Detalle`.

- **Valores cerrados**: entrega la lista de valores permitidos de cada campo. Si cada uno escribe lo que quiere, en tres meses conviven "Gen", "Genéricas" y "GEN".
- **Mismo orden siempre**: así el listado se ordena solo y se filtra por el principio del nombre.
- **Sin fechas ni nombres de persona** en la campaña. Las fechas se quedan para los tests.
- **Abreviaturas cortas y constantes**, con la misma raíz en campaña y en grupo.
- Alinea los valores con los de tus UTM, para cruzar el informe del CRM con el de la plataforma sin traducir nada a mano.

Entrega la tabla de equivalencias, una fila por campaña: nombre viejo, nombre nuevo.

### Paso 6. Reparte el presupuesto

Parte del gasto real, no del reparto antiguo. Reagrupa el coste del periodo según la clasificación nueva y verás cuánto se lleva hoy cada línea y cada intención. Ese es el punto de partida. Desde ahí, ajusta dejando escrito el motivo de cada movimiento:

- Bloques con conversiones buenas y CPA aceptable: suben, y más si en el export hay señal de que el presupuesto los limitaba.
- Bloques con gasto alto y cero conversiones: bajan a nivel de prueba o se paran, y se dice cuánto se libera.
- Bloques nuevos sin histórico: presupuesto de prueba acotado, marcado como prueba y con fecha de revisión.
- Marca: lo justo para cubrir su demanda, que suele ser poco.

No muevas más de un tercio del presupuesto total de golpe, y reparte en porcentajes además de en euros, para que el reparto siga valiendo si cambia el total.

### Paso 7. Plan de migración por olas

Nada de apagar la cuenta un viernes y encenderla nueva el lunes. Ordena de menor a mayor riesgo: primero la limpieza sin riesgo (pausar lo muerto, renombrar, aplicar la nomenclatura); después un bloque piloto, la línea con más gasto y datos claros; luego el resto de líneas comerciales, de una en una; al final las pruebas y lo informacional.

Para cada ola: qué se crea, qué se pausa, qué no se toca, qué se mide y cuándo se lee. Una campaña nueva necesita un periodo de ajuste y sus primeras semanas no son comparables: dilo así, sin prometer plazos. Deja pasar dos o tres semanas entre olas y no cambies estructura, pujas y anuncios la misma semana.

Cierra con el criterio de vuelta atrás: qué número tendría que empeorar, y cuánto, para parar la ola.

## Qué entregas

1. **Resumen** en cinco líneas: periodo, keywords vivas frente a totales, campañas antes y después, presupuesto reasignado y el cambio número uno.
2. **Mapa de la cuenta actual**: campaña, grupo, keywords vivas, gasto, conversiones y destino propuesto (se mantiene, se funde en X, se pausa).
3. **Estructura propuesta**: una fila por campaña nueva con nombre, tipo, país e idioma, línea, intención, número de grupos, presupuesto diario y mensual, porcentaje del total, landing y objetivo.
4. **Detalle de grupos**: campaña, grupo, keywords con su concordancia, landing y el mensaje que debe llevar el anuncio.
5. **Nomenclatura**: plantilla, valores permitidos por campo, tres ejemplos y la tabla de nombre viejo a nombre nuevo.
6. **Reparto de presupuesto**: bloque, gasto actual, propuesto, diferencia y motivo en una frase.
7. **Plan de migración**: las olas, con qué se hace en cada una, qué se mide, cuándo se lee y el criterio de vuelta atrás.
8. **Lo que queda fuera**: keywords sin landing, bloques sin datos suficientes, lo que hay que comprobar en la cuenta y todo lo marcado como supuesto.

## Reglas

- No inventes impresiones, clics, coste, conversiones ni CPA. Si un dato no está en el export, no existe.
- No inventes nombres de menús, informes, columnas, tipos de campaña ni límites de la plataforma. Describe lo que el usuario exporta o pega y, si algo depende de cómo funciona la herramienta hoy, pide que lo compruebe en la documentación oficial.
- No afirmes qué pasa con el historial de una campaña al recrearla ni cuánto tarda la puja automática en estabilizarse. Di que hay un periodo de ajuste y que no es comparable.
- Marca con "[supuesto]" lo que venga de juzgar la intención de una keyword, su línea de servicio o la calidad de una landing que no has visto.
- No propongas una estructura con más campañas de las que el presupuesto puede alimentar, aunque quede más ordenada.
- No propongas lanzar keywords que no tienen landing asignada.
- No prometas que el CPA va a bajar, ni en cuánto, ni en cuánto tiempo. Di qué se mide y cuándo se podrá leer.
- Si el periodo es corto, faltan conversiones fiables o falta el informe de rendimiento, dilo en el resumen, no en una nota al final.
