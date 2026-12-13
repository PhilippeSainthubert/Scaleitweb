---
name: campos-ocultos-atribucion-formulario
description: Define qué campos ocultos debe capturar un formulario web para atribuir cada lead (parámetros UTM, identificadores de clic, página de entrada, referente y fechas), cómo se guardan entre páginas y visitas, y a qué campo del CRM va cada uno con su regla de sobrescritura. Separa primer toque y último toque para que el origen original no se pierda y entrega el plan de pruebas antes de publicar. Úsala cuando pidan campos ocultos en un formulario, capturar UTM en formularios, pasar las UTM al CRM, guardar el origen del lead, persistir UTM entre páginas o saber por qué los leads llegan sin fuente.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/campos-ocultos-atribucion-formulario
---

# Campos ocultos y atribución en formularios

Esta skill entrega la especificación completa de captura de origen de un formulario: qué campos ocultos lleva, de dónde sale cada valor, cómo se conserva hasta el envío y en qué campo del CRM termina. No escribe el código de implementación ni audita el histórico del CRM, salvo que lo pidan de forma explícita.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Qué formularios entran (demo, contacto, descarga, registro) y en qué herramienta están hechos: nativo del CMS, el del CRM incrustado, un iframe de terceros, otro.
2. Qué CRM usa la empresa y la lista de campos de origen que ya existen, con su tipo (texto, lista desplegable, fecha) y si algún flujo los rellena o los sobrescribe.
3. Canales de pago activos (Google Ads, LinkedIn Ads, Meta, otros) y si se suben o se quieren subir conversiones offline.
4. Dominios y subdominios por los que pasa el visitante antes de enviar el formulario (web, blog, landing de campañas, app).
5. Duración típica del ciclo de venta, de primer contacto a oportunidad.

Opcional y muy útil: la convención de UTM del equipo, un ejemplo de URL de campaña real y cómo gestiona el banner de cookies el consentimiento.

Si falta la lista de campos del CRM, propón los campos nuevos y marca la tabla de mapeo como "pendiente de cruzar con el CRM". Si falta la herramienta del formulario, entrega la especificación igualmente y señala en el Paso 4 los puntos que dependen de ella.

## Proceso

### Paso 1. Decidir qué preguntas tiene que responder el dato

Antes de listar campos, fija las tres preguntas que el equipo hará al CRM: de dónde vino la persona la primera vez, qué la trajo cuando convirtió y qué anuncio concreto hay detrás, si lo hay. Cada campo que no responda a una de ellas sobra.

Error típico: capturar solo el último toque. En B2B el último toque suele ser una búsqueda de marca o una visita directa, y el canal que abrió la relación desaparece. Si el usuario solo quiere un juego de campos, recomienda los dos de todas formas y explica qué se pierde sin el primero.

### Paso 2. Lista de campos ocultos

Propón como base este juego y ajusta según los canales:

- Primer toque: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, página de entrada, referente y fecha.
- Último toque: los mismos cinco UTM, página de entrada de esa sesión, referente y fecha.
- Identificadores de clic de las plataformas que use la empresa, solo si se van a usar para conversiones offline. El usuario debe comprobar en la documentación de cada plataforma qué parámetro añade a la URL y si su configuración actual lo tiene activado.
- Página exacta donde se envió el formulario.

Criterios para recortar: si no hay pago, los identificadores de clic sobran. Si nadie va a leer `utm_content`, déjalo fuera hasta que haya un uso. Cada campo oculto de más es un campo más que mantener y cuadrar.

### Paso 3. De dónde sale cada valor

Para cada campo, una fuente y una prioridad:

1. Parámetros de la URL de entrada, si existen.
2. Si no hay parámetros pero hay referente externo, deriva origen y medio del referente: buscador conocido se marca como orgánico, red social como social orgánico, cualquier otro dominio como referencia. Escribe la tabla de dominios a reconocer.
3. Sin parámetros ni referente: directo.

Reglas de limpieza antes de guardar: minúsculas, sin espacios a los extremos, sin el propio dominio como referente (las autorreferencias de pasarelas de pago, del login o de otro subdominio propio no son un canal) y un tope de longitud acordado para que nada corte el valor sin avisar.

### Paso 4. Persistencia hasta el envío

Aquí se rompe casi todo. El visitante entra con UTM en la home, lee tres páginas y envía el formulario en la cuarta, donde la URL ya no lleva parámetros. Hace falta guardar los valores en el navegador al entrar y leerlos al enviar.

Define:

- Dónde se guardan: cookie propia o almacenamiento local del navegador. Si el recorrido cruza subdominios, la cookie debe ser del dominio principal, porque el almacenamiento local no se comparte entre subdominios.
- Primer toque: se escribe una sola vez y no se toca hasta que caduque.
- Último toque: se sobrescribe cada vez que llega una sesión con parámetros o con referente externo. Una visita directa no borra un último toque con campaña dentro de la ventana definida.
- Caducidad: propón una ventana coherente con la duración del ciclo de venta que te dieron y márcala como decisión de negocio, no como estándar. Una ventana más corta que el ciclo pierde el primer toque de los leads lentos.
- Consentimiento: guardar estos valores en el navegador puede depender del consentimiento de cookies. No lo resuelvas tú: indica que lo valide quien lleve la parte legal y qué pasa con la captura si el visitante rechaza.

Puntos de rotura que debes revisar uno por uno: redirecciones que eliminan los parámetros, formularios en iframe que no leen la URL de la página que los contiene, webs de una sola página que cambian de ruta sin recargar, y enlaces internos con UTM, que convierten una visita de campaña en otra campaña falsa. Los UTM nunca van en enlaces internos.

### Paso 5. Mapeo al CRM

Para cada campo oculto, el campo de destino, su tipo y su regla:

- Campos de primer toque: se escriben solo si están vacíos. Nunca se sobrescriben al volver a convertir.
- Campos de último toque: se sobrescriben en cada envío.
- Si el CRM ya calcula un origen propio, no lo pises: los campos nuevos conviven con él y la diferencia entre ambos es información.
- Texto libre para los valores de UTM. Las listas desplegables rechazan o vacían los valores que no están en la lista, y eso borra justo los datos raros que necesitas ver.

Señala cualquier flujo existente que escriba en esos campos: es la causa más frecuente de que el primer toque cambie solo.

### Paso 6. Plan de pruebas

Antes de publicar, define casos con resultado esperado:

1. Entrada con UTM y envío en la misma página.
2. Entrada con UTM, navegación por tres páginas y envío.
3. Entrada con UTM, cierre del navegador, vuelta directa días después y envío.
4. Primera visita con una campaña, segunda con otra, envío: primer y último toque distintos.
5. Entrada desde buscador sin parámetros.
6. Segundo envío del mismo contacto: el primer toque no cambia.
7. Paso entre subdominios, si aplica.
8. Visitante que rechaza las cookies.

Cada caso se da por bueno solo mirando el registro en el CRM, no el formulario.

## Qué entregas

1. **Resumen** en tres líneas: modelo elegido (primer y último toque), ventana de persistencia y los dos mayores riesgos detectados.
2. **Tabla de campos**: nombre del campo oculto | toque | fuente y prioridad | limpieza | campo del CRM | tipo | regla de escritura.
3. **Tabla de referentes**: dominio | origen | medio.
4. **Reglas de persistencia**, en lista: almacenamiento, ámbito de dominio, caducidad, cuándo se sobrescribe el último toque y qué pasa sin consentimiento.
5. **Puntos de rotura revisados**: cada uno con estado (comprobado, pendiente, no aplica) y qué hacer.
6. **Plan de pruebas**: caso | pasos | valor esperado en cada campo del CRM.
7. **Pendiente de verificar y supuestos**.

Extensión orientativa: lo que quepa en dos o tres pantallas. Si una tabla pasa de 25 filas, sobran campos.

## Reglas

- No inventes nombres de campos del CRM, menús ni opciones de configuración de ninguna herramienta. Si no te los han dado, propón un nombre y márcalo como propuesta.
- No afirmes qué parámetro añade una plataforma, cuánto dura una cookie ni qué límites tiene un formulario sin que el usuario lo compruebe en la documentación oficial. Dilo así.
- No des por resuelta la parte legal del consentimiento: señálala como pendiente de validar.
- No prometas que la atribución quedará completa. Los canales sin clic, el cambio de dispositivo y los rechazos de cookies dejan huecos; nómbralos.
- Marca cada suposición con "(supuesto)" y recógela en la última sección.
- No recomiendes borrar ni sobrescribir campos de origen que ya existen en el CRM: los nuevos se añaden al lado.
