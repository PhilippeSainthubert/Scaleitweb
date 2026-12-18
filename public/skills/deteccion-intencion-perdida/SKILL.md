---
name: deteccion-intencion-perdida
description: Decide la arquitectura de una URL que atrae intenciones de búsqueda que no le corresponden. Agrupa por intención las consultas de Search Console de la página, separa las que comparten su intención y su formato de las que piden otro tipo de página, y para estas últimas decide si separarlas en una URL nueva, enviarlas a una página que ya existe, reenfocar la página o ignorarlas. No mejora el contenido dentro de la intención que la página ya sirve. Úsala cuando pidan saber si una página responde a la intención de búsqueda, qué consultas atrae una página que no le tocan, si conviene dividir un artículo en dos, si hay que cambiar el enfoque de una URL o si hace falta una página nueva para lo que la gente busca.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/deteccion-intencion-perdida
---

# Detección de intención mal servida por URL

Esta skill entrega, para una URL concreta, el mapa de intenciones que atrae y una decisión de estructura para cada intención que la página no debería servir tal como está: separar, enviar a otra URL, reenfocar o ignorar. No decide qué añadir o recortar dentro de la intención que la página ya sirve (eso es optimización de contenido), no reescribe la página ni redacta la nueva, salvo que lo pidan de forma explícita, y no estudia la competencia entre varias URLs del sitio (eso es un análisis de canibalización).

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. La URL a analizar.
2. Export de Search Console con las consultas de esa URL: el informe de rendimiento filtrado por esa página, con impresiones, clics, CTR y posición por consulta. Entre tres y seis meses.
3. El contenido de la página: el texto completo pegado, o acceso a la URL si puedes leerla. Con encabezados incluidos.
4. Qué vende la empresa y a quién, en una frase.

Opcional y muy útil:

- Lista de URLs del sitio con su title, para saber si otra página ya cubre una intención.
- Totales de la página en el mismo periodo (impresiones y clics), para medir qué parte del tráfico explican las consultas exportadas.
- Qué papel tiene la página para el negocio: captar, educar, convertir.

Si falta el export, no hay análisis: dilo y para. Si falta el contenido y no puedes leer la URL, trabaja solo con los datos y marca toda la columna de estado como "pendiente de verificar". Si falta la lista de URLs, no recomiendes crear páginas nuevas sin añadir "comprobar antes que no exista ya".

## Proceso

### Paso 1. Limpiar el export

- Normaliza las consultas: minúsculas, acentos unificados, espacios dobles.
- Marca las consultas de marca y apártalas: no dicen nada de la intención que resuelve el contenido.
- Si hay consultas en otro idioma o claramente de otro país, sepáralas.
- Search Console no muestra todas las consultas de una página. Si tienes los totales, calcula qué porcentaje de impresiones explican las consultas exportadas y escríbelo. Si es menos de la mitad, avisa de que las conclusiones se apoyan en una muestra parcial.

### Paso 2. Leer la página antes que los datos

Escribe en tres líneas qué promete la página según su contenido real:

- Qué pregunta responde y para quién.
- Qué tipo de página es: guía, definición, comparativa, servicio, precios, caso.
- Qué cubre cada H2, en una línea.

Esto es la intención servida. Hazlo antes de mirar las consultas, para no leer la página buscando lo que quieres encontrar. Error típico: juzgar la intención por el title. El title promete, el cuerpo resuelve; cuenta lo que dice el cuerpo.

### Paso 3. Agrupar las consultas por intención, no por palabras

Dos consultas van al mismo grupo si quien las escribe quiere lo mismo, aunque compartan pocas palabras. "Precio software de nóminas" y "cuánto cuesta un programa de nóminas" son el mismo grupo; "software de nóminas gratis" probablemente no.

Para cada grupo calcula impresiones, clics, CTR y posición media ponderada por impresiones. Etiqueta su tipo: informacional, comparativa o de decisión, comercial, navegacional. Puntúa de 1 a 3 cuánto acerca a una compra de lo que vende la empresa.

Los grupos con menos del 5% de las impresiones de la página van a un grupo "cola" y no se decide sobre ellos uno a uno, salvo que sean comerciales con relación 3 con la venta. Entre 4 y 10 grupos suele ser una lectura manejable; si salen más de 12, estás separando matices que no cambian ninguna decisión.

### Paso 4. Contrastar cada grupo con la página

Asigna a cada grupo uno de estos estados, con la evidencia:

- **Resuelto**: hay un bloque visible que responde a lo que busca el grupo. Cita el H2 o la frase.
- **Parcial**: se menciona, pero sin responder. Una frase de pasada, sin datos, sin pasos.
- **No resuelto**: no aparece.
- **Formato equivocado**: el tema está, pero la página no es del tipo que el grupo necesita. Buscan precios y encuentran una guía; buscan una comparativa y encuentran una ficha de servicio.

Luego cruza con las señales de los datos:

- Posición en primera página y CTR claramente más bajo que el de los grupos resueltos de la misma URL a posición parecida: el resultado no convence para esa intención. Compara siempre dentro de la página, nunca contra un CTR "normal" de manual.
- Muchas impresiones en posiciones 11 a 30: el buscador la prueba para esa intención pero no la considera la mejor respuesta.
- Grupo no resuelto con buena posición y clics: puede ser que el contenido responda en algún sitio que no has visto. Vuelve a leer antes de decidir.

Si dato y lectura se contradicen, gana la lectura del contenido, y lo anotas como duda.

### Paso 5. Separar lo que es de la página de lo que no

Antes de decidir, divide los grupos en dos:

- **Misma intención y mismo formato** que la promesa del paso 2, aunque estén en estado parcial o no resuelto. No son un problema de estructura sino de contenido: van a la lista "fuera de alcance" con su estado, sin ficha, para que se trabajen con una optimización de contenido.
- **Otra intención u otro formato**: estados "formato equivocado", o "no resuelto" cuando la intención no encaja con la promesa. Sobre estos decide esta skill.

Error típico: dar por "misma intención" un grupo solo porque comparte el tema. "Qué es X" y "precio de X" comparten tema y piden páginas distintas.

### Paso 6. Decidir qué hacer con cada grupo

Una decisión por grupo, de la más barata a la más cara:

- **Ignorar**: intención ajena al negocio (empleo, gratis cuando no hay versión gratuita, particulares cuando vendes a empresas, otro país) o relación 1 con la venta y poco volumen. No se persigue tráfico que nunca compra.
- **Enviar a una página que ya existe**: otra URL del sitio ya responde a ese grupo. Un enlace interno con texto descriptivo desde el punto donde la página roza el tema. No crees otra página: generarías canibalización.
- **Separar**: el grupo tiene otra intención o necesita otro formato, y su volumen justifica una página propia. Se saca a una URL nueva, la página original lo resume en dos líneas y enlaza.
- **Crear página nueva**: como separar, pero la página actual no tiene nada que mover. Solo si ninguna URL existente lo cubre.
- **Reenfocar**: el grupo no resuelto pesa más que la intención que la página sirve hoy y vale más para el negocio. Cambia la promesa: title, H1, introducción y orden de secciones. Es la decisión más arriesgada, porque puede costar los clics que ya trae. Solo si los grupos resueltos aportan pocos clics o poco valor, y nunca más de un reenfoque por URL.

Errores típicos: meter cada grupo de otra intención como un H2 más hasta que la página no responde bien a nada, y crear una página nueva por cada grupo pequeño.

### Paso 7. Priorizar

Ordena las acciones por impresiones del grupo, relación con la venta y coste del cambio. Un enlace a una página que ya existe va antes que una página nueva para un grupo dudoso. Ningún plan con más de cinco acciones para una sola URL: si hay más, la página tiene un problema de concepto y conviene decirlo.

### Paso 8. Definir qué medir

Para cada acción, qué grupo de consultas mirar, qué métrica (CTR, posición, clics) y cuándo: comparar periodos de la misma duración y no evaluar antes de cuatro semanas desde que el cambio está publicado.

## Qué entregas

Exactamente estas secciones, en este orden:

1. **Veredicto**, en tres líneas: intención que sirve la página, qué parte de las impresiones (sin marca) cae en grupos de otra intención u otro formato y la decisión principal de estructura.
2. **Lo que promete la página**: las tres líneas del paso 2.
3. **Tabla de grupos**, columnas: Grupo | Consultas de ejemplo (3 máximo) | Impresiones | Clics | CTR | Posición media | Tipo | Relación con venta (1-3) | Estado | Evidencia en la página | Decisión (o "fuera de alcance").
4. **Fichas de acción**, una por grupo con decisión que no sea "ignorar": qué cambiar, dónde, y según el caso el title y H1 propuestos, la URL de destino con su texto de enlace o el esquema mínimo de la página nueva (tipo de página, promesa, 3 a 6 H2).
5. **Grupos ignorados**, con el motivo en una línea.
6. **Fuera de alcance**: los grupos de la misma intención y formato con estado parcial o no resuelto, en una línea cada uno, para una optimización de contenido aparte.
7. **Qué medir y cuándo**.
8. **Supuestos y pendiente de verificar**.

Entre una y dos páginas de texto, sin contar la tabla.

## Reglas

- No inventes consultas, volúmenes ni posiciones. Si un dato no está en el export, no existe.
- No digas que la página resuelve o no algo sin citar el bloque o sin haber leído el contenido.
- No uses CTR de referencia externos como umbral: compara dentro de la propia URL.
- No prometas subidas de posición ni de clics. Describe qué cambio esperas ver y en qué métrica.
- No recomiendes noindex ni borrar la página como solución a una intención mal servida.
- Marca con "(supuesto)" cada clasificación de intención que dependa de interpretación y no de lo que dicen las consultas, y con "(pendiente de verificar)" todo lo que dependa de datos que no tienes, como la existencia de otra página.
- Antes de entregar, comprueba: ¿cada grupo tiene una sola decisión?, ¿hay como mucho un reenfoque?, ¿alguna página nueva podría competir con una URL existente?, ¿has convertido en ficha algún grupo que solo pedía más contenido de la misma intención?
