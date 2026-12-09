---
name: faq-schema-desde-consultas
description: Convierte un export de consultas de Search Console y las notas de ventas en el bloque de preguntas frecuentes de una página concreta, con cada respuesta redactada y su marcado FAQPage. Agrupa las preguntas reales, descarta las que no cambian ninguna decisión de compra, decide a qué URL va cada una para no canibalizar y escribe respuestas que se entiendan sueltas. Úsala cuando pidan crear preguntas frecuentes para SEO, montar la sección de FAQ de una página, sacar preguntas reales de Search Console, convertir las dudas de los clientes en contenido o generar el schema FAQPage de una web.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/faq-schema-desde-consultas
---

# FAQ y schema desde consultas reales

Esta skill entrega el bloque de preguntas frecuentes de una página concreta, construido con preguntas que alguien ha hecho de verdad, y su marcado FAQPage. No inventa preguntas para rellenar, no reescribe el resto de la página y no publica nada.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export de consultas de Search Console**, con consultas, clics, impresiones, CTR y posición media. Cuanto más largo el periodo, mejor: con tres meses se trabaja, con doce se ve lo estacional. Si el informe permite filtrar por la URL que vas a trabajar, pide también ese export filtrado.
2. **La URL destino y su texto actual**, con los encabezados. Sin esto no se puede saber qué preguntas ya están respondidas en el cuerpo de la página.
3. **Notas de ventas**: preguntas y objeciones de llamadas, emails, chat o tickets de soporte. En bruto vale, cuanto más literales mejor.
4. **Qué vende la empresa y a quién**, en una frase, y el país e idioma del público.
5. **Los datos con los que se responden las preguntas incómodas**: rangos de precio si son públicos, plazos de implantación, requisitos, qué incluye y qué no, integraciones, condiciones de contrato.

Opcional y muy útil: la lista completa de URLs del sitio, el schema que ya tenga la página y las preguntas que publican los competidores que rankean.

Si no hay export de Search Console, trabaja con las notas de ventas y dilo al principio: la cobertura será menor y no habrá señal de volumen. Si no hay notas de ventas, avisa de lo contrario: las preguntas de decisión (precio, permanencia, quién lo mantiene después) casi nunca aparecen en el buscador y son las que más convierten.

## Proceso

### Paso 1. Separa en el export lo que es una pregunta

No filtres solo por signo de interrogación. En Search Console la mayoría de las preguntas llegan sin él. Marca como candidata toda consulta que contenga:

- Interrogativos: qué, cómo, cuánto, cuándo, dónde, por qué, para qué, cuál, quién.
- Fórmulas de duda: se puede, hace falta, es obligatorio, es lo mismo, diferencia entre, sirve para, merece la pena, es seguro.
- Patrones de pregunta implícita: "precio de X", "requisitos X", "X o Y", "alternativas a X", "X ejemplo", "plantilla X", "cuanto tarda X".

Luego ordena las candidatas y aplica el corte: descarta las que tengan menos de 10 impresiones en el periodo, salvo que la misma duda aparezca en las notas de ventas. Una consulta con poco volumen y mucha repetición en llamadas entra igual.

Marca aparte dos grupos. Las consultas de marca ("nombre de empresa precio"), que casi siempre deben responderse y que señalan dudas previas a la compra. Y las consultas con impresiones altas y CTR bajo en posiciones del top 10: ahí el buscador ya te muestra y la gente no entra, que suele ser el hueco más rentable de todo el export.

Error típico: confundir volumen con interés comercial. Una pregunta de definición muy buscada puede traer tráfico que nunca compra. Lo registras, pero no mandas el bloque entero hacia ahí.

### Paso 2. Saca las preguntas de las notas de ventas

Lee las notas buscando la frase literal del cliente, no el resumen del comercial. Anota cada pregunta con su formulación original y cuántas veces aparece.

Prioriza en este orden:

1. Preguntas que aparecen en tres o más conversaciones distintas.
2. Objeciones que retrasan una decisión ("¿esto lo tenemos que mantener nosotros?").
3. Dudas que aparecen justo antes de firmar o de pedir presupuesto.
4. Confusiones recurrentes sobre qué incluye el servicio y qué no.

Estas preguntas valen más que las del export aunque nadie las busque en Google: son las que el comprador necesita resueltas para avanzar, y las que un modelo de IA puede citar cuando alguien pregunta por tu categoría.

### Paso 3. Agrupa y elige cómo se formula cada pregunta

Junta en una sola pregunta todas las consultas y notas que piden la misma respuesta. "cuanto cuesta un crm", "precio crm empresas" y "¿qué presupuesto necesito para un CRM?" son una pregunta, no tres.

Para cada grupo, elige la formulación siguiendo estas reglas:

- Se escribe como la haría una persona, en pregunta completa, con sus signos de interrogación.
- Usa el vocabulario del usuario, no el interno. Si en ventas lo llaman "onboarding" y la gente busca "puesta en marcha", manda la gente.
- Entre 5 y 12 palabras. Si no cabe, es que dentro hay dos preguntas.
- Sujeto explícito, sin pronombres que dependan de la pregunta anterior.

Si dos formulaciones tienen volumen parecido y significado distinto, son dos preguntas distintas y van separadas.

### Paso 4. Decide a qué página va cada pregunta

Esta es la parte que más se salta y la que genera el problema a medio plazo. Para cada pregunta hay tres destinos posibles:

- **Bloque de FAQ de esta página**, cuando la respuesta se resuelve en un párrafo y trata de algo que esa página ya cubre.
- **Dentro del cuerpo de la página, como H2**, cuando la pregunta es central para la intención de la página. Una pregunta que merece doscientas palabras y un ejemplo no es una FAQ: es una sección.
- **Página propia o pieza nueva**, cuando tiene volumen propio y una intención distinta de la de esta página. En ese caso no la metas también en la FAQ: se repartiría la misma respuesta en dos URLs.

Usa el export de páginas para ver qué URL recibe ya impresiones para esa consulta. Si ya hay una, la respuesta va ahí, aunque te hubiera gustado ponerla en otra. Si hay dos URLs recibiendo impresiones por la misma consulta, el problema no es la FAQ: es canibalización, y conviene resolverla antes.

Regla dura: cada pregunta se responde en una sola página del sitio. Si ya está respondida en otra, aquí se enlaza, no se repite.

### Paso 5. Criba lo que entra en el bloque

De las que quedan, entran entre 5 y 10 por página. Más que eso convierte el bloque en un vertedero y diluye lo importante. Descarta:

- Preguntas cuya respuesta no cambia ninguna decisión del comprador.
- Preguntas ya respondidas en el cuerpo de la página. Duplicarlas no suma.
- Preguntas cuya respuesta honesta es "depende" y no puedes acotar con nada.
- Preguntas que solo sirven para colocar la keyword.
- Preguntas sobre temas que la empresa no cubre y que atraerían a quien nunca va a comprar.

Ordena las que entran por utilidad para quien está decidiendo, no por volumen: primero lo que bloquea la decisión (precio, alcance, plazos, requisitos), después lo operativo, al final lo informativo.

### Paso 6. Redacta cada respuesta

Formato fijo para todas:

- La respuesta va en la primera frase. Nada de "es una buena pregunta" ni de contexto previo.
- Entre 40 y 90 palabras. Si necesita más, es una sección del cuerpo, no una FAQ.
- Se entiende sola, sacada de la página: sujeto explícito y nada de "esto", "lo anterior" o "como hemos visto".
- Un dato concreto donde exista: cifra, plazo, requisito, límite. Si no hay dato fiable, se dice que no lo hay y de qué depende.
- Responde de verdad lo incómodo. Si la pregunta es el precio, un rango o la variable que lo determina. Un "contáctanos" como respuesta es una pregunta desperdiciada.
- Una sola idea por respuesta, y como mucho un enlace interno a la página que amplía.
- Sin promesas de resultado ni superlativos.

Cuando la fuente sea una nota de ventas, usa el lenguaje del cliente en la pregunta y el lenguaje preciso de la empresa en la respuesta.

### Paso 7. Marcado FAQPage y publicación

El marcado va al final y solo refleja lo que ya está escrito en la página.

- Genera un único bloque JSON-LD con `FAQPage`, una `Question` por pregunta y su `acceptedAnswer`, con el texto idéntico al visible. Si cambias una palabra en la página, cambia también en el JSON.
- Marca solo el contenido que un visitante puede ver en esa URL. Si el bloque es un acordeón, el texto tiene que estar en el HTML que sirve el servidor, no cargarse al hacer clic: indica que se compruebe.
- Una sola `FAQPage` por URL. Si la página ya tiene schema de otro tipo, intégralo en el mismo grafo en lugar de añadir un bloque suelto que se contradiga.
- No afirmes que las preguntas aparecerán como resultado enriquecido. Las condiciones cambian con el tiempo y por país: di que se consulte la documentación oficial del buscador antes de contarlo como un beneficio.
- Deja anotadas las consultas que originan cada pregunta, con sus clics, impresiones y posición del periodo actual, para poder comparar el mismo informe más adelante. Es una comparación, no una previsión.

## Qué entregas

1. **Resumen**, en cuatro líneas: cuántas consultas se han revisado, cuántas preguntas únicas salen, cuántas entran en esta página y qué se manda a otra parte.
2. **Tabla de preguntas**, con estas columnas: pregunta final, fuente (Search Console, ventas o ambas), clics, impresiones, posición, veces que aparece en ventas, destino (FAQ, H2 del cuerpo, otra URL) y decisión.
3. **Bloque de preguntas frecuentes listo para pegar**: cada pregunta con su respuesta redactada, en el orden definitivo.
4. **Bloque JSON-LD** de `FAQPage`, en un bloque de código, con el texto exacto del punto anterior.
5. **Descartadas**, con el motivo de cada una en media línea.
6. **Lo que hace falta confirmar**: cada respuesta que depende de un dato que la empresa no ha dado, marcada como `[sin verificar]`.
7. **Seguimiento**: la lista de consultas asociadas con sus cifras actuales y qué informe mirar para comparar.

## Reglas

- No inventes preguntas. Toda pregunta sale del export o de las notas de ventas. Si una categoría obvia no tiene ninguna, dilo en lugar de rellenarla.
- No inventes cifras de volumen de búsqueda, clics ni posiciones. Los números salen del export que te han dado.
- No inventes precios, plazos, certificaciones, integraciones ni límites del producto. Si el dato no está, la respuesta se marca `[sin verificar]` y se pide.
- No marques en el schema nada que no esté visible en la página, ni cambies el texto de la respuesta al pasarlo al JSON-LD.
- No prometas posiciones, resultados enriquecidos ni citas en asistentes de IA.
- No repitas la misma pregunta en dos páginas del sitio.
- No respondas con una llamada a la acción disfrazada de respuesta.
- No traduzcas los nombres de campo del schema: van en inglés aunque el contenido esté en español.
