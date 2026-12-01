---
name: lista-cuentas-objetivo
description: Convierte el ICP de una empresa B2B en una lista de cuentas objetivo segmentada por vertical, tamaño y geografía, priorizada en tramos y con los filtros de búsqueda listos para aplicar en LinkedIn Sales Navigator o en una base de datos de empresas. Traduce cada criterio del ICP a un filtro que exista de verdad, prueba una muestra antes de extraer nada, calcula el cupo semanal a partir de la capacidad real del equipo y deja las reglas de exclusión y deduplicación escritas. Úsala cuando pidan hacer una lista de empresas para prospección en frío, construir una lista de cuentas objetivo, segmentar el mercado para outbound, decidir a qué cuentas atacar primero o montar los filtros de búsqueda de una herramienta de prospección.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/lista-cuentas-objetivo
---

# Construir lista de cuentas objetivo

Esta skill entrega el mapa de segmentos, los filtros de búsqueda por segmento, el cupo semanal por tramo y la estructura de la lista con sus reglas de exclusión. No busca contactos ni correos, no extrae datos de ninguna plataforma y no escribe la secuencia de outbound.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El ICP**, con sus criterios: sector o caso de uso, tamaño, geografía, requisitos técnicos y señales de descarte.
2. **Clientes actuales y operaciones cerradas** de los últimos 12 a 24 meses, ganadas y perdidas, con sector, tamaño e importe. Sirven para priorizar segmentos con evidencia, no por intuición.
3. **Mercado**: países, idiomas y, si existen, territorios por comercial.
4. **Herramientas** con las que va a construir la lista y qué filtros ofrece el plan que tiene contratado.
5. **Capacidad real**: cuántas personas prospectan, cuántos toques al día sostiene cada una, cuántos toques lleva una cuenta en la secuencia y durante cuántas semanas.
6. **Exclusiones**: clientes actuales, oportunidades abiertas, operaciones perdidas recientes, partners, proveedores, competidores y cuentas asignadas a otro comercial.

Opcional y muy útil: export del CRM con las cuentas ya tocadas y la fecha del último contacto, la lista anterior con su resultado, el objetivo de reuniones del trimestre y los listados sectoriales que ya usen (asociaciones, ferias, directorios).

Si no hay ICP escrito, no te lo inventes: reconstruye uno mínimo con los clientes actuales, márcalo como provisional en todo el documento y avisa de que la lista hereda esa incertidumbre. Si no hay export del CRM, construye igual la lista y deja la columna de estado vacía, con una instrucción clara: cruzar con el CRM antes de tocar ninguna cuenta.

## Proceso

### Paso 1. Traduce cada criterio del ICP a un filtro que exista

Recorre los criterios uno a uno y clasifícalos:

- **Filtrable directo**: existe un campo en la herramienta (sector, tamaño de plantilla, país, año de fundación).
- **Filtrable por aproximación**: no hay campo, pero hay un indicio observable (ofertas de empleo abiertas de un cargo, tecnología visible en la web, presencia de un departamento en plantilla, pertenencia a una asociación). Etiquétalo como indicio, nunca como certeza.
- **No filtrable**: presupuesto, urgencia, quién decide, cómo lo resuelven hoy. Eso no va a la lista, va al cuestionario de calificación.

Si al terminar quedan menos de dos o tres filtros directos, la lista no se puede construir con filtros: se construye por fuentes (listados de asociaciones, expositores de una feria, directorios sectoriales, clientes públicos de un competidor, premios del sector). Dilo y propón las fuentes concretas.

Error típico: dar por filtrable algo que la herramienta clasifica mal. El tamaño suele venir en tramos y desactualizado, y el sector lo declara la propia empresa. Cuando un criterio sea débil, combínalo con un segundo y márcalo para comprobación manual.

### Paso 2. Corta el mercado en segmentos, no en una lista plana

Cruza tres dimensiones: **vertical** (sector o caso de uso), **tramo de tamaño** (plantilla o facturación) y **geografía**. Saca entre 6 y 12 segmentos. Menos de 6 no te deja priorizar; más de 12 no se puede trabajar.

Los tramos de tamaño se cortan por comportamiento de compra, no por números redondos: dónde aparece un responsable dedicado, dónde entra un comité, dónde hay compras centralizadas. Si dos tramos compran igual, fúndelos.

Nombra cada segmento como lo diría un comercial, no con un código. Un segmento que nadie sabe reconocer en una llamada no se va a usar.

### Paso 3. Prioriza con evidencia

Puntúa cada segmento de 1 a 3 en cuatro ejes y suma:

- **Evidencia de cierre**: cuántos clientes ganados tienes ya en ese segmento.
- **Encaje**: cuánto se parece su dolor al que resuelve el producto.
- **Accesibilidad**: se puede filtrar y se puede llegar al cargo que decide.
- **Valor**: importe medio y permanencia de los clientes que ya tienes ahí.

Reparte en tres tramos:

- **Tramo A**: máximo tres segmentos, todos con al menos un cliente ganado. Es donde va la mayoría del cupo.
- **Tramo B**: encaje claro pero poca evidencia todavía.
- **Tramo C**: hipótesis. Cupo pequeño y fijo, para aprender.

Regla dura: un segmento sin ningún cierre no entra en A, por bien que suene. Si ningún segmento tiene cierres, toda la lista es exploratoria y hay que decirlo en la primera línea de la entrega.

### Paso 4. Escribe el filtro de cada segmento en tres formatos

Para cada segmento entrega:

1. **Tabla de condiciones**, agnóstica de herramienta: campo, operador, valor. Así se puede aplicar en cualquier sitio.
2. **Cadena booleana** para el campo de palabras clave o para un buscador, en el idioma del mercado, con los sinónimos reales del sector entre paréntesis y con los `NOT` que hagan falta para quitar el ruido previsible (consultoras, agencias, formación, portales de empleo, proveedores del sector cuando buscas empresas del sector).
3. **Lista de comprobación manual**: los dos o tres criterios que solo se validan abriendo la web o el perfil.

Si el usuario no te ha dicho qué filtros incluye su plan, escribe las condiciones y pídele que compruebe cuáles existen. No afirmes que una herramienta tiene un filtro concreto.

### Paso 5. Prueba una muestra antes de abrir el grifo

Antes de extraer nada en volumen, pide al usuario que saque entre 10 y 15 cuentas por segmento del tramo A, las revise una a una y las clasifique en encaja, duda o no encaja.

Umbral: si **menos de 7 de cada 10 encajan**, el problema es el filtro, no la lista. Causas habituales, por orden de frecuencia: el indicio aproximado no indica lo que creías, el sector está mal clasificado en la fuente, el tramo de tamaño es demasiado ancho, o un término de la cadena booleana arrastra a quien vende al sector en lugar de a quien trabaja en él.

Anota el motivo de cada falso positivo. Cada motivo se convierte en una exclusión del filtro y se vuelve a probar. No pases al volumen hasta que la muestra pase el umbral.

### Paso 6. Calcula el cupo desde la capacidad

Con los datos del usuario, calcula cuántas cuentas nuevas se pueden abrir por semana: toques diarios que sostiene cada persona, por días, por personas, dividido entre los toques que consume una cuenta durante la secuencia. Enseña la cuenta, no solo el resultado, para que puedan ajustar los supuestos.

Reparte ese cupo entre tramos (la mayor parte a A, una parte a B, una porción pequeña y fija a C) y deja los porcentajes a la vista.

La lista que entregas cubre **entre 8 y 12 semanas de cupo**, no más. Una lista de miles de cuentas para un equipo que abre cuarenta a la semana es un archivo muerto: los datos caducan y las señales todavía antes.

### Paso 7. Limpia, deduplica y ordena

- **Exclusiones**: clientes, oportunidades abiertas, perdidas recientes (propón seis meses y pide confirmación), cuentas ya trabajadas sin respuesta, competidores, partners y proveedores.
- **Duplicados**: la llave es el dominio normalizado, no el nombre. Dos filas con el mismo dominio son la misma cuenta.
- **Grupos empresariales**: una fila por entidad que compra, con las filiales marcadas con el mismo identificador de grupo, para que dos comerciales no escriban al mismo grupo la misma semana.
- **Orden dentro del tramo**: primero las cuentas con una señal reciente (oferta de empleo del cargo, financiación anunciada, cambio de responsable, apertura de sede, tecnología nueva en la web). Sin señal, por puntuación de encaje.

## Qué entregas

1. **Veredicto** en cinco líneas: número de segmentos, cuáles son los tres de tramo A, cuántos tienen evidencia de cierre, cupo semanal calculado y fiabilidad del ejercicio.
2. **Mapa de segmentos**: tabla con segmento, vertical, tramo de tamaño, geografía, clientes ganados ahí, puntuación por eje, total y tramo (A, B o C).
3. **Ficha de filtro por segmento**: condiciones, cadena booleana, exclusiones, comprobaciones manuales y fuentes alternativas si el segmento no es filtrable.
4. **Prueba de muestra**: cuentas revisadas, cuántas encajan, motivos de los fallos y correcciones aplicadas al filtro.
5. **Cupo**: la cuenta completa de capacidad, el reparto por tramo, las semanas que cubre y el tamaño total de la lista.
6. **Estructura de la lista**, con estas columnas: empresa, dominio, segmento, tramo, país y ciudad, tamaño con su fuente, vertical, motivo de encaje en una línea, señal de entrada con fecha, criterio pendiente de verificar, estado en el CRM, propietario, fecha de alta y prioridad.
7. **Reglas de exclusión y deduplicación** aplicadas, escritas para poder repetirlas el mes siguiente.
8. **Reposición**: cuándo se vuelve a sacar lista, qué se retira (cuenta sin respuesta tras la secuencia completa) y qué dato hay que registrar de cada cuenta para afinar el siguiente corte.
9. **Supuestos y pendiente de verificar**.

## Reglas

- No inventes nombres de empresas, dominios, plantillas ni facturaciones. Si no tienes acceso a una fuente de datos, entrega los filtros y el procedimiento, nunca cuentas fabricadas.
- No afirmes que una herramienta concreta tiene un filtro, un límite de resultados o un menú determinado. Escribe la condición y pide que se compruebe en el plan contratado.
- Marca con "[sin verificar]" todo dato que venga del perfil autodeclarado de una empresa, en especial el tamaño y el sector.
- No clasifiques una cuenta en un segmento por su nombre comercial. Si no has visto el criterio, va a comprobación manual.
- No entregues una lista más larga que el cupo calculado, aunque la pidan. Explica por qué y ofrece sacar la siguiente tanda cuando toque.
- No metas en el tramo A un segmento sin ningún cierre. Si lo haces por petición expresa, déjalo escrito como decisión del usuario.
- Esta skill trabaja a nivel de cuenta: no incluyas datos personales de contactos en la lista.
- No propongas saltarse las condiciones de uso de ninguna plataforma. Trabaja con lo que el usuario puede exportar o consultar con su licencia, y recuérdale que la prospección tiene que cumplir la normativa de protección de datos de su país.
- No prometas tasas de respuesta, reuniones ni oportunidades. Di qué se va a medir por segmento y cuándo habrá volumen suficiente para leerlo.
- Si los datos no permiten priorizar, dilo en el veredicto, no en una nota al final.
