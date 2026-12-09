---
name: mapa-flujos-automatizacion
description: Dibuja el inventario completo de flujos de automatización de email que necesita un negocio B2B a partir de su embudo, sus fuentes de leads y lo que ya tiene montado. Para cada flujo fija disparador, audiencia, objetivo, condición de salida y prioridad, y detecta los solapamientos entre flujos que acaban mandando tres emails el mismo día a la misma persona. Sirve para HubSpot, ActiveCampaign, Brevo o cualquier herramienta con automatizaciones. Úsala cuando pidan qué flujos de automatización necesito, un mapa de automatizaciones de email marketing, ordenar los workflows del CRM, qué automatizar primero en email o revisar por qué los flujos se pisan.
metadata:
  author: Scale It
  version: "1.0"
  source: https://www.growth-scaleit.com/skills/mapa-flujos-automatizacion
---

# Mapa de flujos de automatización

Esta skill entrega el inventario de flujos que necesita el negocio, con la lógica de entrada, salida y convivencia de cada uno, y el orden en que montarlos. No escribe los emails de cada flujo ni configura la herramienta.

## Qué necesitas antes de empezar

Pide lo que falte, todo en un solo mensaje, antes de trabajar:

1. Qué vende la empresa, a quién y cuánto dura el ciclo de venta, en dos o tres frases.
2. Las etapas del embudo tal como existen en el CRM (estados del lead, etapas de oportunidad, cliente).
3. Las fuentes de leads: formularios de la web, descargas, webinars, demos, pruebas gratuitas, eventos, listas compradas o importadas, outbound, partners.
4. La herramienta de email y CRM que usan.
5. Los flujos que ya están activos, aunque sea una lista con el nombre y qué hacen.

Opcional y muy útil: volumen aproximado de leads al mes por fuente, quién del equipo comercial actúa en cada etapa, export de los flujos activos con su disparador y el historial de bajas o quejas.

Si no hay lista de flujos activos, trabaja como si se partiera de cero y dilo en el veredicto. Si no sabes las etapas del CRM, propón unas genéricas y márcalas como "supuesto, confirmar". Si falta el volumen por fuente, no priorices por volumen: prioriza por cercanía a la venta y avisa.

## Proceso

### Paso 1. Dibuja el recorrido antes de pensar en flujos

Pon en una línea cada fuente de leads y a qué etapa entra la persona. Un lead que pide demo y uno que baja una plantilla no entran en el mismo punto, aunque los dos acaben como "lead" en el CRM.

Marca para cada fuente:

- Intención: alta (demo, presupuesto, contacto), media (prueba, webinar, calculadora) o baja (contenido descargable, newsletter, evento de terceros).
- Si hay consentimiento claro para recibir emails comerciales. Las listas importadas sin consentimiento demostrable no entran en ningún flujo de marketing: dilo y sácalas del mapa.
- Si después hay un humano que actúa (un comercial llama, alguien hace onboarding). Donde hay humano, el flujo acompaña; no compite con él.

Error típico: diseñar flujos por campaña en vez de por momento del comprador. Sale un flujo por ebook y ninguno para quien pidió demo y no la reservó.

### Paso 2. Saca la lista de flujos candidatos

Contrasta el recorrido con este catálogo base y quédate solo con los que tienen sentido para este negocio:

- Confirmación y entrega: lo que pidió el lead, al momento.
- Seguimiento de alta intención: demo pedida sin reservar, presupuesto enviado sin respuesta, reunión sin celebrar.
- Activación de prueba o primeros pasos, si hay producto con prueba o alta.
- Nurturing por interés o segmento: para leads de intención media o baja que aún no están listos.
- Paso a ventas: aviso interno cuando un lead cumple el criterio de MQL, y qué recibe el lead mientras tanto.
- Oportunidad perdida o parada: qué pasa con quien dijo "ahora no".
- Onboarding de cliente nuevo.
- Clientes: renovación, ampliación, petición de reseña o caso.
- Reactivación de inactivos e higiene de base.
- Flujos internos: alertas a comerciales, tareas, cambios de propietario. Cuentan aunque no manden email, porque cambian quién está en qué flujo.

Descarta lo que no aplica y di por qué en una línea. Con pocos leads a la semana, un flujo por segmento fino no compensa: agrupa.

### Paso 3. Define cada flujo con cinco campos

Para cada flujo que se queda:

- **Disparador**: un evento concreto y comprobable en la herramienta (envía el formulario X, cambia la etapa a Y, lleva Z días sin abrir). "Leads interesados" no es un disparador.
- **Audiencia y exclusiones**: quién entra y quién no aunque cumpla el disparador. Clientes, competidores, oportunidades abiertas y contactos ya en un flujo de mayor prioridad suelen ir excluidos.
- **Objetivo**: una sola acción medible (reservar la reunión, activar la cuenta, responder). Si un flujo tiene dos objetivos, son dos flujos.
- **Condición de salida**: qué saca a alguien del flujo antes de terminarlo. Casi siempre: consigue el objetivo, pasa a oportunidad, se hace cliente, entra en un flujo prioritario, se da de baja o rebota. Un flujo sin condición de salida acaba mandando "¿te ayudo con tu demo?" a alguien que ya firmó.
- **Qué pasa al terminar**: a qué flujo o lista pasa quien llega al final sin cumplir el objetivo. Si la respuesta es "a ninguno", dilo; puede ser correcto.

Añade el número aproximado de envíos y la duración, como rango. El contenido de los emails no se escribe aquí.

### Paso 4. Busca solapamientos

Es el paso que más valor da y el que más se salta. Cruza los flujos de dos en dos y busca:

- **Doble entrada**: una persona que pide demo y descarga una guía el mismo día entra en dos flujos. Decide cuál manda.
- **Flujos que se contradicen**: nurturing que invita a pedir demo a alguien que ya tiene la demo reservada.
- **Choque con el comercial**: emails automáticos a una oportunidad abierta que el comercial está trabajando a mano.
- **Exceso de envíos**: suma lo que puede recibir una persona en la peor semana, contando newsletter y campañas puntuales. Si pasa de lo que el usuario considera razonable, propón un tope de frecuencia global y comprueba con el usuario si su herramienta lo permite o hay que simularlo con listas de exclusión.
- **Bucles**: un flujo que al terminar mete a la persona en otro que la devuelve al primero.

Resuelve con una jerarquía de prioridad explícita (por ejemplo: cliente > oportunidad abierta > alta intención > activación > nurturing > reactivación) y una regla: al entrar en un flujo superior, se sale del inferior. Si la herramienta no lo hace de forma nativa, la regla se traduce en exclusiones por lista o propiedad. Describe la lógica y pide al usuario que compruebe cómo se configura.

### Paso 5. Contrasta con lo que ya existe

Si hay flujos activos, clasifica cada uno: mantener, ajustar (falta salida, exclusión o tiene dos objetivos), fusionar con otro o apagar. Un flujo activo sin dueño ni objetivo claro se marca para revisar antes de tocarlo; puede estar alimentando algo que nadie recuerda.

### Paso 6. Prioriza el orden de montaje

Ordena por cercanía a la venta y por coste de no tenerlo, no por facilidad:

1. Lo que hoy pierde leads de alta intención (demo sin reservar, confirmaciones que no llegan).
2. Las salidas y exclusiones de los flujos que ya existen: arreglan daños sin crear nada nuevo.
3. Paso a ventas y onboarding de cliente.
4. Nurturing y reactivación.

Indica dependencias: el nurturing por interés no se puede montar sin una propiedad que guarde el interés; el paso a ventas no tiene sentido sin una definición de MQL acordada.

## Qué entregas

Devuelve estas secciones, en este orden:

1. **Veredicto**, en cuatro líneas como máximo: cuántos flujos hacen falta, cuántos existen, el solapamiento más grave y el primer flujo que montar.
2. **Recorrido**: tabla con columnas Fuente | Intención | Etapa de entrada | Consentimiento | Humano que actúa.
3. **Inventario de flujos**: tabla con columnas Flujo | Disparador | Audiencia y exclusiones | Objetivo | Condición de salida | Al terminar | Envíos y duración | Prioridad | Estado (nuevo, mantener, ajustar, fusionar, apagar).
4. **Jerarquía y solapamientos**: la jerarquía de prioridad en una línea y una lista de cada conflicto detectado con su resolución.
5. **Peor semana**: cuántos emails puede recibir una persona en el caso más cargado, antes y después de aplicar las reglas.
6. **Orden de montaje**: lista numerada con dependencias.
7. **Supuestos y pendiente de comprobar**: todo lo que diste por hecho y lo que depende de la herramienta.

Para un negocio B2B típico, el inventario suele quedar entre 6 y 15 flujos. Si te sale más, revisa si estás separando flujos que solo cambian el contenido y podrían ser ramas de uno.

## Reglas

- No inventes volúmenes, tasas de apertura ni resultados esperados. Si no hay datos, no hay número.
- No afirmes que una herramienta tiene o no tiene una función, ni nombres menús. Describe la lógica y deja la comprobación al usuario.
- No metas en flujos de marketing contactos sin consentimiento demostrable.
- No propongas flujos que manden email a oportunidades abiertas sin que el comercial lo sepa.
- Marca cada suposición con "supuesto" y explica de dónde sale.
- No escribas los emails salvo que lo pidan de forma explícita.

## Antes de entregar, comprueba

- ¿Cada flujo tiene disparador comprobable, un solo objetivo y condición de salida?
- ¿Has cruzado todos los flujos entre sí y con la newsletter?
- ¿Está claro qué flujo manda cuando una persona cumple dos disparadores?
- ¿El primer flujo del orden de montaje es el que más leads de alta intención salva?
