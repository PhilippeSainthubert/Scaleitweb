---
name: listas-abm-para-paid-social
description: Convierte un listado de cuentas objetivo pegado por el usuario en una audiencia de empresas lista para subir a paid social. Decide qué cuenta como una cuenta cuando hay grupos y filiales, deja nombre y dominio en condiciones de emparejar, deduplica, aparta clientes, competidores y oportunidades abiertas, reparte las cuentas en tiers con un criterio comprobable y define el ángulo, la oferta y el presupuesto por cuenta de cada tier. Úsala cuando pidan cómo subir una lista de empresas a LinkedIn Ads, preparar una audiencia de cuentas para una campaña ABM, montar listas de empresas por tier, arreglar una lista que empareja poco o decidir qué mensaje va a cada grupo de cuentas objetivo.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/listas-abm-para-paid-social
---

# Listas de empresas para campañas ABM

Esta skill entrega el fichero de cuentas listo para subir como audiencia de empresas, repartido por tier, con el mensaje y la oferta de cada tier y la lista de las cuentas que probablemente no van a emparejar. No lanza campañas, no se conecta a ninguna plataforma y no busca cuentas nuevas: trabaja con el listado que le pasen.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **El listado de cuentas objetivo**, en CSV o pegado, con los nombres exactos de las columnas que trae y un identificador por fila. Vale un export del CRM, una lista de prospección o una hoja hecha a mano.
2. **La plataforma destino** y si pueden descargar su plantilla de subida de empresas. Lo que acepte esa plantilla manda sobre cualquier columna que propongas.
3. **Qué venden, a quién y con qué ticket medio**, en tres líneas.
4. **Presupuesto mensual y durante cuántos meses** va a estar viva la campaña.
5. **Las listas de exclusión**: clientes actuales, oportunidades abiertas, competidores, partners y proveedores.
6. **El criterio de prioridad**: si ya tienen un scoring de ajuste, que lo pasen; si no, las tres o cuatro cosas que hacen prioritaria a una cuenta (sector, tamaño, señal reciente, parecido a un cliente ganado).

Opcional y muy útil: estado de cada cuenta en el CRM, empleados, sector, país, señales con su fecha, comité de compra y las ofertas disponibles.

Si no hay listas de exclusión, dilo en la primera línea: se puede entregar igual, pero vas a pagar por enseñar anuncios de captación a tus propios clientes. Si el listado no trae web ni dominio, avisa de que el emparejamiento va a ser bajo y de que resolver eso es el primer trabajo, no subir el fichero.

## Proceso

### Paso 1. Fija qué cuenta como una cuenta

Es la decisión que más cambia el resultado y casi nadie la toma. Pregunta por los grupos y las filiales: ¿el presupuesto y la decisión están en la filial o en la matriz? Si deciden en la filial, cada filial es una cuenta con su país y su dominio local si lo tiene. Si decide la matriz, es una sola cuenta y las filiales son variantes del mismo registro.

Esto condiciona el resto: si tratas al grupo como una cuenta y la plataforma empareja por el dominio corporativo, impactarás también a empleados de países donde no vendes. Eso se recorta con la ubicación de la campaña, no con la lista, y conviene dejarlo escrito.

Congela el original: columna `id_original` y columnas de trabajo nuevas, nunca encima de lo que te han pasado.

### Paso 2. Deja nombre y dominio en condiciones de emparejar

El emparejamiento se hace contra lo que la plataforma tiene registrado de cada empresa, no contra lo que tú escribas. El dominio raíz es la señal más fuerte, así que trabaja con él:

- Dominio en minúsculas, sin protocolo, sin `www`, sin ruta ni parámetros. Cuidado con los sufijos compuestos tipo `com.es` o `co.uk`: no cortes a ciegas.
- Fuera los dominios de correo genéricos, de redes sociales y de directorios. Un contacto con correo gratuito no aporta dominio.
- Nombre comercial, con la grafía que usa la marca, sin forma jurídica, sin ciudad, sin departamento y sin códigos internos.
- País en código ISO de dos letras, decidido por la sede, no por la extensión del dominio.

Si el fichero viene con variantes del mismo cliente, departamentos y ruido por todas partes, haz antes la limpieza completa con la [skill de normalizar nombres de empresa y dominios](https://www.growth-scaleit.com/skills/normalizar-nombres-empresa-dominios) y vuelve aquí con la tabla maestra.

### Paso 3. Duplicados y filiales con criterio de audiencia

Dos filas son la misma cuenta si comparten dominio raíz y, cuando las filiales son cuentas separadas, también el país. El criterio de desempate aquí no es el del CRM, es el del anuncio: si a las dos filas les vas a enseñar el mismo anuncio con la misma oferta, son una cuenta.

Casos que hay que resolver a mano y dejar anotados:

- **Marcas del mismo grupo con dominios distintos**: cuentas separadas, cada una con su tier.
- **Filiales que comparten el dominio corporativo**: si necesitan mensajes distintos, no vas a poder separarlas por lista. Dilo en vez de fingir que se puede, y resuélvelo con ubicación o con idioma del anuncio.
- **Homónimos** en países o sectores sin relación: nunca se funden.

### Paso 4. Aparta lo que no debe recibir estos anuncios

Antes de puntuar nada, saca a una lista de exclusión con su motivo: clientes actuales, oportunidades abiertas (salvo que el plan sea expansión, y entonces van a su propia campaña con otro mensaje), competidores, partners y proveedores, cuentas fuera de la geografía o del idioma de la campaña, cuentas de tamaño fuera de rango y las que no se puedan servir por normativa o por capacidad.

No las borres: columna `motivo_exclusion` y fecha de revisión, porque buena parte vuelve en unos meses.

Marca aparte, como sospechosas de no emparejar, las empresas sin web, muy pequeñas o muy locales. No se confirma hasta el paso 6, pero conviene contarlas antes para que el tamaño de la audiencia no sorprenda a nadie.

### Paso 5. Reparte por tier

Cada tier se define por dos cosas: cuánto encaja la cuenta y cuánto sabes de ella.

- **Tier 1**: ajuste alto, señal reciente y fechada o relación previa, y comité identificado. Son las que ventas trabajaría una a una.
- **Tier 2**: ajuste alto, sin señal y sin contacto previo. Suele ser el grueso.
- **Tier 3**: ajuste medio o parecido a un cliente sin confirmar. Volumen y notoriedad.

Si no hay criterio de ajuste, constrúyelo antes con la [skill de scoring de ajuste al ICP](https://www.growth-scaleit.com/skills/icp-scoring-ajuste-cuenta): un tier repartido a ojo es un reparto alfabético con otro nombre.

Umbral operativo: un tier solo merece campaña propia si le quedan suficientes cuentas emparejadas para que la plataforma acepte la audiencia y suficiente presupuesto para repetirse. Si el Tier 1 son 25 cuentas, no es una campaña de paid: es una lista para ventas, y en paid va junto al Tier 2 o solo como retargeting. El error típico es partir el mismo presupuesto en tres campañas y que no aprenda ninguna.

Calcula y enseña el gasto por cuenta y mes de cada tier. Si sale una cifra con la que no se puede impactar varias veces al comité entero, ese tier tiene demasiadas cuentas para ese presupuesto: recorta cuentas antes que repartir más fino.

### Paso 6. Prepara el fichero y cuenta cuántas sobreviven

- Una fila por cuenta, codificación UTF-8, un solo valor por celda, sin fórmulas, sin filas vacías y sin columnas de notas internas.
- Rellena la plantilla de la plataforma, no una inventada por ti. Comprueba en su documentación qué columnas acepta, cuáles son obligatorias, cuál es el mínimo de cuentas y cuánto tarda el procesado: eso cambia y no se adivina.
- Un fichero por tier, con el tier, la fecha y la versión en el nombre.
- Al terminar, la plataforma dice cuántas empresas ha emparejado. Esa cifra, y no la del CSV, es tu audiencia real: con ella se rehacen los cálculos del paso 5.
- Las que no emparejan se revisan una vez (dominio, nombre, filial) y, si siguen fuera, pasan a una lista B para otros canales. No las fuerces con nombres aproximados.

### Paso 7. Mensaje y oferta por tier

Monta una tabla por tier con ángulo, prueba que lo sostiene, oferta y CTA, formato, ventana y frecuencia, y quién hace el seguimiento.

La regla que evita el error más común: el mensaje cambia entre tiers solo si cambia el motivo de compra. Si el motivo es el mismo, lo que cambia es el compromiso que pides. El Tier 1 puede pedir una reunión porque hay alguien de ventas detrás; el Tier 3 pide un clic.

No metas el nombre de la empresa en el creativo salvo que la lista sea corta y haya tiempo real para producirlo y revisarlo. Y toda cuenta de Tier 1 que recibe anuncios tiene que tener dueño en ventas y fecha de aviso de arranque: un anuncio sin nadie detrás no es ABM, es display.

### Paso 8. Mantenimiento y exclusiones cruzadas

Las listas se pudren. Deja fijada la cadencia de repaso y qué pasa en cada uno: las cuentas que abren oportunidad salen de captación, las ganadas salen del todo, las que llevan meses sin ninguna señal bajan de tier.

Deja escritas las exclusiones cruzadas para que una cuenta no esté en dos tiers a la vez, y un registro de versiones con qué fichero se subió, cuándo y cuántas emparejaron. Sin ese registro, dentro de dos meses no se puede comparar nada.

## Qué entregas

1. **Resumen** en cinco líneas: cuentas de entrada, únicas tras deduplicar, excluidas, reparto por tier y cuántas se espera que no emparejen.
2. **Fichero para subir**, una tabla por tier, solo con las columnas de la plantilla de la plataforma, más el `id_original` en una columna aparte que no se sube.
3. **Tabla de cuentas**: `id_original`, `nombre_canonico`, `dominio_raiz`, `pais`, `tier`, motivo del tier, señal con su fecha, estado en el CRM y dueño en ventas.
4. **Excluidas**: cuenta, motivo y fecha de revisión.
5. **Revisión manual**: filiales, homónimos y casos sin dominio, con el dato que haría falta para decidir.
6. **Plan por tier**: cuentas, presupuesto mensual, gasto por cuenta y mes, ángulo, oferta, formato, ventana, frecuencia y exclusiones cruzadas.
7. **Checklist antes de subir** y registro de versión, con el hueco para anotar cuántas emparejaron.
8. **Supuestos y límites**: lo marcado como supuesto y lo que falta por comprobar.

## Reglas

- No inventes dominios, países, sectores ni tamaños de empresa. Lo que no está en el fichero va a "falta el dato", no a una suposición silenciosa.
- Marca con "[supuesto]" todo tier asignado sin dato de ajuste y toda relación entre empresas que no venga de un dominio o un identificador fiscal.
- No inventes tasas de emparejamiento, mínimos de audiencia, nombres de menús ni tiempos de procesado. Describe lo que el usuario sube y pídele que confirme los límites en la documentación oficial de su plataforma.
- No prometas resultados, ni CPL, ni reuniones, ni porcentaje de cuentas que se van a abrir.
- No des por buena una lista que no haya pasado por las exclusiones, aunque haya prisa.
- No montes un tier por tenerlo: si no sostiene presupuesto ni mínimo de audiencia, júntalo con el siguiente y explica por qué.
- No sobrescribas el fichero original ni propongas borrar cuentas del CRM. Esta skill prepara una audiencia.
