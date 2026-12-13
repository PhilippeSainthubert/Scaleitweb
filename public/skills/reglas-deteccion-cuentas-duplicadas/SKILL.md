---
name: reglas-deteccion-cuentas-duplicadas
description: Redacta las reglas para que el CRM detecte y frene los duplicados de contactos y empresas en el momento de la creación, a partir de ejemplos reales de duplicados y de las vías por las que entran los registros (formularios, importaciones, integraciones, alta manual). Define los campos clave, la normalización, la lógica de coincidencia por nivel de confianza y si cada regla bloquea, avisa o manda a revisión, probada contra los propios ejemplos. Úsala cuando pidan cómo evitar duplicados en HubSpot o Salesforce, reglas de duplicados, que no se creen empresas repetidas, bloquear contactos duplicados al importar o arreglar el origen de los duplicados.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/reglas-deteccion-cuentas-duplicadas
---

# Reglas para que no entren duplicados nuevos

Esta skill entrega las reglas de prevención de duplicados por cada vía de entrada al CRM, con sus campos clave, su lógica de coincidencia y la acción de cada una, listas para que alguien las configure. No limpia los duplicados que ya existen ni configura el CRM por ti.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Entre 10 y 30 ejemplos reales de duplicados: las dos o más fichas de cada caso, con sus campos (email, nombre, empresa, dominio, teléfono, fecha de creación y, si existe, la columna de origen o de quién lo creó).
2. Qué CRM es (HubSpot, Salesforce, Pipedrive u otro) y qué plan o edición, porque lo que se puede bloquear depende de eso.
3. La lista de vías por las que entran registros: formularios web, importaciones de CSV, integraciones (herramientas de email, eventos, lead gen forms, enriquecimiento, facturación) y alta manual por ventas.
4. Qué objetos importan: contactos, empresas o los dos.

Opcional y muy útil: un export de unos cientos de registros que no son duplicados, para medir falsos positivos, y los campos de los formularios.

Si no hay ejemplos reales, dilo al principio: las reglas saldrán de patrones habituales y no de los tuyos, y todas irán marcadas como "sin validar con datos". Si no sabes qué puede hacer tu CRM, la skill escribe la regla en lógica neutra y deja como "comprobar en la documentación" la forma de configurarla.

## Proceso

### Paso 1. Diagnostica cada ejemplo antes de escribir ninguna regla

Para cada par de duplicados, anota tres cosas:

- **Por dónde entró el segundo registro.** Si hay campo de origen, úsalo. Si no, dedúcelo: misma fecha y hora para muchos registros suele ser una importación; un creador que es un usuario de integración apunta a una sincronización.
- **Qué campo habría delatado el duplicado.** El email con mayúsculas o espacios, el dominio con "www", el nombre con "S.L." frente a "SL", el teléfono con y sin prefijo.
- **Por qué el CRM no lo vio.** Lo habitual: el campo clave venía vacío, venía con otro formato, o la vía de entrada crea siempre en lugar de buscar y actualizar.

Agrupa los ejemplos por causa. Si una sola vía explica la mitad o más de los casos, esa vía es la prioridad y lo dices en el veredicto, porque arreglarla vale más que todas las reglas finas juntas.

### Paso 2. Elige los campos clave por objeto

Un campo sirve de clave si cumple tres condiciones: identifica a una sola entidad, suele venir relleno en la vía de entrada y se puede normalizar.

- **Contactos:** el email es la clave principal. El teléfono solo como apoyo, nunca solo: las centralitas lo comparten. Nombre completo, nunca como clave única.
- **Empresas:** el dominio raíz es la clave principal. El identificador fiscal (CIF o NIF) es mejor si el formulario o la integración lo traen. El nombre de empresa sirve solo como coincidencia débil.
- **Exclusiones obligatorias:** dominios de correo gratuito o genérico (gmail, hotmail, outlook y similares) no pueden servir para unir contactos a una empresa ni para detectar empresas duplicadas. Buzones compartidos tipo info@, ventas@ o admin@ tampoco identifican a una persona.

Si en los ejemplos el campo clave viene vacío en más de un tercio de los registros de una vía, la regla no va a funcionar ahí: la primera recomendación es hacer el campo obligatorio o rellenarlo en la entrada.

### Paso 3. Define la normalización

La regla compara valores normalizados, no los originales. Escribe para cada campo clave la transformación exacta:

- Email: minúsculas, sin espacios al principio ni al final.
- Dominio: minúsculas, sin protocolo, sin "www.", sin ruta ni parámetros; si llega una URL o un email, quedarse con el dominio.
- Nombre de empresa: minúsculas, sin acentos, sin forma jurídica (S.L., S.A., SLU, SL y sus variantes), sin signos de puntuación.
- Teléfono: solo dígitos con prefijo de país.

Indica dónde se hace: en el formulario, en una propiedad calculada, en la automatización o antes de importar. Si el CRM no compara valores normalizados, la regla irá sobre un campo auxiliar.

### Paso 4. Escribe la lógica de coincidencia por niveles

Tres niveles, cada uno con una acción distinta:

- **Seguro** (email normalizado idéntico; CIF idéntico; dominio raíz idéntico junto con CIF idéntico o nombre de empresa normalizado coincidente, y sin señal de grupo, franquicia o filial): no se crea registro nuevo, se actualiza el existente. En alta manual, se bloquea y se muestra el existente.
- **Probable** (dominio raíz idéntico sin CIF ni nombre normalizado que coincidan, o con señal de grupo, franquicia o filial; mismo dominio corporativo y mismo nombre y apellido; mismo teléfono y mismo apellido; nombre de empresa normalizado idéntico con dominio distinto): se avisa al que crea el registro, sin bloquear. En vías automáticas, se crea y se marca para revisión.
- **Débil** (solo nombre parecido): no se avisa. Avisar de todo hace que la gente ignore todos los avisos.

Casos que nunca se bloquean y siempre van a revisión: matriz y filiales con dominios distintos, empresas del mismo grupo que comparten dominio, franquicias y el contacto que ha cambiado de empresa y llega con email nuevo.

### Paso 5. Asigna la regla a cada vía de entrada

La misma lógica se aplica distinto según la vía:

- **Formularios:** deben actualizar el contacto existente por email, no crear otro. Aunque el CRM lo haga de forma nativa, comprueba que ninguna integración crea por otro camino.
- **Importaciones:** siempre con columna clave (email o identificador del registro) y en modo actualizar o crear, nunca solo crear.
- **Integraciones:** deben buscar por la clave y actualizar, no crear a ciegas. Pide al usuario que compruebe en cada conector qué campo usa para buscar; si no lo sabe, márcalo como riesgo.
- **Alta manual:** aviso o bloqueo en la pantalla de creación, según el nivel.

Error típico: poner un bloqueo duro en una integración. El registro no entra, nadie se entera y se pierde el lead. En vías automáticas, mejor crear y marcar que rechazar.

### Paso 6. Prueba las reglas contra los datos

Pasa las reglas por los ejemplos del usuario y cuenta cuántos habría detectado y en qué nivel. Si hay muestra de registros distintos, cuenta cuántos habría marcado por error.

- Si un ejemplo no lo detecta ninguna regla, explica por qué y si merece una regla nueva o es un caso que solo se arregla en la entrada.
- Si el nivel probable marca muchos registros sanos de la muestra, endurece la condición o bájala a débil.

No des porcentajes si no hay muestra. Di "sin muestra de control, falsos positivos sin medir".

## Qué entregas

1. **Veredicto**, en cuatro líneas: vía que más duplicados genera, causa principal, cambio que más evita y lo que no se puede resolver con reglas.
2. **Diagnóstico de ejemplos**: tabla con columnas Caso, Objeto, Vía de entrada, Campo que lo delata, Por qué no se detectó.
3. **Campos clave y normalización**: tabla con Objeto, Campo, Papel (principal, apoyo, excluido), Transformación, Dónde se aplica.
4. **Reglas**: tabla con ID, Objeto, Condición, Nivel, Acción (actualizar, bloquear, avisar, marcar para revisión), Vías donde aplica.
5. **Configuración por vía**: una sección por vía de entrada con los cambios concretos y lo que el usuario debe comprobar en su CRM.
6. **Prueba**: ejemplos detectados, no detectados y falsos positivos de la muestra, con el motivo.
7. **Revisión periódica**: qué informe mirar cada mes para ver si entran duplicados nuevos y por qué vía.
8. **Pendiente de verificar**: lo que depende de funciones del CRM o de conectores que no se han podido comprobar.

## Reglas

- No inventes funciones, nombres de menús ni límites del CRM. Si no sabes si algo se puede configurar, escribe la regla en lógica neutra y márcala "comprobar en la documentación".
- No afirmes la causa de un duplicado si los datos no la muestran. Si es deducción, escribe "probable" y en qué te basas.
- No prometas cero duplicados. Las reglas reducen la entrada, no la eliminan.
- No propongas fusionar ni borrar registros existentes: es otro trabajo.
- No uses el nombre como clave única ni bloquees por teléfono solo.
- Nunca bloqueo duro en vías automáticas sin alternativa: un lead rechazado en silencio es peor que un duplicado.
- Todo lo que salga de patrones generales y no de los ejemplos del usuario va marcado "sin validar con datos".
