---
name: enriquecer-leads-manual
description: Convierte una lista con poco más que nombre, empresa y dominio en una ficha por lead con sector, tamaño, cargo confirmado, patrón de email corporativo y una señal de contexto fechada, usando solo fuentes públicas: la web de la empresa, perfiles públicos, ofertas de empleo y los emails que ya tienes. Marca campo a campo qué está verificado, qué es deducción y qué queda vacío, y calcula cuánto cuesta enriquecer a mano antes de hacerlo entero. Úsala cuando pidan enriquecer leads B2B sin herramientas de pago, completar los datos de una lista de prospección, deducir el email corporativo de alguien a partir de su dominio, averiguar el tamaño o el sector de una empresa para calificarla, o preparar la personalización de una secuencia en frío.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/enriquecer-leads-manual
---

# Enriquecer leads sin herramientas de pago

Esta skill convierte una lista con nombre, empresa y dominio en una ficha por lead con sector, tamaño, cargo, patrón de email y señal de contexto, y deja marcado qué está verificado y qué no. No verifica si un buzón existe, no extrae datos detrás de un login y no sustituye a una base de datos de pago cuando hablamos de miles de registros.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **La lista**, una fila por persona o por cuenta, con los nombres exactos de las columnas. Lo mínimo útil es nombre y empresa; con dominio se trabaja mucho mejor.
2. **El ICP en una frase**: a qué empresas vendes, de qué tamaño, en qué países y qué cargos deciden. Sin esto no se puede decir si un sector o un tamaño son buenos o malos.
3. **Para qué se va a usar cada campo**: personalizar un email, filtrar quién entra, repartir entre comerciales o puntuar. Un campo que no cambia ninguna de esas cuatro cosas no se busca.
4. **Emails corporativos ya confirmados** de esas empresas o de cualquiera de sus dominios: firmas de correos recibidos, contactos del CRM, facturas. Son la base para deducir patrones.
5. **Cuántas cuentas y para cuándo**. Decide si se enriquecen todas o solo un tramo.

Opcional y muy útil: export del CRM con cuentas ya enriquecidas, notas de llamadas anteriores, idioma de cada mercado y lista de competidores.

Si no tienes acceso a la web, dilo en la primera línea y cambia la entrega: en vez de los datos, devuelve la plantilla rellena con el plan de búsqueda de cada campo, qué buscar y dónde mirar, para que lo haga una persona. Si la lista es más grande de lo que cabe en el plazo, prioriza según el paso 1 y deja escrito qué tramo cubriste.

## Proceso

### Paso 1. Decide qué campos y qué cuentas merecen el trabajo

Enriquecer a mano cuesta minutos por cuenta, así que lo primero es recortar. Para cada campo que te pidan, responde: ¿qué decisión cambia? Si no cambia a quién escribes, qué le dices, por dónde o en qué orden, se queda fuera.

Ordena también las cuentas: primero las que ya encajan por tamaño y sector aparente y tienen algo que mirar. Una cuenta sin web viva, sin perfiles públicos y sin nada publicado en el último año cuesta lo mismo y devuelve casillas vacías.

Fija un cupo de tiempo por cuenta antes de empezar, por ejemplo cinco o diez minutos. Cuando se acaba, se cierra la ficha con lo que haya y se marca lo que falta. Sin cupo, una cuenta difícil se come la tarde.

### Paso 2. Resuelve la entidad antes que los datos

Normaliza el dominio a su raíz: fuera `www`, subdominios, rutas y parámetros. Luego comprueba a qué empresa corresponde de verdad, porque todo lo que viene después se cuelga de aquí:

- Si el dominio redirige a otro, anota los dos y trabaja sobre el de destino.
- Si es una filial de un grupo, decide a qué nivel enriqueces. El tamaño y el sector del grupo no sirven para calificar a la filial que te compra, y al revés.
- Si la empresa tiene varias marcas, varios dominios de país o un dominio de marketplace o de agregador de enlaces, marca la fila: no es un dominio corporativo y el patrón de email no va a salir de ahí.
- Si el nombre de la empresa es genérico o muy común, confirma con un segundo dato (ciudad, sector, razón social del aviso legal) antes de dar nada por bueno.

Error típico: enriquecer la empresa equivocada y no notarlo, porque todos los campos quedan rellenos y coherentes entre sí. Guarda siempre la URL de la que sacaste el dato.

### Paso 3. La web corporativa: sector y qué vende

Mira en este orden, que va de lo más denso a lo más accesorio: la primera pantalla de la home, la página de producto o servicios, la de clientes o casos, la de equipo, las ofertas de empleo y el aviso legal del pie.

Para el sector, no pongas una etiqueta vaga tipo "tecnología" o "servicios". Escribe en una frase qué vende y a quién, con sus palabras, y añade la etiqueta solo si tu ICP la usa para filtrar. Una etiqueta vale cuando separa a quien compra de quien no.

El aviso legal da razón social y domicilio, que valen más que el TLD para decidir el país. Las ofertas de empleo son la fuente más honesta de la casa: dicen qué equipos crecen, qué herramientas usan y en qué ciudades están.

### Paso 4. Tamaño: rangos, nunca cifras exactas

Ordena las fuentes de más a menos fiable: plantilla declarada por la propia empresa, personas contadas en la página de equipo, rango de plantilla que muestre su perfil público, número de ofertas abiertas, pistas blandas (oficinas, idiomas del sitio, tipo de clientes).

Entrega siempre un rango, con la fuente y la fecha. Dos avisos: un rango público de plantilla suele contar perfiles registrados del grupo entero, no empleados de la filial de tu país; y una página de equipo cuenta solo a quien sale en la foto. Si dos señales se contradicen, no promedies: entrega las dos y marca el campo como no confirmado. La contradicción suele ser la pista de que estás mirando al grupo y no a la unidad que compra.

### Paso 5. Cargo y persona

Busca, por este orden: página de equipo de la web, perfil público de la persona, notas de prensa y apariciones, firmas en documentos, blog o webinars, y el registro mercantil si es administrador.

Anota cuatro cosas: el cargo literal tal y como lo escribe la persona, el cargo normalizado, el nivel (decide, influye, usa) y la fecha de la señal más reciente que lo confirma. El cargo literal sirve para el email, el normalizado para filtrar.

El fallo caro aquí es el cargo caducado: la persona cambió de empresa o ascendió y le escribes por lo que era. Si la señal más reciente tiene más de un año, marca el cargo como no confirmado. Si no aparece en ninguna fuente pública, déjalo vacío: no lo deduzcas del departamento, del email ni del nombre.

### Paso 6. Patrón de email: deducir no es adivinar

Reúne todas las direcciones confirmadas del dominio y mira qué forma tienen. Las habituales: `nombre.apellido@`, `inicial+apellido@`, `nombre@`, `nombre_apellido@`, `apellido.nombre@`.

El estado del patrón depende de cuántos ejemplos tengas:

- **Dos o más ejemplos que coinciden**: patrón probable. Puedes construir una dirección candidata.
- **Un solo ejemplo**: hipótesis. Construye, pero bájale la confianza.
- **Ninguno**: no hay patrón. No inventes uno "porque es el más común".

Al construir en español aparecen variantes que cambian el resultado: acentos y la ñ (se suelen transliterar, confírmalo con los ejemplos), dos apellidos, apellidos compuestos y con partícula, y nombres compuestos. Cuando haya duda, entrega las dos o tres variantes ordenadas por probabilidad en vez de elegir una.

Comprueba además si el dominio de correo es el mismo que el de la web: muchas empresas firman desde otro. Si es distinto, manda el de las firmas.

Esto nunca va en la columna `email`. Va en `email_hipotesis`, con su patrón y su confianza, y con la indicación de pasarlo por un verificador antes de enviar nada. Una dirección construida y no verificada rebota, y los rebotes los paga tu dominio.

### Paso 7. Señal de contexto

Busca una sola cosa buena: un hecho fechado, público y que cambie algo para esa persona. Sirven una oferta de empleo del equipo al que vendes, un cambio de cargo reciente, una nueva sede o mercado, un lanzamiento, una ampliación, un cambio visible en su web, un contenido que haya publicado la persona o una mención en prensa.

No sirven el aniversario de la empresa, el número de seguidores, "he visto que estáis creciendo" ni un comentario suyo de hace tres años. Si no lo puedes fechar y enlazar, no es una señal.

Pon fecha y URL siempre. Si la señal tiene más de noventa días, deja de ser el motivo para escribir hoy y pasa a ser contexto de fondo. Y "sin señal" es un resultado válido y útil: esa cuenta va a otra ola, con otro mensaje.

### Paso 8. Confianza por campo y muestra de control

Cada campo lleva uno de tres estados: **verificado** (fuente pública con URL y fecha), **deducido** (regla explícita aplicada sobre datos verificados, como el patrón de email) o **vacío**. No hay un cuarto estado intermedio: si no puedes nombrar la fuente o la regla, está vacío.

Antes de enriquecer la lista entera, haz una muestra de diez a veinte cuentas y mide dos números: minutos reales por cuenta y porcentaje de cuentas en las que consigues verificar cada campo. Si un campo se queda por debajo de la mitad en la muestra, ese campo no es enriquecible a mano en esa lista: o se compra, o se quita de la secuencia, o se cambia por otro que sí aparece. Extrapola el tiempo total y dilo antes de seguir, no después.

Usa solo fuentes públicas y guarda de dónde sale cada dato. Si alguien pregunta de dónde has sacado su información, tienes que poder enseñarlo.

## Qué entregas

1. **Resumen** en cinco líneas: cuentas enriquecidas, minutos medios por cuenta, porcentaje de verificación por campo, cuántas quedan con señal y el principal hueco.
2. **Tabla de leads**, una fila por persona: `id`, `nombre`, `apellido`, `empresa`, `dominio`, `pais`, `sector_frase`, `sector_etiqueta`, `rango_tamano`, `cargo_literal`, `cargo_normalizado`, `nivel`, `email_hipotesis`, `patron_email`, `confianza_email`, `senal`, `fecha_senal`, `url_senal`, `encaje_icp`.
3. **Tabla de estado por campo**: para cada fila y cada campo enriquecido, el estado (verificado, deducido, vacío) y la URL o la regla que lo sostiene.
4. **Patrones por dominio**: dominio, patrón detectado, número de ejemplos que lo sostienen, dominio de correo si difiere del web y variantes alternativas.
5. **Huecos**: filas y campos que quedaron vacíos, con la razón (no hay fuente pública, entidad ambigua, cuenta sin actividad) y qué haría falta para cerrarlos.
6. **Cuentas a revisar**: dominios redirigidos, filiales, homónimos y todo lo que no quedó resuelto en el paso 2.
7. **Coste y recomendación**: tiempo estimado para el resto de la lista y qué campos conviene dejar de enriquecer a mano.
8. **Supuestos y límites**: todo lo marcado como deducido, en una lista.

## Reglas

- No inventes ningún dato. Si no hay fuente pública, el campo se queda vacío y se dice.
- No presentes una dirección construida con un patrón como si fuera un email verificado. Va en su propia columna, con su confianza, y con el aviso de verificarla antes de enviar.
- No propongas un patrón de email sin al menos un ejemplo real de ese dominio.
- No deduzcas país, idioma, género ni origen a partir del nombre de una persona.
- No des cifras exactas de plantilla, facturación ni financiación si lo que has visto es un rango o una estimación. Entrega el rango y su fuente.
- Marca con "[deducido]" todo lo que no venga de una fuente directa, y acompáñalo siempre de la regla que lo produjo.
- No uses datos que estén detrás de un login ni extraigas contenido de forma masiva de sitios que no lo permiten. Lo que no se puede consultar como cualquier visitante, no entra.
- No inventes nombres de menús, pantallas, filtros ni límites de ninguna plataforma. Describe lo que el usuario consulta o pega, y si algo depende de una herramienta concreta, pide que lo compruebe en su documentación.
- No prometas tasas de acierto del patrón, de entrega ni de respuesta.
- No rellenes un hueco con un apaño genérico tipo "tu sector" para que la fila pueda entrar en la secuencia. Si falta el dato que personaliza, la fila no entra.
