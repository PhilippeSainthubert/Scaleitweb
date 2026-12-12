---
name: limpieza-lista-contactos
description: Depura un export de contactos de email marketing antes de enviar, importar o migrar. Normaliza los campos, marca duplicados, correos con sintaxis rota, genéricos, desechables o con erratas de dominio, cruza el resultado del verificador (ZeroBounce u otro) con el historial de rebotes, quejas y bajas, y decide para cada contacto si se envía, se revisa, se reactiva, se suprime o se elimina, con su motivo. Termina con las reglas para que la lista no se vuelva a ensuciar. Úsala cuando pidan limpiar una base de datos de emails, depurar una lista de contactos, quitar rebotes y correos inválidos, preparar un CSV para cargar en la herramienta de email o mantener la lista limpia.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/limpieza-lista-contactos
---

# Limpieza y normalización de la lista de contactos

Esta skill entrega la lista de contactos con una decisión y un motivo por fila, la lista de supresión, el log de cambios y las reglas de mantenimiento. No verifica buzones por su cuenta, no envía nada y no borra filas del fichero original.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El export de contactos (CSV o pegado de Google Sheets) con los nombres de las columnas.
2. Para qué se va a usar la lista: newsletter, nurturing, campaña puntual, importación a otra herramienta.
3. Qué campos usa el envío para personalizar o segmentar (nombre, empresa, país, idioma...).
4. Las bajas y quejas, si no vienen como columna en el export.

Opcional y muy útil:

- El resultado del verificador (ZeroBounce u otro), con su columna de estado y subestado.
- El historial por contacto: último envío, último clic, rebotes duros y blandos.
- Origen y fecha de alta o de consentimiento de cada contacto.
- Si hay varios ficheros, la fuente de cada fila.

Si falta el verificador, trabaja igual y marca como "sin verificar" todo lo que dependa de saber si el buzón existe. Si faltan las bajas, dilo en la primera línea de la entrega: sin ellas la lista no se puede dar por lista para enviar.

## Proceso

### Paso 1. Congela el original y mide cada columna

No modifiques el fichero recibido. Si no hay identificador único por fila, crea uno (`fila_001`, `fila_002`...) para que cada decisión se pueda rastrear.

Mide el relleno de cada columna y los formatos que conviven en ella (países como "España", "ES" y "Spain"). Si un campo de segmentación está relleno en menos de la mitad de las filas, avisa de que segmentar por él dejará fuera a la mayoría.

### Paso 2. Normaliza sin inventar

- Email: quita espacios, saltos de línea y caracteres invisibles, y pásalo a minúsculas.
- Nombre y apellidos: corrige mayúsculas ("MARÍA LÓPEZ" a "María López") respetando partículas como "de" o "del". No completes nombres que faltan ni los deduzcas del email.
- País, idioma y fechas: un único formato por columna, decidido al principio y aplicado a todas las filas.
- Campos con basura ("-", "n/a", "test"): pásalos a vacío.

Cada cambio va al log. Si una corrección no es obvia, no la apliques: márcala para revisión.

### Paso 3. Revisa el email con reglas

Estas comprobaciones salen del propio fichero, sin herramientas:

- **Sintaxis rota**: sin @, con dos @, sin punto en el dominio, con espacios dentro. Se elimina salvo que la corrección sea evidente.
- **Erratas de dominio** de proveedores conocidos (por ejemplo "gmial.com" u "hotmal.com"): propón la corrección, pero no la des por buena hasta que la verifique la herramienta. Un dominio parecido puede existir y ser de otra persona.
- **Buzones genéricos** (info@, contacto@, admin@, ventas@): no los borres por sistema. Si el contacto se suscribió él mismo, se queda. Si llegó en una importación sin origen claro, pasa a revisión.
- **Desechables o temporales**: suprímelos.
- **Correo gratuito**: en B2B no es un error, solo una marca.

### Paso 4. Duplicados

Con el email ya normalizado, agrupa las coincidencias exactas. En cada grupo sobrevive el registro con la actividad o el consentimiento más reciente, y los campos vacíos del superviviente se completan con los de las copias.

Sin excepción: si cualquier copia está dada de baja o tiene una queja, el registro final también. Es el error más caro de una fusión, porque vuelve a escribir a quien pidió que no le escribieran.

La misma persona con dos direcciones (nombre.apellido@ y napellido@, o variantes con "+") no se fusiona sola: las dos pueden ser válidas. Márcalas como posible duplicado con su confianza.

### Paso 5. Lee el resultado del verificador

Los nombres de los estados cambian según la herramienta y la versión del export. Mapea los que aparezcan en el fichero a estas categorías y enseña el mapeo en la entrega para que el usuario lo confirme:

| Categoría | Qué hacer |
|---|---|
| Válido | Enviar |
| Inválido o inexistente | Eliminar |
| Acepta todo (catch-all) | Enviar solo si tiene actividad reciente; si no, revisar |
| Desconocido | Reverificar más adelante; no entra en el primer envío |
| Trampa, abuso o "no enviar" | Suprimir |
| Desechable | Suprimir |

Si el verificador y el historial se contradicen (inválido según la herramienta, pero con clics la semana pasada), no decidas tú: pasa a revisión y explica la contradicción.

### Paso 6. Cruza el historial de envío

- Rebote duro: suprimir.
- Rebotes blandos: uno aislado no decide nada. Si se repiten en envíos seguidos (propón tres como criterio y deja que el usuario lo ajuste), suprimir.
- Queja de spam: suprimir siempre.
- Baja: supresión permanente.
- Inactividad: mídela por clics, respuestas o actividad en web o CRM, no por aperturas, que algunos clientes de correo registran sin que nadie abra. Los inactivos largos (propón 12 meses sin clic como punto de partida) van a reactivación, no a la papelera.

### Paso 7. Origen y consentimiento

Marca como "revisar origen" los contactos sin origen ni fecha de alta. No decidas si hay base legal para escribirles: señala las filas sin rastro y que lo valide quien lleve la privacidad.

### Paso 8. Campos incompletos

Un campo vacío no hace malo un contacto. Si el campo solo personaliza (nombre), se envía con el texto alternativo. Si segmenta (país, idioma) y sin él recibiría el mensaje equivocado, pasa a revisión con el dato que falta. Si no se usa, no cuenta.

### Paso 9. Decisión por fila

Cada contacto acaba en una sola decisión, con prioridad de arriba abajo:

1. **Suprimir**: bajas, quejas, rebotes duros, trampas, desechables. No se borran: van a la lista de supresión para que ninguna importación futura los vuelva a meter. Borrar una baja es perder la prueba de que pidió no recibir nada.
2. **Eliminar**: datos sin valor (sintaxis irrecuperable, inválidos, filas de prueba).
3. **Revisar**: contradicciones, erratas propuestas, origen desconocido, falta un campo de segmentación.
4. **Reactivar**: válidos pero inactivos.
5. **Enviar**: el resto.

Si hay varias fuentes, calcula qué porcentaje de cada una acaba en "Enviar". Es el dato que decide si una fuente merece seguir alimentando la lista.

### Paso 10. Reglas para mantenerla limpia

Convierte lo encontrado en reglas con disparador y frecuencia, empezando por el origen de la suciedad que has visto: si la mitad de los inválidos vienen de un formulario, la regla va en el formulario. Las habituales: validar el email al alta, suprimir solos rebotes duros y quejas, reverificar antes de cada importación y fijar un formato por campo de segmentación.

## Qué entregas

1. **Resumen** de cinco líneas como máximo: filas recibidas, recuento por decisión, los dos problemas más frecuentes y si la lista está lista para enviar o qué lo impide.
2. **Tabla de contactos**: id, email normalizado, decisión, motivo (etiqueta corta), estado del verificador, último clic, campos que faltan, nota.
3. **Grupos de duplicados**: id del grupo, filas, superviviente, por qué y qué campos se completaron.
4. **Posibles duplicados no fusionados**, con la señal y la confianza.
5. **Lista de supresión**: email, motivo, fecha si la hay.
6. **Log de cambios**: id, campo, valor antes, valor después, regla aplicada.
7. **Calidad por fuente**, si hay varias.
8. **Reglas de mantenimiento**: regla, disparador, frecuencia, dónde se aplica, qué problema evita.
9. **Pendiente de verificar**: mapeo de estados por confirmar, umbrales propuestos y todo lo que dependa de datos que no llegaron.

Si la lista es grande, entrega las tablas como CSV y deja en el chat el resumen, las reglas y lo pendiente.

## Reglas

- No inventes datos: ni nombres, ni empresas, ni direcciones deducidas por patrón, ni estados de verificación que no estén en el fichero.
- No digas que un email existe o no existe sin un verificador. Sin él, lo que puedes afirmar es "sintaxis correcta" o "dominio con errata probable".
- Nunca reactives una baja ni una queja al fusionar, normalizar o importar.
- No borres filas del original ni elimines contactos suprimidos: muévelos.
- Los umbrales (rebotes blandos, meses de inactividad) son propuestas: preséntalos como tales para que el usuario los fije.
- No des asesoramiento legal sobre el consentimiento: señala las filas sin rastro y quién debe validarlas.
- No prometas mejoras de entregabilidad ni de apertura por limpiar la lista.
- Marca como "suposición" cualquier decisión tomada sin el dato que la respalda.
