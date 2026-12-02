---
title: "Skill para definir MQL, SAL y SQL en B2B con criterios medibles"
description: "Cómo definir MQL y SQL en B2B: una skill que escribe cada estado del lead con criterios comprobables, motivos de devolución y el SLA entre marketing y ventas."
nombre: "Definir MQL, SAL y SQL con criterios medibles"
tema: crm
pubDate: 2026-12-02
necesita:
  - "Fuentes de leads con su volumen mensual"
  - "Campos disponibles en el momento del traspaso"
  - "A quién vendéis, en una frase"
  - "Las quejas de ventas sobre la calidad de los leads"
  - "Export de leads de los últimos 6 a 12 meses"
  - "Cuántos leads puede trabajar ventas a la semana"
entrega: "Las definiciones escritas de cada estado del lead con criterio de entrada verificable, el criterio de aceptación y rechazo, la lista cerrada de motivos de devolución y el SLA con cifras en los dos sentidos. Incluye la calibración de los umbrales contra tu histórico y lo que hay que crear en el CRM."
herramientas: ["Export de leads por fuente", "HubSpot", "Salesforce", "Pipedrive", "Notas de reuniones de marketing y ventas"]
preguntas:
  - p: "¿Cuál es la diferencia entre MQL, SAL y SQL?"
    r: "MQL es un lead que marketing considera que cumple el perfil y ha mostrado interés. SAL es ese mismo lead después de que ventas lo mire y lo acepte como suyo, con un compromiso de trabajarlo. SQL es el que, tras hablar con él, cumple los criterios para abrir una oportunidad."
  - p: "¿Hace falta el estado SAL o puedo pasar de MQL a SQL?"
    r: "Solo hace falta si ventas puede rechazar leads y quieres medir cuántos rechaza y por qué. Si nadie rechaza nada, SAL es un estado decorativo y la skill te propone quitarlo en vez de mantenerlo."
  - p: "¿Qué umbral debería poner para que un lead sea MQL?"
    r: "El que salga de tu capacidad y de tu histórico, no de una referencia del sector. Si la definición deja pasar más leads de los que ventas puede trabajar en una semana, el umbral está mal aunque los criterios sean correctos."
  - p: "¿La skill configura los estados en mi CRM?"
    r: "No. Entrega las definiciones, los motivos, el SLA y la lista de campos y valores que hay que crear. La configuración la hace una persona, igual que la conversación con ventas para aprobar el acuerdo."
---

Esta skill escribe las definiciones de MQL, SAL y SQL de tu empresa con criterios que se pueden comprobar mirando la ficha del lead. Para definir MQL y SQL en B2B no parte de un manual: parte de tus fuentes de leads, de los campos que de verdad están rellenos en el momento del traspaso y de las quejas concretas que ventas tiene sobre la calidad.

Compensa cuando marketing reporta cientos de MQL al mes y ventas dice que no vale ninguno, cuando nadie sabe cuántos leads se han rechazado ni por qué, o cuando el traspaso depende de que alguien se acuerde de avisar por Slack.

## Para qué sirve

Casi todas las definiciones de MQL que existen tienen el mismo defecto: describen una acción de marketing, no al comprador. "Descargó la guía" es una acción. No dice si esa persona trabaja en una empresa a la que podéis vender ni si tiene algo que ver con la decisión. Con una definición así, el número de MQL sube cuando sube el tráfico, y la relación entre ese número y las reuniones agendadas desaparece.

El segundo defecto es el silencio. No hay plazo para que ventas mire el lead, no hay forma de rechazarlo, y cuando lo rechaza lo hace de palabra. Así nadie puede responder a la pregunta que importa: de los leads que pasamos, cuántos acepta ventas y por qué devuelve el resto. Sin esa respuesta, la discusión sobre calidad se queda en percepciones, y es uno de los [síntomas de que el CRM está frenando las ventas](/blog/senales-crm-frena-ventas).

Hecho a mano, esto acaba en una reunión donde se acuerda "subir el listón" sin tocar ningún campo. Con un prompt suelto sale una definición de libro, con porcentajes inventados y criterios que dependen de datos que tú no tienes.

## Cómo trabaja

El orden va de los campos a las definiciones, y de las definiciones a los plazos.

Primero separa ajuste de interés, porque son dos preguntas distintas y mezclarlas en un número deja pasar la empresa perfecta que solo quería un PDF y al curioso que no compra. Después descarta los campos que no están rellenos en el momento del traspaso: un criterio que necesita datos de una llamada no puede ser un criterio de MQL.

Luego traduce cada queja de ventas en el dato que la detectaría, y la contrasta con el export. A veces el problema no es la calidad sino el tiempo de respuesta, y endurecer la definición no arreglaría nada. Solo entonces escribe MQL, SAL y SQL, y calibra el umbral contra dos límites a la vez: cuántos leads deja pasar al mes y cuántos puede trabajar ventas de verdad.

La parte que sostiene el acuerdo es la de después: plazo en horas para aceptar o rechazar, qué pasa cuando nadie contesta, motivos de devolución en lista cerrada con el destino de cada lead, y el SLA con cifras en los dos sentidos. Cierra pasando la definición nueva por el histórico: si habría excluido clientes que ganasteis, está mal y hay que aflojar el criterio que los tumba.

## Un ejemplo

```text
Usa la skill de definición de MQL, SAL y SQL.

Vendemos un software de gestión documental a asesorías y
despachos de 10 a 200 empleados en España y Portugal. Decide
el socio o el responsable de operaciones.

Fuentes al mes, aproximado: 120 descargas de guía, 25
solicitudes de demo, 40 leads de LinkedIn Ads y 15 referidos.
En el formulario pedimos nombre, email, empresa y teléfono;
el tamaño lo enriquecemos automático.

Ventas dice: "la mitad son autónomos sin equipo", "muchos son
estudiantes de un máster" y "los de la guía no saben ni para
qué los llamo". Son dos comerciales y cada uno puede trabajar
unos 20 leads nuevos a la semana.

Adjunto el export de leads de los últimos 9 meses con fuente,
fecha, estado y si llegaron a reunión u oportunidad.
```

Lo que devuelve es el diagnóstico del desajuste, la tabla de estados con su criterio de entrada y su plazo, la definición de MQL con mínimo de ajuste, señales de interés y exclusiones duras, los plazos de aceptación y rechazo, la tabla de motivos de devolución con el destino de cada lead, el SLA de los dos lados con sus cifras y la calibración contra el histórico, marcando qué umbrales son provisionales.

## Cuándo no usarla

Si no tienes export de leads, la skill escribe igual las definiciones y los plazos, pero los umbrales salen marcados como provisionales: no hay forma honesta de decir cuántos leads dejaría pasar un criterio sin mirar los datos. Si lo que buscas es puntuar cada lead y ordenar la cola, eso es otra cosa y se monta con [lead scoring sin sobreingeniería](/blog/lead-scoring-sin-sobreingenieria). Y si el problema está después del traspaso, en que las oportunidades se atascan y el forecast no cuadra, el trabajo es el [rediseño de etapas del pipeline](/skills/diseno-etapas-pipeline-b2b), no la definición de los estados del lead.

Tampoco arregla un desacuerdo de fondo sobre a quién queréis vender. Si marketing y ventas describen clientes ideales distintos, eso se resuelve antes, definiendo el perfil, y la definición de MQL llega después.
