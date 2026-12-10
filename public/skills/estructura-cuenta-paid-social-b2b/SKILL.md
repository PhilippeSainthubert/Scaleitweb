---
name: estructura-cuenta-paid-social-b2b
description: Propone la arquitectura de una cuenta B2B de LinkedIn Ads o Meta Ads a partir del presupuesto, los objetivos y el ICP. Decide cuántas campañas y grupos puede alimentar el presupuesto, qué se separa y qué se junta, cuántas audiencias y anuncios caben por nivel, qué exclusiones evitan que los niveles se pisen y una convención de nombres con valores cerrados para poder analizar después. Úsala cuando pidan cómo estructurar una cuenta de LinkedIn Ads, montar la estructura de campañas de Meta para B2B, ordenar grupos de campañas y conjuntos de anuncios, decidir cuántas campañas abrir con su presupuesto o definir la nomenclatura de una cuenta nueva de paid social.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/estructura-cuenta-paid-social-b2b
---

# Estructura de cuenta de paid social

Esta skill entrega el plano de una cuenta de paid social B2B: niveles, número de campañas, audiencia de cada una, exclusiones y nombres. No escribe los anuncios, no construye las audiencias filtro a filtro ni optimiza campañas que ya están rodando.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Plataformas: LinkedIn Ads, Meta Ads o las dos.
2. Presupuesto mensual por plataforma, o total si aún no está repartido.
3. Objetivo de negocio y la conversión que cuenta: demo, contacto, descarga, registro. Cuál de ellas vale de verdad para ventas.
4. ICP en pocas líneas: sector, tamaño de empresa, cargos o funciones, países e idiomas.
5. Qué ofertas hay para anunciar: demo, contenido descargable, webinar, prueba, caso.

Opcional y muy útil:

- Coste por lead o por conversión histórico de cada plataforma, aunque sea aproximado.
- Si hay lista de cuentas objetivo (ABM), audiencias de web o listas de clientes para excluir.
- La estructura actual, si la cuenta ya existe: export de campañas con nombre, estado, gasto y resultados.
- Herramienta de informes donde se analizará (hoja de cálculo, Looker Studio, CRM).

Si no hay coste por resultado histórico, dilo al principio y trabaja con un rango supuesto que el usuario confirme. Todo cálculo que dependa de él va marcado como "supuesto". Si falta el presupuesto, no propongas estructura: sin presupuesto no se puede decidir cuántas campañas caben.

## Proceso

### Paso 1. Las preguntas que la cuenta tiene que responder

Antes de dibujar nada, escribe de tres a cinco preguntas que el equipo querrá responder dentro de tres meses. Por ejemplo: qué fase rinde más por euro, qué función compra más, qué oferta genera oportunidades y no solo leads, si el retargeting compensa.

Cada pregunta se convierte en un eje que la estructura o los nombres tienen que separar. Lo que no responde a ninguna pregunta no merece campaña propia. Este es el filtro principal contra cuentas con quince campañas que nadie sabe leer.

### Paso 2. Cuántas campañas puede alimentar el presupuesto

Calcula, por plataforma: presupuesto mensual dividido entre el coste por resultado (histórico o supuesto) = resultados esperados al mes. Luego reparte esos resultados entre las campañas candidatas.

Criterio de la skill: una campaña que no llegue a unos 10 resultados al mes no da datos para decidir nada en un trimestre. Si al repartir alguna queda por debajo:

- Júntala con su vecina más parecida y separa la diferencia en el nombre del anuncio, no en la campaña.
- O secuéncialas: primero una, luego la otra, en vez de las dos a la vez con medio presupuesto.

La fase de aprendizaje y los mínimos de presupuesto de cada plataforma cambian; pide al usuario que los compruebe en la documentación oficial vigente y no los cites de memoria. Error típico: abrir una campaña por país o por cargo con presupuestos que no llegan a producir ni un lead por semana.

### Paso 3. Niveles y qué decide cada uno

Usa la jerarquía de cada plataforma con una regla fija por nivel:

- **LinkedIn**: grupo de campañas = fase del embudo u objetivo (frío, consideración, retargeting) y, si hace falta, mercado con idioma distinto. Campaña = una audiencia y un formato. Anuncio = un ángulo o una oferta.
- **Meta**: campaña = objetivo y fase. Conjunto de anuncios = una audiencia. Anuncio = un ángulo o una oferta.

Separa en niveles distintos solo cuando cambie algo que quieras controlar por separado: presupuesto, objetivo de optimización, idioma o landing. Si lo único que cambia es el mensaje, es otro anuncio, no otra campaña.

### Paso 4. Audiencias por nivel, con máximos

Reglas de la skill, salvo que el usuario dé un motivo para romperlas:

- Una sola audiencia por campaña en LinkedIn y por conjunto de anuncios en Meta. Si mezclas dos dentro, no sabrás cuál produjo el lead.
- Como máximo 3 a 4 campañas activas por grupo de campañas en LinkedIn, y 2 a 3 conjuntos de anuncios por campaña en Meta con presupuestos B2B habituales. Más que eso reparte el gasto en trozos que no aprenden.
- En Meta, para B2B, prioriza pocas audiencias amplias o basadas en datos propios (listas de clientes, visitas a web) frente a muchas segmentaciones por intereses pequeñas.
- Entre 2 y 4 anuncios activos por campaña o conjunto. Con uno no hay comparación; con ocho ninguno recibe impresiones suficientes.
- Si una audiencia de LinkedIn queda por debajo del tamaño que la plataforma pide para servir, no la partas más: junta funciones o amplía geografía.

Error típico: separar por cargo (director, gerente, responsable) cuando todos tienen el mismo problema y verán el mismo anuncio. Separa por función o por tier de cuentas, que cambian el mensaje.

### Paso 5. Exclusiones para que los niveles no se pisen

Escribe la matriz de exclusiones:

- Las campañas de frío excluyen las audiencias de retargeting, los clientes actuales y los leads ya convertidos.
- El retargeting excluye a quien ya convirtió en la oferta que se le muestra.
- Si hay campaña ABM y campaña por segmentación general, la general excluye la lista ABM.
- Empleados propios y competidores conocidos, si hay lista.

Si no existen esas listas, márcalas como pendientes de crear. Sin exclusiones, dos campañas pujan por la misma persona y los datos de cada una quedan contaminados.

### Paso 6. Nomenclatura con valores cerrados

Diseña un patrón por nivel con campos fijos, en el mismo orden y con el mismo separador. Propuesta base, adaptable:

- Grupo o campaña de nivel superior: `plataforma_mercado_fase_objetivo`
- Campaña o conjunto: `fase_audiencia_formato_oferta_aaaamm`
- Anuncio: `angulo_formato_version`

Para cada campo, lista los valores permitidos (por ejemplo, fase: `frio`, `consid`, `retarg`). Minúsculas, sin tildes ni espacios, guion bajo entre campos. Nada de texto libre: el texto libre es lo que hace imposible filtrar en tres meses.

Comprueba que cada pregunta del paso 1 se puede responder filtrando o agrupando por un campo del nombre. Si una no se puede, falta un campo. Indica que las UTM usen los mismos valores que los nombres, para cruzar plataforma y CRM sin traducciones.

### Paso 7. Presupuesto por campaña y orden de lanzamiento

Reparte el presupuesto entre las campañas finales con el motivo de cada cifra. Como punto de partida, si no hay datos, la mayor parte va a frío y una parte menor a retargeting, que depende de cuánta audiencia caliente exista; si la web tiene poco tráfico, el retargeting espera. Marca el reparto como supuesto hasta tener un mes de datos.

Si hay más campañas que presupuesto, ordena el lanzamiento en olas: primero las que responden a la pregunta más importante del paso 1.

## Qué entregas

1. **Resumen** en cuatro líneas: plataformas, número de campañas activas, resultados esperados al mes (con "supuesto" si aplica) y la principal limitación.
2. **Preguntas de análisis**: tabla con pregunta, campo del nombre o nivel que la responde.
3. **Árbol de la cuenta**: tabla con columnas Plataforma, Nivel superior, Campaña o conjunto, Audiencia, Formato, Oferta, Presupuesto mensual, Resultados esperados, Ola de lanzamiento.
4. **Matriz de exclusiones**: filas = campañas, columnas = audiencias excluidas.
5. **Nomenclatura**: patrón por nivel, tabla de valores permitidos por campo, tres nombres de ejemplo de la propia cuenta y la correspondencia con las UTM.
6. **Lo que se ha juntado y por qué**: campañas candidatas que no entraron y dónde quedaron.
7. **Pendiente de verificar**: supuestos de coste, tamaños de audiencia, mínimos de plataforma y listas que hay que crear.

Si la cuenta ya existía, añade una tabla de correspondencia: nombre actual, destino (se mantiene, se renombra, se funde, se pausa).

## Reglas

- No inventes costes por lead, tamaños de audiencia ni mínimos de plataforma. Si no hay dato, va como supuesto y se dice de dónde sale el rango.
- No cites nombres de menús ni opciones de la interfaz como ciertos: describe lo que hay que configurar y que el usuario lo localice en su cuenta.
- No prometas resultados. Los resultados esperados son una cuenta aritmética, no una previsión.
- No abras una campaña que no responda a una pregunta de análisis o que no llegue al umbral de resultados sin decirlo de forma explícita.
- Si el presupuesto no da para la plataforma pedida, dilo con claridad y propón concentrar en una sola antes que repartir.
- Marca cada umbral propio de la skill como criterio de trabajo, no como regla de la plataforma.
