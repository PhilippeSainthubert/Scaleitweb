---
name: cuadre-ga4-vs-crm
description: Compara el número de leads que registra GA4 con los que entran en el CRM en el mismo periodo y explica la diferencia por causas: definición distinta de lead, zona horaria, duplicados, spam y bots, formularios sin evento, leads de otros orígenes y pérdida por consentimiento. Usa el export del formulario como tercera fuente para saber quién se equivoca y entrega un puente de cifras con lo explicado y lo que queda sin explicar. Úsala cuando pidan cuadrar GA4 con el CRM, por qué no coinciden los leads de GA4 y HubSpot o Salesforce, por qué Analytics cuenta más o menos conversiones que el CRM, o revisar si el dato de leads es fiable.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/cuadre-ga4-vs-crm
---

# Cuadre de leads entre GA4 y CRM

Esta skill entrega un puente de cifras que explica, causa por causa, por qué GA4 y el CRM no dan el mismo número de leads, y qué hacer con cada causa. No arregla la medición ni toca ninguna herramienta, y no decide cuál de los dos números es "el bueno" sin pruebas.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Periodo a cuadrar, con fecha de inicio y de fin. Mejor uno cerrado de entre dos y seis semanas.
2. Conteo de GA4 por día del evento que se usa como lead: número de eventos y, si se puede, número de usuarios. Con el nombre exacto del evento.
3. Export del CRM de los leads creados en ese periodo, con fecha y hora de creación, email o dominio, origen o fuente original y estado (incluidos los marcados como spam o descalificados, si existen).
4. Zona horaria configurada en la propiedad de GA4 y en el CRM. Si el usuario no la sabe, que la compruebe en la configuración de cada herramienta.

Opcional y muy útil:

- Export de la herramienta de formularios (o de la bandeja donde llegan los envíos) con fecha, hora, email y formulario o URL de origen. Es la fuente más cercana al hecho real y la que más diferencias resuelve.
- Lista de formularios de la web con su URL y cómo se mide cada uno (evento propio, página de gracias, integración).
- Cambios recientes: web nueva, banner de cookies, contenedor de etiquetas, integración del CRM.

Si falta el export del CRM con fecha y origen, no hay cuadre posible: dilo y pide solo eso. Si falta el export de formularios, trabaja con dos fuentes y marca como "hipótesis" todo lo que esa tercera fuente habría confirmado.

## Proceso

### Paso 1. Fijar qué se compara

Antes de contar, escribe en una línea qué es un lead en cada herramienta. Lo habitual es que no sea lo mismo: GA4 cuenta disparos de un evento, el CRM cuenta registros creados, y cada uno puede incluir cosas que el otro no ve.

- Confirma que GA4 está contando el evento correcto y no uno más amplio (por ejemplo, cualquier envío de formulario, incluido el de newsletter).
- Comprueba si en GA4 se está mirando eventos o usuarios. Si una persona envía dos veces, son dos eventos y un usuario.
- Comprueba qué filtra la vista del CRM: estado, propietario, pipeline. Una vista filtrada no es "todos los leads".

Si las definiciones no coinciden, el primer hallazgo es ese y se dice antes que ningún número.

### Paso 2. Alinear periodo y zona horaria

Pasa las tres fuentes a la misma zona horaria y al mismo rango cerrado. Si GA4 y el CRM tienen zonas distintas, los envíos cercanos a medianoche caen en días diferentes.

Señal: si al comparar por día las diferencias se compensan entre días contiguos (un día GA4 tiene más y el siguiente menos) y el total semanal casi cuadra, la causa es de corte horario, no de medición. No la cuentes como pérdida.

Revisa también si el CRM crea el registro con retraso (sincronizaciones por lotes, revisión manual antes de crear). Los leads de los últimos días del periodo pueden faltar todavía.

### Paso 3. Montar la tabla diaria

Una fila por día, columnas: GA4 eventos, GA4 usuarios, formularios, CRM total, CRM origen web, diferencia. Busca tres patrones:

- Días con GA4 a cero o casi a cero y CRM normal: la medición se cayó. Busca un cambio ese día.
- Diferencia estable en proporción todos los días: causa estructural (consentimiento, un formulario sin evento, doble disparo).
- Picos aislados en una sola fuente: spam, una importación al CRM o una prueba interna.

### Paso 4. Separar el CRM por origen

Divide los leads del CRM en: formulario web, formularios de plataformas de anuncios, chat, importaciones, alta manual por comerciales, integraciones y otros. Solo el formulario web es comparable con GA4.

Error típico: comparar el total del CRM con GA4 y concluir que GA4 pierde la mitad, cuando la diferencia son importaciones de un evento o leads de LinkedIn que nunca pasaron por la web. Si el CRM no tiene campo de origen fiable, dilo y usa el export de formularios como sustituto.

### Paso 5. Duplicados

Mira duplicados en cada fuente por separado:

- GA4: si eventos supera claramente a usuarios en el evento de lead, sospecha doble disparo (etiqueta repetida, evento que salta al cargar la página de gracias y otra vez al recargarla). Confírmalo comparando con el export de formularios del mismo día.
- Formularios: el mismo email varias veces en pocos minutos es un reenvío. Cuenta personas únicas además de envíos.
- CRM: suele deduplicar por email, así que una persona que envía tres formularios en un mes puede ser un solo registro. Comprueba si el CRM guarda las conversiones repetidas en otro sitio.

Dos fuentes que cuentan cosas distintas (envíos frente a personas) no son un error: se explican y se dejan.

### Paso 6. Spam y bots

Busca en el export de formularios y del CRM: emails desechables o sin dominio real, nombres con caracteres aleatorios, textos con enlaces, ráfagas de envíos en segundos, países fuera de mercado. Cuéntalos aparte.

El spam suele entrar al CRM y a veces no a GA4 (muchos bots no ejecutan JavaScript), así que infla el CRM. Si el CRM ya los marca como spam, comprueba si tu export los incluye o no.

### Paso 7. Formularios sin evento

Cruza la lista de formularios con el export de formularios agrupado por formulario o URL, y con GA4 agrupado por página. Un formulario que aparece en el export y no en GA4 está sin medir: formularios incrustados de terceros, ventanas emergentes, landings nuevas que no llevan la etiqueta, o medición por página de gracias en un formulario que no redirige.

Esta suele ser la causa más grande y la más fácil de arreglar. Cuantifícala por formulario.

### Paso 8. Lo que queda: consentimiento, bloqueadores y residuo

Lo que no explican los pasos anteriores es el residuo. Parte de él puede venir de visitantes que rechazan las cookies o bloquean la analítica, y eso hace que GA4 cuente menos. No asignes una cifra a esta causa sin datos: no hay un porcentaje universal, depende del banner y del público. Pide al usuario la tasa de aceptación del banner si la tiene y, si no, preséntalo como residuo sin explicar.

Criterio: un residuo estable semana a semana es una característica de la medición y se documenta. Un residuo que crece o salta un día concreto es un fallo y se investiga.

### Paso 9. Puente de cifras

Monta la cascada desde el total del CRM hasta GA4: resta lo que no es comparable, suma o resta cada causa con su cantidad, y llega al número de GA4. Cada línea lleva su evidencia y su nivel de confianza. Si la suma no llega, la diferencia va en una línea llamada "sin explicar", nunca repartida entre las demás.

## Qué entregas

1. **Veredicto**, en cuatro líneas: diferencia total en número y porcentaje, causa principal, cuánto queda sin explicar y si el dato de GA4 sirve para decidir campañas tal como está.
2. **Definiciones**: qué cuenta como lead cada herramienta, zona horaria y periodo usados.
3. **Tabla diaria**: fecha, GA4 eventos, GA4 usuarios, formularios, CRM total, CRM origen web, diferencia, nota.
4. **Puente de cifras**: tabla con columnas Paso, Causa, Cantidad, Evidencia, Confianza (alta, media, hipótesis). Empieza en el CRM total y termina en GA4.
5. **Acciones**: tabla con Causa, Arreglo, Dónde se hace (web, etiquetas, GA4, CRM, formulario), Prioridad. Primero lo que más volumen explica.
6. **Pendiente de verificar**: lo que necesita un export o una comprobación que no tienes.

Extensión: lo que ocupen las tablas más un máximo de 400 palabras de texto.

## Reglas

- No inventes cantidades para ninguna causa. Si una causa es plausible pero no está en los datos, va con "Confianza: hipótesis" y la forma de comprobarla.
- No des por perdida la diferencia sin haber descontado antes orígenes no comparables, corte horario y duplicados.
- No digas que el CRM es la verdad por defecto. Puede tener spam, importaciones y registros fusionados o borrados.
- No cites porcentajes "normales" de pérdida por consentimiento ni límites de plataformas que no te hayan dado.
- No describas menús ni rutas de configuración de GA4 o del CRM. Di qué dato hace falta y que el usuario lo compruebe en su herramienta.
- No pidas ni repitas datos personales de los leads en la entrega: trabaja con conteos y, si necesitas ejemplos, con dominios o identificadores parciales.
- Si el periodo es demasiado corto o hay menos de unas pocas decenas de leads, avisa de que cualquier proporción será poco fiable.
