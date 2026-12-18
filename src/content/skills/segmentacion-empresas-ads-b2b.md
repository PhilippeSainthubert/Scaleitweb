---
title: "ABM en Google Ads: skill para segmentar por empresas y cuentas"
description: "Skill que convierte tu lista de cuentas objetivo en un plan de ABM para Google Ads: listas de clientes, segmentos personalizados, exclusiones y límites."
nombre: "Segmentación por empresa y lista de cuentas"
tema: google-ads
pubDate: 2026-12-18
necesita:
  - "La lista de cuentas objetivo con dominio y tier"
  - "Los contactos de esas cuentas, o su recuento por cuenta"
  - "Qué vendes, a qué cargos y con qué ticket"
  - "Países y presupuesto mensual de Google Ads"
  - "Firmografía, clientes, oportunidades y competidores, si los tienes"
entrega: "Un veredicto sobre qué parte del ABM es viable en Google Ads, la tabla de tiers con su recuento y su uso, las audiencias a crear con dónde va cada una, las exclusiones, los ficheros a preparar y cómo medirlo en el CRM."
herramientas: ["Google Ads", "Lista de clientes", "Segmentos personalizados", "CRM"]
preguntas:
  - p: "¿Se puede segmentar por empresa en Google Ads como en LinkedIn?"
    r: "No de la misma forma. Google Ads no tiene un campo donde pegar dominios de empresa y anunciarte solo a sus empleados. Lo más cercano es subir contactos de esas cuentas como lista de clientes y apoyarlo con segmentos personalizados, ubicaciones y búsqueda filtrada en el CRM."
  - p: "¿Por qué mi lista de clientes se queda mucho más pequeña de lo que subí?"
    r: "Google solo puede casar los emails o teléfonos que corresponden a usuarios suyos, y muchos profesionales no usan su correo del trabajo en una cuenta de Google. Los emails genéricos tampoco casan con una persona. Por eso conviene contar los contactos nominales antes de subir nada."
  - p: "¿Qué hago si un tier no llega al tamaño mínimo?"
    r: "Junta tiers que compartan motivo de compra y vuelve a contar. Si ni así llega, úsalo solo en observación o trabájalo con segmentos personalizados y deja esas cuentas para outbound. Comprueba el mínimo vigente en la ayuda oficial de Google Ads, porque la skill no lo da de memoria."
---

Esta skill toma tu lista de cuentas objetivo y decide cómo hacer ABM en Google Ads con ella: qué tiers dan para una lista de clientes, cuáles solo para observar y qué segmentos personalizados cubren lo que no se puede segmentar por empresa. Segmentar por empresas en Google Ads no funciona como en LinkedIn, y el plan empieza por decirlo, contar lo que tienes y elegir la vía que tus datos sostienen.

Compensa cuando ya tienes la lista de cuentas y quieres que Google Ads acompañe al resto del ABM, o cuando has subido una lista y la audiencia se ha quedado en casi nada.

## Para qué sirve

El problema de fondo es una expectativa equivocada. Quien viene de LinkedIn Ads espera subir un fichero de empresas y anunciarse a sus empleados. En Google Ads eso no existe: lo que se sube son contactos, y la plataforma solo encuentra a los que corresponden a usuarios suyos.

Cuando se hace a mano, falla en los mismos sitios. Se suben todos los contactos del CRM, genéricos incluidos, y la lista no llega al mínimo para servir. Se monta una campaña para un tier con veinte contactos que nunca va a arrancar. Se meten los dominios de las cuentas en un segmento personalizado por URL pensando que así se llega a sus empleados, cuando lo que se consigue es gente interesada en páginas parecidas: sus clientes, sus candidatos, su competencia. Se olvida excluir a los clientes actuales. Y nadie define cómo saber después si llegaron leads de las cuentas de la lista, porque Google Ads no informa por empresa.

Un prompt suelto suele devolver una lista de tipos de audiencia con su definición de manual. No cuenta tus contactos, no decide por tier y no avisa de lo que no va a funcionar.

## Cómo trabaja

Primero explica las cuatro vías disponibles (lista de clientes, segmentos personalizados, ubicaciones y búsqueda) y para qué sirve cada una, para que la decisión se tome sobre lo que la plataforma hace de verdad.

Después cuenta, tier a tier, cuentas, contactos, emails nominales frente a genéricos y la mediana de contactos por cuenta. Ese recuento va antes de cualquier decisión porque es lo que decide si una lista de clientes tiene sentido. Con el umbral de tamaño que tú compruebes en la ayuda de Google Ads, asigna a cada tier un uso: segmentación, observación o ninguno. Los tiers que no llegan se juntan o pasan a otras vías.

Luego diseña de dos a cinco segmentos personalizados, cada uno con el rasgo de tus cuentas que representa, y prepara las exclusiones: clientes, oportunidades abiertas, competidores, partners y empleados. Si alguna exclusión es demasiado pequeña para aplicarse, la manda al CRM.

Termina con las reglas de limpieza de los ficheros, el aviso de base legal y la medición: leads y oportunidades cuyo dominio coincide con una cuenta de la lista, por campaña. Si la lista todavía está sin normalizar, antes conviene pasar por la [skill de listas de empresas para campañas ABM](/skills/listas-abm-para-paid-social), que deja nombres y dominios en condiciones.

## Un ejemplo

```text
Usa la skill de segmentación por empresa y lista de cuentas.

Tenemos 300 cuentas objetivo en tres tiers (40 A, 110 B, 150 C):
fabricantes industriales de 200 a 2.000 empleados en España y
Portugal. Vendemos un software de mantenimiento predictivo, ticket
medio de 25.000 euros al año, a directores de planta y de
mantenimiento. Te paso el export de HubSpot con los contactos de
esas cuentas y la lista de clientes y competidores. Presupuesto
de Google Ads: 4.000 euros al mes, ahora solo con búsqueda.
```

Devuelve un veredicto de tres líneas, la tabla de tiers con sus recuentos y el uso de cada uno, la tabla de audiencias (listas, segmentos por búsquedas y por páginas, ubicaciones y exclusiones) con las campañas donde va cada una, los ficheros a preparar y las métricas para medirlo en el CRM. Lo que dependa de umbrales o requisitos de Google que no hayas confirmado sale marcado como pendiente de verificar.

## Cuándo no usarla

Si todavía no tienes lista de cuentas, esto llega tarde: primero el ICP y la lista. Si lo que buscas es a quién ya visitó tu web, lo tuyo es la [skill de audiencias y remarketing para B2B](/skills/audiencias-remarketing-ads-b2b). Si tus cuentas objetivo son una docena, Google Ads no aporta casi nada a nivel de cuenta: es trabajo de ventas, o de LinkedIn si el presupuesto da. Y si no tienes claro que Google sea tu canal, antes lee [Google, LinkedIn o Meta: dónde invertir en B2B](/blog/google-linkedin-o-meta-en-b2b).
