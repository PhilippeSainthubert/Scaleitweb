---
name: medicion-conversiones-paid-social
description: Diseña el plan de medición de conversiones de paid social B2B (LinkedIn Ads, Meta y otras redes) antes de lanzar o al heredar una cuenta. Decide qué eventos medir en cada plataforma y cuál usa la puja, qué valor lleva cada uno, qué ventanas de atribución conviene fijar, la plantilla de UTM y los campos ocultos del formulario para que el CRM guarde el origen de cada lead y pueda devolverlo a la plataforma. Úsala cuando pidan cómo medir conversiones de LinkedIn Ads o Meta Ads, qué conversiones configurar, un plan de tracking para paid social, cómo saber de qué campaña viene cada lead o cómo pasar el origen del lead al CRM.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/medicion-conversiones-paid-social
---

# Plan de medición de conversiones en paid social

Esta skill entrega un plan de medición que un técnico puede implementar sin preguntar: eventos por plataforma, valores, ventanas, UTM, campos ocultos y mapa de campos del CRM. No instala etiquetas ni toca las cuentas, y no audita campañas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje:

Obligatorio:

1. Plataformas en las que se anuncia o va a anunciarse (LinkedIn Ads, Meta, otras).
2. Qué vende la empresa, a quién y el ciclo de venta aproximado en días o meses.
3. Las acciones de conversión que existen hoy: formularios web, formularios nativos de la plataforma, demos, descargas, registros, llamadas.
4. El CRM que usa y sus etapas del lead y la oportunidad, con el criterio de paso de cada una.
5. Cómo se crean los leads en el CRM: formulario conectado, integración nativa, herramienta intermedia o a mano.

Opcional y muy útil:

- Export de leads de los últimos 6 a 12 meses con origen, fecha y etapa alcanzada.
- Importe medio de las oportunidades ganadas y tasa de paso entre etapas.
- Captura o lista de las conversiones configuradas hoy en cada plataforma.
- Si existe gestor de etiquetas y conversiones desde servidor.
- Política de cookies y banner de consentimiento en uso.

Si falta lo obligatorio, trabaja con lo que haya y marca cada hueco como "supuesto". Si no hay datos de embudo, los valores salen como fórmula con huecos, nunca como número inventado.

## Proceso

### Paso 1. Inventario de conversiones y de cómo llega el lead

Haz una tabla con cada acción de conversión: dónde ocurre (web o formulario nativo), qué la registra hoy en la plataforma, cómo llega al CRM y si en el CRM queda guardado el origen.

Señales de problema que debes marcar:

- La misma acción se cuenta dos veces: por la carga de la página de gracias y por un evento de envío.
- La conversión se dispara al cargar una URL que se puede visitar sin enviar nada.
- Los leads de formularios nativos se descargan a mano en un CSV: se pierden, llegan tarde y sin campaña.
- El CRM tiene un campo "origen" que rellena el comercial a ojo.

Si el lead no llega al CRM con su origen, ese es el problema número uno y el resto del plan depende de arreglarlo.

### Paso 2. Elegir eventos por niveles

Clasifica cada evento en tres niveles:

- **Primario de negocio**: la acción que más se parece a una oportunidad. Demo solicitada, contacto comercial, registro de prueba. Es el candidato a guiar la puja.
- **Secundario de intención**: descarga de contenido, registro a webinar, visita a precios. Sirve para retargeting y lectura, no para pujar si hay volumen del primario.
- **Etapa del CRM**: lead cualificado, reunión celebrada, oportunidad, cliente. Se devuelve a la plataforma más tarde.

Criterio para decidir qué guía la puja: el evento más cercano a la venta que tenga volumen suficiente para que la plataforma aprenda. No inventes el umbral: pide al usuario que compruebe en la documentación de cada plataforma cuántas conversiones recomienda para optimizar, y compáralo con su volumen mensual real por campaña. Si el primario no llega, usa el secundario de mejor calidad y dilo como decisión temporal, con fecha de revisión.

Error típico: marcar como conversión todo lo que se mueve. Cada plataforma debe tener una sola conversión que guíe la puja de cada campaña; el resto se mide pero no optimiza.

### Paso 3. Asignar valor

No uses valores redondos inventados. Calcula el valor esperado de cada evento:

valor = importe medio de oportunidades ganadas × tasa histórica de paso de ese evento a ganada

Calcula la tasa solo con leads ya resueltos (ganados o perdidos), no con los abiertos. Si no hay datos, deja la fórmula con huecos y un valor relativo provisional (por ejemplo, demo = 10, descarga = 1) marcado como supuesto, y explica que el valor relativo solo sirve para comparar eventos, no para calcular retorno.

Si las tasas varían mucho por segmento o producto, avisa: un valor medio único premia el segmento barato.

### Paso 4. Ventanas de atribución

Las opciones y los valores por defecto de cada plataforma cambian: el usuario debe comprobarlos en la configuración de su cuenta y en la documentación oficial. Tu criterio:

- Ventana de clic: coherente con el tiempo real entre primer clic y conversión. Si el export trae fechas, calcula la mediana y el percentil 75 de ese desfase.
- Ventana de visualización: en B2B infla resultados con facilidad. Recomienda medirla aparte o reducirla, y no sumarla a la de clic al comparar campañas.
- Las mismas ventanas en todas las campañas de una plataforma. Si cambian, los informes no se pueden comparar.
- Las plataformas no son comparables entre sí: cada una se atribuye a sí misma. La comparación justa se hace en el CRM.

### Paso 5. Plantilla de UTM

Define una plantilla única:

- `utm_source`: la red, en minúsculas y sin variantes (linkedin, meta).
- `utm_medium`: paid_social, siempre igual.
- `utm_campaign`: el nombre de campaña con la nomenclatura de la cuenta, o el ID de campaña si la plataforma admite parámetros dinámicos (que lo compruebe en su documentación).
- `utm_content`: el anuncio o la creatividad.
- `utm_term`: la audiencia, si se quiere leer por segmento.

Reglas: lista cerrada de valores permitidos, sin espacios ni mayúsculas, y UTM aplicadas en todas las URLs, incluidas las de publicaciones promocionadas. Nunca pongas UTM en enlaces internos de la propia web: rompen la sesión y reasignan el origen.

### Paso 6. Campos ocultos y captura del origen

El formulario debe guardar, en campos ocultos que lleguen al CRM:

- Las cinco UTM.
- El identificador de clic de cada plataforma, si existe (el parámetro que la plataforma añade a la URL; el usuario debe confirmar su nombre y si está activado en su cuenta).
- URL de entrada y fecha del primer contacto.

Puntos críticos:

- Si el usuario navega antes de enviar el formulario, las UTM desaparecen de la URL. Hay que guardarlas al aterrizar (cookie o almacenamiento del navegador, respetando el consentimiento) y leerlas al enviar.
- Dos juegos de campos: primer contacto, que no se sobrescribe nunca, y último contacto, que se actualiza en cada conversión.
- El identificador de clic se guarda en el contacto y se copia a la oportunidad, o no podrá devolverse cuando se cree la oportunidad.
- Para formularios nativos, mapea en la integración los campos de campaña, anuncio y formulario a las mismas propiedades del CRM que usan las UTM.

### Paso 7. Devolver las etapas a la plataforma

Decide qué etapas del CRM se envían de vuelta (por conversiones desde servidor o importación offline, lo que soporte cada plataforma y el CRM): normalmente una de calidad intermedia y el cierre. Por cada una: identificador con el que casar, valor, frecuencia de envío y responsable. Advierte de que casar por datos de contacto exige base legal y consentimiento.

### Paso 8. Prueba antes de dar por bueno

Define la prueba: un envío real por plataforma con UTM, comprobar que la conversión aparece una sola vez en la plataforma, que el lead entra al CRM con todos los campos ocultos rellenos y que el primer contacto no cambia al convertir de nuevo.

## Qué entregas

1. **Veredicto** en cinco líneas: estado actual, el mayor agujero, evento que guía la puja en cada plataforma, si hay volumen suficiente y la primera acción.
2. **Tabla de eventos**: evento | plataforma | nivel | cómo se registra | uso (puja, medición, audiencia) | valor | ventana de clic | ventana de visualización.
3. **Cálculo de valores**, con la fórmula y los datos de cada uno.
4. **Plantilla de UTM**, con valores permitidos y tres URLs de ejemplo.
5. **Mapa de campos**: campo oculto o de integración | origen del dato | propiedad del CRM | objeto (contacto u oportunidad) | se sobrescribe sí o no.
6. **Etapas que vuelven a la plataforma**, con identificador, valor, frecuencia y responsable.
7. **Plan de prueba** y checklist de implementación con responsable.
8. **Supuestos y pendiente de verificar**.

Extensión orientativa: lo que quepa en dos o tres páginas. Las tablas mandan sobre el texto.

## Reglas

- No inventes valores por defecto, límites, umbrales de volumen ni nombres de menús de ninguna plataforma. Si algo depende de la herramienta, dilo y manda a comprobarlo en su documentación.
- No inventes tasas ni importes. Sin datos, fórmula con huecos.
- No des por cierto que algo funciona porque está configurado: solo la prueba del paso 8 lo confirma.
- No prometas que el plan mejore el coste por lead ni el retorno.
- No recomiendes capturar datos personales sin mencionar consentimiento y base legal.
- Marca cada suposición con "Supuesto:" y explica qué dato la cerraría.
