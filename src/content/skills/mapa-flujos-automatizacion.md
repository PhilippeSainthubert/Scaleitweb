---
title: "Qué flujos de automatización de email necesito en B2B: skill"
description: "Skill que dibuja el inventario de flujos de email de un negocio B2B con disparador, condición de salida y los solapamientos que hay que evitar."
nombre: "Mapa de flujos de automatización"
tema: email
pubDate: 2026-12-10
necesita:
  - "Qué vendes, a quién y cuánto dura el ciclo"
  - "Las etapas del embudo en tu CRM"
  - "Las fuentes de leads: formularios, descargas, demos, eventos"
  - "La herramienta de email que usas"
  - "Los flujos que ya tienes activos"
  - "Opcional: volumen de leads por fuente y export de los flujos"
entrega: "El inventario de flujos con disparador, exclusiones, objetivo, condición de salida y prioridad, los solapamientos resueltos con una jerarquía y el orden en que montarlos."
herramientas: ["HubSpot", "ActiveCampaign", "Brevo"]
preguntas:
  - p: "¿Cuántos flujos de automatización necesita una empresa B2B?"
    r: "Depende de cuántas fuentes de leads y momentos del embudo tenga, no de un número fijo. La skill parte de un catálogo base y descarta lo que no aplica; si salen demasiados, suele ser porque se han separado flujos que podrían ser ramas de uno."
  - p: "¿Qué es la condición de salida de un flujo?"
    r: "Lo que saca a alguien del flujo antes de terminarlo: que cumpla el objetivo, que pase a oportunidad, que se haga cliente o que entre en un flujo más prioritario. Sin ella, el flujo sigue enviando emails que ya no tienen sentido."
  - p: "¿Qué hago si un contacto entra en dos flujos a la vez?"
    r: "Fija una jerarquía de prioridad y una regla: al entrar en un flujo superior, se sale del inferior. Si tu herramienta no lo hace sola, se resuelve con exclusiones por lista o propiedad, y conviene comprobar cómo lo permite."
---

Los flujos de automatización de email que necesita un negocio B2B salen de su embudo y de sus fuentes de leads, no de una lista de plantillas: confirmación, seguimiento de alta intención, nurturing, paso a ventas, onboarding y poco más, cada uno con su disparador y su salida. Esta skill dibuja ese inventario completo, decide qué flujo manda cuando una persona cumple dos disparadores y te dice en qué orden montarlos.

Compensa cuando vas a empezar con automatizaciones en HubSpot, ActiveCampaign, Brevo o similar y no sabes por dónde, o cuando ya tienes una docena de workflows montados por distintas personas y algún contacto se queja de recibir tres emails el mismo día.

## Para qué sirve

El problema casi nunca es un flujo mal escrito. Es el conjunto: flujos que nadie ha mirado juntos. Lo que suele salir mal cuando se hace a mano:

- Un flujo por cada ebook o campaña, y ninguno para quien pidió demo y no la reservó.
- Flujos sin condición de salida, que siguen ofreciendo una prueba gratuita a alguien que ya es cliente.
- Emails automáticos a oportunidades que el comercial está trabajando a mano, con mensajes que contradicen lo que acaba de decir en la reunión.
- Nadie suma lo que recibe una persona en la peor semana, con la newsletter y las campañas puntuales incluidas.
- Listas importadas sin consentimiento claro metidas en nurturing.

Si le pides a un asistente "qué flujos necesito", te devuelve un catálogo genérico. La skill parte de tus fuentes y etapas reales, cruza los flujos entre sí y marca como supuesto lo que no sabe de tu negocio o de tu herramienta.

## Cómo trabaja

Empieza por el recorrido, no por los flujos. Pone cada fuente de leads en una línea con su intención (alta, media o baja), la etapa a la que entra, si hay consentimiento y si después actúa un humano. Ese orden importa: un lead de demo y uno de descarga acaban con la misma etiqueta en el CRM, pero necesitan cosas distintas.

Con el recorrido delante, contrasta un catálogo base de flujos y se queda solo con los que tienen sentido. Cada flujo que sobrevive se define con cinco campos: disparador comprobable, audiencia y exclusiones, un único objetivo, condición de salida y qué pasa al terminar.

Después viene el paso que más se salta: cruzar los flujos de dos en dos. Busca dobles entradas, flujos que se contradicen, choques con el equipo comercial, exceso de envíos y bucles. Lo resuelve con una jerarquía de prioridad explícita y calcula cuántos emails puede recibir alguien en la peor semana, antes y después.

Si ya tienes flujos activos, clasifica cada uno en mantener, ajustar, fusionar o apagar. Para entender uno que montó otra persona, la [auditoría de una automatización heredada](/skills/auditoria-workflow-heredado) va más al detalle. Al final ordena el montaje por cercanía a la venta, con las dependencias a la vista: por ejemplo, el paso a ventas no tiene sentido sin una [definición de MQL y SQL](/skills/definicion-mql-sql-sal) acordada.

## Un ejemplo

```text
Vendemos un software de control horario a empresas de 50 a 500
empleados, ciclo de unos dos meses. Etapas en el CRM: suscriptor,
lead, MQL, oportunidad, cliente. Fuentes: formulario de demo,
prueba gratuita de 14 días, dos guías descargables, webinar
mensual y leads de ferias que se importan a mano. Usamos HubSpot.
Hoy tenemos activos: bienvenida de la newsletter, un flujo por
cada guía y un aviso al comercial cuando alguien pide demo.
```

La skill devolvería primero un veredicto corto con cuántos flujos hacen falta y el primero que montar, probablemente el seguimiento de quien pide demo y no la reserva. Luego la tabla del recorrido, donde los leads de ferias quedarían marcados como pendientes de confirmar consentimiento. Después el inventario con cada flujo y sus cinco campos, con los dos flujos de guías propuestos para fusión en un único nurturing por interés. En solapamientos señalaría, por ejemplo, que alguien en prueba gratuita que descarga una guía entraría en dos flujos, y cuál debe mandar. Cerraría con el orden de montaje y la lista de lo que hay que comprobar en la herramienta.

## Cuándo no usarla

- Si ya sabes qué flujo necesitas y lo que te falta son los emails, usa el [flujo de nurturing B2B](/skills/flujo-nurturing-b2b) o la skill específica de ese momento. Esta no escribe contenido.
- Si quieres automatizar un proceso interno concreto, como el paso de un lead entre herramientas, encaja mejor un mapa de un solo proceso.
- No configura tu herramienta ni sabe qué funciones tiene tu plan: describe la lógica y tú compruebas cómo se monta.
- Si entran muy pocos leads al mes, el mapa saldrá corto, y está bien: dos o tres flujos bien cerrados valen más que diez sin salida.
