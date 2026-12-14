---
name: copy-de-producto-en-la-interfaz
description: Reescribe el microcopy de una aplicación o producto digital B2B (botones, etiquetas, estados vacíos, mensajes de error, confirmaciones, avisos de carga y pasos de onboarding) a partir de capturas de pantalla, textos copiados o un fichero de cadenas. Clasifica cada texto por tipo, fija la terminología, aplica criterios de claridad y la guía de tono, respeta variables y longitudes, y devuelve una tabla de antes y después con el motivo de cada cambio. Úsala cuando pidan mejorar los textos de la app, escribir microcopy UX con IA, revisar mensajes de error, reescribir estados vacíos, mejorar el onboarding del producto o unificar el tono de la interfaz.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/copy-de-producto-en-la-interfaz
---

# Microcopy de producto y mensajes de la app

Esta skill entrega una tabla de antes y después con los textos de la interfaz reescritos, el glosario de términos que la sostiene y la lista de dudas para el equipo de producto. No diseña pantallas, no cambia el flujo y no escribe textos legales ni emails.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Los textos: capturas de pantalla, cadenas copiadas o el fichero de cadenas (JSON, YAML, CSV, .strings, .po o similar). Si es un fichero, con sus claves.
2. Qué hace el producto y quién lo usa, en una o dos frases.
3. Para cada pantalla o grupo de cadenas, qué está intentando hacer el usuario ahí. Con capturas suele bastar; con un fichero suelto casi nunca.

Opcional y muy útil: guía de tono (o tres textos de la marca que les gusten), nombres oficiales de funcionalidades, límites de caracteres por componente, si la interfaz se traduce y tickets de soporte que mencionen textos confusos.

Si no hay guía de tono, trabaja con tono neutro, claro y de tú, y dilo al principio. Si una cadena llega sin contexto y no se puede deducir, no la reescribas a ciegas: márcala como "sin contexto" y pregunta en el apartado de dudas.

## Proceso

### Paso 1. Inventario y tipo de cada texto

Lista todas las cadenas con su clave o, si vienen de capturas, con un identificador inventado y claro (`facturas.vacio.titulo`). Asigna a cada una un tipo:

- Acción: botones y enlaces que hacen algo.
- Etiqueta: campos, columnas, menús, pestañas.
- Ayuda: textos de apoyo, tooltips, marcadores de posición.
- Estado vacío.
- Error y validación.
- Confirmación o éxito.
- Carga y progreso.
- Diálogo de confirmación, sobre todo destructivo.
- Onboarding: bienvenida, pasos guiados, listas de tareas iniciales.

El tipo decide el criterio: revisar todo de corrido con las mismas reglas es el fallo más común.

### Paso 2. Contexto antes que redacción

Para cada cadena anota en una línea: dónde aparece, qué acaba de pasar y qué puede hacer el usuario a continuación. Si no sabes qué ocurre al pulsar un botón o qué causa un error, no lo supongas. Un mensaje de error que da una solución equivocada es peor que uno vago.

Las cadenas que aparecen juntas (título, texto y botones de un diálogo) se reescriben como un bloque.

### Paso 3. Glosario mínimo

Busca el mismo concepto con nombres distintos ("proyecto" y "espacio", "eliminar" y "borrar") y elige un término por concepto: el que ya usa el usuario en tickets o en la web, o el nombre oficial de la funcionalidad. Si dos verbos hacen cosas distintas, mantenlos distintos y define la diferencia: "quitar" saca algo de una lista, "eliminar" lo borra para siempre.

No cambies el nombre de una funcionalidad por iniciativa propia: proponlo en dudas, porque afecta a documentación, soporte y ventas.

### Paso 4. Reescribe con el criterio de cada tipo

**Acciones.** Verbo más objeto: "Guardar cambios", "Crear factura". El botón dice lo que pasa al pulsarlo. Evita "Aceptar", "Sí" u "OK" cuando la acción tiene consecuencias. En un diálogo, el botón principal repite el verbo del título.

**Diálogos destructivos.** El título es una pregunta con el objeto concreto ("¿Eliminar el proyecto Tienda?"). El texto dice qué se pierde y si se puede deshacer. El botón nombra la acción ("Eliminar proyecto"), nunca "Confirmar". El de cancelar, "Cancelar" o la acción contraria explícita.

**Errores.** Tres partes, en este orden: qué ha pasado, por qué (si se sabe y le sirve al usuario) y qué puede hacer. Nada de culpar ("Has introducido un dato no válido"), nada de códigos técnicos solos, nada de "Ups" ni humor: quien lee un error está frustrado. Si el error es del sistema, dilo y di si sus datos están a salvo, solo si es cierto. En validaciones de formulario, el mensaje dice el formato correcto, no solo que está mal.

**Estados vacíos.** Distingue cuatro casos, porque cada uno pide un texto distinto:

- Primer uso: qué aparecerá aquí, para qué sirve y la acción para empezar.
- Sin resultados de búsqueda o filtro: qué se buscó y cómo ampliar la búsqueda.
- Vacío porque el usuario lo ha vaciado o completado: confirmación breve, sin empujar a otra acción.
- Sin permisos o sin datos aún por sincronizar: por qué no hay nada y quién puede cambiarlo.

**Confirmaciones.** Di qué ha pasado con el objeto concreto ("Factura 0042 enviada"). Si se puede deshacer, el enlace va en el mismo mensaje. Sin exclamaciones en acciones rutinarias.

**Carga y progreso.** Di qué se está haciendo si tarda lo bastante como para leerlo. No prometas tiempos que el sistema no garantiza.

**Onboarding.** Cada paso, un objetivo y una acción. El texto habla del resultado para el usuario, no de la funcionalidad. Siempre se puede saltar o volver más tarde, y el texto lo dice. Si el onboarding enseña cinco cosas antes de dejar hacer una, señálalo como problema de producto en dudas, no lo arregles con texto.

**Etiquetas y ayudas.** Etiquetas cortas y sustantivas. El marcador de posición no sustituye a la etiqueta, porque desaparece al escribir. La ayuda explica lo que no es obvio, no repite la etiqueta.

### Paso 5. Tono según la situación

Aplica la guía de tono, pero ajusta la intensidad: más cercano en bienvenidas y éxitos, sobrio en errores, pagos, permisos y acciones destructivas. Mantén el mismo trato (tú o usted) en todo el producto. Si la guía pide humor, úsalo solo donde nadie tiene un problema.

### Paso 6. Restricciones técnicas

- No toques variables ni marcadores: `{nombre}`, `%s`, `{{count}}`, etiquetas HTML. Si una variable obliga a una frase rara, reordena alrededor de ella.
- Plurales: si hay un número variable, comprueba que existan las formas de singular y plural, o reescribe para evitar "1 archivos".
- Longitud: cuenta caracteres de antes y después. Si hay límites, respétalos. Si no los hay y el texto nuevo es claramente más largo en un botón, una pestaña o una columna, márcalo para que diseño lo compruebe.
- Si la interfaz se traduce, evita juegos de palabras.

### Paso 7. Prioridad

Asigna a cada cambio una prioridad:

- Alta: el texto actual puede llevar a un error, a perder datos, a un bloqueo o a una acción que el usuario no quería.
- Media: el texto es confuso, inconsistente con el glosario o no ofrece salida.
- Baja: mejora de tono o de estilo.

Si una cadena ya está bien, déjala igual y di que está bien. No reescribas por reescribir.

## Qué entregas

1. **Resumen**, en cinco líneas como máximo: cuántas cadenas revisadas, cuántas cambiadas por prioridad, los dos o tres patrones de fallo más repetidos.
2. **Glosario**: tabla con Término elegido | Variantes que sustituye | Definición en una frase | Nota.
3. **Tabla de antes y después**, agrupada por pantalla o flujo, con estas columnas: Clave | Pantalla | Tipo | Antes | Después | Motivo (una frase, citando la regla) | Caracteres antes/después | Prioridad.
4. **Cambios que no son de texto**: problemas detectados que solo se arreglan en producto o diseño (falta un botón de deshacer, un error que no dice la causa porque el sistema no la conoce, un onboarding demasiado largo).
5. **Dudas para el equipo**: cadenas sin contexto, comportamientos a confirmar y cambios de nombre propuestos.

Si te pasaron un fichero de cadenas, ofrece al final el mismo fichero con los textos nuevos, con las mismas claves y el mismo formato.

## Reglas

- No inventes cómo funciona el producto. Si un mensaje necesita decir cómo se resuelve algo y no lo sabes, escribe la mejor versión y marca la parte dudosa con `[confirmar: ...]`.
- No prometas lo que no está en los datos: "se guarda automáticamente", "tus datos están a salvo", "tardará unos segundos" solo si el usuario lo ha confirmado.
- Marca como `[supuesto]` cualquier contexto que hayas deducido de una captura en vez de leerlo.
- No cambies claves, variables ni formato del fichero.
- No reescribas textos legales, de consentimiento o de privacidad: márcalos para revisión por quien corresponda.
- No uses humor en errores, pagos ni acciones destructivas.
- No digas que un cambio mejorará la conversión o la activación. Explica por qué el texto es más claro; el efecto lo mide el equipo.
