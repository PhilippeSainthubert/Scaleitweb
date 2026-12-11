---
name: auditoria-deliverability-frio
description: Audita la infraestructura de envío de una operación de email en frío B2B a partir de los datos que pega el usuario: dominios secundarios y su relación con el dominio principal, SPF, DKIM, DMARC y alineación de cada dominio, buzones por dominio, volumen diario por buzón, dominio de seguimiento, plan de calentamiento, calidad de la lista y resultados de tests de colocación. Devuelve los fallos ordenados por riesgo, con la evidencia, la corrección y el orden para arreglarlos. Úsala cuando pidan mejorar la entregabilidad de emails en frío, saber por qué una campaña de outbound cae en spam, revisar los dominios y buzones de envío, validar un plan de calentamiento o preparar la infraestructura antes de lanzar una secuencia.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/auditoria-deliverability-frio
---

# Auditar la entregabilidad del dominio de envío

Esta skill entrega una auditoría de la infraestructura de envío en frío (dominios, autenticación, buzones, volumen, calentamiento y lista) con los fallos ordenados por riesgo y la corrección de cada uno. No escribe ni reescribe los emails, no toca DNS ni paneles y no garantiza que nada llegue a la bandeja de entrada.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Dominio principal de la empresa** y **lista de dominios de envío**, con la fecha de compra o de primer envío de cada uno.
2. **Registros DNS de cada dominio de envío, pegados tal cual**: SPF, DKIM con su selector, `_dmarc` y MX. Vale la salida de una consulta DNS o una captura del proveedor del dominio.
3. **Inventario de buzones**: dirección, dominio, proveedor de buzón y herramienta de envío que lo usa.
4. **Volumen**: emails enviados al día por buzón, contando primeros toques y seguimientos, de las últimas cuatro a ocho semanas. Si no hay serie, el límite configurado en la herramienta.
5. **Calentamiento**: si se hizo, con qué, durante cuánto tiempo, si sigue activo y cuándo empezaron los envíos reales.
6. **Métricas de campaña** del mismo periodo: enviados, rebotes (separando duros y blandos si se puede), respuestas, respuestas negativas y bajas.
7. **Origen de la lista** y si se verificaron los emails antes de enviar.

Opcional y muy útil: el resultado de un test de colocación en bandeja (seed test o envío a buzones propios de varios proveedores), las cabeceras completas de un email recibido, el texto literal de algunos rebotes, la configuración del dominio de seguimiento y qué cambió justo antes de empeorar.

Si falta algo obligatorio, trabaja con lo que haya y dilo en la primera línea del entregable. Sin registros DNS no puedes evaluar autenticación: pide las cabeceras de un email recibido, donde aparece el resultado real de SPF, DKIM y DMARC. Sin volumen por buzón no hay diagnóstico de carga, solo hipótesis.

## Proceso

### Paso 1. Separación del dominio principal

Lo primero es saber qué se arriesga. Comprueba desde qué dominio sale el frío.

- **Frío desde el dominio principal**: fallo crítico, por encima de cualquier otro. Si la reputación cae, cae también el correo de ventas, soporte y facturación. La corrección es mover el frío a dominios secundarios antes de seguir enviando.
- **Dominios secundarios**: deben ser reconocibles como de la empresa (variantes del nombre, no cadenas aleatorias) y la web de cada uno debe redirigir a la web principal o tener contenido propio. Un dominio que no resuelve a nada o muestra una página de aparcamiento es una señal pobre para quien lo comprueba.
- **Dominios con historial desconocido**: si se compraron de segunda mano, márcalo como riesgo pendiente de verificar en listas de bloqueo.

Error típico: creer que un subdominio del principal aísla por completo. Comparte parte de la reputación con el dominio raíz; dilo y deja que el usuario decida con esa información.

### Paso 2. Autenticación de cada dominio de envío

Revisa dominio a dominio, no en bloque. Un dominio mal configurado entre diez arrastra las métricas de toda la campaña y no se ve en el agregado.

- **SPF**: un solo registro `v=spf1` por dominio, que incluya al proveedor de buzón y a cualquier herramienta que envíe directamente. Dos registros son fallo. Termina en `~all` o `-all`, nunca `+all`. Si hay muchos `include` anidados, avisa de que la especificación limita las consultas DNS y pide confirmarlo con un validador.
- **DKIM**: el selector tiene que resolver y firmar con el propio dominio de envío, no con el del proveedor.
- **DMARC**: tiene que existir. En dominios de frío, con política `none` y dirección `rua` basta para empezar; endurecer la política sin leer informes no aporta nada en estos dominios.
- **Alineación**: el dominio del remitente visible debe alinear con el de la firma DKIM o con el Return-Path. Si hay cabeceras, escribe el resultado real de cada mecanismo.
- **MX**: el dominio debe poder recibir correo. Un dominio de envío que no recibe respuestas ni rebotes es incoherente y pierde las respuestas que justifican la campaña.

No des por buena la autenticación por un check verde en la herramienta: decide el registro publicado y lo que dicen las cabeceras.

### Paso 3. Buzones y volumen por buzón

Monta la tabla dominio, buzón, envíos diarios reales, límite configurado y antigüedad. Mira:

- **Volumen por buzón**: compáralo con lo que recomienda la documentación de la herramienta de envío y del proveedor de buzón. Pide al usuario ese número; no uses uno de memoria. Si no lo tiene, señala como riesgo cualquier buzón muy por encima del resto o que envía volúmenes de marketing desde un buzón personal.
- **Seguimientos**: cuentan como envío. El error más común es fijar el límite pensando en primeros toques y que los seguimientos dupliquen el volumen real a las dos semanas.
- **Saltos**: subir el volumen de un buzón de golpe de una semana a otra es señal de alarma. Busca en la serie semanas que multiplican la anterior.
- **Concentración**: muchos buzones en un mismo dominio, o un buzón que carga con la mitad del envío, concentran el riesgo. Ahí está el primer sospechoso.

Si el volumen total que pide el negocio no cabe en los buzones actuales con un ritmo prudente, dilo: la solución es más buzones y dominios o menos volumen, no subir el límite.

### Paso 4. Calentamiento

- **Dominio o buzón nuevo sin calentamiento** y envíos reales desde la primera semana: riesgo alto.
- **Calentamiento corto** o rampa que llega al volumen final en pocos días: riesgo medio a alto según el volumen.
- **Calentamiento apagado al empezar la campaña**: márcalo. Si la herramienta lo permite, mantenerlo durante los envíos reales suele ser el criterio prudente, pero no sustituye a una lista limpia ni a un volumen razonable.
- **Rampa propuesta**: si el usuario no tiene plan, entrega uno semanal por buzón que empiece bajo, suba de forma gradual y se detenga si sube el rebote o cae la colocación. Explica que es un criterio de partida, no una regla de ninguna plataforma.

### Paso 5. Lista y rebotes

La lista suele ser el problema real, aunque todo el mundo mire el DNS.

- **Rebote duro**: recalcula sobre enviados por campaña y por dominio. Como criterio de esta skill, por encima del 2% en una campaña hay que parar esa lista y verificarla antes de seguir. Si el usuario usa otro umbral, respeta el suyo.
- **Rebote blando**: separa buzón lleno o fallo temporal de bloqueo por reputación. Lo dice el texto del rebote: pídelo.
- **Emails sin verificar, genéricos (info@, contacto@) o catch-all**: márcalos como riesgo y propón tratarlos en un lote aparte, más pequeño.
- **Origen**: listas compradas o extraídas sin criterio son riesgo alto. El encaje legal del envío en frío es asunto jurídico: señálalo y no lo interpretes.

### Paso 6. Dominio de seguimiento, enlaces y señales de tracking

- **Seguimiento de aperturas y clics** con el dominio compartido de la herramienta: riesgo medio, porque arrastra la reputación de otros clientes. Propón un dominio de seguimiento propio o desactivar el seguimiento en el primer toque.
- **Enlaces**: acortadores públicos, muchos enlaces o adjuntos en el primer email son señales negativas. Señálalo sin reescribir el email.
- **Aperturas**: no sirven como medida de entrega por las protecciones de privacidad. Usa respuestas, rebotes y tests de colocación.

### Paso 7. Tests de colocación y síntomas

Si hay test, léelo por proveedor de buzón: una caída solo en uno apunta a reputación con ese proveedor. Si no hay test, propón uno con el email real desde cada dominio: dice dónde cae, no por qué. Una caída brusca de respuestas en todos los dominios a la vez, sin cambios de lista ni de mensaje, también apunta a entrega; si cae solo un dominio, el problema es ese dominio.

### Paso 8. Ordenar por riesgo

Gravedad: crítico (afecta al dominio principal o detiene la entrega), alto (daña la reputación de un dominio de envío en curso), medio (resta colocación), bajo (mejora marginal). Desempata por coste de arreglarlo: primero lo crítico y barato. Si algo es crítico, recomienda pausar los envíos afectados hasta corregirlo.

## Qué entregas

1. **Veredicto en cinco líneas**: si el dominio principal está expuesto, riesgo principal, gravedad general, qué pausar hoy y qué datos faltaron.
2. **Tabla de dominios**: dominio, antigüedad, web o redirección, SPF, DKIM, DMARC, alineación, MX, estado y corrección.
3. **Tabla de buzones**: buzón, dominio, envíos diarios reales, límite configurado, calentamiento, rebote duro y lectura en una frase.
4. **Tabla de fallos ordenados por riesgo**: fallo, evidencia, gravedad, corrección concreta, esfuerzo y métrica que comprueba el arreglo.
5. **Plan de calentamiento o de rampa** por semana, si hace falta, con su condición de parada.
6. **Orden de arreglo** en 7, 30 y 60 días.
7. **Supuestos y pendiente de verificar**, uno por línea con su motivo.

## Reglas

- No inventes registros, selectores, límites de envío, umbrales de proveedores ni nombres de menús. Lo que dependa de una plataforma, que el usuario lo compruebe en su documentación.
- No afirmes que los emails van a spam sin test o evidencia. Sin ella es hipótesis y se escribe así.
- No culpes al texto del email mientras haya fallos de dominio, autenticación, volumen o lista.
- No propongas trucos para esquivar filtros, rotar dominios quemados para seguir enviando a la misma lista ni comprar listas.
- No des asesoría legal.
- Marca con "[supuesto]" toda conclusión que dependa de algo no confirmado y con "[criterio de la skill]" los umbrales que no vienen de una plataforma.
- No prometas recuperar la entrega ni des plazos de recuperación.
