---
name: cadencia-y-presion-de-envio
description: Define las reglas de frecuencia y presión de envío de email de una empresa B2B a partir de su calendario de campañas y sus flujos automáticos activos. Calcula cuántos emails recibe de verdad cada segmento en una semana normal y en la peor, detecta solapamientos, fija un tope por segmento, una jerarquía de prioridad entre envíos y ventanas de silencio, y lo contrasta con bajas, quejas y caída de clics. Úsala cuando pidan cada cuánto enviar emails a una base B2B, cuántos emails por semana es demasiado, por qué suben las bajas, ordenar newsletter, campañas y flujos que se pisan o poner un límite de frecuencia.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/cadencia-y-presion-de-envio
---

# Reglas de frecuencia y presión de envío

Esta skill entrega un reglamento de envío por segmento: tope de emails, prioridad cuando dos envíos coinciden y ventanas de silencio, con la presión actual calculada y lo que cambia. No escribe emails, no rediseña los flujos uno a uno y no configura la herramienta.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Calendario de envíos de las últimas 8 a 12 semanas y de las próximas 4: fecha, nombre, tipo (newsletter, campaña, evento, producto) y a qué lista o segmento fue.
2. Lista de flujos automáticos activos: disparador, número de emails, espaciado entre ellos, a quién excluye y cuándo sale alguien del flujo.
3. Segmentos que usáis: por etapa (lead, oportunidad, cliente), por rol o por interés, y su tamaño aproximado.
4. Qué vende la empresa, a quién y cuánto dura el ciclo de venta.

Opcional y muy útil: export por envío con entregados, clics, bajas, quejas y rebotes; envíos personales del equipo comercial a los mismos contactos; cualquier límite de frecuencia que ya tenga configurado la plataforma.

Si falta el calendario o la lista de flujos, no hay análisis: dilo y pide al menos uno de los dos. Si faltan las métricas, trabaja con la presión calculada y marca las conclusiones de impacto como "sin datos de respuesta, pendiente de verificar".

## Proceso

### Paso 1. Unificar todos los envíos en una sola tabla

Pon en la misma tabla cada campaña puntual y cada email de cada flujo, con estas columnas: envío, tipo, origen (manual o automático), segmento que lo recibe, días en que se dispara y propósito (informar, nutrir, vender, transaccional, operativo).

Separa desde el principio lo transaccional y operativo (confirmaciones, facturas, accesos, recordatorios de una reunión ya reservada). No cuenta para el tope y nunca se silencia. Error típico: meter el recordatorio de un webinar al que alguien se apuntó en la misma bolsa que la invitación al webinar.

Incluye las secuencias de los comerciales aunque salgan de otra herramienta: todo llega al mismo buzón.

### Paso 2. Calcular la presión real por segmento

Para cada segmento, cuenta los emails comerciales que recibiría en:

- Una semana normal: newsletter más campañas habituales.
- La peor semana plausible: alguien que entra en un flujo justo cuando coinciden la newsletter, una campaña y un evento.
- Los peores 7 días seguidos, no la semana natural: dos envíos el viernes y dos el lunes son cuatro en cuatro días.

Construye la peor semana con un contacto concreto: "lead que descarga una guía el martes y está en la newsletter". Los promedios esconden el problema: la queja viene de quien está en tres sitios a la vez.

### Paso 3. Detectar solapamientos

Cruza los envíos de dos en dos y busca:

- Doble entrada: el mismo contacto en dos flujos sin exclusión entre ellos.
- Mismo día: dos envíos comerciales al mismo contacto en menos de 24 horas.
- Contradicción: un flujo ofrece una demo a quien ya es oportunidad abierta, o una prueba a quien ya es cliente.
- Choque con ventas: automatización a contactos con una oportunidad activa o una conversación comercial en curso.
- Campaña que interrumpe un flujo: una promoción en mitad de un onboarding.

Para cada solapamiento indica cuántos contactos afecta, si el dato lo permite, o márcalo como "posible, sin cuantificar".

### Paso 4. Leer la respuesta de la base, si hay datos

Busca relación entre presión y deterioro, no un número mágico:

- Bajas y quejas por envío: ¿suben en las semanas con más envíos o en los segmentos con más carga?
- Tasa de clic por contacto a lo largo del tiempo en el segmento más cargado: si cae de forma sostenida mientras la del menos cargado aguanta, hay fatiga.
- Aperturas: úsalas solo como tendencia dentro de la misma lista, porque la protección de privacidad de algunos clientes de correo las infla. No decidas un tope solo con aperturas.

Si hay menos de unos pocos cientos de entregados por envío, las variaciones de bajas son ruido. Dilo y no saques conclusiones de una semana suelta.

No existe una frecuencia correcta universal para B2B. El tope sale de lo que ese segmento tolera según sus datos y de lo que el negocio necesita decirle; si no hay datos, propón un tope prudente como hipótesis y la forma de comprobarlo.

### Paso 5. Fijar topes por segmento

Para cada segmento define:

- Tope de emails comerciales en 7 días seguidos.
- Separación mínima entre dos envíos comerciales al mismo contacto.
- Qué pasa con el envío que no cabe: se retrasa, se descarta o se fusiona en el siguiente.

Criterio: más tope donde hay más intención reciente (alguien que pidió demo ayer acepta más contacto que un suscriptor de hace dos años) y menos donde hay oportunidad abierta, porque ahí manda el comercial. Los clientes reciben sobre todo lo que les ayuda a usar lo que compraron; las campañas de captación no les tocan salvo motivo claro.

### Paso 6. Jerarquía de prioridad

Ordena los tipos de envío para cuando dos compiten por el mismo hueco. Una base razonable, que se ajusta a cada negocio:

1. Transaccional y operativo (fuera del tope).
2. Flujos disparados por una acción reciente del contacto (pidió demo, empezó una prueba).
3. Onboarding de cliente.
4. Campañas con fecha (evento, lanzamiento).
5. Nurturing.
6. Newsletter.
7. Campañas promocionales genéricas.

Escribe la regla de desempate en una frase: "si un contacto en nurturing recibe una invitación a evento, el nurturing se pausa X días y se retoma". Lo que se pausa se retoma; si la herramienta no permite pausar, la alternativa es excluir y volver a meter, y el usuario debe comprobar cómo lo hace su plataforma.

### Paso 7. Ventanas de silencio

Define cuándo un segmento no recibe nada comercial:

- Después de una baja parcial o de un cambio de preferencias, hasta que se aplique.
- Mientras haya una oportunidad abierta, salvo lo que el comercial pida.
- Tras una queja de spam: supresión, no silencio.
- Contactos sin ningún clic en un periodo largo que elija el usuario según su ciclo: salen de las campañas generales y pasan a reactivación o supresión.
- Periodos del calendario en que el negocio sabe que su público no lee (cierres, vacaciones), solo si los datos o el usuario lo confirman.

### Paso 8. Comprobar el antes y el después

Recalcula la peor semana de cada segmento con las reglas nuevas. Si alguna sigue por encima del tope, falta una exclusión o la jerarquía no se aplica a ese caso: corrígelo antes de entregar.

## Qué entregas

En este orden:

1. **Veredicto**, en cuatro líneas como máximo: segmento más presionado, peor semana actual, solapamiento más grave y la primera regla que aplicar.
2. **Presión actual**: tabla con segmento, tamaño, emails en semana normal, emails en peor semana, envíos el mismo día y señal de fatiga (sí, no, sin datos).
3. **Solapamientos**: tabla con envío A, envío B, tipo de solapamiento, contactos afectados y solución.
4. **Reglas por segmento**: tabla con segmento, tope en 7 días, separación mínima, qué no recibe nunca y ventana de silencio.
5. **Jerarquía de prioridad**, numerada, con la regla de desempate de cada nivel.
6. **Antes y después**: peor semana por segmento con las reglas actuales y con las nuevas.
7. **Qué comprobar en la plataforma**: lo que hay que configurar y el usuario debe confirmar que su herramienta permite.
8. **Pendiente de verificar**: supuestos y datos que faltan.

Si hay más de diez segmentos, agrupa los que comparten reglas.

## Reglas

- No inventes métricas, tamaños de segmento ni tasas de baja. Si no te los dan, la celda dice "sin datos".
- No presentes un tope como estándar del sector. Es una decisión para este negocio, con su razón.
- No atribuyas una subida de bajas a la frecuencia sin mirar antes si coincidió con una lista importada, un cambio de contenido o un envío a un segmento nuevo.
- No describas menús ni funciones de una plataforma concreta como si los conocieras. Di qué tiene que conseguir la configuración y pide al usuario que compruebe cómo se hace.
- No metas lo transaccional en el tope ni propongas silenciarlo.
- No prometas que bajarán las bajas o subirán los clics. Propón cómo medirlo durante las semanas siguientes.
- Marca cada suposición con "(supuesto)" en la misma línea, y recógelas todas en el último apartado.
