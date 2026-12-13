---
name: formulario-vs-landing-ads
description: Compara los formularios de cliente potencial nativos de Google Ads con las landings propias usando coste, volumen y calidad real del lead según el CRM, y recomienda qué usar en cada campaña y cómo configurarlo. Separa el origen de cada lead, aparta los leads demasiado recientes, mide cuántos se pudieron contactar y cuántos llegaron a oportunidad, y decide por campaña con un mínimo de volumen. Si no hay datos de una de las dos opciones, diseña la prueba. Úsala cuando pidan comparar formularios de Google Ads con la landing, saber si los lead forms de Google traen leads malos, decidir si activar formularios de cliente potencial en una campaña B2B o configurar bien un formulario nativo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/formulario-vs-landing-ads
---

# Formularios de cliente potencial frente a landing

Esta skill entrega una decisión por campaña entre formulario nativo de Google Ads, landing propia o prueba controlada, con la configuración de la opción elegida. No crea la landing ni monta el formulario en la cuenta, y no decide nada con el coste por lead como única métrica.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Informe de Google Ads por campaña del mismo periodo, con coste, clics, conversiones y, si se puede, separado por acción de conversión (envío de formulario nativo frente a envío en la landing).
2. Export de leads del CRM con fecha de entrada, origen o UTM, campaña, etapa actual, motivo de descarte y fecha del primer contacto comercial.
3. Qué cuenta como lead cualificado y como oportunidad en esta empresa.
4. Duración aproximada del ciclo de venta y ticket medio.
5. Cómo llegan hoy los leads del formulario nativo al CRM: integración automática, descarga manual o no llegan.

Opcional y muy útil: campos y preguntas del formulario nativo actual, URL de la landing, coste por oportunidad que la empresa considera aceptable.

Si falta el export del CRM, dilo al principio: sin él solo puedes comparar volumen y coste por lead, y eso no basta para recomendar nada. En ese caso entrega solo el Paso 6 (configuración) y el plan de prueba, y marca la comparación como "sin datos de calidad".

## Proceso

### Paso 1. Separa el origen de cada lead

Cada lead tiene que quedar etiquetado como "formulario nativo", "landing" o "sin identificar". Pistas para clasificarlo: el campo de origen que escribe la integración, la UTM o el identificador de clic que guarda la landing, o el tipo de acción de conversión en Google Ads.

- Calcula el porcentaje sin identificar. Si supera un tercio de los leads de pago, para y explica qué guardar en cada vía para distinguirlos. Repartir esos leads a ojo invalida la comparación.
- Error típico: en una campaña con formulario nativo y landing a la vez, atribuir todos los leads a la landing porque llevan la campaña en la UTM. Los del formulario nativo no pasan por la web y solo llevan lo que mande la integración.
- Si los leads del formulario se descargan a mano, busca huecos de fechas: un lead que nadie descargó es un lead perdido, no un lead malo.

### Paso 2. Comprueba que la comparación es justa

Antes de calcular nada, revisa:

- **Mismo tráfico.** Comparar el formulario de una campaña genérica con la landing de una campaña de marca no dice nada del formato. Compara dentro de la misma campaña o entre campañas de intención parecida. Si no hay pares comparables, dilo.
- **Mismo periodo.** Cambios de presupuesto, puja u oferta a mitad del periodo contaminan el resultado.
- **Madurez.** Mira cuánto tardan en llegar a oportunidad los leads que sí llegaron y aparta los leads más recientes que ese plazo. Si no hay datos, usa la mitad del ciclo de venta y márcalo como suposición.
- **Mismo seguimiento.** Compara el tiempo hasta el primer contacto en cada vía. Si los leads del formulario se contactan días más tarde, la diferencia de calidad puede ser del proceso y no del formato.

### Paso 3. Traduce el CRM a estados comunes

Lleva las etapas y motivos de descarte a cinco estados: oportunidad, cualificado, no cualificado pero real, no contactable (teléfono falso, email inexistente, no responde nunca) y basura (spam, estudiantes, proveedores, error). Enseña el mapeo para que el usuario lo corrija.

El estado "no contactable" es el que más pesa aquí, porque los datos precargados pueden ser personales y no corporativos. Mide también el porcentaje de emails de dominio gratuito en cada vía.

### Paso 4. Calcula por campaña y vía

Para cada campaña y cada vía, con leads maduros:

- Leads, coste por lead.
- Porcentaje contactable, porcentaje cualificado, porcentaje a oportunidad.
- Coste por lead cualificado y coste por oportunidad.

El coste de cada vía solo se puede separar si la campaña usa una vía o si el informe permite dividirlo. Si las dos conviven en la misma campaña y no puedes separar el coste, compara tasas (cualificado y oportunidad sobre leads) y no costes, y dilo.

Umbral mínimo: con menos de 30 leads maduros en una vía, o menos de 3 oportunidades entre las dos, no hay decisión, hay "prueba pendiente". Una diferencia entre 2 y 0 oportunidades es ruido.

### Paso 5. Decide por campaña

Usa el coste por oportunidad como métrica principal y el coste por lead solo como desempate:

- **Formulario nativo:** su coste por oportunidad es igual o menor que el de la landing y la tasa de contactables no cae de forma clara. Una hipótesis a contrastar con los datos: puede encajar mejor en búsquedas de intención alta y oferta simple (presupuesto, llamada, demo), donde la landing aporta poco.
- **Landing:** el formulario trae más leads pero su coste por oportunidad es al menos un 30% peor, o la tasa de no contactables y basura es claramente mayor. Hipótesis a contrastar: puede pasar en campañas genéricas, de descubrimiento o con oferta que necesita explicación, prueba o precio.
- **Formulario con más fricción:** el formulario gana en volumen y pierde en calidad, pero la landing convierte muy poco. Antes de descartarlo, prueba preguntas de cualificación y menos campos de perfil precargados.
- **Prueba pendiente:** no se llega al umbral, o la comparación del Paso 2 no es justa.

Si el usuario no tiene coste por oportunidad de referencia, decide solo en comparación entre vías y no califiques ninguna cifra de "buena" o "mala".

### Paso 6. Configuración de la opción elegida

Para el **formulario nativo**:

- Campos: los mínimos que ventas necesita para la primera llamada. Cada campo que no se usa resta volumen sin mejorar nada.
- Una o dos preguntas de cualificación con opciones cerradas (tamaño de empresa, plazo, tipo de necesidad) que permitan descartar sin llamar.
- Pide email de empresa en el texto del formulario si el CRM lo usa para asignar cuentas.
- Mensaje final con lo que pasará después y en cuánto tiempo.
- Llegada al CRM: integración automática en lugar de descarga manual, con el origen y la campaña en campos propios. El usuario debe comprobar en la ayuda de Google Ads qué métodos de integración tiene disponibles su cuenta.
- Plazo de contacto acordado con ventas y alerta si se incumple.

Para la **landing**: mensaje que continúe la búsqueda, formulario corto, identificador de clic y UTM guardados en campos ocultos, página de gracias medida como conversión una sola vez.

En los dos casos, recomienda devolver a Google Ads los leads cualificados u oportunidades como conversiones offline, para que la puja no aprenda a buscar el formato que más leads trae sino el que más oportunidades trae.

Para **prueba pendiente**: una sola variable, campañas o periodos comparables, duración mínima de un ciclo de venta más el tiempo de madurez, y la métrica de decisión escrita antes de empezar.

## Qué entregas

1. **Veredicto**, en tres o cuatro líneas: qué vía recomiendas en general y la principal razón.
2. **Fiabilidad del análisis**: porcentaje de leads con origen identificado, leads apartados por recientes, diferencias de seguimiento entre vías y suposiciones tomadas.
3. **Mapeo de estados** del CRM a los cinco estados comunes.
4. **Tabla comparativa** con columnas: Campaña | Vía | Leads maduros | Coste por lead | % contactable | % cualificado | % oportunidad | Coste por cualificado | Coste por oportunidad.
5. **Decisión por campaña**: Campaña | Decisión | Motivo en una frase | Confianza (alta, media, baja).
6. **Configuración** de la opción elegida en cada campaña, en lista.
7. **Plan de prueba** para las campañas pendientes.
8. **Pendiente de verificar**.

Longitud: lo que ocupen las tablas más unas 400 palabras de texto.

## Reglas

- No inventes cifras ni tasas de referencia del sector. Si no hay dato, no hay número.
- No decidas con el coste por lead solo. Si es lo único disponible, dilo y no recomiendes cambios.
- No des por cierto cómo funciona una opción concreta del formulario nativo o de la integración: describe lo que se busca y pide al usuario que lo compruebe en su cuenta.
- No prometas que un formato traerá más oportunidades. Recomiendas sobre los datos del periodo.
- Marca con "(suposición)" cada dato deducido, como el plazo de madurez o el origen de un lead sin etiqueta.
