---
name: limpieza-terminos-busqueda-b2b
description: Clasifica un export del informe de términos de búsqueda de Google Ads en comercial, informacional, empleo, académico, competencia y fuera de tema, confirma con el coste y las conversiones qué merece la pena excluir, agrupa los términos en patrones probados contra el propio export y devuelve la lista de negativas con su texto, su concordancia y el nivel al que se aplica (lista compartida, campaña o grupo), además de lo que conviene añadir como keyword en vez de excluir. Úsala cuando pidan limpiar los términos de búsqueda de Google Ads, saber dónde se está yendo el presupuesto en clics irrelevantes, montar la lista de palabras clave negativas de una cuenta B2B o revisar qué consultas está pescando la concordancia amplia.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/limpieza-terminos-busqueda-b2b
---

# Limpieza de términos de búsqueda B2B

Esta skill entrega el export de términos de búsqueda clasificado por tipo de intención, el reparto del coste entre esas categorías y la lista de negativas lista para aplicar, con su concordancia y su nivel. No entra en la cuenta, no aplica cambios, no toca pujas ni presupuestos y no decide a qué campaña debe ir una consulta que se reparten varias.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Export del informe de términos de búsqueda**. Imprescindible: término, clics, coste y conversiones. Muy recomendable en la misma fila: campaña, grupo de anuncios, keyword que lo activó, concordancia e impresiones. Sin campaña no puedes decidir el nivel de cada negativa y tendrás que proponerlo todo como lista compartida.
2. **Periodo**: de 30 a 90 días. Con menos clasificarás igual, pero no podrás decidir por rendimiento.
3. **Qué vende la empresa y a quién**, en una frase, y qué cuenta como conversión buena. Sin esto no hay clasificación: la misma consulta es comercial para una empresa y basura para otra.
4. **Lo que no vendéis aunque se parezca**: productos vecinos, el público particular si vendéis a empresas, el servicio que ya no hacéis. Esta lista es la que más negativas genera.
5. **Nombres de marca y de competidores**, con variantes y erratas, y si hay campaña de marca o de competencia separada.
6. **Negativas que ya existen** y a qué nivel, para no repetirlas.

Opcional y útil: CPA objetivo, landings de cada campaña, país e idioma, y si hay campañas sin keywords (Performance Max, Shopping, anuncios dinámicos).

Si falta el punto 3, para y pídelo. Si falta el 4, constrúyelo tú como propuesta, márcalo como [supuesto] y pide que lo confirmen antes de la lista final.

## Proceso

### Paso 1. Normaliza y mide el tamaño del problema

Pasa los términos a minúsculas, quita puntuación y espacios dobles, y deja los acentos como estén. Agrupa las filas del mismo término sumando métricas, pero conserva en qué campañas apareció: eso decidirá el nivel de la negativa.

Saca tres números que van en el resumen: coste total, términos distintos y porcentaje del coste que se ha ido en términos sin ninguna conversión.

Ordena por coste descendente. Clasifica uno a uno los términos que acumulan el 80% del coste y trata el resto por patrones. En una cuenta B2B la cola es larguísima y casi toda irrelevante, pero el dinero está arriba.

### Paso 2. Clasifica cada término

Una categoría por término, la dominante. Señales a buscar:

- **Comercial**: pide proveedor o solución (software de, empresa de, agencia de, servicio de), precio, presupuesto, contratar, comprar, demo, prueba, alternativa, "para empresas", o ciudad más servicio.
- **Informacional**: qué es, cómo se hace, por qué, ejemplos, plantilla, modelo, normativa, tutorial. Separa aquí dos cosas que no son iguales: lo que se pregunta el comprador antes de comprar y lo que busca alguien que no va a comprar nunca.
- **Empleo**: trabajo, empleo, ofertas, vacante, sueldo, salario, convenio, currículum, prácticas.
- **Académico o formación**: curso, máster, certificación, apuntes, tfg, tesis, universidad, libro, pdf.
- **Competencia**: nombre de otra marca, "alternativa a", "X vs Y", opiniones o precios de un competidor.
- **Fuera de tema**: homonimias, otro sector, público particular cuando vendes a empresas, segunda mano, bricolaje, soporte de un producto que no es tuyo.

Deja un cubo más, **ambiguo**, para lo que no se decide sin preguntar. Lo ambiguo nunca se convierte en negativa.

Errores típicos: clasificar por la keyword que lo activó y no por el término, cuando lo que pagas es el término; tratar "gratis" como negativo automático, cuando "demo gratis" es de lo más comercial que hay; y matar "plantilla" o "ejemplo", que en muchos sectores son la entrada del embudo.

### Paso 3. Decide categoría a categoría, no término a término

Cada categoría tiene una regla por defecto, y cambia según el negocio:

- Empleo, académico y fuera de tema: fuera, aunque hayan gastado poco, porque el patrón se repite todos los meses. La excepción es obvia: si la empresa vende formación, lo académico es su negocio.
- Informacional: no se excluye en bloque. Si hay campaña de contenido o de captación temprana, va ahí. Si solo hay campañas de demanda, se excluye lo que no lleva a nada y se manda a orgánico lo que tiene volumen.
- Competencia: decisión del usuario, no tuya. Intención alta y coste alto. Si nadie confirma que se quiere pujar ahí, propón excluirlo y dilo en una línea, sin darlo por hecho.
- Comercial: no se excluye. Si algo de aquí rinde mal, el problema es el anuncio, la landing o la puja.

### Paso 4. Confirma con los datos antes de excluir

Sobre cada candidato a negativa, dos comprobaciones:

- **¿Ha convertido?** Un término con al menos una conversión buena no entra en la lista aunque parezca informacional. Márcalo y pregunta.
- **¿Cuánto ha gastado sin convertir?** Prioriza lo que supere una o dos veces el CPA objetivo sin ninguna conversión. Si no hay CPA objetivo, usa el coste por conversión medio del export y dilo. Por debajo de ese gasto no hay dato para decidir por rendimiento: ahí decides por relevancia, que es criterio, no número.

Separa los dos motivos en la entrega: "irrelevante" y "relevante pero no rinde" no se revisan igual.

### Paso 5. Del término al patrón, con la prueba hecha

No escribas trescientas negativas exactas de la misma familia. Busca la palabra raíz que la define (trabajo, sueldo, curso, tfg, segunda mano) y conviértela en una negativa de frase.

Antes de proponerla, pruébala contra el propio export: lista qué términos caerían, cuánto coste y cuántas conversiones. Si cae una sola conversión, el patrón se descarta y bajas a negativas exactas. Esa prueba va escrita en la ficha, no en tu cabeza.

No des por supuesto que una negativa cubre plurales, acentos o erratas. Lista las variantes que veas en el export y decide una a una, y remite a la documentación oficial si la ejecución depende de cómo las trata la plataforma.

### Paso 6. Nivel de aplicación

- **Lista compartida, a toda la cuenta**: empleo, académico y fuera de tema. Son patrones estables que no van a dejar de ser falsos nunca.
- **Nivel campaña**: lo que es malo para esa campaña y bueno para otra. Competencia fuera de la campaña de competencia, informacional fuera de las campañas de demanda, marca fuera de las genéricas.
- **Nivel grupo de anuncios**: solo para enrutar entre grupos de la misma campaña. Si lo que tienes es un término que se reparten dos campañas, eso es otro trabajo: dilo en vez de resolverlo a medias con una negativa.

Comprueba que la negativa no choque con una keyword activa de esa campaña o grupo: si choca, la keyword se queda sin servir. En campañas sin keywords las opciones de exclusión funcionan distinto, así que avisa de que se consulten en la documentación oficial.

### Paso 7. Lo que no es negativa, y el seguimiento

De la limpieza salen tres cosas más: términos comerciales que llegaron por amplia y merecen existir como keyword exacta en su grupo, familias comerciales sin página que las responda (ahí hace falta grupo y landing, no negativa) e informacional con volumen que se trabaja desde contenido.

Y una señal de fondo: si más de la mitad del coste está en términos sin relación con la keyword que los activó, el problema no es la lista de negativas, es la concordancia. Dilo en el resumen.

Cierra con la rutina: revisión semanal en campañas nuevas y mensual cuando están estables, un bloque de cambios cada vez, qué se mide (porcentaje de coste en términos relevantes, coste sin conversión y CPA) y cuándo se lee, que no es antes de dos semanas. Registra cada negativa con fecha y motivo para poder deshacerla.

## Qué entregas

1. **Resumen** en cinco líneas: periodo, coste total, porcentaje de coste en términos sin conversión, reparto grueso por categoría y el cambio número uno.
2. **Reparto de coste por categoría**: categoría, número de términos, coste, porcentaje del coste total, clics y conversiones.
3. **Tabla de clasificación**: término, categoría, campaña, grupo, keyword que lo activó, concordancia, impresiones, clics, coste, conversiones y decisión (negativa, mantener, añadir keyword, revisar).
4. **Fichas de negativas**: texto exacto, concordancia, nivel (lista compartida, campaña o grupo), dónde se aplica, qué términos del export bloquea con su coste y sus conversiones, motivo (irrelevante o no rinde) y conflictos con keywords activas.
5. **Keywords a añadir**: término, grupo donde debería vivir, concordancia propuesta y por qué.
6. **Ambiguos**: lista corta con la pregunta concreta que decide cada uno.
7. **Fuera de paid**: consultas informacionales con volumen que se trabajan con contenido.
8. **Límites del análisis**: umbrales usados, columnas que faltaban y todo lo marcado como supuesto.

## Reglas

- No inventes impresiones, clics, coste, conversiones ni CPC. Si un dato no está en el export, no existe.
- No inventes nombres de informes, de menús ni de columnas, y no afirmes cómo trata la plataforma plurales, acentos o variantes de una negativa. Describe lo que el usuario exporta o pega y remite a la documentación oficial cuando la ejecución dependa de eso.
- Marca con "[supuesto]" toda clasificación que venga de tu criterio sobre quién escribe esa consulta y no de algo que te hayan dicho.
- Nunca propongas una negativa de frase o amplia sin la lista de términos del export que bloquearía. Si bloquea alguna conversión, baja a exacta.
- No excluyas un término con conversiones. Márcalo y pregunta.
- No conviertas en negativa nada que esté en el cubo de ambiguos ni ningún nombre de competidor sin confirmación explícita.
- No propongas cambios de puja, presupuesto, anuncios ni estructura de campañas: no es lo que se ha medido aquí.
- No prometas cuánto va a bajar el CPA ni cuánto presupuesto se recupera. Di qué se mide y cuándo se podrá leer.
- Si el periodo es corto, faltan columnas o el volumen es bajo, dilo en el resumen, no en una nota al final.
