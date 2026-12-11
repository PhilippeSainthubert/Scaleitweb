---
name: segmentacion-base-datos-crm
description: Convierte un export de contactos y cuentas del CRM en segmentos operativos que marketing y ventas pueden trabajar. Cruza ajuste al cliente ideal, estado de la relación (lead, oportunidad abierta, cliente, ex cliente), antigüedad y actividad reciente, a nivel de cuenta y de contacto, y devuelve cada lista con su regla de filtro, su tamaño, su dueño, la acción asociada y la condición de salida. Úsala cuando pidan cómo segmentar la base de datos de clientes, ordenar el CRM en listas útiles, decidir qué hace ventas y qué hace marketing con cada grupo de cuentas, qué hacer con los contactos antiguos o repartir la base entre equipos.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/segmentacion-base-datos-crm
---

# Segmentación de la base de datos del CRM

Esta skill entrega un mapa de segmentos operativos de toda la base del CRM: cada lista con su regla escrita campo a campo, su tamaño, quién es su dueño y qué acción de marketing o ventas le corresponde. No limpia ni deduplica la base, no puntúa leads uno a uno y no redacta las campañas ni los mensajes.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de cuentas (empresas)** con cabecera: nombre, dominio, sector, tamaño, país, propietario, estado o tipo de cuenta, fecha de creación, fecha de última actividad.
2. **Export de contactos** con cabecera: email, cargo, cuenta asociada, estado del ciclo de vida, origen, fecha de creación, última actividad, baja o consentimiento.
3. **Oportunidades**, abiertas y cerradas, con cuenta, etapa, importe y fecha de cierre. Si no las hay, pide al menos qué cuentas son clientes hoy.
4. **Qué vendéis, a quién y cuánto dura la venta**, con el cargo que decide.
5. **Quién trabaja la base**: cuántos comerciales, si hay customer success y qué puede lanzar marketing (email, anuncios a listas, eventos).

Opcional y muy útil: definición escrita del cliente ideal, scoring existente, motivos de pérdida y qué cuenta el CRM como "actividad".

Si la base es grande, pide la cabecera completa, 50 filas de cada export y el recuento de valores de los campos de lista. Si no hay export y solo describen la base, avisa de que entregarás un mapa de referencia con todas las reglas marcadas como hipótesis. Si ves duplicados o empresas sin normalizar, dilo y sigue: los tamaños saldrán inflados.

## Proceso

### Paso 1. Inventario de campos y unidad de análisis

Para cada campo anota porcentaje de relleno, valores distintos y si está normalizado. Criterio:

- Menos de un 30% relleno: no segmenta. Va a la lista de enriquecimiento.
- Entre 30% y 70%: solo filtro secundario.
- Más de 70% y normalizado: candidato a eje.

Decide después la unidad. En B2B el ajuste y el estado se miden en la **cuenta**; la actividad y el canal, en el **contacto**. Cuenta los huérfanos: contactos sin cuenta asociada y cuentas sin ningún contacto. Si los huérfanos pasan de un 20% de la base, dilo en el resumen, porque cualquier segmento por cuenta los deja fuera.

Campos trampa: la fecha de creación dice cuándo entró el registro, no si está vivo; "última actividad" a veces se actualiza con una importación o un envío masivo. Pregunta qué la mueve o márcala como [supuesto].

### Paso 2. Ajuste: A, B, C o sin datos

Clasifica cada cuenta por ajuste al cliente ideal con los criterios que te den (sector, tamaño, país, tecnología). Si no hay definición escrita, sácala de los clientes actuales: qué rasgos comparten los que más pagan o más duran. Marca esa definición como [supuesto] y no la vendas como el ICP de la empresa.

- **A**: cumple todos los criterios obligatorios.
- **B**: falla uno no eliminatorio.
- **C**: falla un criterio eliminatorio.
- **Sin datos**: faltan los campos para decidir. No lo metas en C: es un problema de datos, no de ajuste.

Si "sin datos" supera a A y B juntos, el primer entregable es enriquecer, y dilo así.

### Paso 3. Estado de la relación, excluyente y con prioridad

Asigna a cada cuenta un solo estado, en este orden de prioridad (gana el primero que se cumple):

1. **Excluida**: competidor, cuenta interna, baja total, dato basura.
2. **Cliente activo**.
3. **Oportunidad abierta**.
4. **Ex cliente**.
5. **Perdida reciente**: oportunidad cerrada perdida en los últimos 12 meses [ajusta al ciclo].
6. **Lead o contacto sin oportunidad**.

Los estados salen de oportunidades y contratos, no del campo de ciclo de vida, si ambos se contradicen. Cuando lo hagan, cuenta los casos y ponlos en pendientes: suele ser la primera señal de que el CRM no se mantiene.

### Paso 4. Antigüedad y actividad reciente

Calcula dos fechas por cuenta: alta en el CRM y última actividad real de cualquiera de sus contactos (respuesta, reunión, formulario, visita a páginas clave, clic). No cuentes aperturas de email ni envíos salientes: que tú escribas no dice que la cuenta esté viva.

Ventanas de partida, a ajustar al ciclo de venta:

- **Activa**: actividad en los últimos 90 días.
- **Tibia**: entre 90 y 180 días.
- **Dormida**: más de 180 días.
- **Nunca activa**: sin actividad registrada desde el alta.

Con ciclos de un año o más, estira las ventanas y dilo. La antigüedad sirve para distinguir "nueva y aún sin tocar" (alta reciente, nunca activa: falta trabajo) de "vieja y nunca activa" (candidata a archivo o reactivación).

### Paso 5. Construye los segmentos

Cruza ajuste, estado y actividad, pero no hagas la matriz completa: con cuatro valores por eje salen decenas de casillas que nadie trabaja. Un segmento existe solo si cumple las cuatro condiciones:

1. **Cambia la acción.** Si dos grupos reciben lo mismo, son uno.
2. **Tiene dueño.** Un equipo o persona concreta lo trabaja.
3. **Tiene tamaño trabajable**: que un comercial pueda abarcarlo en el plazo, o que marketing tenga volumen para una campaña cuyo resultado se pueda leer. Lo que no llegue, se agrupa.
4. **Se puede escribir con los campos que hay.**

Segmentos que casi siempre aparecen, para usarlos de guía y no como plantilla obligatoria:

- **A sin oportunidad y activa**: ventas, contacto directo en días.
- **A sin oportunidad y dormida o nunca activa**: prospección de cuenta, marketing calienta y ventas abre.
- **B con actividad**: nurturing de marketing hasta que haya señal.
- **Perdida reciente con ajuste A o B**: recontacto cuando venza el motivo de pérdida.
- **Ex cliente A o B**: recuperación con algo nuevo que contar.
- **Cliente activo**: customer success, ampliación y referencias; fuera de campañas de captación.
- **Oportunidad abierta**: marketing no le envía campañas genéricas; solo apoyo que pida el comercial.
- **C o dormida sin ajuste**: newsletter de baja frecuencia o archivo.

Entre seis y diez segmentos es un buen objetivo. Veinte no se mantienen.

### Paso 6. Escribe reglas, prioridades y salidas

Cada segmento se entrega como filtro ejecutable: campo, operador, valores, Y/O y exclusiones. Ejemplo de formato: `ajuste = A Y estado = sin_oportunidad Y ultima_actividad_cuenta <= 90 días Y NOT propietario = vacío`.

Comprueba antes de entregar:

- **Excluyentes.** Cada cuenta cae en un solo segmento. Si dos reglas se solapan, fija cuál gana.
- **El resto.** Cuenta las cuentas que no caen en ninguno y di qué tienen en común. Si son más de un 15%, revisa las reglas.
- **Salida.** Cada segmento dice qué hace que una cuenta salga (abre oportunidad, firma, pasa 180 días sin respuesta) y adónde va.
- **Carga.** Divide las cuentas de los segmentos de ventas entre los comerciales disponibles. Si a cada uno le tocan más de las que puede trabajar en el periodo, prioriza por ajuste y actividad y deja el resto en marketing.
- **Herramienta.** No describas menús. Di qué campos calculados hacen falta (ajuste, última actividad de cuenta) y que el usuario compruebe si su CRM recalcula la lista sola.

### Paso 7. Acción, plazo y medición

Para cada segmento: dueño, acción concreta, plazo o cadencia, y la métrica que dirá si funciona (reuniones, oportunidades abiertas, ampliaciones, respuestas, bajas). Ordena por lo que pueden mover en el próximo trimestre frente a lo que cuesta montarlos: lo primero suele ser A activa y perdidas recientes, no lo más grande.

Cierra con mantenimiento: cada cuánto se recalculan ajuste y actividad, quién revisa los huérfanos y qué campo empezar a rellenar desde hoy.

## Qué entregas

1. **Resumen en seis líneas**: cuentas y contactos totales, huérfanos, porcentaje sin datos de ajuste, número de segmentos, segmento prioritario y mayor problema de datos.
2. **Tabla de campos**: campo, objeto (cuenta o contacto), % relleno, valores distintos, normalizado, veredicto.
3. **Distribución**: tabla de ajuste (A, B, C, sin datos) por estado de la relación, con recuentos.
4. **Tabla de segmentos**: nombre, regla completa, nº de cuentas, nº de contactos, dueño, acción, cadencia, condición de salida, prioridad.
5. **Reparto de carga** de los segmentos de ventas por comercial.
6. **El resto**: cuántas cuentas quedan fuera, qué comparten y qué se hace con ellas.
7. **Qué falta en los datos**: campos a crear, normalizar o enriquecer, ordenados por lo que desbloquean.
8. **Mantenimiento y medición**, en una lista corta.
9. **Supuestos y pendiente de verificar**, uno por línea con su motivo.

## Reglas

- No inventes tamaños. Todo recuento sale de contar filas; si no tienes el fichero, escribe "[estimación]" y explica de dónde sale.
- No des por bueno un campo porque exista la columna: indica su relleno antes de usarlo.
- Marca con "[supuesto]" cualquier criterio de ajuste, ventana o regla que el usuario no haya confirmado.
- No clasifiques como mal ajuste una cuenta a la que le faltan datos.
- No uses aperturas ni envíos salientes como actividad.
- No describas pantallas, menús ni límites de ningún CRM concreto.
- No propongas segmentos basados en datos sensibles ni en inferencias personales que no salgan de lo que el contacto hizo o declaró.
- No conviertas en destinatarios de email a contactos sin consentimiento que se pueda demostrar; para ellos la acción es de ventas uno a uno o ninguna.
- No prometas reuniones, ingresos ni mejoras porcentuales por segmentar.
- No entregues un segmento sin regla, dueño, acción y salida.
