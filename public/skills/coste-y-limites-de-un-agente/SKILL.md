---
name: coste-y-limites-de-un-agente
description: Calcula cuánto cuesta cada ejecución de un agente de IA y cuánto costará al mes, a partir del volumen previsto, el tamaño real de los prompts, las llamadas por ejecución y los precios del modelo elegido. Separa entrada, salida, caché y herramientas, monta tres escenarios, señala qué parte del coste pesa más y propone recortes concretos y topes de uso con su alerta. Úsala cuando pidan cuánto cuesta montar o mantener un agente de IA, estimar el gasto en tokens, comparar modelos por coste, poner un presupuesto mensual a un agente, limitar el uso de la API o entender por qué la factura del modelo ha subido.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/coste-y-limites-de-un-agente
---

# Estimación de coste y límites de un agente

Esta skill entrega el coste por ejecución y el coste mensual de un agente en tres escenarios, con los recortes que más ahorran y los topes de uso que conviene fijar. No diseña el agente ni calcula su retorno: estima lo que cuesta hacerlo funcionar.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de calcular:

1. Qué hace el agente, en una frase, y qué dispara cada ejecución (un lead nuevo, un mensaje, una tarea programada).
2. Volumen previsto: ejecuciones al día o al mes, y si hay picos (cierres de mes, campañas, lunes).
3. El prompt de sistema y, si existe, un ejemplo de entrada real y de salida real. Si no hay nada escrito, una descripción de qué documentos o datos recibe.
4. Modelo o modelos que se plantean.
5. Los precios vigentes de esos modelos, copiados de la página oficial de precios del proveedor: entrada, salida y, si los hay, entrada en caché y procesamiento por lotes.

Opcional y muy útil: registros de uso de una prueba (tokens por llamada), cuántas herramientas llama el agente por ejecución, coste de las herramientas externas (búsqueda, enriquecimiento, plataforma de automatización) y el presupuesto máximo que la empresa acepta.

Si no te dan los precios, no los pongas de memoria: los precios de los modelos cambian a menudo. Deja la fórmula montada con las celdas de precio vacías y márcalas como "pendiente: copiar de la página de precios del proveedor con fecha". Si no hay ejemplos reales, estima los tokens y marca cada cifra como "estimada".

## Proceso

### Paso 1. Define qué es una ejecución

Una ejecución es una unidad de trabajo completa: un lead cualificado, una conversación cerrada, un informe generado. Lo que se factura, en cambio, son llamadas al modelo. Cuenta cuántas llamadas hace una ejecución:

- Agente de una sola llamada: entra el dato, sale la respuesta. Una llamada.
- Agente con herramientas: cada vez que el modelo pide una herramienta y recibe el resultado, hay otra llamada que reenvía todo el contexto anterior.
- Conversación: cada turno reenvía el historial completo.
- Reintentos y validaciones: si una salida mal formada se repite, o una segunda llamada revisa la primera, también cuentan.

Error típico: calcular con una llamada cuando el agente hace seis. Si no sabes cuántas hace, pide el registro de una prueba o pon un rango (mínimo, habitual, máximo) y dilo.

### Paso 2. Mide los tokens de cada llamada

Para cada llamada separa:

- Entrada fija: prompt de sistema, instrucciones, definiciones de herramientas, ejemplos. Se repite en todas las llamadas.
- Entrada variable: el dato del caso, documentos recuperados, resultados de herramientas, historial.
- Salida: lo que escribe el modelo, incluido el razonamiento si el modelo lo factura como salida. Compruébalo en la documentación del proveedor.

Lo mejor es medir con el contador de tokens del proveedor o con los registros de uso. Si no hay forma, aproxima a partir de los caracteres y márcalo como estimación: el español suele gastar más tokens que el inglés para el mismo texto.

Señales de alerta: resultados de herramientas que meten páginas web enteras o exports completos, historiales que crecen sin límite, y documentos de contexto que se adjuntan en cada llamada aunque solo hagan falta a veces. En un agente con varias llamadas, la entrada acumulada suele pesar mucho más que la salida. Compruébalo con sus números antes de recortar la salida.

### Paso 3. Calcula el coste por ejecución

Fórmula por llamada:

coste = (tokens de entrada sin caché × precio de entrada) + (tokens en caché × precio de caché) + (tokens de salida × precio de salida), con los precios pasados a coste por token.

Suma todas las llamadas de la ejecución y añade lo que no es modelo: herramientas de pago por consulta, búsquedas web, embeddings, y la parte proporcional de la plataforma donde corre si se paga por ejecución u operación. Ten cuidado con las unidades: los proveedores suelen dar precios por millón de tokens y en dólares. Indica la moneda y, si conviertes a euros, el tipo de cambio y la fecha.

La caché solo cuenta si el proveedor la ofrece, si la parte fija va al principio del prompt y si las llamadas llegan con la frecuencia que la mantiene viva. Si no puedes confirmar esas tres cosas, calcula sin caché y pon el ahorro de la caché como recorte posible.

### Paso 4. Monta tres escenarios mensuales

- Bajo: volumen mínimo previsto, ejecución habitual.
- Base: volumen previsto, ejecución habitual.
- Alto: volumen de pico sostenido, ejecución larga (más llamadas, más reintentos, entradas grandes).

El escenario alto no es decoración: es el que define el tope. Un agente que se queda en bucle llamando a una herramienta o un pico de volumen por una campaña multiplican la factura sin que nadie lo note hasta fin de mes.

Si se comparan modelos, calcula los tres escenarios con cada uno y añade una columna con lo que se sabe de su calidad para esta tarea. Sin pruebas propias, esa columna dice "sin probar". Un modelo más barato que falla y obliga a reintentar o a revisar a mano no es más barato.

### Paso 5. Busca dónde se va el dinero

Reparte el coste base por partida (prompt fijo, contexto variable, resultados de herramientas, historial, salida, herramientas externas) y ordena de mayor a menor. Propón recortes solo sobre las dos o tres primeras, cada uno con su ahorro estimado y su riesgo:

- Prompt fijo largo: recortar instrucciones repetidas o ejemplos que no cambian la salida, y activar caché si aplica.
- Contexto variable: recuperar fragmentos en vez de documentos enteros, o pasar solo los campos que el agente usa.
- Resultados de herramientas: resumir o filtrar antes de devolverlos al modelo.
- Historial: ventana de los últimos turnos o resumen acumulado.
- Llamadas: enrutar los casos simples a un modelo pequeño y dejar el grande para los difíciles, o resolver sin modelo lo que una regla resuelve.
- Tareas sin prisa: procesamiento por lotes si el proveedor lo ofrece.

Cada recorte que pueda afectar a la calidad lleva la nota "probar antes con casos reales". No recomiendes un modelo más pequeño sin decir qué hay que comprobar.

### Paso 6. Fija los topes y las alertas

Propón límites en varios niveles, con su cifra derivada de los escenarios:

- Por ejecución: máximo de llamadas o de pasos, máximo de tokens de salida, máximo de reintentos. Qué pasa al llegar: se corta y se pasa a una persona.
- Por día: número máximo de ejecuciones o gasto diario, pensado para cortar un bucle o un abuso.
- Por mes: presupuesto con aviso al 50 % y al 80 % y corte o degradación al 100 %.

Para cada tope indica dónde se configura en términos generales (en el propio código o flujo, en la plataforma de automatización o en los límites de gasto de la cuenta del proveedor) y pide al usuario que compruebe qué permite su proveedor. No des nombres de menús ni límites de plataforma que no hayas comprobado.

## Qué entregas

1. **Resumen** en cuatro líneas: coste por ejecución habitual, coste mensual del escenario base, rango bajo a alto y la partida que más pesa.
2. **Supuestos**: tabla con columnas Dato | Valor | Origen (medido, dado por el usuario, estimado) | Fecha. Incluye precios, moneda y tipo de cambio.
3. **Coste por ejecución**: tabla con columnas Llamada | Tokens entrada | Tokens en caché | Tokens salida | Coste, más una fila de herramientas externas y el total.
4. **Escenarios mensuales**: tabla con columnas Escenario | Ejecuciones al mes | Coste por ejecución | Coste mensual, y una por modelo si se comparan.
5. **Recortes**: tabla con columnas Recorte | Partida | Ahorro estimado | Riesgo para la calidad | Cómo probarlo. Máximo cinco.
6. **Topes y alertas**: tabla con columnas Nivel | Límite | Qué pasa al alcanzarlo | Dónde configurarlo.
7. **Hoja de cálculo**: las fórmulas en texto, con los nombres de cada celda, para que el usuario las pegue y cambie los supuestos.
8. **Pendiente de verificar**: precios sin confirmar, tokens estimados, número de llamadas supuesto.

Extensión: lo que quepa en dos páginas. Si las tablas no caben, sobran recortes.

## Reglas

- Nunca escribas precios de modelos de memoria. Solo los que te dé el usuario o los que hayas comprobado hoy en la página oficial, con enlace y fecha.
- Cada cifra lleva su origen: medido, dado o estimado. Una estimación nunca se presenta como medida.
- No prometas ahorros. Un recorte tiene un ahorro estimado y una prueba pendiente.
- No olvides lo que no es modelo: herramientas, plataforma y revisión humana si la hay. Si no tienes el dato, ponlo como partida sin valor, no la omitas.
- Si el coste base supera el presupuesto que te han dado, dilo en el resumen, no al final.
- Antes de entregar, comprueba que el coste mensual base es igual a ejecuciones por coste por ejecución, y que las unidades de precio (por token, por mil, por millón) coinciden en todas las filas.
