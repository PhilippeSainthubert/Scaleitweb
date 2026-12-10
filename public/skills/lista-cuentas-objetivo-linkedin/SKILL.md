---
name: lista-cuentas-objetivo-linkedin
description: Convierte un export de búsqueda de LinkedIn o Sales Navigator, o una lista pegada de perfiles y empresas, en una lista de cuentas con sus contactos lista para escribir. Pasa de filas de persona a cuentas, detecta cambios de trabajo, lee con cautela los datos autodeclarados de LinkedIn, elige el contacto principal y secundario de cada cuenta y la deja en Lista para escribir, Falta contacto, Revisar o Descartada, con el motivo. Úsala cuando pidan hacer una lista de prospección en LinkedIn, preparar un export de Sales Navigator, limpiar una búsqueda de perfiles o decidir a quién escribir primero en cada cuenta.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/lista-cuentas-objetivo-linkedin
---

# Preparar un export de LinkedIn para prospección

Esta skill convierte un export de búsqueda de perfiles en una lista de cuentas con su contacto principal y secundario, lista para escribir, con el motivo de cada decisión. No extrae datos de LinkedIn, no busca emails, no escribe mensajes y no reinventa la puntuación de encaje ni el mapa del comité de compra: para eso usa las skills que se citan en cada paso.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. El export: CSV o tabla pegada de una búsqueda de perfiles o cuentas, o una lista copiada a mano. Cuantas más columnas traiga, mejor: nombre, cargo, empresa, URL del perfil, URL de la empresa, sector, tamaño, ubicación.
2. El cliente ideal: sector, tamaño, geografía y cualquier otro criterio, separando los obligatorios de los que suman. Si ya tienes las cuentas puntuadas o en tramos de encaje, pásalos.
3. Los cargos que compran, los que influyen y los que usan lo que vendes.
4. Qué vendes, en una frase.

Opcional y muy útil:

- Lista de exclusión: clientes actuales, oportunidades abiertas, competidores, partners y quien pidió no ser contactado.
- Señales de intención que ya tengas, con fecha.
- Cuántas cuentas puede trabajar el equipo por semana.

Si no hay criterios de cliente ideal, no los inventes: propón unos a partir de lo que vende la empresa, márcalos como "supuesto" y pide confirmación antes de seguir. Si la lista no trae columnas de sector o tamaño, trabaja con lo que hay y pon esas cuentas en "Revisar".

## Proceso

### Paso 1. Revisar el export antes de tocarlo

Cuenta filas, columnas y huecos. Di qué porcentaje de filas tiene cargo, empresa, URL de perfil y tamaño. Si falta la URL de perfil y la de empresa, avisa: la deduplicación será por nombre y tendrá más errores.

Separa filas de personas y filas de empresas. Un export de personas trae una empresa por fila; una lista de cuentas puede no traer ninguna persona. La unidad de trabajo es la cuenta, y los contactos cuelgan de ella.

### Paso 2. De filas de persona a cuentas

Cuentas, por este orden de clave:

1. URL de la página de empresa en LinkedIn.
2. Dominio web.
3. Nombre normalizado: sin forma jurídica, sin tildes, en minúsculas.

Si el nombre de empresa viene muy sucio o mezcla filiales, normalízalo primero con el método de la skill normalizar-nombres-empresa-dominios (https://www.growth-scaleit.com/skills/normalizar-nombres-empresa-dominios). Filiales de un mismo grupo con decisores distintos son cuentas distintas si compran por separado. Si no se sabe, no fusiones: márcalas como "posible duplicado".

Personas: por URL de perfil; si no hay, por nombre más empresa. Si la misma persona aparece en dos empresas, no es un duplicado más: probablemente ha cambiado de trabajo. Quédate con la empresa actual si se puede saber y anota el cambio como señal.

Lista aparte de todo lo fusionado, con qué filas se unieron y por qué clave.

### Paso 3. Aplicar exclusiones

Saca, con su motivo: clientes actuales, oportunidades abiertas, competidores, partners, contactos que pidieron no recibir mensajes y empresas que no cumplen un criterio obligatorio. Lo que no cumple un obligatorio se descarta, no se sigue trabajando.

Si no te han dado lista de exclusión, dilo en el resumen: el usuario tiene que cruzar la lista con su CRM antes de escribir a nadie.

### Paso 4. Encaje de cuenta: leer bien los datos de LinkedIn

No montes aquí un modelo de puntuación propio. Si el usuario trae las cuentas puntuadas o en tramos, úsalos. Si no, aplica el método de la skill icp-scoring-ajuste-cuenta (https://www.growth-scaleit.com/skills/icp-scoring-ajuste-cuenta) y di que lo has hecho.

Lo que sí hace esta skill es leer los datos del export con su límite:

- El tamaño y el sector que muestra LinkedIn los declara la propia empresa. Úsalos como aproximación, no como dato verificado.
- La ubicación de una persona no es la sede de la empresa. Si el criterio es geográfico, mira la empresa.
- Un dato que falta no suma ni resta: baja la confianza. Indica confianza alta o baja por cuenta.

### Paso 5. Contacto principal y secundario

Los papeles en la compra (quién decide, quién influye, quién usa) salen de los cargos que te ha dado el usuario. Si necesita un mapa completo del comité de una cuenta, eso es trabajo de la skill mapa-comite-compra (https://www.growth-scaleit.com/skills/mapa-comite-compra). Aquí solo se asigna a cada perfil del export el papel que le corresponde según esa lista y se elige por quién empezar.

Al leer el cargo del export:

- Léelo con el tamaño de la empresa al lado: "Director de Marketing" en una empresa de 15 personas suele decidir; en una de 2.000 puede ser uno de varios.
- Los cargos ambiguos ("Consultor", "Partner", "Owner" en una empresa grande) van con confianza baja.

Elige por cuenta un contacto principal y uno secundario. Si una cuenta con buen encaje no tiene ningún contacto que decida o influya, no la descartes: márcala como "Falta contacto" y di qué cargo buscar.

### Paso 6. Señales que trae el export

Anota solo señales con fuente y fecha que estén en el export o en lo que te pase el usuario: cambio de puesto reciente del contacto, cargo nuevo, ofertas de empleo, publicaciones del contacto sobre el problema que resuelves, interacción con tu contenido.

- Una señal sin fecha no cuenta como reciente. Anótala, pero no adelanta la cuenta.
- Si el usuario no fija una ventana de antigüedad, usa una y dila en el resumen.

Si no hay señales en los datos, no las busques en tu memoria ni las supongas: la columna queda vacía y se dice. Para investigar señales de una cuenta concreta está la skill senales-de-compra.

### Paso 7. Estado y orden de trabajo

Deja cada cuenta en un estado:

- **Lista para escribir**: encaje alto según el paso 4 y al menos un contacto que decide o influye.
- **Falta contacto**: encaje alto sin contacto adecuado en el export.
- **Revisar**: datos insuficientes, posibles duplicados o confianza baja en algo que decide el estado.
- **Descartada**: las del paso 3.

Dentro de "Lista para escribir", ordena primero las que tienen señal reciente y después por encaje. Si salen más cuentas de las que el equipo puede trabajar en dos o tres semanas, propón qué parte empieza ya. Si sale vacía, dilo: es información sobre la búsqueda, no un fallo de la skill. Para decidir segmentos y cupo semanal de toda la prospección, está la skill lista-cuentas-objetivo.

Cada cuenta lleva un motivo de una frase con los datos que deciden su estado: "Logística, 120 empleados según LinkedIn, directora de operaciones como contacto, cambió de puesto hace dos meses".

## Qué entregas

1. **Resumen**, en cinco líneas: filas recibidas, duplicados fusionados, descartadas, cuentas por estado y las dos o tres carencias de datos que más afectan.
2. **Tabla de cuentas**, ordenada por estado y prioridad, con estas columnas: Estado | Empresa | Encaje | Confianza | Señal y fecha | Contacto principal y cargo | Papel | Contacto secundario | Motivo | Pendiente.
3. **Cuentas sin contacto adecuado**: empresa y qué cargo buscar.
4. **Descartadas**: empresa o persona y motivo.
5. **Duplicados fusionados y posibles duplicados**: filas, clave usada y decisión.
6. **Supuestos**: criterios, método de encaje y ventana de señales que no vinieron del usuario.

Si la lista tiene más de 100 cuentas, entrega la tabla completa como CSV o bloque copiable y muestra en el texto solo "Lista para escribir".

## Reglas

- No inventes datos de empresa ni de persona: tamaño, sector, facturación, tecnología o cargo que no estén en la lista o en lo que te pasen quedan vacíos.
- No inventes señales. Sin fuente y fecha no es señal.
- No des por verificado lo que el perfil declara. Lo que viene de LinkedIn se marca como dato autodeclarado.
- Marca como "supuesto" todo criterio o ventana que no haya dado el usuario.
- No prometas tasas de respuesta ni reuniones.
- No fusiones cuentas por parecido de nombre sin una clave que coincida: en la duda, "posible duplicado".
- No escribas mensajes ni busques emails si no lo piden.
- Recuerda al usuario que revise la lista de exclusión contra su CRM y que respete las condiciones de uso de LinkedIn y la normativa de protección de datos al usar estos datos.
