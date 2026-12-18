---
name: reactivar-landing-que-no-convierte
description: Diagnostica una landing B2B que recibe visitas pero no genera leads. Comprueba primero que el cero es real y no un fallo de medición, calcula si el volumen da para esperar algún lead, y después cruza fuente de tráfico, intención de búsqueda y contenido de la página para decidir si el problema es el tráfico, la página o los dos. Devuelve un veredicto con evidencia y las acciones en orden. Úsala cuando digan "mi landing tiene visitas pero no convierte", "la página recibe tráfico y no entra ningún lead", "nadie rellena el formulario", "tengo clics de campaña y cero conversiones" o pidan saber si fallan los anuncios o la página.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/reactivar-landing-que-no-convierte
---

# Diagnóstico de landing con tráfico y cero leads

Esta skill entrega un veredicto razonado sobre por qué una landing con tráfico no genera leads: problema de medición, de tráfico, de página o de volumen insuficiente. No rediseña la página ni escribe el copy nuevo, salvo que lo pidan después.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. URL de la landing y qué le pide al visitante (demo, presupuesto, descarga, llamada).
2. Qué vende la empresa y a quién, en una frase.
3. Export de la analítica web de esa URL de los últimos 60 a 90 días: sesiones por fuente/medio y campaña, dispositivo y país, con sesiones con interacción o tiempo medio, y la conversión que debería contar los leads.
4. Cuántos leads han llegado al CRM o al buzón desde esa página en el mismo periodo, aunque sea cero.

Opcional y muy útil:

- Consultas de Search Console filtradas por esa URL (clics, impresiones, posición).
- Informe de términos de búsqueda y anuncios de las campañas que llevan a la página.
- Captura o texto completo de la página, en escritorio y en móvil.
- Tasa de conversión de otras landings del mismo sitio, para tener una referencia propia.

Si falta el export de analítica, no hay diagnóstico: dilo y para. Si faltan Search Console o el informe de campañas, trabaja con lo demás y marca la intención de ese canal como "pendiente de verificar".

## Proceso

### Paso 1. Comprueba que el cero es real

Antes de culpar a nadie, descarta que los leads existan y no se estén viendo. Revisa:

- Si el evento de conversión de la analítica está asociado a esa URL o se dispara en otra página (una página de gracias compartida, un formulario incrustado de un tercero que no envía el evento).
- Si los leads entran por otra vía desde la página: email visible, teléfono, chat, agenda externa. Esos contactos no aparecen como envío de formulario.
- Si el formulario envía de verdad. Pide al usuario un envío de prueba en móvil y en escritorio y que confirme que llega al CRM o al buzón.
- Si en el CRM los leads llegan con otra fuente asignada y por eso nadie los asocia a la landing.

Si el envío de prueba falla o el lead no llega, ese es el diagnóstico. Para aquí y entrégalo: no tiene sentido analizar tráfico sobre un formulario roto.

### Paso 2. Calcula si el volumen permite esperar leads

Cero leads con 80 sesiones no es una anomalía. Calcula los leads esperados: sesiones del periodo por una tasa de referencia. La referencia sale de las otras landings del propio sitio. Si el usuario no la tiene, no inventes una media del sector: pídela o presenta el cálculo con dos o tres tasas como escenario y dilo.

- Si los leads esperados son menos de 3, el cero puede ser azar. Dilo en el veredicto, sigue con el análisis cualitativo y no prometas que un cambio se notará pronto.
- Si son 3 o más, el cero ya es una señal: con 3 esperados, no ver ninguno pasa en torno a una de cada veinte veces por pura casualidad.

### Paso 3. Descompón el tráfico por fuente

Monta la tabla por fuente/medio y campaña. Para cada fila mira:

- Peso sobre el total de sesiones. Si una fuente supera el 60%, el diagnóstico depende casi entero de ella: empieza por ahí.
- Sesiones con interacción o tiempo medio. Rebote casi total con tiempos de pocos segundos apunta a clics accidentales, ubicaciones de baja calidad o bots.
- País e idioma frente al mercado del cliente. Tráfico de países donde no se vende no es un problema de página.
- Picos de un día con referentes desconocidos: probable spam o bots. Sepáralos antes de calcular nada.

Error típico: mirar el total, que entierra una fuente buena bajo otra que trae casi todo el ruido.

### Paso 4. Clasifica la intención de cada fuente

Para orgánico, usa las consultas de Search Console de esa URL. Para búsqueda de pago, los términos de búsqueda. Para social, display o email, la promesa del anuncio o del mensaje que llevó al clic. Clasifica cada consulta o anuncio en:

- Compra: busca proveedor, precio, servicio, demo, alternativa a un competidor.
- Investigación: quiere entender un problema o un concepto ("qué es", "cómo", "ejemplos").
- Navegacional: busca otra marca o algo concreto que no es esto.
- Irrelevante: empleo, formación, particulares, otro sector, otro país.

Pondera por clics o sesiones, no por número de consultas. Calcula qué parte del tráfico tiene una intención compatible con lo que pide la página. Una petición de demo solo encaja con intención de compra; una guía descargable encaja también con investigación.

Señales que deciden:

- Menos de un tercio del tráfico con intención compatible: el problema principal es el tráfico, o la oferta no corresponde a quien llega.
- Más de la mitad compatible: el tráfico no explica el cero; mira la página.
- Entre medias: los dos pesan. Analiza por separado el segmento compatible.

Si una consulta o anuncio promete algo que la página no ofrece (un precio, una plantilla gratis, un sector concreto), márcalo como ruptura de promesa: es un fallo compartido entre el anuncio y la página.

### Paso 5. Revisa la página frente a quien llega

Lee la página pensando en el segmento con intención compatible, no en un visitante genérico:

- Continuidad: ¿lo primero que se ve responde a lo que buscaba o prometía el anuncio, con las mismas palabras?
- Claridad: ¿se entiende en una frase qué es, para quién y qué pasa al pulsar el botón?
- Nivel de la petición: pedir una demo a alguien que está investigando es pedir demasiado pronto. Si el tráfico es de investigación, la salida suele ser una oferta intermedia, no otro titular.
- Prueba: clientes, casos o cifras propias cerca del punto de decisión. Si no hay, anótalo, pero no como causa única.
- Fricción: campos obligatorios que asustan (teléfono, presupuesto), captcha, botón fuera de la primera pantalla en móvil.
- Comportamiento del segmento compatible: si esas sesiones tienen interacción alta y aun así no envían, la página informa pero no convence o el formulario frena. Si rebotan como el resto, el mensaje inicial no conecta.

Error típico: proponer veinte mejoras de página cuando el paso 4 ya dijo que el tráfico es irrelevante. Ninguna página convierte a quien buscaba otra cosa.

### Paso 6. Emite el veredicto y ordena las acciones

Elige uno: medición, volumen insuficiente, tráfico, página, o tráfico y página. Justifícalo con las cifras de los pasos anteriores. Ordena las acciones así:

1. Arreglos de medición o de formulario.
2. Cortar o reconducir el tráfico irrelevante (negativas, exclusiones de ubicación o audiencia, cambiar el destino del contenido informativo).
3. Cambios de página para el segmento compatible, empezando por la continuidad del mensaje y el nivel de la petición.

Para cada acción, indica qué métrica debería moverse y cuántas sesiones hacen falta para poder juzgarla con la tasa de referencia del paso 2. Recomienda cambiar una cosa grande cada vez para saber qué funcionó.

## Qué entregas

Exactamente estas secciones, en este orden:

1. **Veredicto**, en cuatro líneas: tipo de problema, la cifra que lo sostiene, leads esperados frente a reales, y confianza (alta, media o baja) con su motivo.
2. **Comprobación de medición**: tabla con columnas Comprobación | Resultado | Fuente del dato.
3. **Tráfico por fuente**: tabla con columnas Fuente/campaña | Sesiones | % del total | Interacción | Intención dominante | Compatible con la oferta (sí/no/parcial) | Leads.
4. **Consultas y anuncios clasificados**: las 15 a 25 con más clics, con su intención y si rompen la promesa de la página.
5. **Página frente al segmento compatible**: entre 3 y 7 hallazgos, cada uno con el bloque afectado, lo que falla y la evidencia.
6. **Plan de acción**: tabla con columnas Orden | Acción | Problema que ataca | Métrica a vigilar | Sesiones necesarias para juzgar.
7. **Pendiente de verificar**: todo lo que se ha supuesto o no se ha podido comprobar.

Extensión: lo justo para sostener el veredicto. Si el paso 1 encuentra un fallo de medición, entrega solo las secciones 1, 2 y 7.

## Reglas

- No inventes tasas de conversión de referencia, medias del sector ni benchmarks. Si no hay dato propio, el cálculo va como escenario y se dice.
- No des como causa algo que no está en los datos. Si una hipótesis depende de ver la página en móvil y no la has visto, va a "Pendiente de verificar".
- Marca cada suposición con "(supuesto)" en la misma línea donde aparece.
- No prometas que las acciones generarán leads ni cuántos. Di qué métrica debería moverse y cuándo se podrá juzgar.
- No mezcles el diagnóstico con un rediseño completo. Si la página necesita reescribirse, dilo en una línea y deja el trabajo para otra tarea.
