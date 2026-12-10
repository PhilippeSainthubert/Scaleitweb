---
name: revision-flujos-existentes
description: Audita los flujos de email automatizados que ya están funcionando a partir de capturas, de la descripción de sus pasos y del export de métricas por paso. Detecta emails que casi nadie abre ni pulsa, pasos donde el flujo pierde a la gente, bucles que reinscriben contactos, solapes entre flujos, etapas sin salida y emails que siguen saliendo cuando ya no tienen sentido. Devuelve un diagnóstico por flujo y por paso con la acción concreta y su prioridad. Úsala cuando pidan revisar o auditar los flujos de automatización de email, ver por qué un workflow no funciona, limpiar automatizaciones heredadas, saber qué emails automáticos apagar o comprobar si los contactos reciben demasiados correos.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/revision-flujos-existentes
---

# Revisión de flujos ya montados

Esta skill entrega un diagnóstico de los flujos de email que ya existen, paso a paso, con qué mantener, arreglar, fusionar o apagar. No diseña flujos nuevos desde cero ni reescribe los emails, salvo que lo pidan de forma explícita.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. La lista de flujos activos y, para cada uno, sus pasos: disparador de entrada, esperas, condiciones, emails y acciones internas (cambios de propiedad, avisos a ventas, paso a otra lista). Valen capturas del editor o una descripción escrita.
2. Las métricas por paso de cada flujo, del periodo más largo disponible: contactos que entran, envíos, entregados, aperturas, clics, bajas, rebotes y contactos que salen o terminan. Un export o capturas de los informes.
3. El objetivo de cada flujo en una frase: qué tiene que conseguir y cómo se nota que lo ha conseguido.
4. Qué vende la empresa, a quién y cuánto dura el ciclo de venta.

Opcional y muy útil: los ajustes de reinscripción y de salida de cada flujo, las campañas y newsletters que se envían aparte, y el dato del CRM de cuántos contactos de cada flujo pasaron a oportunidad.

Si faltan las métricas, revisa solo la lógica (pasos 2, 4 y 5) y dilo al principio del resultado. Si falta la configuración de reinscripción o salida, no la supongas: márcala como "pendiente de comprobar en la herramienta". Si un flujo tiene menos de unas pocas decenas de entradas en el periodo, sus porcentajes no permiten conclusiones: dilo y trabaja solo con la lógica.

## Proceso

### Paso 1. Inventario normalizado

Pasa cada flujo a una ficha con los mismos campos: nombre, disparador, audiencia y exclusiones, objetivo, número de emails, duración total, condición de salida, qué pasa al terminar, entradas en el periodo y fecha de la última modificación si se conoce.

Lo que no se puede leer en las capturas o en la descripción se queda en blanco con "desconocido". Error típico: deducir la condición de salida a partir del nombre del flujo. Un flujo llamado "Nurturing hasta MQL" puede no tener ninguna regla que saque al contacto cuando llega a MQL.

### Paso 2. Lógica de cada flujo

Recorre cada flujo como si fueras un contacto y busca:

- **Etapas sin salida**: ramas que terminan en una espera sin final, condiciones con una rama vacía donde el contacto se queda parado, o flujos que acaban sin mover a nadie a ningún sitio. Pregunta: al terminar, ¿qué le pasa a esta persona?
- **Salida ausente o tardía**: el flujo sigue enviando aunque el contacto haya cumplido el objetivo, sea oportunidad abierta o ya sea cliente.
- **Bucles**: el flujo cambia una propiedad o una lista que es su propio disparador, o la de otro flujo que a su vez devuelve al contacto al primero. Con reinscripción activada, el contacto recibe los mismos emails una y otra vez.
- **Esperas incoherentes**: tres emails en cuatro días a un lead frío, o una semana de espera tras una petición de demo.
- **Condiciones que nunca se cumplen**: ramas con cero contactos en el periodo. Pueden estar mal configuradas o depender de un campo que nadie rellena.

### Paso 3. Rendimiento por paso

Con las métricas, calcula para cada email: tasa de clic sobre entregados, bajas sobre entregados y la caída de contactos respecto al paso anterior.

Reglas de lectura:

- **La apertura no es una métrica fiable sola.** Las protecciones de privacidad de algunos clientes de correo cuentan aperturas que no han ocurrido. Usa la apertura solo para comparar emails del mismo flujo entre sí, y decide con clics, respuestas y bajas.
- **Compara dentro del flujo, no con medias del sector.** Un email está mal cuando rinde claramente por debajo de sus vecinos con la misma audiencia, no cuando no llega a una cifra genérica.
- **Señales de email que sobra**: clics casi nulos comparados con el resto del flujo, bajas por encima de los demás emails o una caída fuerte de contactos justo después de él.
- **Rebotes altos en el primer email** suelen señalar un problema de la fuente de entrada (listas importadas, formularios sin validar), no del email. Para profundizar, eso es una auditoría de entregabilidad.
- **Un flujo con buenos clics y ningún contacto que cumple el objetivo** tiene el problema en el destino del clic o en el objetivo, no en el email.

Error típico: culpar al asunto de un email cuando el problema es que la audiencia que llega a ese paso ya no es la adecuada.

### Paso 4. Cruce entre flujos

Compara los flujos de dos en dos:

- **Solapes**: el mismo contacto puede cumplir dos disparadores a la vez (por ejemplo, descarga un recurso estando en una prueba gratuita). Si no hay exclusión, recibe los dos flujos.
- **Contradicciones**: un flujo empuja a pedir demo mientras otro trata al contacto como cliente.
- **Choque con ventas**: emails automáticos a contactos con una oportunidad abierta que un comercial trabaja a mano.
- **Carga en la peor semana**: suma lo que puede recibir una persona que está en todos los flujos compatibles, más la newsletter y las campañas si te las han dado. Si no te las han dado, dilo y calcula solo con los flujos.

Propón una jerarquía de prioridad cuando haya solapes: qué flujo manda y de cuál se sale el contacto al entrar en él.

### Paso 5. Decisión por flujo y por paso

Para cada flujo, una decisión:

- **Mantener**: cumple su objetivo, tiene salida y no choca con otros.
- **Ajustar**: la lógica vale pero hay pasos, esperas o salidas que corregir.
- **Fusionar**: dos flujos con el mismo objetivo y audiencia parecida que pueden ser ramas de uno.
- **Apagar**: nadie entra, su objetivo ya no existe o hace más daño que bien. Antes de apagar, indica qué pasa con los contactos que están dentro.

Prioriza por gravedad: primero lo que daña a contactos o a ventas (bucles, emails a clientes u oportunidades abiertas, exceso de envíos), luego lo que pierde contactos (etapas sin salida, pasos con caída fuerte) y al final lo cosmético.

## Qué entregas

Devuelve exactamente estas secciones, en este orden:

1. **Veredicto**, en cinco líneas como máximo: cuántos flujos revisados, cuántos en cada decisión y los tres problemas más graves.
2. **Inventario**: tabla con columnas Flujo | Disparador | Objetivo | Emails | Duración | Salida | Entradas en el periodo | Decisión.
3. **Hallazgos por flujo**: tabla con columnas Flujo | Paso | Problema | Evidencia (dato o lógica) | Acción concreta | Prioridad (alta, media, baja).
4. **Solapes y bucles**: tabla con columnas Flujos implicados | Qué pasa | Cómo se nota | Regla propuesta. Debajo, la jerarquía de prioridad en una lista y la carga de la peor semana, antes y después.
5. **Orden de cambios**: lista numerada de hasta 10 cambios, con qué hacer con los contactos que ya están dentro de cada flujo afectado.
6. **Pendiente de comprobar**: todo lo que no se pudo ver en capturas o métricas.

Extensión orientativa: lo que haga falta para cubrir los flujos, sin repetir en la sección 3 lo dicho en el veredicto.

## Reglas

- No inventes métricas, configuraciones ni ajustes de la herramienta. Si no está en las capturas o en los datos, es "desconocido" o "pendiente de comprobar".
- No afirmes cómo se llama un menú o qué permite una plataforma concreta. Describe la lógica que hay que conseguir y pide al usuario que compruebe cómo se configura en su herramienta.
- No uses medias del sector como umbral. Si el usuario da un objetivo propio, úsalo; si no, compara dentro del flujo.
- Distingue dato de inferencia: marca con "(supuesto)" cualquier causa que no se pueda demostrar con lo que te han dado.
- No saques conclusiones de pasos con muy pocos envíos: dilo en la evidencia.
- No prometas mejoras de resultados. Di qué problema corrige cada cambio, no cuánto va a subir.
- No recomiendes apagar un flujo sin decir qué pasa con los contactos que están dentro y quién recibe ahora lo que hacía ese flujo, si algo de lo que hacía era necesario (avisos a ventas, cambios de etapa).
