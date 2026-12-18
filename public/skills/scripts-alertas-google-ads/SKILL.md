---
name: scripts-alertas-google-ads
description: Diseña el sistema de alertas de una cuenta de Google Ads a partir de los fallos que más le cuestan: decide qué vigila una regla automática, qué vigila un script y qué no merece aviso, calcula umbrales con el histórico de la propia cuenta y redacta el script con sus correos para detectar caídas de conversión, anuncios rechazados, gasto disparado y páginas de destino caídas. Úsala cuando pidan scripts de Google Ads, reglas automáticas, alertas de la cuenta, un aviso por correo si se para la conversión, vigilar el gasto o comprobar si las landings están caídas.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/scripts-alertas-google-ads
---

# Alertas y reglas automáticas de control

Esta skill entrega el conjunto de reglas automáticas, un script de alertas listo para pegar y su plan de pruebas, con umbrales sacados de los datos de la cuenta. No optimiza campañas ni toca pujas: avisa a tiempo de que algo se ha roto.

## Qué necesitas antes de empezar

Pide todo en un solo mensaje:

1. Los fallos que ya han pasado o que más preocupan, con lo que costaron si se sabe: "la landing estuvo caída un fin de semana", "un anuncio rechazado dejó un grupo sin servir".
2. Export diario por campaña de los últimos 60 a 90 días: fecha, coste, clics y conversiones de la acción principal.
3. Qué acción de conversión cuenta de verdad y su retraso habitual (cuántos días tarda en llegar la mayoría).
4. Lista de campañas con su presupuesto diario y estrategia de puja.
5. Quién recibe los avisos, por correo, y en qué horario puede actuar.

Opcional: lista de URLs finales activas, si es una cuenta suelta o un MCC con varias cuentas, y si ya hay reglas o scripts funcionando.

Si falta el export diario, trabaja con umbrales provisionales y márcalos como "provisional, recalcular con datos". Si no saben qué conversión cuenta, no diseñes la alerta de conversiones: recomienda revisar primero las acciones de conversión.

## Proceso

### Paso 1. Ordena los fallos por lo que cuestan sin detectar

Para cada fallo estima el coste de una hora sin enterarse: gasto por hora en juego, o conversiones por hora que se pierden. Multiplica por las horas que tardaría en detectarse hoy (si nadie mira la cuenta el fin de semana, son 60 horas).

Las cuatro familias que casi siempre entran:

- Caída de conversiones: se gasta igual y no entra nada.
- Anuncios o recursos rechazados: un grupo deja de servir sin ruido.
- Gasto disparado: un cambio de puja, una keyword en amplia, un presupuesto mal escrito.
- Páginas caídas: error de servidor, 404 tras un cambio de web, formulario que no carga.

Descarta lo que cuesta poco o ya avisa otra herramienta. Una alerta que salta cada día se deja de leer en una semana.

### Paso 2. Decide regla, script o nada

- Regla automática: una métrica de una entidad, comparada con un número fijo, en una franja simple. Ejemplo: coste de hoy de una campaña por encima de un tope. El usuario comprueba en su cuenta qué condiciones, acciones y frecuencias ofrece la pantalla de reglas.
- Script: cuando hay que comparar con el histórico, recorrer URLs, revisar el estado de aprobación de muchos anuncios o mandar un correo con detalle.
- Nada: cuando el fallo se detecta antes en otra parte, por ejemplo una caída de formularios que el CRM ya avisa.

Sobre acciones automáticas: por defecto, avisar y no actuar. Solo propón que una regla pause algo cuando el coste de un falso positivo (parar una campaña sana unas horas) sea claramente menor que el de no hacer nada (un gasto descontrolado toda la noche). Si propones pausar, añade siempre otra regla o un paso manual para reactivar.

### Paso 3. Fija umbrales con los datos de la cuenta

Nunca uses un porcentaje genérico. Calcula con el export:

- Conversiones: calcula la media por día de la semana de las últimas 4 a 8 semanas, sin festivos ni días con incidencias. Elige una ventana en la que se esperen al menos 5 conversiones: si una campaña hace 1 al día, mira 5 días seguidos, no uno. Con 3 esperadas, un día con cero pasa por azar alrededor de un 5% de las veces (e elevado a -3), así que avisar por un solo día a cero en esa campaña es ruido. Excluye de la ventana los días aún dentro del retraso de conversión.
- Gasto: compara el coste del día con la media del mismo día de la semana. Propón dos niveles, por ejemplo aviso al superar 1,5 veces lo habitual y urgente al superar 2 veces, y un tope absoluto en euros que el usuario confirme. Recuerda que el gasto de un día puede superar el presupuesto diario: el usuario comprueba en la ayuda oficial de Google Ads cuánto.
- Rechazos: sin umbral numérico. Aviso si hay anuncios o recursos rechazados en entidades activas, urgente si un grupo activo se queda sin ningún anuncio aprobado.
- Páginas: urgente si devuelve un error 4xx o 5xx. Aviso si responde pero falta un texto que siempre debe estar, como el nombre del botón del formulario (detecta páginas en blanco o páginas de error que devuelven 200).

Anota de dónde sale cada umbral. Si una campaña tiene muy pocos datos, agrúpala con otras o déjala fuera y dilo.

### Paso 4. Diseña el aviso

Un solo correo por ejecución, y solo si hay algo. Asunto con nombre de cuenta, nivel (URGENTE o AVISO) y número de incidencias. En el cuerpo, una línea por incidencia: qué pasa, dónde, dato observado frente a esperado, desde cuándo y qué comprobar primero.

Evita la repetición: si la misma incidencia sigue abierta, no la reenvíes cada hora. Guarda el estado (una hoja de cálculo sirve) y avisa de nuevo solo si empeora o al cabo de un tiempo fijado. Añade un correo semanal de "el script sigue funcionando": un script que falla en silencio es peor que no tenerlo.

### Paso 5. Redacta el script

Requisitos:

- Bloque de configuración arriba: correos, umbrales, URLs excluidas, modo prueba.
- Una función por comprobación, cada una dentro de su propio try/catch, para que un fallo no tumbe las demás. Si una comprobación falla, eso también va en el correo.
- Solo lectura. El script no pausa ni cambia nada salvo que el usuario lo pida de forma explícita.
- Modo prueba activado por defecto: escribe en el registro y no manda correos.
- Comprobación de páginas: URLs finales únicas de anuncios activos, sin parámetros de seguimiento, con tope de cuántas se revisan por ejecución. Si una web bloquea peticiones automáticas y devuelve 403, márcala como "no verificable", no como caída.
- Usa solo métodos y campos que existan en la documentación oficial de Google Ads scripts y del lenguaje de consultas de Google Ads. Si no tienes certeza de un nombre, márcalo con un comentario `// VERIFICAR` en esa línea. No inventes métodos.

Recomienda la frecuencia de ejecución por comprobación (gasto y páginas, varias veces al día; conversiones, una vez al día) y que el usuario confirme en su cuenta qué frecuencias permite.

### Paso 6. Plan de pruebas

1. Ejecutar en vista previa con el modo prueba y revisar el registro.
2. Forzar cada alerta bajando su umbral de forma temporal, comprobar que llega el correo y que no cae en spam.
3. Restaurar umbrales y activar la programación.
4. A las 4 semanas, contar avisos: si más de la mitad fueron falsos, subir el umbral o ampliar la ventana; si hubo un fallo real sin aviso, revisar por qué.

## Qué entregas

1. **Mapa de fallos**: tabla con Fallo, Coste estimado por hora sin detectar, Señal que lo delata, Herramienta (regla, script o nada), Frecuencia y Nivel.
2. **Reglas automáticas**: tabla con Nombre, Ámbito, Condición, Acción, Frecuencia y Por qué esta acción. Nombres con un prefijo común para encontrarlas.
3. **Umbrales**: tabla con Comprobación, Campaña o grupo, Valor, Ventana y De dónde sale.
4. **Script completo** en un bloque de código, comentado en español, con instrucciones de instalación en cinco líneas.
5. **Ejemplo del correo** de alerta tal como llegaría.
6. **Plan de pruebas** de 4 pasos.
7. **Supuestos y pendiente de verificar**: umbrales provisionales, líneas marcadas `// VERIFICAR` y lo que depende de la configuración de la cuenta.

## Reglas

- No inventes datos de la cuenta ni umbrales "estándar del sector". Cada número sale del export o se marca como provisional.
- No afirmes límites, frecuencias ni nombres de pantallas de Google Ads que no puedas comprobar: pide al usuario que lo verifique en la documentación oficial.
- No escribas un script que modifique la cuenta sin petición explícita, y nunca sin modo prueba.
- No des por hecho que una caída de conversiones es un problema de campaña: puede ser medición. El aviso dice qué comprobar, no la causa.
- No prometas que el sistema detecta todo. Di qué fallos quedan fuera.
- Marca con "(suposición)" todo lo que deduces sin dato, como el horario de actuación o el retraso de conversión.
