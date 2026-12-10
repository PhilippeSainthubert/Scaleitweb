---
name: diccionario-datos-crm
description: Documenta los campos de un CRM B2B (HubSpot, Salesforce, Pipedrive u otro) a partir de los objetos y propiedades que están en uso. Para cada propiedad fija la definición, quién la rellena, en qué momento, los valores permitidos, la fuente de verdad y quién puede editarla, y entrega las reglas de gobierno y los campos obligatorios por etapa del pipeline y por estado del lead. Úsala cuando pidan un diccionario de datos del CRM, documentar los campos del CRM, definir qué significa cada propiedad, quién puede tocar qué campo, poner orden en el CRM, qué campos son obligatorios en cada etapa o preparar el manual de datos para ventas y marketing.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/diccionario-datos-crm
---

# Diccionario de datos y gobierno del CRM

Esta skill entrega el diccionario de datos del CRM, una ficha por propiedad en uso, más las reglas de gobierno y los campos obligatorios por etapa. No limpia ni borra propiedades, no rediseña las etapas del pipeline y no configura nada en la herramienta: documenta lo que hay y fija cómo se usa.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio:

1. Export de propiedades de los objetos que se usan (contactos, empresas, oportunidades y los que haya): nombre interno, etiqueta, tipo de campo, opciones de las listas y, si el export lo trae, grupo, descripción y quién lo creó.
2. Las etapas del pipeline y los estados del lead tal como están hoy, con su criterio de paso si existe.
3. Qué roles trabajan en el CRM (SDR, comerciales, marketing, customer success, RevOps, dirección) y qué hace cada uno.
4. Qué integraciones escriben en el CRM: formularios web, herramienta de email, facturación, enriquecimiento, anuncios.

Opcional y muy útil:

- Porcentaje de relleno por campo.
- Documentación interna que ya exista, aunque esté desfasada.
- Lista de informes y automatizaciones que leen cada campo.
- Permisos actuales por rol, si se pueden exportar.

Sin el punto 1 no hay diccionario: pídelo. Si faltan los puntos 2 a 4, trabaja igual y marca como "Supuesto" cada celda que dependa de ellos.

## Proceso

### Paso 1. Delimitar qué se documenta

Separa las propiedades en tres grupos:

- **En uso**: tienen relleno apreciable, aparecen en algún informe, vista, automatización o formulario, o alguien las rellena hoy. Se documentan enteras.
- **De sistema**: las crea y mantiene la herramienta (fechas de creación, identificadores, propietario por defecto, campos calculados por la plataforma). Se listan con una línea, sin ficha completa: nadie las edita a mano.
- **Dudosas**: sin relleno y sin uso conocido. No se documentan; se mandan a una lista aparte para una limpieza posterior. Documentar un campo muerto le da una legitimidad que no tiene.

Error típico: documentar los cuatrocientos campos del export. Un diccionario que nadie termina de leer no gobierna nada. Si las propiedades en uso pasan de 150, propón empezar por oportunidades y contactos y deja el resto para una segunda vuelta.

### Paso 2. Definición de cada propiedad

Escribe la definición en una o dos frases que respondan: qué representa este dato en el negocio y qué no representa. Reglas:

- Nada de repetir la etiqueta. "Fecha de cierre: la fecha de cierre" no define nada. "Fecha en la que el comercial espera la firma; se actualiza cuando cambia la previsión" sí.
- Si es una cifra: unidad, moneda, con o sin impuestos, y si es anual, mensual o total del contrato.
- Si es una fecha: qué evento la fija.
- Si la etiqueta y el uso real no coinciden (un "Sector" que guarda el canal de entrada), documenta el uso real y apúntalo en conflictos.

Si no puedes deducir el significado por el nombre, las opciones ni la documentación, escribe "Por confirmar" y formula la pregunta concreta para el usuario.

### Paso 3. Quién, cuándo y desde dónde

Para cada propiedad en uso, fija:

- **Fuente**: manual, formulario, integración (cuál), automatización o cálculo.
- **Responsable de rellenarlo**: un rol, no "todos". Si dos roles lo rellenan, uno es el responsable y el otro solo puede corregir.
- **Momento**: el evento que obliga a rellenarlo (al crear el registro, al pasar a una etapa, tras la primera reunión, al cerrar).
- **Fuente de verdad**: si el dato existe en otra herramienta (facturación, producto), cuál manda. Un campo que escriben a la vez una integración y una persona acaba con el valor de quien escribió el último.

Señal de alarma: campos críticos para el forecast (importe, fecha de cierre, etapa) sin un responsable único. Colócalos al principio de los pendientes.

### Paso 4. Valores permitidos y formato

- **Listas desplegables**: copia las opciones exactas del export. Marca las que se solapan ("Pyme" y "PYME") y un "Otro" muy usado, que suele esconder una categoría que falta. No borres opciones: propón la lista depurada aparte.
- **Texto libre**: si el campo se usa para segmentar o en informes, casi siempre debería ser una lista. Dilo.
- **Números y fechas**: rango razonable y formato.
- **Obligatoriedad**: si puede quedar vacío y qué significa que esté vacío (no aplica, no se sabe o no se ha preguntado son cosas distintas).

### Paso 5. Permisos de edición

Clasifica cada propiedad en uno de estos niveles:

- **Bloqueado**: solo integración o sistema. Nadie lo edita a mano.
- **Restringido**: solo RevOps o el administrador. Típico de campos que alimentan informes de dirección, atribución o comisiones.
- **Responsable**: lo edita el rol responsable; otros pueden verlo.
- **Abierto**: cualquier usuario con acceso al registro.

Criterio: cuanto más pesa un campo en el forecast, la atribución o las comisiones, más cerrado. El comercial que recibe un lead no debería poder cambiar su origen. Los permisos por campo dependen de la herramienta y del plan: que el usuario lo compruebe. Si no se puede bloquear, la regla se aplica por proceso y revisión.

### Paso 6. Campos obligatorios por etapa

Con las etapas actuales, construye una matriz: filas son etapas o estados, columnas son los campos que deben estar rellenos para salir de esa etapa. Reglas:

- Cada campo obligatorio tiene que servir a una decisión o a un informe de esa etapa. Si no sabes cuál, no lo hagas obligatorio.
- Los obligatorios se acumulan: lo que se exigió en una etapa sigue exigido en las siguientes.
- Pocos por etapa. Si una etapa exige más de cinco o seis campos nuevos, los comerciales rellenarán cualquier cosa para avanzar. Prioriza.
- Al cerrar perdida, el motivo de pérdida es obligatorio y sale de una lista, no de texto libre.

Si las etapas no tienen criterio de salida claro, no lo inventes: documenta los obligatorios con lo que hay y recomienda revisar las etapas como trabajo aparte.

### Paso 7. Reglas de gobierno

Redacta entre seis y diez reglas operativas, cada una con responsable. Como mínimo:

- Quién puede crear propiedades nuevas y qué debe aportar (definición, responsable, valores, uso previsto).
- Convención de nombres internos y etiquetas.
- Cómo se cambia una lista de opciones sin romper informes ni automatizaciones.
- Cada cuánto se revisa el diccionario y quién lo hace.
- Qué pasa con un campo que lleva un tiempo sin uso.
- Dónde vive el diccionario y que es la versión válida.

## Qué entregas

1. **Resumen** en cinco líneas: objetos documentados, número de propiedades por grupo (en uso, sistema, dudosas) y los tres riesgos principales.
2. **Diccionario**, una tabla por objeto, con estas columnas: Nombre interno | Etiqueta | Tipo | Definición | Fuente | Responsable | Momento | Valores permitidos | Fuente de verdad | Permiso de edición | Estado (Confirmado, Supuesto, Por confirmar).
3. **Propiedades de sistema**: lista de una línea cada una.
4. **Matriz de obligatorios por etapa**: etapa o estado | campos obligatorios para salir | para qué se usan.
5. **Reglas de gobierno**, numeradas, con responsable.
6. **Conflictos y listas a depurar**: campos con uso distinto a su etiqueta, opciones solapadas, campos con varios responsables.
7. **Pendientes**: preguntas concretas al usuario, empezando por las que afectan al forecast.
8. **Fuera de alcance**: las propiedades dudosas, para una limpieza posterior.

Entrega las tablas en formato que se pueda pegar en una hoja de cálculo.

## Reglas

- No inventes definiciones. Lo que no sale del export, de la documentación o de lo que dijo el usuario va como "Supuesto" o "Por confirmar".
- No inventes opciones de lista ni completes listas que vienen cortadas.
- No afirmes qué permite configurar una herramienta concreta ni nombres menús: di qué hay que comprobar.
- No recomiendes borrar ni renombrar campos en este trabajo; anótalo en conflictos o fuera de alcance.
- No asignes responsables a personas con nombre si el usuario no los dio; usa roles.
- No presentes el diccionario como terminado si hay pendientes que afectan a importe, fecha de cierre, etapa u origen.
