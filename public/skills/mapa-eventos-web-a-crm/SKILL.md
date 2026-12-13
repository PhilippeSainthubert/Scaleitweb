---
name: mapa-eventos-web-a-crm
description: Convierte la lista de eventos y parámetros de GA4 y la lista de propiedades del CRM (HubSpot, Pipedrive, Salesforce u otro) en una tabla de correspondencia campo a campo, con la regla de transformación, la política de escritura y el valor por defecto de cada dato, más las propiedades que hay que crear y los eventos que deben quedarse solo en analítica. Úsala cuando pidan cómo pasar datos de GA4 al CRM, mapear eventos web a propiedades del CRM, llevar UTMs y origen del lead al CRM, decidir qué campos ocultos poner en los formularios o preparar la especificación de una integración entre web y CRM.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/mapa-eventos-web-a-crm
---

# Mapa de eventos web a campos de CRM

Esta skill entrega la especificación de qué dato de la web acaba en qué campo del CRM, transformado cómo y escrito cuándo. No implementa la integración, no configura etiquetas y no rediseña la medición de GA4.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

1. Lista de eventos de GA4 con sus parámetros. Vale el export de la sección de eventos, el plan de medición o una captura de los eventos personalizados.
2. Lista de propiedades del CRM con nombre interno, etiqueta, tipo de campo, objeto al que pertenecen (contacto, empresa, negocio u oportunidad) y opciones de las listas desplegables.
3. Qué CRM es y cómo entra hoy un lead desde la web: formulario nativo del CRM, formulario de otra herramienta conectado, integración, carga manual.
4. Para qué quieren el dato en el CRM: qué informes, vistas, reglas de reparto o automatizaciones lo van a usar.

Opcional y muy útil: un ejemplo de valores reales de cada parámetro, la lista de formularios de la web, si hay export de GA4 a BigQuery y qué otras integraciones escriben en las mismas propiedades.

Si falta la lista de propiedades, trabaja con lo que haya y marca toda la columna de destino como "propuesta, sin contrastar con el CRM". Si falta el punto 4, pregunta una vez; si no hay respuesta, asume que el uso es saber el origen del lead y su intención, y dilo al principio.

## Proceso

### Paso 1. Decidir por dónde viaja el dato

Antes de mapear nada, fija la vía, porque cambia lo que es posible:

- **Campos ocultos en el formulario**: la página rellena el formulario con UTMs, página de conversión o identificador de GA4, y viajan con el envío. Solo llega lo que se conoce en el momento del envío.
- **Código de seguimiento o integración del propio CRM**: el CRM registra visitas y origen por su cuenta. Comprueba qué captura ya antes de duplicarlo.
- **Export de GA4 a BigQuery cruzado con el CRM**: permite llevar comportamiento posterior al envío, pero necesita una clave común.
- **Carga periódica desde un almacén de datos o una automatización.**

La clave de cruce decide todo. Sin email capturado en un formulario, sin identificador de cliente de GA4 guardado en el CRM o sin un ID de usuario propio, no hay forma de unir un evento a un contacto. Los informes estándar de GA4 dan datos agregados, no fila por persona: no propongas "pasar el informe de GA4 al CRM" contacto a contacto. Si no hay clave, dilo y propón cómo crearla, normalmente un campo oculto con el identificador.

### Paso 2. Cribar qué eventos merecen ir al CRM

Para cada evento y parámetro, aplica una pregunta: ¿alguien va a filtrar, repartir, puntuar o informar con este dato dentro del CRM? Si la respuesta es no, se queda en GA4.

Clasifica cada fila en una de estas cinco clases:

- **Atributo**: describe al contacto o a la empresa (sector elegido en el formulario, tamaño, interés declarado).
- **Momento**: fija un instante que no cambia (primera fuente, primera página de conversión, fecha del primer envío).
- **Último estado**: se actualiza (última fuente, última página de precios vista).
- **Contador o actividad**: cuántas veces o cuándo pasó algo (descargas, solicitudes de demo).
- **Solo analítica**: eventos automáticos o técnicos como inicio de sesión, scroll o interacción, y casi todo lo que ocurre antes de que exista el contacto.

Error típico: llevar diez eventos de comportamiento al CRM "por si acaso". Ensucian la ficha y nadie los mira. Revisa también los duplicados: si hay un evento de envío de formulario y otro de lead para el mismo hecho, solo uno alimenta el CRM.

### Paso 3. Emparejar con las propiedades existentes

Empareja por significado, no por nombre. "Origen", "Fuente" y "Lead source" pueden ser lo mismo o tres cosas distintas. Para cada pareja comprueba:

- Que el tipo encaja: texto libre en un campo de lista desplegable falla o se descarta según el CRM; un número con decimales en un campo entero se redondea o rompe.
- Que el objeto es el correcto: la UTM de campaña va en el contacto o en el negocio, no en la empresa, salvo que el usuario lo pida.
- Quién más escribe en esa propiedad. Si una integración de anuncios o un comercial ya la rellena, hay conflicto.

Marca cada fila con un estado: **directa**, **con transformación**, **conflicto** o **sin destino**.

### Paso 4. Escribir la regla de transformación

Cada fila con transformación lleva una regla que un desarrollador pueda aplicar sin interpretar, en forma "si llega X, se escribe Y". Los casos que casi siempre aparecen:

- **Valores a lista desplegable**: tabla de equivalencias completa, incluidas variantes de mayúsculas y espacios ("LinkedIn", "linkedin", "lnkd"). Lo que no encaje va a un valor "Otro" y se registra el valor original en un campo de texto aparte, para poder revisarlo.
- **Texto**: pasar a minúsculas, quitar espacios, truncar a la longitud del campo si el CRM la limita (que el usuario lo compruebe).
- **URL**: decidir si se guarda la URL completa, solo la ruta sin parámetros o el tipo de página ("precios", "caso", "blog").
- **Fechas**: formato que acepta el CRM y zona horaria explícita. Un envío a las 23:30 puede caer en otro día si cada sistema usa una zona distinta.
- **Números e importes**: separador decimal y moneda.

### Paso 5. Fijar la política de escritura

Es lo que más se olvida y lo que más daño hace. Para cada propiedad, una de estas:

- **Escribir solo si está vacío**: primer toque, primera página, fecha de alta. Si un contacto vuelve por anuncio meses después y el formulario sobrescribe la fuente original, pierdes la atribución de primer toque sin que nadie lo note.
- **Sobrescribir siempre**: último toque, último formulario enviado.
- **Sumar**: contadores.
- **Añadir a una lista**: intereses acumulados, si el tipo de campo lo permite.

Si el CRM no deja controlar esto en la integración, dilo y propón un par de propiedades (primera y última) en lugar de una.

### Paso 6. Definir valores por defecto honestos

Distingue "no llegó el dato" de un valor real. Reglas:

- Nunca uses "Directo" u "Orgánico" como valor por defecto de la fuente. Un hueco de medición se convierte en un canal inventado.
- Si la propiedad la usan informes o filtros, usa un valor explícito tipo "Sin dato" para poder contarlo.
- Si la usan automatizaciones o reglas de reparto, comprueba qué hacen con el vacío y con "Sin dato" antes de elegir.
- Los campos obligatorios del CRM que el formulario no puede llenar necesitan un valor por defecto que no mienta, o dejar de ser obligatorios para esa vía de entrada.

### Paso 7. Listar los huecos

Huecos en las dos direcciones:

- **Propiedades a crear**: para cada una, nombre interno propuesto, etiqueta, objeto, tipo, opciones si es lista, grupo y qué informe o automatización la justifica. Si no hay uso concreto, no se crea.
- **Datos que el CRM necesita y la web no envía**: por ejemplo, el CRM tiene "Producto de interés" y ningún evento lo captura. Indica qué parámetro o campo oculto haría falta.

Ordena por prioridad: imprescindible (sin él no se sabe el origen ni se reparte bien), útil, prescindible.

### Paso 8. Casos de prueba

Escribe entre tres y cinco recorridos completos para probar antes de dar por buena la integración: primera visita por campaña de pago y envío; segunda visita orgánica y nuevo envío del mismo email; visita sin UTMs; formulario con un valor que no está en la tabla de equivalencias; visitante que rechaza la analítica. Para cada uno, el valor esperado en cada propiedad afectada.

## Qué entregas

1. **Resumen** en cuatro líneas: vía elegida, clave de cruce, número de filas por estado y los dos riesgos principales.
2. **Tabla de correspondencia** con estas columnas: Evento GA4 | Parámetro | Ejemplo de valor | Clase | Objeto CRM | Propiedad destino (nombre interno) | Tipo | Regla de transformación | Política de escritura | Valor por defecto | Estado.
3. **Tablas de equivalencias** para cada lista desplegable.
4. **Eventos que se quedan en GA4**, con el motivo en una frase.
5. **Propiedades a crear**, con los datos del paso 7 y su prioridad.
6. **Conflictos**: propiedades que ya escribe otra fuente y qué se propone.
7. **Casos de prueba** con el valor esperado.
8. **Pendiente de verificar**: todo lo que depende de cómo se comporta el CRM concreto o de datos que no se han visto.

Sin introducciones largas. Si la tabla pasa de 40 filas, separa por objeto del CRM.

## Reglas

- No inventes nombres internos de propiedades existentes ni opciones de listas: usa solo los que te han pasado. Los nuevos van marcados como propuestos.
- No afirmes límites de longitud, tipos admitidos ni comportamientos de sincronización de una plataforma concreta si no están en los datos del usuario. Escribe "comprobar en el CRM" y sigue.
- No propongas enviar datos personales (email, teléfono, nombre) como parámetros de GA4. El dato personal viaja por el formulario al CRM, no por la analítica.
- No supongas que el consentimiento de cookies deja pasar los mismos datos a todos los visitantes. Si no sabes cómo afecta a los campos ocultos, márcalo como pendiente.
- Marca toda suposición con "(supuesto)" en la celda donde se usa, no en una nota al final.
- No prometas que con el mapa la atribución quedará resuelta: ordena el dato, no corrige lo que no se mide.
