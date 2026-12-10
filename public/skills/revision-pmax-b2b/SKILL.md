---
name: revision-pmax-b2b
description: Revisa una campaña Performance Max de una empresa B2B a partir del informe de grupos de activos, el informe de términos de búsqueda de la campaña y, si existen, las categorías de búsqueda y los leads del CRM. Primero comprueba si la conversión con la que optimiza mide negocio o solo formularios, después mide cuánto gasto va a marca, a consultas irrelevantes y a tráfico que no cualifica, y devuelve señales de audiencia por grupo de activos, exclusiones con su prueba en los datos y los límites que conviene poner a la campaña. Úsala cuando pidan revisar una Performance Max, saber si Performance Max funciona para B2B, entender por qué PMax trae leads basura, qué señales de audiencia poner o qué excluir en una campaña PMax.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/revision-pmax-b2b
---

# Revisión de Performance Max en B2B

Esta skill entrega un diagnóstico de una campaña Performance Max con un veredicto (seguir, acotar o parar), las señales de audiencia de cada grupo de activos, las exclusiones respaldadas por los datos y los límites que hay que fijar. No entra en la cuenta, no aplica cambios y no reescribe los anuncios.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. **Informe de grupos de activos** del periodo: grupo, estado, URL final, impresiones, clics, coste y conversiones. Si se puede, también las señales de audiencia y los temas de búsqueda que tiene cada grupo hoy.
2. **Informe de términos de búsqueda de la campaña**, con coste y conversiones si la cuenta los muestra. Si solo hay categorías o temas agrupados, sirve, pero dilo en el resumen.
3. **Qué acción de conversión usa la campaña para optimizar** y qué significa: formulario enviado, demo agendada, lead cualificado subido desde el CRM.
4. **Qué vende la empresa, a quién y qué no vende** aunque se parezca, en dos o tres frases.
5. **Periodo**: de 30 a 90 días, con fecha del último cambio importante.

Opcional y muy útil: leads del CRM con campaña de origen y estado, las demás campañas activas y sus keywords, datos por canal o de ubicaciones si los tienes, marca y competidores, y el coste por lead cualificado objetivo.

Si falta el punto 3, para y pídelo: todo lo demás depende de él. Si falta el CRM, trabaja igual, pero todas las conclusiones sobre calidad irán marcadas como [sin validar con CRM].

## Proceso

### Paso 1. La conversión antes que la campaña

Performance Max optimiza hacia lo que le dices que es una conversión, en todos sus canales a la vez. En B2B ese es el fallo más caro: si la conversión principal es "formulario enviado" sin ningún filtro, la campaña aprende a conseguir formularios baratos, y los más baratos suelen venir de tráfico que nunca compra.

Clasifica la conversión en tres niveles:

- **Nivel 1, solo envío**: cualquier formulario cuenta igual. Riesgo alto.
- **Nivel 2, envío con filtro**: campos obligatorios de empresa, email corporativo, o solo cuenta la demo agendada.
- **Nivel 3, calidad desde el CRM**: se suben como conversión los leads cualificados u oportunidades.

Si el CRM está disponible, calcula para la campaña: leads, porcentaje cualificado y coste por lead cualificado, y compáralo con las campañas de búsqueda. Si PMax tiene un coste por lead parecido y un porcentaje cualificado claramente peor, el problema no se arregla con señales ni exclusiones: se arregla con la conversión. Dilo arriba del todo.

Error típico: juzgar la campaña por su CPA en la plataforma. En B2B ese número puede estar bajando mientras la calidad se hunde.

### Paso 2. Volumen suficiente para decidir

Cuenta las conversiones de la acción principal en el periodo. Con muy pocas por semana, el sistema tiene poco con qué aprender y tú poco con qué juzgar. No inventes un umbral de la plataforma: da el volumen real y marca como [supuesto] tu juicio sobre si basta.

Si la campaña lleva pocos días o tiene muy pocas conversiones en el periodo, no diagnostiques calidad ni rendimiento por grupo. Limítate a revisar la configuración, la conversión (paso 1) y la estructura de grupos y URLs, y dilo en la primera línea del veredicto.

Si hubo un cambio importante (presupuesto, objetivo, conversión, activos) dentro del periodo, separa antes y después.

### Paso 3. A dónde va el gasto en búsqueda

Con el informe de términos, clasifica cada término o categoría en:

- **Marca propia**: el nombre de la empresa, sus productos y erratas.
- **Competencia**: marcas de otros.
- **Comercial genérico**: busca proveedor, solución, precio o demo.
- **Informacional**: qué es, cómo se hace, plantillas, ejemplos.
- **Irrelevante**: empleo, formación, particulares, otro sector, homonimias.
- **Ambiguo**: no se decide sin preguntar.

Saca el porcentaje del coste y de las conversiones de cada grupo. Tres lecturas importan:

- **Marca alta**: si buena parte de las conversiones viene de búsquedas de marca, PMax cobra por clientes que ya te buscaban y su rendimiento real es peor de lo que parece. Propón excluir la marca.
- **Solape con búsqueda**: términos comerciales que ya cubren tus campañas de búsqueda. Lista los casos y di qué campaña debería quedárselos.
- **Irrelevante con gasto**: candidato directo a exclusión.

### Paso 4. Grupo de activos por grupo de activos

Para cada grupo, revisa:

- **A quién habla**: debería ser un segmento o un servicio. Un grupo que mezcla varios públicos no deja aprender a ninguno.
- **URL final**: que sea la landing de ese servicio. Si la campaña puede mandar tráfico a otras URLs del sitio, comprueba en los términos y en las URLs con datos si está llegando a blog, empleo o soporte.
- **Reparto**: si un grupo se lleva casi todo el gasto y otros apenas sirven, decide si los segundos sobran o si necesitan otra campaña con presupuesto propio.
- **Calidad**: si hay CRM, coste por lead cualificado por grupo. Es la columna que decide qué grupo crece.

Error típico: un grupo nuevo por cada idea. Con el mismo presupuesto, más grupos reparten datos que ya eran escasos.

### Paso 5. Señales de audiencia

Las señales orientan a la campaña al principio, no la limitan: el sistema puede mostrar anuncios fuera de ellas. Por eso valen más las que describen compradores reales que las que intentan acotar.

Propón, por grupo y en este orden de valor:

1. **Listas propias**: clientes, oportunidades abiertas, leads cualificados. La mejor señal que existe en B2B.
2. **Visitantes de páginas de intención**: precios, demo, casos, comparativas.
3. **Segmentos personalizados** con los términos comerciales que ya convierten (sacados del paso 3) y las URLs de competidores, si el usuario lo aprueba.
4. **Segmentos de la plataforma** por interés o sector, solo como complemento.

Para cada señal di de dónde sale y qué grupo la usa. No propongas listas que el usuario no ha confirmado que tiene.

### Paso 6. Exclusiones y límites

Cada exclusión lleva su prueba en los datos: qué términos, URLs o ubicaciones elimina, cuánto coste y cuántas conversiones. Si se lleva conversiones buenas, no entra.

- **Marca**: excluir la propia si el paso 3 lo justifica.
- **Términos irrelevantes**: los patrones de empleo, formación, particulares u otros sectores.
- **URLs**: páginas a las que no debe llegar el tráfico pagado.
- **Ubicaciones o contenido**: solo si tienes datos de dónde se ha servido.

Límites de la campaña: conversión principal que debe usar, objetivo de CPA o de coste por lead cualificado, presupuesto máximo frente a las campañas de búsqueda y fecha de revisión.

Las opciones de exclusión de Performance Max cambian con el tiempo y no todas están en todas las cuentas. Escribe qué se quiere conseguir con cada una y pide que el usuario compruebe en la documentación oficial de Google Ads cómo aplicarla hoy.

### Paso 7. Veredicto

- **Seguir**: conversión de nivel 2 o 3, coste por lead cualificado en línea con búsqueda y poco gasto en marca o irrelevante.
- **Acotar**: conversión aceptable, pero gasto relevante en marca, solape o irrelevantes. Se aplican exclusiones y señales y se revisa en la fecha fijada.
- **Parar o pausar**: conversión de nivel 1 sin datos de CRM que la respalden, o calidad claramente peor que búsqueda. Primero se arregla la conversión.

Si después de acotar el tráfico (marca, irrelevantes y solape fuera) la calidad sigue siendo mala con una conversión de nivel 2 o 3, indica en el veredicto que el problema puede estar fuera de la campaña, en la oferta o en la landing, y que esta revisión no lo resuelve.

## Qué entregas

1. **Veredicto** en cinco líneas: seguir, acotar o parar, nivel de la conversión, volumen del periodo, el problema principal y el primer cambio.
2. **Reparto del gasto en búsqueda**: categoría, términos, coste, porcentaje del coste, conversiones y porcentaje de conversiones.
3. **Tabla de grupos de activos**: grupo, público, URL final, coste, conversiones, coste por conversión, leads cualificados si hay CRM y decisión (mantener, crecer, fusionar, quitar).
4. **Señales por grupo**: grupo, señal, tipo, origen del dato y si está confirmada por el usuario.
5. **Exclusiones**: qué se excluye, tipo, qué elimina del periodo (coste y conversiones) y motivo.
6. **Límites y revisión**: conversión principal, objetivo, presupuesto frente a búsqueda, qué métrica se mira y cuándo.
7. **Pendiente de verificar**: datos que faltaban, supuestos y todo lo que depende de opciones de la plataforma.

## Reglas

- No inventes coste, conversiones, leads ni porcentajes. Si un dato no está en los exports, no existe.
- No afirmes umbrales, límites ni opciones de la plataforma de memoria. Remite a la documentación oficial de Google Ads.
- No inventes nombres de menús ni de columnas. Habla de lo que el usuario exporta o pega.
- Marca con [supuesto] lo que sale de tu criterio y con [sin validar con CRM] toda conclusión de calidad sin datos del CRM.
- No propongas excluir competidores ni nada ambiguo sin confirmación explícita.
- No juzgues la campaña solo por el CPA de la plataforma si la conversión es de nivel 1.
- No prometas que bajará el coste ni que mejorará la calidad. Di qué se mide y cuándo se podrá leer.
