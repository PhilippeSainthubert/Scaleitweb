---
title: "Skill para limpiar una base de datos de leads y deduplicarla"
description: "Cómo limpiar una base de datos de leads: una skill que detecta duplicados, emails genéricos, cargos fuera de ICP y campos incompletos, y devuelve la lista depurada."
nombre: "Limpiar y deduplicar una lista de leads"
tema: outbound
pubDate: 2026-12-02
necesita:
  - "CSV de contactos con los nombres de las columnas"
  - "La columna de identificador único de cada fila"
  - "Tu ICP en una frase: empresas, países y cargos"
  - "Qué campos usa la secuencia para personalizar"
  - "Listas de supresión: clientes, pipeline abierto y bajas"
entrega: "La lista depurada lista para cargar en la herramienta de envío, la lista de descartes con el motivo de cada fila y el log de cambios, más la cuarentena de contactos a los que les falta un dato y la calidad de cada fuente."
herramientas: ["CSV de leads", "Google Sheets", "Excel", "Export del CRM"]
preguntas:
  - p: "¿Verifica si los emails existen?"
    r: "No. Detecta sintaxis rota, buzones genéricos, correo gratuito y dominios que no son de empresa, que es lo que se decide con reglas sobre el fichero. Saber si un buzón acepta correo requiere un verificador externo, y la skill te marca el riesgo para que lo pases por uno antes de enviar."
  - p: "¿En qué se diferencia de deduplicar el CRM?"
    r: "El objetivo. Aquí la lista va a salir por una secuencia en frío, así que manda el ICP, la supresión de clientes y bajas y el cupo por empresa. Deduplicar el CRM decide qué registro sobrevive y qué valor gana campo a campo en tu base interna."
  - p: "¿Qué hace con los contactos a los que les falta el cargo o el nombre?"
    r: "Los deja en cuarentena, no los descarta. Un campo vacío no es un contacto malo: es un dato que falta, y la skill indica cuál es y dónde se puede buscar."
  - p: "¿Modifica mi CSV o mi herramienta de envío?"
    r: "No. Devuelve ficheros nuevos y no borra ninguna fila del original: los descartes se mueven a otro fichero con su motivo y el log recoge cada corrección, con el valor antes y después."
---

Esta skill revisa un CSV de contactos antes de que entre en una secuencia y devuelve tres cosas: la lista depurada, la lista de descartes con el motivo de cada fila y el log de cambios. Limpiar una base de datos de leads no es quitar filas repetidas: es decidir, con reglas que puedas defender, quién entra, quién se queda fuera y quién espera a que aparezca un dato.

Compensa cuando acabas de comprar o scrapear una lista, cuando juntas varios ficheros de fuentes distintas, cuando vas a cargar contactos en una herramienta de cold email y cuando llevas meses exportando de sitios diferentes sin un criterio común.

## Para qué sirve

Una lista sucia no se nota el primer día, se nota en la semana tres. Escribes dos veces a la misma persona con dos buzones distintos, mandas un email en frío a un cliente que firmó hace un mes, cinco contactos de la misma empresa reciben el mismo mensaje el mismo martes y la mitad de los envíos van a un `info@` que nadie lee. El resultado se interpreta mal: se culpa al copy cuando el problema estaba en el fichero, que es el patrón de fondo de [por qué fallan las secuencias de outbound](/blog/outbound-no-falla-por-el-copy).

A mano, la limpieza se queda en lo visible. Se quita el duplicado de email exacto con la función de la hoja de cálculo y se da por hecho el resto, pero el duplicado caro es el otro: la misma persona con `nombre.apellido@` y `napellido@`, o la misma cuenta con tres contactos que nadie había contado como una sola empresa. Y casi nunca se cruza contra clientes, oportunidades abiertas y bajas, que es el cruce que de verdad evita un problema.

Con un prompt suelto aparecen dos errores. El primero, descartar por campo vacío: un contacto sin cargo se tira, cuando solo le falta un dato. El segundo, rellenar huecos inventando, que en una lista de emails significa adivinar direcciones por patrón y comerse los rebotes.

## Cómo trabaja

El orden está pensado para que lo barato filtre antes que lo caro y para que nada irreversible pase sin dejar rastro.

Primero congela el fichero original y mide el relleno de cada columna, porque ese número decide si filtrar por ICP es viable o va a dejarte sin lista.

Después aplica lo que se decide con reglas: sintaxis, buzones genéricos, correo gratuito, erratas de dominio y dominios que no son de empresa.

Luego, antes de cualquier filtro de encaje, cruza las listas de supresión por email y por dominio. Las bajas salen siempre; los clientes y el pipeline abierto se apartan para que los vea quien lleva la cuenta.

Solo entonces entra el criterio: cargo dentro, adyacente o fuera del ICP, y país e idioma decididos por señales reales, nunca por el nombre de la persona ni por el TLD.

La deduplicación va al final, en cascada y con una confianza por grupo, seguida del cupo de contactos por empresa. Y cierra con una muestra revisada a mano y con la calidad de cada fuente, que es lo que evita volver a comprar lo mismo.

## Un ejemplo

```text
Usa la skill de limpiar y deduplicar una lista de leads.

Adjunto un CSV de 4.800 contactos juntando dos compras y un
export de LinkedIn. Columnas: id, nombre, apellido, email,
cargo, empresa, web, pais, fuente.

Vendemos software de gestión de almacén a empresas de logística
de 50 a 500 empleados en España y Portugal. Compran responsable
de operaciones, jefe de almacén y director de logística.

La secuencia personaliza con nombre, empresa y cargo. Adjunto
también el export de clientes y la lista de bajas. Máximo dos
contactos por empresa.
```

Lo que devuelve es la lista depurada con su columna de riesgo de email y de idioma sugerido, el fichero de descartes con una etiqueta de motivo por fila, la cuarentena con el dato que falta en cada una, los grupos de duplicados con la fila que sobrevive y por qué, el log de cambios y el porcentaje de supervivencia de cada una de las tres fuentes.

## Cuándo no usarla

Si lo que tienes es un fichero de empresas y lo que falla es el campo de nombre o el dominio, antes va [normalizar nombres de empresa y dominios](/skills/normalizar-nombres-empresa-dominios). Si el problema está dentro del CRM y hay que decidir qué registro sobrevive y qué valor gana campo a campo, eso es [deduplicación de contactos y empresas](/skills/deduplicar-contactos-empresas-crm). Y si la lista está limpia pero los emails siguen sin llegar, el cuello de botella es técnico y se arregla por otro lado: [entregabilidad en email frío](/blog/entregabilidad-email-frio).
