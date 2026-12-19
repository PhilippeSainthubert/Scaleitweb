---
name: plan-afiliacion-creadores-comision
description: Diseña un programa de afiliación con creadores que cobran a comisión a partir del margen, el ticket medio, la retención y el ciclo de venta de una empresa B2B. Calcula cuánta comisión cabe sin perder dinero, propone la estructura y los tramos, fija la ventana de atribución según lo que tarda en cerrar una venta, define las condiciones de pago con periodo de retención y devoluciones, y redacta el documento de condiciones para enviar a los creadores. Úsala cuando pidan montar un programa de afiliados para influencers, cuánta comisión pagar a un creador, cómo funciona un programa de afiliados, diseñar tramos de comisión, fijar la duración de la cookie o redactar las condiciones de un programa de afiliación.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/plan-afiliacion-creadores-comision
---

# Plan de afiliación con creadores a comisión

Esta skill entrega el diseño económico de un programa de afiliación con creadores y el documento de condiciones listo para enviarles. No busca creadores, no configura la plataforma de afiliación ni sustituye la revisión legal y fiscal del contrato.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de calcular nada:

1. Qué vendes, a quién y cómo se compra: autoservicio con tarjeta, demo con comercial o ambos.
2. Ticket medio y modelo de cobro: pago único, mensual o anual.
3. Margen bruto por venta, en porcentaje o en euros.
4. Ciclo de venta: días desde el primer contacto hasta el cobro. Mejor la mediana y el caso lento (percentil 75) que una media.
5. Devoluciones, impagos o bajas en los primeros meses.
6. Coste de adquisición actual por canal, o al menos lo máximo que estás dispuesto a pagar por un cliente.

Opcional y muy útil: export de cobros y reembolsos de Stripe o de tu facturación, export de oportunidades del CRM con fecha de creación y de cierre, la herramienta de afiliación que usas o piensas usar, y cuántos creadores quieres en el programa.

Si falta el margen o el ciclo de venta, no inventes una cifra: pide un rango y trabaja con el extremo prudente, marcándolo como "supuesto". Si no hay ningún dato de bajas, calcula con y sin bajas y enséñalo.

## Proceso

### Paso 1. Techo de comisión: cuánto dinero hay por venta

Calcula, por cada venta:

- Margen por venta = ticket × margen bruto. En suscripción, usa el margen de los meses que el cliente se queda de verdad (retención real), no el valor teórico de vida del cliente.
- Techo de comisión = el menor entre el margen ajustado por bajas y el coste de adquisición que ya aceptas en otros canales.

La comisión objetivo se queda por debajo del techo: deja hueco para el coste de gestionar el programa (horas de alguien, cuota de la plataforma, materiales para creadores). Si el techo sale tan bajo que ningún creador se movería por él, dilo: el producto no da para afiliación pura y conviene un modelo mixto (fijo pequeño más comisión) o no hacerlo.

Error típico: calcular la comisión sobre el precio con IVA o sobre el ticket de catálogo cuando hay descuentos habituales. Se calcula sobre lo cobrado neto.

### Paso 2. Tipo de comisión según el modelo de venta

Elige una sola forma de pagar, la que el creador entienda en una línea:

- Pago único o ticket bajo con autoservicio: porcentaje sobre la primera venta.
- Suscripción mensual: porcentaje recurrente durante un número limitado de meses, o porcentaje del primer año pagado por meses. Recurrente sin límite solo si la retención es alta y lo has calculado.
- Venta con demo y comercial, ticket alto: importe fijo por cliente cerrado. Un porcentaje sobre contratos negociados genera discusiones sobre qué cuenta como importe.
- Ciclo largo (meses): añade un pago pequeño por lead cualificado o demo celebrada, con definición escrita de "cualificado". Sin él, el creador no ve dinero en meses y abandona.

Nunca pagues por clic ni por lead sin filtro: atrae tráfico de baja calidad y te obliga a auditar cada registro.

### Paso 3. Tramos

Los tramos premian volumen, no sirven para subir la comisión media sin pensar. Reglas:

- Máximo tres tramos. Más no los recuerda nadie.
- El primer tramo ya tiene que ser atractivo; si el creador tiene que vender mucho para que compense, no empieza.
- El tramo alto nunca supera el techo del paso 1. Compruébalo con números.
- Define si el tramo se aplica a todas las ventas del periodo o solo a las que superan el umbral. Lo segundo es más barato y evita saltos raros; dilo por escrito.
- Periodo de cálculo trimestral si el ciclo es largo; mensual solo si hay volumen.

Fija los umbrales de cada tramo a partir de lo que un creador del tamaño que buscas puede vender de forma realista. Si no hay datos, márcalos como hipótesis a revisar a los tres meses.

### Paso 4. Ventana de atribución

La ventana tiene que cubrir el ciclo de venta. Criterio:

- Ventana mínima = el caso lento del ciclo (percentil 75), redondeada hacia arriba. Si el ciclo mediano son 40 días, una ventana de 30 deja fuera a la mayoría de ventas que el creador sí originó.
- En venta con comercial, la cookie se queda corta: el clic llega a la web, pero la venta se cierra semanas después en el CRM. Registra el origen en el formulario (campo oculto con el identificador del creador o código propio) y atribuye por el lead, no solo por la cookie.
- Decide la regla cuando hay dos creadores o dos canales: primer toque, último toque o último creador. Escríbela.
- Exclusiones: lead que ya estaba en el CRM o en conversación abierta antes del clic, compras propias del creador, clientes que renuevan o amplían (salvo que lo quieras pagar a propósito).

Comprueba con el usuario si su herramienta de afiliación permite la ventana y la regla propuestas. No supongas lo que permite.

### Paso 5. Condiciones de pago

- Periodo de retención antes de pagar: como mínimo el plazo de devolución o de prueba más el primer cobro confirmado. Si el cliente puede pedir reembolso en 30 días, no pagues el día 1.
- Recuperación de comisión (clawback) si hay reembolso o impago dentro de ese periodo; fuera de él, no.
- Calendario fijo (por ejemplo, mensual, con fecha concreta) y umbral mínimo para emitir el pago.
- Qué necesita el creador para cobrar: factura y datos fiscales. No des cifras de retenciones ni de IVA: marca "pendiente de validar con asesoría" porque dependen de si es persona física, empresa o reside fuera.
- Informe que recibe el creador: clics, leads, ventas, comisión pendiente y pagada.

### Paso 6. Reglas de promoción

Lo que puede y no puede hacer el afiliado:

- Prohibido pujar por tu marca en buscadores y publicar en webs de cupones, salvo acuerdo.
- Códigos de descuento: si existen, aclara si se acumulan con otras ofertas y que la comisión va sobre el importe ya descontado.
- Identificación de publicidad obligatoria en cada pieza. Remite a la normativa aplicable y a las normas de cada red, sin citarlas de memoria.
- Afirmaciones que no puede hacer sobre el producto: resultados garantizados, funciones que no existen, precios desactualizados.
- Causas de baja del programa y qué pasa con las comisiones pendientes.

### Paso 7. Simulación

Monta una tabla (para Google Sheets) con tres escenarios por creador: pocas ventas, esperado y muchas. Para cada uno: ventas, ingresos netos, comisión pagada, comisión como porcentaje del margen y margen que te queda. Si en el escenario alto la comisión supera el techo, revisa los tramos antes de entregar.

## Qué entregas

1. **Economía por venta**: tabla con ticket neto, margen, retención usada, margen ajustado, coste de adquisición de referencia, techo de comisión y comisión objetivo. Cada cifra con su fuente: dato del usuario o supuesto.
2. **Estructura de comisiones**: tabla con tramo, umbral, comisión, sobre qué se calcula y periodo.
3. **Atribución**: ventana, cómo se registra, regla entre creadores y exclusiones.
4. **Condiciones de pago**: retención, clawback, calendario, mínimo, requisitos.
5. **Simulación**: tabla de tres escenarios con fórmulas explicadas.
6. **Documento de condiciones para creadores**: entre una y dos páginas, de tú, con estas secciones: qué es el programa, cuánto ganas (con un ejemplo numérico), cómo se cuenta una venta, cuándo y cómo cobras, qué puedes y no puedes hacer, baja del programa, contacto. Sin jerga interna.
7. **Pendiente de validar**: supuestos, límites de la herramienta y puntos legales y fiscales.

## Reglas

- No inventes márgenes, tasas de conversión, comisiones "de mercado" ni límites de plataformas. Si no hay dato, es un supuesto y se marca como tal.
- No prometas al creador ingresos ni al usuario ventas. El ejemplo del documento para creadores dice que es ilustrativo.
- No pongas una comisión por encima del techo para hacerla más atractiva. Si no da, dilo.
- No presentes el documento de condiciones como contrato revisado: indica que necesita revisión legal y fiscal antes de enviarse.
- Cuando el usuario no sepa algo de su herramienta (duración de cookie, atribución, pagos), pon cómo comprobarlo en vez de suponerlo.
