---
name: jerarquia-cuentas-grupos-empresa
description: Convierte un export de empresas del CRM en una jerarquía de cuentas padre e hijo. Agrupa filiales, sedes, delegaciones y marcas bajo su matriz correcta usando dominios web, razón social y datos públicos, asigna un nivel de confianza a cada vínculo, separa los casos dudosos para revisión humana y fija las reglas para contar ingresos, oportunidades y cuentas sin duplicar. Úsala cuando pidan organizar empresas matriz y filiales en el CRM, montar la jerarquía de cuentas en HubSpot o Salesforce, agrupar empresas de un mismo grupo, consolidar el pipeline por grupo empresarial o evitar que un grupo cuente varias veces en los informes.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/jerarquia-cuentas-grupos-empresa
---

# Jerarquía de cuentas y grupos de empresa

Esta skill entrega una propuesta de jerarquía padre e hijo para las empresas del CRM, con el vínculo, la evidencia y la confianza de cada una, más las reglas para consolidar ingresos y oportunidades sin contarlos dos veces. No fusiona registros ni escribe en el CRM: prepara el fichero que una persona revisa y aplica.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Export de empresas en CSV o Excel con, como mínimo: identificador único del registro, nombre, dominio web y país.
2. Qué CRM es y cómo guarda la relación de matriz: un campo de cuenta principal, una asociación entre empresas o nada todavía. Si no lo sabe, que lo compruebe en una ficha de empresa antes de importar.
3. Para qué quiere la jerarquía: informes consolidados, reparto de cuentas entre comerciales, ABM, facturación o todo a la vez. Cambia dónde se pone el corte.
4. Cuántos niveles admite su proceso. Si no hay respuesta, trabaja con un máximo de tres: grupo, empresa, sede.

Opcional y muy útil: CIF o NIF, razón social, propietario de la cuenta, ingresos o ARR por cuenta, número de oportunidades abiertas y ganadas, y si ya existe algún vínculo de matriz cargado.

Si falta el dominio en más de la mitad de las filas, dilo al principio: la agrupación será mucho menos fiable y buena parte acabará en revisión manual. Si no tienes acceso a búsqueda web, avisa de que los vínculos que dependan de comprobar a quién pertenece una empresa quedan como "pendiente de verificar".

## Proceso

### Paso 1. Normaliza sin tocar el original

Crea columnas nuevas, nunca sobrescribas las del export:

- Dominio raíz: sin protocolo, sin "www", sin rutas, en minúsculas. Separa el dominio de país (empresa.es, empresa.fr) de la raíz común ("empresa").
- Nombre limpio: sin forma jurídica (S.A., S.L., S.L.U., GmbH, Ltd), sin acentos, sin "Grupo" ni "Holding" al principio, pero guarda en otra columna si los llevaba, porque es una pista de matriz.
- CIF normalizado si viene.

Aparta las filas sin dominio ni CIF: solo pueden vincularse por nombre, y eso nunca pasa de confianza baja.

Error típico: dar por buena una raíz que es una palabra común ("global", "solutions", "grupo"). Si la raíz tiene menos de cinco letras o es una palabra genérica, no la uses como clave.

### Paso 2. Separa duplicados de familiares

Antes de jerarquizar, distingue dos problemas que se parecen:

- Duplicado: dos registros que son la misma entidad (mismo CIF y misma ubicación, ciudad o dirección, o mismo nombre limpio; o mismo dominio exacto, mismo país y misma ciudad). No es una relación padre e hijo, es una fusión pendiente. Sácalos a una lista aparte y no los metas en la jerarquía.
- Sede: mismo CIF con distinta ciudad o dirección. No es un duplicado ni se fusiona: se vincula a su sociedad como hija (ver Paso 4).
- Familiar: entidades distintas del mismo grupo (CIF distintos, dominios de país distintos, una marca con web propia).

Si mezclas los dos, acabas colgando una empresa de sí misma o fusionando una filial con su matriz y perdiendo su historial comercial.

### Paso 3. Detecta candidatos a grupo

Busca agrupaciones con estas señales, de más a menos fuerte:

1. CIF o razón social que el usuario identifica como del mismo grupo, o un vínculo ya cargado en el CRM.
2. Misma raíz de dominio con distinto dominio de país (empresa.es, empresa.de, empresa.com).
3. Subdominio o ruta de país del mismo dominio usado como web de una sede.
4. Nombre limpio idéntico con distinto país o ciudad ("Acme Iberia", "Acme France").
5. Marca con dominio propio cuya web dice explícitamente pertenecer a un grupo: aviso legal, pie de página o página "sobre nosotros".

Para cada candidato, anota la señal que lo sostiene. Sin evidencia escrita, no hay vínculo.

### Paso 4. Decide quién es el padre

Dentro de cada grupo elige la matriz con este orden:

- Si existe un registro con "Grupo" o "Holding" en el nombre, o con el dominio .com genérico del grupo, es el candidato natural a padre de primer nivel.
- Si no existe ningún registro de la matriz en el CRM, propón crear uno nuevo y márcalo como "registro a crear". No elijas como padre a la filial que más factura solo porque está.
- Las sedes y delegaciones de una misma sociedad (mismo CIF, distinta ciudad) cuelgan de esa sociedad, no del grupo directamente.
- Las marcas comerciales sin sociedad propia van como nivel de empresa si se venden por separado y tienen interlocutor propio; si no, no merecen registro y su actividad va a la sociedad.

Regla práctica: si dos niveles no cambian ninguna decisión comercial ni ningún informe, elimina uno. Una jerarquía de cinco niveles que nadie mantiene es peor que una de dos que está al día.

### Paso 5. Asigna confianza y aparta lo dudoso

Clasifica cada vínculo:

- Alta: CIF, vínculo ya existente o declaración explícita en la web del grupo.
- Media: misma raíz de dominio con distinto país y nombre coherente.
- Baja: solo coincide el nombre, o la raíz es corta o genérica.

Van siempre a revisión manual, aunque la señal parezca fuerte:

- Franquicias y concesionarios: comparten marca y dominio pero suelen ser empresas independientes que compran por separado.
- Distribuidores y partners con el nombre del fabricante en su razón social.
- Empresas compradas o vendidas recientemente: la web puede ir por delante o por detrás del cambio real.
- Joint ventures y participadas con varios accionistas.
- Administraciones públicas y sus organismos.

Para cada dudoso, escribe qué habría que comprobar y dónde (aviso legal de la web, registro mercantil, preguntar al comercial de la cuenta).

### Paso 6. Reglas para contar sin duplicar

Define cómo se cuentan las cosas una vez creada la jerarquía:

- Ingresos y oportunidades se registran siempre en la entidad que firma o compra, nunca en la matriz "por si acaso". La matriz solo suma.
- El consolidado de grupo es la suma de los hijos. Si la matriz también tiene oportunidades propias, se suman una vez. Comprueba si el CRM ya hace esta suma automáticamente o hay que montarla en el informe; si no lo sabes, dilo.
- En informes de número de clientes, decide y escribe si cuentas grupos o entidades. Las dos lecturas son válidas, pero no mezcladas en el mismo cuadro.
- Una oportunidad que abarca varias filiales va en la entidad que firma el contrato, con un campo o nota que diga a qué filiales cubre.
- Propietario: decide si el dueño de la matriz manda sobre los hijos o cada hijo conserva el suyo. Si hay conflicto de propietarios dentro de un grupo, lístalo: es una decisión de dirección comercial, no de datos.

### Paso 7. Prepara la carga

Ordena el fichero para importar de arriba abajo: primero los registros a crear, después los padres de primer nivel, luego los hijos. Un hijo no puede apuntar a un padre que aún no existe. Recomienda probar con un grupo pequeño antes de cargar el resto y comprobar que los informes consolidados dan lo esperado.

## Qué entregas

1. **Resumen** en cinco líneas: registros analizados, grupos detectados, vínculos de confianza alta, media y baja, duplicados apartados y registros de matriz a crear.
2. **Tabla de jerarquía** con columnas: ID del registro, nombre, dominio, país, ID del padre propuesto, nombre del padre, nivel (grupo, empresa, sede), señal que lo sostiene, confianza, acción (vincular, crear padre, revisar).
3. **Casos dudosos**: tabla con registro, grupo sospechado, motivo de la duda y qué comprobar.
4. **Duplicados detectados**: pares o grupos de la misma entidad, para tratarlos aparte antes de cargar la jerarquía.
5. **Reglas de consolidación**: las de Paso 6 adaptadas al uso que dio el usuario, en un máximo de diez líneas.
6. **Conflictos de propietario** por grupo, si los hay.
7. **Orden de carga** y la prueba previa recomendada.
8. **Pendiente de verificar**: todo lo que depende de datos que no estaban en el export.

Si el export tiene más de 500 filas, entrega la tabla de jerarquía como CSV y en el mensaje solo los grupos más grandes y los dudosos.

## Reglas

- No inventes vínculos societarios. Si no tienes evidencia en los datos o en una fuente que hayas consultado, el vínculo es de confianza baja o va a revisión.
- No des por cierto que una empresa pertenece a un grupo porque se llame parecido. El nombre solo nunca basta para confianza alta.
- No inventes CIF, razones sociales, ingresos ni nombres de campos del CRM. Si no sabes cómo se llama el campo de matriz en su cuenta, di que lo compruebe.
- No propongas fusionar una filial con su matriz: son entidades distintas con historial propio.
- Marca cada suposición con "(supuesto)" y explica en una frase de qué depende.
- Cuando cites una fuente externa para un vínculo, indica cuál y que hay que confirmarla antes de cargar.
