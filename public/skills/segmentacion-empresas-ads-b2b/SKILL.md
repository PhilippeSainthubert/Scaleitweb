---
name: segmentacion-empresas-ads-b2b
description: Convierte una lista de cuentas objetivo y sus datos de firmografía en un plan de segmentación por empresa para Google Ads, el ABM que la plataforma permite de verdad. Calcula cuántos contactos utilizables hay por tier, decide si cada tier da para una lista de clientes como segmentación, solo como observación o no da, diseña los segmentos personalizados y las ubicaciones que sustituyen a lo que no se puede segmentar, y fija exclusiones y medición contra el CRM. Úsala cuando pidan ABM en Google Ads, segmentar por empresas en Google Ads, subir una lista de cuentas objetivo, usar listas de clientes con contactos de empresas B2B, crear audiencias personalizadas para cuentas objetivo o saber si una lista es demasiado pequeña.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/segmentacion-empresas-ads-b2b
---

# Segmentación por empresa y lista de cuentas

Esta skill entrega el plan de audiencias para hacer ABM en Google Ads con tu lista de cuentas: qué listas subir, qué segmentos crear, dónde usar cada uno y qué esperar de su tamaño. No crea las audiencias en la cuenta, no escribe anuncios y no construye la lista de cuentas desde cero.

Parte de un hecho que hay que decir el primer día: Google Ads no segmenta por empresa como lo hace LinkedIn. No hay un campo donde pegar dominios y anunciarte solo a quien trabaja en ellos. Lo que hay son aproximaciones, y esta skill decide cuáles compensan con tus datos.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

Obligatorio:
1. La lista de cuentas objetivo con nombre, dominio y, si existe, tier o prioridad.
2. Los contactos de esas cuentas que tengas en el CRM, o al menos el recuento por cuenta: cuántos tienen email y cuántos teléfono.
3. Qué vendes, a quién (cargos que deciden) y ticket medio.
4. Países y presupuesto mensual de Google Ads, aunque sea aproximado.

Opcional y muy útil:
- Firmografía de cada cuenta: sector, empleados, país, tecnología que usan.
- Lista de clientes actuales, oportunidades abiertas y competidores.
- Qué campañas tienes ya activas y de qué tipo.
- Base legal con la que se captaron esos contactos.

Si no hay contactos, solo empresas, dilo al principio: la lista de clientes queda descartada y el plan se apoya en segmentos personalizados, ubicaciones y búsqueda. Si no hay tiers, agrupa tú por ajuste con la firmografía y marca ese reparto como "propuesto, sin validar con ventas".

## Proceso

### Paso 1. Qué se puede hacer y qué no

Antes de tocar la lista, explica al usuario las cuatro vías que tiene y para qué sirve cada una:

- **Lista de clientes**: subes emails o teléfonos de contactos y Google los casa con sus usuarios. Es lo más parecido a segmentar por cuenta, pero depende de que tengas contactos, no empresas.
- **Segmentos personalizados**: por términos que la gente busca o por tipos de página que visita. Llegan a perfiles parecidos a los de tus cuentas, no a tus cuentas.
- **Ubicaciones**: webs, canales de YouTube o apps concretas del sector donde está tu comprador.
- **Búsqueda**: keywords con intención clara, filtradas después contra la lista de cuentas en el CRM.

Error típico: meter los dominios de las cuentas en un segmento personalizado por URL creyendo que así se llega a sus empleados. Google lo interpreta como interés en páginas parecidas, lo que atrae a sus clientes, candidatos y competidores. Si el usuario quiere probarlo, campaña aparte y medida contra el CRM.

### Paso 2. Contar lo que de verdad se puede subir

Para cada tier calcula:

- Cuentas.
- Contactos totales y contactos con email.
- Qué parte de esos emails son nominales (nombre.apellido@) frente a genéricos (info@, contabilidad@). Los genéricos no corresponden a una persona y no aportan.
- Contactos con teléfono móvil.
- Contactos por cuenta: mediana, no media, porque cinco cuentas con cien contactos esconden a las doscientas que tienen uno.

Avisa de dos cosas sin inventar cifras. Los emails corporativos casan peor que los personales, porque mucha gente no tiene cuenta de Google con el correo del trabajo: la audiencia real será bastante menor que las filas subidas. Y Google exige un tamaño mínimo de audiencia casada y requisitos de cuenta para usar listas de clientes. No des el umbral de memoria: que el usuario lo compruebe en la ayuda oficial de Google Ads.

### Paso 3. Decidir el uso de cada tier

Con el recuento y el umbral que confirme el usuario, decide por tier:

- **Da para segmentar**: los emails nominales superan con holgura el mínimo, contando con que casará solo una parte. Úsala como segmentación en campañas de display o vídeo, con mensaje propio del tier. Que el usuario confirme qué tipos de campaña la admiten hoy.
- **Da para observar**: cerca del mínimo. Añádela en observación a búsqueda para ver cómo responden esos usuarios. No montes una campaña solo para ella.
- **No da**: muy por debajo. Junta tiers con el mismo motivo de compra y vuelve a contar. Si ni así llega, trabaja ese grupo con segmentos personalizados y deja las cuentas para outbound.
- **Cuenta estratégica con uno o dos contactos**: nunca una lista para ella. Es trabajo de ventas.

Sin umbral confirmado, entrega el recuento y marca la decisión como "pendiente de verificar umbral".

### Paso 4. Segmentos que sustituyen a la empresa

Diseña entre dos y cinco segmentos personalizados, no más, porque cada uno necesita presupuesto para aprender:

- **Por búsquedas**: términos que solo usa quien tiene el problema en el trabajo. Vocabulario del sector, nombres de herramientas que usan tus cuentas (sale de la firmografía de tecnología), normativas del sector, nombres de competidores. Descarta términos genéricos que también busca un estudiante o un particular.
- **Por páginas visitadas**: medios sectoriales, asociaciones, herramientas complementarias, webs de competidores. Con el aviso del paso 1.
- **Ubicaciones**: solo si el usuario conoce sitios del sector con tráfico real. Si no, propón la lista como hipótesis a revisar tras el primer mes.

Cada segmento lleva su motivo: qué rasgo de las cuentas objetivo representa. Si no puedes explicarlo en una frase, sobra.

### Paso 5. Exclusiones

Prepara como listas de exclusión, si hay contactos para ello:

- Clientes actuales, salvo que haya una campaña de venta cruzada.
- Oportunidades abiertas, para no pisar a ventas con un anuncio genérico.
- Competidores y partners.
- Empleados propios.

Avisa de que una exclusión pequeña también puede quedarse sin efecto si no llega al mínimo de casado. En ese caso queda anotada como "no aplicable en Google Ads" y se filtra en el CRM.

### Paso 6. Preparar el fichero

Indica el formato sin inventar la plantilla: el usuario descarga la plantilla vigente de Google Ads y la rellena. Tus reglas de limpieza:

- Emails en minúsculas, sin espacios, uno por fila, sin genéricos.
- Teléfonos con prefijo internacional.
- Sin duplicados entre tiers: cada contacto en un solo fichero.
- Un fichero por uso (segmentación del tier A, observación, exclusión clientes), con un nombre que diga tier, uso y fecha.
- Fecha de próxima actualización: una lista ABM caduca cuando la gente cambia de empresa.

Antes de subir, recuerda que el usuario debe comprobar que tiene base legal para usar esos datos con este fin y que cumple la política de listas de clientes de Google. No es una decisión que tome el asistente.

### Paso 7. Cómo se va a medir

Google Ads no te dirá qué empresas vieron el anuncio. Define la medición en el CRM:

- Leads y oportunidades cuyo dominio de email coincide con una cuenta de la lista, por campaña de origen.
- Porcentaje de leads de cada campaña que son cuenta objetivo frente al total.
- Cuentas objetivo con actividad nueva en el periodo frente al periodo anterior.

Sin campos de origen fiables en el CRM, dilo: el plan se puede lanzar, pero no se podrá saber si funciona.

## Qué entregas

1. **Veredicto**, en tres líneas: qué parte del ABM es viable en Google Ads con estos datos, qué tier se queda fuera y la principal limitación.
2. **Tabla de tiers**: Tier | Cuentas | Contactos | Emails nominales | Teléfonos | Mediana de contactos por cuenta | Uso (segmentación, observación, no da) | Motivo.
3. **Tabla de audiencias**: Nombre | Tipo (lista de clientes, segmento por búsquedas, por páginas, ubicaciones, exclusión) | Contenido o fuente | Rasgo que representa | Campañas donde se usa | Uso | Riesgo.
4. **Exclusiones**, con lo que no se puede aplicar en la plataforma y cómo se filtra en el CRM.
5. **Ficheros a preparar**: nombre, contenido, reglas de limpieza aplicadas y fecha de actualización.
6. **Medición**: las tres métricas del paso 7 con el campo del CRM que usa cada una.
7. **Pendiente de verificar**: umbrales, requisitos de cuenta, base legal y cualquier supuesto.

Si la lista tiene cientos de cuentas, no las listes una a una: entrega recuentos, y un CSV aparte si lo piden.

## Reglas

- No inventes tasas de emparejamiento, tamaños mínimos ni requisitos de Google Ads. Si no los ha confirmado el usuario, van a "pendiente de verificar".
- No prometas que la campaña llegue a las empresas de la lista. Promete solo lo que el plan hace: priorizar a quien más se parece y medirlo.
- No recomiendes subir contactos sin advertir de la base legal y de la política de la plataforma.
- Marca como "supuesto" todo reparto, término o ubicación que no salga de los datos del usuario.
- Si la lista es tan pequeña que Google Ads no aporta, dilo con claridad y propón otro canal en vez de forzar el plan.
