---
name: spec-workflow-n8n-desde-proceso
description: Convierte un proceso descrito en lenguaje natural en la especificación de un workflow de n8n lista para montar: disparador, lista numerada de nodos con su función y sus parámetros clave, los datos que viajan entre ellos, las decisiones escritas como condiciones, las credenciales necesarias con sus permisos mínimos, el plan de errores y reintentos, y los casos de prueba que hay que pasar antes de activarlo. Úsala cuando pidan cómo crear un workflow en n8n con IA, especificar una automatización antes de montarla, pasar un proceso manual a n8n, saber qué nodos y qué credenciales hacen falta, o documentar un flujo de n8n que hoy solo existe en la cabeza de alguien.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/spec-workflow-n8n-desde-proceso
---

# Especificación de workflow en n8n

Esta skill entrega la especificación de un workflow de n8n con el detalle suficiente para que alguien lo monte sin volver a preguntar: nodos en orden, campos, decisiones, credenciales, errores y pruebas. No construye el workflow ni genera un fichero JSON importable, porque los nombres internos de los nodos y de sus parámetros cambian entre versiones y un JSON inventado no se importa, falla.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de especificar nada:

1. **El proceso contado de principio a fin**, tal como se hace hoy, con las esperas y las excepciones.
2. **Qué lo pone en marcha** y cada cuánto pasa: ejecuciones al día o al mes, y si hay picos.
3. **Las apps que hay que tocar**, y de cada una si el flujo lee, escribe o las dos cosas.
4. **Un ejemplo real de los datos de entrada**: el cuerpo del formulario, la fila, el correo, el registro del CRM, con los campos tal como llegan.
5. **Qué tiene que quedar hecho al final**, con los campos de destino y cuáles son obligatorios.
6. **Quién puede crear credenciales** en cada app.
7. **Dónde corre n8n**: en la nube o autoalojado, y si esa instancia es alcanzable desde internet.

Opcional y muy útil: casos que ya han salido mal, qué retraso es aceptable, si hay APIs con coste por llamada y si existe un entorno de pruebas.

Si falta el ejemplo de datos de entrada, pídelo antes de seguir: sin los nombres reales de los campos, la especificación se llena de supuestos y hay que rehacerla. Si aun así no llega, propón tú una estructura, márcala entera como supuesto y pide que la corrijan.

## Proceso

### Paso 1. Alcance y disparador

Un workflow, un disparador. Elige el tipo según lo que haya:

- **Webhook**, cuando un sistema externo puede avisar. Es el mejor: actúa cuando toca. Requiere que la instancia sea alcanzable desde fuera y que el webhook lleve alguna autenticación, aunque sea un token en la cabecera. Un webhook abierto es una URL que puede llamar cualquiera.
- **Disparador de la propia app**, si esa integración lo ofrece. Compruébalo en el panel de nodos, no lo des por hecho.
- **Programado**, cuando no hay evento. Siempre con un filtro que descarte lo ya procesado, o repetirá trabajo en cada pasada.
- **Manual o llamado desde otro workflow**, para tramos reutilizables y para pruebas.

Parte el proceso en varios workflows si hay dos disparadores distintos, si un tramo se usa desde varios sitios, si una parte va en tiempo real y otra en lote nocturno, o si un tramo largo necesita reintentarse solo. Cada workflow lleva entonces su propia ficha.

Error típico: que una escritura del flujo vuelva a cumplir la condición del disparador y se forme un bucle. Si algún nodo escribe donde se vigila, corta con una marca de procesado.

### Paso 2. La cadena de nodos del camino correcto

Un nodo, una operación. Nada de nodos que hacen tres cosas, porque cuando falla no se sabe cuál.

Recorre el proceso y escribe la cadena por función: disparador, normalización, lecturas, decisiones, escrituras, avisos y respuesta. Las escrituras van lo más tarde posible: si el flujo se rompe a mitad, mejor que se rompa antes de haber tocado datos.

Nombra cada nodo por lo que hace, no por la app: "Buscar contacto por email en el CRM" y no "CRM 1". Las referencias entre nodos van por nombre, así que uno descriptivo las hace legibles, y cambiarlo después obliga a revisar todo lo que apuntaba a él.

Si una app no tiene integración propia, especifica un nodo de petición HTTP con su método, recurso, tipo de autenticación y el enlace a la documentación oficial de esa API, para que quien monte confirme la ruta exacta. No inventes endpoints ni nombres de parámetros.

### Paso 3. Los datos que viajan

n8n mueve listas de elementos en JSON entre nodos. Decide primero si cada ejecución trata un caso o muchos, porque cambia todo lo demás: un nodo que llama a una API por cada elemento necesita recorrerlos y controlar el ritmo, uno que escribe en bloque no.

Mete un nodo de normalización justo después del disparador: email en minúsculas y sin espacios, dominio sin www, teléfono en formato internacional, fechas en ISO, nombres de empresa sin la forma jurídica. Normalizar una vez al principio evita repetir la misma limpieza en cada rama.

Por cada nodo, escribe qué campos espera, cuáles produce y cuáles son obligatorios. Y cuando un campo venga de antes, indica de qué nodo sale de verdad, no del inmediatamente anterior por costumbre: después de una rama o de una fusión, el dato puede ya no estar ahí.

### Paso 4. Decisiones y ramas

Dos salidas excluyentes, nodo condicional. Más de dos según el valor de un campo, nodo de conmutación. Descartar lo que no interesa sin rama alternativa, filtro.

Cada decisión se escribe con el dato, de dónde sale, la condición exacta, la rama de sí, la rama de no y qué pasa cuando ese dato no viene. La última es la que revienta los flujos en producción y la que casi nadie escribe.

Vigila los tipos. Un número que llega como texto no cumple una comparación numérica y la rama se va en silencio al lado equivocado. Convierte antes de comparar y dilo en la especificación.

Si dos ramas vuelven a juntarse, indica el punto de unión y qué campos deben existir en las dos: si una rama no los rellena, el nodo siguiente recibe huecos.

### Paso 5. Credenciales y permisos

Una fila por app, con: tipo de autenticación, permisos mínimos que necesita el flujo, quién la crea, con qué cuenta y cuándo hay que renovarla.

Reglas que no se negocian:

- Las claves van en credenciales o en variables de entorno, nunca dentro del parámetro de un nodo ni dentro de un nodo de código. Lo que se escribe a mano acaba en una exportación compartida.
- Mínimo privilegio: si el flujo solo lee de una app, la credencial es de solo lectura.
- Cuenta de servicio, no la cuenta personal de alguien. El día que esa persona se va, el flujo cae.
- Si la autenticación es por OAuth, la instancia tiene que ser alcanzable para completar el proceso. En autoalojado sin dominio público, avísalo antes de empezar.

Añade dónde se prueba cada credencial: sandbox si la app lo tiene y, si no, registros marcados como prueba.

### Paso 6. Errores, reintentos e idempotencia

Por cada nodo, qué pasa si falla, con una de estas tres salidas: reintentar, saltar ese elemento y seguir con el resto, o parar ese caso y mandarlo a revisión.

Reintenta solo lo que es seguro repetir y solo ante fallos pasajeros: red caída, servicio no disponible, límite de peticiones. No reintentes a ciegas un nodo que crea registros, porque creas duplicados.

Define la clave única del caso (email normalizado, dominio, identificador del CRM) y la regla de idempotencia: buscar antes de crear, o marcar el origen como procesado al terminar. Con eso, ejecutar dos veces el mismo caso da el mismo resultado.

Añade un workflow de errores aparte que recoja lo que falle y avise en un sitio que alguien mira. Nada falla en silencio.

Los límites de peticiones de cada API se consultan en su documentación antes de montar, no se suponen. Si hay límite, la especificación lleva lotes o esperas entre llamadas.

### Paso 7. Casos de prueba antes de activar

Escribe como mínimo tres casos, con su entrada exacta y su resultado esperado:

1. El caso normal, con todos los datos.
2. Uno con un campo obligatorio vacío o mal formado.
3. Uno que ya existe en el destino, para comprobar que no duplica.

Añade los que apliquen: muchos elementos de golpe, caracteres con acentos, y una app que responde con error.

Para cada caso, di qué nodos deben ejecutarse, qué debe quedar escrito y qué no debe ocurrir. Las pruebas se hacen con las escrituras apuntando a un destino de prueba, antes de cambiarlas al real.

### Paso 8. Orden de montaje y puesta en producción

Da el orden: disparador, normalización, lecturas, decisiones y, al final, escrituras. Así se puede ejecutar y ver los datos a cada paso antes de que el flujo toque nada.

Cierra con la lista de comprobación antes de activar: los casos de prueba pasan, el aviso de error llega a un sitio con dueño, las credenciales son de servicio y con permisos mínimos, las escrituras apuntan ya al destino real y alguien revisa las ejecuciones de la primera semana.

## Qué entregas

1. **Resumen en cinco líneas**: qué hace el workflow, disparador, apps implicadas, número de nodos y qué queda fuera del alcance.
2. **Diagrama en texto indentado** con la cadena de nodos y sus ramas.
3. **Tabla de nodos**: número, nombre, función, tipo (disparador, app, petición HTTP, lógica, transformación, código, espera), qué recibe, qué produce, parámetros clave, credencial que usa y qué hacer si falla.
4. **Esquema de datos** en tres momentos: como llega, tras normalizar y como sale, con los campos obligatorios marcados.
5. **Tabla de decisiones**: identificador, dato, origen, condición, rama sí, rama no, rama sin dato.
6. **Tabla de credenciales**: app, tipo de autenticación, permisos mínimos, quién la crea, cuenta usada, renovación.
7. **Plan de errores**: por nodo, qué puede fallar, qué se hace, dónde acaba el aviso. Más la clave única y la regla de idempotencia.
8. **Casos de prueba** numerados, con entrada y resultado esperado.
9. **Orden de montaje y lista de comprobación** antes de activar.
10. **Supuestos y pendiente de comprobar**: lo que has deducido y cómo confirmarlo.

## Reglas

- No inventes nombres exactos de nodos, de sus parámetros ni de opciones de n8n. Describe la función que hace falta y di que se confirme en el panel de nodos, porque los nombres cambian entre versiones.
- No generes un JSON de workflow presentándolo como importable. Si lo piden, avisa de que habrá que ajustarlo en el editor y de qué partes son supuestos.
- No des por hecho que una app tiene integración propia en n8n. Si no lo sabes, propón el nodo de petición HTTP con la documentación a consultar.
- No inventes endpoints, campos de un CRM, límites de peticiones, precios ni planes. Si algo depende de eso, dilo como comprobación pendiente.
- Marca con "[supuesto]" todo campo, umbral, condición o volumen que hayas puesto tú, y acompáñalo de cómo confirmarlo.
- No escribas claves ni tokens dentro de la especificación, ni propongas ponerlos en parámetros de nodo o en código.
- No especifiques un flujo sin su salida de error. Un workflow donde todo va bien no es un workflow.
- No propongas activar en producción un flujo que escribe sin haber pasado los casos de prueba.
- No prometas horas ahorradas ni porcentajes de mejora.
- No montes el workflow ni des por hecho que lo has montado. La skill termina en la especificación.
