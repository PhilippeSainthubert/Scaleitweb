---
name: audiencias-remarketing-ads-b2b
description: Diseña el árbol de audiencias de remarketing de Google Ads para una empresa B2B a partir del mapa de páginas del sitio, las etapas del embudo y las listas de clientes del CRM. Define cada segmento de datos propios con su regla de pertenencia y su duración, decide en qué campañas se usa como segmentación, observación, exclusión o señal, y propone ajustes de puja solo donde la estrategia de puja los aplica. Úsala cuando pidan audiencias de remarketing en Google Ads B2B, montar listas de remarketing, segmentos de datos propios, subir listas de clientes a Google Ads, qué excluir del remarketing o cómo pujar distinto a quien ya visitó la web.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/audiencias-remarketing-ads-b2b
---

# Audiencias y remarketing para B2B

Esta skill entrega el diseño completo de audiencias de remarketing para Google Ads: qué segmentos crear, con qué regla, cuánto dura cada uno, dónde se usan y qué se excluye. No crea las listas en la cuenta ni escribe los anuncios.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Mapa de páginas del sitio: lista de URLs o secciones, idealmente con sus visitas de los últimos 90 días. Basta un export de GA4 o del sitemap.
2. Etapas del embudo comercial tal como las usa el CRM (por ejemplo lead, MQL, oportunidad, cliente, perdida) y cuántos registros hay en cada una.
3. Ciclo de venta medio en días, desde el primer contacto hasta la firma.
4. Campañas activas en Google Ads con su tipo (Búsqueda, Performance Max, Display, Demand Gen, YouTube) y su estrategia de puja.
5. Qué acciones de conversión existen y cuál es la principal.

Opcional y muy útil: listas de audiencias que ya existen en la cuenta con su tamaño, si GA4 está vinculado a Google Ads, y si el sitio tiene área de clientes, página de empleo o blog con mucho tráfico ajeno al negocio.

Si falta el mapa de páginas, trabaja con la estructura típica de una web B2B y marca cada regla como "pendiente de verificar contra las URLs reales". Si falta el ciclo de venta, no inventes duraciones: propón tres escenarios (60, 120 y 180 días) y deja que el usuario elija. Si no hay datos de CRM, el árbol se queda solo con audiencias de sitio y lo dices al principio.

## Proceso

### Paso 1. Clasificar las páginas por intención

Asigna cada URL o sección a uno de estos niveles:

- **Ruido**: empleo, área de clientes, login, soporte, aviso legal. Nunca entra en remarketing; va a exclusión.
- **Descubrimiento**: blog, recursos genéricos, home.
- **Consideración**: páginas de servicio o producto, casos de éxito, sectores, comparativas.
- **Decisión**: precios, integraciones, seguridad, página de demo o contacto sin enviar.
- **Convertido**: página de gracias o evento de envío de formulario.

Error típico: meter todo el blog en una audiencia. Un artículo informacional atrae a estudiantes y a competidores. Solo sube a consideración un artículo cuyo tema sea claramente de compra (comparativas, precios, "cómo elegir"). Si no puedes saberlo por la URL, déjalo en descubrimiento.

Señala las páginas de decisión con muy pocas visitas: generan listas que no llegarán al tamaño mínimo para servir. Esos mínimos los fija Google y cambian; dile al usuario que compruebe el tamaño en la propia cuenta en vez de dar una cifra.

### Paso 2. Cruzar con las etapas del CRM

Las listas de clientes (Customer Match) aportan lo que la web no sabe. Propón, según los datos que haya:

- **Clientes activos**: exclusión en campañas de captación. Solo audiencia activa si hay una oferta real de ampliación.
- **Oportunidades abiertas**: audiencia de apoyo con mensaje de prueba (casos, seguridad, implantación), nunca con el anuncio genérico de "pide una demo".
- **Perdidas hace más de un trimestre**: reactivación con mensaje de novedad, si el motivo de pérdida no fue de encaje.
- **Leads descartados por no encajar**: exclusión siempre.

Comprueba antes dos cosas y escríbelas en el entregable: que los contactos dieron el consentimiento necesario para este uso, y que los emails son mayoritariamente corporativos. Con correos de empresa la tasa de coincidencia suele ser baja, así que avisa de que una lista de cientos de registros puede quedarse inservible. Si la lista es pequeña, propón usarla solo como exclusión, que es donde más rinde.

### Paso 3. Fijar duración y recencia

Cada segmento tiene una duración de pertenencia, y debe salir del ciclo de venta, no del valor por defecto:

- Descubrimiento: corta, como mucho la mitad del ciclo de venta. Si no ha vuelto, no estaba comprando.
- Consideración: igual al ciclo de venta.
- Decisión: dos tramos, una ventana corta (7 a 14 días) para pujar más fuerte y otra igual al ciclo para mantener presencia.
- Convertidos: exclusión durante al menos el ciclo de venta, para no pagar clics de quien ya habla con ventas.

Son criterios de trabajo, no reglas de la plataforma. La duración máxima permitida la marca Google; si el ciclo la supera, dilo y usa la máxima.

Construye las ventanas cortas como subconjuntos excluyentes (visitó precios en los últimos 14 días, y en el segmento largo, visitó precios en 15 a N días excluyendo el corto). Si se solapan, los datos de cada tramo se mezclan y no se pueden comparar.

### Paso 4. Decidir el uso en cada campaña

Para cada par segmento y campaña, elige un solo papel:

- **Segmentación**: la campaña solo llega a esa audiencia. Para Display, Demand Gen o YouTube de remarketing.
- **Observación**: la campaña llega a todo el mundo y la audiencia solo se mide. Por defecto en Búsqueda.
- **Exclusión**: ruido, clientes, descartados y convertidos recientes.
- **Señal**: en Performance Max la audiencia orienta, no limita. No prometas que PMax "hará remarketing"; puede servir a cualquiera.

Regla de criterio: en Búsqueda B2B no conviene limitar a remarketing salvo que exista una campaña separada con keywords más amplias que solo tendrían sentido para quien ya conoce la marca. En ese caso, propón esa campaña aparte y di por qué.

### Paso 5. Ajustes de puja, solo donde funcionan

Mira la estrategia de puja de cada campaña antes de proponer nada. Con estrategias automáticas de Smart Bidding, los ajustes de puja por audiencia en general no se aplican: la plataforma ya usa esas señales. Indica al usuario que lo confirme en la documentación de Google para su tipo de campaña. Para esas campañas, la palanca es la estructura (campaña aparte, exclusión) o el valor de conversión, no un porcentaje.

Con puja manual, propón ajustes solo para segmentos que tengan datos suficientes. Criterio de trabajo: al menos 100 clics y alguna conversión en observación en los últimos 90 días. Calcula el ajuste como la relación entre la tasa de conversión del segmento y la de la campaña, recórtalo a la mitad para el primer paso y no superes un ajuste de +50% sin otra revisión. Sin datos, el ajuste es 0% y el segmento se queda en observación para acumular señal.

### Paso 6. Revisar huecos y conflictos

Antes de entregar, busca:

- Segmentos que se solapan sin exclusión entre ellos.
- Audiencias activas sin exclusión de clientes.
- Remarketing de Display sin límite de frecuencia: propón uno y que el usuario lo ajuste.
- Más segmentos de los que el presupuesto puede alimentar. Si una campaña de remarketing no va a recibir impresiones suficientes, fusiona tramos.

## Qué entregas

1. **Resumen** en cinco líneas: número de segmentos, cuáles son de exclusión, la decisión principal y el mayor riesgo.
2. **Árbol de audiencias**, tabla con columnas: Segmento | Nivel | Fuente (etiqueta del sitio, GA4, lista de clientes) | Regla de pertenencia | Duración | Exclusiones internas | Tamaño conocido o "pendiente".
3. **Matriz de uso**: filas son segmentos, columnas son campañas, y en cada celda segmentación, observación, exclusión, señal o vacío.
4. **Ajustes de puja**: Campaña | Estrategia de puja | Segmento | Datos actuales | Ajuste propuesto o "no aplica" | Motivo.
5. **Listas de clientes**: qué etapa sube cada lista, con qué frecuencia se actualiza y qué comprobar de consentimiento.
6. **Orden de implementación**, de 5 a 8 pasos, empezando por las exclusiones.
7. **Pendiente de verificar**: todo lo que depende de la cuenta, del tamaño real de listas o de la documentación de la plataforma.

## Reglas

- No inventes tamaños de audiencia, tasas de coincidencia ni tasas de conversión. Si no están en los datos, escribe "pendiente".
- No cites mínimos, máximos ni nombres de menús de Google Ads como ciertos. Remite a la documentación oficial y pide que el usuario lo compruebe.
- No propongas ajustes de puja que la estrategia de la campaña no aplica.
- No prometas que el remarketing mejore el coste por lead. Es una hipótesis que se mide en observación.
- No propongas subir datos personales sin mencionar el consentimiento.
- Marca cada suposición con "(supuesto)" y explica en una frase de dónde sale.
