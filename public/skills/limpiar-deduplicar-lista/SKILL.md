---
name: limpiar-deduplicar-lista
description: Revisa un CSV de contactos antes de cargarlo en una herramienta de envío y devuelve la lista depurada, la lista de descartes con su motivo y el log de cambios. Detecta duplicados de persona y de empresa, buzones genéricos y de correo gratuito, dominios con erratas, cargos fuera del ICP, países e idiomas que no tocan, contactos que deberían estar suprimidos (clientes, pipeline abierto, bajas) y filas a las que les faltan los campos que usa la secuencia. Úsala cuando pidan limpiar una base de datos de leads, deduplicar un CSV de contactos, preparar una lista comprada o scrapeada para cold email, quitar emails genéricos de una lista o revisar una lista de prospección antes de empezar a enviar.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/limpiar-deduplicar-lista
---

# Limpiar y deduplicar una lista de leads

Esta skill entrega tres cosas: la lista lista para enviar, la lista de descartes con el motivo de cada fila y el log de cambios. No verifica si un buzón existe, no envía nada y no toca tu CRM ni tu herramienta de secuencias.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El CSV de contactos**, una fila por persona, con los nombres exactos de las columnas. Si viene de varias fuentes, que cada fila traiga de cuál.
2. **La columna de identificador único**. Si no hay, se crea una y se dice.
3. **El ICP en una frase**: a qué empresas vendes, de qué tamaño, en qué países, y qué cargos deciden o influyen.
4. **Qué campos usa la secuencia** para personalizar. Lo que no aparezca en ningún email no bloquea una fila.
5. **Canal de salida**: email, LinkedIn o los dos. Cambia qué columna es obligatoria.

Opcional y muy útil: export de clientes y de oportunidades abiertas del CRM, lista de bajas, lista de competidores y proveedores, dominios que ya rebotaron o se quejaron, y el cupo de contactos por empresa.

Si no te pasan las listas de supresión, dilo en la primera línea: se puede limpiar la lista, pero no se puede garantizar que no escribas a un cliente actual o a alguien que ya pidió salir. Si el fichero es demasiado grande para procesarlo entero, trabaja por bloques y deja escrito cuál cubriste.

## Proceso

### Paso 1. Congela el original y mide qué trae

No sobrescribas ninguna columna: lo nuevo va en columnas de trabajo y cada fila conserva su valor de partida. Sin eso no hay log de cambios posible.

Antes de limpiar, cuenta el porcentaje de relleno de cada columna que vayas a usar. Ese número decide el plan: si el cargo está vacío en más de un tercio de las filas, filtrar por ICP va a descartar gente buena, y eso se avisa antes, no después. Si lo que está vacío es la empresa o el dominio, la deduplicación tampoco va a ser fiable.

### Paso 2. Email y dominio: lo que se decide con reglas

Trabaja sobre el email en minúsculas y sin espacios. Clasifica cada fila:

- **Sintaxis rota**: sin arroba, espacios dentro, dominio sin punto, o texto tipo "n/a". Descarte.
- **Buzón genérico**: `info@`, `hola@`, `contacto@`, `ventas@`, `admin@`, `no-reply@`. No es una persona y no se personaliza. Descarte, salvo que el usuario escriba a genéricos a propósito.
- **Correo gratuito** (gmail, outlook, hotmail, yahoo y equivalentes del país). En B2B casi nunca es el buzón de trabajo, pero en autónomos y micronegocios sí. Cuarentena, no descarte.
- **Dominio con errata** inequívoca, tipo `.con` por `.com` o doble punto: corrige, guarda el original en el log y marca la fila como corregida.
- **Dominio que no es de empresa**: redes sociales, directorios, agregadores, acortadores, dominios de prueba. Descarte.

Lo que esta skill no puede hacer es saber si el buzón existe. Eso lo dice un verificador de emails. Entrega una columna de riesgo y recomienda verificar antes de enviar, sin prometer tasas de rebote ni citar umbrales de memoria: el umbral que penaliza lo fija cada herramienta de envío y se comprueba en su documentación.

### Paso 3. Supresión antes que filtrado

Cruza contra lo que te hayan pasado, por email y también por dominio, en este orden: bajas y peticiones de no contactar, clientes actuales, oportunidades abiertas, contactos ya en secuencia, rebotes y quejas, competidores, proveedores y la propia empresa.

Las bajas son innegociables: salen aunque la persona encaje perfecto. Los clientes y el pipeline abierto no se descartan sin más, se separan en un fichero aparte para quien lleva la cuenta, porque un email en frío a una oportunidad abierta hace daño de verdad. Cruzar solo por email es el error caro de las listas compradas: otra persona del mismo dominio sigue siendo la misma cuenta.

### Paso 4. Cargo dentro o fuera del ICP

Normaliza el cargo en una columna de trabajo: minúsculas, sin acentos, fuera el nombre de la empresa, las siglas y las frases de escaparate. Luego, tres cubos:

- **Dentro**: decide, firma, o usa el producto y pide la compra.
- **Adyacente**: influye pero no decide. Se queda, marcado.
- **Fuera**: funciones sin relación con lo que vendes, becarios, estudiantes, perfiles de reclutamiento si no vendes a RRHH.

Dos trampas. El mismo título significa cosas distintas según el tamaño de la empresa, así que mira cargo y plantilla juntos. Y los títulos en inglés y en español se mezclan en la misma lista sin traducirse de forma simétrica: deja escrita la tabla de equivalencias que uses, para que se pueda discutir.

Cargo vacío no es cargo fuera. Va a cuarentena con el motivo "falta el dato".

### Paso 5. País e idioma

Decide el país con señales, por este orden: país declarado, dirección o ciudad, prefijo del teléfono, idioma de la web. El TLD es la señal más débil y se usa la última. Nunca deduzcas país, idioma ni género a partir del nombre de la persona.

Fuera lo que esté claramente fuera del mercado objetivo. Marca las filas en las que el país del contacto no coincide con el de la empresa: eso decide en qué idioma se escribe el email, no solo si se envía.

### Paso 6. Duplicados en cascada

Aplica en este orden y quédate con la primera regla que casa. Cada grupo arrastra su regla y su confianza:

1. **Email idéntico**: confianza alta.
2. **Nombre y apellido normalizados más el mismo dominio**: misma persona con dos buzones. Confianza alta.
3. **Misma URL de perfil de LinkedIn**: confianza alta.
4. **Apellido e inicial más el mismo dominio**: confianza media, va a revisión.
5. **Nombre muy parecido en el mismo dominio** (acentos, diminutivos, uno o dos apellidos): confianza baja, no se unifica sola.

Del grupo sobrevive la fila con email nominal y más completa en los campos que usa la secuencia; a igualdad, la más reciente. Los datos que solo estaban en las descartadas se pasan a la que se queda, y se anota en el log.

Después, el cupo por empresa. Si no te han dado uno, propón un máximo y justifícalo: varios contactos de la misma cuenta recibiendo el mismo email el mismo día es la vía rápida a que te marquen como spam dentro de esa empresa. Reparte el cupo por peso del cargo y deja el resto en un fichero de segunda ola.

### Paso 7. Campos incompletos y nombre presentable

Una fila está completa cuando tiene los campos que usa la secuencia, no todas las columnas del CSV. Revisa sobre todo el nombre de pila, que es lo primero que se lee: fuera mayúsculas sostenidas, apellidos metidos en el campo de nombre, emojis, títulos tipo "Dr.", nombres que en realidad son la empresa y placeholders. Devuélvelo con la grafía que usaría una persona.

Lo que falte y sea obligatorio va a cuarentena con el dato que falta. Enviar con un hueco sin rellenar o con un apaño genérico se nota.

### Paso 8. Recuento y muestra

Cierra con los números: filas de entrada, filas listas, descartes por motivo y cuarentena por motivo. Revisa a mano entre 20 y 30 filas repartidas entre los tres destinos. Si aparece más de un error en los descartes de confianza alta, la regla que los generó está mal: corrígela y repite el paso que toque.

Si sobrevive una parte pequeña de la lista, dilo sin rodeos y señala de qué fuente venía lo peor. Esa información vale más que la limpieza, porque evita volver a comprar lo mismo.

## Qué entregas

1. **Resumen** en cinco líneas: filas de entrada, listas para enviar, descartes, cuarentena y el riesgo principal.
2. **Lista depurada**, una fila por contacto: `id`, `nombre`, `apellido`, `email`, `cargo`, `cargo_normalizado`, `nivel_icp`, `empresa`, `dominio`, `pais`, `idioma_sugerido`, `fuente`, `riesgo_email`.
3. **Descartes**: identificador, valor original, motivo con etiqueta fija (sintaxis, genérico, dominio no válido, supresión, fuera de ICP, fuera de mercado, duplicado, cupo) y la regla que lo decidió.
4. **Cuarentena**: filas que ni se envían ni se descartan, con el dato que falta y dónde buscarlo.
5. **Duplicados**, una fila por grupo: identificadores, cuál sobrevive, por qué y qué campos se arrastraron.
6. **Log de cambios**: identificador, columna, valor antes, valor después y motivo.
7. **Calidad por fuente**: filas aportadas y porcentaje que sobrevive, para cada fuente.
8. **Qué hacer antes de enviar**: verificación de buzones, reparto por días y dos o tres reglas de entrada para que la próxima lista venga mejor.
9. **Límites y supuestos**: listas de supresión que no tenías y todo lo marcado como supuesto.

## Reglas

- No inventes emails, cargos, dominios, países ni nombres. Lo que no está en el fichero va a cuarentena.
- No completes un email con el patrón que hayas visto en otra fila de la misma empresa. Eso es adivinar, y rebota.
- No afirmes que un buzón existe o que un dominio acepta correo si no se ha verificado con una herramienta.
- Marca con "[supuesto]" lo que no venga de coincidencia exacta: unificaciones de confianza media o baja, cargos deducidos y países sacados del TLD.
- No borres filas del original. Los descartes se mueven a otro fichero, con su motivo.
- No deduzcas género, idioma ni país a partir del nombre de una persona.
- No inventes nombres de menús, campos ni límites de ninguna plataforma. Describe lo que el usuario exporta o pega, y si algo depende de su herramienta, pide que lo compruebe en su documentación.
- No prometas tasas de entrega, de rebote ni de respuesta. Di qué se entrega y qué queda por verificar.
- No recomiendes escribir a buzones genéricos ni comprar más volumen para compensar lo descartado.
