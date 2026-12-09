---
name: encuesta-atribucion-autoreportada
description: Diseña la pregunta de cómo nos conociste para un formulario B2B: el texto exacto, la lista de respuestas, en qué punto se muestra, qué campos hay que guardar junto a ella y cómo se codifican las respuestas abiertas. Después cruza esas respuestas con el canal que registra GA4 y con el resultado en el CRM, para sacar a la luz los canales que la analítica no ve y medir el sesgo de quien no responde. Úsala cuando pidan la pregunta de cómo nos conociste en un formulario, atribución autoreportada, qué opciones poner en el desplegable, por qué casi todo entra como tráfico directo, o cómo medir canales sin clic como eventos, podcasts, comunidades o recomendaciones.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/encuesta-atribucion-autoreportada
---

# Atribución autoreportada en formularios

Esta skill entrega la pregunta de "cómo nos conociste" lista para pegar, su lista de respuestas, los campos que hay que guardar junto a ella y el método para cruzar esas respuestas con GA4 y con el CRM. No configura el formulario, no toca la analítica y no sustituye a un modelo de atribución.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de escribir ninguna opción.

Obligatorio:

1. Qué formularios entran, en qué punto del embudo está cada uno (contacto, demo, descarga, alta de prueba) y cuántos envíos recibe al mes.
2. Lista de canales activos en los últimos 12 meses, incluidos los que no generan clic: eventos, charlas, podcasts, newsletters ajenas, partners, prescriptores, comunidades privadas, boca a boca.
3. Qué decisión concreta va a cambiar con las respuestas. Sin esto, la lista de opciones se llena de cosas que no se accionan.
4. Qué campos ocultos captura hoy el formulario (UTM, página de destino, referente, identificador de clic) y qué propiedades de origen tiene el CRM, indicando cuáles se sobrescriben al volver a convertir.
5. Qué puedes exportar de GA4 para las sesiones que convierten: agrupación de canales, origen y medio, o lo que tengas.

Opcional y muy útil: respuestas ya recogidas aunque estén sucias, la lista de opciones actual, notas de ventas sobre cómo llegó cada cliente, idiomas del formulario y export del CRM con etapa alcanzada.

Si el formulario recibe menos de unas 30 respuestas al mes, avisa al principio: la lectura será cualitativa y no un reparto porcentual. Si no hay export de GA4, diseña igualmente la pregunta y los campos, y deja el cruce marcado como pendiente.

## Proceso

### Paso 1. Qué preguntas de verdad

Tres preguntas parecidas miden tres cosas distintas y no son intercambiables:

- **Primer contacto**: "¿Cómo nos conociste?" Mide el origen de la notoriedad, a veces de hace años. La memoria es mala y la respuesta se va hacia lo más reciente.
- **Disparador**: "¿Qué te ha hecho escribirnos hoy?" Mide lo que empujó a actuar. Es la más útil cuando la decisión es de presupuesto en captación.
- **Último punto de contacto**: "¿Dónde nos viste por última vez antes de escribirnos?" Es la que mejor se contrasta con GA4, porque hablan del mismo momento.

Elige una sola por formulario, según la decisión del paso anterior. Dos preguntas bajan la tasa de respuesta de las dos y solo compensan si el formulario pasa de varios cientos de envíos al mes y quieres separar notoriedad de disparador.

Redacta en el idioma del usuario, de tú y en una sola frase. Nada de "canal", "medio" ni "punto de contacto" en el texto visible.

### Paso 2. Dónde se pregunta

- **Dentro del formulario, campo opcional y último de todos.** Más respuestas y se liga sola al registro. Añade fricción justo antes del botón.
- **En la pantalla de gracias.** No toca la conversión, pero responde menos gente y hace falta arrastrar un identificador del envío para poder ligar la respuesta al registro. Si eso no es posible, la respuesta solo valdrá agregada: decídelo ahora, no después de recoger datos.
- **En la primera llamada, apuntado por ventas.** La respuesta de mejor calidad, porque se puede repreguntar, y la de menos volumen. Funciona bien como contraste de la del formulario.

Nunca la pongas obligatoria. Un campo obligatorio no da más información: da la primera opción de la lista elegida para poder pasar. Y nunca la pongas antes de los campos de contacto.

### Paso 3. La lista de respuestas

Reglas para construirla:

- Entre 6 y 9 opciones, más "Otro". Por encima de diez, la gente deja de leer y elige de las primeras.
- Redactadas como habla quien responde: "Lo vi en LinkedIn", no "Social orgánico". Si una opción solo la entiende el equipo de marketing, está mal escrita.
- Excluyentes. El error más repetido es mezclar "Google", "Buscando en internet" y "Un anuncio" en la misma lista: tres opciones para la misma situación reparten el mismo dato en tres sitios.
- Cada opción tiene que cambiar algo. Si sabiendo que el 20% la elige no harías nada distinto, fuera.
- Prioriza lo que GA4 no ve. El valor de esta pregunta no está en confirmar que la gente llega por Google, está en descubrir el evento, el podcast, el grupo de WhatsApp del sector, la newsletter ajena o la persona que te recomienda.
- "Me lo recomendó alguien" necesita un campo de texto corto con "¿Quién?". Sin eso no se acciona.
- "Otro" va siempre el último, siempre con texto libre y nunca con el texto "Otro (especifica)" en mayúsculas de aviso: cuanto más neutro, mejor.
- Orden: aleatorio si la herramienta lo permite, dejando "Otro" fijo al final. Si no se puede, elige un orden y no lo cambies, y deja escrito que la primera posición recibe más clics de los que le tocan.
- Fuera "Internet", "Redes sociales" y "Publicidad" a secas. No se pueden accionar.

Entrega la lista con el texto exacto de cada opción, lista para pegar.

### Paso 4. Campos y dónde se guardan

- Crea una propiedad propia en el CRM, de tipo lista, con los mismos valores literales que el formulario. No sobrescribas nunca el origen que ya calcula la herramienta: son dos datos distintos y todo el método consiste en compararlos entre sí.
- Añade un campo de texto para "Otro" y otro para el nombre de quien recomienda.
- Guarda en el mismo envío lo que ya tienes: UTM de la sesión, página de destino, página donde se convierte, referente, identificador de clic si lo capturas y fecha. Sin esas columnas no hay cruce posible.
- Decide qué valor se escribe cuando alguien no responde. Un valor explícito de "sin respuesta" y no un campo vacío, que luego se confunde con un fallo de captura.
- Congela los textos de las opciones. Cambiar la redacción de una opción rompe la serie histórica, y eso se paga un año entero.

### Paso 5. Codificar lo que llega escrito

Monta un diccionario de códigos antes de leer nada, con una regla por caso:

- Cada respuesta va a un único código. Nada de respuestas que suman en dos sitios.
- "Google" a secas se codifica como búsqueda sin precisar, no como SEO ni como anuncios. Quien responde casi nunca distingue.
- Los nombres de persona van al código de recomendación, con el nombre en su propia columna.
- "No me acuerdo" y "Hace mucho" tienen código propio. Son una respuesta, no un error.
- Lo que no encaje se deja sin codificar hasta que cinco respuestas repitan el mismo patrón. Entonces se convierte en opción de la lista para el trimestre siguiente.

Revisa el "Otro" cada mes. Criterio de trabajo: si más de un 15% elige "Otro", falta una opción. Si una opción no llega al 3% durante dos trimestres, fusiónala o quítala.

### Paso 6. El cruce con GA4 y el CRM

Monta una tabla con las respuestas en las filas y la agrupación de canal de GA4 para esos mismos registros en las columnas, con el recuento en cada celda. Luego léela así:

- **Coinciden.** Confirma la medición. No hay nada que hacer.
- **GA4 dice directo y la respuesta nombra un canal.** Este es el hallazgo principal de todo el ejercicio: ahí está el canal que la analítica no registra.
- **GA4 dice orgánico y la respuesta es una recomendación, un evento o un podcast.** Es búsqueda de marca. El canal que creó la demanda no es el buscador, el buscador solo recogió el clic.
- **GA4 dice pago y la respuesta es "ya os conocía".** El anuncio se llevó un clic que probablemente iba a llegar igual. Es un aviso, no una prueba.
- **La respuesta dice "un anuncio" y GA4 dice orgánico.** Confusión habitual de quien responde. No corrijas los datos de la plataforma con esto.

Después mide el sesgo, que es la parte que casi nadie hace: calcula la tasa de respuesta y compara la distribución de canal de GA4 entre quienes responden y quienes no. Si son muy distintas, la encuesta describe a un subconjunto y hay que decirlo antes de cualquier conclusión.

Repite la tabla solo con los registros que llegaron a oportunidad y a cliente. Ahí aparece la diferencia entre el canal que trae volumen y el que trae negocio. Umbrales de trabajo: por debajo de 30 registros en una celda no saques conclusiones de reparto, y por debajo de 10 da el número absoluto y no el porcentaje.

### Paso 7. Qué se decide con esto y qué no

Sirve para tres cosas: descubrir canales invisibles, desempatar cuando dos lecturas de los datos son compatibles, y poner palabras a lo que el informe solo enseña como cifra.

No sirve para repartir el presupuesto por porcentajes, ni para recortar un canal porque salga poco. Lo que no se recuerda sale infrarrepresentado siempre: vídeo, display, lo visto de pasada. Trátalo como una señal más, con la lectura acumulada a 90 días y revisión trimestral.

## Qué entregas

1. **La pregunta**, con su texto exacto, el formulario donde va, el punto en el que aparece y si es opcional.
2. **La lista de respuestas**, numerada, con el texto literal, el código interno y el canal de GA4 con el que esperas que se corresponda.
3. **Tabla de campos**: nombre del campo, tipo, obligatorio o no, propiedad del CRM donde aterriza, qué lo rellena y qué se escribe si viene vacío.
4. **Diccionario de codificación** para el texto libre, con las reglas de los casos límite.
5. **Plantilla de cruce**: la tabla de respuesta por canal, cómo se construye desde los exports y las reglas de lectura de cada combinación.
6. **Lectura de los datos**, si los hay: tasa de respuesta, sesgo frente a quien no responde, celdas relevantes y los dos o tres hallazgos que cambian una decisión.
7. **Plan de revisión**: cadencia, qué se vigila del "Otro" y qué se puede cambiar sin romper la serie.
8. **Supuestos y pendiente de verificar**: todo lo que no sale de los datos aportados.

## Reglas

- No inventes porcentajes de respuesta, repartos por canal ni cifras de referencia del sector. Si no están en los datos del usuario, no existen.
- No des por hecho qué campos admite el formulario ni cómo se nombran las propiedades de la herramienta de CRM o de GA4. Describe el dato que hace falta y deja que el usuario lo confirme en su cuenta.
- No presentes los umbrales de esta skill (15% de "Otro", 3% por opción, 30 y 10 registros por celda) como reglas estadísticas ni de ninguna plataforma. Son criterios de trabajo y tienen que aparecer como tales.
- No propongas la pregunta como obligatoria, ni colocada antes de los campos de contacto.
- No sobrescribas con la respuesta el campo de origen que ya calcula el CRM. Si el usuario lo hace hoy, dilo como primer hallazgo.
- No presentes la atribución autoreportada como la verdad frente a la analítica. Son dos medidas con sesgos distintos, y el valor está en la diferencia entre ambas.
- Marca como supuesto cualquier correspondencia entre una opción de la lista y un canal de GA4 que no hayas podido comprobar con datos.
- No prometas que la encuesta va a mejorar la atribución, el CPL ni el reparto de presupuesto. Aporta información que no tenías, nada más.
