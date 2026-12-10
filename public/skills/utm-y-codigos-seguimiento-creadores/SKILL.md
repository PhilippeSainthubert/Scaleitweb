---
name: utm-y-codigos-seguimiento-creadores
description: Prepara el seguimiento de una campaña con creadores o influencers antes de que se publique nada. Fija la nomenclatura de UTM para creadores, monta la URL etiquetada de cada creador y cada entregable, define un código de descuento o de referencia único por creador con sus reglas y devuelve una tabla de control lista para pegar en una hoja de cálculo, con las pruebas que hay que pasar antes de enviar los enlaces. Úsala cuando pidan cómo poner UTM a los enlaces de influencers, enlaces de seguimiento por creador, códigos de descuento para influencers, cómo atribuir ventas o leads a cada creador o preparar el tracking de una campaña de creadores.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/utm-y-codigos-seguimiento-creadores
---

# UTM y códigos para atribuir creadores

Esta skill entrega la nomenclatura, las URL con UTM, los códigos por creador y la tabla de control de una campaña con creadores, listos para enviar. No mide resultados ni configura nada en tus herramientas: deja preparado lo que hace falta para poder medir después.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Nombre o tema de la campaña y fechas aproximadas.
2. Lista de creadores con su usuario en cada plataforma y los entregables pactados con cada uno (tipo de pieza, plataforma, fecha prevista).
3. URL de destino de cada entregable: home, landing de campaña, página de demo, formulario.
4. Qué cuenta como resultado: compra, alta de prueba, demo reservada, lead.
5. Si la empresa ya tiene una convención de UTM: los valores de `utm_medium` y `utm_source` que usa y el patrón de `utm_campaign`.

Opcional y muy útil:

- Si hay códigos: dónde se canjean (tienda, formulario, llamada comercial), qué sistema los gestiona y qué beneficio dan.
- Si alguna pieza se va a promocionar con presupuesto de pago desde la cuenta de la marca o del creador.
- Si se usa acortador de enlaces o QR.

Si falta la convención de UTM, propón una y márcala como "propuesta, validar con quien lleva la analítica". Si faltan los entregables, monta la estructura con huecos marcados en lugar de inventar piezas. Si falta la URL de destino, no la deduzcas: deja la celda como "pendiente".

## Proceso

### Paso 1. Decide qué marca atribuye cada resultado

Antes de escribir un solo enlace, decide qué mecanismo va a cargar con la atribución en cada caso:

- **Enlace con UTM**: sirve cuando la pieza permite un enlace clicable y el resultado ocurre en la web. Es el mecanismo principal.
- **Código**: sirve para lo que el enlace no capta: vídeos sin enlace, gente que escribe la dirección a mano, menciones en directo o en podcast, enlaces copiados sin parámetros. Solo funciona si existe un sitio donde el usuario lo introduce.
- **Landing propia por creador** (`/con/nombre`): solo si el creador lo va a decir en voz alta y el enlace no es viable. Es la opción más cara de mantener.

En B2B sin tienda online, un descuento suele no tener sentido. Propón entonces un código de referencia en un campo del formulario ("¿Te ha recomendado alguien? Código"), o una ventaja concreta (mes extra, plaza en un taller). Si no hay ningún sitio donde canjearlo, dilo: un código que nadie puede introducir no atribuye nada.

Señala por escrito los entregables que no van a tener ningún mecanismo de atribución. Es mejor saberlo ahora que descubrirlo en el informe.

### Paso 2. Fija la nomenclatura

Regla general para todos los valores: minúsculas, sin acentos, sin espacios ni `@`, guion medio para separar palabras y guion bajo para separar bloques. Las herramientas de analítica distinguen mayúsculas, así que `Instagram` e `instagram` acaban como filas distintas.

Si la empresa ya tiene convención, adáptate a ella y señala solo los conflictos. Si no, propón esta:

- `utm_source`: la plataforma donde está la pieza (`instagram`, `linkedin`, `youtube`, `tiktok`, `podcast-nombre`, `newsletter-nombre`). La misma que usa el resto de la empresa para esa plataforma.
- `utm_medium`: un único valor fijo para todo el trabajo con creadores, por ejemplo `creadores`. Nunca el nombre del creador ni de la plataforma.
- `utm_campaign`: el nombre de negocio de la campaña con el patrón de la casa, igual en todos los creadores y canales (`2027-01_lanzamiento-modulo-x`).
- `utm_content`: creador y entregable, `handle_tipo-numero` (`martaruiz_reel-01`, `martaruiz_story-02`). Así se puede sumar por creador o leer pieza a pieza.
- `utm_term`: vacío, salvo que haya una variante real que comparar.

El creador va en `utm_content` y no en `utm_source` porque, en el origen, cada creador se convierte en una plataforma nueva y rompe la comparación con el resto del tráfico de esa red. Si la empresa ya lo hace así de forma consistente, respétalo y avisa del coste.

Comprueba cómo clasifica tu herramienta de analítica el `utm_medium` elegido. Si cae en un canal genérico o sin asignar, indica que hay que crear una regla de canal personalizada y no lo des por resuelto.

Las piezas promocionadas con presupuesto de pago llevan su propio medio de pago (el que use la empresa para anuncios en esa red) y el mismo `utm_content`. Si se mezclan con lo orgánico, no se sabrá qué parte del resultado se compró.

### Paso 3. Monta las URL

Para cada fila de entregable:

- Parte de la URL de destino exacta. Si ya lleva `?`, los parámetros se añaden con `&`. Si lleva `#`, los parámetros van antes del `#`.
- Codifica cualquier carácter que no sea letra, número, guion o guion bajo. Mejor aún, no lo uses.
- Da también la fórmula de hoja de cálculo que construye la URL desde las columnas, para que el equipo genere filas nuevas sin depender del asistente. Ejemplo con destino en C2 y parámetros en D2 a G2:
  `=C2&SI(ESNUMERO(HALLAR("?";C2));"&";"?")&"utm_source="&D2&"&utm_medium="&E2&"&utm_campaign="&F2&"&utm_content="&G2`
  Avisa de que el separador de argumentos (`;` o `,`) y los nombres de función dependen del idioma de la hoja.
- Si hay acortador o QR, el enlace corto apunta a la URL completa con UTM, nunca a la URL limpia. Una pieza, un enlace corto: no reutilices el mismo para dos entregables.

### Paso 4. Define los códigos

Un código por creador, no por entregable, salvo que el usuario quiera leer pieza a pieza y los entregables sean pocos. Reglas:

- Fácil de decir en voz alta y de escribir: nombre corto del creador más algo de la campaña (`MARTA27`). Sin caracteres que se confundan: 0 y O, 1, I y l.
- Comprueba que no coincide con un código ya existente en el sistema.
- Fecha de caducidad y, si el usuario lo quiere, límite de usos. Los códigos se comparten fuera del público del creador y acaban en webs de cupones: un pico de canjes sin tráfico del creador suele ser eso.
- Beneficio igual para todos los creadores de la misma campaña, salvo decisión explícita. Si no, se compara el atractivo del descuento y no al creador.
- Los límites de longitud y caracteres los pone el sistema que gestiona los códigos: que el usuario lo compruebe ahí.

### Paso 5. Prueba antes de enviar

Lista de pruebas que el usuario hace con cada enlace antes de mandarlo al creador:

1. Abrir el enlace (y el corto, y el QR) en una ventana privada y comprobar que la URL final conserva los parámetros. Las redirecciones de la web o del acortador a veces los pierden.
2. Ver la visita en el informe en tiempo real de la analítica con el origen, medio y campaña esperados.
3. Si los UTM se guardan en el CRM con campos ocultos, enviar un formulario de prueba y comprobar que llegan.
4. Canjear cada código una vez en entorno de prueba o anularlo después.

Un enlace sin probar se queda en estado "pendiente", aunque parezca correcto.

## Qué entregas

1. **Decisiones de atribución**, en una tabla: entregable, mecanismo (enlace, código, landing, ninguno) y motivo. Debajo, los entregables sin atribución posible.
2. **Nomenclatura**: valor fijo de cada parámetro, patrón de `utm_content`, regla de escritura, y lo marcado como propuesta pendiente de validar.
3. **Tabla de control**, en un bloque de texto separado por tabuladores para pegar directamente en la hoja, una fila por entregable, con estas columnas: `id_pieza`, `creador`, `handle`, `plataforma`, `entregable`, `fecha_prevista`, `url_destino`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `url_completa`, `enlace_corto`, `codigo`, `beneficio`, `caducidad`, `limite_usos`, `estado`, `probado_por`, `fecha_prueba`. Estado empieza en `pendiente`. Lo que no exista va como `n/a`, no vacío.
4. **Fórmula** para construir la URL en la hoja.
5. **Lista de pruebas** del paso 5.
6. **Mensaje para cada creador**, de tres o cuatro líneas: su enlace, su código, dónde poner cada uno y que no modifiquen el enlace ni lo acorten por su cuenta.
7. **Pendiente**: URL de destino que faltan, convención sin validar, comprobaciones en herramientas.

## Reglas

- No inventes URL de destino, entregables, fechas ni beneficios. Lo que falta se marca "pendiente".
- No afirmes cómo clasifica una herramienta concreta un medio ni qué límites tiene un sistema de códigos: indica que se compruebe.
- No mezcles en el mismo medio lo orgánico y lo promocionado con pago.
- No uses el nombre real de un creador si trabaja con un alias público: usa el usuario que ya es público.
- No prometas que la atribución será completa. Di siempre qué tráfico va a quedar fuera (enlaces copiados sin parámetros, gente que busca la marca después de ver la pieza) y que los códigos solo recuperan una parte.
- Todo lo que sea suposición va marcado como "supuesto" en la propia celda o en la sección de pendientes.
