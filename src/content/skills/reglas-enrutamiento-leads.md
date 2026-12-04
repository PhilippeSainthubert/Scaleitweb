---
title: "Skill para asignar leads automáticamente a comerciales"
description: "Cómo asignar leads automáticamente a comerciales: una skill que monta el árbol de enrutamiento, el reparto rotatorio y el protocolo de no respuesta."
nombre: "Reglas de enrutamiento y reparto de leads"
tema: crm
pubDate: 2026-12-04
necesita:
  - "El equipo comercial con sus roles, territorios, segmentos e idiomas"
  - "La capacidad de cada persona y la carga que lleva hoy"
  - "Export de leads de los últimos 3 a 6 meses con su propietario"
  - "Por dónde entran los leads y con qué volumen"
  - "Las reglas de territorio y las cuentas con dueño fijo que ya existan"
entrega: "El árbol de asignación completo: la precedencia que protege clientes y oportunidades abiertas, las reglas ordenadas por prioridad con su condición y destino, el reparto rotatorio con cupos, los plazos de primer contacto y el escalado cuando nadie responde. Incluye el banco de pruebas con leads reales."
herramientas: ["Organigrama comercial", "Export de leads", "HubSpot", "Salesforce", "Pipedrive", "Excel o Google Sheets"]
preguntas:
  - p: "¿Cómo se asignan los leads a los comerciales sin que haya peleas?"
    r: "Con una cadena de precedencia que se comprueba antes que cualquier otra regla: cliente activo, oportunidad abierta, oportunidad perdida dentro de la ventana de reclamación y cuentas nombradas. Solo lo que no cae en ninguna de esas categorías entra en el reparto por territorio y rotación."
  - p: "¿El round robin es el mejor sistema de reparto?"
    r: "Solo cuando el equipo es homogéneo y los leads se parecen entre sí. Si hay diferencias de capacidad o de calidad, la rotación simple reparte suerte en lugar de trabajo. La skill propone la variante que encaja: ponderada, por cupo semanal o por carga abierta, y rota dentro de tramos de calidad si hace falta."
  - p: "¿Qué hago con los leads que nadie contacta a tiempo?"
    r: "Necesitan un escalado escrito, con plazos: recordatorio, reasignación al siguiente de la cola, cola de rescate con responsable y aviso al manager si se repite. La skill define los niveles y la métrica que distingue si falla una persona o falla la regla de enrutamiento."
  - p: "¿La skill configura el enrutamiento en mi CRM?"
    r: "No. Entrega las reglas, su orden, las condiciones sobre campos concretos y las pruebas con leads reales. La configuración la hace una persona en la herramienta, y la skill avisa de qué campos hay que normalizar antes."
---

Esta skill convierte tu organigrama comercial, los territorios y un export de leads en las reglas de asignación completas, listas para configurar. Para asignar leads automáticamente a comerciales no basta con un round robin: hace falta decidir primero qué cuentas ya tienen dueño, después por qué dimensiones se reparte el resto, y dejar escrito qué pasa cuando el lead asignado se queda sin contactar.

Compensa cuando entran leads por varias vías, cuando hay más de tres comerciales con territorios o segmentos distintos, o cuando aparece el síntoma de siempre: leads que llevan días sin que nadie los haya llamado y nadie sabe de quién era la culpa.

## Para qué sirve

El reparto de leads suele empezar bien y romperse por los bordes. La regla principal es fácil de escribir, el problema son los casos que nadie previó: el lead de un cliente que ya tiene gestor, la empresa que un comercial perdió hace dos meses y vuelve, el formulario sin país, el correo de Gmail de alguien que no pone empresa, el comercial de vacaciones al que le siguen cayendo leads. Cada uno de esos huecos acaba en lo mismo: un lead sin contactar o dos personas llamando a la misma cuenta.

A mano, el reparto se convierte en un acuerdo verbal que solo conoce quien lleva tiempo en el equipo, y cada excepción se resuelve en un chat. Es una de las [señales de que el CRM está frenando las ventas](/blog/senales-crm-frena-ventas): no porque falten funciones, sino porque las reglas no están escritas en ningún sitio donde se puedan auditar. Con un prompt suelto sale un organigrama de reparto bonito, sin regla de captura final, sin desempates y con un plazo de respuesta que nadie ha contrastado con la capacidad real del equipo.

## Cómo trabaja

El orden importa, porque cada paso descarta trabajo del siguiente.

Primero separa lo que ni siquiera debe repartirse y le da un destino explícito, para que el volumen que llega a los comerciales sea el que merece atención. Después aplica la precedencia de cuenta: un lead se enruta por su empresa, no por su nombre, así que clientes activos, oportunidades abiertas y cuentas nombradas se resuelven antes de mirar ningún territorio.

Solo lo que queda entra en el árbol. Ahí elige dos o tres dimensiones de reparto, y las elige comprobando la cobertura del campo en el export: una dimensión que vive en un campo medio vacío no puede ser la primera decisión. Las reglas se escriben en cascada numerada, gana la primera que se cumple, y siempre hay una regla final que captura lo que no encaja en nada.

El reparto rotatorio viene al final, solo para desempatar entre quienes cumplen el perfil, con sus cupos y sus reglas de cola. Cierra con el plazo de primer contacto por tipo de entrada, el escalado cuando nadie responde y una prueba con 20 a 30 leads reales del export, que es donde se ven los agujeros antes de configurar nada.

## Un ejemplo

```text
Usa la skill de reglas de enrutamiento y reparto de leads.

Somos 6 personas: 2 SDR (España y Portugal, y LATAM),
3 ejecutivos de cuentas (uno de empresa grande, dos de pyme)
y 1 gestor de clientes actuales. Vendemos software de RRHH.

Entran unos 180 leads al mes: formulario de demo, descargas
de guías, chat de la web y una lista de outbound.

Adjunto el export de leads de los últimos 4 meses con origen,
país, tamaño de empresa, dominio, propietario y fecha del
primer intento de contacto. Tenemos acordado que las cuentas
de más de 500 empleados son nombradas.
```

Lo que devuelve es el diagnóstico del reparto actual, la cadena de precedencia de cuenta, la tabla del árbol con prioridad, condición, destino y motivo de cada regla, el sistema de rotación con los cupos por persona, los plazos de primer contacto por tipo de entrada, el protocolo de escalado y la tabla de pruebas con los leads del export pasados por el árbol.

## Cuándo no usarla

Si los campos que necesitas para enrutar están sucios o medio vacíos, el árbol saldrá, pero la mitad de los leads caerá en la regla de captura final: antes conviene arreglar el dato, por ejemplo con la [skill de normalizar nombres de empresa y dominios](/skills/normalizar-nombres-empresa-dominios). Si el problema no es a quién va el lead sino qué se considera lead digno de asignarse, el trabajo previo es acordar los estados con la [skill para definir MQL, SAL y SQL](/skills/definicion-mql-sql-sal). Y con uno o dos comerciales que se reparten todo, esto es sobreingeniería: ahí basta con escribir en tres líneas quién coge qué y en cuánto tiempo.
