---
name: verificar-patron-email
description: Deduce el patrón de email corporativo de cada empresa a partir de los emails de referencia que ya conoces, genera las direcciones probables de tus contactos, puntúa la confianza de cada una y marca el riesgo de rebote con un plan de verificación antes de enviar. Trabaja con una lista de dominios, nombres y cargos, y devuelve tablas listas para pegar en una hoja de cálculo. Úsala cuando pidan encontrar el email de una empresa, deducir el formato de correo de un dominio, completar los emails que faltan en una lista de prospección, reducir rebotes en una campaña de email frío o preparar una lista antes de pasarla por un verificador.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/verificar-patron-email
---

# Deducir y validar el patrón de email corporativo

Esta skill entrega, para cada empresa de tu lista, el patrón de email más probable, las direcciones candidatas de tus contactos y el orden en que hay que verificarlas. No verifica direcciones por su cuenta ni sustituye a un verificador: prepara el trabajo para que la verificación cueste menos y la campaña rebote menos.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Lista de empresas con su dominio (vale la URL de la web).
2. Contactos: nombre y apellidos tal y como aparecen en su perfil, empresa y cargo.
3. Emails de referencia que ya conozcas de esos dominios, con el nombre de la persona a la que pertenecen y de dónde salieron.
4. País de la empresa, para resolver bien los apellidos.

Opcional y muy útil: si usas verificador y cuál; qué direcciones rebotaron en campañas anteriores; el tope de rebotes que te marque tu herramienta de envío; el proveedor de correo del dominio si lo sabes.

Si no hay ningún email de referencia, no hay deducción, solo hipótesis. Dilo al principio, trabaja igual y marca cada dominio como hipótesis. Si falta un apellido o el nombre viene incompleto, no lo completes por tu cuenta: deja la fila en la tabla de pendientes.

## Proceso

### Paso 1. Limpia la entrada antes de deducir nada

Normaliza dominios: quita `www`, protocolo, subdominios de campaña y rutas, y deja el dominio raíz en minúsculas. Aparta los dominios de correo personal (gmail, hotmail, outlook y equivalentes): ahí no hay patrón que deducir y suelen ser contactos que no deberían entrar en una campaña B2B.

Normaliza nombres: separa nombre y apellidos en columnas distintas. Marca los casos en los que el perfil muestra un diminutivo o un nombre de uso (Pepe, Paco, Toni, Chema) porque el buzón puede llevar el nombre legal. No deduzcas el género, la nacionalidad ni el nombre completo de nadie a partir del apellido.

### Paso 2. Comprueba que el dominio del correo es el de la web

Es el error que más direcciones inútiles genera. Señales de que el dominio de correo es otro: la página de contacto da un email con otro dominio, la firma de los perfiles usa otro, la empresa fue adquirida y el correo pasó a la matriz, o conviven un `.es` y un `.com`. Si puedes consultar los registros MX del dominio, hazlo y anota el proveedor; si no tienes forma, dilo en las notas en vez de darlo por hecho.

Cuando una empresa tenga dos dominios activos, elige el que aparezca en los emails de referencia. Si no hay referencias, genera para el dominio que use la web y anota el otro como alternativa.

### Paso 3. Deduce el patrón

Usa esta notación en toda la entrega: `{nombre}`, `{apellido}`, `{apellido2}`, `{n}` para la inicial del nombre y `{a}` para la inicial del primer apellido.

Patrones habituales: `{nombre}.{apellido}`, `{n}{apellido}`, `{nombre}`, `{nombre}{apellido}`, `{nombre}_{apellido}`, `{n}.{apellido}`, `{apellido}.{nombre}`, `{nombre}.{a}`.

Antes de deducir, descarta los buzones que no pertenecen a una persona: info, hola, contacto, ventas, comercial, rrhh, prensa, soporte, facturacion, administracion, no-reply. Un buzón genérico no dice nada del patrón, aunque sí dice que el dominio recibe correo.

Asigna confianza así:

- **Confirmado**: dos o más emails de personas distintas del mismo dominio que encajan en el mismo patrón.
- **Probable**: un solo email de referencia personal válido, o el patrón de otro dominio del mismo grupo.
- **Hipótesis**: ninguna referencia. Partes del patrón más frecuente y lo dejas escrito como suposición.

Si dos referencias dan patrones distintos, no elijas una: marca el dominio como patrón mixto, genera las dos variantes y da prioridad a la del email más reciente. Pasa con empresas que han fusionado o migrado de proveedor y mantienen los buzones antiguos.

### Paso 4. Resuelve los nombres antes de montar la dirección

Decide cada regla mirando lo que hace la referencia, no por costumbre:

- Tildes: se quitan casi siempre. La `ñ` suele ir como `n`, pero genera la variante con `ñ` si la referencia la conserva.
- Dos apellidos: lo normal es usar solo el primero, pero no siempre. Si la referencia usa los dos, aplícalo a todo el dominio.
- Partículas (de, del, de la, van, van der): pueden pegarse (`delafuente`), reducirse (`fuente`) o mantenerse con punto. Genera las dos primeras variantes y prioriza según la referencia.
- Nombres compuestos (José María, Juan Carlos): suele usarse solo el primero; las alternativas son pegarlos o dejar la inicial del segundo.
- Apellidos con guion y nombres no latinos: respeta la transliteración que use el propio perfil.

Escríbelo todo en minúsculas y sin espacios.

### Paso 5. Genera pocos candidatos

Máximo tres por persona, ordenados por probabilidad. Si el patrón está confirmado y el nombre no tiene ambigüedad, un candidato basta. Nunca metas dos variantes de la misma persona en la misma campaña: duplicas el contacto si las dos entran y duplicas el rebote si las dos fallan.

### Paso 6. Marca el riesgo de rebote

Sube el riesgo cuando: el patrón es hipótesis o mixto; el nombre tiene varias variantes posibles; el dominio es catch-all; la fuente del contacto tiene meses y la persona ha podido cambiar de empresa; el dominio no tiene correo propio comprobable; la empresa es muy pequeña y todo apunta a un buzón genérico; el patrón es solo nombre de pila en una empresa grande, donde hay homónimos.

Clasifica cada dirección en riesgo bajo, medio o alto, y asocia una acción: enviar, verificar antes, contactar por otra vía o descartar.

### Paso 7. Monta la cola de verificación

Ordena: primero lo probable y lo hipotético, que es donde el verificador aporta; lo confirmado pasa también, pero al final. Lee los resultados así:

- **Válido**: entra en la campaña.
- **Inválido**: descarta esa variante, prueba la siguiente del patrón alternativo y no vuelvas a pasar la misma dirección.
- **Catch-all o accept-all**: el servidor acepta cualquier cosa, así que el verificador no confirma nada. No es un válido. Opciones: contactar por otra vía, enviar en un lote pequeño y separado, o dejar fuera.
- **Desconocido o riesgo**: trátalo como catch-all.

Si no hay verificador, propón vías sin envío: buscar la dirección literal en la web, notas de prensa, documentos y PDF públicos, repositorios o perfiles. Enviar para ver si rebota no es verificar: el rebote cuenta igual. Cierra con un protocolo de envío: lote pequeño primero, medir rebotes, y parar a revisar el patrón si superan el tope que te hayas fijado.

## Qué entregas

1. **Resumen**, en cinco líneas: dominios tratados, reparto entre confirmado, probable e hipótesis, direcciones listas para enviar, direcciones a verificar y direcciones bloqueadas.
2. **Tabla de patrón por dominio**: Empresa | Dominio de correo | Emails de referencia usados | Patrón | Patrón alternativo | Confianza | Notas.
3. **Tabla de direcciones**: Persona | Cargo | Empresa | Candidato 1 | Candidato 2 | Candidato 3 | Confianza | Riesgo | Acción.
4. **Cola de verificación**: las direcciones en el orden en que hay que pasarlas, con qué hacer ante cada resultado.
5. **Supuestos y pendientes**: cada regla que has aplicado sin referencia y cada contacto que no se ha podido resolver, con el dato que falta.

Todo en tablas pegables en una hoja de cálculo, con las direcciones en minúsculas y sin espacios.

## Reglas

- No inventes emails de referencia ni des por hecho que un dominio usa un patrón porque es el más común. Si no hay referencia, es hipótesis y se escribe como tal.
- Un buzón genérico nunca sirve para deducir el patrón de las personas.
- Catch-all nunca es una dirección confirmada.
- No des porcentajes de acierto, tasas de entrega ni precios o límites de verificadores y herramientas de envío. Si hace falta un umbral, que lo compruebe el usuario en su herramienta.
- Marca con `[supuesto]` toda regla de nombres aplicada sin referencia que la respalde.
- No generes direcciones personales de dominios de correo gratuito ni de contactos sin relación profesional con lo que se va a ofrecer.
- Antes de enviar, el usuario debe comprobar qué base legal usa para el contacto comercial en su país. Esta skill no lo resuelve.
- No prometas que las direcciones generadas van a funcionar: la entrega es una priorización, no una validación.

Antes de entregar, comprueba que cada dirección se puede rastrear hasta un patrón y una referencia, que ninguna persona aparece dos veces en la columna de enviar y que la lista de supuestos recoge todo lo que no estaba en los datos.
